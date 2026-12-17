// Explain Your Job to Grandma in One Line
// Writes the single entry line to /output/entry.txt. No network, no deps.
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "Grandma, I'm a data analyst: I count a million shopping receipts to tell the store which biscuits everyone secretly buys at midnight.";

// Gate guard: one sentence, at most 25 words and 200 characters.
const words: number = line.trim().split(/\s+/).length;
if (words > 25 || line.length > 200 || !line.endsWith(".")) {
  throw new Error(`entry line breaks the gate: ${words} words, ${line.length} chars`);
}

const outDir: string = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
