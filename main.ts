import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One Line Only — The Late-for-Work Excuse Contest: a single line, at most 120 characters, written to /output/entry.txt.
const LINE = "Sorry I'm late — my neighbour's parrot learned my alarm, snoozed it in my voice, then demanded breakfast.";
const MAX = 120;

const chars = [...LINE].length;
if (
  chars < 1 || chars > MAX || LINE.includes('\n') || !LINE.trim()
) {
  throw new Error(`entry line fails the gate: ${chars}/${MAX} characters`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${chars}/${MAX} characters to ${join(outDir, 'entry.txt')}`);
