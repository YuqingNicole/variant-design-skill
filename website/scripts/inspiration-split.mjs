// The reference library split for the browser (TODO §6, 2026-11-13). The home script carries a light row per reference
// and the full records of the home's first page; the rest load one hashed chunk per section when the reader scrolls, sorts,
// searches or opens one. Served as virtual modules so src/inspiration-data.ts stays the single source (the batch scripts
// and tests read it as text) and Vite names each chunk by content. The SSR build gets every record up front, so the
// prerendered HTML does not change.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
import { rankLibrary, readScores } from './library-rank.mjs';
import { readRegistry } from './reference-records.mjs';
import { localise } from './covers.mjs';

const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src');
const { groupLeads, landscape, pageSize, perPage, withSponsor } = await importTs(path.join(src, 'feed-groups.ts'));
export { groupLeads, pageSize, perPage, withSponsor };
// The works on the home's first batch: one of its places is the sponsor card's (src/feed-groups.ts withSponsor).
export const homeWorks = pageSize - 1;
// What the tabs, counts, sort orders, topics, pack and prev/next order need without the record itself.
// `rank`, `by` and `gallery` are the default Curated order's inputs, computed here at build time (scripts/library-rank.mjs).
// `translations` keeps only the languages whose text is a draft (RFC-005 §3.5), so the browser can leave those references
// out where drafts are hidden; a published or reviewed translation needs nothing.
// `fx` is the reference's filter codes (src/reference-filters.ts: reviewed facets, format, platform, AI), for the filter panel.
export const rowFields = ['id', 'name', 'category', 'tag', 'source', 'addedAt', 'checkedAt', 'kind', 'official', 'rank', 'by', 'gallery', 'translations', 'fx'];
const draftsOf = r => { const d = Object.entries(r.translations ?? {}).filter(([, v]) => v?.status === 'draft'); return d.length ? Object.fromEntries(d.map(([l]) => [l, { status: 'draft' }])) : undefined; };
// Whether a page in `locale` lists a reference: a draft translation only where drafts show (src/i18n/translations.ts isDraft).
export const listedIn = (locale, showDrafts) => r => showDrafts || locale === 'zh' || r.translations?.[locale]?.status !== 'draft';
const { curatedOrder } = await importTs(path.join(src, 'curated-order.ts'));
const { filterCodes, filterGroups } = await importTs(path.join(src, 'reference-filters.ts'));
const { visibleCollections } = await importTs(path.join(src, 'collections.ts')), { memberships } = await importTs(path.join(src, 'collection-links.ts'));
const { topics: decisionTopics } = await importTs(path.join(src, 'topics.ts')), { pickCovers } = await importTs(path.join(src, 'collection-cards.ts')), { pictureFor } = await importTs(path.join(src, 'cover-picture.ts'));
// What a home card draws beyond its row (InspirationPage's card, cover and analysis card): the link, the focus line in the
// page's one language, an X post's, a video's or a portfolio post's own fields, and the made-with-AI flag its corner label reads. The notes, the other language and the rest of the
// record arrive with the full record when the card is opened or searched (2026-11-28), so a long note does not grow the home.
export const cardFields = ['url', 'post', 'video', 'thread', 'portfolio', 'ai'];
// The languages the home is served in, each with its fallback chain (src/i18n/locales.ts); a card carries the one text it shows.
export const cardLocales = { zh: ['zh'], en: ['en', 'zh'] };
// The focus line and a post's text come cut to what the card draws (src/card-text.ts, 2026-12-14): the full note ran to about
// 420 characters a card and was most of the home's cards chunk. The grid cuts the full record the same way, so SSR agrees.
const { cardFocus, cardPost, cardTechnique, leadNote } = await importTs(path.join(src, 'card-text.ts'));
const cutPost = p => p && typeof p.text === 'string' ? { ...p, text: cardPost(p.text) } : p;
// `lead` adds the Technique part, which only a card that leads its group draws.
const focusIn = (r, locale) => cardLocales[locale].map(l => r.focus[l]).find(Boolean);
export const cardOf = (r, locale, lead = false) => ({ id: r.id, ...Object.fromEntries(cardFields.flatMap(k => r[k] === undefined ? [] : [[k, k === 'post' || k === 'thread' ? cutPost(r[k]) : r[k]]])), focus: { zh: cardFocus(focusIn(r, locale)) }, ...(lead ? { technique: cardTechnique(focusIn(r, locale), locale) ?? '' } : {}) });
// The leads of a first page, as InspirationPage picks them.
export const canLead = ({ media, previews }, locale) => r => landscape(media[r.id] ?? previews[r.id]) && leadNote(focusIn(r, locale));
export const leadsOf = (part, locale) => new Set(groupLeads(withSponsor(part.items), canLead(part, locale)).leads);
// A card's X media without its fetch date. It keeps both files: phones loop the small `feed` one, wider screens `video`
// (src/XVideo.tsx); the second address costs the home about 0.26 KB gzip.
export const cardMedia = ({ fetchedAt, ...m }) => m;
// The index ships as columns, one array per row field, which gzips smaller than an object per row; `indexSource` rebuilds the rows.
// It is the one part of the browser's library that grows by a row per reference, so the home does not load it to render
// (2026-12-10): it arrives with the reader's first interaction, or before the first render of any other view that lists rows.
export const indexSource = index => `const c=${JSON.stringify(rowFields.map(k => index.map(r => r[k] ?? null)))},k=${JSON.stringify(rowFields)};export const index=c[0].map((_,i)=>{const r={};k.forEach((f,j)=>{if(c[j][i]!==null)r[f]=c[j][i]});return r});`;
// What the home draws before the index arrives, the same for 100 references or 10,000: its first page's rows in order, how many
// references it lists and how many each tab holds (the tabs are the sections with any). It depends on the language (a draft
// translation is not listed where drafts are hidden), so it ships in that language's cards chunk, which the home loads anyway.
export const homeSummary = (index, first, sectionOf, listed) => { const rows = index.filter(listed), counts = {};
  for (const r of rows) counts[sectionOf(r)] = (counts[sectionOf(r)] ?? 0) + 1;
  const row = new Map(index.map(r => [r.id, r]));
  // Filter codes stay with the index: a filter waits for it anyway (InspirationPage `pastDefault`), so the home does not carry them.
  return { first: first.items.map(r => { const { fx, ...rest } = row.get(r.id); return rest; }), total: rows.length, counts }; };
// `all` is how many references the library has; the topics are hand-written and few.
export const homeSource = (all, topics, ssr = false) => `${ssr ? `export{index}from${JSON.stringify(`${prefix}rows`)};` : 'export const index=null;'}export const loadIndex=()=>import(${JSON.stringify(`${prefix}rows`)});export const all=${all};export const topics=${JSON.stringify(topics)};`;
const empty = { items: [], previews: {}, media: {} };
const prefix = 'virtual:inspiration/', resolved = '\0' + prefix;

const block = (source, name) => { const start = source.indexOf(`export const ${name} = `); if (start < 0) throw new Error(`${name} is not in inspiration-data.ts`); const from = source.indexOf('[', start); return JSON.parse(source.slice(from, source.indexOf('\n];', from) + 2)); };
export const libraryFiles = ['inspiration-data.ts', 'link-previews.json', 'x-media.json', 'reference-facets.json', 'global-search.ts', 'reference-facets.ts'].map(f => path.join(src, f));
export function readLibrary(dir = src) {
  const source = fs.readFileSync(path.join(dir, 'inspiration-data.ts'), 'utf8'), json = f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  return { items: block(source, 'inspirationItems'), topics: block(source, 'inspirationTopics'), previews: json('link-previews.json'), media: json('x-media.json'), facets: json('reference-facets.json') };
}

// `firsts` is each language's home in its default order (Curated, src/curated-order.ts, as InspirationPage sorts) cut at one
// page, leaving out what the home does not list (`onHome`: an own-page section such as Videos; `listed`: a draft translation
// where drafts are hidden); `first` is those pages together, for a card opened before its section is here;
// each section chunk keeps file order and carries its own link previews and X media, so nothing per reference ships twice
// except the first page, which its section repeats.
export function splitReferences(items, sectionOf, { previews = {}, media = {}, facets = {}, onHome = () => true, listed = {}, ranks = rankLibrary(items, sectionOf, readScores()) } = {}) {
  const part = list => ({ items: list, previews: Object.fromEntries(list.flatMap(r => previews[r.id] ? [[r.id, previews[r.id]]] : [])), media: Object.fromEntries(list.flatMap(r => media[r.id] ? [[r.id, media[r.id]]] : [])) });
  const sections = {}, index = items.map(r => Object.fromEntries(rowFields.map(k => [k, k === 'translations' ? draftsOf(r) : k === 'fx' ? filterCodes(r, facets[r.id], media[r.id]) : ranks[r.id]?.[k] ?? r[k]]))), record = new Map(items.map(r => [r.id, r]));
  for (const r of items) (sections[sectionOf(r)] ??= []).push(r);
  const firsts = Object.fromEntries(Object.keys(cardLocales).map(l => [l, curatedOrder(index.filter(r => onHome(r) && (listed[l] ?? (() => true))(r)), sectionOf).slice(0, homeWorks).map(r => record.get(r.id))]));
  return {
    index,
    first: part([...new Set(Object.values(firsts).flat())]),
    firsts: Object.fromEntries(Object.entries(firsts).map(([l, list]) => [l, part(list)])),
    sections: Object.fromEntries(Object.entries(sections).map(([id, list]) => [id, part(list)])),
    all: part(items),
  };
}

// Videos are the owner's alone (owner, 2026-12-28; src/videos-access.ts). `publicSplit` is what every visitor's files are built from, and
// `videosSplit` the rest. Both take their ranks from the whole library, so leaving the videos out moves no other reference.
const { isOwnerOnly } = await importTs(path.join(src, 'inspiration-sections.ts'));
await importTs(path.join(src, 'videos-section.ts'));// the section's own words, for its quick-jump tags
export const publicItems = items => items.filter(r => !isOwnerOnly(r));
export const publicSplit = (lib, sectionOf, options = {}) => splitReferences(publicItems(lib.items), sectionOf, { ...lib, ranks: rankLibrary(lib.items, sectionOf, readScores()), ...options });
export const videosSplit = (lib, sectionOf) => splitReferences(lib.items.filter(isOwnerOnly), sectionOf, { ...lib, ranks: rankLibrary(lib.items, sectionOf, readScores()) });
// Keep the publisher's raw metadata and original image URL in link-previews.json for
// maintenance. The UI uses only the local picture, its dimensions and the caption dates.
const displayPreviews = previews => Object.fromEntries(Object.entries(previews).map(([id, { image, width, height, fetchedAt, capture }]) =>
  [id, { image, width, height, fetchedAt, capture }]));
export const moduleSource = part => `export const items=${JSON.stringify(part.items)};export const previews=${JSON.stringify(displayPreviews(part.previews))};export const media=${JSON.stringify(part.media)};`;
// A card's link preview is its picture and size; the dates are only for the detail.
const cardPreview = ({ image, width, height }) => ({ image, ...(width && height ? { width, height } : {}) });
export const cardsSource = (part, locale, summary = null) => { const leads = leadsOf(part, locale); return moduleSource({ ...part, items: part.items.map(r => cardOf(r, locale, leads.has(r))), media: Object.fromEntries(Object.entries(part.media).map(([id, m]) => [id, cardMedia(m)])), previews: Object.fromEntries(Object.entries(part.previews).map(([id, p]) => [id, cardPreview(p)])) }) + `export const summary=${JSON.stringify(summary)};`; };
// `showDrafts` is the build's (vite.config.ts): production leaves draft translations off the home's first page and counts.
export const libraryOptions = (pageOf, showDrafts) => { const onHome = r => !pageOf(r); return { onHome, listed: Object.fromEntries(Object.keys(cardLocales).map(l => [l, listedIn(l, showDrafts)])) }; };
// The site-wide search index (src/global-search.ts, GlobalSearch.tsx): one compact record per reference with the text search
// reads (names, makers, platform, reviewed facets, both languages' notes). Its own chunk, fetched when the search dialog first opens.
export async function searchIndex(items, sectionOf) {
  const { searchDoc } = await importTs(path.join(src, 'global-search.ts')), { facetVocabulary } = await importTs(path.join(src, 'reference-facets.ts'));
  const facets = JSON.parse(fs.readFileSync(path.join(src, 'reference-facets.json'), 'utf8'));
  return items.map(r => searchDoc(r, sectionOf, facets, facetVocabulary));
}
// The filter values the site-wide search lists (GlobalSearch.tsx "Filters"): each value some Inspiration reference carries, with
// its labels and how many carry it. A result opens the feed filtered by it. Videos has its own page and types, so it is not counted.
export function searchFilters(index, pageOf) {
  const counts = new Map();
  for (const r of index) if (!pageOf(r)) for (const c of r.fx ?? []) counts.set(c, (counts.get(c) ?? 0) + 1);
  return filterGroups.flatMap(g => Object.entries(g.values).flatMap(([v, label]) => { const n = counts.get(`${g.id}:${v}`); return n ? [{ code: `${g.id}:${v}`, group: g.name, label, n }] : []; }));
}
// The collection pages the site-wide search lists (GlobalSearch.tsx "Collections", review M5 2026-12-14): the ones this build
// publishes (src/collections.ts visibleCollections, as scripts/prerender.mjs decides), shaped like a guide record so the same
// matching applies: the title, then the intro. `draft: ['en']` marks one with too few references in reviewed English to have an
// English page, left out of English search where drafts are hidden.
export const searchCollections = (items, facets, showDrafts) => { const english = new Set(visibleCollections(facets, items.filter(listedIn('en', false)), false).map(c => c.slug)); return visibleCollections(facets, items, showDrafts).map(c => {
  const draft = english.has(c.slug) ? [] : ['en'];
  return { href: `/collections/${c.slug}`, title: c.title, answer: c.intro, sections: [], ...(draft.length ? { draft } : {}) };
}); };
// The collections each reference is in, per language, for its detail page (src/DetailLinks.tsx): only what that language publishes.
export const collectionMemberships = (items, facets, showDrafts) => Object.fromEntries(Object.keys(cardLocales).map(l => [l, memberships(visibleCollections(facets, items.filter(listedIn(l, showDrafts)), showDrafts), l)]));
// The collections index page (src/CollectionsIndex.tsx), per language: each collection it publishes with its count and cover, and the
// decision topics. A cover's work comes as a card with its focus line in both languages; its picture and size are chosen here once.
export function collectionIndex({ items, previews, media }, rows, facets, showDrafts) {
  const byId = new Map(items.map(r => [r.id, r])), picture = id => pictureFor(byId.get(id), media[id], previews[id]), covered = new Set();
  const pages = Object.fromEntries(Object.keys(cardLocales).map(l => {
    const list = visibleCollections(facets, rows.filter(listedIn(l, showDrafts)), showDrafts), { covers } = pickCovers(list, id => picture(id).src);
    for (const id of covers.values()) covered.add(id);
    return [l, { list: list.map(c => { const cover = covers.get(c.slug); return { slug: c.slug, title: c.title[l], count: c.items.length, ...(c.ready ? {} : { draft: true }), ...(cover ? { cover, picture: picture(cover) } : {}) }; }),
      topics: decisionTopics.flatMap(tp => { const draft = tp.status !== 'ready' || !listedIn(l, false)(tp); return draft && !showDrafts ? [] : [{ slug: tp.slug, title: tp.title[l], ...(draft ? { draft: true } : {}) }]; }) }]; }));
  const ids = [...covered], pick = (from, fn) => Object.fromEntries(ids.flatMap(id => from[id] ? [[id, fn(from[id])]] : []));
  // An author-permission record is drawn whole (its media and its alt text); any other as the home's cards are.
  const record = r => r.source === 'permission' ? r : { ...Object.fromEntries(['id', 'name', 'category', 'tag', 'source', 'kind', 'official'].flatMap(k => r[k] === undefined ? [] : [[k, r[k]]])), ...cardOf(r, 'zh'), focus: Object.fromEntries(Object.entries(r.focus).map(([l, text]) => [l, cardFocus(text)])) };
  return { records: Object.fromEntries(ids.map(id => [id, record(byId.get(id))])), previews: pick(previews, cardPreview), media: pick(media, cardMedia), ...pages };
}
// What the collection pages list from: the index and the published authorized submissions (src/reference-library.ts withIndex).
export const publishedRows = (index, registry = readRegistry()) => [...index, ...registry.filter(r => r.status === 'published')];
// The quick-jump wheel's sections, tags and counts, per language (src/quick-jump-data.ts): the same rows, collections, articles and
// releases its pages list. The skills page is JSX, so its entries are counted in its source.
export async function quickJump(index, facets, showDrafts) {
  const { jumpSections } = await importTs(path.join(src, 'quick-jump-data.ts')), { docsArticles } = await importTs(path.join(src, 'docs-articles.ts')), { guides } = await importTs(path.join(src, 'guides-content.ts')), { parseChangelog } = await importTs(path.join(src, 'changelog.ts'));
  const page = fs.readFileSync(path.join(src, 'SkillsPage.tsx'), 'utf8'), skills = page.slice(page.indexOf('export const skills')).match(/^  \{ id: '/gm)?.length ?? 0;
  if (!skills) throw new Error('quickJump: no skills found in SkillsPage.tsx');
  const versions = parseChangelog(fs.readFileSync(path.join(src, '../../CHANGELOG.md'), 'utf8')).filter(r => r.date).length;
  return Object.fromEntries(Object.keys(cardLocales).map(l => { const shown = listedIn(l, showDrafts), rows = publishedRows(index).filter(shown);
    return [l, jumpSections({ rows, collections: visibleCollections(facets, rows, showDrafts), docs: docsArticles.filter(shown).length, guides: guides.filter(shown).length, skills, versions }, l)]; }));
}
export function inspirationPlugin({ showDrafts = true } = {}) {
  let cache;
  const data = async () => cache ??= (async () => { const { sectionOf, pageOf } = await importTs(path.join(src, 'inspiration-sections.ts')); const lib = localise(readLibrary()), options = libraryOptions(pageOf, showDrafts), split = publicSplit(lib, sectionOf, options);
    const summaries = Object.fromEntries(Object.keys(cardLocales).map(l => [l, homeSummary(split.index, split.firsts[l], sectionOf, r => options.onHome(r) && options.listed[l](r))]));
    return { ...split, summaries, topics: lib.topics, items: publicItems(lib.items), lib, facets: lib.facets, sectionOf, pageOf }; })();
  return {
    name: 'variant-inspiration-split',
    resolveId(id) { if (id.startsWith(prefix)) return '\0' + id; },
    watchChange(file) { if (libraryFiles.includes(file)) cache = undefined; },
    async load(id, options) {
      if (!id.startsWith(resolved)) return;
      for (const f of libraryFiles) this.addWatchFile(f);
      const what = id.slice(resolved.length), s = await data();
      // `home` is in every page's script; `rows`, the index, is its own chunk in the browser and part of `home` in the SSR build.
      if (what === 'home') return homeSource(s.index.length, s.topics, options?.ssr);
      if (what === 'rows') return indexSource(s.index);
      if (what === 'search') return `export const docs=${JSON.stringify(await searchIndex(s.items, s.sectionOf))};export const filters=${JSON.stringify(searchFilters(s.index, s.pageOf))};export const collections=${JSON.stringify(searchCollections(s.items, s.facets, showDrafts))};`;
      if (what === 'collections') return `export const memberships=${JSON.stringify(collectionMemberships(publishedRows(s.index), s.facets, showDrafts))};`;
      if (what === 'collection-index') return `export const index=${JSON.stringify(collectionIndex({ ...s.lib, items: publishedRows(s.items) }, publishedRows(s.index), s.facets, showDrafts))};`;
      if (what === 'jump') return `export const sections=${JSON.stringify(await quickJump(s.index, s.facets, showDrafts))};`;
      // Asked for only after the owner check (src/videos-access.ts): everything the public files leave out. `whole` is the full index.
      if (what === 'videos') { const v = videosSplit(s.lib, s.sectionOf), whole = splitReferences(s.lib.items, s.sectionOf, s.lib).index;
        return indexSource(v.index) + moduleSource(v.all) + Object.entries({ at: s.lib.items.flatMap((r, i) => isOwnerOnly(r) ? [i] : []), docs: await searchIndex(v.all.items, s.sectionOf), jump: await quickJump(whole, s.facets, showDrafts),
          memberships: collectionMemberships(publishedRows(whole), s.facets, showDrafts), collectionIndex: collectionIndex({ ...s.lib, items: publishedRows(s.lib.items) }, publishedRows(whole), s.facets, showDrafts) }).map(([k, value]) => `export const ${k}=${JSON.stringify(value)};`).join(''); }
      // The browser starts with no full record: the home's first page comes as cards (`cards`), the rest per section.
      if (what === 'initial') return moduleSource(options?.ssr ? s.all : empty);
      if (what === 'cards') return `export const loadCards=l=>({${Object.keys(cardLocales).map(l => `${JSON.stringify(l)}:()=>import(${JSON.stringify(`${prefix}cards-${l}`)})`).join(',')}})[l]?.()??Promise.resolve(${JSON.stringify(empty)});`;
      // A language's cards carry its home summary too; the SSR build has the whole index instead.
      if (what.startsWith('cards-')) { const l = what.slice(6); return options?.ssr ? cardsSource(empty, l) : cardsSource(s.firsts[l] ?? empty, l, s.summaries[l] ?? null); }
      // `first` is the first page's full records, for a card opened before its section is here; sections are named by id.
      if (what === 'loader') return `export const loadSection=id=>({${[...Object.keys(s.sections), 'first'].map(k => `${JSON.stringify(k)}:()=>import(${JSON.stringify(prefix + (k === 'first' ? k : `section-${k}`))})`).join(',')}})[id]?.()??Promise.resolve(${JSON.stringify(empty)});`;
      if (what === 'first') return moduleSource(s.first);
      if (what.startsWith('section-')) return moduleSource(s.sections[what.slice(8)] ?? empty);
      throw new Error(`Unknown module ${id}`);
    },
  };
}
