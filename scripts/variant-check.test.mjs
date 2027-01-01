import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkVariants, findBrowser, recordCheck } from './variant-check.mjs';
import { readChecks } from './check-record.mjs';
import { readContext } from './variant-history.mjs';
import { quote } from './next-step.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const page = (id, body = '', css = '') => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${id}</title><style>body{margin:0;font-family:Georgia}${css}</style></head><body><main><h1>Jobs ${id}</h1>${body}</main></body></html>`;
// A project in a folder whose name a shell would split, so every printed command has to be quoted.
function project(t, pages = {}) {
  const root = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'check-')), "it's a project"), out = path.join(root, 'variant-output');
  fs.mkdirSync(out, { recursive: true }); t.after(() => fs.rmSync(path.dirname(root), { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, 'brand.css'), ':root{--ink:#14213d;--font-body:Georgia,serif}\n');
  const state = { schemaVersion: 2, selectedVariant: null, taskContract: { primaryJob: 'Find failed jobs', data: 'jobs', requiredFunctions: ['filter'] }, recommendation: { variant: 'A', reason: 'Untested.' },
    designSystem: { confirmed: true, file: 'brand.css', fonts: ['Georgia'] }, variants: {} };
  for (const id of ['A', 'B', 'C']) {
    fs.writeFileSync(path.join(out, `${id}.html`), pages[id] ?? page(id));
    state.variants[id] = { entry: `${id}.html`, files: [`${id}.html`], tokens: { fonts: ['Georgia'] }, comparison: { optimizes: `Gain ${id}`, tradeoff: `Cost ${id}`, bestFor: `Use ${id}` }, version: 1, history: [], undo: [] };
  }
  fs.writeFileSync(path.join(out, '.variant-context.json'), JSON.stringify(state));
  return out;
}
const without = async run => { const prior = process.env.VARIANT_BROWSER; process.env.VARIANT_BROWSER = 'none'; try { return await run(); } finally { if (prior === undefined) delete process.env.VARIANT_BROWSER; else process.env.VARIANT_BROWSER = prior; } };
const compare = out => fs.readFileSync(path.join(out, '_compare.html'), 'utf8');

test('without a browser the rendered checks stay not run, and the comparison page says so', async t => {
  const out = project(t), r = await without(() => checkVariants(out, 'light'));
  assert.equal(r.passed, true); assert.equal(r.sheet, undefined);
  assert.deepEqual(r.checks.A, { opens: 'not-run', 'brand-kept': 'passed', 'phone-width': 'not-run', 'strict-quality-gate': 'not-run', interactions: 'not-run', keyboard: 'not-run', 'reduced-motion': 'not-run' });
  assert.match(r.next.do, /Not opened in a browser: A, B, C \(no installed Chrome, Chromium or Edge was found\)/);
  assert.equal(compare(out).match(/Not checked yet<\/strong>: page opens, no sideways scroll on a phone, strict quality gate/g).length, 3);
  assert.equal(readContext(out).selectedVariant, null);
});

test('the light check returns the source line of each direction that used a reference', async t => {
  const out = project(t), file = path.join(out, '.variant-context.json'), state = readContext(out);
  assert.equal((await without(() => checkVariants(out, 'light'))).references, undefined);
  state.variants.B.comparison.reference = { title: 'Linear Pricing', url: 'https://linear.app/pricing', borrow: 'sticky header', notBorrowed: 'dark background', source: { publisher: 'Linear', page: 'https://variantdesign.xyz/inspiration/linear-pricing', checkedAt: '2026-12-02' } };
  fs.writeFileSync(file, JSON.stringify(state));
  const r = await without(() => checkVariants(out, 'light'));
  assert.deepEqual(Object.keys(r.references), ['B']); assert.match(r.references.B, /\(Linear\).*checked on 2026-12-02/); assert.match(r.next.do, /`references` copied whole/);
  assert.match(compare(out), /class="reference"/);
});

test('light leaves the strict gate alone; full runs it for the named direction only', async t => {
  const out = project(t, { B: page('B', '<a onclick="go()">Open</a>', 'button{transition:all 1s}') });
  const light = await without(() => checkVariants(out, 'light'));
  assert.equal(light.passed, true);
  const full = await without(() => checkVariants(out, 'full', 'B'));
  assert.equal(full.passed, false); assert.ok(full.failed.some(f => f.startsWith('B strict-quality-gate: ') && f.includes('transition-all')), full.failed.join());
  assert.equal(full.checks.B['strict-quality-gate'], 'failed'); assert.equal(full.checks.A['strict-quality-gate'], 'not-run');
  assert.match(compare(out), /Failed<\/strong>: strict quality gate/);
  await assert.rejects(() => checkVariants(out, 'full'), /Name the picked direction/);
});

test('a result belongs to the files it saw: an edit makes it not run again', async t => {
  const out = project(t);
  await without(() => checkVariants(out, 'light'));
  recordCheck(out, 'B', 'keyboard', 'passed', 'Tab reached the filter; 2px outline');
  assert.equal(readChecks(out, readContext(out)).B.keyboard.status, 'passed');
  fs.appendFileSync(path.join(out, 'B.html'), '<!-- edit -->');
  const now = readChecks(out, readContext(out));
  assert.equal(now.B.keyboard.status, 'not-run'); assert.equal(now.B['brand-kept'].status, 'not-run'); assert.equal(now.A['brand-kept'].status, 'passed');
  for (const bad of [['B', 'strict-quality-gate', 'passed', 'x'], ['B', 'keyboard', 'passed', ' '], ['B', 'keyboard', 'fine', 'x']]) assert.throws(() => recordCheck(out, ...bad), /Usage: record/);
});

test('losing the brand fails the light check', async t => {
  const out = project(t, { C: page('C', '', 'h1{font-family:"Playfair Display"}') }), r = await without(() => checkVariants(out, 'light'));
  assert.equal(r.passed, false); assert.equal(r.checks.C['brand-kept'], 'failed'); assert.equal(r.checks.A['brand-kept'], 'passed');
  assert.match(r.next.run, /variant-check\.mjs light/);
});

test('the commands in next run as printed, from prepare to undo and pick', t => {
  const out = project(t), env = { ...process.env, VARIANT_BROWSER: 'none' };
  const sh = line => { const r = spawnSync('sh', ['-c', line], { encoding: 'utf8', env, cwd: os.tmpdir() }); assert.equal(r.status, 0, `${line}\n${r.stderr}${r.stdout}`); return JSON.parse(r.stdout); };
  const work = path.join(path.dirname(out), '.variant-work'); fs.mkdirSync(work);
  const prepared = JSON.parse(execFileSync(process.execPath, [path.join(here, 'variant-history.mjs'), 'prepare', out, 'B', path.join(work, 'candidate-B')], { encoding: 'utf8' }));
  assert.deepEqual(prepared.next.edit, [path.join(work, 'candidate-B', 'B.html')]);
  fs.writeFileSync(prepared.next.edit[0], page('B', '<p>Edited</p>'));
  fs.writeFileSync(prepared.next.write, JSON.stringify({ ...prepared.next.change, summary: 'Add a line' }));
  const applied = sh(prepared.next.run);
  assert.deepEqual([applied.version, applied.activeVariant, applied.selectedVariant], [2, 'B', null]); assert.match(applied.next.do, /same request id "B-v2"/);
  assert.equal(sh(applied.next.run).checks.B['brand-kept'], 'passed');
  const undone = sh(applied.next.undo);
  assert.equal(undone.version, 3); assert.doesNotMatch(fs.readFileSync(path.join(out, 'B.html'), 'utf8'), /Edited/);
  const picked = JSON.parse(execFileSync(process.execPath, [path.join(here, 'variant-history.mjs'), 'select', out, 'B'], { encoding: 'utf8' }));
  assert.equal(picked.selectedVariant, 'B');
  const full = sh(picked.next.run);
  assert.equal(full.depth, 'full'); assert.equal(full.next.record.length, 3);
  assert.equal(quote('a b'), "'a b'"); assert.equal(quote('/a/b-c.mjs'), '/a/b-c.mjs');
});

// CI has Chrome on its runner image; elsewhere the rendered half needs an installed browser.
test('a real browser catches a broken page and a sideways scroll', { skip: !findBrowser() && 'no installed browser' }, async t => {
  const out = project(t, { B: page('B', '<table class="wide"><tr><td>x</td></tr></table>', '.wide{width:700px}'), C: page('C', '<script>missing()</script><script src="gone.js"></script>') });
  const r = await checkVariants(out, 'light');
  assert.deepEqual([r.checks.A.opens, r.checks.A['phone-width'], r.checks.B['phone-width'], r.checks.C.opens], ['passed', 'passed', 'failed', 'failed'], [r.next.do, ...r.failed].join('\n'));
  assert.ok(r.failed.some(f => /^B phone-width: table\.wide ends at 700px/.test(f)), r.failed.join('\n'));
  assert.ok(r.failed.some(f => /C opens: script error: ReferenceError: missing/.test(f)) && r.failed.some(f => /C opens: missing file: .*gone\.js/.test(f)), r.failed.join('\n'));
  assert.ok(fs.statSync(r.sheet).size > 1000);
});

test('a browser that dies once gets a second start; one that keeps dying leaves the checks not run, with the reason', { skip: (process.platform === 'win32' || !findBrowser()) && 'needs a shell and an installed browser' }, async t => {
  const out = project(t), dir = path.dirname(out), real = findBrowser(), prior = process.env.VARIANT_BROWSER;
  t.after(() => { if (prior === undefined) delete process.env.VARIANT_BROWSER; else process.env.VARIANT_BROWSER = prior; });
  const script = (name, body) => { const file = path.join(dir, name); fs.writeFileSync(file, `#!/bin/sh\n${body}\n`, { mode: 0o755 }); process.env.VARIANT_BROWSER = file; };
  script('once', `if [ ! -e "$0.ran" ]; then touch "$0.ran"; exit 3; fi\nexec ${quote(real)} "$@"`);
  const once = await checkVariants(out, 'light');
  assert.equal(once.checks.A.opens, 'passed', once.next.do); assert.ok(fs.existsSync(path.join(dir, 'once.ran')));
  // A helper process that outlives the browser keeps writing to its profile, so the folder cannot be removed.
  script('lingering', `for arg; do case "$arg" in --user-data-dir=*) dir="\${arg#*=}";; esac; done
( i=0; while [ $i -lt 3000 ] && [ ! -e "$0.stop" ]; do i=$((i+1)); mkdir -p "$dir/late/$i"; done ) 3>&- 4>&- &
exec ${quote(real)} "$@"`);
  const temp = process.env.TMPDIR; process.env.TMPDIR = dir;
  const lingering = await checkVariants(out, 'light').finally(() => { if (temp === undefined) delete process.env.TMPDIR; else process.env.TMPDIR = temp; });
  fs.writeFileSync(path.join(dir, 'lingering.stop'), ''); await new Promise(r => setTimeout(r, 300));
  assert.equal(lingering.checks.A.opens, 'passed', lingering.next.do);
  script('never', 'exit 3');
  const never = await checkVariants(out, 'light');
  assert.equal(never.checks.A.opens, 'not-run'); assert.match(never.next.do, /Not opened in a browser: A, B, C \(browser (exited \(3\)|closed the connection)\)/);
});
