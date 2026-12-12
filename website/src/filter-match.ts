// Matching for the feed's filters (reference-filters.ts has the groups and labels). It loads with the panel (FilterPanel.tsx),
// with the vocabulary and the counts; the feed's own script carries only filter-url.ts. A code is `group:value`; within a group the chosen values are
// alternatives (dark OR light), across groups all must hold (dark AND website).
export { codeShape, parseFilters, serializeFilters } from './filter-url';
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
