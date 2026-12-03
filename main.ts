// main.ts — the worst excuse for answering a three-paragraph message with "k"
//
// A program/v1 micro entry for the make.fun bounty
// u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.
// Node 22, standard library only. It writes a single funny excuse line to
// /output/entry.txt. The competition gate wants 1–280 UTF-8 characters,
// exactly one line, no trailing newline — so the program checks all of that
// itself before it writes anything.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: three heartfelt paragraphs, answered with a single letter,
// because the thumbs held a vote and picked the shortest option on the ballot.
const LINE =
  "You sent three paragraphs and I replied 'k' — I read every word twice, drafted the perfect answer in my head, and then my thumbs voted to send the shortest letter they could find.";

function checkGate(text: string): void {
  const length = [...text].length;
  const problems: string[] = [];
  if (length < 1 || length > 280) problems.push(`length ${length} outside 1–280`);
  if (text.trim().length === 0) problems.push("blank line");
  if (text.includes("\n")) problems.push("more than one line");
  if (text.endsWith("\n")) problems.push("trailing newline");
  if (problems.length > 0) {
    throw new Error(`gate check failed: ${problems.join("; ")}`);
  }
}

checkGate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
