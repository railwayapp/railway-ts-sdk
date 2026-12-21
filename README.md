# railway

TypeScript SDK for Railway. Create sandboxes and run commands in them, and define your
project's infrastructure as code.

**The SDK is in beta and there will be breaking changes**. The version of this SDK started on v3.0.0.

[![npm version](https://img.shields.io/npm/v/railway.svg)](https://www.npmjs.com/package/railway)
[![license](https://img.shields.io/npm/l/railway.svg)](./LICENSE)
[![CI](https://github.com/railwayapp/railway-ts-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/railwayapp/railway-ts-sdk/actions/workflows/ci.yml)

## Quick start

Scaffold a new project with the SDK preconfigured:

```bash
bun create railway@latest
```

This generates a TypeScript project with starter code, a `.env.example` for your
credentials, and reference docs for AI coding assistants.

## Installation

To add the SDK to an existing project:

```bash
bun add railway
```

```ts
import { Sandbox } from "railway";

// reads a project token from RAILWAY_TOKEN; the environment comes from the token
const sandbox = await Sandbox.create();

const { stdout } = await sandbox.exec("echo hello");
console.log(stdout);

await sandbox.destroy();
```

Sandboxes come from static factory methods:

- `Sandbox.create(options?)`: provision a new sandbox, or boot one from a container image (see [Container images](#container-images)).
- `Sandbox.create(template, options?)`: provision from a template (see [Templates](#templates)).
- `Sandbox.create(source, options?)`: fork a running sandbox (see [Forking](#forking)).
- `Sandbox.connect(id, options?)`: reattach to an existing sandbox by id.
- `Sandbox.list(options?)`: list sandboxes in the environment.

`create` resolves once the sandbox is `RUNNING` (or `SLEEPING`), so it is ready to `exec`
against.

## Running commands

`exec` runs a command to completion and returns its result. It does not throw on a
non-zero exit code; inspect `exitCode` instead.

```ts
const result = await sandbox.exec("npm run build", { timeoutSec: 120 });

result.exitCode; // number | null; null if the session ended without one
result.stdout; // string
result.stderr; // string
result.truncated; // true if captured output exceeded maxOutputBytes
result.timedOut; // true if timeoutSec triggered termination and the server reported an exit
```

`cwd` and `env` apply per command and are sent as native exec parameters:

```ts
const result = await sandbox.exec("pnpm test", {
  cwd: "/app",
  env: { CI: "true" },
});
```

Both options apply to fresh execs only — reattaching by `sessionName` rejects them.
`cwd` defaults to the image's `WORKDIR` for a sandbox booted from an `image`, else `/`.

Commands run under bash when the image has it, else `sh`. It is not a login shell:
`~/.profile` is read (skipped if it has a syntax error), so a tool an installer put on
`PATH` there is found, but `/etc/profile`, `/etc/profile.d` and `~/.bash_profile` are not.

Every exec runs over a WebSocket bridge to the sandbox, with separated
stdout/stderr and a real exit code. Short commands resolve when they exit;
passing `onStdout`/`onStderr` streams output live from the first byte. The
handle also exposes the `sessionName` and a `kill()`:

```ts
const handle = sandbox.exec("npm run test:slow", {
  onStdout: chunk => process.stdout.write(chunk),
});

const sessionName = await handle.sessionName; // save to reattach later
await handle.kill(); // terminate it — SIGTERM by default (pass "KILL" to force)
const result = await handle; // same ExecResult shape as above
```

### Stdin and streaming

Pass `stdin: true` to write to a command. Await each write for backpressure and
call `end()` to send EOF. Without this option, stdin is closed immediately.

```ts
const handle = sandbox.exec("cat", {
  stdin: true,
  captureOutput: false,
  onStdout: chunk => process.stdout.write(chunk),
});

await handle.stdin.write("hello\n");
await handle.stdin.write(new Uint8Array([65, 66, 10]));
await handle.stdin.end();
await handle;
```

Writes are serialized, use payload chunks of at most 16 KiB, and wait for the WebSocket
send buffer to drain. A buffer stalled for 30 seconds rejects the write. A resolved
write means the bytes were queued to the transport, not that the command consumed
them. Await writes rather than queueing an unbounded number of them.

Results capture the full output by default. For long-lived agents, dev servers, or
log followers, set `captureOutput: false`: callbacks still receive every chunk, but
nothing is retained, so memory stays flat however long the command runs. To keep a
bounded prefix instead, set `maxOutputBytes`; `truncated` reports when it was cut.
Callbacks always receive the full stream. A callback that throws rejects the exec.

### Older servers

Stdin, ephemeral execs, and confirmed cancellation need server support that Railway
rolled out in October 2026. Against an older server, a plain `exec` still works;
`stdin: true` and `ephemeral: true` reject with `ExecControlUnsupportedError` before
any command runs.

Writing to stdin is flow-controlled: a command that stops reading its input slows
`stdin.write()` down, and `kill()` and abort still reach it.

### Cancellation and timeouts

```ts
const controller = new AbortController();
const handle = sandbox.exec("npm run dev", {
  signal: controller.signal,
  captureOutput: false,
  onStdout: chunk => process.stdout.write(chunk),
});

controller.abort();
try {
  await handle;
} catch (error) {
  if (error !== controller.signal.reason) throw error;
}
```

Aborting cancels token minting or a pending connection. Once connected, abort and
`timeoutSec` send TERM to the remote process group, escalate to KILL after 5 seconds,
and wait for the remote exit. Timeout resolves with `timedOut: true` and `exitCode: -1`
once the kill is confirmed, or `exitCode: null` if no exit arrives within 10 seconds.
Abort rejects with the signal's reason, or with `RailwayConnectionError` if the exit is
not confirmed in time. A dropped connection rejects with `ExecInterruptedError`. The
`timeoutSec` clock starts once the command has started (with `execSocketPool: false`, once
it has been sent); pass `signal` to bound the
wait for a sandbox that is still starting.

### Ephemeral and durable sessions

For commands that do not need durable logs or reattachment, pass `ephemeral: true`:

```ts
const result = await sandbox.exec("git status --short", { ephemeral: true });
```

Ephemeral execs support stdin, streaming, and remote cancellation, but `sessionName`
and `detach()` reject. The option applies only to fresh execs. Disconnecting an
ephemeral exec terminates its process group; durable
execs survive disconnects and can be reattached.

Durable execs keep about the last 8 MiB of output for reattachment. A command that
writes more than that faster than the client reads it can lose output from the
middle of the stream, and the result does not report the gap. For commands with
large output, such as builds, test runs or data dumps, use `ephemeral: true`, or
have the command write to a file and read the file back.

When durable sessions are enabled for the sandbox, reattach to a running exec
from anywhere — even another process — with the saved name. By default it
replays the retained log, then continues live (pass `resumeFromLastRead: true`
to resume from the last-read cursor instead):

```ts
const result = await sandbox.exec({ sessionName }, {
  onStdout: chunk => process.stdout.write(chunk),
});
```

See `examples/sandboxes/exec.ts` for detaching and reattaching by `sessionName`
from a fresh `Sandbox.connect(id)`.

`handle.detach()` closes the connection while leaving the durable command running.
It resolves with the session name and settles the handle with output captured so far;
`exitCode` is `null` because the command has not exited.
The server must assign a durable session before detaching is possible. To resume
writing stdin after reattaching, pass `stdin: true`; stdin must not have been ended
by a previous connection.

If the connection drops before the command is sent (for example during a Railway
deploy), `exec` reconnects once, since nothing ran yet. If the sandbox refuses the
session, or the reconnect fails too, it rejects with `ExecNotStartedError` (a
`RailwayConnectionError`) and the close reason. No command ran in either case. In non-Node runtimes without a global `WebSocket`,
pass an implementation via the `webSocketImpl` config option.

The server ends an exec session whose client stops answering keepalives, so a process
whose event loop is blocked for tens of seconds can lose a running exec (it rejects
with `ExecInterruptedError`). Keep heavy synchronous work off the thread that streams
exec output.

### Running a command without a WebSocket

Where a WebSocket isn't practical, such as a short-lived serverless function or a harness
that only makes HTTP calls, `execHttp` sends the command in one HTTPS request
and returns `{ exitCode, stdout, stderr, truncated, timedOut }`. It has no streaming,
stdin, or cancellation. Each stream is cut at 16,000 bytes, and the server enforces
`timeoutSec` (2 minutes by default, 10 at most); a timed-out command reports
`exitCode: -1` with the stdout so far discarded. Use `exec` for anything larger or longer.
`sandbox.files` still uses a WebSocket, so an HTTP-only caller writes files through the
command itself (for example a heredoc).

```ts
const { exitCode, stdout } = await sandbox.execHttp("node --version", { timeoutSec: 30 });
```

## Files

`sandbox.files` reads and writes files in the sandbox filesystem. Content streams in
both directions, so files larger than memory can be transferred.

```ts
await sandbox.files.write("/app/config.json", JSON.stringify(config));
const text = await sandbox.files.read("/app/config.json"); // string

const bytes = await sandbox.files.read("/data/model.bin", { format: "bytes" }); // Uint8Array
await sandbox.files.write("/app/run.sh", "#!/bin/sh\n...", { mode: 0o755 });
```

`write` accepts a `string`, `Uint8Array`, `ArrayBuffer`, `Blob`, `ReadableStream`, any
`AsyncIterable<Uint8Array>`, or a function returning a stream or iterable. It creates
missing parent directories automatically. Strings, bytes, blobs, and function sources are
retried automatically if the connection drops mid-transfer. A bare stream is one-shot: a
drop mid-stream surfaces `RailwayConnectionError` and may leave a partial file. Streams upload
without buffering, so a large file can be pushed from disk; prefer the function form so
a retry can read a fresh stream:

```ts
import { createReadStream } from "node:fs";

await sandbox.files.write("/data/dataset.bin", () => createReadStream("./dataset.bin"));
```

Pull large files as a stream (cancelling the stream aborts the transfer), or read a
range: `offset`/`length` from the start, or `fromEnd` with `length` for tails:

```ts
const stream = await sandbox.files.read("/data/out.bin", { format: "stream" });
for await (const chunk of stream) process.stdout.write(chunk);

const tail = await sandbox.files.read("/var/log/app.log", { length: 4096, fromEnd: true });
```

Inspect and manage entries with `list`, `stat`, `exists`, `mkdir` (recursive, like
`mkdir -p`), `rename`, and `remove`. `remove` deletes files and empty directories; use
`sandbox.exec("rm -rf ...")` for recursive deletes:

```ts
for (const entry of await sandbox.files.list("/app")) {
  console.log(entry.name, entry.size, entry.isDir, entry.modTime);
}
```

Paths are absolute within the sandbox. Files are created `0644`; pass `mode` on `write`
to set permissions. Reads of missing paths throw
`SandboxFileNotFoundError`; other remote failures throw `SandboxFilesError` with the VM's
error text. Each operation authorizes itself with a short-lived files-scoped token, so
`files` works on any `RUNNING` sandbox you can `connect` to. See
`examples/sandboxes/files.ts` for a complete example.

## Forking

Fork a running sandbox to get an independent copy of its filesystem — handy for branching
an environment after expensive setup. A fork is a fresh boot from a clone of the source's
disk (not its live processes), created in the same environment.

```ts
const base = await Sandbox.create();
await base.exec("npm install");

const fork = await base.fork();
await fork.exec("npm test"); // sees the installed deps, isolated from base
```

`Sandbox.create(source)` is the same operation in static form. Pass `sleepAfterIdleMinutes`,
`destroyAfterIdleMinutes` or `resources` to set the fork's own; none is copied from the
source. The source must be `RUNNING` or `SLEEPING`; a sleeping source is woken first.

## CPU and memory

Pass `resources` to size a sandbox. Each omitted field uses your workspace's sandbox
default, and values above the workspace's VM maximum are rejected. It works the same for
`create`, templates, checkpoints, and `fork`.

```ts
const sandbox = await Sandbox.create({ resources: { cpu: 2, memoryGB: 4 } });
const small = await sandbox.fork({ resources: { cpu: 0.5, memoryGB: 1 } });
```

`cpu` is in vCPUs and accepts fractions; `memoryGB` is decimal gigabytes
(1 GB = 1,000,000,000 bytes) and is a minimum: the guest reports somewhat more.

## Regions

Pass `region` to run a sandbox in a specific Railway region. The returned sandbox exposes
the logical region selected by the platform.

```ts
const sandbox = await Sandbox.create({ region: "us-east4-eqdc4a" });
console.log(sandbox.region);
```

Forks, templates and saved checkpoints boot where their data lives: a fork runs in its
source sandbox's region, and a checkpoint or template in the region it was captured or
built in. Omitting `region` picks that region automatically; requesting a different one
is rejected.

```ts
const fork = await sandbox.fork(); // same region as `sandbox`
```

Region identifiers are strings validated by Railway, so the SDK does not keep a fixed
region enum.

## Container images

Pass `image` to boot from an image in an external registry instead of Railway's sandbox
base image. The image's `ENV` and `WORKDIR` apply, and forks and checkpoints keep them.

```ts
const sandbox = await Sandbox.create({ image: "python:3.12-slim" });
await sandbox.exec("python --version");
console.log(sandbox.image); // "python:3.12-slim"
```

A private image takes `registryCredentials` (Pro plan only):

```ts
const sandbox = await Sandbox.create({
  image: "ghcr.io/acme/tools:1.4",
  registryCredentials: { username: "bot", password: process.env.GHCR_TOKEN! },
});
```

`image` cannot be combined with a template, checkpoint or fork, and images on Railway's
own registry are refused. If the image cannot be pulled, `create` rejects with
`SandboxFailedError`, whose `reason` says why:

```ts
try {
  await Sandbox.create({ image: "ghcr.io/acme/private:1" });
} catch (error) {
  if (error instanceof SandboxFailedError && error.reason === "IMAGE_UNAUTHORIZED") {
    // ask for registry credentials
  }
}
```

Reasons: `IMAGE_NOT_FOUND`, `IMAGE_UNAUTHORIZED`, `IMAGE_FORBIDDEN`, `IMAGE_UNSUPPORTED`,
`IMAGE_TOO_LARGE`, `IMAGE_INVALID`, `IMAGE_BAD_IMAGE`, or `UNKNOWN`. Registries such as
Docker Hub and GHCR report a repository that doesn't exist as `IMAGE_UNAUTHORIZED`, since it
could be private; a missing tag on a real repository is `IMAGE_NOT_FOUND`. A sandbox also
exposes `sandbox.failureReason`. Images without bash (alpine) work; images with no
`/bin/sh` (distroless, scratch) cannot run commands.

## Network isolation

By default a sandbox is `ISOLATED`: it has public NAT egress but cannot reach the rest of
your environment's private network. Pass `networkIsolation: "PRIVATE"` to place it on the
environment private network, so it can talk to your other services.

```ts
const sandbox = await Sandbox.create({ networkIsolation: "PRIVATE" });
sandbox.networkIsolation; // "ISOLATED" | "PRIVATE"
```

`networkIsolation` is settable on `create`, `create(template)`, and `fork`, and is read
back on every sandbox. It defaults to `ISOLATED` when omitted. Public domains require
`PRIVATE`; see [Domains](#domains).

## Domains

Publish Railway-provided HTTP domains on a sandbox by passing `domains` at create time.
Each entry needs a target `port`; `prefix` is optional and is generated from the project
name when omitted. Public domains require `networkIsolation: "PRIVATE"`.

```ts
const sandbox = await Sandbox.create({
  networkIsolation: "PRIVATE",
  domains: [{ port: 8080 }, { prefix: "api", port: 3000 }],
});

sandbox.domains;
// [
//   { prefix: "my-project", port: 8080, domain: "my-project-xxx.up.railway.app" },
//   { prefix: "api", port: 3000, domain: "api-xxx.up.railway.app" },
// ]
```

`domains` is settable on `create`, `create(template)`, and `fork`. Forks do not inherit
the source's domains; pass them again if the fork should be reachable. Domains cannot be
changed after create. `connect` and `refresh` read back whatever is already published.

## Keeping a sandbox alive

Call `heartbeat()` before the sandbox's idle timeout expires to reset its idle countdown:

```ts
await sandbox.heartbeat(); // returns this sandbox and refreshes its metadata
```

Schedule heartbeats at an interval shorter than `destroyAfterIdleMinutes` while your
application needs the sandbox. This does not change its configured timeout or
revive a sandbox that has already been destroyed.

To keep a sandbox until you destroy it, create it with `destroyAfterIdleMinutes: 0`. Only
some plans allow this; on others, `create` fails with the allowed range.

```ts
const sandbox = await Sandbox.create({ destroyAfterIdleMinutes: 0 });
```

`idleTimeoutMinutes` is a deprecated alias for `destroyAfterIdleMinutes`.

## Sleeping when idle

Pass `sleepAfterIdleMinutes` to power an idle sandbox off instead of keeping it running.
It must be less than a finite `destroyAfterIdleMinutes`; omit it to never sleep.

```ts
const sandbox = await Sandbox.create({ sleepAfterIdleMinutes: 5, destroyAfterIdleMinutes: 60 });
// after 5 idle minutes
await sandbox.refresh();
sandbox.sleeping; // true
await sandbox.exec("ls"); // wakes it
```

A sleeping sandbox wakes on its next exec, SSH session, or HTTP request. Its disk
survives; running processes and memory do not. The destroy countdown keeps running while
it sleeps, and `heartbeat()` resets only that countdown.

## Reconnecting and listing

A sandbox outlives the process that created it, so you can reattach to it by id.

```ts
const sandbox = await Sandbox.connect("sbx_abc123");
await sandbox.exec("cat /tmp/state.json");

const all = await Sandbox.list();
```

List the shells and exec sessions inside a sandbox, running or recently exited, and
reattach to one by the name you saved from `handle.sessionName`:

```ts
const sessions = await sandbox.sessions(); // null if the sandbox can't report sessions
const server = sessions?.find(s => s.name === savedSessionName && s.running);
if (server) await sandbox.exec({ sessionName: server.name }, { onStdout: c => process.stdout.write(c) });
```

Every exec appears in the list, including short finished ones, so match on the saved
name rather than on `kind` or `command`. `command` shows the login-shell wrapper the
command ran in (for example `bash -lc 'node server.js'`).

`connect` throws `SandboxNotFoundError` if the sandbox does not exist in the
environment. `sandbox.refresh()` re-reads the sandbox to update `status` and the other
fields in place. `status` is one of `CREATING`, `RUNNING`, `SLEEPING`, `DESTROYING`,
`DESTROYED`, `FAILED`.

A `SLEEPING` sandbox is powered off but usable: its next exec, SSH session, or HTTP
request wakes it with its disk intact; running processes and memory are gone.
`sandbox.sleeping` is shorthand for `status === "SLEEPING"`.

## Automatic cleanup

A sandbox is a disposable resource. With `await using` it is destroyed when the scope
exits, even on throw.

```ts
await using sandbox = await Sandbox.create();
await sandbox.exec("pytest");
// destroyed automatically on scope exit
```

`sandbox.destroy()` is always available for explicit teardown.

## Templates

A template is a reusable base: an ordered list of build steps (system packages, env,
a working directory, raw commands) that Railway builds once, content-addresses, and
caches. Creating a sandbox from a template forks that cached build instead of starting
from scratch.

```ts
import { Sandbox } from "railway";

const base = Sandbox.template()
  .withPackages("ffmpeg")
  .workdir("/app");

const sandbox = await Sandbox.create(base);
await sandbox.exec("ffmpeg -version");
```

A `SandboxTemplate` is immutable: every method returns a new template. It is sent to
Railway only when you build it or create a sandbox from it.

- `.run(command)`: a raw build step.
- `.withPackages(...names)`: install Debian packages.
- `.withEnv({ KEY: "value" })`: set environment variables for later steps.
- `.workdir(dir)`: set the working directory for later steps.
- `.build(options?)`: build the template ahead of time, so later `create` calls can
  fork from the cached build. `Sandbox.create(template)` builds for you, so this is
  only needed to pre-warm.

Create a template with `Sandbox.template()`. Building throws `SandboxTemplateBuildError`
on failure and `SandboxTimeoutError` if it exceeds the 5-minute timeout.

## Infrastructure as Code

> **Experimental.** The IaC API is in beta and will change.

Describe a Railway project — services, databases, buckets, variables, domains, replicas,
and canvas groups — in TypeScript, and let the Railway CLI plan and apply the difference
against your environment. Authoring lives in a separate entrypoint, `railway/iac`:

```ts
// .railway/railway.ts
import { defineRailway, github, postgres, project, service } from "railway/iac";

export default defineRailway(() => {
  const db = postgres("db");

  const web = service("web", {
    source: github("acme/web"),
    build: "pnpm build",
    start: "pnpm start",
    healthcheck: "/health",
    env: {
      NODE_ENV: "production",
      DATABASE_URL: db.env.DATABASE_URL, // typed cross-service reference
    },
  });

  return project("my-app", { resources: [db, web] });
});
```

Then, from the directory linked to your Railway project:

```bash
railway config plan    # preview the diff against the linked environment
railway config apply   # apply it — prompts before destructive changes
```

IaC authoring with this package requires Railway CLI 5.42.1 or newer. Older
CLIs use the retired TypeScript engine and will stop with an upgrade error.

How it works:

- **Declarative and stateless.** Your `.railway/railway.ts` is diffed against the *live*
  environment — there is no state file to manage or drift from.
- **Plan, then apply.** `plan` previews; `apply` prompts interactively (`--yes` to skip).
  Removing resources or variables is destructive and additionally requires
  `--confirm-destructive` in non-interactive or agent sessions, so a stray `--yes` can't
  silently delete infrastructure.
- **Safe by construction.** An `apply` is rejected if the environment changed since the
  plan it was computed against, and variable values are redacted from plan output so
  secrets don't leak into terminals or CI logs.

The DSL in brief:

- Resources: `service`, `fn` (single-file functions from a `codeFile`), `postgres` / `mysql` /
  `redis` / `mongo`, `bucket`, `group`.
- Sources: `github(repo)`, `image(ref)`, `template(name)`, `empty()`.
- Variables: literals, typed references to another resource (`db.env.DATABASE_URL`),
  shared variables (`ctx.shared.NAME`), and `preserve()` to keep a value Railway already
  holds. References also work inside strings:
  `` `http://${api.env.RAILWAY_PRIVATE_DOMAIN}:8080` `` becomes
  `http://${{api.RAILWAY_PRIVATE_DOMAIN}}:8080`.
- Per-environment logic via the context: `ctx.isEnvironment("production")`,
  `ctx.environment`.

Beta limitations to know:

- Services managed by `railway.json` / `railway.toml` must be migrated before IaC can
  manage them.
- Bucket regions are immutable after creation.

Full guide and reference: <https://docs.railway.com/infrastructure-as-code>.

## Configuration

`token`, `environmentId`, and `endpoint` each resolve in order: an explicit option,
then an environment variable, then a default. Pass explicit values to override.

| Option | Environment variable | Default |
| --- | --- | --- |
| `token` | `RAILWAY_TOKEN` (project token, recommended), then `RAILWAY_API_TOKEN` | _(required)_ |
| `environmentId` | `RAILWAY_ENVIRONMENT_ID` | the project token's environment; required with a bearer token |
| `endpoint` | `RAILWAY_GRAPHQL_ENDPOINT` | `https://backboard.railway.com/graphql/v2` |
| `fetch` | n/a | `globalThis.fetch` |
| `webSocketImpl` | n/a | `globalThis.WebSocket` (pass the `ws` package where none exists) |
| `verbose` | `RAILWAY_VERBOSE` | `false` |
| `execSocketPool` | n/a | on: idle exec WebSockets are reused; `false` opens one per exec |

A token read from `RAILWAY_TOKEN` is treated as a [project token](https://docs.railway.com/integrations/api#project-token)
(`authType: "project-token"`), which scopes access to one project/environment and
lets the SDK infer the rest: sandboxes use the token's environment (looked up once
per token with the `projectToken` query and cached), and feature flags infer their
scope. So `RAILWAY_TOKEN` alone is enough; set `environmentId` only to target a
different environment explicitly. `RAILWAY_API_TOKEN` (bearer account/workspace token)
is the fallback. It spans environments, so it also needs `environmentId` or
`RAILWAY_ENVIRONMENT_ID`. Explicit tokens default to bearer; pass
`authType: "project-token"` when supplying a project token explicitly.

```ts
const sandbox = await Sandbox.create({
  token: process.env.MY_TOKEN,
  environmentId: process.env.MY_ENV_ID,
  endpoint: "https://backboard.railway.com/graphql/v2",
  destroyAfterIdleMinutes: 30,
});
```

Environment variables are read only where a runtime exposes them, so the SDK is safe to
import in the browser and edge runtimes; provide credentials explicitly there.

### Exec socket reuse

Each sandbox's execs run over idle WebSockets instead of opening one per exec. Pass
`execSocketPool: false` to turn this off. `execSocketPool: { idleTimeoutMs }` closes every
socket that stays idle that long. Unset, other idle sockets close after 2 minutes, and the
most recently idle one stays open until the server closes it or the sandbox is destroyed.
On Node.js an idle socket does not keep the process running. Where it would (other runtimes,
or a custom `webSocketImpl`), idle sockets close after 5 seconds unless `idleTimeoutMs` is
set. Each open socket counts against the sandbox's connection limit. On Node.js a socket
that receives nothing, not even the server's pings, for 20 seconds counts as dropped: an idle
one is replaced, and a durable exec running on it reattaches by its session name.

With the pool, a server that supports it accepts the command while it routes to the
sandbox and reports when the command starts. Until then, `kill()` or an abort cancels it
without running anything (after `kill()` the exec rejects with `ExecNotStartedError`). A
durable exec carries a random session name chosen by the SDK, so a connection that drops
before the start is retried once by reattaching to that name instead of running the
command twice. An ephemeral exec has no name to reattach to and rejects with
`ExecInterruptedError`, because the command may have started.

### Verbose logging

Set `verbose: true` (or `RAILWAY_VERBOSE=1`) to print human-readable progress to **stderr** —
GraphQL requests, readiness polling, and lifecycle events. Useful when a `create`, `fork`, or
template build seems stuck. Tokens and `env` values are never logged.

## Errors

All errors extend `RailwayError`:

- `RailwayAuthError`: a required credential (`token` / `environmentId`) could not be
  resolved, or Railway rejected the project token while looking up its environment.
  Names the missing variable on `.variable`. A failed lookup request (network) throws
  `RailwayConnectionError`.
- `RailwayGraphQLError`: the Railway API returned an error. Carries `.status`,
  `.errors`, and `.responseBody`.
- `ExecConnectionLimitError`: the sandbox already has as many exec connections as it
  allows. No command ran and the SDK does not retry it. A subclass of
  `ExecNotStartedError`.
- `RailwayRateLimitError`: Railway refused the request or exec/file connection for
  rate limiting. Nothing ran and the SDK does not retry it. Carries `.retryAfterMs`
  when the server says how long to wait.
- `StaleEnvironmentError`: an IaC `apply` was rejected because the environment changed
  since the plan was computed. Re-run `plan` and review before applying again.
- `SandboxNotFoundError`: `connect` or `refresh` could not find the sandbox. Carries
  `.id` and `.environmentId`.
- `SandboxFailedError`: a sandbox reached a terminal state (`FAILED`, `DESTROYING`,
  or `DESTROYED`) before becoming `RUNNING` during `create`. Carries `.id` and
  `.status`.
- `SandboxTemplateBuildError`: a template build finished `FAILED`. Carries
  `.templateId` and `.environmentId`.
- `SandboxTimeoutError`: a readiness wait (template → `READY` or sandbox → `RUNNING`)
  exceeded the 5-minute timeout. Carries `.resource`, `.id`, `.lastStatus`, and
  `.timeoutMs`.
- `SandboxFilesError`: a file operation was rejected by the sandbox (permission denied,
  not a directory, disk full, ...). Carries `.operation` and `.path`.
- `SandboxFileNotFoundError`: the path does not exist; subclass of `SandboxFilesError`.

## Requirements

Node.js 22+. Node.js 24+ runs `await using` natively; on Node.js 22, compile it with
TypeScript 5.2+ and a `target` below `ESNext`, such as `ES2022`. Works in any runtime
with a global `fetch`; pass a `fetch` implementation explicitly where there is none.

## License

MIT
