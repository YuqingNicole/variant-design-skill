import type { FilterDoc, GuideDoc, SearchDoc } from './global-search';

let indexLoading: Promise<{ docs: SearchDoc[]; filters: FilterDoc[]; collections: GuideDoc[] }> | undefined;
// Fetched once; a failure is forgotten so Retry fetches again.
const loadAll = () => indexLoading ??= import('virtual:inspiration/search').then(m => ({ docs: m.docs, filters: m.filters, collections: m.collections }), error => { indexLoading = undefined; throw error; });
export const loadSearchIndex = () => loadAll().then(m => m.docs);
// The feed's filter values with their labels and counts (scripts/inspiration-split.mjs searchFilters), from the same chunk.
export const loadSearchFilters = () => loadAll().then(m => m.filters);
// The published collection pages (scripts/inspiration-split.mjs searchCollections), from the same chunk.
export const loadSearchCollections = () => loadAll().then(m => m.collections);
