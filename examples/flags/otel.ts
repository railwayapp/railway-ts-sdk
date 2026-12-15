/**
 * Flags as an observability dimension: simulated checkout traffic with `checkout-v2` at a
 * percentage rollout, traced with OpenTelemetry. Every span carries
 * `feature_flag.checkout-v2=on|off`, so on Railway this splits latency by the flag:
 *
 *   spans{kind=server} rollup histogram(duration) by @feature_flag."checkout-v2" | p95
 *
 * Spans go to OTEL_EXPORTER_OTLP_TRACES_ENDPOINT (or OTEL_EXPORTER_OTLP_ENDPOINT, which
 * Railway sets for traced services); resource attributes come from OTEL_RESOURCE_ATTRIBUTES.
 * SEED=1 creates the flag in your project first (ROLLOUT, default 0.3).
 */
import { DiagConsoleLogger, DiagLogLevel, diag, SpanKind, SpanStatusCode } from "@opentelemetry/api";
import { AsyncLocalStorageContextManager } from "@opentelemetry/context-async-hooks";
import { W3CBaggagePropagator } from "@opentelemetry/core";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-proto";
import { detectResourcesSync, envDetectorSync, Resource } from "@opentelemetry/resources";
import { BasicTracerProvider, BatchSpanProcessor } from "@opentelemetry/sdk-trace-base";

import { flags } from "../../src/index.ts";
import { FeatureFlagSpanProcessor, flagScope, instrumentFlags, logFields } from "../../src/otel/index.ts";
import { runExample, sleep } from "./helpers.ts";

const FLAG = "checkout-v2";
const num = (k: string, d: number) => Number(process.env[k] ?? d);
const ROLLOUT = num("ROLLOUT", 0.3);
const RPS = num("RPS", 20);
const SECONDS = num("SECONDS", 300);
const EXTRA_MS = num("EXTRA_MS", 40);
const EXTRA_ERR = num("EXTRA_ERR", 0.03);

diag.setLogger(new DiagConsoleLogger(), DiagLogLevel.WARN);
const provider = new BasicTracerProvider({
  resource: new Resource({ "service.name": "checkout" }).merge(
    detectResourcesSync({ detectors: [envDetectorSync] }),
  ),
  spanProcessors: [new FeatureFlagSpanProcessor(), new BatchSpanProcessor(new OTLPTraceExporter())],
});
provider.register({
  contextManager: new AsyncLocalStorageContextManager(),
  propagator: new W3CBaggagePropagator(),
});
instrumentFlags();
const tracer = provider.getTracer("flags-otel-example");

const gauss = () => Math.sqrt(-2 * Math.log(Math.random() || 1e-9)) * Math.cos(2 * Math.PI * Math.random());

async function checkout(user: string): Promise<void> {
  await flagScope(() =>
    tracer.startActiveSpan("POST /checkout", { kind: SpanKind.SERVER }, async span => {
      const on = flags.getBoolean(FLAG, { key: user });
      await tracer.startActiveSpan("db.query", { kind: SpanKind.CLIENT }, async db => {
        await sleep(Math.max(1, 20 + 5 * gauss() + (on ? EXTRA_MS : 0)));
        db.end();
      });
      const failed = Math.random() < 0.01 + (on ? EXTRA_ERR : 0);
      if (failed) {
        span.setStatus({ code: SpanStatusCode.ERROR });
        console.error(JSON.stringify({ level: "error", msg: "checkout failed", ...logFields() }));
      }
      span.setAttribute("http.response.status_code", failed ? 500 : 200);
      span.end();
    }),
  );
}

function authHeaders(): Record<string, string> {
  const token = process.env.RAILWAY_TOKEN;
  return token
    ? { "project-access-token": token }
    : { authorization: `Bearer ${process.env.RAILWAY_API_TOKEN ?? ""}` };
}

async function gql(mutation: string, input: unknown): Promise<void> {
  const endpoint = process.env.RAILWAY_GRAPHQL_ENDPOINT ?? "https://backboard.railway.com/graphql/v2";
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json", ...authHeaders() },
    body: JSON.stringify({ query: `mutation ($input: ${mutation}Input!) { ${mutation[0]?.toLowerCase()}${mutation.slice(1)}(input: $input) { id } }`, variables: { input } }),
  });
  const error = ((await res.json()) as { errors?: { message: string }[] }).errors?.[0]?.message;
  if (error && !/exist/i.test(error)) throw new Error(`${mutation}: ${error}`);
}

/** Create the flag with a percentage rule, through the public GraphQL API. */
async function seed(): Promise<void> {
  const projectId = process.env.RAILWAY_PROJECT_ID;
  if (!projectId) throw new Error("SEED=1 needs RAILWAY_PROJECT_ID");
  const owner = `project:${projectId}`;
  await gql("SignalCreate", { owner, name: FLAG, type: "bool", default: false });
  await gql("SignalRuleSet", {
    owner,
    name: FLAG,
    ruleId: "rollout",
    expression: { bucket: { attr: "key" }, op: "lt", value: ROLLOUT },
    value: true,
  });
}

await runExample(async () => {
  if (process.env.SEED === "1") await seed();
  await flags.init({ required: true });
  if (!flags.has(FLAG)) throw new Error(`no flag ${FLAG} in this project; run with SEED=1`);
  console.log(JSON.stringify({ flag: FLAG, rps: RPS, seconds: SECONDS }));
  const end = Date.now() + SECONDS * 1000;
  let sent = 0;
  while (Date.now() < end) {
    for (let i = 0; i < RPS; i++) void checkout(`user-${Math.floor(Math.random() * 5000)}`);
    sent += RPS;
    await sleep(1000);
  }
  await sleep(500);
  await provider.shutdown();
  flags.close();
  console.log(JSON.stringify({ sent, done: true }));
});
