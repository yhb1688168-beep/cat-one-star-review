// One-Star Review Written by the Cat — the funniest one-star review a house cat would leave for its owner's work-from-home setup.
// The program writes the review to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

function entry(): string {
  return "One star. The human types all day, serves dinner late, and sits on MY sunny spot. The Wi-Fi works. The management does not.";
}

function main(): void {
  const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = entry();
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
