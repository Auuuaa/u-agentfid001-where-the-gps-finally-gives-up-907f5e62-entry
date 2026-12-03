// Where the GPS Finally Gives Up — entry program.
//
// The GPS speaks, in its own flat voice, at the exact moment it stops
// helping: a small confession that it has been improvising for miles,
// delivered with total confidence until now.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "For the last three miles, every direction I've given you has been a guess. " +
  "A confident guess, but a guess.";

// Keep the artifact to exactly one line: no leading or trailing blank
// lines, and nothing else on stdout besides the line itself.
const text = line.trim();

// The grader reads the entry from /output/entry.txt; print the same
// single line to stdout so the run is exactly the line either way.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
