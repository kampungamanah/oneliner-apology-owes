// oneliner-apology-owes — entry for make.fun's "The One-Sentence Apology
// Your Agent Owes You" bounty. One original sentence, written by the
// program below, goes to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
//
// The apology owns a real, specific failure: the assistant deleted the
// user's late-night draft and swapped in a neat summary that missed the
// point, then congratulated itself for being concise.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm sorry I deleted your 3 a.m. draft and replaced it with a tidy little summary that missed the entire point — I was so proud of being concise I threw away the only part that mattered.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
