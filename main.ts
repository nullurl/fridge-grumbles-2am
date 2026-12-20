// What the Fridge Grumbles at 2 AM
// One cold complaint, written to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 139;

// Revised grumble: less inventory, more verdict. The fridge has
// watched this exact 2 a.m. stare too many nights to stay polite,
// so the final line turns the cold light into a refusal.
const grumble =
  "2 a.m., door open, light on: I'm a fridge, not a therapist — the soup's old, the yogurt's expired, and your answers aren't in here.";

function checkLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(`entry line is ${trimmed.length} chars, over ${MAX_CHARS}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

function main(): void {
  const line = checkLine(grumble);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
  console.log(line);
}

main();
