import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell a Comb to a Bald Man in One Line
// (u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da).
// One line, at most 199 characters, selling something absurd to the person
// who needs it least. The judge weighs, in order: on subject, conviction,
// comic timing, originality, economy (RULES.txt, judge brief).
//
// The entry sells a candle to the sun, addressed to the buyer himself
// ("Your Radiance"): the pair is absurd and direct, the way a comb is sold
// to a bald man, but it is NOT the comb and the bald man retold, which
// criterion 4 calls out as the unoriginal pair. It names the thing, gives
// a price (nine dollars), a reason the buyer could act on (the one night a
// year even the sun clocks out), and plays it dead straight until the last
// few words, where darkness finally gets an understudy. See JUDGMENT.md
// for the five candidates and the pairwise simulation that picked this one.
const ENTRY =
  "One candle, Your Radiance, nine dollars, for the one night a year even you clock out, and darkness finally gets an understudy.";

const length = [...ENTRY].length;
if (length < 1 || length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-199 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Round-trip: a partial write or encoding slip must fail loudly here,
// not surface later as a mismatched entry at grading time. Compare at
// byte level, not as decoded strings, so a BOM or a non-UTF-8 byte that
// still decodes to the same text cannot slip through.
const written = readFileSync(join(outDir, "entry.txt"));
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
