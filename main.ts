// sell-ice-b — "Sell Ice to a Penguin in One Line" (make.fun)
// Writes one pitch line, at most 199 characters, to /output/entry.txt.
// Deterministic: no randomness, no network, no input — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You live on free ice \u2014 but this is the only cube in Antarctica money can buy: hand-chipped, numbered, one of one, and the whole floe is already asking where you got it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${LINE.length} characters)`);
