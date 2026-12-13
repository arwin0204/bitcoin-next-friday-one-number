// Bitcoin Next Friday: One Number, One Reason
// One exact USD call for Friday, December 18, 2026, with the single
// market reason behind it. Deterministic: no clock, no network, no random.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "BTC Fri Dec 18: $44,850 — BoJ tightening risk that morning and " +
  "quad-witching hedging in thin liquidity extend the nine-week slide " +
  "despite extreme fear.";

// The gate accepts 1 to 160 characters; fail loudly rather than ship over it.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} characters, outside 1..160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
