import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "One star: ordered independence, got a subscription: rent, insurance, and a 6 a.m. alarm I set myself, auto-renewing daily, no refunds, no cancellation button.";

// Reject both ASCII and Unicode line separators.
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
if (entry.trim().split(/\s+/u).length > 25) {
  throw new Error("Entry must contain at most 25 words.");
}
// Count Unicode code points rather than UTF-16 code units.
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 160) {
  throw new Error("Entry must contain 1–160 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
