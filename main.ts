// Your Cat's One-Line Review of Your Life Choices — make.fun entry.
// Writes the cat's single-line review to entry.txt in the directory given
// by MAKEFUN_OUTPUT_DIR (default: /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review line, delivered in the cat's voice. Fixed text, so every run
// of this program produces exactly the same file.
const REVIEW =
  "You traded your dreams for a salary, your sleep for a phone, and the good chair for a laptop - I took the chair, the sun patch and your whole pillow, so one of us clearly chose well.";

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  return dir && dir.trim().length > 0 ? dir : "/output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), REVIEW + "\n", "utf8");
}

main();
