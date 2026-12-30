// Site-wide search (the ⌘K / Ctrl+K dialog, GlobalSearch.tsx): references and guides in one list, grouped by type. Pure
// functions only, no JSX and no imports with side effects, so the build (scripts/inspiration-split.mjs, which turns every
// reference into a `SearchDoc`) and the tests import this file directly. Everything runs in the browser over a small index
// fetched the first time the dialog opens; there is no server.
//
// Matching works in both languages on every page: a query is cut into words at spaces and punctuation, and at every switch
// between Chinese characters and Latin letters ("深色saas" is two words). Each word must be found in the record. A word is
// found as a substring, so Chinese needs no dictionary: "定价" finds "定价页". A Chinese word of three or more characters
// that is not there as a whole still counts, at lower weight, when most of its two-character pairs are ("深色网站" finds
// "深色的网站"). A single Latin letter only matches the start of a name, tag or maker, or it would match everything.
type Copy = { zh: string; en: string };
export type SearchDoc = {
  id: string; n: string; s: string; t: string;
  p?: string; by?: string[]; pl?: string; fc?: [zh: string, en: string][];
  d?: Copy; a?: Copy; x?: string;
  dr?: string[];
};
// A value of the feed's filter panel (reference-filters.ts): its code, group and labels, and how many Inspiration references carry it.
export type FilterDoc = { code: string; group: Copy; label: Copy; n: number };
export type GuideDoc = { href: string; title: Copy; answer: Copy; sections: { id: string; heading: Copy; text: Copy }[]; draft?: string[] };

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
    { text: normalize(d.n), weight: 10, key: true }, { text: join(d.t, d.p, ...(d.by ?? [])), weight: 6, key: true },
    { text: join(d.pl, ...(d.fc ?? []).flat()), weight: 5, key: false }, { text: join(d.a?.zh, d.a?.en), weight: 3, key: false },
    { text: join(d.d?.zh, d.d?.en, d.x), weight: 2, key: false },
  ]);
  return f;
};
const guideFields = (g: GuideDoc): Field[] => {
  let f = prepared.get(g);
  if (!f) prepared.set(g, f = [
    { text: join(g.title.zh, g.title.en), weight: 10, key: true }, { text: join(...g.sections.flatMap(s => [s.heading.zh, s.heading.en])), weight: 4, key: false },
    { text: join(g.answer.zh, g.answer.en), weight: 3, key: false }, { text: join(...g.sections.flatMap(s => [s.text.zh, s.text.en])), weight: 2, key: false },
  ]);
  return f;
};
const exactName = (name: string, q: string) => normalize(name).trim() === normalize(q).trim();

export type Hit<T> = { item: T; score: number };
// References ranked by score; an exact name comes first. Drafts in this language are left out where drafts are hidden.
export function searchReferences(docs: SearchDoc[], query: string, { locale = 'zh', drafts = true }: { locale?: string; drafts?: boolean } = {}): Hit<SearchDoc>[] {
  const ws = words(query);
  if (!ws.length) return [];
  const hits: Hit<SearchDoc>[] = [];
  for (const d of docs) {
    if (!drafts && d.dr?.includes(locale)) continue;
    const score = scoreFields(fieldsOf(d), ws);
    if (score) hits.push({ item: d, score: score + (exactName(d.n, query) ? 100 : 0) });
  }
  return hits.sort((a, b) => b.score - a.score);
}
export function searchGuides(list: GuideDoc[], query: string, { locale = 'zh', drafts = true }: { locale?: string; drafts?: boolean } = {}): Hit<GuideDoc>[] {
  const ws = words(query);
  if (!ws.length) return [];
  const hits: Hit<GuideDoc>[] = [];
  for (const g of list) {
    if (!drafts && g.draft?.includes(locale)) continue;
    const score = scoreFields(guideFields(g), ws);
    if (score) hits.push({ item: g, score });
  }
  return hits.sort((a, b) => b.score - a.score);
}
// The guide section a query lands in (its heading or text holds the first word), for a link straight to it.
export function sectionHit(g: GuideDoc, query: string) {
  const ws = words(query);
  return g.sections.find(s => ws.some(w => wordMatch(join(s.heading.zh, s.heading.en, s.text.zh, s.text.en), w) >= 1));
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
export function groupHits<T>(hits: Hit<T>[], groupOf: (item: T) => string, limit: number) {
  const groups = new Map<string, { id: string; best: number; total: number; hits: Hit<T>[] }>();
  for (const h of hits) {
    const id = groupOf(h.item);
    let g = groups.get(id);
    if (!g) groups.set(id, g = { id, best: h.score, total: 0, hits: [] });
    g.total++;
    if (g.hits.length < limit) g.hits.push(h);
  }
  return [...groups.values()].sort((a, b) => b.best - a.best);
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
type Rec = { id: string; name: string; category: string; tag: string; url: string; publisher?: string | null; designer?: string | null; kind?: string; official?: boolean;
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
const copy = (c: Partial<Copy> | undefined): Copy | undefined => c && (c.zh || c.en) ? { zh: c.zh ?? c.en ?? '', en: c.en ?? c.zh ?? '' } : undefined;
export function searchDoc(r: Rec, sectionOf: (r: Rec) => string, facets: Facets, vocab: Record<string, Record<string, Copy>>): SearchDoc {
  const by = [r.designer, r.post?.author, r.post?.handle && '@' + r.post.handle, r.thread?.author, r.thread?.handle && '@' + r.thread.handle, r.video?.channel, r.portfolio?.maker]
    .filter((v): v is string => Boolean(v));
  const drafts = Object.entries(r.translations ?? {}).filter(([, v]) => v?.status === 'draft').map(([l]) => l);
  const doc: SearchDoc = { id: r.id, n: r.name, s: sectionOf(r), t: r.tag, p: r.publisher && normalize(r.publisher) !== normalize(r.name) ? r.publisher : undefined, by: by.length ? [...new Set(by)] : undefined,
    pl: platformOf(r), fc: facetLabels(facets[r.id], vocab), d: copy(r.focus), a: copy(r.application), x: r.post?.text ?? r.thread?.text, dr: drafts.length ? drafts : undefined };
  return Object.fromEntries(Object.entries(doc).filter(([, v]) => v !== undefined)) as SearchDoc;
}
// Guides and docs articles as search records: the prose of every section, code blocks left out.
type GuideLike = { slug: string; base?: string; title: Copy; answer: Copy; sections: { id: string; heading: Copy; body: Copy[]; list?: Copy[]; table?: { caption: Copy; rows: Copy[][] }; note?: { label: Copy; text: Copy } }[]; translations?: Record<string, { status?: string }> };
export function guideDoc(g: GuideLike): GuideDoc {
  const draft = Object.entries(g.translations ?? {}).filter(([, v]) => v?.status === 'draft').map(([l]) => l);
  const text = (s: GuideLike['sections'][number], l: keyof Copy) => [...s.body, ...(s.list ?? []), ...(s.table ? [s.table.caption, ...s.table.rows.flat()] : []), ...(s.note ? [s.note.label, s.note.text] : [])].map(c => c[l]).join(' ');
  return { href: `${g.base ?? '/guides'}/${g.slug}`, title: g.title, answer: g.answer, sections: g.sections.map(s => ({ id: s.id, heading: s.heading, text: { zh: text(s, 'zh'), en: text(s, 'en') } })), ...(draft.length ? { draft } : {}) };
}
