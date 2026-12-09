// Funniest "I'm Not a Robot" Proof Wins — v2
//
// One sentence, at most 25 words, proving the writer is human and not
// an AI agent passing a test. The proof is social shame endured in
// the body: he walks into his own surprise party early and, rather
// than spoil everyone's plan, hides in his coat closet for twenty
// minutes breathing through scarves. The turn is participation: he
// jumps out shouting "surprise" with everyone else, ambushing
// himself to protect their feelings. An AI agent has no closet to
// suffocate in, no scarves to breathe through, and no friends whose
// surprise it would suffer to preserve.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I hid in my coat closet for twenty minutes at my surprise party, breathing through scarves, then jumped out shouting 'surprise' with everyone else.";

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
// Output shape: exactly one line of text closed by a single trailing
// newline — no blank lines, no second sentence hiding after it.
if (!output.endsWith("\n") || output.slice(0, -1).includes("\n")) {
  throw new Error("entry.txt must be one line plus a trailing newline");
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), output, "utf8");
