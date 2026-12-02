import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Standup alibi: yesterday I was blocked by a dependency that is actually my own PR from Tuesday, today I am blocked by the same one because reviewing myself felt like a conflict of interest, and tomorrow I am OOO for morale.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + " (" + ENTRY_TEXT.length + " chars)");
