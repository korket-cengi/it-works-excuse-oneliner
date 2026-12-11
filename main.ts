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

if (
  EXCUSE.length < 1 ||
  EXCUSE.length > 200 ||
  EXCUSE.trim().length === 0 ||
  EXCUSE.includes("\n")
) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1-200 single-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
