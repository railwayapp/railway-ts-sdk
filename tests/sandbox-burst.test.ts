import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Sandbox, SandboxFailedError, type SandboxInfo } from "../src/index.js";
import { createGraphQLWsMock } from "./graphql-ws-mock.js";
import { clearRailwayEnv, sandboxInfo } from "./test-helpers.js";

// The API's per-IP request budget; past it the IP is blocked.
const PER_IP_BUDGET_PER_10S = 1_000;
const WINDOW_MS = 10_000;
const ENVIRONMENT_ID = "environment_123";

/**
 * Backboard as the SDK sees it: sandboxes come up at fixed times, and every
 * status change reaches each open sandboxInvalidation subscription at most
 * once a second with an `${environmentId}:${seq}` id (invalidation.ts).
 */
function fakeBackboard(
  readyAfterMs: (index: number) => number,
  destroyedIndexes: ReadonlySet<number> = new Set(),
) {
  const ws = createGraphQLWsMock();
  const requestTimes: number[] = [];
  const sandboxes = new Map<string, { readyAt: number; destroyed: boolean }>();
  let changed = false;
  let seq = 0;

  const statusOf = (id: string): SandboxInfo => {
    const sandbox = sandboxes.get(id);
    const settled = sandbox && Date.now() >= sandbox.readyAt;
    const status = !settled ? "CREATING" : sandbox.destroyed ? "DESTROYED" : "RUNNING";
    return sandboxInfo({ id, status, environmentId: ENVIRONMENT_ID });
  };

  const fetchImpl: typeof fetch = async (_input, init) => {
    requestTimes.push(Date.now());
    const body = JSON.parse(String(init?.body)) as {
      query: string;
      variables: { id?: string };
    };
    const operation = /(?:query|mutation) (\w+)/.exec(body.query)?.[1];
    let data: unknown;
    switch (operation) {
      case "RailwaySandboxCreate": {
        const id = `sandbox_${sandboxes.size}`;
        const readyAfter = readyAfterMs(sandboxes.size);
        sandboxes.set(id, {
          readyAt: Date.now() + readyAfter,
          destroyed: destroyedIndexes.has(sandboxes.size),
        });
        setTimeout(() => (changed = true), readyAfter);
        changed = true;
        data = { sandboxCreate: statusOf(id) };
        break;
      }
      case "RailwaySandbox":
        data = { sandbox: statusOf(body.variables.id ?? "") };
        break;
      case "RailwayActiveSandboxes":
        data = {
          sandboxes: {
            edges: [...sandboxes.keys()]
              .map(id => ({ node: statusOf(id) }))
              .filter(({ node }) => node.status !== "DESTROYED"),
            pageInfo: { hasNextPage: false, endCursor: null },
          },
        };
        break;
      default:
        throw new Error(`unexpected operation ${operation}`);
    }
    return new Response(JSON.stringify({ data }), {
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
    const backboard = fakeBackboard(() => 3_000, new Set([1]));
    const create = () =>
      Sandbox.create({
        token: "token_123",
        environmentId: ENVIRONMENT_ID,
        fetch: backboard.fetch,
        webSocketImpl: backboard.webSocketImpl,
      });
    const results = Promise.allSettled([create(), create(), create()]);
    await vi.advanceTimersByTimeAsync(10_000);
    backboard.stop();

    const [first, second, third] = await results;
    expect(first.status).toBe("fulfilled");
    expect(second.status === "rejected" && second.reason).toBeInstanceOf(SandboxFailedError);
    expect(third.status).toBe("fulfilled");
  });
});
