import test from 'node:test';
import assert from 'node:assert/strict';
import zlib from 'node:zlib';
import { importTs } from './ts-module.mjs';
import { cardFields, cardLocales, cardMedia, cardOf, cardsSource, homeSource, homeSummary, indexSource, inspirationPlugin, libraryOptions, listedIn, moduleSource, homeWorks, readLibrary, rowFields, searchCollections, splitReferences, collectionIndex, collectionMemberships, publishedRows, publicItems, publicSplit, quickJump, searchIndex, videosSplit } from './inspiration-split.mjs';
import { localise } from './covers.mjs';

const { sectionOf, sections, pageOf, activeSections } = await importTs(new URL('../src/inspiration-sections.ts', import.meta.url).pathname);
const { cardFocus, cardPost, focusMax, postMax } = await importTs(new URL('../src/card-text.ts', import.meta.url).pathname);
const library = localise(readLibrary()), split = splitReferences(library.items, sectionOf, { ...library, onHome: r => !pageOf(r) });
// What every visitor's files are built from: the library without the owner's Videos.
const open = publicSplit(library, sectionOf, { onHome: r => !pageOf(r) });
const gzipKb = text => zlib.gzipSync(Buffer.from(text)).length / 1024;

test('the index keeps every reference in file order with only the row fields', () => {
  assert.equal(split.index.length, library.items.length);
  assert.deepEqual(split.index.map(r => r.id), library.items.map(r => r.id));
  for (const row of split.index) assert.deepEqual(Object.keys(row), rowFields);
  assert.ok(split.index.length === 0 || 'focus' in library.items[0]);
});

const { curatedOrder } = await importTs(new URL('../src/curated-order.ts', import.meta.url).pathname);
test('the first page is the home\'s first Curated page (no Videos), as the home sorts it, with its previews and media', () => {
  const newest = curatedOrder(split.index.filter(r => !pageOf(r)), sectionOf).slice(0, homeWorks);
  assert.deepEqual(split.first.items.map(r => r.id), newest.map(r => r.id));
  for (const r of split.first.items) {
    assert.equal(split.first.previews[r.id], library.previews[r.id]);
    assert.equal(split.first.media[r.id], library.media[r.id]);
  }
  assert.ok(Object.keys(split.first.previews).every(id => newest.some(r => r.id === id)));
});

test('the section chunks partition the library and carry only their own previews and media', () => {
  const ids = Object.values(split.sections).flatMap(s => s.items.map(r => r.id));
  assert.equal(ids.length, library.items.length);
  assert.equal(new Set(ids).size, ids.length);
  for (const [id, part] of Object.entries(split.sections)) {
    assert.ok(sections.some(s => s.id === id), id);
    for (const r of part.items) assert.equal(sectionOf(r), id);
    for (const key of Object.keys(part.previews)) assert.ok(part.items.some(r => r.id === key), `${id} preview ${key}`);
    for (const key of Object.keys(part.media)) assert.ok(part.items.some(r => r.id === key), `${id} media ${key}`);
  }
  assert.equal(Object.keys(split.all.previews).length, Object.keys(library.previews).filter(id => library.items.some(r => r.id === id)).length);
});

test('detail chunks keep the preview and its dates without shipping unused publisher copy', async () => {
  const previews = { sample: { image: '/covers/sample', width: 1280, height: 800, capture: '2026-12-29', fetchedAt: '2026-12-28' } };
  const raw = { ...previews.sample, source: 'https://example.org/image', title: 'Title', description: 'Description', lang: 'en' };
  const code = moduleSource({ items: [], previews: { sample: raw }, media: {} });
  assert.deepEqual((await import('data:text/javascript,' + encodeURIComponent(code))).previews, previews);
});

test('the browser gets cards for the first page and the SSR build the whole library', async () => {
  const plugin = inspirationPlugin(), id = plugin.resolveId('virtual:inspiration/initial');
  assert.equal(id, '\0virtual:inspiration/initial');
  const context = { addWatchFile() {} }, load = (name, ssr = false) => plugin.load.call(context, '\0virtual:inspiration/' + name, { ssr });
  assert.equal(await load('initial'), moduleSource({ items: [], previews: {}, media: {} }));
  assert.equal(await load('initial', true), moduleSource(open.all));
  for (const locale of Object.keys(cardLocales)) {
    assert.equal(await load(`cards-${locale}`), cardsSource(split.firsts[locale], locale, homeSummary(split.index, split.firsts[locale], sectionOf, r => !pageOf(r))), locale);
    assert.equal(await load(`cards-${locale}`, true), cardsSource({ items: [], previews: {}, media: {} }, locale), `${locale} SSR`);
  }
  assert.ok((await load('cards')).includes('import("virtual:inspiration/cards-zh")'));
  assert.equal(await load('first'), moduleSource(split.first));
  const loader = await load('loader');
  for (const section of Object.keys(open.sections)) assert.ok(loader.includes(`import("virtual:inspiration/section-${section}")`), section);
  assert.ok(loader.includes('"first":()=>import("virtual:inspiration/first")'));
  assert.ok(!Object.keys(open.sections).includes('first'), 'no section may be called first');
  assert.equal(await load('rows'), indexSource(open.index));
  assert.equal(await load('home'), homeSource(open.index.length, library.topics));
  assert.ok(!(await load('home')).includes(JSON.stringify(open.index.at(-1).id)), 'the browser\'s home module has no index');
  assert.equal(await load('home', true), homeSource(open.index.length, library.topics, true));
  assert.ok((await load('home', true)).startsWith('export{index}from"virtual:inspiration/rows";'), 'the SSR build has the index from the start');
  assert.equal(plugin.resolveId('./inspiration-data'), undefined);
});

// Videos are the signed-in owner's only (2026-12-28, src/videos-access.ts): one chunk holds them, and no other file names one.
test('the videos are in the owner\'s chunk and nowhere else, and taking them out moves nothing', async () => {
  const plugin = inspirationPlugin(), context = { addWatchFile() {} }, load = (name, ssr = false) => plugin.load.call(context, '\0virtual:inspiration/' + name, { ssr });
  const videos = library.items.filter(r => pageOf(r) === 'videos');
  assert.ok(videos.length > 0);
  for (const name of ['home', 'rows', 'search', 'collections', 'collection-index', 'jump', 'initial', 'cards', 'cards-zh', 'cards-en', 'loader', 'first', ...Object.keys(open.sections).map(k => `section-${k}`)]) for (const ssr of [false, true]) {
    const source = await load(name, ssr); for (const r of videos) assert.ok(!source.includes(JSON.stringify(r.id)), `${name} names ${r.id}`);
    assert.ok(!source.includes('browse/videos') && !source.includes('section-videos'), name);
  }
  const owner = await import('data:text/javascript,' + encodeURIComponent(await load('videos')));
  assert.deepEqual(owner.items.map(r => r.id), videos.map(r => r.id));
  // The owner's library is the whole one again: rows with their ranks, search entries, wheel and collection links, in file order.
  const back = (list, extra) => { const out = [...list]; extra.forEach((x, i) => out.splice(owner.at[i], 0, x)); return out; }, plain = v => JSON.parse(JSON.stringify(v));
  assert.deepEqual(back(plain(open.index), owner.index), plain(split.index));
  assert.deepEqual(back(await searchIndex(publicItems(library.items), sectionOf), owner.docs).map(d => d.id), library.items.map(r => r.id));
  assert.deepEqual(owner.jump, plain(await quickJump(split.index, library.facets, true)));
  assert.deepEqual(owner.memberships, plain(collectionMemberships(publishedRows(split.index), library.facets, true)));
  // The home is exactly what it was with them.
  for (const l of Object.keys(cardLocales)) assert.deepEqual(open.firsts[l].items.map(r => r.id), split.firsts[l].items.map(r => r.id));
  assert.equal(videosSplit(library, sectionOf).index.length, videos.length);
});

test('the index module rebuilds exactly the rows it was given', async () => {
  const url = 'data:text/javascript,' + encodeURIComponent(indexSource(split.index)), mod = await import(url);
  assert.deepEqual(mod.index, JSON.parse(JSON.stringify(split.index)));
});

// The home renders from the summary until the index arrives (reference-library.ts), so the summary must say what the index would.
test('the home summary gives the first page, the counts and the tabs the full index gives', async () => {
  const listed = split.index.filter(r => !pageOf(r)), summary = homeSummary(split.index, split.firsts.en, sectionOf, r => !pageOf(r));
  assert.deepEqual(summary.first.map(r => r.id), split.first.items.map(r => r.id));
  // The same row without its filter codes, which only the index carries.
  for (const r of summary.first) { const { fx, ...row } = split.index.find(x => x.id === r.id); assert.ok(Array.isArray(fx)); assert.deepEqual(r, row); }
  assert.equal(summary.total, listed.length);
  for (const s of sections) assert.equal(summary.counts[s.id] ?? 0, listed.filter(r => sectionOf(r) === s.id).length, s.id);
  assert.deepEqual(sections.filter(s => summary.counts[s.id]).map(s => s.id), activeSections(listed).map(s => s.id));
  const mod = await import('data:text/javascript,' + encodeURIComponent(homeSource(split.index.length, library.topics).replace(/export const loadIndex=[^;]*;/, '')));
  assert.equal(mod.index, null);
  assert.equal(mod.all, split.index.length);
  assert.deepEqual(mod.topics, library.topics);
  const cards = await import('data:text/javascript,' + encodeURIComponent(cardsSource(split.firsts.en, 'en', summary)));
  assert.deepEqual(cards.summary, JSON.parse(JSON.stringify(summary)));
});

// Production hides draft translations (RFC-005 §3.5): the rows say which, and an English home's first page, counts and tabs
// leave them out, as referencesFor does once the index is here. Chinese lists everything; previews list drafts too.
test('a draft translation is flagged in its row and left off that language\'s home where drafts are hidden', () => {
  const drafts = library.items.filter(r => r.translations?.en?.status === 'draft');
  for (const r of split.index) assert.deepEqual(r.translations, drafts.some(d => d.id === r.id) ? { en: { status: 'draft' } } : undefined, r.id);
  const options = libraryOptions(pageOf, false), prod = splitReferences(library.items, sectionOf, { ...library, ...options });
  const shown = r => !pageOf(r) && !drafts.some(d => d.id === r.id), en = homeSummary(prod.index, prod.firsts.en, sectionOf, r => options.onHome(r) && options.listed.en(r));
  assert.deepEqual(prod.firsts.en.items.map(r => r.id), curatedOrder(prod.index.filter(shown), sectionOf).slice(0, homeWorks).map(r => r.id));
  assert.equal(en.total, prod.index.filter(shown).length);
  for (const s of sections) assert.equal(en.counts[s.id] ?? 0, prod.index.filter(r => shown(r) && sectionOf(r) === s.id).length, s.id);
  assert.deepEqual(prod.firsts.zh.items.map(r => r.id), split.first.items.map(r => r.id));
  for (const id of [...prod.firsts.zh.items, ...prod.firsts.en.items].map(r => r.id)) assert.ok(prod.first.items.some(r => r.id === id), `${id} is in the first chunk`);
  assert.ok(listedIn('en', true)(drafts[0] ?? {}), 'previews list drafts');
});

test('a card carries its link, its post or video and the focus line in one language, nothing else', () => {
  for (const r of split.first.items) for (const [locale, chain] of Object.entries(cardLocales)) {
    const card = cardOf(r, locale);
    assert.deepEqual(Object.keys(card).sort(), ['id', 'focus', ...cardFields.filter(k => r[k] !== undefined)].sort());
    assert.deepEqual(card.focus, { zh: cardFocus(chain.map(l => r.focus[l]).find(Boolean)) });
    for (const k of ['post', 'thread']) if (r[k]) assert.deepEqual(card[k], { ...r[k], text: cardPost(r[k].text) }, `${r.id} ${k}`);
  }
});

// Front-end review H3 (2026-12-14): every card shipped its whole focus note (about 420 characters) and an X post its whole text,
// though the card draws two lines of one and four of the other; that was most of the cards chunk and what pushed the home
// script to its line. A card is cut to what it draws, so no single reference can grow the home by more than this.
const cardCap = 1200;
test('a card is cut to what it draws: the focus\'s first sentence and the start of a post, under a per-card byte cap', () => {
  for (const r of library.items.filter(r => r.focus)) for (const locale of Object.keys(cardLocales)) {
    const card = cardOf(r, locale), bytes = Buffer.byteLength(JSON.stringify(card));
    assert.ok(bytes <= cardCap, `${r.id} ${locale}: ${bytes} B`);
    assert.ok(card.focus.zh.length <= focusMax, `${r.id} ${locale} focus`);
    if (card.post) assert.ok(card.post.text.length <= postMax, `${r.id} post`);
  }
  const long = 'A long note about this reference that repeats a careful observation, '.repeat(40), base = split.first.items.find(r => r.post);
  const huge = { ...base, focus: { zh: '想法：' + '很长的笔记'.repeat(200), en: long }, post: { ...base.post, text: long } };
  for (const locale of Object.keys(cardLocales)) assert.ok(Buffer.byteLength(JSON.stringify(cardOf(huge, locale))) <= cardCap, locale);
});

test('the cut keeps the first sentence, stops at a word, and cutting twice changes nothing', () => {
  assert.equal(cardFocus('Idea: each hit shows its own word, so rhythm drives type. Elements: cream grounds. Technique: DOM.'), 'Idea: each hit shows its own word, so rhythm drives type.');
  assert.equal(cardFocus('想法：鼓机每打一下，就出现那个声音的字。素材：米白底。手法：DOM。'), '想法：鼓机每打一下，就出现那个声音的字。');
  const cut = cardFocus('Idea: ' + 'word '.repeat(60));
  assert.ok(cut.length <= focusMax && cut.endsWith('word…'), cut);
  for (const r of library.items.filter(r => r.focus)) for (const text of Object.values(r.focus)) assert.equal(cardFocus(cardFocus(text)), cardFocus(text), r.id);
  for (const r of library.items.filter(r => r.post)) assert.equal(cardPost(cardPost(r.post.text)), cardPost(r.post.text), r.id);
});

// Front-end review H2 (2026-12-14): phones loop X's smallest file (`feed`), wider screens and the detail's player `video`.
test('a card\'s media keeps both files and drops the fetch date', () => {
  const m = { video: 'https://video.twimg.com/big.mp4', feed: 'https://video.twimg.com/small.mp4', poster: 'p', width: 1, height: 1, avatar: null, fetchedAt: '2026-12-14' };
  assert.deepEqual(cardMedia(m), { video: 'https://video.twimg.com/big.mp4', feed: 'https://video.twimg.com/small.mp4', poster: 'p', width: 1, height: 1, avatar: null });
  const withFeed = Object.values(split.firsts.zh.media).find(x => x.feed), source = cardsSource(split.firsts.zh, 'zh');
  if (withFeed) assert.ok(source.includes(JSON.stringify(withFeed.feed)) && source.includes(JSON.stringify(withFeed.video)));
  assert.ok(!source.includes('"fetchedAt"'));
});

// The point of the split: what the home script carries does not grow with the library (TODO §6), nor with a long note.
// Since 2026-12-10 that includes the index: the home ships a fixed summary and one page of cards, and the index loads later.
const homeKb = (lib, locale) => { const onHome = r => !pageOf(r), parts = splitReferences(lib.items, sectionOf, { ...lib, onHome });
  return gzipKb(homeSource(parts.index.length, lib.topics)) + gzipKb(cardsSource(parts.firsts[locale], locale, homeSummary(parts.index, parts.firsts[locale], sectionOf, onHome))); };
// 16: measured 11.6 (en) and 12.5 (zh) KB at 384 references; gzip on CI's x64 runners comes out about 0.35 KB larger than on
// arm64 Macs. The line was 24 while the index shipped with the home. The Playwright home budget is the real guard.
// 9.3 (en) and 9.9 (zh) KB at 472 references since cards ship only what they draw (2026-12-14).
test('the home script carries a fixed summary and one page of cards, not the library', () => {
  for (const locale of Object.keys(cardLocales)) { const kb = homeKb(library, locale); assert.ok(kb < 16, `${locale} ${kb.toFixed(3)} KB`); }
  assert.ok(gzipKb(moduleSource(split.all)) > 40, 'the whole library is what the split keeps out');
  assert.ok(gzipKb(indexSource(split.index)) > 8, 'the index is what the summary keeps out');
});

// A thousand more references (copies of today's, under new ids and names) would have added about 30 KB of index to the home.
test('the home script does not grow with the number of references', () => {
  const more = Array.from({ length: 1000 }, (_, i) => { const r = library.items[i % library.items.length]; return { ...r, id: `${r.id}-copy-${i}`, name: `${r.name} copy ${i}`, addedAt: '2020-01-01T00:00:00.000Z' }; });
  const grown = { ...library, items: [...library.items, ...more] };
  for (const locale of Object.keys(cardLocales)) {
    const by = homeKb(grown, locale) - homeKb(library, locale);
    assert.ok(Math.abs(by) < 1, `${locale}: ${by.toFixed(2)} KB for 1,000 more references`);
  }
});

test('a new reference with long notes adds at most one focus line to the home, not its notes', () => {
  const long = 'A long note about this reference that repeats a careful observation. '.repeat(40), base = split.first.items[0];
  const entry = { ...base, id: 'long-note-fixture', name: 'Long note fixture', addedAt: new Date(Date.parse(base.addedAt) + 1000).toISOString(),
    focus: { zh: '一句话的焦点。', en: 'A one-line focus.' }, application: { zh: long, en: long }, analysis: { structure: { zh: long, en: long } } };
  for (const locale of Object.keys(cardLocales)) {
    const grown = homeKb({ ...library, items: [...library.items, entry] }, locale) - homeKb(library, locale);
    assert.ok(grown < 0.25, `${locale}: ${grown.toFixed(2)} KB`);
  }
});

// Review M5 (2026-12-14): the site-wide search lists the collection pages, exactly the ones the build publishes.
test('the search index lists the published collections, found by title or intro in both languages', async () => {
  const { visibleCollections } = await importTs(new URL('../src/collections.ts', import.meta.url).pathname), { loadReferences } = await import('./prerender.mjs'), { readFacets } = await import('./reference-facets.mjs');
  const { searchGuides } = await importTs(new URL('../src/global-search.ts', import.meta.url).pathname);
  for (const showDrafts of [false, true]) {
    const listed = searchCollections(library.items, library.facets, showDrafts);
    assert.deepEqual(listed.map(c => c.href), visibleCollections(readFacets(), loadReferences(), showDrafts).map(c => `/collections/${c.slug}`), `showDrafts ${showDrafts}`);
    for (const c of listed) assert.ok(c.title.zh && c.title.en && c.answer.zh && c.answer.en, c.href);
  }
  const all = searchCollections(library.items, library.facets, true), top = (q, locale) => searchGuides(all, q, { locale })[0]?.item.href;
  assert.equal(top('定价', 'zh'), '/collections/pricing-pages');
  assert.equal(top('pricing', 'zh'), '/collections/pricing-pages');
  // A collection without an English page in production is flagged, so English search leaves it out there too. Pricing has one since 2026-12-27; with its English back in draft it does not.
  const pricingOf = list => list.find(c => c.href === '/collections/pricing-pages'), englishFinds = list => searchGuides(list, 'pricing', { locale: 'en', drafts: false }).some(h => h.item === pricingOf(list));
  assert.ok(!pricingOf(all).draft?.length); assert.equal(englishFinds(all), true);
  const drafted = searchCollections(library.items.map(r => library.facets[r.id]?.pageTypes?.includes('pricing') ? { ...r, translations: { en: { status: 'draft' } } } : r), library.facets, true);
  assert.deepEqual(pricingOf(drafted).draft, ['en']); assert.equal(englishFinds(drafted), false);
});

test('a published authorized submission gets its collection links too; a withdrawn one does not', () => {
  const like = split.index.find(r => r.id === 'linear'), registry = ['published', 'withdrawn'].map(status => ({ ...like, id: `sub-${status}`, status }));
  const facets = { ...library.facets, 'sub-published': library.facets.linear, 'sub-withdrawn': library.facets.linear };
  const { zh, en } = collectionMemberships(publishedRows(split.index, registry), facets, false);
  assert.ok(zh.of.linear.length > 0);
  for (const m of [zh, en]) { assert.deepEqual(m.of['sub-published'], m.of.linear); assert.equal(m.of['sub-withdrawn'], undefined); }
});

// /collections (src/CollectionsIndex.tsx) draws from one small file; every other page's counts come from visibleCollections itself.
test('the collections index is one small file whose counts, covers and drafts are the collection pages\' own', async () => {
  const { visibleCollections } = await importTs(new URL('../src/collections.ts', import.meta.url).pathname), { pictureFor } = await importTs(new URL('../src/cover-picture.ts', import.meta.url).pathname);
  const rows = publishedRows(open.index), items = publishedRows(publicItems(library.items));
  for (const drafts of [false, true]) {
    const plugin = inspirationPlugin({ showDrafts: drafts }), source = await plugin.load.call({ addWatchFile() {} }, '\0virtual:inspiration/collection-index');
    const { index } = await import('data:text/javascript,' + encodeURIComponent(source)), used = new Set();
    assert.ok(gzipKb(source) < 14, `${gzipKb(source).toFixed(1)} KB gzip`);
    for (const l of Object.keys(cardLocales)) {
      const shown = visibleCollections(library.facets, rows.filter(listedIn(l, drafts)), drafts), { list, topics } = index[l];
      assert.deepEqual(list.map(c => [c.slug, c.title, c.count, !c.draft]), shown.map(c => [c.slug, c.title[l], c.items.length, c.ready]), l);
      assert.ok(list.length > 20); assert.equal(new Set(list.map(c => c.picture.src)).size, list.length, 'no picture twice');
      list.forEach((c, i) => { assert.ok(shown[i].items.includes(c.cover), `${c.slug}: its cover is one of its works`); used.add(c.cover);
        assert.deepEqual(c.picture, JSON.parse(JSON.stringify(pictureFor(items.find(r => r.id === c.cover), library.media[c.cover], library.previews[c.cover])))); });
      if (!drafts) assert.ok(topics.every(tp => !tp.draft));
    }
    assert.deepEqual(new Set(Object.keys(index.records)), used); for (const id of [...Object.keys(index.previews), ...Object.keys(index.media)]) assert.ok(used.has(id), id);
  }
  // The owner's index counts the videos too.
  const whole = collectionIndex({ ...library, items: publishedRows(library.items) }, publishedRows(split.index), library.facets, true), sum = i => i.zh.list.reduce((n, c) => n + c.count, 0);
  assert.ok(sum(whole) > sum(collectionIndex({ ...library, items }, rows, library.facets, true)));
});
