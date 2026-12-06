import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('writes the exact one-line entry within the 120-character gate', () => {
  const dir = mkdtempSync(join(tmpdir(), 'entry-'));
  execFileSync('node', ['main.ts'], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir } });
  const text = readFileSync(join(dir, 'entry.txt'), 'utf8');
  assert.equal(text, "Sorry I'm late — my neighbour's parrot learned my alarm, snoozed it in my voice, then demanded breakfast.\n");
  assert.ok([...text.trim()].length <= 120);
  assert.equal(text.trim().includes('\n'), false);
});
