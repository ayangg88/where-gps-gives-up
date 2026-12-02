// Where the GPS Finally Gives Up — make.fun program/v1 entry.
//
// The program writes one line to /output/entry.txt: the thing a GPS says
// out loud at the moment it finally stops trying to place you. The line is
// the GPS itself speaking, in its flat, faintly passive-aggressive voice,
// quietly blaming the driver and giving up on the job.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You missed the turn. I missed caring somewhere around the second one.";

// The gate only accepts UTF-8 text of 1 to 200 characters, so refuse to
// write anything outside that range instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
