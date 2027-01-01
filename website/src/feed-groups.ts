// How the Inspiration feed is cut into batches and pages. Every card takes the same space (owner, 2026-12-31), so no work leads or is
// moved: the order is the sort's. Shared by the page (InspirationPage.tsx), the build's split of the first page
// (scripts/inspiration-split.mjs) and the browser tests.
// One batch of cards; it fills whole rows of three columns and of two, so a batch never ends on a gap that the next one fills.
export const pageSize = 24;
// A numbered page is four batches (under the 100 cards the maintainer set, 2026-11-23).
export const perPage = pageSize * 4;
// The home feed keeps one of its places for a labelled sponsor card (HomeSponsor.tsx): the 27th, which ends the
// ninth row of three, after the first batch (owner, 2027-01-01; it was the sixth).
// Later works each stand one place further on, in the same order. `null` marks it. Only the default home has it; a list too short to
// reach the place has none.
export const sponsorAt = 26;
export const withSponsor = <T>(list: T[]): (T | null)[] => list.length > sponsorAt ? [...list.slice(0, sponsorAt), null, ...list.slice(sponsorAt)] : list;
// The default home's order: the issue's picks, the works that lead the grid, then the rest as sorted (scripts/home-front.mjs chooses both).
export const homeOrder = <T extends { id: string }>(rows: T[], front?: { ids: string[]; lead: string[] }): T[] => {
  if (!front) return rows; const at = new Map([...front.ids, ...front.lead].map((id, i) => [id, i]));
  return [...rows.filter(r => at.has(r.id)).sort((a, b) => at.get(a.id)! - at.get(b.id)!), ...rows.filter(r => !at.has(r.id))];
};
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
