import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { importTs } from './ts-module.mjs';
import { readLibrary, searchIndex } from './inspiration-split.mjs';

const src = new URL('../src/', import.meta.url).pathname;
const g = await importTs(src + 'global-search.ts');
const { sectionOf } = await importTs(src + 'inspiration-sections.ts');
const { guides } = await importTs(src + 'guides-content.ts');
const { docsArticles } = await importTs(src + 'docs-articles.ts');
const library = readLibrary(), docs = await searchIndex(library.items, sectionOf), guideDocs = [...guides, ...docsArticles].map(g.guideDoc);
const ids = (hits) => hits.map(h => h.item.id ?? h.item.href);

test('a query splits at spaces, punctuation and every switch between Chinese and Latin text', () => {
  assert.deepEqual(g.words('  Dark SaaS，深色saas 首页/Pricing '), ['dark', 'saas', '深色', '首页', 'pricing']);
  assert.deepEqual(g.words('Café  café'), ['cafe'], 'accents and case fold, repeats drop');
  assert.deepEqual(g.words(' ，。 '), []);
});

test('Chinese matches by substring, and a longer Chinese word by most of its character pairs', () => {
  assert.equal(g.wordMatch('定价页设计', '定价'), 1.2);
  assert.equal(g.wordMatch('深色的网站设计', '深色网站'), 0.5, 'three of its pairs: 深色 and 网站 are there');
  assert.equal(g.wordMatch('浅色网页', '深色网站'), 0);
  assert.equal(g.wordMatch('linear pricing', 'pri'), 1.2);
  assert.equal(g.wordMatch('spring', 'pri'), 1);
});

const doc = (id, extra) => ({ id, n: id, s: 'web', t: 'SaaS', ...extra });
const fixture = [
  doc('Acme Pricing', { p: 'Acme', pl: 'acme.com', fc: [['定价页', 'Pricing page'], ['深色', 'Dark']], d: { zh: '三列价格表', en: 'Three price columns' } }),
  doc('Night Shift', { t: 'Motion', s: 'design-motion', by: ['Mia Chen', '@miachen'], pl: 'X Twitter', x: 'A dark toggle that morphs', d: { zh: '深色开关的变形动效', en: 'A dark toggle morphing' } }),
  doc('Pricing', { dr: ['en'], d: { zh: '草稿', en: 'Draft' } }),
  doc('Kite', { d: { zh: '风筝', en: 'A kite' }, pl: 'xkcd.com' }),
];
test('every word must match; the name counts most, then maker and tag, then platform and facets, then notes', () => {
  assert.deepEqual(ids(g.searchReferences(fixture, 'pricing')), ['Pricing', 'Acme Pricing'], 'an exact name first');
  assert.deepEqual(ids(g.searchReferences(fixture, 'dark')), ['Acme Pricing', 'Night Shift'], 'a facet outranks a note');
  assert.deepEqual(ids(g.searchReferences(fixture, '深色 动效')), ['Night Shift']);
  assert.deepEqual(ids(g.searchReferences(fixture, '@miachen')), ['Night Shift']);
  assert.deepEqual(ids(g.searchReferences(fixture, 'twitter')), ['Night Shift'], 'the source platform');
  assert.deepEqual(ids(g.searchReferences(fixture, '定价 深色')), ['Acme Pricing'], 'Chinese facet labels on an English page too');
  assert.deepEqual(ids(g.searchReferences(fixture, 'dark nothing-here')), []);
  assert.deepEqual(ids(g.searchReferences(fixture, '')), []);
});
test('one Latin letter only matches the start of a name, tag or maker; drafts stay out where drafts are hidden', () => {
  assert.deepEqual(ids(g.searchReferences(fixture, 'k')), ['Kite'], 'not xkcd.com, not "dark"');
  assert.deepEqual(ids(g.searchReferences(fixture, 'pricing', { locale: 'en', drafts: false })), ['Acme Pricing']);
  assert.deepEqual(ids(g.searchReferences(fixture, 'pricing', { locale: 'zh', drafts: false })), ['Pricing', 'Acme Pricing']);
});

test('groups follow their best result, keep their full count, and show at most the limit', () => {
  const groups = g.groupHits(g.searchReferences(fixture, 'dark'), d => d.s, 1);
  assert.deepEqual(groups.map(x => [x.id, x.total, x.hits.length]), [['web', 1, 1], ['design-motion', 1, 1]]);
  const all = g.groupHits(g.searchReferences([...fixture, doc('Dark Two', { s: 'web' })], 'dark'), d => d.s, 1);
  assert.deepEqual(all.map(x => [x.id, x.total, x.hits.length]), [['web', 2, 1], ['design-motion', 1, 1]]);
});

test('excerpts centre on the first match and marks split the text around each word', () => {
  const text = 'a'.repeat(100) + ' 深色开关 ' + 'b'.repeat(100);
  const e = g.excerpt(text, '深色', 40);
  assert.ok(e.startsWith('…') && e.endsWith('…') && e.includes('深色'), e);
  assert.equal(g.excerpt('short', 'none'), 'short');
  assert.deepEqual(g.marks('Dark mode, DARK…', 'dark'), ['', 'Dark', ' mode, ', 'DARK', '…']);
  assert.deepEqual(g.marks('深色的网站', '网站'), ['深色的', '网站']);
});

test('every reference has one search record with its name, section and platform; facets only when reviewed', () => {
  assert.equal(docs.length, library.items.length);
  assert.equal(new Set(docs.map(d => d.id)).size, docs.length);
  const facets = JSON.parse(fs.readFileSync(src + 'reference-facets.json', 'utf8'));
  for (const [i, d] of docs.entries()) {
    const r = library.items[i];
    assert.equal(d.id, r.id); assert.equal(d.n, r.name); assert.equal(d.s, sectionOf(r)); assert.ok(d.pl, `${r.id} has a platform`);
    if (r.post) assert.equal(d.pl, 'X Twitter');
    if (facets[r.id]?.status !== 'reviewed') assert.equal(d.fc, undefined, `${r.id} unreviewed facets stay out`);
  }
});

test('the real library and guides answer in both languages', () => {
  const first = (q) => ids(g.searchReferences(docs, q))[0];
  assert.equal(first('Linear'), 'linear');
  const post = library.items.find(r => r.post?.handle);
  assert.ok(ids(g.searchReferences(docs, '@' + post.post.handle)).includes(post.id), 'a post by its handle');
  const tagged = library.items.find(r => /[一-鿿]{2}/.test(r.application?.zh ?? ''));
  const phrase = tagged.application.zh.match(/[一-鿿]{2,4}/)[0];
  assert.ok(ids(g.searchReferences(docs, phrase)).includes(tagged.id), `notes in Chinese: ${phrase}`);
  const undo = '/guides/undo-ai-design-changes';
  assert.ok(ids(g.searchGuides(guideDocs, '撤回')).includes(undo));
  assert.ok(ids(g.searchGuides(guideDocs, 'undo snapshot')).includes(undo));
  // Words inside a table or a note are found too.
  for (const [q, slug] of [['Scorecard', 'compare-design-directions'], ['暂存区', 'git-or-snapshot-undo']]) assert.ok(ids(g.searchGuides(guideDocs, q)).some(x => x.includes(slug)), q);
  assert.ok(guideDocs.every(d => /^\/(guides|docs)\/[a-z0-9-]+$/.test(d.href)));
});

// The index loads only when the search dialog opens, but it is fetched whole; keep a record small as the library grows.
test('the search index stays under 700 bytes gzipped per reference', () => {
  const bytes = zlib.gzipSync(JSON.stringify(docs)).length;
  assert.ok(bytes / docs.length < 700, `${Math.round(bytes / docs.length)} bytes per reference`);
});
