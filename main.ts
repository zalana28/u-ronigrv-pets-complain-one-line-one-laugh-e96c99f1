// Pets Complain: One Line, One Laugh
// A single line in a cat's voice, airing a grievance about its human.
// The program writes that one fixed line to <output-dir>/entry.txt,
// exactly, with no trailing newline. Gate: 1-140 characters, one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grievance is specific to one cat's day (a stolen sunbeam, filed
// alongside the bath and the vet) rather than a generic pet complaint,
// so the joke lands on the first read with no setup to carry it.
const LINE =
  "You sat in my sunbeam and called it 'the good chair'. I have logged this with the other crimes, right between the bath and the vet.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function checkLine(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const count = [...text].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`entry is ${count} characters, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
}

const outDir = process.argv[2] ?? "/output";
checkLine(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length} characters to ${join(outDir, "entry.txt")}`);
