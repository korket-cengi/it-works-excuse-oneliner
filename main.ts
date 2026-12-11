// It Works on My Machine: One Line Excuse.
//
// The excuse: the laptop only works because its hosts file points prod at
// localhost, so the server, the database, and the whole demo audience are
// all the same machine. One exact thing that differed, named plainly.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not
// only white space, a single line. Deterministic: identical bytes on
// every run. Fail loudly instead of ever writing an invalid line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "It works on my machine because my hosts file points prod at localhost — the server, the database, and the entire demo audience are all just me.";

// Gate: count UTF-8 code points, not UTF-16 code units. A character
// outside the BMP (emoji, some accents) is one character in the gate's
// 1-200 count but two units in String.length; counting code units would
// reject a valid line or, worse, accept a line over the limit.
const charCount = [...EXCUSE].length;

if (
  charCount < 1 ||
  charCount > 200 ||
  EXCUSE.trim().length === 0 ||
  EXCUSE.includes("\n")
) {
  throw new Error(`excuse is ${charCount} chars, outside the 1-200 single-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
