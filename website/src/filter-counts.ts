// The panel's counts, kept out of filter-match.ts so the feed's own script does not carry them (FilterPanel.tsx loads on demand).
import { byGroup, passes } from './filter-match';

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
