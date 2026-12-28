import {
  deriveInternalGraphQLWsEndpoint,
  type NormalizedRailwayClientConfig,
} from "../core/config.js";
import {
  subscribeGraphQL,
  type GraphQLSubscription,
} from "../core/graphql-subscription.js";
import type { SandboxInfo } from "./types.js";

const SANDBOX_INVALIDATION =
  "subscription RailwaySandboxInvalidation($environmentId: String!) { sandboxInvalidation(environmentId: $environmentId) { id } }";

export interface RunningWatchOptions {
  config: NormalizedRailwayClientConfig;
  environmentId: string;
  delays: { initialMs: number; maxMs: number };
  /** Current state of each id: null when it no longer exists, an Error when its lookup failed. */
  refresh(ids: string[]): Promise<Map<string, SandboxInfo | null | Error>>;
  /** Returns the sandbox once ready, undefined to keep waiting; throws to fail the wait. */
  settle(info: SandboxInfo | null, id: string, startedAt: number): SandboxInfo | undefined;
}

interface Waiter {
  startedAt: number;
  /** Kept per create, not per watch: it carries that create's image and logger. */
  settle: RunningWatchOptions["settle"];
  resolve(info: SandboxInfo): void;
  reject(error: unknown): void;
}

// The invalidation names the environment, not the sandbox, so every waiter in
// an environment shares one subscription and one refresh per wake.
const watches = new Map<string, EnvironmentWatch>();

export function waitForRunning(
  options: RunningWatchOptions,
  id: string,
): Promise<SandboxInfo> {
  const key = [options.config.endpoint, options.config.token, options.environmentId].join("\n");
  let watch = watches.get(key);
  if (!watch) {
    watch = new EnvironmentWatch(options, () => watches.delete(key));
    watches.set(key, watch);
  }
  return watch.add(id, options.settle);
}

class EnvironmentWatch {
  readonly #options: Omit<RunningWatchOptions, "settle">;
  readonly #onIdle: () => void;
  readonly #waiters = new Map<string, Waiter>();
  readonly #subscription: GraphQLSubscription | undefined;
  #delay: number;
  #pending = false;
  #wake: (() => void) | undefined;

  constructor(options: Omit<RunningWatchOptions, "settle">, onIdle: () => void) {
    this.#options = options;
    this.#onIdle = onIdle;
    this.#delay = options.delays.initialMs;
    const endpoint = deriveInternalGraphQLWsEndpoint(options.config.endpoint);
    this.#subscription =
      endpoint === undefined
        ? undefined
        : subscribeGraphQL(options.config, {
            endpoint,
            query: SANDBOX_INVALIDATION,
            variables: { environmentId: options.environmentId },
            onNext: () => {
              if (this.#wake) this.#wake();
              else this.#pending = true;
            },
          });
    void this.#run();
  }

  add(id: string, settle: Waiter["settle"]): Promise<SandboxInfo> {
    this.#delay = this.#options.delays.initialMs;
    return new Promise((resolve, reject) => {
      this.#waiters.set(id, { startedAt: Date.now(), settle, resolve, reject });
    });
  }

  async #run(): Promise<void> {
    try {
      do {
        await this.#sleep(this.#delay);
        await this.#refresh();
        this.#delay = Math.min(this.#delay * 2, this.#options.delays.maxMs);
      } while (this.#waiters.size > 0);
    } finally {
      this.#onIdle();
      this.#subscription?.close();
    }
  }

  async #refresh(): Promise<void> {
    const ids = [...this.#waiters.keys()];
    let infos: Map<string, SandboxInfo | null | Error>;
    try {
      infos = await this.#options.refresh(ids);
    } catch (error) {
      for (const id of ids) this.#finish(id, waiter => waiter.reject(error));
      return;
    }
    for (const id of ids) {
      const waiter = this.#waiters.get(id);
      if (!waiter) continue;
      try {
        const info = infos.get(id) ?? null;
        if (info instanceof Error) throw info;
        const ready = waiter.settle(info, id, waiter.startedAt);
        if (ready) this.#finish(id, w => w.resolve(ready));
      } catch (error) {
        this.#finish(id, w => w.reject(error));
      }
    }
  }

  #finish(id: string, settle: (waiter: Waiter) => void): void {
    const waiter = this.#waiters.get(id);
    if (!waiter) return;
    this.#waiters.delete(id);
    settle(waiter);
  }

  #sleep(ms: number): Promise<void> {
    if (this.#pending) {
      this.#pending = false;
      return Promise.resolve();
    }
    return new Promise(resolve => {
      const done = (): void => {
        clearTimeout(timer);
        this.#wake = undefined;
        resolve();
      };
      const timer = setTimeout(done, ms);
      this.#wake = done;
    });
  }
}
