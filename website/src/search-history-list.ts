// Pure rules for a signed-in visitor's search history (search-history.ts keeps it in their account, owner request 2026-12-12).
// Text only, newest first, no repeats (case-insensitive), at most twenty; empty and one-character searches are not kept.
export const accountMax = 20, termMin = 2, termMax = 100;

const clean = (q: string) => q.trim().replace(/\s+/g, ' ').slice(0, termMax).trim();
const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

export function addTerm(list: string[], q: string): string[] {
  const v = clean(q); if (v.length < termMin) return list;
  return [v, ...list.filter(x => !same(x, v))].slice(0, accountMax);
}
export const removeTerm = (list: string[], q: string) => list.filter(x => !same(x, q));

// Whatever the account row holds, as a clean list: strings only, cleaned, deduplicated, capped. Anything else is an empty list.
export function parseTerms(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const out: string[] = [];
  for (const x of value) {
    if (typeof x !== 'string') continue;
    const v = clean(x);
    if (v.length >= termMin && !out.some(y => same(y, v))) out.push(v);
    if (out.length === accountMax) break;
  }
  return out;
}

// The account's list first (it is the newest anywhere), then this browser's older searches it does not have yet.
export const mergeTerms = (account: string[], local: string[]) => parseTerms([...account, ...local]);

// PostgREST's answers when the table is not there yet (the migration has not been run): the feature then stays out of sight.
export const missingTable = (error: { code?: string; message?: string } | null | undefined) =>
  Boolean(error && (error.code === 'PGRST205' || error.code === '42P01' || /schema cache|does not exist/i.test(error.message ?? '')));
