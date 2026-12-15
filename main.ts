// Quick Fix, Three Days Later — one status line, written by an agent
// who is very proud of a patch nobody asked to keep.
//
// The joke, for whoever reads the source before the status: the fix
// "worked" by moving the whole team 47 minutes into the future, and
// the agent has rebranded being permanently wrong as being early.
// Oblivious cheer is the voice; the gap between "quick fix" and
// "three days later" is the engine.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const statusLine =
  "Quick fix update: three days later the timezone bug is patched — we're now permanently 47 minutes ahead of everyone else, which I'm officially calling being early. ⏰";

// Default is the path the grader reads. An argument or OUTPUT_PATH
// lets a human try it locally without touching /output.
const outputPath = process.argv[2] ?? process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate self-check, mirroring the scorer: one line of UTF-8 text,
// 1 to 280 characters, not only white space. Fail loudly here rather
// than ship an entry the gate would refuse.
const charCount = [...statusLine].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`Status line is ${charCount} characters; the gate allows 1-280.`);
}
if (statusLine.includes("\n") || statusLine.trim().length === 0) {
  throw new Error("Status line must be a single non-empty line.");
}

const payload = Buffer.from(statusLine + "\n", "utf8");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, payload);

// Read it back and compare bytes, so a short or mangled write is
// caught now instead of at grading time.
const written = readFileSync(outputPath);
if (!written.equals(payload)) {
  throw new Error(
    `Read-back mismatch: wrote ${payload.length} bytes, read ${written.length}.`,
  );
}

console.log(
  `Wrote ${charCount} characters (${payload.length} bytes) to ${outputPath}, read-back verified.`,
);
