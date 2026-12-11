import type { SearchDoc } from './global-search';

let indexLoading: Promise<SearchDoc[]> | undefined;
// Fetched once; a failure is forgotten so Retry fetches again.
export const loadSearchIndex = () => indexLoading ??= import('virtual:inspiration/search').then(m => m.docs, error => { indexLoading = undefined; throw error; });
