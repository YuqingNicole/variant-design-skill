// The feed's filter choice in the URL. The home script carries only this; matching (filter-match.ts) loads with the panel.
export const codeShape = /^[a-zA-Z]+:[a-z0-9-]+$/;
// The URL keeps the choice as `?f=medium:website,tone:dark`, sorted, so the same choice is always the same address. A code of the
// wrong shape is dropped here; one of the right shape that names no value simply matches nothing until the panel drops it.
export const parseFilters = (raw: string | null) => [...new Set((raw ?? '').split(',').map(s => s.trim()).filter(s => codeShape.test(s)))].sort();
export const serializeFilters = (chosen: string[]) => [...new Set(chosen)].sort().join(',');
