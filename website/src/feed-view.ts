// What the browser and the build must agree on about a view of the library ('' is the home, any other id a section): its order
// and which file holds a card. The build (scripts/inspiration-split.mjs) works the same things out once, so a page can
// render before the index is here. Plain functions of the rows, for whatever sections there are.
import { curatedOrder, type Ranked } from './curated-order';
import { pageSize } from './feed-groups';
import { sectionOf } from './inspiration-sections';
import type { Locale } from './i18n/locales';
type Row = Ranked & { name: string; checkedAt: string; zhAt?: number };
// The sorts a reader can choose; the default is Curated and `curated` is the file order.
// By name follows the name the page shows; an authorized submission has no place in the Chinese order and comes after the rest.
export const sorted = <T extends Row>(rows: T[], sort: string, locale: Locale): T[] => sort === 'checked' ? [...rows].sort((a, b) => b.checkedAt.localeCompare(a.checkedAt)) : sort === 'name' ? [...rows].sort((a, b) => locale === 'zh' && (a.zhAt ?? Infinity) !== (b.zhAt ?? Infinity) ? (a.zhAt ?? Infinity) - (b.zhAt ?? Infinity) : a.name.localeCompare(b.name))
  : sort === 'curated' ? rows : sort === 'added' ? [...rows].sort((a, b) => Date.parse(b.addedAt) - Date.parse(a.addedAt)) : curatedOrder(rows, sectionOf);
// The file of each listed row's card: a section's cards in its default order, one screenful to a file. Every view finds its cards here,
// also under a filter or another sort.
export function cardPacks(rows: Row[]): Map<string, string> {
  const sections = new Map<string, Row[]>(), packs = new Map<string, string>();
  for (const r of rows) { const id = sectionOf(r); sections.set(id, [...sections.get(id) ?? [], r]); }
  for (const [id, list] of sections) curatedOrder(list, sectionOf).forEach((r, i) => packs.set(r.id, `cards/${id}-${Math.floor(i / pageSize)}`));
  return packs;
}
