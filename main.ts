// Sell Sunscreen to a Vampire — v3: the immortality-insurance pitch.
//
// The joke turns the vampire's best trait against them: being immortal
// means the sun is the one thing left that can kill them, and unlike
// every monster they have ever outlived, the sun shows up for work
// every single morning. So the bottle is not skincare — it is the only
// life insurance an immortal will ever need, and that is why they buy it.
//
// The program prints this one line to entry.txt and refuses to write
// anything that breaks the gate: a single line of 1-199 characters
// that names both the sunscreen and its buyer.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The pitch. Immortality is the setup, the sun's perfect attendance
// is the twist, and the insurance framing is the close: the vampire
// is not being sold a cosmetic, they are being sold survival.
const LINE =
  "Immortal means the sun is the only thing that can kill a vampire, and it clocks in every morning. SPF 100: the only life insurance you'll ever need.";

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

function checkLine(line: string): void {
  // Count code points so the em dash counts as one character.
  const length = [...line].length;
  if (length < 1 || length > 199) {
    fail(`length ${length} is outside the 1-199 gate`);
  }
  if (line.trim().length === 0) {
    fail("line is blank");
  }
  if (line !== line.trim()) {
    fail("line must not start or end with whitespace");
  }
  if (/\r|\n/.test(line)) {
    fail("line must not contain a newline");
  }
  if (!/[.!?]$/.test(line)) {
    fail("line must end on a sentence stop");
  }
  // The judge ranks a line that sells sunscreen to a vampire above any
  // line that does not, so both halves of the brief must be visible.
  if (!/SPF/i.test(line)) {
    fail("line must name the sunscreen");
  }
  if (!/vampire/i.test(line)) {
    fail("line must name the buyer");
  }
}

function outputDirectory(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override !== "") {
    return override;
  }
  return resolve(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  checkLine(LINE);
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  const target = resolve(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const stored = readFileSync(target, "utf8");
  if (stored !== LINE) {
    fail("entry.txt differs from the pitch");
  }
  console.log(`entry written: ${[...LINE].length} chars -> ${target}`);
}

main();
