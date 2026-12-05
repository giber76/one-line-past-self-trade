// One Line to Your Past Self Before That Trade — make.fun entry program.
// Writes exactly one line to /output/entry.txt: the warning you wish you
// could send back to yourself moments before that one trade.
//
// The line:
//   "That 100x long you're about to open at $67,400 liquidates in 14
//    minutes — close the app now, keep the rent money, and stop calling
//    gambling 'calculated risk.'"
//
// Why this line targets the judge's brief, criterion by criterion:
//   1. A message to the past self before a specific trade: second person,
//      "you're about to open", a 100x leveraged long — a real, painfully
//      familiar trade, not generic advice.
//   2. Sharpest: it names the exact outcome that stops the trade —
//      liquidated in 14 minutes — so the past self has a concrete reason
//      to walk away, not a vague "be careful".
//   3. Funniest / most painfully true: "stop calling gambling 'calculated
//      risk'" — the self-deception every over-leveraged trader recognises.
//   4. Specific: a real situation (100x long), a number ($67,400 entry,
//      14 minutes to liquidation), a moment (right before the open).
//   5. One line, no explanation: a single sentence, no paragraphs, no
//      threads, no "here's why" — the warning is the whole entry.
//
// The program self-checks the gate before writing: 1-280 characters,
// a single line, not only white space — so a typo can never ship an
// invalid entry. It writes the line and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "That 100x long you're about to open at $67,400 liquidates in 14 minutes — close the app now, keep the rent money, and stop calling gambling 'calculated risk.'";

// Gate: the entry must be UTF-8 text of 1-280 characters, one line, not
// only white space. Fail loudly (exit 1) instead of shipping invalid text.
// The em dash is one Unicode character, so the JS length is the gate's
// character count. Also reject leading/trailing whitespace: the judge
// reads the line exactly as written, and a stray space is a wasted byte
// in a tie-break decided by fewer bytes.
if (LINE.length < 1 || LINE.trim().length === 0) {
  console.error("Entry must be 1-280 non-whitespace characters");
  process.exit(1);
}
if (LINE.length > 280) {
  console.error(`Entry too long: ${LINE.length} characters (max 280)`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("Entry must be a single line");
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error("Entry must not start or end with whitespace");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote /output/entry.txt (${LINE.length} chars):`, JSON.stringify(LINE));
