// Which published collections a reference is in, for the "In collections" links on its detail page. The browser gets this worked
// out at build time ('virtual:inspiration/collections', scripts/inspiration-split.mjs) with the detail's own parts, so neither the
// home nor a detail carries the collections' copy or the facets; the prerender's hand-written Chinese detail uses the same two functions.
type Copy = { zh: string; en: string };
// Collections in their page order, then for each reference id the positions of the ones it is in.
export type Memberships = { list: [slug: string, title: string][]; of: Record<string, number[]> };
export function memberships(visible: { slug: string; title: Copy; items: string[] }[], lang: 'zh' | 'en'): Memberships {
  const of: Memberships['of'] = {};
  visible.forEach((c, i) => { for (const id of c.items) (of[id] ??= []).push(i); });
  return { list: visible.map(c => [c.slug, c.title[lang]]), of };
}
export const collectionsOf = (m: Memberships, id: string) => (m.of[id] ?? []).map(i => ({ slug: m.list[i][0], title: m.list[i][1] }));
