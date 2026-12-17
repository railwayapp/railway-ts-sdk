import { context, propagation, trace } from "@opentelemetry/api";
import { AsyncLocalStorageContextManager } from "@opentelemetry/context-async-hooks";
import { W3CBaggagePropagator } from "@opentelemetry/core";
import {
  BasicTracerProvider,
  InMemorySpanExporter,
  SimpleSpanProcessor,
} from "@opentelemetry/sdk-trace-base";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { flags } from "../src/flags/client.js";
import { RAILWAY_PROJECT_ID_ENV } from "../src/flags/scope.js";
import {
  contextWithFlags,
  currentFlags,
  FeatureFlagSpanProcessor,
  flagScope,
  instrumentFlags,
  logFields,
  MAX_FLAGS,
  metricAttributeSets,
  variantOf,
  withFlags,
} from "../src/otel/index.js";

const exporter = new InMemorySpanExporter();
const provider = new BasicTracerProvider({
  spanProcessors: [new FeatureFlagSpanProcessor(), new SimpleSpanProcessor(exporter)],
});
const tracer = provider.getTracer("test");
let uninstrument: () => void;

beforeAll(() => {
  context.setGlobalContextManager(new AsyncLocalStorageContextManager().enable());
  propagation.setGlobalPropagator(new W3CBaggagePropagator());
  uninstrument = instrumentFlags();
});
afterAll(() => uninstrument());
beforeEach(() => exporter.reset());
afterEach(() => {
  flags.close();
  vi.unstubAllEnvs();
});

const registry = {
  data: {
    signals: [
      {
        name: "checkout-v2",
        type: "bool",
        default: false,
        version: "1",
        rules: [
          {
            id: "thirty-percent",
            expression: { bucket: { attr: "key" }, op: "lt", value: 0.3 },
            source: { type: "literal", value: true },
          },
        ],
      },
      {
        name: "theme",
        type: "string",
        default: "light",
        version: "1",
        rules: [
          {
            id: "pro",
            expression: { attr: "plan", op: "eq", value: "pro" },
            source: { type: "literal", value: "dark" },
          },
        ],
      },
    ],
  },
};

async function initFlags(): Promise<void> {
  vi.stubEnv(RAILWAY_PROJECT_ID_ENV, "proj-otel");
  const fetch: typeof globalThis.fetch = async () =>
    new Response(JSON.stringify(registry), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  await flags.init({ token: "token_123", refresh: false, fetch });
}

const spans = () => Object.fromEntries(exporter.getFinishedSpans().map(s => [s.name, s.attributes]));

describe("instrumentFlags", () => {
  it("stamps the request span and every span started after the read", async () => {
    await initFlags();
    await flagScope(() =>
      tracer.startActiveSpan("request", async span => {
        tracer.startActiveSpan("before", s => s.end());
        flags.getBoolean("checkout-v2", { key: "user-1" });
        flags.getString("theme", { key: "user-1", plan: "pro" });
        await new Promise(r => setTimeout(r, 1));
        tracer.startActiveSpan("after", s => s.end());
        span.end();
      }),
    );
    // user-1 buckets at ~0.82 on salt checkout-v2, outside the 30%.
    expect(spans().request).toMatchObject({ "feature_flag.checkout-v2": "off", "feature_flag.theme": "dark" });
    expect(spans().after).toMatchObject({ "feature_flag.checkout-v2": "off", "feature_flag.theme": "dark" });
    expect(spans().before?.["feature_flag.checkout-v2"]).toBeUndefined();
  });

  it("splits metrics only by flags with a percentage rule", async () => {
    await initFlags();
    flagScope(() => {
      flags.getBoolean("checkout-v2", { key: "user-1" });
      flags.getString("theme", { key: "user-1", plan: "pro" });
      expect(metricAttributeSets({ route: "/checkout" })).toEqual([
        { route: "/checkout", "feature_flag.key": "checkout-v2", "feature_flag.variant": "off" },
      ]);
    });
  });

  it("splits both cohorts: a subject inside the rollout gets the same treatment", async () => {
    await initFlags();
    flagScope(() => {
      // user-3 buckets at ~0.05.
      expect(flags.getBoolean("checkout-v2", { key: "user-3" })).toBe(true);
      expect(metricAttributeSets()).toEqual([
        { "feature_flag.key": "checkout-v2", "feature_flag.variant": "on" },
      ]);
    });
  });

  it("a nested flagScope joins the request's, so neither hides the other's flags", async () => {
    await initFlags();
    flagScope(() => {
      flags.getBoolean("checkout-v2", { key: "user-1" });
      flagScope(() => {
        expect(currentFlags()).toEqual({ "checkout-v2": "off" });
        flags.getString("theme", { key: "user-1", plan: "pro" });
      });
      expect(currentFlags()).toEqual({ "checkout-v2": "off", theme: "dark" });
    });
  });

  it("ignores unknown flags, and reads outside a scope touch only the active span", async () => {
    await initFlags();
    flagScope(() => {
      flags.getBoolean("does-not-exist", { key: "u" });
      expect(currentFlags()).toEqual({});
    });
    flags.getBoolean("checkout-v2", { key: "u" });
    expect(currentFlags()).toEqual({});
  });
});

describe("baggage", () => {
  it("propagates to a downstream service", () => {
    const carrier: Record<string, string> = {};
    context.with(contextWithFlags({ "checkout-v2": "on" }), () => propagation.inject(context.active(), carrier));
    expect(carrier.baggage).toContain("feature_flag.checkout-v2=on");
    const downstream = propagation.extract(context.active(), carrier);
    expect(currentFlags(downstream)).toEqual({ "checkout-v2": "on" });
  });

  it("stamps spans under withFlags and caps live flags", () => {
    withFlags({ a: "on" }, () => tracer.startActiveSpan("child", s => s.end()));
    expect(spans().child?.["feature_flag.a"]).toBe("on");
    const many = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`f${i}`, "on"]));
    const ctx = contextWithFlags({ ...many, "bad key": "on" });
    expect(Object.keys(currentFlags(ctx))).toHaveLength(MAX_FLAGS);
  });

  it("bounds inbound baggage like anything written: keys, variant length, count", () => {
    const entries: Record<string, { value: string }> = {
      "feature_flag.bad key": { value: "on" },
      "feature_flag.long": { value: "x".repeat(65) },
      "feature_flag.ok": { value: "on" },
      "other.key": { value: "on" },
    };
    for (let i = 0; i < 40; i++) entries[`feature_flag.f${i}`] = { value: "on" };
    const ctx = propagation.setBaggage(context.active(), propagation.createBaggage(entries));
    const live = currentFlags(ctx);
    expect(Object.keys(live)).toHaveLength(MAX_FLAGS);
    expect(live).not.toHaveProperty(["bad key"]);
    expect(live).not.toHaveProperty("long");
    expect(live.ok).toBe("on");
  });

  it("withFlags never stamps a key it refuses on the active span", () => {
    tracer.startActiveSpan("parent", span => {
      withFlags({ ok: "on", "bad key": "on" }, () => undefined);
      span.end();
    });
    expect(spans().parent).toMatchObject({ "feature_flag.ok": "on" });
    expect(spans().parent?.["feature_flag.bad key"]).toBeUndefined();
  });

  it("copies a point once per rollout flag, never per combination", () => {
    withFlags(
      { a: "on", b: "off", c: "on" },
      () =>
        expect(metricAttributeSets()).toEqual([
          { "feature_flag.key": "a", "feature_flag.variant": "on" },
          { "feature_flag.key": "b", "feature_flag.variant": "off" },
        ]),
      { rollout: ["a", "b"] },
    );
  });
});

describe("logFields / variantOf", () => {
  it("gives JSON log fields only when a flag is live", () => {
    expect(logFields()).toEqual({});
    withFlags({ a: "on" }, () => expect(logFields()).toEqual({ feature_flag: { a: "on" } }));
  });

  it("labels values without leaking raw JSON", () => {
    expect([true, false, 3, "blue", "", null, { x: 1 }].map(variantOf)).toEqual([
      "on", "off", "3", "blue", "empty", "null", "json",
    ]);
  });

  it("an observer that throws never breaks a flag read", async () => {
    await initFlags();
    const span = { isRecording: () => true, setAttributes: () => { throw new Error("boom"); } };
    const spy = vi.spyOn(trace, "getSpan").mockReturnValue(span as never);
    expect(flags.getBoolean("checkout-v2", { key: "u" })).toBeTypeOf("boolean");
    spy.mockRestore();
  });
});
