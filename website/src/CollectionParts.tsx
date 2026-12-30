// What the collections index and a collection's page both draw with: a cover hung in its row's frame, and the sheet they share. The index
// (CollectionsIndex.tsx) loads this without the facets, the works or the topics.
import type { CSSProperties } from 'react';
import type { Localized } from './i18n/localized';
import type { Locale } from './i18n/locales';
import { localePath } from './i18n/locale-route';
import { ReferenceCover } from './InspirationPage';
import { hang, type Hung } from './collection-cards';
import './content-pages.css';
import './collections.css';
export const copy = {
  index: { zh: '设计合集', en: 'Design collections' }, home: { zh: '灵感', en: 'Inspiration' }, crumbs: { zh: '路径', en: 'Breadcrumb' }, draftTag: { zh: '初稿', en: 'draft' },
} satisfies Record<string, Localized>;
export const count = { zh: (n: number) => `${n} 条参考`, en: (n: number) => `${n} references` };

// Text with links, as src/collection-guides.ts and src/topics.ts write them: [Linear](linear) is a reference, [docs](/docs) a page.
export const linked = (text: string, language: Locale) => text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => { const [, name, to] = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part) ?? [];
  return to ? <a key={i} href={localePath(to[0] === '/' ? to : `/inspiration/${to}`, language)}>{name}</a> : part; });

// A picture's shape, when its size is stored.
export const shapeOf = (p?: { src: string; width?: number; height?: number }) => p?.src && p.width && p.height ? p.width / p.height : undefined;
// Where a work hangs (collection-cards.ts): its row's frame for three columns (--r) and for two (--p), and how wide it is in each.
export type Spot = { wide?: Hung; narrow?: Hung };
export const spots = (works: { shape?: number; lead?: boolean; bare?: boolean }[]): Spot[] => { const wide = hang(works, 3), narrow = hang(works, 2); return works.map((_, i) => ({ wide: wide[i], narrow: narrow[i] })); };
export const spotClass = ({ wide, narrow }: Spot) => [wide?.of === 2 && 'is-half', wide?.of === 1 && 'is-solo', narrow?.of === 1 && 'is-full'].filter(Boolean).join(' ') || undefined;
export const frameOf = ({ wide, narrow }: Spot) => wide && narrow ? { '--r': +wide.frame.toFixed(4), '--p': +narrow.frame.toFixed(4) } as CSSProperties : undefined;
// A lead keeps its picture's own shape, trimmed to 5:4 when it is taller. Any other cover fills its row's frame, or hangs whole on a mat
// there. Without a stored size the picture is fitted whole. `sizes` follows the
// rows of collections.css: one or two to a row up to 900px, then a half or a third of the page; a lead stands beside its text from 651px.
const sizesOf = (spot?: Spot) => `(max-width:${spot ? 900 : 650}px) ${!spot || spot.narrow?.of === 1 ? 'calc(100vw - 32px)' : 'calc(50vw - 22px)'}, ${!spot || spot.wide?.of === 1 ? '(max-width:1376px) 52vw, 720px' : spot.wide?.of === 2 ? '(max-width:1376px) 45vw, 625px' : '(max-width:1376px) calc(33.3vw - 53px), 405px'}`;
export function Cover({ item, shape, locale, spot }: { item: Parameters<typeof ReferenceCover>[0]['item']; shape?: number; locale: Locale; spot?: Spot }) {
  const look = shape ? `${spot?.wide?.mat ? ' is-mat' : ''}${spot?.narrow?.mat ? ' is-mat-narrow' : ''}` : ' is-fitted';
  return <span className={`collection-cover${look}`} style={spot ? frameOf(spot) : { aspectRatio: shape ? Math.max(5 / 4, shape) : 1200 / 630 }}><ReferenceCover item={item} locale={locale} feed sizes={sizesOf(spot)}/></span>;
}
