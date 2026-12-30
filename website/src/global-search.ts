// Site-wide search (the ⌘K / Ctrl+K dialog, GlobalSearch.tsx): references and guides in one list, grouped by type. Pure
// functions only, no JSX and no imports with side effects, so the build (scripts/inspiration-split.mjs, which turns every
// reference into a `SearchDoc`) and the tests import this file directly. Everything runs in the browser; there is no server.
//
// The index is one language's and comes in two steps (audit item M3, global-search-index.ts): the names (what a thing is called, who made
// it, how it is filed) and then the notes and article text. A record without its notes is searched by the rest, so the first results need
// only the small step; `keepShown` adds what the notes find without moving what is already on screen.
//
// The labels of reviewed facets and of filters come in both languages, so "深色" and "dark" both work on every page; notes and
// articles are searched in the page's language. A query is cut into words at spaces and punctuation, and at every switch
// between Chinese characters and Latin letters ("深色saas" is two words). Each word must be found in the record. A word is
// found as a substring, so Chinese needs no dictionary: "定价" finds "定价页". A Chinese word of three or more characters
// that is not there as a whole still counts, at lower weight, when most of its two-character pairs are ("深色网站" finds
// "深色的网站"). A single Latin letter only matches the start of a name, tag or maker, or it would match everything.
type Copy = { zh: string; en: string };
export type SearchDoc = {
  id: string; n: string; z?: string; s: string; t: string;
  p?: string; by?: string[]; pl?: string; fc?: [zh: string, en: string][];
  d?: string; a?: string; x?: string;// the notes, in the index's language, and a post's own words: the second step
};
// A value of the feed's filter panel (reference-filters.ts): its code, group and labels, and how many Inspiration references carry it.
export type FilterDoc = { code: string; group: Copy; label: Copy; n: number };
export type GuideDoc = { href: string; title: string; answer?: string; sections: { id: string; heading: string; text?: string }[] };
export type SearchIndex = { docs: SearchDoc[]; guides: GuideDoc[]; collections: GuideDoc[]; filters: FilterDoc[] };

const cjk = /[㐀-鿿豈-﫿]/;
export const normalize = (s: string) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
// Words of the query: split at spaces and punctuation, then between Chinese and non-Chinese runs; repeats dropped.
export function words(query: string) {
  const out: string[] = [];
  for (const part of normalize(query).split(/[\s,，、。;；:：!?！？"'“”‘’()（）[\]【】{}<>《》|/\\]+/))
    for (const run of part.match(/[㐀-鿿豈-﫿]+|[^㐀-鿿豈-﫿]+/g) ?? []) {
      const w = run.replace(/^[-_.·]+|[-_.·]+$/g, '');
      if (w && !out.includes(w)) out.push(w);
    }
  return out;
}
const pairs = (w: string) => Array.from({ length: w.length - 1 }, (_, i) => w.slice(i, i + 2));
// How well one word matches one normalised text: 1 found whole (1.2 at the start of a word), 0.5 by most of its pairs, else 0.
export function wordMatch(text: string, word: string, startOnly = false) {
  if (!text) return 0;
  const at = text.indexOf(word);
  if (at >= 0) {
    const start = at === 0 || !/[\p{L}\p{N}]/u.test(text[at - 1]);
    if (startOnly && !start) { const re = new RegExp(`(^|[^\\p{L}\\p{N}])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'u'); return re.test(text) ? 1.2 : 0; }
    return start ? 1.2 : 1;
  }
  if (cjk.test(word) && word.length >= 3) { const p = pairs(word); return p.filter(x => text.includes(x)).length / p.length >= 0.66 ? 0.5 : 0; }
  return 0;
}
// A field's weight: what the thing is called counts most, then who made it and how it is filed, then our notes about it.
type Field = { text: string; weight: number; key: boolean };
const join = (...v: (string | undefined)[]) => normalize(v.filter(Boolean).join(' \u0001 '));
// Score of a record over its fields, or 0 when some word is found nowhere (every word must match).
export function scoreFields(fields: Field[], ws: string[]) {
  let total = 0;
  for (const w of ws) {
    const short = w.length === 1 && !cjk.test(w);
    let best = 0;
    for (const f of fields) { if (short && !f.key) continue; const m = wordMatch(f.text, w, short); if (m * f.weight > best) best = m * f.weight; }
    if (!best) return 0;
    total += best;
  }
  return total;
}
const prepared = new WeakMap<object, Field[]>();
const fieldsOf = (d: SearchDoc): Field[] => {
  let f = prepared.get(d);
  if (!f) prepared.set(d, f = [
    { text: d.z ? join(d.n, d.z) : normalize(d.n), weight: 10, key: true }, { text: join(d.t, d.p, ...(d.by ?? [])), weight: 6, key: true },
    { text: join(d.pl, ...(d.fc ?? []).flat()), weight: 5, key: false }, { text: join(d.a?.zh, d.a?.en), weight: 3, key: false },
    { text: join(d.d?.zh, d.d?.en, d.x), weight: 2, key: false },
  ]);
  return f;
};
const guideFields = (g: GuideDoc): Field[] => {
  let f = prepared.get(g);
  if (!f) prepared.set(g, f = [
    { text: join(g.title), weight: 10, key: true }, { text: join(...g.sections.map(s => s.heading)), weight: 4, key: false },
    { text: join(g.answer), weight: 3, key: false }, { text: join(...g.sections.map(s => s.text)), weight: 2, key: false },
  ]);
  return f;
};
const exactName = (name: string, q: string) => normalize(name).trim() === normalize(q).trim();

export type Hit<T> = { item: T; score: number };
// References ranked by score; an exact name comes first.
export function searchReferences(docs: SearchDoc[], query: string): Hit<SearchDoc>[] {
  const ws = words(query);
  if (!ws.length) return [];
  const hits: Hit<SearchDoc>[] = [];
  for (const d of docs) {
    const score = scoreFields(fieldsOf(d), ws);
    if (score) hits.push({ item: d, score: score + (exactName(d.n, query) || d.z && exactName(d.z, query) ? 100 : 0) });
  }
  return hits.sort((a, b) => b.score - a.score);
}
export function searchGuides(list: GuideDoc[], query: string): Hit<GuideDoc>[] {
  const ws = words(query);
  if (!ws.length) return [];
  const hits: Hit<GuideDoc>[] = [];
  for (const g of list) {
    const score = scoreFields(guideFields(g), ws);
    if (score) hits.push({ item: g, score });
  }
  return hits.sort((a, b) => b.score - a.score);
}
// The guide section a query lands in (its heading or text holds the first word), for a link straight to it.
export function sectionHit(g: GuideDoc, query: string) {
  const ws = words(query);
  return g.sections.find(s => ws.some(w => wordMatch(join(s.heading, s.text), w) >= 1));
}

// Filter values whose name (or group name) holds every word of the query, so "深色" or "pricing table" offers the filtered feed.
const filterFields = (f: FilterDoc): Field[] => {
  let out = prepared.get(f);
  if (!out) prepared.set(f, out = [{ text: join(f.label.zh, f.label.en), weight: 10, key: true }, { text: join(f.group.zh, f.group.en), weight: 3, key: false }]);
  return out;
};
export function searchFilterValues(list: FilterDoc[], query: string): Hit<FilterDoc>[] {
  const ws = words(query);
  if (!ws.length) return [];
  const hits: Hit<FilterDoc>[] = [];
  for (const f of list) { const score = scoreFields(filterFields(f), ws); if (score) hits.push({ item: f, score: score + Math.min(f.n, 50) / 100 }); }
  return hits.sort((a, b) => b.score - a.score);
}

// Groups in the order their best result ranks, each cut to `limit`; `total` keeps the full count.
export type Group<T> = { id: string; best: number; total: number; hits: Hit<T>[]; rest?: boolean };
export function groupHits<T>(hits: Hit<T>[], groupOf: (item: T) => string, limit: number): Group<T>[] {
  const groups = new Map<string, Group<T>>();
  for (const h of hits) {
    const id = groupOf(h.item);
    let g = groups.get(id);
    if (!g) groups.set(id, g = { id, best: h.score, total: 0, hits: [] });
    g.total++;
    if (g.hits.length < limit) g.hits.push(h);
  }
  return [...groups.values()].sort((a, b) => b.best - a.best);
}
// The groups for a query that was on screen when the notes arrived: `shown`, found by names alone, keep their places and rows, and what the
// notes add comes below them: the groups that are new, and for a group that had room a second part (`rest`). The next query is ranked whole.
// A group's `total` is what the notes make it, also where it stands.
export function keepShown<T>(shown: Group<T>[], full: Group<T>[], limit: number, keyOf: (item: T) => string): Group<T>[] {
  const had = new Map(shown.map(g => [g.id, g])), whole = new Map(full.map(g => [g.id, g]));
  return [...shown.map(g => ({ ...g, total: Math.max(g.total, whole.get(g.id)?.total ?? 0) })), ...full.flatMap((g): Group<T>[] => {
    const first = had.get(g.id); if (!first) return [g];
    const keys = new Set(first.hits.map(h => keyOf(h.item)));
    return first.total > limit || g.total <= first.total ? [] : [{ ...g, rest: true, hits: g.hits.filter(h => !keys.has(keyOf(h.item))).slice(0, limit - first.hits.length) }];
  })];
}

// The facet labels holding one of the query's words, so a result found by its style or pattern says so.
export const facetHits = (d: SearchDoc, query: string, locale: string) => { const ws = words(query); return (d.fc ?? []).filter(pair => ws.some(w => pair.some(f => normalize(f).includes(w)))).map(([zh, en]) => locale === 'zh' ? zh : en); };
// `normalize` one UTF-16 unit at a time, keeping the length, so an index into the result is an index into `text`.
const sameLength = (text: string) => text.split('').map(ch => { const n = normalize(ch); return n.length === 1 ? n : ch; }).join('');
// A short excerpt of `text` around the first word it contains, at most `size` characters, with ellipses where it was cut.
export function excerpt(text: string, query: string, size = 90) {
  const lower = sameLength(text), ws = words(query);
  const at = Math.min(...ws.map(w => lower.indexOf(w)).filter(i => i >= 0), Infinity);
  if (at === Infinity) return text.length > size ? text.slice(0, size - 1).trimEnd() + '…' : text;
  const from = Math.max(0, Math.min(at - Math.floor(size / 3), text.length - size));
  return (from > 0 ? '…' : '') + text.slice(from, from + size).trim() + (from + size < text.length ? '…' : '');
}
// The parts of `text` to mark for the query's words, as alternating [plain, marked, plain, …] strings.
export function marks(text: string, query: string): string[] {
  const lower = sameLength(text);
  const ws = words(query).filter(w => w.length > 1 || cjk.test(w)), on = new Array<boolean>(text.length).fill(false);
  for (const w of ws) for (let i = lower.indexOf(w); i >= 0; i = lower.indexOf(w, i + w.length)) on.fill(true, i, i + w.length);
  const out: string[] = [];
  let cur = '', state = false;
  for (let i = 0; i < text.length; i++) { if (on[i] !== state) { out.push(cur); cur = ''; state = on[i]; } cur += text[i]; }
  out.push(cur);
  return out;
}

// --- Build time: one compact record per reference (scripts/inspiration-split.mjs serves them as `virtual:inspiration/search`).
type Rec = { id: string; name: string; titleZh?: string; category: string; tag: string; url: string; publisher?: string | null; designer?: string | null; kind?: string; official?: boolean;
  focus?: Partial<Copy>; application?: Partial<Copy>; translations?: Record<string, { status?: string }>;
  post?: { author?: string; handle?: string; text?: string }; thread?: { author?: string; handle?: string; text?: string };
  video?: { platform?: string; channel?: string }; portfolio?: { platform?: string; maker?: string } };
type Facets = Record<string, { status?: string } & Record<string, unknown>>;
const platformNames: Record<string, string> = { youtube: 'YouTube', vimeo: 'Vimeo', bilibili: 'Bilibili 哔哩哔哩', douyin: 'Douyin 抖音', tiktok: 'TikTok', instagram: 'Instagram',
  xiaohongshu: 'Xiaohongshu 小红书 RED', dribbble: 'Dribbble', behance: 'Behance', 'figma-community': 'Figma Community' };
// Where the work is published: the post's or video's platform, else the site's own address without "www.".
export function platformOf(r: Rec) {
  if (r.post) return 'X Twitter';
  if (r.thread) return 'Threads';
  const p = r.video?.platform ?? r.portfolio?.platform;
  if (p) return platformNames[p] ?? p;
  try { return new URL(r.url).hostname.replace(/^www\./, ''); } catch { return undefined; }
}
const facetLabels = (f: Facets[string] | undefined, vocab: Record<string, Record<string, Copy>>) => {
  if (!f || f.status !== 'reviewed') return undefined;// only values someone checked (reference-facets.ts)
  const labels = Object.entries(vocab).flatMap(([facet, words]) => { const v = f[facet]; return (Array.isArray(v) ? v : v ? [v] : []).flatMap(x => words[x as string] ? [[words[x as string].zh, words[x as string].en] as [string, string]] : []); });
  return labels.length ? labels : undefined;
};
// The text a page in `l` shows: its own language's, else the other.
const shownIn = (c: Partial<Copy> | undefined, l: keyof Copy) => c?.[l] || c?.zh || c?.en || undefined;
export function searchDoc(r: Rec, locale: keyof Copy, sectionOf: (r: Rec) => string, facets: Facets, vocab: Record<string, Record<string, Copy>>): SearchDoc {
  const by = [r.designer, r.post?.author, r.post?.handle && '@' + r.post.handle, r.thread?.author, r.thread?.handle && '@' + r.thread.handle, r.video?.channel, r.portfolio?.maker]
    .filter((v): v is string => Boolean(v));
  const drafts = Object.entries(r.translations ?? {}).filter(([, v]) => v?.status === 'draft').map(([l]) => l);
  const doc: SearchDoc = { id: r.id, n: r.name, z: r.titleZh, s: sectionOf(r), t: r.tag, p: r.publisher && normalize(r.publisher) !== normalize(r.name) ? r.publisher : undefined, by: by.length ? [...new Set(by)] : undefined,
    pl: platformOf(r), fc: facetLabels(facets[r.id], vocab), d: copy(r.focus), a: copy(r.application), x: r.post?.text ?? r.thread?.text, dr: drafts.length ? drafts : undefined };
  return Object.fromEntries(Object.entries(doc).filter(([, v]) => v !== undefined)) as SearchDoc;
}
// Guides and docs articles as search records: the prose of every section, code blocks left out.
type GuideLike = { slug: string; base?: string; title: Copy; answer: Copy; sections: { id: string; heading: Copy; body: Copy[]; list?: Copy[]; table?: { caption: Copy; rows: Copy[][] }; note?: { label: Copy; text: Copy } }[] };
export function guideDoc(g: GuideLike, l: keyof Copy): GuideDoc {
  const text = (s: GuideLike['sections'][number]) => [...s.body, ...(s.list ?? []), ...(s.table ? [s.table.caption, ...s.table.rows.flat()] : []), ...(s.note ? [s.note.label, s.note.text] : [])].map(c => c[l]).join(' ');
  return { href: `${g.base ?? '/guides'}/${g.slug}`, title: g.title[l], answer: g.answer[l], sections: g.sections.map(s => ({ id: s.id, heading: s.heading[l], text: text(s) })) };
}
// The files of one language's index. The first is `names`: the references as columns, facet labels as numbers into one list, and the titles
// and headings of articles and collections. Then `notes`, a file per section, so a search inside one reads only its own, and `articles`,
// the text of articles and collections; each is in the order of the first.
const nameKeys = ['id', 'n', 's', 't', 'p', 'by', 'pl'] as const, noteKeys = ['d', 'a', 'x'] as const;
type Titles = [href: string, title: string, sections: [id: string, heading: string][]][];
type Texts = [answer: string, sections: string[]][];
export type NamesFile = { refs: unknown[][]; labels: [zh: string, en: string][]; fc: number[][]; guides: Titles; collections: Titles; filters: FilterDoc[] };
export type NotesFile = (string | 0)[][];
export type ArticlesFile = { guides: Texts; collections: Texts };
export function packIndex({ docs, guides, collections, filters }: SearchIndex): { names: NamesFile; notes: Record<string, NotesFile>; articles: ArticlesFile } {
  const labels: [string, string][] = [], at = new Map<string, number>();
  const fc = docs.map(d => (d.fc ?? []).map(pair => { const key = pair.join('|'); let i = at.get(key); if (i === undefined) { at.set(key, i = labels.length); labels.push(pair); } return i; }));
  const titles = (list: GuideDoc[]): Titles => list.map(g => [g.href, g.title, g.sections.map(s => [s.id, s.heading])]), texts = (list: GuideDoc[]): Texts => list.map(g => [g.answer ?? '', g.sections.map(s => s.text ?? '')]);
  return { names: { refs: nameKeys.map(k => docs.map(d => d[k] ?? 0)), labels, fc, guides: titles(guides), collections: titles(collections), filters },
    notes: Object.fromEntries([...new Set(docs.map(d => d.s))].map(s => [s, noteKeys.map(k => docs.filter(d => d.s === s).map(d => d[k] ?? 0))])), articles: { guides: texts(guides), collections: texts(collections) } };
}
export function readNames(f: NamesFile): SearchIndex {
  const guides = (list: Titles): GuideDoc[] => list.map(([href, title, sections]) => ({ href, title, sections: sections.map(([id, heading]) => ({ id, heading })) }));
  return { docs: f.fc.map((fc, i) => { const d = Object.fromEntries(nameKeys.flatMap((k, j) => f.refs[j][i] ? [[k, f.refs[j][i]]] : [])) as SearchDoc; if (fc.length) d.fc = fc.map(n => f.labels[n]); return d; }), guides: guides(f.guides), collections: guides(f.collections), filters: f.filters };
}
// New records, so nothing prepared for the names alone is searched again as if it were whole. A section without its notes stays as it is.
export function addNotes(names: SearchIndex, notes: Record<string, NotesFile>, articles?: ArticlesFile): SearchIndex {
  const at: Record<string, number> = {};
  const guides = (list: GuideDoc[], texts: Texts) => list.map((g, i) => ({ ...g, answer: texts[i][0], sections: g.sections.map((s, j) => ({ ...s, text: texts[i][1][j] })) }));
  return { docs: names.docs.map(d => { const f = notes[d.s]; if (!f) return d; const i = at[d.s] = (at[d.s] ?? -1) + 1; return { ...d, ...Object.fromEntries(noteKeys.flatMap((k, j) => f[j][i] ? [[k, f[j][i]]] : [])) }; }),
    guides: articles ? guides(names.guides, articles.guides) : names.guides, collections: articles ? guides(names.collections, articles.collections) : names.collections, filters: names.filters };
}
// A search inside a feed (page-search.ts) finds the query as it was typed, in any one field.
const plain = new WeakMap<SearchDoc, string>();
export function holds(d: SearchDoc, query: string) {
  let text = plain.get(d);
  if (text === undefined) plain.set(d, text = [d.n, d.t, d.p, ...(d.by ?? []), ...(d.fc ?? []).flat(), d.d, d.a, d.x].filter(Boolean).join('\n').toLowerCase());
  return text.includes(query.trim().toLowerCase());
}
