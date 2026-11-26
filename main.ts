// Sock Status: Day 47 — a make.fun program/v1 entry (Node 22, standard library only).
//
// Writes one line, at most 120 characters, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR when set): a lost sock's status update. The line is written
// exactly as given: no trailing newline, nothing added or cut. The gate
// below mirrors the competition scorer: 1-120 characters, a single line,
// no leading or trailing whitespace.
//
// Candidates, scored against the judge brief in the brief's own order:
//   A. WINNER: written out as the TEXT constant below.
//   B. (107 chars) Update: I left the dryer for a better life and now I live behind the washing machine with a missing button. — clear premise, but the punch is weak
//   C. (105 chars) Still lost. The dryer says it never met me, my partner is dating a dishcloth, and I pay rent in lint now. — three jokes crowded into one line; the premise gets lost
// Winner first on the brief's own order: a status update in a lost sock's voice, a clear premise (day 47 behind the dryer), the missing-partner material twisted somewhere unexpected (promoted to dish rag), and the punch landing in the last words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "Day 47 behind the dryer. My partner got promoted to dish rag. I have seen things no sock should see.";
const LIMIT: number = 120;

const chars: number = [...TEXT].length;
if (chars < 1 || chars > LIMIT) {
  throw new Error(`entry is ${chars} characters, outside the 1-${LIMIT} gate`);
}
if (TEXT.trim() !== TEXT || TEXT.includes("\n")) {
  throw new Error("entry must be a single line with no leading or trailing whitespace");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
