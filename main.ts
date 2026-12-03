// main.ts — The Worst Excuse for Replying k to a Three-Paragraph Message
//
// Entry for make.fun bounty u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.
// A program/v1 entry: writes one funny one-line excuse to /output/entry.txt.
// The gate allows 1–280 UTF-8 characters; this line is 160 characters, no
// trailing newline. Deterministic, no network, no environment access.
//
// The excuse: three paragraphs of feelings answered with a single "k",
// blamed on a phone at 1%, a brain at 0%, and the one key still sober.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Three paragraphs about your feelings and all I could manage was 'k' — in my defense, my phone was at 1%, my brain was at 0%, and k was the only key still sober.";

// Self-check the gate before writing: 1–280 characters, not only whitespace,
// exactly one line, no trailing newline.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 280 || EXCUSE.trim().length === 0 || EXCUSE.includes("\n")) {
  throw new Error(`entry violates the gate: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
