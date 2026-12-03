import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "You watered the fake plant twice this week. I counted from the dust.";

function assertWithinGate(text: string): void {
  const charCount = [...text].length;
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  if (charCount < 1 || charCount > 140) {
    throw new Error(`entry length ${charCount} outside gate 1-140`);
  }
  if (wordCount > 20) {
    throw new Error(`entry word count ${wordCount} over 20`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

assertWithinGate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8" });
