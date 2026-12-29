import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { importTs } from './ts-module.mjs';

const { isOlder, hasUpdate, recordSeen, seenKey } = await importTs(new URL('../src/release-notice.ts', import.meta.url).pathname);
const { parseChangelog } = await importTs(new URL('../src/changelog.ts', import.meta.url).pathname);
const read = file => fs.readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8');
const store = seen => { const kept = new Map(seen ? [[seenKey, seen]] : []); return { kept, getItem: k => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, v) }; };

test('versions compare by number, and only an older one is an update', () => {
  for (const [a, b] of [['1.2.0', '1.3.0'], ['1.9.0', '1.10.0'], ['1.3.0', '1.3.1'], ['1.9.9', '2.0.0'], ['0', '1.3.0']]) { assert.equal(isOlder(a, b), true, `${a} < ${b}`); assert.equal(isOlder(b, a), false, `${b} > ${a}`); }
  assert.equal(isOlder('1.3.0', '1.3.0'), false);
});

test('a first visit records the version and stays quiet; an older one, or a visit from before the pill, is an update', () => {
  const first = store();
  assert.equal(hasUpdate(() => first, '1.3.0', false), false);
  assert.equal(first.kept.get(seenKey), '1.3.0');
  assert.equal(hasUpdate(() => first, '1.3.0', true), false, 'the second visit is quiet too');
  assert.equal(hasUpdate(() => first, '1.4.0', true), true, 'the next release is not');
  const before = store();
  assert.equal(hasUpdate(() => before, '1.3.0', true), true);
  assert.equal(hasUpdate(() => before, '1.3.0', false), true, 'it waits until it is answered');
});

test('blocked storage means no pill, since a dismissal could not be kept', () => {
  assert.equal(hasUpdate(() => { throw new Error('blocked'); }, '1.3.0', true), false);
  for (const seen of [null, '1.2.0']) assert.equal(hasUpdate(() => ({ getItem: () => seen, setItem: () => { throw new Error('full'); } }), '1.3.0', true), false, `stored: ${seen}`);
});

test('an answer is recorded, but never over a newer version another tab recorded', () => {
  for (const [before, after] of [[undefined, '1.3.0'], ['0', '1.3.0'], ['1.2.0', '1.3.0'], ['1.4.0', '1.4.0']]) { const s = store(before); recordSeen(() => s, '1.3.0'); assert.equal(s.kept.get(seenKey), after); }
  assert.doesNotThrow(() => recordSeen(() => { throw new Error('blocked'); }, '1.3.0'));
});

test('VERSION names the newest dated release in CHANGELOG.md, and that release has notes', () => {
  const version = read('VERSION').trim(), newest = parseChangelog(read('CHANGELOG.md')).find(r => r.date);
  assert.equal(newest.version, version);
  assert.match(read(`docs/releases/v${version}.md`), new RegExp(`^# variant-design v${version.replaceAll('.', '\\.')}\n`));
});
