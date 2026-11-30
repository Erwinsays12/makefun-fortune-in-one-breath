// Fortune in One Breath — u-carbon-forge-fortune-in-one-breath-c5dd8626
//
// Writes one fortune-cookie line to /output/entry.txt.
// The line is the champion of a 12-candidate pool, picked by an internal
// head-to-head tournament scored against the judge rubric in RULES.txt
// (single-sentence fortune for a person living in 2026; wise; memorable;
// speaks to screens, speed and uncertainty; generous counsel).
// Gate: UTF-8 text, 1-80 characters. This line is 73 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE =
  "The algorithm knows your habits, but only you know what your life is for.";

// Guard the gate at runtime: the scorer accepts UTF-8 text of 1-80
// characters, not only whitespace, in a single line. Fail loudly rather
// than writing an entry the gate would refuse.
if (
  FORTUNE.length < 1 ||
  FORTUNE.length > 80 ||
  FORTUNE.trim().length === 0 ||
  FORTUNE.includes("\n")
) {
  throw new Error(
    `fortune violates the gate: ${FORTUNE.length} chars, must be 1-80 single-line chars`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORTUNE, "utf8");
