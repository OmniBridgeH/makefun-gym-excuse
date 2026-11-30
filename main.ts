// Entry for the make.fun Mini "The Funniest Gym Excuse".
// Node 22+, standard library only. Writes the single-line entry to entry.txt.

const { mkdirSync, writeFileSync } = require("node:fs");
const path = require("node:path");

// One vivid, recognisable detail (clothes left in the car) with the payoff
// landing on the last few words.
const ENTRY_LINE =
  "Skipping the gym — my gym clothes have been marinating in the car since Tuesday and I'm afraid they've started a new life without me.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");