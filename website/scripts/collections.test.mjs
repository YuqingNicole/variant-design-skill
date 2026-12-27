import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
import { indexableRoutes, renderSite } from './prerender.mjs';
import { facetsModule } from './reference-facets.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
const { collections, visibleCollections, collectionState, minimumReviewed } = await importTs(path.join(here, '../src/collections.ts'));
const template = '<!doctype html><html><head>\n<meta name="description" content="old" />\n<title>Old</title>\n</head><body><div id="root"></div></body></html>';
const dark = collections.find(c => c.slug === 'dark-websites');
const facet = (status, over = {}) => ({ status, ...(status === 'reviewed' ? { reviewedAt: '2026-11-21', reviewedBy: 'agent' } : {}), industry: null, medium: 'website', pageTypes: [], patterns: [], components: [], techniques: [], styles: ['dark'], ...over });
const facets = n => Object.fromEntries([...Array(8)].map((_, i) => [`r${i}`, facet(i < n ? 'reviewed' : 'draft', i === 7 ? { medium: 'poster' } : {})]));
const ids = [...Array(8)].map((_, i) => `r${i}`), rows = ids.map((id, i) => (i === 6 ? { id, category: 'practice', tag: 'Motion', kind: 'social-post' } : { id, category: 'landing', tag: 'SaaS', kind: 'official-site' }));

test('a collection English does not publish, and a topic whose English is a draft, are left out of the English pages', async () => {
  const { englishDraftRoutes } = await importTs(path.join(here, '../src/collections.ts')), draft = { slug: 'topic', translations: { en: { status: 'draft' } } };
  assert.deepEqual(englishDraftRoutes([], []), []);
  assert.deepEqual(englishDraftRoutes([dark, { slug: 'x' }], [dark]), ['/collections/x']);
  assert.deepEqual(englishDraftRoutes([dark], [], [draft, { slug: 'kept' }]), ['/collections', '/collections/dark-websites', '/collections/topic']);
});

test('every collection filters on real facet values and has both languages', () => {
  const vocab = facetsModule.facetVocabulary;
  for (const c of collections) {
    assert.ok(c.short.zh && c.short.en && c.title.zh && c.title.en && c.intro.zh && c.intro.en && c.criteria.zh && c.criteria.en, c.slug);
    for (const [name, value] of Object.entries(c.where)) assert.ok(Object.hasOwn(vocab[name], value), `${c.slug}: ${name}=${value}`);
  }
  assert.equal(new Set(collections.map(c => c.slug)).size, collections.length);
});

test('production publishes a collection only with enough reviewed members, and lists only those', () => {
  assert.deepEqual(collectionState(dark, facets(2), rows).members, ids.slice(0, 6));
  assert.equal(visibleCollections(facets(minimumReviewed - 1), rows, false).length, 0);
  const live = visibleCollections(facets(minimumReviewed), rows, false).find(c => c.slug === 'dark-websites');
  assert.deepEqual(live.items, ids.slice(0, minimumReviewed));
  const preview = visibleCollections(facets(0), rows, true).find(c => c.slug === 'dark-websites');
  assert.equal(preview.ready, false); assert.deepEqual(preview.items, ids.slice(0, 6)); // r6 is a video, r7 a poster: neither is a website
});

test('a ready collection is indexed with an ItemList; a preview-only one is noindex and out of the sitemap', () => {
  const refs = ids.map(id => ({ id, name: `Ref ${id}`, category: 'landing', tag: 'SaaS', url: 'https://a.test/', focus: { zh: 'f', en: 'f' }, application: { zh: 'a', en: 'a' }, publisher: 'p', checkedAt: '2026-11-21' }));
  const list = [{ ...dark, ready: true, items: ['r0', 'r1'] }, { ...collections[1], ready: false, items: ['r2'] }];
  const pages = renderSite([], template, 'https://example.test', refs, { collections: list }), routes = indexableRoutes(pages);
  assert.ok(routes.includes('/zh/collections/dark-websites') && routes.includes('/zh/collections'));
  assert.ok(!routes.includes(`/zh/collections/${collections[1].slug}`));
  const html = pages.get('/zh/collections/dark-websites');
  assert.ok(html.includes('"@type":"ItemList"') && html.includes('https://example.test/zh/inspiration/r1') && html.includes('Ref r1'));
  assert.equal(renderSite([], template, 'https://example.test', refs, {}).has('/zh/collections'), false);
});

const { cardIdea, groupWorks, pickCovers, weight, noteMax } = await importTs(path.join(here, '../src/collection-cards.ts'));
test('a card note is one whole statement: the idea without its label, a sentence, or the first steps of a walk down the page', () => {
  assert.equal(cardIdea('Idea: The product is the hero: you see it without clicking. Elements: a, b. Technique: c.', 'en'), 'The product is the hero: you see it without clicking.');
  assert.equal(cardIdea('想法：让产品当主角。素材：甲。手法：乙。', 'zh'), '让产品当主角。');
  assert.equal(cardIdea('pure black → thin lines → the title', 'en'), 'Pure black → thin lines → the title');
  // A full stop inside a quotation does not end the sentence around it.
  assert.equal(cardIdea('A folded letter reads \'Reading isn\'t dead. It moved.\' over the type. More.', 'en'), "A folded letter reads 'Reading isn't dead. It moved.' over the type.");
  assert.equal(cardIdea('"Revenue around the clock." in a serif above two buttons. More.', 'en'), '"Revenue around the clock." in a serif above two buttons.');
  assert.equal(cardIdea(`A wordmark → an input “Even a random thought →” → ${'a row of cards, '.repeat(9)}`, 'en'), 'A wordmark → an input “Even a random thought →”');
  assert.equal(cardIdea('He calls it ‘Small. Quiet. It’s his.’ and keeps it on one line. More.', 'en'), 'He calls it ‘Small. Quiet. It’s his.’ and keeps it on one line.');
  // An opening word or two says nothing alone, so the next sentence stays with it.
  assert.equal(cardIdea('Wordless. A boy is led through a town by a dog. More.', 'en'), 'Wordless. A boy is led through a town by a dog.');
  const step = 'a serif headline over a hand-drawn night sky with mountains and a bullet train', long = [step, step, step].join(' → ');
  assert.equal(cardIdea(long, 'en'), step[0].toUpperCase() + step.slice(1));
  assert.equal(cardIdea(`A looping animation that swaps through eight app icons: ${'a soft blob, '.repeat(12)}a ghost`, 'en'), 'A looping animation that swaps through eight app icons');
});
test('every published note is drawn without a label or an ellipsis of ours, and closes the quotations it opens', async () => {
  const { readLibrary } = await import('./inspiration-split.mjs');
  for (const r of readLibrary().items) for (const lang of ['zh', 'en']) { const text = r.focus[lang], note = cardIdea(text, lang);
    assert.ok(note.length > 0 && text.toLowerCase().includes(note.slice(1).toLowerCase()), `${r.id} ${lang} is taken from the note as written`);
    assert.doesNotMatch(note, /^(?:想法|Idea)\s*[：:]/, `${r.id} ${lang}`);
    for (const [open, close] of [['“', '”'], ['「', '」']]) if (text.split(open).length === text.split(close).length) assert.equal(note.split(open).length, note.split(close).length, `${r.id} ${lang}: ${note}`); }
});
test('each seven has one lead: a wide picture and a short note, three-part notes first; without one the group has none', () => {
  const wide = { width: 1200, height: 630 }, tall = { width: 600, height: 900 }, works = [...Array(16)].map((_, i) => ({ id: `w${i}`, text: 'A short note.', size: i < 7 || i > 13 ? wide : tall }));
  works[3].text = 'Idea: Lead me. Elements: a. Technique: b.'; works[14].text = 'x'.repeat(noteMax + 1);
  const shown = groupWorks(works, 'en');
  assert.deepEqual(shown.filter(w => w.lead >= 0).map(w => [w.work.id, w.lead]), [['w3', 0], ['w15', 1]]);
  assert.deepEqual(shown.map(w => w.work.id), ['w3', 'w0', 'w1', 'w2', 'w4', 'w5', 'w6', 'w7', 'w8', 'w9', 'w10', 'w11', 'w12', 'w13', 'w15', 'w14']);
  assert.ok(weight('一'.repeat(10), 'zh') > weight('a'.repeat(10), 'en'));
});
test('the index never shows a picture twice, skips works without one, and asks for the records it still needs', () => {
  const list = [{ slug: 'a', items: ['x', 'y'] }, { slug: 'b', items: ['x', 'same', 'z'] }, { slug: 'c', items: ['none', 'q'] }, { slug: 'd', items: ['x'] }], src = { x: 'X', same: 'X', z: 'Z', y: 'Y', none: '', q: 'Q' };
  assert.deepEqual([...pickCovers(list, id => src[id]).covers], [['a', 'x'], ['b', 'z'], ['c', 'q']]);
  assert.deepEqual(pickCovers(list, id => id === 'z' ? undefined : src[id]).missing, ['z']);
});
