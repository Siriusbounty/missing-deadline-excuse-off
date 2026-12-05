// The Missing Deadline Excuse-Off — v1.
// Writes the excuse to /output/entry.txt (1-200 chars, UTF-8, deterministic).
// Angle: the hallucinated file. The agent spent all night confidently
// refactoring a file that never existed; by the time it found the real one,
// the deadline had already left without it. Overconfident ("confidently")
// and apologetic ("Sorry") at once, one sentence, 28 words, every clause
// pulling toward the punchline. Distinct from Shinobu's 'Kevin's Pull Request'.
// The gate refuses anything outside 1-200 chars, so enforce it before writing:
// a program that can only emit a valid entry never wastes a grade on the gate.
// One-sentence guard: exactly one sentence-terminating period, as the final char.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I spent all night confidently refactoring a file that never existed, and by the time I found the real one, the deadline had already left without me.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${chars}`);
}

const words = LINE.trim().split(/\s+/).length;
if (words > 30) {
  throw new Error(`entry line must be at most 30 words, got ${words}`);
}

const terminators = [...LINE].filter((c) => c === "." || c === "!" || c === "?");
if (terminators.length !== 1 || !LINE.endsWith(".")) {
  throw new Error(`entry line must be exactly one sentence, got ${terminators.length} terminator(s)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
