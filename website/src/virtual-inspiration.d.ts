// Modules served by scripts/inspiration-split.mjs: the reference library split for the browser (TODO §6). The data file
// stays the source; these only change what each script carries.
type SplitLink = (typeof import('./inspiration-data').inspirationItems)[number];
type SplitPart = { items: SplitLink[]; previews: Record<string, import('./reference-library').Preview>; media: Record<string, import('./XVideo').XMedia> };
type SplitRow = Pick<SplitLink, 'id' | 'name' | 'category' | 'tag' | 'source' | 'addedAt' | 'checkedAt'> & Partial<Pick<SplitLink, 'kind'>> & { official?: boolean; translations?: import('./i18n/translations').Translations; rank?: number; by?: number; gallery?: number };
declare module 'virtual:inspiration/rows' { export const index: SplitRow[]; }
declare module 'virtual:inspiration/home' {
  // `index` is there only in the SSR build; the browser loads it with `loadIndex`.
  export const index: SplitRow[] | null;
  export const loadIndex: () => Promise<{ index: SplitRow[] }>;
  export const all: number;
  export const topics: typeof import('./inspiration-data').inspirationTopics;
}
declare module 'virtual:inspiration/initial' { export const items: SplitPart['items']; export const previews: SplitPart['previews']; export const media: SplitPart['media']; }
// `view` is '' for the home or a section's id; null for a view that has no first batch.
declare module 'virtual:inspiration/cards' { export const loadCards: (locale: string, view?: string) => Promise<(SplitPart & { summary: import('./reference-library').Summary | null }) | null>; }
declare module 'virtual:inspiration/files' { export const base: string; }
declare module 'virtual:inspiration/loader' { export const loadSection: (id: string) => Promise<SplitPart>; }
// What only the owner gets (src/videos-access.ts): the Videos rows, records and search entries with their places in the file order (`at`),
// and the quick-jump sections and collection links counted over the whole library.
declare module 'virtual:inspiration/videos' {
  export const at: number[]; export const index: SplitRow[]; export const items: SplitPart['items']; export const previews: SplitPart['previews']; export const media: SplitPart['media'];
  export const docs: import('./global-search').SearchDoc[]; export const jump: Record<import('./i18n/locales').Locale, import('./quick-jump').JumpSection[]>;
  export const memberships: Record<import('./i18n/locales').Locale, import('./collection-links').Memberships>;
  export const collectionIndex: CollectionIndex;
}
// The collections index: per language its collections and decision topics, and the cards of the works on its covers.
type CollectionIndex = { records: Record<string, import('./reference-library').Card>; previews: SplitPart['previews']; media: SplitPart['media'] }
  & Record<import('./i18n/locales').Locale, { list: { slug: string; title: string; count: number; draft?: true; cover?: string; picture?: import('./cover-picture').Picture }[]; topics: { slug: string; title: string; draft?: true }[] }>;
declare module 'virtual:inspiration/collection-index' { export const index: CollectionIndex; }
// Null in the browser: a reference's collections come with its file.
declare module 'virtual:inspiration/collections' { export const memberships: Record<import('./i18n/locales').Locale, import('./collection-links').Memberships> | null; }
declare module 'virtual:inspiration/search' { export const docs: import('./global-search').SearchDoc[]; export const filters: import('./global-search').FilterDoc[]; export const collections: import('./global-search').GuideDoc[]; }
declare module 'virtual:inspiration/jump' { export const sections: Record<import('./i18n/locales').Locale, import('./quick-jump').JumpSection[]>; }
