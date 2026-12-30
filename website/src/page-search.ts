// The search inside a feed (InspirationPage.tsx), loaded when a reader first searches. It reads the same files as the site-wide search: the
// names answer at once, the section's notes (on the home, every section's) add to them. A query typed in the feed's own field is looked for as typed; one handed over by
// the site-wide search ("See all in this section") matches as it did there.
import { holds, searchReferences, type SearchIndex } from './global-search';
import { loadNames, loadNotes } from './global-search-index';
import type { Locale } from './i18n/locales';

export type Find = (query: string, global: boolean) => Set<string>;
export type Finder = { names: Find; notes: Find | null };
const find = ({ docs }: SearchIndex): Find => (query, global) => new Set(global ? searchReferences(docs, query).map(h => h.item.id) : docs.flatMap(d => holds(d, query) ? d.id : []));
export const byNames = (locale: Locale): Promise<Finder> => loadNames(locale).then(i => ({ names: find(i), notes: null }));
export const byNotes = (locale: Locale, section: string): Promise<Finder> => Promise.all([loadNames(locale), loadNotes(locale, section)]).then(([names, notes]) => ({ names: find(names), notes: find(notes) }));
