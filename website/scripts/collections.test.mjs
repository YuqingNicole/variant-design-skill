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

const { pickCovers } = await importTs(path.join(here, '../src/collection-cards.ts'));
test('the index never shows a picture twice, skips works without one, and asks for the records it still needs', () => {
  const list = [{ slug: 'a', items: ['x', 'y'] }, { slug: 'b', items: ['x', 'same', 'z'] }, { slug: 'c', items: ['none', 'q'] }, { slug: 'd', items: ['x'] }], src = { x: 'X', same: 'X', z: 'Z', y: 'Y', none: '', q: 'Q' };
  assert.deepEqual([...pickCovers(list, id => src[id]).covers], [['a', 'x'], ['b', 'z'], ['c', 'q']]);
  assert.deepEqual(pickCovers(list, id => id === 'z' ? undefined : src[id]).missing, ['z']);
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
