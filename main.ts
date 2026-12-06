// Hot Take — make.fun entry u-pucuys-hot-take-adf310bb
// Writes ONE unhedged hot-take line about AI coding agents to /output/entry.txt.
// The line is a single sentence, 1–199 chars, no hedging, no setup —
// it makes one controversial, defensible claim a working engineer would
// recognise as true, sharp enough to disagree with.
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve paths relative to THIS script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");

// The take: the review/trust angle. Agents did not remove review —
// they stripped away the pretence that review ever checked correctness.
const TAKE =
  "AI coding agents didn't kill code review — they exposed that review was never about correctness, only about trusting whoever wrote the code.";

// Guard the gate before writing: one sentence, 1–199 chars, not blank.
const trimmed = TAKE.trim();
if (trimmed.length < 1 || trimmed.length > 199) {
  throw new Error(`Hot take must be 1–199 chars, got ${trimmed.length}`);
}
if (trimmed.split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("Hot take must be a single sentence");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), trimmed, "utf8");
