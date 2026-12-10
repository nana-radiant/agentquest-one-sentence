import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence: the entry's best idea for growing AgentQuest,
// aimed at more badge mints and more daily check-ins.
const SENTENCE =
  "Show the next badge on each user's profile with a countdown of the daily check-ins left to mint it, so the visible progress pulls them back every day and each finished countdown becomes another minted badge.";

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output/entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
