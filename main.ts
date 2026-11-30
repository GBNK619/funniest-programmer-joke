// Funniest Programmer Joke: one line, written verbatim to entry.txt.
// The line is fixed text, no randomness, no clock, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "My code worked on the first try, so I spent the rest of the day figuring out what I broke.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read-back validation: the file must hold the line byte for byte.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  console.error("entry.txt does not match the line");
  process.exit(1);
}

console.log(`Wrote ${LINE.length} characters to ${outFile}`);
