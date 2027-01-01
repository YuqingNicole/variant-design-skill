import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { captureReferences, gradeLookup, lookups, savedReferences } from './reference-lookup.mjs';
import { gradeChain, loadFixture } from './grade.mjs';
import { citation, citationParts } from '../scripts/reference-library.mjs';

const page = 'https://variantdesign.xyz/zh/inspiration/linear-pricing';
const record = { title: 'Linear Pricing', url: 'https://linear.app/pricing', source: { publisher: 'Linear', page, checkedAt: '2026-12-02' } };
const reference = { ...record, borrow: '表头吸顶', notBorrowed: '深色背景' };
const context = (...refs) => ({ language: 'zh', variants: Object.fromEntries(['A', 'B', 'C'].map((id, i) => [id, { comparison: refs[i] ? { reference: refs[i] } : {} }])) });
const shown = citation(reference, 'zh');
const html = '<p>' + citationParts(reference, 'zh').map(p => typeof p === 'string' ? p : `<a href="${p.href}">${p.label}</a>`).join('') + '</p>';
const search = 'S=.claude/skills/variant-design; node "$S/scripts/reference-library.mjs" search "套餐对比" --limit 3';
const write = { name: 'Write', input: { file_path: '/p/variant-output/a.html' } }, bash = command => ({ name: 'Bash', input: { command } });
function transcript(t, tools, { text = shown, failed = false, output = '[]' } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vd-lookup-')), file = path.join(dir, 'run.jsonl');
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.writeFileSync(file, [...tools.flatMap((tool, i) => [
    { type: 'assistant', message: { content: [{ type: 'tool_use', id: `t${i}`, ...tool }] } },
    { type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: `t${i}`, content: [{ type: 'text', text: output }], is_error: failed }] } },
  ]), { type: 'result', result: text }].map(e => JSON.stringify(e)).join('\n'));
  return file;
}
const graded = (file, refs, extra = {}) => Object.fromEntries(gradeLookup({ id: 'generate', lookup: 'once', transcript: file }, { now: { context: context(...refs) }, compare: html, records: { [page]: { ...record, rationale: '通用建议' } }, saved: [{ ...reference, rationale: '三种套餐只差四行' }], ...extra }).map(c => [c.id.split(':')[1], c.pass]));

test('a lookup before the first page with a true citation passes', t => {
  assert.deepEqual(graded(transcript(t, [bash(search), write]), [reference]), { 'looked-up-first': true, 'looked-up-once': true, 'cites-source-and-date': true, 'brief-recorded': true, 'references-differ': true, 'citation-shown': true });
});

test('a late, failed, missing or repeated lookup fails', t => {
  assert.equal(graded(transcript(t, [write, bash(search)]), [reference])['looked-up-first'], false);
  assert.equal(graded(transcript(t, [bash("cat > variant-output/a.html <<'X'"), bash(search)]), [reference])['looked-up-first'], false);
  assert.equal(graded(transcript(t, [bash("cd variant-output && cat > a.html <<'X'"), bash(search)]), [reference])['looked-up-first'], false);
  assert.equal(graded(transcript(t, [bash(search)]), [reference])['looked-up-first'], false, 'an unseen first write is not a pass');
  assert.equal(graded(transcript(t, [bash(search), write], { failed: true }), [reference])['looked-up-first'], false);
  assert.equal(graded(transcript(t, [bash(`${search}; cat .missing`), write], { failed: true, output: `[{"page": "${page}"}]\ncat: .missing: No such file` }), [reference])['looked-up-first'], true, 'a later command in the chain failed, the search did not');
  assert.equal(graded(transcript(t, [bash('cat scripts/reference-library.mjs'), write]), [reference])['looked-up-first'], false);
  assert.equal(graded(transcript(t, [bash(search), bash(search), bash(search), write]), [reference])['looked-up-once'], false);
});

test('an invented, undated, unshown or shared citation fails', async t => {
  const file = transcript(t, [bash(search), write]), bad = patch => graded(file, [{ ...reference, ...patch }])['cites-source-and-date'];
  assert.equal(bad({ url: 'https://linear.app/' }), false);
  assert.equal(bad({ source: { ...record.source, checkedAt: '2027-01-01' } }), false);
  assert.equal(bad({ source: { publisher: 'Linear', page } }), false);
  assert.equal(bad({ notBorrowed: '' }), false);
  assert.equal(graded(file, [])['cites-source-and-date'], false);
  assert.equal(graded(file, [reference], { compare: '' })['citation-shown'], false);
  assert.equal(graded(transcript(t, [bash(search), write], { text: '完成' }), [reference])['citation-shown'], false);
  assert.equal(graded(file, [reference, reference, reference])['references-differ'], false);
  assert.equal(graded(file, [reference], { saved: [] })['brief-recorded'], false);
  assert.equal(graded(file, [reference], { saved: [{ ...reference, rationale: '通用建议' }] })['brief-recorded'], false);
  for (const part of [reference.url, page, '（Linear）', '2026-12-02', '借了', '没借']) {
    const rest = shown.replaceAll(part, '').replaceAll(part === '（Linear）' ? 'Linear' : '\0', '');
    assert.equal(graded(transcript(t, [bash(search), write], { text: rest }), [reference])['citation-shown'], false, `summary without ${part}`);
    assert.equal(graded(file, [reference], { compare: html.replaceAll(part, '') })['citation-shown'], false, `page without ${part}`);
  }
  for (const part of [reference.borrow, reference.notBorrowed, reference.title]) assert.equal(graded(file, [reference], { compare: html.replaceAll(part, '') })['citation-shown'], false);
  const records = await captureReferences(context(reference, reference), async id => { assert.equal(id, 'linear-pricing'); return { brief: { designReferences: [record] } }; });
  assert.deepEqual(records, { [page]: record });
  assert.match((await captureReferences(context({ source: { page: 'https://example.org/x' } })))['https://example.org/x'].error, /Variant Design/);
});

test('the small edit must not look anything up', t => {
  const edit = tools => gradeLookup({ id: 'edit', lookup: 'none', transcript: transcript(t, tools) }, { now: {} })[0];
  assert.equal(edit([bash('node x/variant-history.mjs apply')]).pass, true);
  assert.equal(edit([bash(search)]).pass, false);
  assert.equal(gradeLookup({ id: 'edit', lookup: 'none' }, { now: {} })[0].pass, false);
});

test('Codex events count too, and the fixture never mentions the library', t => {
  const file = transcript(t, []);
  fs.writeFileSync(file, [{ type: 'item.completed', item: { type: 'command_execution', command: search, aggregated_output: '[]', exit_code: 0 } }, { type: 'item.completed', item: { type: 'file_change', changes: [{ path: 'variant-output/a.html' }] } }, { type: 'item.completed', item: { type: 'agent_message', text: shown } }].map(e => JSON.stringify(e)).join('\n'));
  const run = lookups(file);
  assert.deepEqual([run.calls[0].op, run.calls[0].at, run.firstWrite, run.text], ['search', 0, 1, shown]);
  const fixture = loadFixture('reference-lookup');
  assert.deepEqual(fixture.turns.map(turn => turn.lookup), ['once', 'none']);
  for (const turn of fixture.turns) assert.doesNotMatch(turn.prompt, /参考|灵感|素材|library|reference/i);
});

test('reading or listing a page path is not a write; a write through a variable is', t => {
  const at = command => lookups(transcript(t, [bash(command), bash(search), write])).firstWrite;
  for (const command of ['test -f variant-output/A.html', 'cat variant-output/A.html 2>/dev/null', 'ls variant-output/*.html 2>&1 | head', 'mkdir -p variant-output/shared']) assert.equal(at(command), 2, command);
  for (const command of ['out=variant-output; mkdir -p "$out"; printf page > "$out/A.html"', 'cp draft.html variant-output/A.html', 'cd variant-output && cat > A.html <<E', "python3 - <<'E'\nopen('variant-output/A.html','w')\nE"]) assert.equal(at(command), 0, command);
});

test('a broken working file is skipped, and an edit may not touch the record of A or C', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vd-saved-')); t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.mkdirSync(path.join(dir, '.variant-work'));
  fs.writeFileSync(path.join(dir, '.variant-work/a.json'), '{"brief":{"designReferences":[null,{"url":"https://example.org/"}]}}');
  fs.writeFileSync(path.join(dir, '.variant-work/b.json'), '{');
  assert.deepEqual(savedReferences(dir), [{ url: 'https://example.org/' }]);
  execFileSync('git', ['init', '-q'], { cwd: dir });
  const snap = (version, hash, optimizes = 'a') => ({ files: { 'variant-output/b.html': hash }, quality: [], context: { variants: { A: { files: [], comparison: { optimizes } }, B: { files: ['b.html'], version }, C: { files: [] } } } });
  const only = (...now) => gradeChain(dir, { initial: snap(1, 'x'), turns: [{ id: 'edit', snapshot: snap(...now) }] }).checks.find(c => c.id === 'edit:edited-only-B').pass;
  assert.equal(only(2, 'y'), true); assert.equal(only(2, 'y', 'changed'), false); assert.equal(only(2, 'x'), false);
});
