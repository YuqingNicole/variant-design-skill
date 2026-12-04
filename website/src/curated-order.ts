// The default "Curated" order of the library (owner, 2026-12-04): rows by their build-time `rank` (scripts/library-rank.mjs:
// library score as a percentage of the rubric, a neutral prior for the unscored, a small freshness boost), then spread out so
// no more than two cards in a row share a section, tag, author or gallery. Deterministic, so the prerender and every visit
// see the same order. Plain functions only: the browser, the split plugin, the prerender and the tests all import this file.
export type Ranked = { id: string; tag: string; category: string; kind?: string; addedAt: string; rank?: number; by?: number | string; gallery?: number | string };
type Key = (r: Ranked) => number | string | undefined;
// How many cards in a row may share each key. An author is never shown twice in a row when anything else can go there.
export const runLimits = { section: 2, tag: 2, by: 1, gallery: 2 } as const;

const median = (list: number[]) => { if (!list.length) return 0; const s = [...list].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };
// Highest rank first; newer first on a tie, then id, so the order never depends on the input order. A row without a rank
// (a reference added outside the split, such as an authorized submission) takes the list's median.
export function byRank<T extends Ranked>(rows: T[]): T[] {
  const mid = median(rows.flatMap(r => typeof r.rank === 'number' ? [r.rank] : [])), rank = (r: T) => r.rank ?? mid;
  return [...rows].sort((a, b) => rank(b) - rank(a) || Date.parse(b.addedAt) - Date.parse(a.addedAt) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
// Greedy: each place goes to the highest-ranked remaining row that does not extend a run past its limit; when every row
// would, the one that breaks the fewest limits (the highest-ranked among them) takes it.
export function diversify<T extends Ranked>(rows: T[], sectionOf: (r: T) => string, limits: Partial<Record<keyof typeof runLimits, number>> = runLimits): T[] {
  const keys = (Object.entries(limits) as [keyof typeof runLimits, number][]).map(([k, n]): [Key, number] => [k === 'section' ? r => sectionOf(r as T) : k === 'tag' ? r => r.tag.toLowerCase() : r => (r as Ranked)[k], n]);
  const left = [...rows], out: T[] = [];
  const breaks = (r: T) => { let n = 0; for (const [key, limit] of keys) { const v = key(r); if (v === undefined || v === '' || out.length < limit) continue; let run = true; for (let i = out.length - limit; i < out.length; i++) if (key(out[i]) !== v) { run = false; break; } if (run) n++; } return n; };
  while (left.length) {
    let pick = 0, best = Infinity;
    for (let i = 0; i < left.length && best; i++) { const n = breaks(left[i]); if (n < best) { best = n; pick = i; } }
    out.push(left.splice(pick, 1)[0]);
  }
  return out;
}
export const curatedOrder = <T extends Ranked>(rows: T[], sectionOf: (r: T) => string) => diversify(byRank(rows), sectionOf);
