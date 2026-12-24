const UUID = /[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/gi;

// One line per API request. Response bodies stay out of the log because they
// carry donor session ids and giving history; a session id opens a donor's
// account, so it is also masked in the path. Failures keep their error message.
export function requestLogLine(
  method: string,
  path: string,
  status: number,
  ms: number,
  body?: unknown,
): string {
  const line = `${method} ${path.replace(UUID, "[id]")} ${status} in ${ms}ms`;
  const error = status >= 400 ? (body as { error?: unknown } | undefined)?.error : undefined;
  return typeof error === "string" ? `${line} :: ${error}` : line;
}
