// What the collections index and a collection's page both draw with: a cover hung in its row's frame, and the sheet they share. The index
// (CollectionsIndex.tsx) loads this without the facets, the works or the topics.
import type { CSSProperties } from 'react';
import type { Localized } from './i18n/localized';
import type { Locale } from './i18n/locales';
import { ReferenceCover } from './InspirationPage';
import { hang, type Hung } from './collection-cards';
import './content-pages.css';
import './collections.css';
export const copy = {
  index: { zh: '设计合集', en: 'Design collections' }, home: { zh: '灵感', en: 'Inspiration' }, crumbs: { zh: '路径', en: 'Breadcrumb' }, draftTag: { zh: '初稿', en: 'draft' },
} satisfies Record<string, Localized>;
export const count = { zh: (n: number) => `${n} 条参考`, en: (n: number) => `${n} references` };

// A picture's shape, when its size is stored.
export const shapeOf = (p?: { src: string; width?: number; height?: number }) => p?.src && p.width && p.height ? p.width / p.height : undefined;
// Where a work hangs (collection-cards.ts): its row's frame for three columns (--r) and for two (--p), and how wide it is in each.
export type Spot = { wide?: Hung; narrow?: Hung };
export const spots = (works: { shape?: number; lead?: boolean; bare?: boolean }[]): Spot[] => { const wide = hang(works, 3), narrow = hang(works, 2); return works.map((_, i) => ({ wide: wide[i], narrow: narrow[i] })); };
export const spotClass = ({ wide, narrow }: Spot) => [wide?.of === 2 && 'is-half', wide?.of === 1 && 'is-solo', narrow?.of === 1 && 'is-full'].filter(Boolean).join(' ') || undefined;
export const frameOf = ({ wide, narrow }: Spot) => wide && narrow ? { '--r': +wide.frame.toFixed(4), '--p': +narrow.frame.toFixed(4) } as CSSProperties : undefined;
// A lead keeps its picture's own shape, trimmed to 5:4 when it is taller. Any other cover fills its row's frame, or hangs whole on a mat
// there. Without a stored size the picture is fitted whole. A work wider than a third of the page asks for the lead's picture sizes.
export function Cover({ item, shape, locale, spot }: { item: Parameters<typeof ReferenceCover>[0]['item']; shape?: number; locale: Locale; spot?: Spot }) {
  const look = shape ? `${spot?.wide?.mat ? ' is-mat' : ''}${spot?.narrow?.mat ? ' is-mat-narrow' : ''}` : ' is-fitted';
  return <span className={`collection-cover${look}`} style={spot ? frameOf(spot) : { aspectRatio: shape ? Math.max(5 / 4, shape) : 1200 / 630 }}><ReferenceCover item={item} locale={locale} feed lead={!spot || (spot.wide?.of ?? 3) < 3}/></span>;
}
