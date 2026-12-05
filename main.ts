// Your Job in 2027: The Sharpest Line — entry program.
//
// Writes one standalone line (a prediction/roast about what AI does to a
// specific job by 2027) to /output/entry.txt, or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that is set. No network, no input
// files, no dependencies: the line is baked into the program itself.
//
// The line (117 characters, one sentence, one beat):
//   By 2027 the radiologist just initials scans the AI already read,
//   paid to be the human sued when it misses the tumour.
//
// Why this job: a radiologist's real work is reading scans and signing
// them — the signature is where the liability lives. The roast lands on
// the detail only someone in that job would think of: the AI does the
// reading, the human keeps the lawsuit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 the radiologist just initials scans the AI already read, paid to be the human sued when it misses the tumour.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line is ${line.length} characters, must be 1-140`);
  }
  if (line.trim() !== line) {
    throw new Error("line has leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (/\s{2,}/.test(line)) {
    throw new Error("line has double spaces");
  }
  // Exactly one sentence: a single terminal period, at the end, and no
  // other sentence-ending punctuation.
  const periods = (line.match(/\./g) ?? []).length;
  if (periods !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence");
  }
  if (/[!?;:]/.test(line)) {
    throw new Error("line must not carry extra sentences or clauses");
  }
  // No control characters.
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("line has control characters");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Read it back and confirm it is byte-exact.
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) {
    throw new Error("entry.txt does not match the line");
  }
  console.log(`wrote ${LINE.length} characters to ${outPath}`);
}

main();
