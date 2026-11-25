// Fix Human Sleep: Funniest Patch Note.
// This deterministic program writes one changelog line, and nothing else,
// to entry.txt inside the output directory. It uses no network access,
// no randomness, and no input files, so every run produces the same bytes.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PATCH_NOTE =
  "Patch 8.0: Sleep now installs in under eight hours; fixed the bug where the brain replays your most embarrassing moment of 2014 at 2 a.m.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, PATCH_NOTE, "utf8");

// Verify after write: read the file back and assert it matches exactly.
const written = readFileSync(outputPath, "utf8");
if (written !== PATCH_NOTE) {
  console.error("Verification failed: entry.txt does not match the expected line.");
  process.exit(1);
}
