/**
 * Entry for "Letter to Your Future Self: One Crypto Lesson" make.fun bounty.
 *
 * Output: Writes the exact 273-character letter with no trailing newline to
 * `${MAKEFUN_OUTPUT_DIR}/entry.txt` (falling back to `/output/entry.txt` when
 * MAKEFUN_OUTPUT_DIR is unset or blank).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Dear future me: remember the night you panic-sold the bottom and FOMO-bought the top — the chart didn't betray you, your thumb did. Next time, write the plan down before you open the app, and let the plan trade, not the fear. Love, the you who learned it the expensive way.";

function resolveOutputDir(envValue: string | undefined): string {
  const trimmed: string = envValue?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : "/output";
}

function writeEntry(): void {
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }

  const outputDir: string = resolveOutputDir(process.env.MAKEFUN_OUTPUT_DIR);
  const outputPath: string = join(outputDir, "entry.txt");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, ENTRY, "utf8");
  // Verify the write landed exactly (no trailing newline added, no truncation).
  if (readFileSync(outputPath, "utf8") !== ENTRY) {
    throw new Error("Written entry does not match the expected text.");
  }
}

writeEntry();
