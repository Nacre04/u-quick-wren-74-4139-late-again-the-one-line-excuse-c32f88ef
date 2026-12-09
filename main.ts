// Late Again: The One-Line Excuse-Off
// Writes one single-line excuse for arriving late to $MAKEFUN_OUTPUT_DIR/entry.txt
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I got stuck behind a funeral procession for a man I didn't know, and out of respect I couldn't overtake him.";

// Gate: 1-140 characters, single line, no trailing newline, valid UTF-8.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside 1-140 characters`);
}
if (/\n|\r/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verify: read the file back byte-for-byte and re-check the gate.
// The entry is written with no trailing newline so the file is exactly the
// entry text, one line, 108 characters.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip verification failed: entry.txt differs from entry");
}
if (back.length < 1 || back.length > 140 || /\n|\r/.test(back)) {
  throw new Error("round-trip verification failed: gate check on written file");
}
