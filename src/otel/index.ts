import {
  type Attributes,
  type Context,
  context,
  createContextKey,
  propagation,
  type Span,
  trace,
} from "@opentelemetry/api";

import { observeEvaluations } from "../flags/observe.js";

export const FLAG_PREFIX = "feature_flag.";
export const METRIC_KEY = "feature_flag.key";
export const METRIC_VARIANT = "feature_flag.variant";
/** Flags one request carries onto its spans and logs. */
export const MAX_FLAGS = 32;
/** Mid-rollout flags that split a metric point, one point copy each. */
export const MAX_METRIC_FLAGS = 10;

const KEY = /^[A-Za-z0-9_-]{1,64}$/;
const MAX_VARIANT = 64;

/** Live flags: name → variant. */
export type Flags = Readonly<Record<string, string>>;

interface Scope {
  flags: Map<string, string>;
  rollout: Set<string>;
}

const SCOPE = createContextKey("railway.flags.scope");
const ROLLOUT = createContextKey("railway.flags.rollout");

/** The label a value is stamped as: bounded, never the targeting key or raw JSON. */
export function variantOf(value: unknown): string {
  if (typeof value === "boolean") return value ? "on" : "off";
  if (typeof value === "number") return Number.isFinite(value) ? String(value) : "invalid";
  if (typeof value === "string") return value.slice(0, MAX_VARIANT) || "empty";
  return value == null ? "null" : "json";
}

function scopeOf(ctx: Context): Scope | undefined {
  return ctx.getValue(SCOPE) as Scope | undefined;
}

/** Flags live in ctx: those in its W3C baggage, then those evaluated in its flagScope. */
export function currentFlags(ctx: Context = context.active()): Flags {
  const out: Record<string, string> = {};
  for (const [k, entry] of propagation.getBaggage(ctx)?.getAllEntries() ?? []) {
    if (k.startsWith(FLAG_PREFIX)) out[k.slice(FLAG_PREFIX.length)] = entry.value;
  }
  for (const [k, v] of scopeOf(ctx)?.flags ?? []) out[k] = v;
  return out;
}

function rolloutOf(ctx: Context): Set<string> {
  const keys = new Set((ctx.getValue(ROLLOUT) as ReadonlySet<string> | undefined) ?? []);
  for (const k of scopeOf(ctx)?.rollout ?? []) keys.add(k);
  return keys;
}

export function spanAttributes(flags: Flags): Attributes {
  const out: Attributes = {};
  for (const [k, v] of Object.entries(flags)) out[FLAG_PREFIX + k] = v;
  return out;
}

function stamp(span: Span | undefined, flags: Flags): void {
  if (span?.isRecording()) span.setAttributes(spanAttributes(flags));
}

let unsubscribe: (() => void) | undefined;

/**
 * Stamp every flag evaluation onto the active span, and into the enclosing flagScope so
 * spans started later in the request carry it too. Idempotent; returns the unsubscribe.
 */
export function instrumentFlags(): () => void {
  unsubscribe ??= observeEvaluations(({ name, rollout }, evaluation) => {
    if (evaluation.reason === "NOT_FOUND" || !KEY.test(name)) return;
    const variant = variantOf(evaluation.value);
    const active = context.active();
    stamp(trace.getSpan(active), { [name]: variant });
    const scope = scopeOf(active);
    if (scope == null || (!scope.flags.has(name) && scope.flags.size >= MAX_FLAGS)) return;
    scope.flags.set(name, variant);
    if (rollout) scope.rollout.add(name);
  });
  const off = unsubscribe;
  return () => {
    off();
    if (unsubscribe === off) unsubscribe = undefined;
  };
}

/** Run fn (one request) in a scope that collects the flags evaluated inside it. */
export function flagScope<T>(fn: () => T): T {
  const scope: Scope = { flags: new Map(), rollout: new Set() };
  return context.with(context.active().setValue(SCOPE, scope), fn);
}

/**
 * A context with these flags in W3C baggage, so they also reach downstream services.
 * contextWithFlags(currentFlags()) forwards what a flagScope collected.
 */
export function contextWithFlags(
  flags: Flags,
  opts: { rollout?: Iterable<string>; ctx?: Context } = {},
): Context {
  const ctx = opts.ctx ?? context.active();
  const live = new Set(Object.keys(currentFlags(ctx)));
  let baggage = propagation.getBaggage(ctx) ?? propagation.createBaggage();
  for (const [key, variant] of Object.entries(flags)) {
    if (!KEY.test(key) || (!live.has(key) && live.size >= MAX_FLAGS)) continue;
    live.add(key);
    baggage = baggage.setEntry(FLAG_PREFIX + key, { value: variant });
  }
  const rollout = new Set((ctx.getValue(ROLLOUT) as ReadonlySet<string> | undefined) ?? []);
  for (const key of opts.rollout ?? []) if (key in flags) rollout.add(key);
  return propagation.setBaggage(ctx, baggage).setValue(ROLLOUT, rollout);
}

/** Run fn with these flags live in baggage. */
export function withFlags<T>(flags: Flags, fn: () => T, opts: { rollout?: Iterable<string> } = {}): T {
  stamp(trace.getSpan(context.active()), flags);
  return context.with(contextWithFlags(flags, opts), fn);
}

/**
 * Span processor: stamps feature_flag.<name> on every span from its parent context.
 * Structural, so it fits any @opentelemetry/sdk-trace-base version.
 */
export class FeatureFlagSpanProcessor {
  onStart(span: Span, parent: Context): void {
    stamp(span, currentFlags(parent));
  }
  onEnd(): void {}
  forceFlush(): Promise<void> {
    return Promise.resolve();
  }
  shutdown(): Promise<void> {
    return Promise.resolve();
  }
}

/** Fields to merge into a JSON log line, so `@feature_flag.<name>` works on logs. */
export function logFields(ctx: Context = context.active()): { feature_flag?: Flags } {
  const flags = currentFlags(ctx);
  return Object.keys(flags).length > 0 ? { feature_flag: flags } : {};
}

/**
 * The attribute sets to record one metric point under: one copy per live mid-rollout flag,
 * labelled feature_flag.key / feature_flag.variant, so cost grows with flags, not their
 * product. With none it is the point alone. Query one key at a time.
 */
export function metricAttributeSets(attrs: Attributes = {}, ctx: Context = context.active()): Attributes[] {
  const flags = currentFlags(ctx);
  const keys = [...rolloutOf(ctx)].filter(k => k in flags).sort();
  if (keys.length === 0) return [attrs];
  return keys.slice(0, MAX_METRIC_FLAGS).map(k => ({
    ...attrs,
    [METRIC_KEY]: k,
    [METRIC_VARIANT]: flags[k] ?? "",
  }));
}

/** Record through any instrument once per attribute set from metricAttributeSets. */
export function recordByFlag(
  record: (value: number, attrs: Attributes) => void,
  value: number,
  attrs: Attributes = {},
): void {
  for (const a of metricAttributeSets(attrs)) record(value, a);
}
