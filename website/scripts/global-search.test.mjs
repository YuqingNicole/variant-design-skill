import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { importTs } from './ts-module.mjs';
import { publicItems, publicSplit, readLibrary, searchFiles, searchIndex } from './inspiration-split.mjs';

const src = new URL('../src/', import.meta.url).pathname;
const g = await importTs(src + 'global-search.ts');
const { sectionOf, pageOf } = await importTs(src + 'inspiration-sections.ts');
const { guides } = await importTs(src + 'guides-content.ts');
const { docsArticles } = await importTs(src + 'docs-articles.ts');
const library = readLibrary(), index = Object.fromEntries(await Promise.all(['zh', 'en'].map(async l => [l, { docs: await searchIndex(library.items, sectionOf, l), guides: [...guides, ...docsArticles].map(x => g.guideDoc(x, l)) }]))), docs = index.zh.docs, cjk = /[㐀-鿿]/;
const files = await searchFiles(publicSplit(library, sectionOf), { facets: library.facets, showDrafts: true, sectionOf, pageOf }), later = (all, l) => [...all].filter(([name]) => name.startsWith(`${l}/search/`) && !name.endsWith('/names.json')).map(([, text]) => text);
const read = (all, l) => { const part = name => JSON.parse(all.get(`${l}/search/${name}.json`)), names = g.readNames(part('names')); return { names, full: g.addNotes(names, Object.fromEntries([...new Set(names.docs.map(d => d.s))].map(s => [s, part(`notes-${s}`)])), part('articles')) }; };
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
  doc('Acme Pricing', { p: 'Acme', pl: 'acme.com', fc: [['定价页', 'Pricing page'], ['深色', 'Dark']], d: 'Three price columns 三列价格表' }),
  doc('Night Shift', { t: 'Motion', s: 'design-motion', by: ['Mia Chen', '@miachen'], pl: 'X Twitter', x: 'A dark toggle that morphs', d: 'A dark toggle morphing 深色开关的变形动效' }),
  doc('Pricing', { d: 'Plain' }),
  doc('Kite', { d: 'A kite', pl: 'xkcd.com' }),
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
test('one Latin letter only matches the start of a name, tag or maker', () => {
  assert.deepEqual(ids(g.searchReferences(fixture, 'k')), ['Kite'], 'not xkcd.com, not "dark"');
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
    assert.equal(d.id, r.id); assert.equal(d.n, r.titleZh ?? r.name); assert.equal(d.o, r.titleZh && r.titleZh !== r.name ? r.name : undefined); assert.equal(d.s, sectionOf(r)); assert.ok(d.pl, `${r.id} has a platform`);
    if (r.post) assert.equal(d.pl, 'X Twitter');
    if (facets[r.id]?.status !== 'reviewed') assert.equal(d.fc, undefined, `${r.id} unreviewed facets stay out`);
  }
});

test('a Chinese page finds a work by its Chinese title and by its stored name; an English one keeps the stored name', () => {
  const r = library.items.find(r => r.titleZh && r.titleZh !== r.name && !r.titleZh.includes(r.name));
  for (const name of [r.titleZh, r.name]) assert.ok(ids(g.searchReferences(index.zh.docs, name)).includes(r.id), name);
  assert.equal(index.en.docs.find(d => d.id === r.id).n, r.name); assert.equal(index.en.docs.find(d => d.id === r.id).o, undefined);
});

test('the real library and guides answer in each language', () => {
  for (const l of ['zh', 'en']) assert.equal(ids(g.searchReferences(index[l].docs, 'Linear'))[0], 'linear');
  const post = library.items.find(r => r.post?.handle);
  assert.ok(ids(g.searchReferences(docs, '@' + post.post.handle)).includes(post.id), 'a post by its handle');
  const tagged = library.items.find(r => /[一-鿿]{2}/.test(r.application?.zh ?? ''));
  const phrase = tagged.application.zh.match(/[一-鿿]{2,4}/)[0];
  assert.ok(ids(g.searchReferences(docs, phrase)).includes(tagged.id), `notes in Chinese: ${phrase}`);
  const undo = '/guides/undo-ai-design-changes';
  assert.ok(ids(g.searchGuides(index.zh.guides, '撤回')).includes(undo));
  assert.ok(ids(g.searchGuides(index.en.guides, 'undo snapshot')).includes(undo));
  // Words inside a table or a note are found too.
  for (const [l, q, slug] of [['en', 'Scorecard', 'compare-design-directions'], ['zh', '暂存区', 'git-or-snapshot-undo']]) assert.ok(ids(g.searchGuides(index[l].guides, q)).some(x => x.includes(slug)), q);
  assert.ok(index.zh.guides.every(d => /^\/(guides|docs)\/[a-z0-9-]+$/.test(d.href)));
});

// Audit item M3 (2026-12-30): the index comes as files per language, the names first. The names must stay small, because the first results wait for
// them; the line allows for a library that grows by a row per reference, and was 35.8 KB on the day.
const kb = value => zlib.gzipSync(value).length / 1024;
test('the names of the search index stay small in each language, and the notes under 340 bytes gzipped per reference', () => {
  const n = publicItems(library.items).length;
  for (const l of ['zh', 'en']) {
    const names = kb(files.get(`${l}/search/names.json`)), notes = later(files, l).reduce((sum, text) => sum + kb(text), 0), line = 4.5 + n * .0625;
    console.log(`search index: ${l} names ${names.toFixed(1)} of ${line.toFixed(1)} KB, notes ${notes.toFixed(1)} KB, ${n} references`);
    assert.ok(names <= line, `${l} names ${names.toFixed(1)} KB, over ${line.toFixed(1)}`);
    assert.ok(notes * 1024 / n < 340, `${l} notes ${Math.round(notes * 1024 / n)} bytes per reference`);
  }
});

test('the files give back the whole index, and the names alone find a subset of what the whole finds', () => {
  for (const l of ['zh', 'en']) {
    const { names, full } = read(files, l), wanted = index[l].docs.filter(d => names.docs.some(x => x.id === d.id));
    assert.equal(names.docs.length, publicItems(library.items).length);
    assert.deepEqual(full.docs, JSON.parse(JSON.stringify(wanted))); assert.deepEqual(full.guides, index[l].guides);
    assert.ok(names.docs.every(d => !('d' in d) && !('a' in d) && !('x' in d))); assert.ok(names.guides.every(x => x.answer === undefined));
    // A search inside a section adds only that section's notes.
    const web = g.addNotes(names, { web: JSON.parse(files.get(`${l}/search/notes-web.json`)) }); assert.ok(web.docs.every((d, i) => d.s === 'web' ? d.d === full.docs[i].d : d === names.docs[i])); assert.equal(web.guides, names.guides);
    assert.ok(full.collections.length > 5 && full.filters.length > 20);
    for (const q of ['Linear', 'dark', '深色', '定价', 'scroll']) { const all = new Set(ids(g.searchReferences(full.docs, q))), some = ids(g.searchReferences(names.docs, q)); assert.ok(some.every(id => all.has(id)), q); }
  }
});

test('a language\'s files hold no text of the other, and in production nothing whose translation is a draft', async () => {
  const drafts = library.items.filter(r => r.translations?.en?.status === 'draft').map(r => r.id); assert.ok(drafts.length > 0);
  const prod = await searchFiles(publicSplit(library, sectionOf), { facets: library.facets, showDrafts: false, sectionOf, pageOf });
  const en = read(prod, 'en').full, zh = read(prod, 'zh').full, notes = Object.fromEntries(['en', 'zh'].map(l => [l, later(prod, l).join('\n')]));
  assert.ok(drafts.every(id => !en.docs.some(d => d.id === id))); assert.ok(drafts.filter(id => zh.docs.some(d => d.id === id)).length > 0);
  const byId = new Map(library.items.map(r => [r.id, r])), has = (text, part) => text.includes(JSON.stringify(part).slice(1, -1));
  for (const [l, other] of [['en', 'zh'], ['zh', 'en']]) for (const d of (l === 'en' ? en : zh).docs) for (const k of ['focus', 'application']) {
    const r = byId.get(d.id), mine = r[k]?.[l], theirs = r[k]?.[other]; if (!mine || !theirs || mine === theirs || theirs.length < 20) continue;
    assert.ok(has(notes[l], mine), `${l} ${d.id} ${k}`); assert.ok(!has(notes[l], theirs) && !has(prod.get(`${l}/search/names.json`), theirs), `${l} has the ${other} ${k} of ${d.id}`);
  }
  for (const x of en.guides) assert.ok(!cjk.test(x.title), x.href);
  for (const x of [...guides, ...docsArticles]) { assert.ok(!has(notes.en, x.answer.zh)); assert.ok(!has(notes.zh, x.answer.en)); }
});

test('what the notes add to a search on screen goes below it: no row found by name moves', () => {
  const doc = (id, s, extra) => ({ id, n: id, s, t: 'x', ...extra }), names = [doc('dark one', 'web'), doc('two', 'web'), doc('three', 'web'), doc('dark four', 'interface'), ...[5, 6, 7].map(i => doc(`dark ${i}`, 'interface')), doc('nine', 'motion')];
  const full = names.map(d => ({ ...d, d: 'a dark note' })), groups = (list, limit) => g.groupHits(g.searchReferences(list, 'dark'), d => d.s, limit), key = d => d.id;
  const flat = (list) => list.map(x => [x.id + (x.rest ? '+' : ''), x.total, x.hits.map(h => h.item.id)]);
  const shown = groups(names, 3), merged = g.keepShown(shown, groups(full, 3), 3, key);
  assert.deepEqual(flat(merged).slice(0, shown.length).map(x => [x[0], x[2]]), flat(shown).map(x => [x[0], x[2]]), 'the rows on screen stand as they were');
  assert.deepEqual(flat(merged).slice(shown.length), [['web+', 3, ['two', 'three']], ['motion', 1, ['nine']]], 'the rest of a group that had room, then the new group');
  assert.equal(merged.find(x => x.id === 'web' && !x.rest).total, 3);
  assert.deepEqual(g.keepShown([], groups(full, 3), 3, key), groups(full, 3), 'nothing on screen: ranked as usual');
  // A group whose rows were all there gets only the count behind "See all".
  const many = g.keepShown(groups(names, 4), groups([...full, doc('ten', 'interface', { d: 'dark' })], 4), 4, key).find(x => x.id === 'interface' && x.rest);
  assert.deepEqual([many.total, many.hits.length], [5, 0]);
});

test('a search in a feed finds the query as typed, in one field', () => {
  assert.ok(g.holds(fixture[0], ' Price Col')); assert.ok(g.holds(fixture[0], '定价')); assert.ok(g.holds(fixture[1], '@MIACHEN')); assert.ok(!g.holds(fixture[0], 'acme saas')); assert.ok(!g.holds(fixture[0], 'SaaSAcme'));
});
