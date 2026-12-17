import {
  engineFromOptions,
  type SandboxEngine,
} from "./engine.js";
import { SandboxNotFoundError } from "./errors.js";
import {
  compileSandboxTemplate,
  createSandboxTemplate,
  isSandboxTemplate,
  type SandboxTemplate,
} from "./template.js";
import type { ExecHandle } from "./exec.js";
import type { SandboxFiles } from "./files.js";
import type {
  CheckpointOptions,
  ConnectOptions,
  CreateFromSourceOptions,
  CreateOptions,
  ExecHttpOptions,
  ExecHttpResult,
  ExecOptions,
  ExecReattachTarget,
  ExecResult,
  ExecTarget,
  ForkOptions,
  ListOptions,
  SandboxCheckpointInfo,
  SandboxDomain,
  SandboxFailureReason,
  SandboxInfo,
  SandboxNetworkIsolation,
  SandboxSessionInfo,
  SandboxStatus,
} from "./types.js";

/**
 * A live Railway sandbox. There is no separate client: a sandbox always comes
 * from somewhere — nothing (`Sandbox.create`), an id (`Sandbox.connect`), a
 * reusable base (`Sandbox.template()`), or a saved checkpoint
 * (`Sandbox.create(name)`). The constructor is private; use the
 * static factories.
 */
export class Sandbox implements AsyncDisposable {
  readonly #engine: SandboxEngine;
  #info: SandboxInfo;
  #files: SandboxFiles | undefined;

  private constructor(engine: SandboxEngine, info: SandboxInfo) {
    this.#engine = engine;
    this.#info = info;
  }

  get id(): string {
    return this.#info.id;
  }

  get status(): SandboxStatus {
    return this.#info.status;
  }

  /** Network access mode: `ISOLATED` (NAT egress only) or `PRIVATE` (joins the environment private network). */
  get networkIsolation(): SandboxNetworkIsolation {
    return this.#info.networkIsolation;
  }

  /** Railway-provided HTTP domains published for this sandbox. Empty when none. */
  get domains(): SandboxDomain[] {
    return this.#info.domains;
  }

  get environmentId(): string {
    return this.#info.environmentId;
  }

  get region(): string {
    return this.#info.region;
  }

  /** Minutes without activity before the sandbox is destroyed. `0` never idles out; null once destroyed or when it can't be read. */
  get destroyAfterIdleMinutes(): number | null {
    return this.#info.destroyAfterIdleMinutes ?? null;
  }

  /** @deprecated Use `destroyAfterIdleMinutes`. */
  get idleTimeoutMinutes(): number | null {
    return this.destroyAfterIdleMinutes;
  }

  /** Minutes without activity before the sandbox sleeps; null when it never sleeps. */
  get sleepAfterIdleMinutes(): number | null {
    return this.#info.sleepAfterIdleMinutes ?? null;
  }

  /**
   * Whether the sandbox was asleep when last read (`refresh`, `heartbeat`). A sleeping
   * sandbox keeps status `RUNNING` and wakes on its next exec, SSH session, or HTTP request.
   */
  get sleeping(): boolean {
    return this.#info.sleeping;
  }

  get createdAt(): string {
    return this.#info.createdAt;
  }

  /**
   * The external registry image this sandbox booted from, as given at create
   * (lowercased). Null for the base image, templates, checkpoints, and forks.
   */
  get image(): string | null {
    return this.#info.image ?? null;
  }

  /** Why the sandbox failed (e.g. `IMAGE_NOT_FOUND`); null unless it failed. */
  get failureReason(): SandboxFailureReason | null {
    return this.#info.failureReason ?? null;
  }

  /** Return a new immutable sandbox template. */
  static template(): SandboxTemplate {
    return createSandboxTemplate();
  }

  /** Boot from a saved checkpoint (one captured with `checkpoint`). */
  static create(checkpointName: string, options?: CreateFromSourceOptions): Promise<Sandbox>;
  static create(
    template: SandboxTemplate,
    options?: CreateFromSourceOptions,
  ): Promise<Sandbox>;
  static create(source: Sandbox, options?: ForkOptions): Promise<Sandbox>;
  static create(options?: CreateOptions): Promise<Sandbox>;
  static async create(
    sourceOrOptions: string | SandboxTemplate | Sandbox | CreateOptions = {},
    maybeOptions: CreateOptions = {},
  ): Promise<Sandbox> {
    if (
      !isCreateOptions(sourceOrOptions) &&
      (maybeOptions.image !== undefined || maybeOptions.registryCredentials !== undefined)
    ) {
      throw new TypeError(
        "`image` boots a new sandbox; it cannot be combined with a checkpoint, template, or fork source.",
      );
    }
    if (typeof sourceOrOptions === "string") {
      const name = sourceOrOptions.trim();
      if (name === "") {
        throw new TypeError("Checkpoint name must be a non-empty string.");
      }
      const engine = await engineFromOptions(maybeOptions);
      const info = await engine.create(maybeOptions, { name });
      return new Sandbox(engine, info);
    }

    if (sourceOrOptions instanceof Sandbox) {
      return sourceOrOptions.fork(maybeOptions);
    }

    if (isSandboxTemplate(sourceOrOptions)) {
      const engine = await engineFromOptions(maybeOptions);
      const compiled = compileSandboxTemplate(sourceOrOptions);
      if (compiled.instructions.length === 0) {
        // No build steps → nothing to build. Build-time variables have no
        // effect; runtime env still comes from `create({ env })`.
        return new Sandbox(engine, await engine.create(maybeOptions));
      }
      await engine.buildTemplateUntilReady(compiled, maybeOptions.region);
      const info = await engine.create(maybeOptions, compiled);
      return new Sandbox(engine, info);
    }

    const engine = await engineFromOptions(sourceOrOptions);
    const info = await engine.create(sourceOrOptions);
    return new Sandbox(engine, info);
  }

  static async connect(
    id: string,
    options: ConnectOptions = {},
  ): Promise<Sandbox> {
    const engine = await engineFromOptions(options);
    const info = await engine.get(id);
    if (!info) {
      throw new SandboxNotFoundError({ id, environmentId: engine.environmentId });
    }
    return new Sandbox(engine, info);
  }

  static async list(options: ListOptions = {}): Promise<SandboxInfo[]> {
    const engine = await engineFromOptions(options);
    return engine.list(options);
  }

  /** List the environment's named checkpoints (newest first). */
  static async checkpoints(
    options: CheckpointOptions = {},
  ): Promise<SandboxCheckpointInfo[]> {
    const engine = await engineFromOptions(options);
    return engine.listCheckpoints();
  }

  /** Rename a checkpoint by id; new sandboxes boot from it via the new name. */
  static async renameCheckpoint(
    id: string,
    name: string,
    options: CheckpointOptions = {},
  ): Promise<SandboxCheckpointInfo> {
    const trimmed = name.trim();
    if (trimmed === "") {
      throw new TypeError("Checkpoint name must be a non-empty string.");
    }
    const engine = await engineFromOptions(options);
    return engine.renameCheckpoint(id, trimmed);
  }

  /** Delete a checkpoint by id (find it by `key` via `Sandbox.checkpoints`). */
  static async deleteCheckpoint(
    id: string,
    options: CheckpointOptions = {},
  ): Promise<void> {
    const engine = await engineFromOptions(options);
    await engine.deleteCheckpoint(id);
  }

  /**
   * Run a command. Awaiting the handle resolves the final `ExecResult` —
   * short commands return directly, long-running ones transparently stream
   * output (see `ExecOptions.onStdout`/`onStderr`) until the command exits.
   * The handle also exposes `sessionName` and `kill()`. A `timeoutSec` deadline
   * kills the command and resolves with `timedOut: true` rather than
   * rejecting.
   */
  exec(command: string, options?: ExecOptions): ExecHandle;
  /** Reattach to a running exec by session name; resumes the retained output. */
  exec(target: ExecReattachTarget, options?: ExecOptions): ExecHandle;
  exec(target: ExecTarget, options: ExecOptions = {}): ExecHandle {
    return this.#engine.exec(this.id, target, options);
  }

  /**
   * File operations on this sandbox's filesystem: `read`, `write`, `list`,
   * `stat`, `exists`, `mkdir`, `remove`, `rename`. Reads and writes stream,
   * so files larger than memory transfer safely.
   */
  get files(): SandboxFiles {
    this.#files ??= this.#engine.files(this.id);
    return this.#files;
  }

  /**
   * Fork this running sandbox into a new, independent one. Clones the
   * filesystem (a fresh boot, not live processes) into the same environment.
   */
  async fork(options?: ForkOptions): Promise<Sandbox> {
    const info = await this.#engine.fork(this.id, options);
    return new Sandbox(this.#engine, info);
  }

  /**
   * Capture this sandbox's current disk into a reusable named checkpoint,
   * bootable as soon as this resolves. The sandbox must be running. Reusing an
   * existing name replaces that checkpoint. Boot new sandboxes from it with
   * `Sandbox.create(name)`; they start in this sandbox's region.
   */
  async checkpoint(name: string): Promise<SandboxCheckpointInfo> {
    const trimmed = name.trim();
    if (trimmed === "") {
      throw new TypeError("Checkpoint name must be a non-empty string.");
    }
    return this.#engine.checkpoint(this.id, trimmed);
  }

  async destroy(): Promise<void> {
    await this.#engine.destroy(this.id);
  }

  /**
   * Shells and exec sessions in this sandbox, running or recently exited.
   * Reattach to one with `exec({ sessionName })`. Resolves null when the
   * sandbox's runtime cannot report sessions.
   */
  async sessions(): Promise<SandboxSessionInfo[] | null> {
    return this.#engine.sessions(this.id);
  }

  /**
   * Run a command in one HTTPS request and get its result. No streaming, stdin,
   * or cancellation: use it where a WebSocket isn't practical (short-lived
   * functions, HTTP-only harnesses), and `exec` everywhere else. Each stream is cut at 16,000 bytes; the server timeout is
   * 2 minutes by default and 10 at most.
   */
  async execHttp(command: string, options: ExecHttpOptions = {}): Promise<ExecHttpResult> {
    return this.#engine.execHttp(this.id, command, options);
  }

  /** Reset the idle countdown and refresh this handle. Does not change the configured timeout. */
  async heartbeat(): Promise<this> {
    this.#info = await this.#engine.heartbeat(this.id);
    return this;
  }

  /** Re-reads the sandbox to refresh `status` and other fields in place. */
  async refresh(): Promise<this> {
    const info = await this.#engine.get(this.id);
    if (!info) {
      throw new SandboxNotFoundError({
        id: this.id,
        environmentId: this.environmentId,
      });
    }
    this.#info = info;
    return this;
  }

  async [Symbol.asyncDispose](): Promise<void> {
    await this.destroy();
  }

  toJSON(): SandboxInfo {
    return { ...this.#info };
  }
}

function isCreateOptions(
  value: string | SandboxTemplate | Sandbox | CreateOptions,
): value is CreateOptions {
  return typeof value !== "string" && !(value instanceof Sandbox) && !isSandboxTemplate(value);
}
