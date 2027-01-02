import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { homeFront, isX, keptBack, leadWorks, picks, readIssue, run, tierOf } from './home-front.mjs';
import { homeFirsts, homeOrder, homeWorks, libraryOptions, publicSplit, readLibrary } from './inspiration-split.mjs';
import { authorOf, readScores } from './library-rank.mjs';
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
test('picks are the strongest of one tier, one of each tag; the lead opens with pictures that fill the frame', () => {
  const items = week(1, 14).map((r, i) => i < 7 ? { ...r, tag: 'Studio' } : r), scores = scored(items.map((r, i) => [r.id, 95 - i])), tags = f => f.ids.map(id => items.find(r => r.id === id).tag);
  assert.equal(front(items, scores).ids[0], 'w1-0'); assert.equal(new Set(tags(front(items, scores))).size, picks);
  const equal = week(1, 30); equal.slice(0, 18).forEach(r => { r.crop = 'whole'; }); assert.ok(front(equal).lead.slice(0, 6).every(id => !equal.find(r => r.id === id).crop));
});
const post = (id, addedAt, tag, more = {}) => work(id, addedAt, tag, { category: 'practice', kind: 'social-post', url: `https://x.com/${id}/status/1`, ...more });
const at = '2026-10-06T03:00:00Z', all = f => [...f.ids, ...f.lead];
test('what is kept back is never a pick or in the lead, however strong and even when the owner picked it', () => {
  const back = { profile: work('person', at, 'Creative'), 'product-page': work('sales', at, 'AI'), wordmark: post('logo', at, 'Branding'), official: work('app', at, 'Editor', { category: 'product', official: true }),
    video: post('film', at, 'VFX'), veto: work('broken', at, 'Studio') }, priced = work('plans', at, 'Pricing'), items = [...week(1, 40), ...Object.values(back), priced];
  const issue = { ...plain, profiles: ['person'], productPages: ['sales'], wordmarks: ['logo'] }, ids = [...Object.values(back), priced].map(r => r.id);
  const ranks = { scores: { ...scored(ids.map(id => [id, 99])).scores, broken: { veto: ['broken'] } }, owner: new Set(ids) };
  for (const [why, r] of Object.entries(back)) assert.equal(keptBack(r, sectionOf, ranks, issue), why); assert.equal(keptBack(priced, sectionOf, ranks, issue), 'product-page');
  const f = front(items, ranks, issue); assert.equal(all(f).length, picks + leadWorks); assert.ok(ids.every(id => !all(f).includes(id)));
});
test('a product site added after the lists were last checked waits, a studio or an owner pick does not', () => {
  const issue = { ...plain, judged: '2026-10-05' }, why = (r, ranks = none) => keptBack(r, sectionOf, ranks, issue);
  assert.equal(why(work('new', at, 'SaaS')), 'not-judged'); assert.equal(why(work('old', '2026-10-05T03:00:00Z', 'SaaS')), undefined); assert.equal(why(work('studio', at, 'Studio')), undefined);
  assert.equal(why(work('new', at, 'SaaS'), { scores: {}, owner: new Set(['new']) }), undefined);
});
test('the owner comes first, then X, then sites; the score orders only inside a tier', () => {
  const items = [...week(1, 20), post('weak-x', at, 'Motion'), post('strong-x', at, 'Poster'), work('owned', at, 'Creative')], ranks = { scores: scored([['owned', 60], ['weak-x', 70], ['strong-x', 90], ['w1-0', 99]]).scores, owner: new Set(['owned']) };
  assert.deepEqual(front(items, ranks).ids.slice(0, 4), ['owned', 'strong-x', 'weak-x', 'w1-0']);
  const equal = front([work('site', at, 'Studio'), post('x', at, 'Motion'), ...week(1, 20)], scored([['site', 85], ['x', 85]])).ids; assert.deepEqual(equal.slice(0, 2), ['x', 'site']);
  assert.equal(isX(post('a', at, 'Motion')), true); assert.equal(isX(post('a', at, 'Motion', { url: 'https://www.threads.com/@a/post/1' })), false); assert.equal(isX(work('a', at, 'Studio', { url: 'https://x.com/' })), false);
});
test('at least three picks come from X when enough qualify, and the owner still opens the issue', () => {
  const own = week(1, 8), xs = ['Motion', 'Poster', 'Print'].map((tag, i) => post(`x${i}`, at, tag)), ranks = { scores: {}, owner: new Set(own.map(r => r.id)) };
  const ids = front([...own, ...xs], ranks).ids; assert.deepEqual(ids.map(id => id[0]), ['w', 'w', 'w', 'x', 'x', 'x']);
  assert.equal(front([...own, xs[0], { ...xs[1], tag: 'Motion' }], ranks).ids.filter(id => id[0] === 'x').length, 1, 'one tag only once, so only one qualifies');
  // The owner's strongest works carry the very tags of the X posts: they give way to weaker ones, or no X post would fit.
  const tags = ['Motion', 'Poster', 'Print', 'Studio', 'Creative', 'Commerce'], six = tags.map((tag, i) => work(`o${i}`, at, tag)), rank = { scores: scored(six.map((r, i) => [r.id, 95 - i])).scores, owner: new Set(six.map(r => r.id)) };
  const mix = front([...six, ...xs, ...week(1, 8)], rank).ids; assert.equal(mix.filter(id => id[0] === 'x').length, 3); assert.deepEqual(mix.slice(0, 3), ['o3', 'o4', 'o5']);
  // Taking the strongest X post first would leave room for only two: all three that fit together are found.
  const by = (id, publisher, tag) => post(id, at, tag, { publisher }), four = [by('x1', 'A', 'Motion'), by('x2', 'A', 'Poster'), by('x3', 'B', 'Motion'), by('x4', 'C', 'Print')];
  const found = front([...own, ...four], { ...ranks, scores: scored([['x1', 99], ['x2', 98], ['x3', 97], ['x4', 96]]).scores }).ids; assert.deepEqual(found.filter(id => id[0] === 'x'), ['x2', 'x3', 'x4']);
});
test('a long run of one section lets one work of a lower tier in, no more', () => {
  const xs = Array.from({ length: 40 }, (_, i) => post(`x${i}`, at, `Tag ${i}`)), lead = front([...xs, ...week(1, 20)]).lead;
  assert.equal(lead.filter(id => id[0] === 'w').length, Math.floor(leadWorks / (run + 1)));
});
test('an issue has a note only when one is written, and every written note is in both languages', () => {
  const issue = { ...plain, notes: { 1: { zh: '一句话。', en: 'One line.' } } };
  assert.equal(front(week(1, 14), none, issue).note, 'One line.'); assert.equal(front(week(1, 14), none, issue, 'zh').note, '一句话。'); assert.equal('note' in front(week(1, 14)), false);
  const real = readIssue(), ids = new Set(readLibrary().items.map(r => r.id));
  for (const [no, note] of Object.entries(real.notes)) { assert.match(no, /^\d+$/); for (const l of ['zh', 'en']) assert.ok(note[l]?.trim(), `${no} ${l}`); }
  for (const list of ['wordmarks', 'profiles', 'productPages']) { assert.equal(new Set(real[list]).size, real[list].length, list); for (const id of real[list]) assert.ok(ids.has(id), id); }
  assert.match(real.judged, /^\d{4}-\d\d-\d\d$/);
});
test('the real home: picks and lead are listed works, never twice, and come first in its order', () => {
  const lib = readLibrary(), options = libraryOptions(pageOf, false), split = publicSplit(lib, sectionOf, options), { fronts, firsts } = homeFirsts(split, lib, sectionOf, options), record = new Map(lib.items.map(r => [r.id, r])), ranks = readScores(), issue = readIssue();
  assert.equal(fronts.zh.no, fronts.en.no);
  for (const l of ['zh', 'en']) { const f = fronts[l], all = [...f.ids, ...f.lead];
    assert.equal(f.ids.length, picks); assert.equal(f.lead.length, leadWorks); assert.equal(new Set(all).size, homeWorks);
    assert.ok(all.every(id => !pageOf(record.get(id)) && options.listed[l](record.get(id)))); assert.deepEqual(firsts[l].items.map(r => r.id), all);
    assert.deepEqual(all.filter(id => keptBack(record.get(id), sectionOf, ranks, issue)), []); assert.equal(tierOf(record.get(f.ids[0]), ranks.owner), 1);
    assert.equal(new Set(f.lead.map(id => authorOf(record.get(id)) ?? id)).size, leadWorks, 'no maker twice in the lead');
    const rows = split.index.filter(r => options.onHome(r)); assert.equal(homeOrder(rows, f).length, rows.length); }
});
