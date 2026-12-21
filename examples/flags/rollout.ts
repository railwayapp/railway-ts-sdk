/**
 * A checkout service whose new path ships behind `checkout-v2` while Railway ramps it.
 * Every span carries `feature_flag.checkout-v2=on|off`, which is what the rollout's goals
 * compare. Point it at a project whose flag has a rollout and watch the steps move.
 *
 * MODE picks how the new path behaves: good (the default), slow, errors, or
 * double-insert (it writes the order twice: a structural regression a few traces show).
 * CLEANED=1 runs the code after the flag was removed: always the new path, no flag read,
 * so nothing carries the flag and the rollout can retire it.
 */
import { SpanKind, SpanStatusCode } from "@opentelemetry/api";

import { flags } from "../../src/index.ts";
import { flagScope, logFields } from "../../src/otel/index.ts";
import { runExample, sleep } from "./helpers.ts";
import { checkoutTracer, gauss } from "./tracing.ts";

const FLAG = "checkout-v2";
const MODE = process.env.MODE ?? "good";
const CLEANED = process.env.CLEANED === "1";
const RPS = Number(process.env.RPS ?? 20);
const SECONDS = Number(process.env.SECONDS ?? 3_600);

const { provider, tracer } = checkoutTracer("flags-rollout-example");
const OLD_PATH = { extraMs: 0, errorRate: 0, inserts: 1 };
const MODES: Record<string, Partial<typeof OLD_PATH>> = {
  slow: { extraMs: 60 },
  errors: { errorRate: 0.08 },
  "double-insert": { inserts: 2 },
};
const NEW_PATH = { ...OLD_PATH, ...MODES[MODE] };

const insert = (extraMs: number) =>
  tracer.startActiveSpan("INSERT orders", { kind: SpanKind.CLIENT }, async db => {
    await sleep(Math.max(1, 15 + 4 * gauss() + extraMs));
    db.end();
  });

async function checkout(user: string): Promise<void> {
  await flagScope(() =>
    tracer.startActiveSpan("POST /checkout", { kind: SpanKind.SERVER }, async span => {
      const path = CLEANED || flags.getBoolean(FLAG, { key: user }) ? NEW_PATH : OLD_PATH;
      await insert(path.extraMs);
      for (let i = 1; i < path.inserts; i++) await insert(0);
      const failed = Math.random() < 0.005 + path.errorRate;
      if (failed) span.setStatus({ code: SpanStatusCode.ERROR });
      else console.log(JSON.stringify({ event: "checkout_completed", ...logFields() }));
      span.setAttribute("http.response.status_code", failed ? 500 : 200);
      span.end();
    }),
  );
}

await runExample(async () => {
  if (!CLEANED) await flags.init({ required: true });
  console.error(JSON.stringify({ flag: FLAG, mode: MODE, cleaned: CLEANED, rps: RPS }));
  const end = Date.now() + SECONDS * 1_000;
  while (Date.now() < end) {
    for (let i = 0; i < RPS; i++) void checkout(`user-${Math.floor(Math.random() * 20_000)}`);
    await sleep(1_000);
  }
  await provider.shutdown();
  flags.close();
});
