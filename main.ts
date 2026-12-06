// Machine-written warning label for humans, one line.
// Deterministic: no clock, no randomness, no network, no file reads.
import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: Contents have said 'one more episode' four times tonight, and at 3:12 a.m. the alarm is now scheduled as the next episode.";

// Gate: UTF-8 text, 1-200 characters, one sentence, not only whitespace.
if (
  LABEL.length < 1 ||
  LABEL.length > 200 ||
  LABEL.includes("\n") ||
  LABEL.trim().length === 0
) {
  throw new Error("entry must be a single line of 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
