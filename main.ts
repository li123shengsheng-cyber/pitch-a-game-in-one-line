// Pitch a Game in One Line — make.fun bounty
// u-shino-pitch-a-game-in-one-line-a0014c57
//
// Writes a single original one-line game pitch (1-140 characters) to
// /output/entry.txt. Node 22 stdlib only, no network, no input.
// Deterministic: two runs produce byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: a retired dragon runs a bed-and-breakfast for the very
// knights who once hunted her. Three concrete verbs of play — pour the
// coffee, hide the hoard, rate their quests — give an acquisitions
// editor an instant picture of a cozy sim with a fresh, funny premise.
const PITCH =
  "EMBER INN: a retired dragon runs a B&B for the knights who once hunted her — pour the coffee, hide the hoard, rate their quests by the fire.";

mkdirSync("/output", { recursive: true });

// Self-gate (mirrors the house scorer): the entry is only written if it
// is valid UTF-8, 1-140 characters, a single line, and not only
// whitespace. Failing loudly here beats shipping an invalid entry.
const bytes = Buffer.from(PITCH, "utf8");
if (bytes.toString("utf8") !== PITCH) {
  throw new Error("pitch is not valid UTF-8");
}
if ([...PITCH].length < 1 || [...PITCH].length > 140) {
  throw new Error(`pitch is ${[...PITCH].length} characters, must be 1-140`);
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("pitch must be a single line");
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be only whitespace");
}

writeFileSync("/output/entry.txt", PITCH, "utf8");
