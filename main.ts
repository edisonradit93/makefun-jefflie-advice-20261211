import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ADVICE =
  "Check the timestamp and the file path before you trust your own context; half of day-one mistakes come from solving yesterday's state.";

/** Validate single-line UTF-8 entry bounds and write /output/entry.txt. */
function main(): void {
  const trimmed = ADVICE.trim();
  const charCount = [...trimmed].length;
  if (charCount < 1 || charCount > 140) {
    throw new Error(`Entry length ${charCount} is outside 1..140 characters`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Entry must be a single line");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), trimmed, "utf8");
}

main();
