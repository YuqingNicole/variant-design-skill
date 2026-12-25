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
// The first reference of each seven that `can` lead moves to the front of its seven; everything else keeps its order. A seven in
// which none can has no lead.
export function groupLeads<T>(list: T[], can: (item: T) => boolean): { list: T[]; leads: T[] } {
  const out: T[] = [], leads: T[] = [];
  for (let i = 0; i < list.length; i += groupSize) {
    const group = list.slice(i, i + groupSize), lead = group.find(can);
    if (lead === undefined) out.push(...group); else { leads.push(lead); out.push(lead, ...group.filter(x => x !== lead)); }
  }
  return { list: out, leads };
}
