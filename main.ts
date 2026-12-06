// One Line, No Mercy: Roast Your Codebase
// Writes exactly one roast line (1-180 chars, no trailing newline)
// to /output/entry.txt. Node 22 runs TypeScript natively.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 180;

const LINE =
  "The 400-line function takes fourteen arguments, returns nothing useful, and still introduces itself as 'handleStuff' like that's a job title.";

// Hard gate: refuse to write anything invalid.
const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Roast line is ${chars} characters; must be 1-${MAX_CHARS}.`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("Roast line must be a single line with no leading/trailing whitespace.");
}
if (LINE.split(/[.!?]/).filter((s) => s.trim().length > 0).length > 1) {
  throw new Error("Roast line must be a single sentence.");
}
if (LINE.includes("  ")) {
  throw new Error("Gate 'no-double-spaces' failed: roast line contains a double space.");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("Gate 'terminal-punctuation' failed: roast line must end with . ! or ?");
}

const outDir =
  process.env.OUTPUT_PATH ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt");
const outFile = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, LINE, "utf8"); // no trailing newline, exactly the line
console.log(`Wrote ${chars} characters to ${outFile}`);
