import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { importTs } from './ts-module.mjs';
import { authorOf, freshBoost, freshDays, galleryOf, rankLibrary, readScores, scoreRecords } from './library-rank.mjs';
import { rubricFor } from './screening-rubric.mjs';
import { readLibrary } from './inspiration-split.mjs';

const src = new URL('../src/', import.meta.url).pathname;
const { sectionOf, pageOf } = await importTs(src + 'inspiration-sections.ts');
const { curatedOrder, byRank, diversify, runLimits } = await importTs(src + 'curated-order.ts');
const day = 864e5, t0 = Date.parse('2026-12-01T00:00:00Z');
const site = (id, extra = {}) => ({ id, name: id, category: 'landing', tag: 'SaaS', kind: 'official-site', publisher: id, addedAt: new Date(t0 - 60 * day).toISOString(), ...extra });
const post = (id, extra = {}) => ({ ...site(id), category: 'practice', tag: 'Motion', kind: 'social-post', publisher: `${id} (@${id})`, ...extra });
const pct = n => ({ pct: n });

test('the rank is the score\'s percentile in its section, so sections compete on equal terms', () => {
  const items = [site('w1'), site('w2'), site('w3'), post('m1'), post('m2'), post('m3'), site('fresh', { addedAt: new Date(t0).toISOString() })];
  const scores = { w1: pct(90), w2: pct(80), w3: pct(70), m1: pct(60), m2: pct(50), m3: pct(40) };
  const r = rankLibrary(items, sectionOf, { scores });
  assert.equal(r.w1.rank, r.m1.rank, 'the best website and the best motion piece rank alike');
  assert.ok(r.w1.rank > r.w2.rank && r.w2.rank > r.w3.rank);
  assert.equal(r.w2.rank, r.m2.rank);
});

test('unscored takes the section median, a veto the bottom unless it is a capture fault, the owner never below the median', () => {
  const items = ['a', 'b', 'c', 'd', 'e'].map(id => site(id)).concat([site('new'), site('broken'), site('promo'), site('mine'), site('mineVeto')]);
  const scores = { a: pct(90), b: pct(80), c: pct(70), d: pct(60), e: pct(50), broken: { veto: ['broken'] }, promo: { veto: ['promo'] }, mine: pct(40), mineVeto: { veto: ['not-original'] } };
  const r = rankLibrary(items, sectionOf, { scores, owner: new Set(['mine', 'mineVeto']) }), c = r.c.rank;
  assert.equal(r.new.rank, 10 * (50 + freshBoost), 'unscored sits in the middle of the scored list (all are equally fresh here)');
  assert.equal(r.broken.rank, r.new.rank, 'a broken capture is treated as unscored');
  assert.ok(r.promo.rank < r.e.rank, 'any other veto sinks');
  assert.ok(r.mine.rank >= r.new.rank && r.mineVeto.rank >= r.new.rank && r.mine.rank < c, 'owner-added entries do not sink below the median');
});

test('freshness adds up to the boost and fades out over the window, from the newest reference', () => {
  const at = d => new Date(t0 - d * day).toISOString();
  const items = [site('now', { addedAt: at(0) }), site('half', { addedAt: at(freshDays / 2) }), site('old', { addedAt: at(freshDays + 5) })];
  const r = rankLibrary(items, sectionOf, {});
  assert.equal(r.now.rank - r.old.rank, freshBoost * 10);
  assert.equal(r.half.rank - r.old.rank, freshBoost * 5);
  assert.deepEqual(rankLibrary(items, sectionOf, {}), r, 'the same library always ranks the same');
});

test('authors and galleries ship as small shared numbers, only where two references share one', () => {
  assert.equal(authorOf({ publisher: 'Emil Kowalski (@emilkowalski)' }), 'emilkowalski');
  assert.equal(authorOf({ publisher: 'Linear' }), 'linear');
  assert.equal(galleryOf({ via: 'https://www.minimal.gallery/x/' }), 'minimal.gallery');
  assert.equal(galleryOf({}), undefined);
  const items = [post('a1', { publisher: 'A (@a)' }), post('a2', { publisher: 'A (@a)' }), post('b'), site('g1', { via: 'https://onepagelove.com/1' }), site('g2', { via: 'https://onepagelove.com/2' })];
  const r = rankLibrary(items, sectionOf, {});
  assert.equal(r.a1.by, r.a2.by); assert.equal(typeof r.a1.by, 'number'); assert.equal(r.b.by, undefined);
  assert.equal(r.g1.gallery, r.g2.gallery); assert.equal(r.a1.gallery, undefined);
});

test('reads scores in order: inbox libraryScore, library-scores.json, inbox screening; owner rows from the inbox count', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rank-'));
  const s = (total, max = 45) => ({ total, max, vetoes: [] });
  fs.writeFileSync(path.join(dir, 'library-scores.json'), JSON.stringify({ entries: { a: s(10), b: s(20), c: { total: null, max: 45, vetoes: ['promo'] } } }));
  fs.writeFileSync(path.join(dir, 'owner-picks.json'), JSON.stringify({ ids: ['listed'] }));
  fs.writeFileSync(path.join(dir, 'x-post-inbox.json'), JSON.stringify({ candidates: [{ entry: 'a', libraryScore: s(36), screening: s(1) }, { entry: 'd', screening: s(30, 40), query: 'maintainer link' }, { entry: 'e', decidedBy: 'owner' }, { entry: 'b', screening: s(1) }] }));
  const { scores, owner } = readScores(dir);
  assert.deepEqual(scores, { a: { pct: 80 }, b: { pct: 100 * 20 / 45 }, c: { veto: ['promo'] }, d: { pct: 75 } });
  assert.deepEqual([...owner].sort(), ['d', 'e', 'listed']);
});

const row = (id, section, extra = {}) => ({ id, tag: id, category: section === 'web' ? 'landing' : section === 'interface' ? 'product' : 'practice', kind: section === 'web' || section === 'interface' ? 'official-site' : 'social-post', addedAt: '2026-11-01', ...extra });
const longestRun = (list, key) => { let best = 0, n = 0; list.forEach((r, i) => { n = i && key(r) !== undefined && key(r) === key(list[i - 1]) ? n + 1 : 1; best = Math.max(best, n); }); return best; };

test('the order is by rank, newest then id on a tie, and a missing rank counts as the median', () => {
  const rows = [row('b', 'web', { rank: 5 }), row('a', 'web', { rank: 5 }), row('c', 'web', { rank: 9 }), row('n', 'web', { rank: 5, addedAt: '2026-11-30' }), row('x', 'web')];
  assert.deepEqual(byRank(rows).map(r => r.id), ['c', 'n', 'a', 'b', 'x']);
  assert.deepEqual(byRank([...rows].reverse()).map(r => r.id), byRank(rows).map(r => r.id), 'input order does not matter');
});

test('a batch never runs longer than the limits: section, tag, author and gallery', () => {
  // A 15-site batch from one gallery, all ranked above everything else: the case that filled page 1 with websites.
  const batch = Array.from({ length: 15 }, (_, i) => row(`site${i}`, 'web', { rank: 1000 - i, tag: 'Creative', gallery: 0 }));
  const rest = Array.from({ length: 15 }, (_, i) => row(`m${i}`, i % 5 ? 'design-motion' : 'interface', { rank: 500 - i, tag: ['Motion', 'Branding', 'Interaction'][i % 3], by: i % 2 }));
  const out = curatedOrder([...batch, ...rest], sectionOf);
  assert.equal(out.length, 30);
  assert.equal(new Set(out.map(r => r.id)).size, 30, 'nothing lost or repeated');
  assert.ok(longestRun(out.slice(0, 20), sectionOf) <= runLimits.section);
  assert.ok(longestRun(out.slice(0, 20), r => r.tag) <= runLimits.tag);
  assert.ok(longestRun(out.slice(0, 20), r => r.gallery) <= runLimits.gallery);
  assert.ok(longestRun(out.slice(0, 20), r => r.by) <= runLimits.by);
  assert.equal(out[0].id, 'site0', 'the best still leads');
  assert.ok(new Set(out.slice(0, 6).map(sectionOf)).size >= 2);
});

test('when nothing else is left, the remaining rows still come, best first', () => {
  const rows = Array.from({ length: 5 }, (_, i) => row(`w${i}`, 'web', { rank: 10 - i, tag: 'SaaS' }));
  assert.deepEqual(diversify(rows, sectionOf).map(r => r.id), ['w0', 'w1', 'w2', 'w3', 'w4']);
});

test('the real library: the home\'s first page mixes sections and has no long runs', () => {
  const lib = readLibrary(), ranks = rankLibrary(lib.items, sectionOf, readScores());
  const home = curatedOrder(lib.items.filter(r => !pageOf(r)).map(r => ({ ...r, ...ranks[r.id] })), sectionOf).slice(0, 30);
  const sections = new Set(home.map(sectionOf));
  for (const s of ['web', 'design-motion', 'interface']) assert.ok(sections.has(s), `page 1 has ${s}`);
  for (const s of sections) assert.ok(home.filter(r => sectionOf(r) === s).length <= 20, `${s} does not fill page 1`);
  assert.ok(longestRun(home, sectionOf) <= runLimits.section);
  assert.ok(longestRun(home, r => r.by) <= runLimits.by);
  assert.ok(longestRun(home, r => r.gallery) <= runLimits.gallery);
  const videos = curatedOrder(lib.items.filter(r => pageOf(r) === 'videos').map(r => ({ ...r, ...ranks[r.id] })), sectionOf);
  assert.ok(longestRun(videos.slice(0, 30), r => r.by) <= runLimits.by, 'the Videos page spreads its authors too');
});

// Product UI (owner, 2026-12-04): pricing pages, the interface section and UI details are ranked on their product-rubric score, not
// the design score that put owner-kept pages in the reject band. Percentile within the section is unchanged.
test('the real library: product-UI entries rank on a product-rubric score', () => {
  const lib = readLibrary(), facets = JSON.parse(fs.readFileSync(src + 'reference-facets.json', 'utf8')), records = scoreRecords();
  const product = lib.items.filter(r => sectionOf(r) !== 'videos' && rubricFor(r, facets[r.id]) === 'product');
  assert.ok(product.length >= 50, `${product.length} product-UI entries`);
  for (const r of product) assert.equal(records[r.id]?.rubric, 'product', `${r.id} is scored on the product rubric`);
  // The six pricing pages sat at 26–32 on the design rubric, four of them in the reject band; on the product rubric none is.
  const pricing = product.filter(r => r.tag === 'Pricing' && r.checkedAt < '2026-12-30');
  assert.equal(pricing.length, 6);
  for (const r of pricing) assert.ok(records[r.id].total >= 27 && records[r.id].previous?.rubric === 'design', r.id);
});
