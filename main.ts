// Twenty Minutes in the Coat Closet
//
// The proof here is shame carried in the body, not cleverness. The writer
// gets to his own surprise party ahead of time, and instead of walking in
// and ruining what his friends planned, he squeezes into his coat closet
// and stays there twenty minutes, breathing through scarves, enduring the
// cramped dark so the surprise can still happen. The turn is that he then
// joins the ambush: he jumps out shouting "surprise" along with everyone
// else, startling himself on purpose. A machine has no closet to hide in,
// no scarves to breathe through, and no friends whose kind plan it would
// suffer quietly to protect.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "I hid in my coat closet for twenty minutes at my surprise party, breathing through scarves, then jumped out shouting 'surprise' with everyone else.";

function fail(reason: string): never {
  console.error(`entry rejected: ${reason}`);
  process.exit(1);
}

function checkLine(line: string): void {
  const payloadLength = line.length + 1; // the trailing newline counts too
  if (payloadLength < 1 || payloadLength > 250) {
    fail(`payload is ${payloadLength} characters, outside 1-250`);
  }
  if (line.trim().length === 0) {
    fail("line is only white space");
  }
  if (/[\r\n]/.test(line)) {
    fail("line contains a carriage return or newline");
  }
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
    fail("line is not exactly one sentence ending in . ! or ?");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 25) {
    fail(`line has ${words} words, over the 25-word limit`);
  }
}

checkLine(LINE);

const payload = LINE + "\n";

// Output-shape assertion: exactly one line of text closed by a single
// trailing newline — no carriage returns, no extra blank lines.
const newlineCount = payload.split("\n").length - 1;
if (
  !payload.endsWith("\n") ||
  newlineCount !== 1 ||
  payload.includes("\r") ||
  payload.slice(0, -1) !== LINE
) {
  fail("payload is not exactly one line plus a single trailing newline");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), payload, "utf8");
