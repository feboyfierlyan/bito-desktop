import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { recordFailure } from "../electron/crash-log";

test("failures are appended as single lines and the log is rotated", () => {
  const dir = mkdtempSync(join(tmpdir(), "bito-log-"));
  recordFailure(dir, "main", new Error("first\nsecond"), new Date(0));
  recordFailure(dir, "promise", "plain reason", new Date(0));
  const lines = readFileSync(join(dir, "errors.log"), "utf8").trim().split("\n");
  assert.equal(lines.length, 2);
  assert.match(lines[0], /^1970-01-01T00:00:00\.000Z main Error: first \| second/);
  assert.equal(lines[1], "1970-01-01T00:00:00.000Z promise plain reason");
  writeFileSync(join(dir, "errors.log"), "x".repeat(300 * 1024));
  recordFailure(dir, "main", "after rotation");
  assert.ok(statSync(join(dir, "errors.log.1")).size > 256 * 1024);
  assert.ok(statSync(join(dir, "errors.log")).size < 200);
  // A missing directory is ignored instead of throwing a second error.
  recordFailure(join(dir, "missing", "deeper"), "main", "ignored");
});

test("the model is given the user's wall-clock time, not only UTC", async () => {
  const { localNow } = await import("../supabase/functions/_shared/protocol");
  const at = new Date("2026-12-08T18:30:00Z");
  const jakarta = localNow("Asia/Jakarta", at)!;
  assert.match(jakarta, /2026-12-09/);
  assert.match(jakarta, /01:30/);
  assert.match(jakarta, /\+07:00/);
  assert.equal(localNow("Not/AZone", at), undefined);
});
