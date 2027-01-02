import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { importTs } from './ts-module.mjs';
import { cardFields, cardLocales, cardMedia, cardOf, cardsSource, homeSource, homeSummary, indexSource, inspirationPlugin, libraryOptions, listedIn, moduleSource, homeFirsts, homeWorks, readLibrary, searchFiles, rowFields, searchCollections, splitReferences, libraryBase, libraryJson, collectionIndex, collectionMemberships, publishedRows, publicItems, publicSplit, quickJump, searchIndex, videosSplit } from './inspiration-split.mjs';
import { localise } from './covers.mjs';
import { withCrops } from './cover-crop.mjs';

const { sectionOf, sections, pageOf, activeSections, relatedReferences, videoTypeOf } = await importTs(new URL('../src/inspiration-sections.ts', import.meta.url).pathname);
const { cardFocus, cardPost, focusMax, postMax } = await importTs(new URL('../src/card-text.ts', import.meta.url).pathname);
const { cardPacks } = await importTs(new URL('../src/feed-view.ts', import.meta.url).pathname), { pageSize } = await importTs(new URL('../src/feed-groups.ts', import.meta.url).pathname);
const library = await withCrops(localise(readLibrary())), split = splitReferences(library.items, sectionOf, { ...library, onHome: r => !pageOf(r) });
// What every visitor's files are built from: the library without the owner's Videos.
const open = publicSplit(library, sectionOf, { onHome: r => !pageOf(r) });
// What the home opens with and draws first.
const home = homeFirsts(open, library, sectionOf, libraryOptions(pageOf, true));
const first = split.firsts.zh;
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
  assert.deepEqual(first.items.map(r => r.id), newest.map(r => r.id));
  for (const r of first.items) {
    assert.equal(first.previews[r.id], library.previews[r.id]);
    assert.equal(first.media[r.id], library.media[r.id]);
  }
  assert.ok(Object.keys(first.previews).every(id => newest.some(r => r.id === id)));
});

// Every section, whichever there are, starts from its own first batch, as its page sorts it (audit item M2).
test('each section has a first page of its own, with the counts, tabs and types its page shows', () => {
  assert.deepEqual(Object.keys(open.views).sort(), activeSections(publicItems(library.items)).map(s => s.id).sort());
  for (const [id, firsts] of Object.entries(open.views)) {
    const rows = open.index.filter(r => sectionOf(r) === id), summary = homeSummary(open.index, firsts.en, sectionOf, r => !pageOf(r), id), types = sections.find(s => s.id === id).types;
    assert.deepEqual(firsts.en.items.map(r => r.id), curatedOrder(rows, sectionOf).slice(0, pageSize).map(r => r.id), id);
    assert.equal(summary.counts[id], rows.length);
    assert.equal(summary.types === undefined, !types, id);
    if (types) { assert.equal(Object.values(summary.types).reduce((a, b) => a + b), rows.length); for (const [type, n] of Object.entries(summary.types)) assert.equal(n, rows.filter(r => videoTypeOf(r) === type).length, type); }
    // A first page costs a page's worth of cards, however many references the section has.
    for (const l of Object.keys(cardLocales)) assert.ok(gzipKb(cardsSource(firsts[l], l, summary, false)) < 14, `${id} ${l}`);
  }
});

// The JSON files (audit items M1 and M2): one per reference and language, and each section's cards in batches.
test('a reference\'s file has all its page shows, in one language, and nothing about the rest of the library', () => {
  for (const drafts of [true, false]) {
    const shown = publicSplit(library, sectionOf, libraryOptions(pageOf, drafts)), files = libraryJson(shown, { facets: library.facets, showDrafts: drafts, registry: [] }), read = name => JSON.parse(files.get(name));
    for (const l of Object.keys(cardLocales)) {
      const listed = shown.index.filter(listedIn(l, drafts)), carded = new Map(), { list, of } = collectionMemberships(shown.index, library.facets, drafts)[l];
      for (const r of publicItems(library.items)) {
        const file = read(`${l}/${r.id}.json`), text = v => cardLocales[l].map(k => v[k]).find(Boolean);
        assert.equal(text(file.item.focus), text(r.focus), r.id); assert.equal(text(file.item.application), text(r.application), r.id);
        assert.equal(Object.keys(file.item.focus).length, 1, `${r.id} has one language`);
        assert.equal(file.item.titleZh, l === 'zh' ? r.titleZh : undefined);
        assert.deepEqual(file.row, JSON.parse(JSON.stringify(shown.index.find(x => x.id === r.id))));
        const related = relatedReferences(r, listed.filter(x => pageOf(x) === pageOf(r)));
        assert.deepEqual(file.related.ids, related.list.map(x => x.id), r.id); assert.equal(file.related.total, related.total); assert.deepEqual(file.related.items.map(c => c.id), file.related.ids);
        for (const c of file.related.items) assert.equal(sectionOf(c), sectionOf(r), `${c.id} keeps what files it in its section`);
        assert.deepEqual(file.links, (of[r.id] ?? []).map(i => list[i]), r.id);
        assert.ok(gzipKb(files.get(`${l}/${r.id}.json`)) < 6, r.id);
      }
      // Next after next goes once round the feed, and Previous undoes Next.
      for (const view of ['', ...new Set(listed.filter(r => !pageOf(r)).map(sectionOf))]) { const rows = listed.filter(r => view ? sectionOf(r) === view : !pageOf(r)), order = curatedOrder(rows, sectionOf).map(r => r.id);
        assert.equal(new Set(order).size, rows.length, view);
        order.forEach((id, i) => assert.deepEqual(read(`${l}/${id}.json`).near[view], [order.at(i - 1), order[(i + 1) % order.length]], `${id} in "${view}"`)); }
      // The batches hold every listed card once, where the browser looks for it.
      const packs = cardPacks(listed); assert.equal(packs.size, listed.length);
      for (const name of new Set(packs.values())) for (const c of read(`${l}/${name}.json`).items) { assert.ok(!carded.has(c.id)); carded.set(c.id, name); }
      assert.deepEqual([...carded].sort(), [...packs].sort());
      for (const [slug] of list) assert.deepEqual(new Set(read(`${l}/collection/${slug}.json`).items.map(c => c.id)), new Set(Object.keys(of).filter(id => of[id].some(i => list[i][0] === slug))), slug);
    }
    assert.match(libraryBase(files), /^\/assets\/library-[\w-]{10}\/$/);
  }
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
    assert.equal(await load(`cards-${locale}`), cardsSource(home.firsts[locale], locale, { ...homeSummary(open.index, home.firsts[locale], sectionOf, r => !pageOf(r)), front: home.fronts[locale] }), locale);
    assert.equal(await load(`cards-${locale}`, true), cardsSource({ items: [], previews: {}, media: {} }, locale), `${locale} SSR`);
  }
  assert.ok((await load('cards')).includes('import("virtual:inspiration/cards-zh")'));
  for (const section of Object.keys(open.views)) for (const l of Object.keys(cardLocales)) {
    assert.ok((await load('cards')).includes(`import("virtual:inspiration/cards-${l}-${section}")`), section);
    assert.equal(await load(`cards-${l}-${section}`), cardsSource(open.views[section][l], l, homeSummary(open.index, open.views[section][l], sectionOf, r => !pageOf(r), section), false), section);
  }
  // No file holds a whole section any more (audit item M3): cards, one reference and the search index each have their own.
  for (const gone of ['loader', 'search', 'section-web']) await assert.rejects(load(gone), /Unknown module/);
  assert.equal(await load('rows'), indexSource(open.index));
  assert.equal(await load('home'), homeSource(open.index.length, library.topics));
  assert.ok(!(await load('home')).includes(JSON.stringify(open.index.at(-1).id)), 'the browser\'s home module has no index');
  assert.equal(await load('home', true), homeSource(open.index.length, library.topics, true, home.fronts));
  assert.ok((await load('home', true)).startsWith('export{index}from"virtual:inspiration/rows";'), 'the SSR build has the index from the start');
  assert.equal(plugin.resolveId('./inspiration-data'), undefined);
});

// Videos are the signed-in owner's only (2026-12-28, src/videos-access.ts): one chunk holds them, and no other file names one.
test('the videos are in the owner\'s chunk and nowhere else, and taking them out moves nothing', async () => {
  const plugin = inspirationPlugin(), context = { addWatchFile() {} }, load = (name, ssr = false) => plugin.load.call(context, '\0virtual:inspiration/' + name, { ssr });
  const videos = library.items.filter(r => pageOf(r) === 'videos');
  assert.ok(videos.length > 0);
  for (const name of ['home', 'rows', 'collections', 'collection-index', 'jump', 'initial', 'cards', 'cards-zh', 'cards-en', 'files', ...Object.keys(open.sections).flatMap(k => [`cards-zh-${k}`, `cards-en-${k}`])]) for (const ssr of [false, true]) {
    const source = await load(name, ssr); for (const r of videos) assert.ok(!source.includes(JSON.stringify(r.id)), `${name} names ${r.id}`);
    assert.ok(!source.includes('browse/videos'), name);
  }
  const files = new Map([...libraryJson(open, { facets: library.facets, showDrafts: true }), ...await searchFiles(open, { facets: library.facets, showDrafts: true, sectionOf, pageOf })]), all = [...files.values()].join('\n');
  for (const r of videos) { assert.ok(!files.has(`en/${r.id}.json`) && !files.has(`zh/${r.id}.json`)); assert.ok(!all.includes(JSON.stringify(r.id)), r.id); }
  const owner = await import('data:text/javascript,' + encodeURIComponent(await load('videos')));
  assert.deepEqual(owner.items.map(r => r.id), videos.map(r => r.id));
  // The owner's library is the whole one again: rows with their ranks, search entries, wheel and collection links, in file order.
  const back = (list, extra) => { const out = [...list]; extra.forEach((x, i) => out.splice(owner.at[i], 0, x)); return out; }, plain = v => JSON.parse(JSON.stringify(v));
  assert.deepEqual(back(plain(open.index), owner.index), plain(split.index));
  for (const l of Object.keys(cardLocales)) assert.deepEqual(owner.docs[l], plain(await searchIndex(videos, sectionOf, l)));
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
  assert.deepEqual(summary.first.map(r => r.id), first.items.map(r => r.id));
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
  assert.deepEqual(prod.firsts.zh.items.map(r => r.id), first.items.map(r => r.id));
  for (const id of [...prod.firsts.zh.items, ...prod.firsts.en.items].map(r => r.id)) assert.ok(prod.index.some(r => r.id === id), id);
  assert.ok(listedIn('en', true)(drafts[0] ?? {}), 'previews list drafts');
});

test('a card carries its link, its post or video, the focus line in one language and on Chinese pages its Chinese title, nothing else', () => {
  for (const r of first.items) for (const [locale, chain] of Object.entries(cardLocales)) {
    const card = cardOf(r, locale);
    assert.deepEqual(Object.keys(card).sort(), ['id', 'focus', ...(locale === 'zh' && r.titleZh ? ['titleZh'] : []), ...cardFields.filter(k => r[k] !== undefined)].sort());
    assert.deepEqual(card.focus, { zh: cardFocus(chain.map(l => r.focus[l]).find(Boolean)) });
    for (const k of ['post', 'thread']) if (r[k]) assert.deepEqual(card[k], { ...r[k], text: cardPost(r[k].text) }, `${r.id} ${k}`);
  }
});

test('a page of cards carries a post\'s words only where the card draws them: when we have no picture of it', () => {
  const posts = library.items.filter(r => r.post?.text && library.media[r.id]).slice(0, 2), media = { [posts[0].id]: library.media[posts[0].id] };
  const source = cardsSource({ items: posts, previews: {}, media }, 'zh'), items = JSON.parse(source.slice(source.indexOf('['), source.indexOf(';export const previews')));
  assert.deepEqual(items.map(r => r.post), [{ ...posts[0].post, text: '' }, cardOf(posts[1], 'zh').post]);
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
  const long = 'A long note about this reference that repeats a careful observation, '.repeat(40), base = first.items.find(r => r.post);
  const huge = { ...base, focus: { zh: '想法：' + '很长的笔记'.repeat(200), en: long }, post: { ...base.post, text: long } };
  for (const locale of Object.keys(cardLocales)) assert.ok(Buffer.byteLength(JSON.stringify(cardOf(huge, locale))) <= cardCap, locale);
});

test('the cut keeps the first sentence, stops at a word, and cutting twice changes nothing', () => {
  assert.equal(cardFocus('Idea: each hit shows its own word, so rhythm drives type. Elements: cream grounds. Technique: DOM.'), 'Idea: each hit shows its own word, so rhythm drives type.');
  assert.equal(cardFocus('想法：鼓机每打一下，就出现那个声音的字。素材：米白底。手法：DOM。'), '想法：鼓机每打一下，就出现那个声音的字。');
  assert.equal(cardFocus('想法：“把文字变成图像”。素材：文字与图像。手法：排列。'), '想法：“把文字变成图像”。');
  assert.equal(cardFocus('Idea: “Read it. Then do it.” is the whole page. Elements: type.'), 'Idea: “Read it. Then do it.” is the whole page.');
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
  const long = 'A long note about this reference that repeats a careful observation. '.repeat(40), base = first.items[0];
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
    const listed = searchCollections(library.items, library.facets, showDrafts, 'zh');
    assert.deepEqual(listed.map(c => c.href), visibleCollections(readFacets(), loadReferences(), showDrafts).map(c => `/collections/${c.slug}`), `showDrafts ${showDrafts}`);
    for (const l of ['zh', 'en']) for (const c of searchCollections(library.items, library.facets, showDrafts, l)) assert.ok(c.title && c.answer, c.href);
  }
  const top = (q, locale) => searchGuides(searchCollections(library.items, library.facets, true, locale), q)[0]?.item.href;
  assert.equal(top('定价', 'zh'), '/collections/pricing-pages');
  assert.equal(top('pricing', 'en'), '/collections/pricing-pages');
  // A collection without an English page in production is left out of English search there too. Pricing has one since 2026-12-27; with its English back in draft it does not.
  const pricingOf = list => list.find(c => c.href === '/collections/pricing-pages'), lists = (items, showDrafts, l) => Boolean(pricingOf(searchCollections(items, library.facets, showDrafts, l)));
  assert.ok(lists(library.items, false, 'en'));
  const drafted = library.items.map(r => library.facets[r.id]?.pageTypes?.includes('pricing') ? { ...r, translations: { en: { status: 'draft' } } } : r);
  assert.deepEqual([lists(drafted, false, 'en'), lists(drafted, false, 'zh'), lists(drafted, true, 'en')], [false, true, true]);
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

test('the dev server\'s search files follow an edited article', async t => {
  const plugin = inspirationPlugin(); let answer; plugin.configureServer({ middlewares: { use: f => { answer = f; } } });
  const get = async name => { let text; await answer({ url: `/assets/library-dev/${name}` }, { setHeader() {}, end(x) { text = x; } }, () => {}); return text; };
  const file = f => new URL(`../src/${f}`, import.meta.url).pathname, title = 'How to undo design changes made by AI', edits = {}, read = fs.readFileSync;
  assert.ok((await get('en/search/names.json')).includes(title));
  t.mock.method(fs, 'readFileSync', (path, ...rest) => { const text = read(path, ...rest); return edits[path] ? edits[path](text) : text; });
  edits[file('guides-content.ts')] = x => x.replace(title, 'An edited title');
  plugin.watchChange(file('guides-content.ts'));
  const names = await get('en/search/names.json'); assert.ok(names.includes('An edited title') && !names.includes(title));
});
