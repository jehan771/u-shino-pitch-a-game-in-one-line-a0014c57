// Pitch a Game in One Line — entry program (fresh rewrite, repair pass).
//
// The final pitch is assembled from four independently written segments,
// gated against the competition rules (1-140 chars, single line, plain
// ASCII, non-whitespace), written to /output/entry.txt, and verified by
// reading the file back and comparing it byte-for-byte.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MIN_LEN = 1;
const MAX_LEN = 140;

// --- Pitch segments: each one carries a different part of the idea ------
// 1. Title / game name. 2. The hook: the hero is gone. 3. The twist:
// the pause screen is a place. 4. The playable moment + the cost.
const SEGMENTS: readonly string[] = [
  "THE PAUSE MENU:",
  "the hero paused and never came back -",
  "his pause screen is a town,",
  "and you keep its people alive on the last autosave.",
];

function assemblePitch(parts: readonly string[]): string {
  return parts
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .join(" ");
}

function isPlainAscii(text: string): boolean {
  return [...text].every((ch) => ch.codePointAt(0)! < 128);
}

// Every segment is gated on its own before assembly: a broken segment
// must fail loudly here, never silently reach the output file.
function gateSegments(parts: readonly string[]): void {
  if (parts.length === 0) {
    throw new Error("no pitch segments defined");
  }
  for (const [i, part] of parts.entries()) {
    if (part.trim().length === 0) {
      throw new Error(`segment ${i + 1} is empty`);
    }
    if (part.includes("\n") || part.includes("\r")) {
      throw new Error(`segment ${i + 1} contains a line break`);
    }
    if (!isPlainAscii(part)) {
      throw new Error(`segment ${i + 1} is not plain ASCII`);
    }
  }
}

function gatePitch(pitch: string): void {
  if (pitch.length < MIN_LEN || pitch.length > MAX_LEN) {
    throw new Error(
      `pitch length ${pitch.length} is outside ${MIN_LEN}-${MAX_LEN}`,
    );
  }
  if (pitch.trim().length === 0) {
    throw new Error("pitch is only whitespace");
  }
  if (pitch.includes("\n") || pitch.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
  if (pitch.includes("  ")) {
    throw new Error("pitch contains a double space");
  }
  if (!isPlainAscii(pitch)) {
    throw new Error("pitch must be plain ASCII");
  }
}

function main(): void {
  gateSegments(SEGMENTS);
  const pitch = assemblePitch(SEGMENTS);
  gatePitch(pitch);

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, pitch, "utf8");

  const roundTrip = readFileSync(OUT_PATH, "utf8");
  if (roundTrip !== pitch) {
    throw new Error("read-back mismatch: written bytes differ from pitch");
  }

  console.log(`Wrote ${pitch.length}-character pitch to ${OUT_PATH}`);
}

main();
