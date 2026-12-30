// What the browser and the build must agree on about a view of the library ('' is the home, any other id a section): its order, which
// cards lead, and which file holds a card. The build (scripts/inspiration-split.mjs) works the same things out once, so a page can
// render before the index is here. Plain functions of the rows, for whatever sections there are.
import { curatedOrder, type Ranked } from './curated-order';
import { groupLeads, pageSize, withSponsor } from './feed-groups';
import { sectionById, sectionOf } from './inspiration-sections';
import type { Locale } from './i18n/locales';
type Row = Ranked & { name: string; checkedAt: string; lead?: number; zhAt?: number };
// Whether a card can lead its group is known at build time, per language: a wide picture and a note that works as a headline.
export const leadBit: Record<Locale, number> = { zh: 1, en: 2 };
export const leads = (r: { lead?: number }, locale: Locale) => Boolean((r.lead ?? 0) & leadBit[locale]);
// The same number marks the reference that opens the home, per language, so a section's page can open with another one (owner, 2026-12-30).
export const homeLeadBit: Record<Locale, number> = { zh: 4, en: 8 };
export const leadsHome = (r: { lead?: number }, locale: Locale) => Boolean((r.lead ?? 0) & homeLeadBit[locale]);
// The sorts a reader can choose; the default is Curated and `curated` is the file order.
// By name follows the name the page shows; an authorized submission has no place in the Chinese order and comes after the rest.
export const sorted = <T extends Row>(rows: T[], sort: string, locale: Locale): T[] => sort === 'checked' ? [...rows].sort((a, b) => b.checkedAt.localeCompare(a.checkedAt)) : sort === 'name' ? [...rows].sort((a, b) => locale === 'zh' && (a.zhAt ?? Infinity) !== (b.zhAt ?? Infinity) ? (a.zhAt ?? Infinity) - (b.zhAt ?? Infinity) : a.name.localeCompare(b.name))
  : sort === 'curated' ? rows : sort === 'added' ? [...rows].sort((a, b) => Date.parse(b.addedAt) - Date.parse(a.addedAt)) : curatedOrder(rows, sectionOf);
// A view's works as its feed shows them when nothing is chosen, with each group's lead in front.
export function feedOrder<T extends Row>(rows: T[], view: string, locale: Locale): { list: T[]; leads: T[] } {
  const order = curatedOrder(rows, sectionOf); if (sectionById(view)?.ownPage) return { list: order, leads: [] };
  const grouped = view ? groupLeads<T>(order, r => leads(r, locale), r => leadsHome(r, locale)) : groupLeads(withSponsor(order), r => leads(r, locale));
  return { list: grouped.list.filter((r): r is T => r !== null), leads: grouped.leads };
}
// The file of each listed row's card: a section's cards in its default order, one screenful to a file. Every view finds its cards here,
// also under a filter or another sort.
export function cardPacks(rows: Row[]): Map<string, string> {
  const sections = new Map<string, Row[]>(), packs = new Map<string, string>();
  for (const r of rows) { const id = sectionOf(r); sections.set(id, [...sections.get(id) ?? [], r]); }
  for (const [id, list] of sections) curatedOrder(list, sectionOf).forEach((r, i) => packs.set(r.id, `cards/${id}-${Math.floor(i / pageSize)}`));
  return packs;
}
