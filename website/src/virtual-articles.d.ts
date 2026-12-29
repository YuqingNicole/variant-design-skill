// Modules served by scripts/articles-split.mjs: the guides and docs articles, one file per page.
declare module 'virtual:articles/loader' {
  export const loadList: (base: 'guides' | 'docs') => Promise<import('./guide-meta').GuideCard[]>;
  export const loadArticle: (base: 'guides' | 'docs', slug: string) => Promise<import('./guide-meta').GuidePart | undefined>;
}
declare module 'virtual:articles/titles' { export const titles: Record<string, import('./i18n/localized').Localized>; }
