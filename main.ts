// The Worst Sentence in a Code Review — make.fun entry
// Reads the one-liner from entry.txt and writes it to /output/entry.txt.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf-8").replace(/\r?\n$/, "");

const length = [...line].length;
if (length < 1 || length > 280) {
  console.error(`entry must be 1-280 characters, got ${length}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf-8");

console.log(line);
console.log(`characters: ${length}`);
