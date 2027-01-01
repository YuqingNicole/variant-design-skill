// What the home opens with (docs/design-system.md 12.37), worked out when the site is built: an issue of six picks from the last three
// weeks of additions, and the 24 works that lead the grid under it. Nothing has to be written for a week: weeks come from `addedAt`,
// strength from the screening scores (library-rank.mjs), words from our notes. The newest `addedAt` stands for today, as it does there,
// so a rebuild of the same library gives the same page. content/issue.json holds what only a person can say.
import fs from 'node:fs';
import path from 'node:path';
import { coverOf } from './cover-crop.mjs';
import { authorOf, contentDir, readScores } from './library-rank.mjs';

export const picks = 6, leadWorks = 24, weeksBack = 3;
const day = 864e5, china = 8 * 36e5, monday = 4 * day;// 1970-01-05, the first Monday; weeks are China's, where the library is kept
const weekOf = at => Math.floor((Date.parse(at) + china - monday) / (7 * day)), startOf = week => week * 7 * day + monday;
const isoDay = time => new Date(time).toISOString().slice(0, 10);
export const readIssue = (dir = contentDir) => JSON.parse(fs.readFileSync(path.join(dir, 'issue.json'), 'utf8'));

// Strongest first, then a greedy spread: each place goes to the first work that breaks no rule; the last rules give way first.
export function spread(list, size, rules) {
  const left = [...list], out = [];
  while (left.length && out.length < size) { let at = -1; for (let n = rules.length; at < 0; n--) at = left.findIndex(r => rules.slice(0, n).every(ok => ok(r, out))); out.push(left.splice(at, 1)[0]); }
  return out;
}
const once = key => (r, out) => { const v = key(r); return v === undefined || !out.some(x => key(x) === v); };

// `rows` are the records the home lists in this language, with their `crop`; `lib` is the whole library (the first week, the covers).
// `no` keeps a language on an issue another one settled, so both show the same number.
export function homeFront(rows, lib, sectionOf, locale, { scores, owner } = readScores(), { wordmarks = [], notes = {} } = readIssue(), no) {
  // An unscored or owner-added work counts as 80%, about the middle. A cover that stands whole on the card's ground fills about half of
  // the frame, so an equally strong work whose picture fills it goes first.
  const strength = r => { const s = scores[r.id], pct = s?.pct ?? (s?.veto ? 0 : 80); return (owner.has(r.id) ? Math.max(pct, 80) : pct) - (r.crop === 'whole' ? 4 : 0); };
  const strongest = rows.filter(r => coverOf(r, lib)).sort((a, b) => strength(b) - strength(a) || Date.parse(b.addedAt) - Date.parse(a.addedAt) || (a.id < b.id ? -1 : 1));
  const mixed = (r, out) => out.length < 2 || !out.slice(-2).every(x => sectionOf(x) === sectionOf(r)), first = Math.min(...lib.items.map(r => weekOf(r.addedAt)));
  const choose = week => spread(strongest.filter(r => { const w = weekOf(r.addedAt); return w <= week && w > week - weeksBack && !wordmarks.includes(r.id); }), picks, [once(r => r.tag), once(authorOf), mixed]);
  // The issue is the newest week that brought a pick, so its number moves only when what it shows does. Numbers count calendar weeks from
  // the library's first entry.
  const weeks = [...new Set(rows.map(r => weekOf(r.addedAt)))].sort((a, b) => b - a), week = no ? first + no - 1 : weeks.find(w => { const list = choose(w); return list.length === picks && list.some(r => weekOf(r.addedAt) === w); }) ?? weeks[0];
  const ids = choose(week).map(r => r.id), newest = Math.max(...rows.filter(r => weekOf(r.addedAt) <= week).map(r => Date.parse(r.addedAt))), note = notes[week - first + 1]?.[locale];
  const lead = spread(strongest.filter(r => !ids.includes(r.id)), leadWorks, [(r, out) => out.length >= 6 || r.crop !== 'whole', once(authorOf), mixed, (r, out) => !out.slice(-3).some(x => x.tag === r.tag), (r, out) => out.filter(x => x.tag === r.tag).length < 4]).map(r => r.id);
  return { ids, lead, no: week - first + 1, from: isoDay(startOf(week - weeksBack + 1)), to: isoDay(newest + china), ...(note ? { note } : {}) };
}
