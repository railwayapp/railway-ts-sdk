import { Kind, parse, type SelectionSetNode } from "graphql";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  RailwayGraphQLError,
  Sandbox,
  SandboxFailedError,
  type CreateOptions,
  type SandboxInfo,
} from "../src/index.js";
import { createGraphQLWsMock } from "./graphql-ws-mock.js";
import { clearRailwayEnv, sandboxInfo } from "./test-helpers.js";

// The API's per-IP request budget; past it the IP is blocked.
const PER_IP_BUDGET_PER_10S = 1_000;
const WINDOW_MS = 10_000;
const ENVIRONMENT_ID = "environment_123";
// Backboard's complexity limit (graphql/v2/builder.ts): fields selected, fragments expanded.
const MAX_BREADTH = 500;

function breadth(query: string): number {
  const document = parse(query);
  const fragments = new Map(
    document.definitions.flatMap(d => (d.kind === Kind.FRAGMENT_DEFINITION ? [[d.name.value, d]] : [])),
  );
  const count = (set: SelectionSetNode | undefined): number =>
    (set?.selections ?? []).reduce((n, sel) => {
      if (sel.kind === Kind.FIELD) return n + 1 + count(sel.selectionSet);
      if (sel.kind === Kind.FRAGMENT_SPREAD) return n + count(fragments.get(sel.name.value)?.selectionSet);
      return n + count(sel.selectionSet);
    }, 0);
  const operation = document.definitions.find(d => d.kind === Kind.OPERATION_DEFINITION);
  return operation?.kind === Kind.OPERATION_DEFINITION ? count(operation.selectionSet) : 0;
}

interface FakeOptions {
  destroyed?: ReadonlySet<number>;
  failing?: ReadonlySet<number>;
  /** Active sandboxes already in the environment, older than any create. */
  otherActive?: number;
}

/**
 * Backboard as the SDK sees it: sandboxes come up at fixed times, and every
 * status change reaches each open sandboxInvalidation subscription at most
 * once a second with an `${environmentId}:${seq}` id (invalidation.ts).
 */
function fakeBackboard(readyAfterMs: (index: number) => number, options: FakeOptions = {}) {
  const ws = createGraphQLWsMock();
  const requestTimes: number[] = [];
  const sandboxes = new Map<string, { readyAt: number; destroyed: boolean; failing: boolean }>();
  for (let i = 0; i < (options.otherActive ?? 0); i++) {
    sandboxes.set(`other_${i}`, { readyAt: 0, destroyed: false, failing: false });
  }
  let created = 0;
  let changed = false;
  let seq = 0;

  const statusOf = (id: string): SandboxInfo => {
    const sandbox = sandboxes.get(id);
    const settled = sandbox && Date.now() >= sandbox.readyAt;
    const status = !settled ? "CREATING" : sandbox.destroyed ? "DESTROYED" : "RUNNING";
    return sandboxInfo({ id, status, environmentId: ENVIRONMENT_ID });
  };
  const failing = (id: string) => sandboxes.get(id)?.failing === true;
  const lookupError = (id: string, path: (string | number)[]) => ({
    message: `lookup of ${id} failed`,
    path,
  });

  const fetchImpl: typeof fetch = async (_input, init) => {
    requestTimes.push(Date.now());
    const body = JSON.parse(String(init?.body)) as {
      query: string;
      variables: Record<string, string | number | undefined>;
    };
    const operation = /(?:query|mutation) (\w+)/.exec(body.query)?.[1];
    if (breadth(body.query) > MAX_BREADTH) {
      return new Response(
        JSON.stringify({ errors: [{ message: `Query exceeds maximum Breadth (max: ${MAX_BREADTH})` }] }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }
    let data: Record<string, unknown> = {};
    const errors: ReturnType<typeof lookupError>[] = [];
    switch (operation) {
      case "RailwaySandboxCreate": {
        const id = `sandbox_${created}`;
        const readyAfter = readyAfterMs(created);
        sandboxes.set(id, {
          readyAt: Date.now() + readyAfter,
          destroyed: options.destroyed?.has(created) ?? false,
          failing: options.failing?.has(created) ?? false,
        });
        created++;
        setTimeout(() => (changed = true), readyAfter);
        changed = true;
        data = { sandboxCreate: statusOf(id) };
        break;
      }
      case "RailwaySandbox": {
        const id = String(body.variables.id);
        if (failing(id)) errors.push(lookupError(id, ["sandbox"]));
        data = { sandbox: failing(id) ? null : statusOf(id) };
        break;
      }
      default: {
        const fields = [...body.query.matchAll(/(\w+): sandbox\(environmentId: \$environmentId, id: \$(\w+)\)/g)];
        if (fields.length === 0) throw new Error(`unexpected operation ${operation}`);
        for (const [, alias, variable] of fields) {
          const id = String(body.variables[variable!]);
          if (failing(id)) errors.push(lookupError(id, [alias!]));
          data[alias!] = failing(id) ? null : statusOf(id);
        }
      }
    }
    return new Response(JSON.stringify(errors.length ? { data, errors } : { data }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  const tick = setInterval(() => {
    if (!changed) return;
    changed = false;
    seq++;
    for (const socket of ws.sockets) {
      if (!socket.closed && socket.sent.some(m => m.type === "subscribe")) {
        socket.serverNext(`${ENVIRONMENT_ID}:${seq}`);
      }
    }
  }, 1_000);

  const webSocketImpl = new Proxy(ws.webSocketImpl, {
    construct(target, args) {
      requestTimes.push(Date.now());
      return Reflect.construct(target, args);
    },
  });

  return {
    fetch: fetchImpl,
    webSocketImpl,
    sockets: ws.sockets,
    stop: () => clearInterval(tick),
    busiestWindow: (): number => {
      let best = 0;
      let start = 0;
      for (let end = 0; end < requestTimes.length; end++) {
        while (requestTimes[end]! - requestTimes[start]! >= WINDOW_MS) start++;
        best = Math.max(best, end - start + 1);
      }
      return best;
    },
  };
}

beforeEach(() => {
  clearRailwayEnv();
  vi.stubGlobal("WebSocket", undefined);
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

async function createBurst(n: number, readyAfterMs: (index: number) => number) {
  const backboard = fakeBackboard(readyAfterMs);
  const creates = Array.from({ length: n }, () =>
    Sandbox.create({
      token: "token_123",
      environmentId: ENVIRONMENT_ID,
      fetch: backboard.fetch,
      webSocketImpl: backboard.webSocketImpl,
    }),
  );
  await vi.advanceTimersByTimeAsync(60_000);
  const sandboxes = await Promise.all(creates);
  backboard.stop();
  return { sandboxes, backboard };
}

async function settleEach(backboard: ReturnType<typeof fakeBackboard>, creates: CreateOptions[]) {
  const results = Promise.allSettled(
    creates.map(options =>
      Sandbox.create({
        token: "token_123",
        environmentId: ENVIRONMENT_ID,
        fetch: backboard.fetch,
        webSocketImpl: backboard.webSocketImpl,
        ...options,
      }),
    ),
  );
  await vi.advanceTimersByTimeAsync(10_000);
  backboard.stop();
  return results;
}

async function settleCreates(backboard: ReturnType<typeof fakeBackboard>, n: number) {
  const results = await settleEach(backboard, Array.from({ length: n }, () => ({})));
  return results.map(r =>
    r.status === "fulfilled" ? r.value.status : (r.reason as Error).constructor,
  );
}

describe("Sandbox.create at once", () => {
  it("keeps 100 concurrent creates under the per-IP request budget", async () => {
    const { sandboxes, backboard } = await createBurst(100, i => 5_000 + i * 100);

    expect(sandboxes.map(s => s.status)).toEqual(Array(100).fill("RUNNING"));
    expect(backboard.busiestWindow()).toBeLessThan(PER_IP_BUDGET_PER_10S);
  });

  it("shares one invalidation subscription across creates in an environment", async () => {
    const { backboard } = await createBurst(10, () => 3_000);

    expect(backboard.sockets).toHaveLength(1);
  });

  it("fails a create whose sandbox is destroyed while others wait", async () => {
    const backboard = fakeBackboard(() => 3_000, { destroyed: new Set([1]) });
    expect(await settleCreates(backboard, 3)).toEqual(["RUNNING", SandboxFailedError, "RUNNING"]);
  });

  it("refreshes in one request however many sandboxes the environment holds", async () => {
    const backboard = fakeBackboard(() => 3_000, {
      destroyed: new Set([1]),
      otherActive: 1_000,
    });
    expect(await settleCreates(backboard, 2)).toEqual(["RUNNING", SandboxFailedError]);
    // The creates, then at most a poll and a wake a second and one upgrade.
    expect(backboard.busiestWindow()).toBeLessThanOrEqual(2 + 21);
  });

  it("names each failed create's own image", async () => {
    // Failing in different polls, so the last one fails after the others have settled.
    const backboard = fakeBackboard(i => 1_000 + i * 2_000, { destroyed: new Set([0, 1, 2]) });
    const results = await settleEach(backboard, [
      { image: "python:3.12-slim" },
      {},
      { image: "ghcr.io/acme/tools:1.4" },
    ]);

    const errors = results.map(r => (r.status === "rejected" ? r.reason : undefined));
    expect(errors).toEqual(Array(3).fill(expect.any(SandboxFailedError)));
    expect(errors.map(e => e.image)).toEqual(["python:3.12-slim", undefined, "ghcr.io/acme/tools:1.4"]);
    expect(backboard.sockets).toHaveLength(1);
  });

  it("fails only the create whose lookup errors", async () => {
    const backboard = fakeBackboard(() => 3_000, { failing: new Set([1]) });
    expect(await settleCreates(backboard, 3)).toEqual(["RUNNING", RailwayGraphQLError, "RUNNING"]);
  });
});
