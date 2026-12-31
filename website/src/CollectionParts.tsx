// What the collections index and a collection's page both draw with: a work's cover, and the sheet they share. The index
// (CollectionsIndex.tsx) loads this without the facets, the works or the topics.
import type { Localized } from './i18n/localized';
import type { Locale } from './i18n/locales';
import { localePath } from './i18n/locale-route';
import { ReferenceCover } from './InspirationPage';
import { cropOf } from './image-proxy';
import './content-pages.css';
import './collections.css';
export const copy = {
  index: { zh: '设计合集', en: 'Design collections' }, home: { zh: '灵感', en: 'Inspiration' }, crumbs: { zh: '路径', en: 'Breadcrumb' }, draftTag: { zh: '初稿', en: 'draft' },
} satisfies Record<string, Localized>;
export const count = { zh: (n: number) => `${n} 条参考`, en: (n: number) => `${n} references` };

// Text with links, as src/collection-guides.ts and src/topics.ts write them: [Linear](linear) is a reference, [docs](/docs) a page.
export const linked = (text: string, language: Locale) => text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => { const [, name, to] = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part) ?? [];
  return to ? <a key={i} href={localePath(to[0] === '/' ? to : `/inspiration/${to}`, language)}>{name}</a> : part; });

// Every cover fills the one frame all lists of works share (inspiration.css .work-grid).
export const Cover = ({ item, locale }: { item: Parameters<typeof ReferenceCover>[0]['item']; locale: Locale }) => <span className="collection-cover" style={cropOf(item)}><ReferenceCover item={item} locale={locale} feed/></span>;
