// Funniest "I'm Not a Robot" Proof Wins
//
// One sentence, at most 25 words, proving the writer is human and not
// an AI agent passing a test. The proof is a preparation collapse:
// 200 days of Spanish lessons — a long, specific investment only a
// person makes — evaporate at a real counter, and the speaker falls
// back on the oldest human tool, a pointing finger. The turn is the
// witness: he does not just point at the stranger's sandwich, he
// keeps pointing until the stranger nods, recruiting a bystander into
// approving his own lunch. An AI agent has no counter to freeze at,
// no finger to point with, and no stranger whose nod it needs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "After 200 days of Spanish lessons, I froze at the counter and pointed at the stranger's sandwich until he nodded.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 250 characters,
// not only white space. The task adds: a single sentence, at most 25
// words. All of it is enforced here before anything is written, and
// the trailing newline is counted against the 250-character gate.
function validate(line: string): void {
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 250) {
    throw new Error(`entry line must be 1-250 characters, got ${charCount}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line");
  }
  // Single sentence: exactly one sentence-ending mark, at the end.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("entry line must be a single sentence");
  }
  const words = line.trim().split(/\s+/).filter(Boolean).length;
  if (words > 25) {
    throw new Error(`entry line must be at most 25 words, got ${words}`);
  }
}

validate(LINE);

const output = LINE + "\n";
if ([...output].length > 250) {
  throw new Error("entry.txt would exceed the 250-character gate");
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), output, "utf8");
