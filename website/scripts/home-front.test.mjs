import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { homeFront, leadWorks, picks, readIssue } from './home-front.mjs';
import { homeFirsts, homeOrder, homeWorks, libraryOptions, publicSplit, readLibrary } from './inspiration-split.mjs';
import { authorOf } from './library-rank.mjs';
import { importTs } from './ts-module.mjs';
const { sectionOf, pageOf } = await importTs(path.join(import.meta.dirname, '../src/inspiration-sections.ts'));
const none = { scores: {}, owner: new Set() };
const work = (id, addedAt, tag = 'Studio', more = {}) => ({ id, addedAt, tag, category: 'landing', kind: 'official-site', publisher: id, url: 'https://x.test', ...more });
const libOf = items => ({ items, media: {}, previews: Object.fromEntries(items.map(r => [r.id, { image: `/covers/${r.id}` }])) });
const week = (n, count, tag) => Array.from({ length: count }, (_, i) => work(`w${n}-${i}`, new Date(Date.UTC(2026, 9, 5 + 7 * (n - 1) + i % 5, 3)).toISOString(), tag ?? `Tag ${i}`));// 2026-10-05 is a Monday
const plain = { wordmarks: [], notes: {} }, front = (items, scores = none, issue = plain, l = 'en') => homeFront(items, libOf(items), sectionOf, l, scores, issue);
const scored = pairs => ({ scores: Object.fromEntries(pairs.map(([id, pct]) => [id, { pct }])), owner: new Set() });

test('picks come from the last three weeks, and the issue moves on when a new week brings one', () => {
  const old = [...week(1, 8), ...week(3, 8), ...week(4, 8)], now = front(old);
  assert.deepEqual([now.no, now.from, now.to], [4, '2026-10-12', '2026-10-30']); assert.ok(now.ids.every(id => !id.startsWith('w1-')));
  assert.deepEqual([front([...old, ...week(5, 1)]).no, front([...old, ...week(5, 1)]).from], [5, '2026-10-19']);
  // A new week whose only work is too weak to be picked leaves the issue as it was.
  const weak = front([...old, ...week(5, 1, 'Weak')], scored([['w5-0', 10]])); assert.equal(weak.no, 4); assert.deepEqual(weak.ids, now.ids);
});
test('a week starts on Monday in China', () => {
  const at = iso => front([...week(1, 13), work('b', iso, 'B')], scored([['b', 99]])).no;
  assert.equal(at('2026-10-11T15:59:00Z'), 1); assert.equal(at('2026-10-11T16:01:00Z'), 2);
});
test('picks are the strongest, one of each tag, never only a wordmark; a picture that fills the frame wins between equals', () => {
  const items = week(1, 14).map((r, i) => i < 7 ? { ...r, tag: 'Pricing' } : r), scores = scored(items.map((r, i) => [r.id, 95 - i])), tags = f => f.ids.map(id => items.find(r => r.id === id).tag);
  assert.equal(front(items, scores).ids[0], 'w1-0'); assert.equal(new Set(tags(front(items, scores))).size, picks);
  assert.equal(front(items, scores, { ...plain, wordmarks: ['w1-0'] }).ids[0], 'w1-1');
  const equal = week(1, 14); equal.slice(0, 8).forEach(r => { r.crop = 'whole'; });
  assert.ok(front(equal).ids.every(id => !equal.find(r => r.id === id).crop));
});
test('an issue has a note only when one is written, and every written note is in both languages', () => {
  const issue = { ...plain, notes: { 1: { zh: '一句话。', en: 'One line.' } } };
  assert.equal(front(week(1, 14), none, issue).note, 'One line.'); assert.equal(front(week(1, 14), none, issue, 'zh').note, '一句话。'); assert.equal('note' in front(week(1, 14)), false);
  const real = readIssue(), ids = new Set(readLibrary().items.map(r => r.id));
  for (const [no, note] of Object.entries(real.notes)) { assert.match(no, /^\d+$/); for (const l of ['zh', 'en']) assert.ok(note[l]?.trim(), `${no} ${l}`); }
  for (const id of real.wordmarks) assert.ok(ids.has(id), id);
});
test('the real home: picks and lead are listed works, never twice, and come first in its order', () => {
  const lib = readLibrary(), options = libraryOptions(pageOf, false), split = publicSplit(lib, sectionOf, options), { fronts, firsts } = homeFirsts(split, lib, sectionOf, options), record = new Map(lib.items.map(r => [r.id, r]));
  assert.equal(fronts.zh.no, fronts.en.no);
  for (const l of ['zh', 'en']) { const f = fronts[l], all = [...f.ids, ...f.lead];
    assert.equal(f.ids.length, picks); assert.equal(f.lead.length, leadWorks); assert.equal(new Set(all).size, homeWorks);
    assert.ok(all.every(id => !pageOf(record.get(id)) && options.listed[l](record.get(id)))); assert.deepEqual(firsts[l].items.map(r => r.id), all);
    assert.equal(new Set(f.lead.map(id => authorOf(record.get(id)) ?? id)).size, leadWorks, 'no maker twice in the lead');
    const rows = split.index.filter(r => options.onHome(r)); assert.equal(homeOrder(rows, f).length, rows.length); }
});
