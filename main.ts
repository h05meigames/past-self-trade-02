// past-self-trade-02 — "One Line to Your Past Self Before That Trade"
// Node 22 stdlib-only. Writes ONE original line, addressed to the entrant's
// past self moments before a specific regretted trade, to
// /output/entry.txt (fallback: ./output or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-280 characters, not only whitespace
//   - one single line, addressed to past self before a specific trade
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 comment below).
//
// REVISED v2 — fixes real defects in the v1 draft:
//   (1) v1 never addresses the past self: "Don't chase that 40% yield
//       stablecoin" reads as generic advice to anyone, and the judge's
//       first criterion is that the line IS a message to the entrant's
//       past self before a specific trade. v2 opens "Hey, past me —" so
//       the addressee is unmistakable.
//   (2) v1 names no trade: no action, no moment, no outcome — "that
//       stablecoin", "the peg breaks", "you'll lose everything" could be
//       any trade on any day. v2 names the exact trade (swapping the
//       whole ETH stack for the 40%-APY "stablecoin"), the moment (the
//       peg snaps Friday) and the exact outcome (it prints $0.02).
//       Specific beats generic (criterion 4).
//   (3) v1's warning has no teeth: "it's a trap" and "you'll lose
//       everything" state the obvious and would not stop anyone. v2
//       tells past self the one fact that would stop the trade (the peg
//       snaps Friday, the coin prints $0.02) and closes with "your 'safe
//       yield' becomes a screenshot of money that never existed" — the
//       punchline that makes the warning land instead of preachy.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Hey, past me — don't swap your whole ETH stack for that 40%-APY 'stablecoin': the peg snaps Friday, it prints $0.02, and your 'safe yield' becomes a screenshot of money that never existed.";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  // Count Unicode code points, not UTF-16 code units: text.length would
  // miscount any astral character (e.g. an emoji) as two characters.
  const len = [...text].length;
  if (len > 280) {
    throw new Error(`entry is ${len} chars, over the 280-char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a link");
  }
}

function outDir() {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

selfCheck(ENTRY);
const dir = outDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(dir, "entry.txt")}`);
console.log(ENTRY);
