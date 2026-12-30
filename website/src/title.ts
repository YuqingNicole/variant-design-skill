import type { Locale } from './i18n/locales';
// The name a page shows in its language. A record carries its Chinese title when it has one (title-zh.ts).
export const titleOf = (r: { name: string }, locale: Locale) => (locale === 'zh' && (r as { titleZh?: string }).titleZh) || r.name;
