import { execFileSync, execSync } from "node:child_process";
import process from "node:process";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { assertMinimumIacCliVersion } from "../src/iac/cli-version.js";
import { MINIMUM_IAC_CLI_MESSAGE } from "../src/iac/compatibility.js";

vi.mock("node:child_process", () => ({ execFileSync: vi.fn(), execSync: vi.fn() }));

// argv the Railway CLI gives node (isNativeCliEvaluation() true)
const NATIVE_EVAL_ARGV = [
  "--experimental-strip-types",
  "--input-type=module",
  "-e",
  "const partial = mod.partial; process.stdout.write(JSON.stringify({ partial, project: graph }))",
];
const originalExecArgv = process.execArgv;
const originalPlatform = process.platform;
// key = runnable program, value = its --version output; others fail to spawn
function programs(versions: Record<string, string>): void {
  const run = (file: string | undefined) => {
    if (file !== undefined && file in versions) return versions[file];
    throw Object.assign(new Error(`spawn ${file} ENOENT`), { code: "ENOENT" });
  };
  vi.mocked(execFileSync).mockImplementation(((file: string) => run(file)) as never);
  vi.mocked(execSync).mockImplementation(((command: string) => run(/^"([^"]*)"/.exec(command)?.[1])) as never);
}
beforeEach(() => {
  process.execArgv = NATIVE_EVAL_ARGV;
  vi.mocked(execFileSync).mockReset();
  vi.mocked(execSync).mockReset();
});
afterEach(() => {
  process.execArgv = originalExecArgv;
  Object.defineProperty(process, "platform", { value: originalPlatform, configurable: true });
  vi.unstubAllEnvs();
});

describe("assertMinimumIacCliVersion", () => {
  it("checks the CLI on PATH when `_` is a leftover word", () => {
    vi.stubEnv("_", "plan");
    programs({ railway: "railway 5.68.0\n" });
    expect(() => assertMinimumIacCliVersion()).not.toThrow();
  });

  it("does not read another program's version", () => {
    vi.stubEnv("_", "/usr/bin/npm");
    programs({ "/usr/bin/npm": "10.9.2\n", railway: "railway 5.40.0\n" });
    expect(() => assertMinimumIacCliVersion()).toThrow(MINIMUM_IAC_CLI_MESSAGE);
  });

  it("falls back to the CLI on PATH when `_` names a CLI path that does not run", () => {
    vi.stubEnv("_", "/c/Tools/npm/railway");
    programs({ railway: "railway 5.71.0\n" });
    expect(() => assertMinimumIacCliVersion()).not.toThrow();
  });

  it("uses the CLI path in `_` when it names the Railway CLI", () => {
    vi.stubEnv("_", "/opt/railway/bin/railway");
    programs({ "/opt/railway/bin/railway": "railway 5.68.0\n" });
    expect(() => assertMinimumIacCliVersion()).not.toThrow();
    expect(vi.mocked(execFileSync).mock.calls[0]?.[0]).toBe("/opt/railway/bin/railway");
  });

  it("runs a Windows .cmd CLI shim through the shell on win32", () => {
    const cliCmd = "C:\\Users\\me\\AppData\\Roaming\\npm\\railway.cmd";
    vi.stubEnv("_", cliCmd);
    Object.defineProperty(process, "platform", { value: "win32", configurable: true });
    // Node refuses to spawn a .cmd directly, so execFileSync fails and the win32 branch retries via execSync.
    vi.mocked(execFileSync).mockImplementation(() => {
      throw Object.assign(new Error("spawn EINVAL"), { code: "EINVAL" });
    });
    vi.mocked(execSync).mockReturnValue("railway 5.68.0\n");
    expect(() => assertMinimumIacCliVersion()).not.toThrow();
    expect(vi.mocked(execSync).mock.calls[0]?.[0]).toContain("railway.cmd");
  });

  it("throws the upgrade message when no candidate CLI can run", () => {
    vi.stubEnv("_", "plan");
    programs({});
    expect(() => assertMinimumIacCliVersion()).toThrow(MINIMUM_IAC_CLI_MESSAGE);
  });
});
