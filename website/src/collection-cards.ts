// The covers of the collections index, chosen at build time (scripts/inspiration-split.mjs). A plain function, so the tests share it.
// A collection's own `cover` (collections.ts, chosen by eye) comes first; any other collection shows its first work
// whose picture is not taken, so no picture appears twice. `picture` answers with the picture's address, '' for a work without one and
// undefined while its record is not here yet; those ids come back as `missing`, to load and ask again.
export function pickCovers(list: { slug: string; items: string[]; cover?: string }[], picture: (id: string) => string | undefined) {
  const covers = new Map<string, string>(), used = new Set<string>(), missing: string[] = [];
  const take = (slug: string, id: string) => { const src = picture(id); if (src === undefined) { missing.push(id); return true; } if (!src || used.has(src)) return false; used.add(src); covers.set(slug, id); return true; };
  const settled = new Set(list.filter(c => c.cover && c.items.includes(c.cover) && take(c.slug, c.cover)).map(c => c.slug));
  for (const c of list) if (!settled.has(c.slug)) c.items.some(id => take(c.slug, id));
  return { covers, missing };
}
