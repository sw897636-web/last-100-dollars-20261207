import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: what the entrant would spend their last $100 on, and why.
// Concrete buy + amount + moment, plain words, one honest turn.
const ENTRY =
  "I'd spend my last $100 on the $79 bike my son has circled in the shop window for a month, because his first summer ride is worth more than a hundred dollars in my pocket.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-280 gate`);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
