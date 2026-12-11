// Matching for the feed's filters (reference-filters.ts has the groups and labels). No imports, so the feed carries only this and
// loads the vocabulary with the panel (FilterPanel.tsx). A code is `group:value`; within a group the chosen values are
// alternatives (dark OR light), across groups all must hold (dark AND website).
export const codeShape = /^[a-zA-Z]+:[a-z0-9-]+$/;
// The URL keeps the choice as `?f=medium:website,tone:dark`, sorted, so the same choice is always the same address. A code of the
// wrong shape is dropped here; one of the right shape that names no value simply matches nothing until the panel drops it.
export const parseFilters = (raw: string | null) => [...new Set((raw ?? '').split(',').map(s => s.trim()).filter(s => codeShape.test(s)))].sort();
export const serializeFilters = (chosen: string[]) => [...new Set(chosen)].sort().join(',');
export const byGroup = (chosen: readonly string[]) => {
  const m = new Map<string, Set<string>>();
  for (const c of chosen) { const g = c.split(':')[0]; if (!m.has(g)) m.set(g, new Set()); m.get(g)!.add(c); }
  return m;
};
// Whether a reference with `codes` passes: in every group with a choice (but `skip`), it carries at least one chosen value.
export function passes(codes: readonly string[] | undefined, groups: Map<string, Set<string>>, skip?: string) {
  for (const [g, set] of groups) { if (g === skip) continue; if (!(codes ?? []).some(c => set.has(c))) return false; }
  return true;
}
// How many of `rows` each value would show if it were chosen next: the other groups' choices apply, the value's own group's do
// not (a second value in a group widens the list). Values no reference carries are absent.
export function filterCounts(rows: readonly { fx?: readonly string[] }[], chosen: readonly string[]) {
  const groups = byGroup(chosen), counts = new Map<string, number>();
  for (const r of rows) for (const c of r.fx ?? []) {
    if (!passes(r.fx, groups, c.split(':')[0])) continue;
    counts.set(c, (counts.get(c) ?? 0) + 1);
  }
  return counts;
}
