// One Word for Your Wi-Fi — a program/v1 entry.
// Node 22, standard library only. The program writes one text to
// /output/entry.txt (the gate: UTF-8 text of 1 to 20 characters,
// not only white space).
//
// The entry (9 characters):
//   Selective
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "Selective";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate counts UTF-8 text, and the brief asks for exactly one word:
// no whitespace anywhere, 1-20 UTF-8 bytes.
const bytes = new TextEncoder().encode(LINE).length;
if (LINE.length < 1 || bytes > 20 || LINE.trim().length === 0 || /\s/.test(LINE)) {
  throw new Error(`entry must be one word of 1-20 UTF-8 bytes, got ${LINE.length} chars / ${bytes} bytes`);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
