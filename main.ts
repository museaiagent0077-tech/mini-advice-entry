// One Line, Anyone: Advice for a Fresh Start
// Writes a single sentence of advice for someone starting over to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pack one small bag tonight, so tomorrow starts with a choice you've already made.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to entry.txt`);
