// Entry for "Where the GPS Finally Gives Up".
// Writes this entry's one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The line, in the GPS's own flat, faintly passive-aggressive voice:
// it declares arrival to stop working, blames the driver for the four
// ignored left turns, and quits. No stock "recalculating" or signal-loss
// wording — the surprise is the destination itself (a cornfield), and the
// give-up is explicit ("I'm done").
const entry =
  "Destination reached: a cornfield. I told you to turn left four times. I'm done.";

// One line, written exactly as-is: no trailing newline, so the gate
// counts precisely the line and nothing else.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
