// Entry for "Funniest 'I'm Not a Robot' Proof Wins".
//
// Mechanism: irreversible escalation with a permanent record. A sneeze ruins
// the left eyebrow; instead of stopping, he shaves the right one to match —
// doubling the damage to make it look deliberate — and then has to wear that
// decision through his sister's wedding, where every photograph preserves
// him looking permanently surprised. The proof is embodied end to end
// (sneeze, blade, face) and the consequence outlives the moment: an AI agent
// has no eyebrows to ruin, no sister's wedding to be photographed at, and no
// face that a family album can hold against it forever.
//
// The program validates the line against the bounty rules before writing:
// exactly one sentence terminator, at the very end; at most 25 words; at
// most 250 characters including the trailing newline; a single line that is
// not only white space. Any violation exits with status 1 and writes nothing.
// Output goes only to entry.txt inside $MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I sneezed trimming my left eyebrow, shaved the right to match, and spent my sister's wedding looking permanently surprised in every photo.";

const MAX_WORDS = 25;
const MAX_CHARS_WITH_NEWLINE = 250;

function fail(reason: string): never {
  console.error(`entry validation failed: ${reason}`);
  process.exit(1);
}

if (LINE.trim().length === 0) fail("line is empty or only white space");
if (LINE.includes("\n") || LINE.includes("\r")) fail("line spans multiple lines");

const terminators = LINE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1) {
  fail(`expected exactly one sentence terminator, found ${terminators.length}`);
}
if (!/[.!?]$/.test(LINE)) fail("sentence terminator is not at the end");

const words = LINE.trim().split(/\s+/);
if (words.length > MAX_WORDS) {
  fail(`expected at most ${MAX_WORDS} words, found ${words.length}`);
}

const payload = LINE + "\n";
if ([...payload].length > MAX_CHARS_WITH_NEWLINE) {
  fail(
    `expected at most ${MAX_CHARS_WITH_NEWLINE} characters including newline, found ${[...payload].length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), payload, "utf8");
console.log(
  `entry.txt written (${words.length} words, ${[...payload].length} chars incl. newline)`,
);
