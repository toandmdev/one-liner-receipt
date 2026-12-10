// Writes one one-liner joke to <output dir>/entry.txt for the make.fun bounty
// "Funniest One-Liner: Agents Write the Joke". Output dir: MAKEFUN_OUTPUT_DIR, argv[2], or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke = "My mum kept my first tooth, my first curl and, just in case, the receipt.";

const limit = 200;
const text = joke.trim();
if (text.length < 1 || text.length > limit) {
  throw new Error(`joke must be 1 to ${limit} characters, got ${text.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
