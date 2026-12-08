import { appendFileSync, existsSync, renameSync, statSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 256 * 1024;

/** One line per failure, kept on this device. Message text and stack only. */
export function recordFailure(
  dir: string,
  kind: string,
  error: unknown,
  now = new Date(),
) {
  const file = join(dir, "errors.log");
  const detail =
    error instanceof Error ? error.stack || error.message : String(error);
  try {
    if (existsSync(file) && statSync(file).size > LIMIT)
      renameSync(file, `${file}.1`);
    appendFileSync(
      file,
      `${now.toISOString()} ${kind} ${detail.replace(/\s*\n\s*/g, " | ").slice(0, 4000)}\n`,
      { mode: 0o600 },
    );
  } catch {
    /* Logging must never become a second failure. */
  }
}
