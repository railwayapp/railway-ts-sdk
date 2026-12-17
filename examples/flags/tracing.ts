import { DiagConsoleLogger, DiagLogLevel, diag } from "@opentelemetry/api";
import { AsyncLocalStorageContextManager } from "@opentelemetry/context-async-hooks";
import { W3CBaggagePropagator } from "@opentelemetry/core";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-proto";
import { detectResourcesSync, envDetectorSync, Resource } from "@opentelemetry/resources";
import { BasicTracerProvider, BatchSpanProcessor } from "@opentelemetry/sdk-trace-base";

import { FeatureFlagSpanProcessor, instrumentFlags } from "../../src/otel/index.ts";

/** An OTLP tracer for the `checkout` service whose spans carry every flag read in scope. */
export function checkoutTracer(name: string) {
  diag.setLogger(new DiagConsoleLogger(), DiagLogLevel.WARN);
  const provider = new BasicTracerProvider({
    resource: new Resource({ "service.name": "checkout" }).merge(detectResourcesSync({ detectors: [envDetectorSync] })),
    spanProcessors: [new FeatureFlagSpanProcessor(), new BatchSpanProcessor(new OTLPTraceExporter())],
  });
  provider.register({ contextManager: new AsyncLocalStorageContextManager(), propagator: new W3CBaggagePropagator() });
  instrumentFlags();
  return { provider, tracer: provider.getTracer(name) };
}

/** A standard normal sample. */
export const gauss = () => Math.sqrt(-2 * Math.log(Math.random() || 1e-9)) * Math.cos(2 * Math.PI * Math.random());
