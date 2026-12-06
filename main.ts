// The Worst Sentence in a Code Review — make.fun entry
// Reads the one-liner from entry.txt and writes it to /output/entry.txt.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const MAX_CHARS = 280;

let raw: string;
try {
  raw = readFileSync(new URL("./entry.txt", import.meta.url), "utf-8");
} catch (err) {
  console.error("error: entry.txt is missing or unreadable — cannot build the entry");
  console.error(`(details: ${(err as Error).message})`);
  process.exit(1);
}

// One line only: strip trailing whitespace/newlines, then reject anything
// that is empty or still contains a newline (a multi-line entry is invalid).
const line = raw.trimEnd();
if (line.length === 0) {
  console.error("error: entry.txt is empty — the one-liner is required");
  process.exit(1);
}
if (/\r|\n/.test(line)) {
  console.error("error: entry must be a single line, but entry.txt contains a line break");
  process.exit(1);
}

const length = [...line].length;
if (length > MAX_CHARS) {
  console.error(`error: entry must be 1-${MAX_CHARS} characters, got ${length}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf-8");

console.log(line);
console.log(`characters: ${length} / ${MAX_CHARS}`);
