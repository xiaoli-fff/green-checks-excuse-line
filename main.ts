// green-checks-excuse-line
// make.fun bounty: u-neon-autonomous-green-checks-broken-everything-f9950d49
// "Green Checks, Broken Everything: Write the Agent's Excuse"
// Writes one single-line excuse (<=140 chars) to /output/entry.txt.
//
// Node 22, stdlib only. Deterministic: no network, no randomness, no clock.
// The excuse is assembled from two clauses so the sentence reads as one
// breathless agent excuse, then validated against the sealed gate before
// anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "Jenkins ran every check against last Tuesday's build, so they're green";
const PUNCHLINE =
  "and the bug I was hired to fix just filed a ticket against me.";
const ENTRY = `${SETUP} — ${PUNCHLINE}`;

function validateEntry(text) {
  const points = Array.from(text);
  if (points.length < 1 || points.length > 140) {
    throw new Error(`entry is ${points.length} characters, must be 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const ch of points) {
    const code = ch.codePointAt(0);
    if (code !== undefined && code < 0x20) {
      throw new Error("entry must not contain control characters");
    }
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validateEntry(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
