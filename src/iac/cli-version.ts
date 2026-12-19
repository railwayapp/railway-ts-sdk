import { execFileSync, execSync, type ExecFileSyncOptionsWithStringEncoding } from "node:child_process";
import process from "node:process";
import { MINIMUM_IAC_CLI_MESSAGE } from "./compatibility.js";

export function assertMinimumIacCliVersion(): void {
  if (!isNativeCliEvaluation()) return;

  let output: string | undefined;
  for (const executable of cliExecutableCandidates()) {
    try {
      output = readCliVersionOutput(executable);
      break;
    } catch {
      // Try the next candidate; only a version read from the CLI can pass.
    }
  }
  if (output === undefined) throw new Error(MINIMUM_IAC_CLI_MESSAGE);

  const version = output.match(/\b(\d+)\.(\d+)\.(\d+)\b/);
  if (!version || compareVersions(version.slice(1).map(Number), [5, 42, 1]) < 0) {
    throw new Error(MINIMUM_IAC_CLI_MESSAGE);
  }
}

// `_` is a shell convenience variable: often the path of the CLI that launched us, but it can
// hold any word (`plan`) or another program, so trust it only when it names the Railway CLI,
// and fall back to `railway` on PATH when it does not run.
function cliExecutableCandidates(): string[] {
  const fromShell = process.env._;
  if (fromShell && fromShell !== "railway" && /(?:^|[\\/])railway(?:\.exe|\.cmd)?$/i.test(fromShell)) {
    return [fromShell, "railway"];
  }
  return ["railway"];
}

function readCliVersionOutput(executable: string): string {
  const options: ExecFileSyncOptionsWithStringEncoding = {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  };

  try {
    return execFileSync(executable, ["--version"], options);
  } catch (error) {
    if (process.platform !== "win32") {
      throw error;
    }

    // npm installs a .cmd shim, which Node only runs through a shell.
    return execSync(`"${executable.replace(/"/g, "")}" --version`, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  }
}

function isNativeCliEvaluation(): boolean {
  const evalFlag = process.execArgv.indexOf("-e");
  const source = evalFlag >= 0 ? process.execArgv[evalFlag + 1] : undefined;
  return (
    process.execArgv.includes("--experimental-strip-types") &&
    process.execArgv.includes("--input-type=module") &&
    source?.includes("const partial = mod.partial") === true &&
    source.includes("process.stdout.write(JSON.stringify({ partial, project: graph }))")
  );
}

function compareVersions(left: number[], right: number[]): number {
  for (let index = 0; index < 3; index += 1) {
    const difference = (left[index] ?? 0) - (right[index] ?? 0);
    if (difference !== 0) return difference;
  }
  return 0;
}
