import type { RailwayClientConfig } from "../core/config.js";
import type {
  RailwaySandboxCheckpointFieldsFragment,
  RailwaySandboxExecMutation,
  RailwaySandboxFieldsFragment,
  RailwaySandboxSessionFieldsFragment,
  RailwaySandboxTemplateBuildFieldsFragment,
} from "../generated/graphql.js";

export type SandboxStatus = RailwaySandboxFieldsFragment["status"];
export type SandboxNetworkIsolation =
  RailwaySandboxFieldsFragment["networkIsolation"];
export type SandboxDomain = RailwaySandboxFieldsFragment["domains"][number];
export type SandboxInfo = RailwaySandboxFieldsFragment;
/** Why a sandbox failed, e.g. `IMAGE_NOT_FOUND`; `UNKNOWN` for anything else. */
export type SandboxFailureReason = NonNullable<RailwaySandboxFieldsFragment["failureReason"]>;

/** Final outcome of an exec; identical shape for short and long-running commands. */
export interface ExecResult {
  /** Process exit code; -1 means terminated by a signal (e.g. after `kill()`). */
  exitCode: number | null;
  stdout: string;
  stderr: string;
  /** True when captured stdout or stderr exceeded maxOutputBytes. Callbacks still receive all output. */
  truncated: boolean;
  /** True when the client-side `timeoutSec` deadline killed the command. */
  timedOut: boolean;
}

/**
 * A bootable snapshot of a sandbox's disk. `key` is the user-given name for
 * checkpoints captured with `checkpoint`, or the recipe hash for built ones.
 */
export type SandboxCheckpointInfo = RailwaySandboxCheckpointFieldsFragment;

/** State of a recipe build; READY once its checkpoint exists. */
export type SandboxTemplateBuildInfo = RailwaySandboxTemplateBuildFieldsFragment;

/** A template recipe compiled into the inputs the backend understands. */
export interface CompiledTemplate {
  readonly instructions: readonly string[];
  /** Build-time env for the build instructions; omitted when empty. */
  readonly variables?: Record<string, string>;
}

/** Reference to a saved named checkpoint (from `checkpoint` or a prior build). */
export interface NamedTemplateRef {
  readonly name: string;
}

export type TemplateSource = CompiledTemplate | NamedTemplateRef;

/** vCPU and memory for one sandbox. Omitted fields use the workspace's sandbox default. */
export interface SandboxResources {
  /** vCPUs; fractional values such as `0.5` are allowed. Capped at the workspace's VM maximum. */
  cpu?: number;
  /** Memory in decimal GB (1 GB = 1,000,000,000 bytes). Capped at the workspace's VM maximum. */
  memoryGB?: number;
}

/** A shell or exec session inside a sandbox, live or recently exited. */
export interface SandboxSessionInfo {
  /** Stable session name; pass it as `exec({ sessionName })` to reattach. */
  name: string;
  /** `SHELL` for an interactive shell, `EXEC` for a one-off command. */
  kind: RailwaySandboxSessionFieldsFragment["kind"];
  /** Whether the session's process is still alive. */
  running: boolean;
  /** Exit code once the process has exited; null while it runs. */
  exitCode: number | null;
  /** When the process exited (ISO timestamp); null while it runs. */
  exitedAt: string | null;
  /** Whether a client is connected right now. */
  attached: boolean;
  /** The command an exec session runs; empty for an interactive shell. */
  command: string;
  /** For a shell, whether a foreground program holds the terminal; null when unknown or not a shell. */
  foregroundActive: boolean | null;
  /** When the session started (ISO timestamp); null when the runtime does not report it. */
  createdAt: string | null;
}

/** Options for `sandbox.execHttp`. */
export interface ExecHttpOptions {
  /** Server-side deadline in whole seconds. Defaults to 2 minutes; capped at 10 minutes. */
  timeoutSec?: number;
}

/**
 * Result of `sandbox.execHttp`. Each stream is cut at 16,000 bytes (`truncated`). On a
 * server timeout `timedOut` is true and `exitCode` is -1.
 */
export type ExecHttpResult = RailwaySandboxExecMutation["sandboxExec"];

/** Knobs shared by every sandbox-creating call: `create`, `create(template)`, `create(checkpoint)`, and `fork`. */
export interface SandboxCreationOptions {
  /**
   * Minutes without activity before the sandbox is destroyed. Defaults to the
   * plan's default. `0` (or any value <= 0) means never idle out; only some plans
   * allow it, and create fails with the allowed range otherwise.
   */
  destroyAfterIdleMinutes?: number;
  /** @deprecated Use `destroyAfterIdleMinutes`. Passing both is rejected. */
  idleTimeoutMinutes?: number;
  /**
   * Minutes without activity before the sandbox sleeps. Omit to never sleep. Must be
   * less than a finite `destroyAfterIdleMinutes`. A sleeping sandbox keeps status
   * `RUNNING` and wakes on its next exec, SSH session, or HTTP request; its disk
   * survives, running processes and memory do not.
   */
  sleepAfterIdleMinutes?: number;
  /** vCPU and memory. Forks and checkpoint restores take their own value, not the source's. */
  resources?: SandboxResources;
  networkIsolation?: SandboxNetworkIsolation;
  /**
   * Railway-provided HTTP domains to publish. Requires `networkIsolation: "PRIVATE"`.
   * Prefix is generated from the project name when omitted.
   */
  domains?: Array<{ port: number; prefix?: string }>;
  /**
   * Region where the sandbox should run. Uses the platform default when omitted.
   * Forks, templates and checkpoints boot where their data lives; omit this for
   * them, since a different region is rejected.
   */
  region?: string;
  /** Runtime env baked into the sandbox, available to every command. Values may use Railway references (e.g. `${{shared.FOO}}`). */
  env?: Record<string, string>;
}

/** Username and password for pulling a private image. */
export interface RegistryCredentials {
  username: string;
  password: string;
}

export interface CreateOptions
  extends RailwayClientConfig,
    SandboxCreationOptions {
  /**
   * Environment to work in. Defaults to `RAILWAY_ENVIRONMENT_ID`, then to the
   * project token's environment; required with a bearer (account/workspace) token.
   */
  environmentId?: string;
  /**
   * Boot from an image in an external registry (e.g. `python:3.12-slim`)
   * instead of Railway's sandbox base image. The image's `ENV` and `WORKDIR`
   * apply, and forks and checkpoints keep them. Cannot be combined with a
   * template, checkpoint, or fork. Images on Railway's own registry are refused.
   */
  image?: string;
  /** Credentials to pull a private `image`. Pro plan only; requires `image`. */
  registryCredentials?: RegistryCredentials;
}

/** Options for creating from a checkpoint or template: `image` names another boot source. */
export type CreateFromSourceOptions = Omit<CreateOptions, "image" | "registryCredentials">;

export type ForkOptions = SandboxCreationOptions;

export interface ConnectOptions extends RailwayClientConfig {
  /**
   * Environment to work in. Defaults to `RAILWAY_ENVIRONMENT_ID`, then to the
   * project token's environment; required with a bearer (account/workspace) token.
   */
  environmentId?: string;
}

export interface ListOptions extends RailwayClientConfig {
  /**
   * Environment to work in. Defaults to `RAILWAY_ENVIRONMENT_ID`, then to the
   * project token's environment; required with a bearer (account/workspace) token.
   */
  environmentId?: string;
  first?: number;
  after?: string;
}

/** Reattach to an exec started earlier (its name comes from `ExecHandle.sessionName`). */
export interface ExecReattachTarget {
  sessionName: string;
}

export type ExecTarget = string | ExecReattachTarget;

/** Signal names accepted by `ExecHandle.kill()` (sent to the process group). */
export type ExecSignal = "HUP" | "INT" | "QUIT" | "KILL" | "TERM";

/** Host-to-command stdin. Await writes for backpressure; end sends EOF. */
export interface ExecStdin {
  write(data: string | Uint8Array): Promise<void>;
  end(): Promise<void>;
}

export interface ExecOptions {
  /**
   * Kill the command after this many seconds and resolve with
   * `timedOut: true`. Sends TERM, escalating to KILL after 5 seconds; a
   * confirmed kill reports `exitCode: -1`, and an unconfirmed one `null`. The
   * deadline starts once the command has been sent.
   */
  timeoutSec?: number;
  /** Abort setup or terminate and reject with the signal's reason. Unconfirmed termination rejects with a connection error. */
  signal?: AbortSignal;
  /**
   * Keep stdin open for handle.stdin.write/end. Defaults to false (immediate EOF).
   * Requires exec control; an older tcp-proxy rejects with ExecControlUnsupportedError.
   */
  stdin?: boolean;
  /**
   * Skip durable session creation. Cannot be reattached or detached. Fresh execs only.
   * Requires exec control (signal delivery and process-group cleanup when the
   * attachment disconnects); an older tcp-proxy rejects with ExecControlUnsupportedError.
   */
  ephemeral?: boolean;
  /** Capture output in the result (default true). Set false for callback-only streaming. */
  captureOutput?: boolean;
  /**
   * Maximum captured UTF-8 bytes per stream; unbounded by default. Past it the
   * result sets `truncated`. Callbacks are not capped.
   */
  maxOutputBytes?: number;
  /**
   * Working directory for the command. Defaults to the image's `WORKDIR` for a
   * sandbox booted from an `image` (and its forks and checkpoints), else `/`.
   * The exec fails if the directory does not exist.
   * Fresh execs only — rejected on reattach (`exec({ sessionName })`).
   */
  cwd?: string;
  /**
   * Extra environment variables for this command, layered over the sandbox's
   * own env (these take precedence). Fresh execs only — rejected on reattach
   * (`exec({ sessionName })`).
   */
  env?: Record<string, string>;
  /** Receives each stdout chunk as it arrives, even beyond `maxOutputBytes`. A throw rejects the exec. */
  onStdout?: (chunk: string) => void;
  /** Receives each stderr chunk as it arrives, even beyond `maxOutputBytes`. A throw rejects the exec. */
  onStderr?: (chunk: string) => void;
  /**
   * On reattach (`exec({ sessionName })`), set `true` to resume from the
   * server's last-read cursor — exact, but lossy if a previous reading client
   * didn't keep up before detaching. Defaults to `false`: replay all retained
   * logs for the session (lossless, may repeat output an earlier reader saw).
   * Ignored on a fresh exec.
   */
  resumeFromLastRead?: boolean;
}

/** A directory entry or stat result from the sandbox filesystem. */
export interface SandboxFileEntry {
  /** Base name (no directory prefix). */
  name: string;
  /** Size in bytes. */
  size: number;
  /**
   * File mode. The low 9 bits (`mode & 0o777`) are the POSIX permission
   * bits; higher bits encode the file type in a non-POSIX layout, so use
   * `isDir` rather than masking type bits.
   */
  mode: number;
  isDir: boolean;
  /** Modification time, RFC 3339 UTC. */
  modTime: string;
}

export type FileReadFormat = "text" | "bytes" | "stream";

export interface FileReadOptions {
  /** Start reading at this non-negative byte offset. Mutually exclusive with `fromEnd`. */
  offset?: number;
  /** Read at most this many bytes (to EOF when omitted). Must be positive. */
  length?: number;
  /** Read the last `length` bytes (a tail read). Requires `length`. */
  fromEnd?: boolean;
}

/**
 * Content accepted by `files.write`. Streams and async iterables upload
 * without buffering, so pushes larger than memory are safe, but they are
 * one-shot: a session dropped mid-stream can't be retried. Pass a factory
 * (`() => stream`) when the content can be produced again; the write is then
 * retried automatically like the in-memory forms.
 */
export type FileWriteData =
  | string
  | Uint8Array
  | ArrayBuffer
  | Blob
  | ReadableStream<Uint8Array>
  | AsyncIterable<Uint8Array>
  | (() => ReadableStream<Uint8Array> | AsyncIterable<Uint8Array>);

export interface FileWriteOptions {
  /**
   * POSIX permission bits for the file (e.g. `0o755`), applied right after
   * the upload completes. Files default to `0644` when omitted.
   */
  mode?: number;
}

export interface TemplateBuildOptions extends RailwayClientConfig {
  /**
   * Environment to work in. Defaults to `RAILWAY_ENVIRONMENT_ID`, then to the
   * project token's environment; required with a bearer (account/workspace) token.
   */
  environmentId?: string;
  /** Region the build sandbox runs in; sandboxes created from the template boot there. */
  region?: string;
}

/** Connection/environment options for the checkpoint statics (`Sandbox.checkpoints` etc.). */
export interface CheckpointOptions extends RailwayClientConfig {
  /**
   * Environment to work in. Defaults to `RAILWAY_ENVIRONMENT_ID`, then to the
   * project token's environment; required with a bearer (account/workspace) token.
   */
  environmentId?: string;
}
