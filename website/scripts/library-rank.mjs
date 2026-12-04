// Build-time inputs of the default "Curated" order (owner, 2026-12-04; src/curated-order.ts does the ordering). Each published
// reference gets a `rank`: its library score (a percentage of the rubric's maximum) as a percentile among the scored
// references of its section, so sections compete on equal terms (websites score higher on their rubric than design in
// motion does; on raw scores page 1 was two-thirds websites), plus a freshness boost, in tenths of a point; and the `by` (author) and `gallery` keys the order spreads out, as small numbers,
// only where two or more references share one. Only these three small fields ship in the home's light rows.
//
// Score, first found: the inbox row's `libraryScore`, the entry in content/library-scores.json, the inbox row's `screening`
// (#401, #405). A score without a total (a veto) counts as unscored when the veto is `broken` (a capture fault) and as the
// section's lowest score otherwise. Unscored references take the section median (percentile 50) until they are scored. Owner-added
// references (content/owner-picks.json, inbox rows the owner decided or sent) never rank below their section's median.
// Freshness: up to `freshBoost` points, fading to nothing over `freshDays` days, counted back from the newest reference in
// the library rather than the build date, so a rebuild of the same library gives the same order.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const contentDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../content');
export const freshBoost = 10, freshDays = 30;
const inboxFiles = dir => fs.readdirSync(dir).filter(f => /-inbox\.json$/.test(f)).sort().map(f => path.join(dir, f));
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));

// id → the score record that counts (first found, in the order above), whatever its rubric: product-UI entries carry a
// product-rubric record (owner 2026-12-04), on the same 45-point scale as design, so the percentage compares.
export function scoreRecords(dir = contentDir, rows = inboxFiles(dir).flatMap(f => json(f).candidates ?? []).filter(c => c.entry)) {
  const records = {}, put = (id, s) => { if (!records[id] && s?.max) records[id] = s; };
  for (const c of rows) put(c.entry, c.libraryScore);
  for (const [id, s] of Object.entries(json(path.join(dir, 'library-scores.json')).entries)) put(id, s);
  for (const c of rows) put(c.entry, c.screening);
  return records;
}

// id → { pct, veto } from every source, in the order above; and the ids the owner added.
export function readScores(dir = contentDir) {
  const rows = inboxFiles(dir).flatMap(f => json(f).candidates ?? []).filter(c => c.entry), owner = new Set(json(path.join(dir, 'owner-picks.json')).ids);
  const scores = Object.fromEntries(Object.entries(scoreRecords(dir, rows)).map(([id, s]) => [id, typeof s.total === 'number' ? { pct: 100 * s.total / s.max } : { veto: s.vetoes ?? [] }]));
  for (const c of rows) if (c.decidedBy === 'owner' || /^maintainer/i.test(c.query ?? '')) owner.add(c.entry);
  return { scores, owner };
}

const median = list => { const s = [...list].sort((a, b) => a - b), m = s.length >> 1; return !s.length ? 50 : s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
// A social post's author is its handle; anything else its publisher. A gallery is the host the reference was found through.
export const authorOf = r => { const p = String(r.publisher ?? '').trim(), h = p.match(/\(@([^)]+)\)/); return (h ? h[1] : p).toLowerCase() || undefined; };
export const galleryOf = r => { try { return r.via ? new URL(r.via).hostname.replace(/^www\./, '') : undefined; } catch { return undefined; } };

// A key two or more items share becomes a small number (first seen, first numbered); a key only one has is left out.
const shared = values => { const count = {}, codes = new Map(); for (const v of values) if (v) count[v] = (count[v] ?? 0) + 1; return values.map(v => !v || count[v] < 2 ? undefined : codes.get(v) ?? (codes.set(v, codes.size), codes.size - 1)); };
// id → { rank, by, gallery } for every item.
export function rankLibrary(items, sectionOf, { scores = {}, owner = new Set() } = {}) {
  const newest = Math.max(...items.map(r => Date.parse(r.addedAt)).filter(Number.isFinite)), bySection = {};
  for (const r of items) { const s = scores[r.id]; if (s?.pct !== undefined) (bySection[sectionOf(r)] ??= []).push(s.pct); }
  const all = Object.values(bySection).flat(), by = shared(items.map(authorOf)), gallery = shared(items.map(galleryOf));
  return Object.fromEntries(items.map((r, i) => {
    const list = bySection[sectionOf(r)] ?? all, mid = median(list), s = scores[r.id];
    let pct = s?.pct ?? (s?.veto && !s.veto.every(v => v === 'broken') ? Math.min(...list) : mid);
    if (owner.has(r.id)) pct = Math.max(pct, mid);
    const age = (newest - Date.parse(r.addedAt)) / 864e5, fresh = Number.isFinite(age) ? freshBoost * Math.max(0, 1 - age / freshDays) : 0;
    const at = list.length ? 100 * list.reduce((n, v) => n + (v < pct ? 1 : v === pct ? 0.5 : 0), 0) / list.length : 50;
    return [r.id, { rank: Math.round(10 * (at + fresh)), by: by[i], gallery: gallery[i] }];
  }));
}
