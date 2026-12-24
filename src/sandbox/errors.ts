import { RailwayConnectionError, RailwayError } from "../core/errors.js";
import type { SandboxFailureReason, SandboxStatus } from "./types.js";

/** The exec transport failed before a valid remote exit; retained output may be incomplete. */
export class ExecInterruptedError extends RailwayConnectionError {
  readonly stdout: string;
  readonly stderr: string;

  constructor(args: {
    closeCode?: number;
    reason: string;
    stdout: string;
    stderr: string;
    cause?: unknown;
  }) {
    super({
      message:
        `The exec session closed before the command reported an exit ` +
        (args.closeCode === undefined
          ? `(${args.reason || "invalid exec protocol"}). `
          : `(code ${args.closeCode}${args.reason ? `: ${args.reason}` : ""}). `) +
        (args.closeCode === 1009
          ? `The exec output exceeded the WebSocket message size limit; ` +
            `the command's outcome is unknown, and the sandbox may still be running.`
          : `The command's outcome is unknown; the sandbox may have been destroyed.`),
      ...(args.closeCode === undefined ? {} : { closeCode: args.closeCode }),
      cause: args.cause,
    });
    this.stdout = args.stdout;
    this.stderr = args.stderr;
  }
}

export class SandboxNotFoundError extends RailwayError {
  readonly id: string;
  readonly environmentId: string;

  constructor(args: { id: string; environmentId: string }) {
    super(
      `Sandbox "${args.id}" was not found in environment "${args.environmentId}".`,
    );
    this.id = args.id;
    this.environmentId = args.environmentId;
  }
}

/** A sandbox reached FAILED/DESTROYING/DESTROYED before becoming RUNNING. */
export class SandboxFailedError extends RailwayError {
  readonly id: string;
  readonly status: SandboxStatus;
  /** The external image the sandbox was booting from, when it had one. */
  readonly image?: string;
  /** Why it failed, when the platform reports it (e.g. `IMAGE_NOT_FOUND`). */
  readonly reason?: SandboxFailureReason;

  constructor(args: {
    id: string;
    status: SandboxStatus;
    image?: string | undefined;
    reason?: SandboxFailureReason | null | undefined;
  }) {
    super(
      `Sandbox "${args.id}" entered terminal state "${args.status}" before becoming ready.` +
        failureDetail(args.image, args.reason ?? undefined),
    );
    this.id = args.id;
    this.status = args.status;
    if (args.image) this.image = args.image;
    if (args.reason) this.reason = args.reason;
  }
}

function failureDetail(image: string | undefined, reason: SandboxFailureReason | undefined): string {
  const ref = `"${image ?? "the image"}"`;
  switch (reason) {
    case "IMAGE_NOT_FOUND":
      return ` Image ${ref} was not found: check the name and tag.`;
    case "IMAGE_UNAUTHORIZED":
      // Docker Hub and GHCR answer this way for a repository that does not exist, too.
      return ` The registry refused to pull ${ref}: check the name, or, for a private image, pass or check \`registryCredentials\`.`;
    case "IMAGE_FORBIDDEN":
      return ` The registry credentials cannot pull ${ref}.`;
    case "IMAGE_UNSUPPORTED":
      return ` Image ${ref} is in a format or for a platform sandboxes cannot run.`;
    case "IMAGE_TOO_LARGE":
      return ` Image ${ref} is larger than sandboxes allow.`;
    case "IMAGE_INVALID":
      return ` ${ref} is not a valid image reference.`;
    case "IMAGE_BAD_IMAGE":
      return ` Image ${ref} could not be unpacked.`;
    default:
      return image
        ? ` It was booting from image ${ref}: check that the reference exists and, for a private image, the registry credentials.`
        : "";
  }
}

/** A server-side template build finished in the FAILED state. */
export class SandboxTemplateBuildError extends RailwayError {
  readonly templateId: string;
  readonly environmentId: string;

  constructor(args: { templateId: string; environmentId: string }) {
    super(
      `Sandbox template "${args.templateId}" failed to build in environment "${args.environmentId}".`,
    );
    this.templateId = args.templateId;
    this.environmentId = args.environmentId;
  }
}

/** A file operation was rejected by the sandbox (the message is the VM's error text). */
export class SandboxFilesError extends RailwayError {
  readonly operation: string;
  readonly path: string;

  constructor(args: { operation: string; path: string; message: string }) {
    super(`File ${args.operation} failed for "${args.path}": ${args.message}`);
    this.operation = args.operation;
    this.path = args.path;
  }
}

/** The path does not exist in the sandbox. */
export class SandboxFileNotFoundError extends SandboxFilesError {}

/** A readiness wait timed out. */
export class SandboxTimeoutError extends RailwayError {
  readonly resource: "sandbox" | "template";
  readonly id: string;
  readonly lastStatus: string;
  readonly timeoutMs: number;

  constructor(args: {
    resource: "sandbox" | "template";
    id: string;
    lastStatus: string;
    timeoutMs: number;
  }) {
    super(
      `Timed out after ${args.timeoutMs}ms waiting for ${args.resource} "${args.id}" ` +
        `to become ready (last status: ${args.lastStatus}).`,
    );
    this.resource = args.resource;
    this.id = args.id;
    this.lastStatus = args.lastStatus;
    this.timeoutMs = args.timeoutMs;
  }
}
