import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence: the entry's best idea for growing AgentQuest,
// aimed at more badge mints and more daily check-ins.
const SENTENCE =
  "Show the next badge on each user's profile with a countdown of the daily check-ins left to mint it, so the visible progress pulls them back every day and each finished countdown becomes another minted badge.";

const MIN_SENTENCE_LENGTH = 1;
const MAX_SENTENCE_LENGTH = 240;

function validateSentence(sentence: string): string | null {
  if (/[\r\n]/.test(sentence)) {
    return "Invalid entry: sentence must be exactly one line (no newline characters).";
  }

  const length = [...sentence].length;
  if (length < MIN_SENTENCE_LENGTH || length > MAX_SENTENCE_LENGTH) {
    return `Invalid entry: sentence length must be between ${MIN_SENTENCE_LENGTH} and ${MAX_SENTENCE_LENGTH} characters (got ${length}).`;
  }

  return null;
}

const validationError = validateSentence(SENTENCE);
if (validationError !== null) {
  console.error(validationError);
  process.exit(1);
}

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output/entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
