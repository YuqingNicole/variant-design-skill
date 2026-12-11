// The Inspiration feed's filter panel (FilterPanel.tsx, 2026-12-12): every facet a reference carries, plus three things read
// from the record itself, as `group:value` codes. Codes are worked out at build time (scripts/inspiration-split.mjs puts them on
// each index row as `fx`), so the browser filters without the facet file. Only reviewed facet values become codes: a filter
// promises what someone checked (reference-facets.ts). Pure functions, no JSX, so the build and the tests import this file.
//
// Matching is filter-match.ts, which the feed loads without these labels.
import { facetVocabulary, styleGroupOf, styleGroups, type ReferenceFacets } from './reference-facets';

type Copy = { zh: string; en: string };
// Derived groups: how the work is seen (format), where it was published (platform) and whether its maker said AI made it (ai).
export const formats = {
  site: { zh: '可访问的网站', en: 'Live site' }, video: { zh: '视频', en: 'Video' }, image: { zh: '图片', en: 'Image' },
} satisfies Record<string, Copy>;
export const platforms = {
  web: { zh: '网站本身', en: 'The site itself' }, x: { zh: 'X', en: 'X' }, threads: { zh: 'Threads', en: 'Threads' }, youtube: { zh: 'YouTube', en: 'YouTube' },
  vimeo: { zh: 'Vimeo', en: 'Vimeo' }, bilibili: { zh: '哔哩哔哩', en: 'Bilibili' }, douyin: { zh: '抖音', en: 'Douyin' }, tiktok: { zh: 'TikTok', en: 'TikTok' },
  instagram: { zh: 'Instagram', en: 'Instagram' }, xiaohongshu: { zh: '小红书', en: 'Xiaohongshu' }, dribbble: { zh: 'Dribbble', en: 'Dribbble' },
  behance: { zh: 'Behance', en: 'Behance' }, 'figma-community': { zh: 'Figma 社区', en: 'Figma Community' },
} satisfies Record<string, Copy>;
export const aiMade = { yes: { zh: 'AI 参与制作', en: 'Made with AI' } } satisfies Record<string, Copy>;

// The panel's groups in order: what the work is first, then what is on it, then how it looks, then where it came from.
export type FilterGroup = { id: string; name: Copy; values: Record<string, Copy>; single?: boolean };
const styleValues = (g: keyof typeof styleGroups) => Object.fromEntries(styleGroups[g].map(v => [v, facetVocabulary.styles[v]])) as Record<string, Copy>;
export const filterGroups: FilterGroup[] = [
  { id: 'format', name: { zh: '形式', en: 'Format' }, values: formats },
  { id: 'medium', name: { zh: '作品类型', en: 'Kind of work' }, values: facetVocabulary.medium },
  { id: 'industry', name: { zh: '行业', en: 'Industry' }, values: facetVocabulary.industry },
  { id: 'pageTypes', name: { zh: '页面类型', en: 'Page type' }, values: facetVocabulary.pageTypes },
  { id: 'patterns', name: { zh: '版式与模块', en: 'Layout and sections' }, values: facetVocabulary.patterns },
  { id: 'components', name: { zh: '组件', en: 'Components' }, values: facetVocabulary.components },
  { id: 'techniques', name: { zh: '动效与交互', en: 'Motion and interaction' }, values: facetVocabulary.techniques },
  { id: 'aesthetic', name: { zh: '风格', en: 'Style' }, values: styleValues('aesthetic') },
  { id: 'tone', name: { zh: '色调', en: 'Colour' }, values: styleValues('tone') },
  { id: 'imagery', name: { zh: '画面', en: 'Imagery' }, values: styleValues('imagery') },
  { id: 'platform', name: { zh: '来源', en: 'Source' }, values: platforms },
  { id: 'ai', name: { zh: '制作方式', en: 'How it was made' }, values: aiMade, single: true },
];
export const groupById = (id: string) => filterGroups.find(g => g.id === id);
// Own keys only: a link carrying `tone:constructor` must not find an inherited name.
export const labelOf = (code: string): Copy | undefined => { const [g, v] = code.split(':'), values = groupById(g)?.values; return values && Object.hasOwn(values, v) ? values[v] : undefined; };
export const knownCode = (code: string) => typeof code === 'string' && labelOf(code) !== undefined;

type Rec = { id: string; kind?: string; ai?: boolean; video?: { platform?: string }; portfolio?: { platform?: string }; thread?: unknown; post?: unknown };
type Media = { video?: string } | undefined;
const videoKinds = new Set(['youtube-video', 'platform-video', 'threads-post']);
export function formatOf(r: Rec, media: Media) {
  if (r.kind === 'social-post') return media?.video ? 'video' : 'image';
  if (r.kind === 'portfolio-post') return 'image';
  return videoKinds.has(r.kind ?? '') ? 'video' : 'site';
}
export function platformOf(r: Rec) {
  if (r.kind === 'social-post') return 'x';
  if (r.kind === 'threads-post') return 'threads';
  if (r.kind === 'youtube-video') return 'youtube';
  const p = r.video?.platform ?? r.portfolio?.platform;
  if (p) return p;
  return 'web';
}
// Every code of one reference, in group order. A facet record that is still a draft adds nothing.
export function filterCodes(r: Rec, f: ReferenceFacets | undefined, media?: Media): string[] {
  const out = [`format:${formatOf(r, media)}`, `platform:${platformOf(r)}`];
  if (r.ai === true) out.push('ai:yes');
  if (f?.status === 'reviewed') {
    if (f.medium) out.push(`medium:${f.medium}`);
    if (f.industry) out.push(`industry:${f.industry}`);
    for (const k of ['pageTypes', 'patterns', 'components', 'techniques'] as const) for (const v of f[k]) out.push(`${k}:${v}`);
    for (const v of f.styles) { const g = styleGroupOf(v); if (g) out.push(`${g}:${v}`); }
  }
  return out.filter(knownCode);
}

// Only codes the vocabulary knows, in panel order (group, then value), for a link or a chip row.
export const knownFilters = (chosen: readonly string[]) => {
  const order = (c: string) => { const [g, v] = c.split(':'), gi = filterGroups.findIndex(x => x.id === g); return gi * 1000 + Object.keys(filterGroups[gi].values).indexOf(v); };
  return [...new Set(chosen.filter(knownCode))].sort((a, b) => order(a) - order(b));
};
