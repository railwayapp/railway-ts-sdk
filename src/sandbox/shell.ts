export function shellQuote(value: string): string {
  return `'${value.replaceAll("'", "'\\''")}'`;
}

/**
 * Reads ~/.profile, which is what a login shell read from the user's side:
 * installers (rustup) put their PATH line there. Syntax-checked first with the
 * shell that sources it, because a syntax error in a sourced file kills the
 * whole command (dash). /etc/profile stays unread; it resets the PATH an image
 * sets.
 */
function profilePrelude(shell: "bash" | "sh"): string {
  return `{ [ -r "$HOME/.profile" ] && ${shell} -n "$HOME/.profile" && . "$HOME/.profile"; } >/dev/null 2>&1`;
}

/**
 * The command line an exec runs. Bash when the image has it (scripts may use
 * bash syntax), else sh, so images such as alpine work. Not a login shell: the
 * image's env already applies, and ~/.profile is read as above.
 */
export function sandboxShellCommand(command: string): string {
  const bash = shellQuote(`${profilePrelude("bash")}; ${command}`);
  const sh = shellQuote(`${profilePrelude("sh")}; ${command}`);
  return `if command -v bash >/dev/null 2>&1; then exec bash -c ${bash}; else exec sh -c ${sh}; fi`;
}
