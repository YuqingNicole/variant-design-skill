// `npx skills add` links the skill into .claude/skills. A helper whose entry check compares the unresolved path then exits 0 and prints nothing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const scripts = path.dirname(fileURLToPath(import.meta.url));
// release-version.mjs is for maintainers and never runs from an install.
const helpers = fs.readdirSync(scripts).filter(f => f.endsWith('.mjs') && !f.endsWith('.test.mjs') && f !== 'release-version.mjs'
  && fs.readFileSync(path.join(scripts, f), 'utf8').includes('process.argv[1]'));

test('every helper with a command line answers through a linked install', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'variant-linked-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.symlinkSync(scripts, path.join(dir, 'scripts'), 'dir');
  assert.ok(helpers.length > 10);
  for (const file of helpers) {
    const r = spawnSync(process.execPath, [path.join('scripts', file)], { cwd: dir, encoding: 'utf8', timeout: 20000 });
    assert.notEqual(`${r.stdout}${r.stderr}`.trim(), '', `${file} printed nothing when run through a link`);
  }
});
