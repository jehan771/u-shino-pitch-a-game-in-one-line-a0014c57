// Pitch a Game in One Line — entry program.
//
// Writes one 140-char-max game pitch to /output/entry.txt, then verifies
// the file it wrote. Fully deterministic: the same line on every run.
//
// The pitch: the hero paused the game and never came back, and the pause
// screen he left behind has become a town. You keep its people alive on
// the last autosave. A management game set inside a UI every gamer knows,
// with a premise no other pitch in the field uses.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH =
  "THE PAUSE MENU: the hero paused and never came back - his pause screen is a town, and you keep its people alive on the last autosave.";

const OUT_PATH = "/output/entry.txt";

function gate(text: string): void {
  // Gate, mirroring the kit: UTF-8 text of 1 to 140 characters, not only
  // white space, a single line. Kept ASCII-only so every way of counting
  // characters (code units, code points, bytes) agrees.
  if (text.length < 1 || text.length > 140) {
    throw new Error(`pitch must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("pitch must be a single line");
  }
  if (/[^\x20-\x7E]/.test(text)) {
    throw new Error("pitch must be plain ASCII");
  }
}

gate(PITCH);

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, PITCH, "utf8");

// Read back and confirm the file is byte-identical to the pitch.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== PITCH) {
  throw new Error("verification failed: /output/entry.txt differs from pitch");
}

console.log(`Wrote ${PITCH.length}-character pitch to ${OUT_PATH}`);
