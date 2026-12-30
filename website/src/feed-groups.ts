// How the Inspiration feed is grouped (owner, 2026-12-25, "the note speaks"): references come in sevens, and one of each seven
// leads its group with a large image and its note set as a headline. Shared by the page (InspirationPage.tsx), the build's split
// of the first page (scripts/inspiration-split.mjs) and the browser tests, so all three pick the same leads.
export const groupSize = 7;
// One batch of cards is four whole groups; a numbered page is fourteen (still under the 100 cards the maintainer set, 2026-11-23).
// Whole groups matter: a group cut in half would gain its lead, and move, when the next batch arrives.
export const pageSize = groupSize * 4;
export const perPage = groupSize * 14;
// A lead's picture is wider than it is tall, by its stored size; an unknown size never leads.
export const landscape = (m?: { width?: number; height?: number }) => Boolean(m?.width && m.height && m.width / m.height >= 1.2);
// The home feed keeps one of its places for a labelled sponsor card (HomeSponsor.tsx): the sixth, never a lead. The card takes a
// place of the first seven, so groups stay whole rows and later works each stand one place further on, in the same order. `null`
// marks it. Only the default home has it; a list too short to reach the place has none.
export const sponsorAt = 5;
export const withSponsor = <T>(list: T[]): (T | null)[] => list.length > sponsorAt ? [...list.slice(0, sponsorAt), null, ...list.slice(sponsorAt)] : list;
// The first reference of each seven that `can` lead moves to the front of its seven; everything else keeps its order, and the
// sponsor card its place. A seven in which none can has no lead. The one that `yields` (the home's own lead, on a section's page) opens
// the page only when nothing else in the first seven can.
export function groupLeads<T>(list: (T | null)[], can: (item: T) => boolean, yields: (item: T) => boolean = () => false): { list: (T | null)[]; leads: T[] } {
  const out: (T | null)[] = [], leads: T[] = [];
  for (let i = 0; i < list.length; i += groupSize) {
    const group = list.slice(i, i + groupSize), works = group.filter(x => x !== null), lead = (i ? undefined : works.find(x => can(x) && !yields(x))) ?? works.find(can), slot = group.indexOf(null);
    if (lead !== undefined) { leads.push(lead); works.splice(works.indexOf(lead), 1); works.unshift(lead); }
    out.push(...slot < 0 ? works : [...works.slice(0, slot), null, ...works.slice(slot)]);
  }
  return { list: out, leads };
}
// The numbers in the page bar. Wide: every page up to seven, else the first, the last and those around the current one. A phone has
// room for four numbers between the arrows, so from six pages on it keeps the first, the current and the last, plus the neighbour
// when the current page is at an end. `gap` and `phoneGap` say whether numbers are skipped before this one in each list.
export function pageSlots(at: number, pages: number) {
  const all = Array.from({ length: pages }, (_, i) => i + 1);
  const wide = pages <= 7 ? all : all.filter(n => n === 1 || n === pages || Math.abs(n - at) <= 1);
  const phone = pages <= 5 ? all : wide.filter(n => n === 1 || n === pages || n === at || (at === 1 && n === 2) || (at === pages && n === pages - 1));
  const skips = (list: number[], n: number) => list.indexOf(n) > 0 && n - list[list.indexOf(n) - 1] > 1;
  return wide.map(n => ({ n, gap: skips(wide, n), phone: phone.includes(n), phoneGap: skips(phone, n) }));
}
