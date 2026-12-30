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

// SEO batch 1 (2026-12-30): the six collections with a longer text. Their links, questions, groups and descriptions against the real library.
test('a collection guide names only works its page shows, in each language, and links only pages that exist', async () => {
  const { guides, plain, groupWorksBy } = await importTs(path.join(here, '../src/collection-guides.ts')), { width: textWidth } = await importTs(path.join(here, '../src/title-width.ts'));
  const { loadReferences } = await import('./prerender.mjs'), { readFacets } = await import('./reference-facets.mjs'), all = readFacets(), references = loadReferences();
  const { guides: written } = await importTs(path.join(here, '../src/guides-content.ts')), { docsArticles } = await importTs(path.join(here, '../src/docs-articles.ts')), { topics } = await importTs(path.join(here, '../src/topics.ts'));
  const routes = new Set([...[...written, ...docsArticles].map(g => `${g.base ?? '/guides'}/${g.slug}`), ...collections.map(c => `/collections/${c.slug}`), ...topics.map(x => `/collections/${x.slug}`)]);
  const shown = { zh: visibleCollections(all, references, false), en: visibleCollections(all, references.filter(r => r.translations?.en?.status !== 'draft'), false) };
  const asked = [...Object.entries(guides).map(([slug, g]) => [slug, g, [g.more, ...g.faq.map(f => f[1])]]), ...topics.map(x => [x.slug, x, [x.alsoNote, ...x.faq.map(f => f[1])]])];
  assert.equal(Object.keys(guides).length, 6);
  for (const [slug, g, texts] of asked) for (const lang of ['zh', 'en']) { const at = `${slug} ${lang}`;
    assert.ok(g.faq.length >= 3 && g.faq.length <= 4, at); assert.match(g.updatedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(textWidth(g.description[lang]) <= 155, `${at}: description ${textWidth(g.description[lang])}`);
    const own = shown[lang].find(c => c.slug === slug); if (!topics.some(x => x.slug === slug)) assert.ok(own, at);
    for (const text of texts) { for (const [, , to] of text[lang].matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) assert.ok(to.startsWith('/') ? routes.has(to) : own?.items.includes(to), `${at}: ${to}`); assert.doesNotMatch(plain(text[lang]), /\]\(/, at); } }
  // Every named work of a group is in the collection, and every member hangs in exactly one group.
  for (const [slug, g] of Object.entries(guides)) if (g.groups) for (const lang of ['zh', 'en']) { const items = shown[lang].find(c => c.slug === slug).items, whole = shown.zh.find(c => c.slug === slug).items;
    for (const x of g.groups) for (const id of x.ids ?? []) assert.ok(whole.includes(id), `${slug}: ${id}`);
    assert.deepEqual(groupWorksBy(g.groups, items, all).flatMap(x => x.ids).sort(), [...items].sort(), `${slug} ${lang}`); }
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

const { cardIdea, groupWorks, hang, matted, pickCovers, rowFrame, rowSizes, weight, noteMax } = await importTs(path.join(here, '../src/collection-cards.ts'));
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

test('rows fill their width, keep the order and share one frame that never cuts much off a picture', () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 26].map(n => rowSizes(n, 3)), [[1], [2], [3], [2, 2], [2, 3], [3, 3], [2, 2, 3], [2, ...Array(8).fill(3)]]);
  assert.deepEqual([1, 4, 5].map(n => rowSizes(n, 2)), [[1], [2, 2], [2, 2, 1]]);
  for (let n = 1; n < 60; n++) for (const columns of [2, 3]) assert.equal(rowSizes(n, columns).reduce((a, b) => a + b), n);
  const share = 1200 / 630;
  assert.equal(rowFrame([share, share, share]), share); assert.equal(rowFrame([1, 1, 1]), 1.25);
  assert.equal(matted(share, 16 / 9), false); assert.equal(matted(share, 1.5), true); assert.equal(matted(1, 1.25), false); assert.equal(matted(.8, 1.25), true);
  // A note instead of a picture keeps its row from being too flat to hold it.
  assert.equal(rowFrame([share, share], 1.5), 1.5); assert.equal(rowFrame([undefined]), share);
  const hung = hang([{ shape: share, lead: true }, ...Array(5).fill({ shape: share }), { shape: 1.5, lead: true }, { shape: .8 }], 3);
  assert.deepEqual(hung.map(h => h?.of ?? 0), [0, 2, 2, 3, 3, 3, 0, 1]); assert.equal(hung[7].mat, true);
  // A note can make its row taller, so a picture beside one is on a mat even where its frame would fit.
  assert.deepEqual(hang([{ bare: true }, { shape: 1.25 }], 2), [{ of: 2, frame: 1.25, mat: false }, { of: 2, frame: 1.25, mat: true }]);
  for (const h of [hung.slice(1, 3), hung.slice(3, 6)]) assert.equal(new Set(h.map(x => x.frame)).size, 1);
});
test('a collection\'s chosen cover comes first and is never taken by another; one that is not in the list falls back', () => {
  const list = [{ slug: 'a', items: ['x', 'y'] }, { slug: 'b', items: ['z', 'x'], cover: 'x' }, { slug: 'c', items: ['w'], cover: 'gone' }];
  assert.deepEqual([...pickCovers(list, id => id).covers].sort(), [['a', 'y'], ['b', 'x'], ['c', 'w']]);
});
test('every chosen cover is a member of its collection, also in English unless its English is a draft, and no two collections choose the same one', async () => {
  const { readFacets } = await import('./reference-facets.mjs'), { loadAllReferences } = await import('./prerender.mjs');
  const refs = loadAllReferences(), chosen = collections.filter(c => c.cover);
  assert.ok(chosen.length > 0);
  for (const rows of [refs, refs.filter(r => r.translations?.en?.status !== 'draft')]) for (const c of visibleCollections(readFacets(), rows, true)) if (rows.some(r => r.id === c.cover)) assert.ok(c.items.includes(c.cover), `${c.slug}: ${c.cover}`);
  for (const c of chosen) assert.ok(refs.some(r => r.id === c.cover), `${c.slug}: ${c.cover}`);
  assert.equal(new Set(chosen.map(c => c.cover)).size, chosen.length);
});
test('Chinese titles belong to references in the library and are Chinese; English pages and proper names keep the stored name', async () => {
  const { titleZh, withTitle } = await importTs(path.join(here, '../src/title-zh.ts')), { titleOf } = await importTs(path.join(here, '../src/title.ts')), { loadAllReferences } = await import('./prerender.mjs'), ids = new Set(loadAllReferences().map(r => r.id));
  assert.deepEqual(Object.keys(titleZh).filter(id => !ids.has(id)), []);
  assert.deepEqual(Object.entries(titleZh).filter(([, title]) => !/\p{Script=Han}/u.test(title)), []);
  const [id, title] = Object.entries(titleZh)[0];
  const stored = withTitle({ id, name: 'Stored' }); assert.equal(titleOf(stored, 'zh'), title); assert.equal(titleOf(stored, 'en'), 'Stored'); assert.equal(titleOf(withTitle({ id: 'no-such-work', name: 'Linear' }), 'zh'), 'Linear');
});
