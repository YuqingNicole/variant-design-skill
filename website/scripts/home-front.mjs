// What the home opens with (docs/design-system.md 12.38), worked out when the site is built: an issue of six picks from the last three
// weeks of additions, and the 24 works that lead the grid under it. Nothing has to be written for a week: weeks come from `addedAt`,
// scores from the screening (library-rank.mjs), words from our notes. The newest `addedAt` stands for today, as it does there,
// so a rebuild of the same library gives the same page. content/issue.json holds what only a person can say.
//
// The order of both lists (owner, 2027-01-02):
//  0. Never in front (`keptBack`): personal sites and portfolios, ordinary product pages (pricing, changelog, a product's sales page),
//     covers that are only a wordmark, official products, the owner's videos, anything a screening vetoed (broken included). They stay in
//     the library, its collections and the grid further down. Being the owner's pick does not lift this.
//  1. The owner's own picks (owner-picks.json, inbox rows the owner decided or sent).
//  2. Design and motion work posted on X.
//  3. Studio sites and everything else.
// Inside a tier: higher score, then newer. An unscored work counts as 80%, about the middle.
// The spread may take a lower tier first only for its hard rules: nobody twice, one work per tag in the issue, at least three of the six
// from X, no more than three works of one section in a row in the lead. Everything else about the spread only reorders inside a tier.
import fs from 'node:fs';
import path from 'node:path';
import { coverOf } from './cover-crop.mjs';
import { authorOf, contentDir, readScores } from './library-rank.mjs';

export const picks = 6, leadWorks = 24, weeksBack = 3, fromX = 3, run = 3;
const day = 864e5, china = 8 * 36e5, monday = 4 * day;// 1970-01-05, the first Monday; weeks are China's, where the library is kept
const weekOf = at => Math.floor((Date.parse(at) + china - monday) / (7 * day)), startOf = week => week * 7 * day + monday;
const isoDay = time => new Date(time).toISOString().slice(0, 10);
export const readIssue = (dir = contentDir) => JSON.parse(fs.readFileSync(path.join(dir, 'issue.json'), 'utf8'));

// Tags that always mean a product page, and those that usually do: a site with one of these added after the last time somebody judged the
// list by eye (issue.json `judged`) waits for that, unless the owner picked it.
const salesTags = ['pricing', 'changelog'], productTags = ['ai', 'saas', 'developer', 'fintech', 'commerce', 'analytics', 'knowledge', 'mobile', 'editor', 'onboarding'];
export function keptBack(r, sectionOf, { scores = {}, owner = new Set() } = {}, { wordmarks = [], profiles = [], productPages = [], judged } = {}) {
  const tag = r.tag.toLowerCase();
  if (sectionOf(r) === 'interface') return 'official';
  if (sectionOf(r) === 'videos') return 'video';
  if (scores[r.id]?.veto) return 'veto';
  if (profiles.includes(r.id)) return 'profile';
  if (productPages.includes(r.id) || salesTags.includes(tag)) return 'product-page';
  if (wordmarks.includes(r.id)) return 'wordmark';
  if (judged && r.category === 'landing' && productTags.includes(tag) && r.addedAt.slice(0, 10) > judged && !owner.has(r.id)) return 'not-judged';
  return undefined;
}
export const isX = r => { try { return r.kind === 'social-post' && /^(www\.)?(x|twitter)\.com$/.test(new URL(r.url).hostname); } catch { return false; } };
export const tierOf = (r, owner = new Set()) => owner.has(r.id) ? 1 : isX(r) ? 2 : 3;

// `list` comes in order. Each place goes to the highest tier with a work that breaks no hard rule (the last hard rule gives way first when
// nothing is left), and inside that tier to the first work that breaks the fewest soft rules, counted from the last. `want` asks for
// at least so many works of a kind: a work that would leave too few places, tags or authors for them is passed over.
export function spread(list, size, { tier = () => 0, hard = [], soft = [], want }) {
  const left = [...list], out = [], fits = (r, rules, at = out) => rules.every(ok => ok(r, at));
  // Whether a list that starts with `at` can still end with `least` works `want` accepts; every combination is tried, three deep at most.
  const wanted = want ? list.filter(want.is) : [], reaches = (at, least, from = 0) => { const need = least - at.filter(want.is).length; if (need <= 0) return true; if (at.length + need > size) return false;
    for (let i = from; i <= wanted.length - need; i++) if (!at.includes(wanted[i]) && fits(wanted[i], hard, at) && reaches([...at, wanted[i]], least, i + 1)) return true; return false; };
  let target = want?.least ?? 0; while (target && !reaches([], target)) target--;
  while (left.length && out.length < size) {
    const safe = target ? left.filter(r => reaches([...out, r], target)) : left, pool = safe.length ? safe : left;
    let can = []; for (let n = hard.length; !can.length; n--) can = pool.filter(r => fits(r, hard.slice(0, n)));
    const top = Math.min(...can.map(tier)), same = can.filter(r => tier(r) === top); let next; for (let n = soft.length; !next; n--) next = same.find(r => fits(r, soft.slice(0, n)));
    out.push(next); left.splice(left.indexOf(next), 1);
  }
  return out;
}
const once = key => (r, out) => { const v = key(r); return v === undefined || !out.some(x => key(x) === v); };

// `rows` are the records the home lists in this language, with their `crop`; `lib` is the whole library (the first week, the covers).
// `no` keeps a language on an issue another one settled, so both show the same number.
export function homeFront(rows, lib, sectionOf, locale, ranks = readScores(), issue = readIssue(), no) {
  const { scores, owner } = ranks, { notes = {} } = issue, score = r => scores[r.id]?.pct ?? 80, tier = r => tierOf(r, owner);
  const ordered = rows.filter(r => coverOf(r, lib) && !keptBack(r, sectionOf, ranks, issue)).sort((a, b) => tier(a) - tier(b) || score(b) - score(a) || Date.parse(b.addedAt) - Date.parse(a.addedAt) || (a.id < b.id ? -1 : 1));
  const mixed = (r, out) => out.length < run || !out.slice(-run).every(x => sectionOf(x) === sectionOf(r)), first = Math.min(...lib.items.map(r => weekOf(r.addedAt)));
  const choose = week => spread(ordered.filter(r => { const w = weekOf(r.addedAt); return w <= week && w > week - weeksBack; }), picks, { tier, hard: [once(authorOf), once(r => r.tag)], want: { is: isX, least: fromX } });
  // The issue is the newest week that brought a pick, so its number moves only when what it shows does. Numbers count calendar weeks from
  // the library's first entry.
  const weeks = [...new Set(rows.map(r => weekOf(r.addedAt)))].sort((a, b) => b - a), week = no ? first + no - 1 : weeks.find(w => { const list = choose(w); return list.length === picks && list.some(r => weekOf(r.addedAt) === w); }) ?? weeks[0];
  const ids = choose(week).map(r => r.id), newest = Math.max(...rows.filter(r => weekOf(r.addedAt) <= week).map(r => Date.parse(r.addedAt))), note = notes[week - first + 1]?.[locale];
  // A cover that stands whole on the card's ground fills about half of the frame, so the lead's first six are ones that fill it.
  const lead = spread(ordered.filter(r => !ids.includes(r.id)), leadWorks, { tier, hard: [once(authorOf), mixed], soft: [(r, out) => out.length >= 6 || r.crop !== 'whole', (r, out) => !out.slice(-3).some(x => x.tag === r.tag), (r, out) => out.filter(x => x.tag === r.tag).length < leadWorks / 4] }).map(r => r.id);
  return { ids, lead, no: week - first + 1, from: isoDay(startOf(week - weeksBack + 1)), to: isoDay(newest + china), ...(note ? { note } : {}) };
}
