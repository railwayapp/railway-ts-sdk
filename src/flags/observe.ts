import type { Evaluation, SignalExpression, SignalRuleset } from "./types.js";

export interface EvaluatedFlag {
  name: string;
  /** The flag has a percentage rule, so its subjects are split whatever this one got. */
  rollout: boolean;
}

export type EvaluationObserver = (flag: EvaluatedFlag, evaluation: Evaluation<unknown>) => void;

// On globalThis so the separately bundled `railway/otel` entry sees the same set.
const KEY = Symbol.for("railway.flags.evaluationObservers");

function observers(): Set<EvaluationObserver> {
  const g = globalThis as { [KEY]?: Set<EvaluationObserver> };
  g[KEY] ??= new Set();
  return g[KEY];
}

/** Call fn after every flag evaluation. Returns the unsubscribe. */
export function observeEvaluations(fn: EvaluationObserver): () => void {
  observers().add(fn);
  return () => {
    observers().delete(fn);
  };
}

function hasBucket(expr: SignalExpression): boolean {
  if ("bucket" in expr) return true;
  if ("and" in expr) return expr.and.some(hasBucket);
  if ("or" in expr) return expr.or.some(hasBucket);
  if ("not" in expr) return hasBucket(expr.not);
  return false;
}

const rollouts = new WeakMap<SignalRuleset, boolean>();

export function notifyEvaluation(
  name: string,
  ruleset: SignalRuleset | undefined,
  evaluation: Evaluation<unknown>,
): void {
  const set = observers();
  if (set.size === 0) return;
  let rollout = false;
  if (ruleset != null) {
    if (rollouts.has(ruleset)) rollout = rollouts.get(ruleset) === true;
    else {
      rollout = ruleset.rules.some(r => hasBucket(r.expression));
      rollouts.set(ruleset, rollout);
    }
  }
  for (const fn of set) {
    try {
      fn({ name, rollout }, evaluation);
    } catch {
      // An observer must never break a flag read.
    }
  }
}
