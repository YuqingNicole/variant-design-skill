// What the quick-jump wheel lists (QuickJump.tsx): the site's main sections and, for each, its main sub-pages, with how many
// entries every one of them holds. Worked out at build time (scripts/inspiration-split.mjs, `virtual:inspiration/jump`), so the
// counts are the pages' own and the browser gets only the finished words. Pure data and functions: the build and the tests import it.
import { sections, sectionOf, videoTypeOf } from './inspiration-sections';
import { facetVocabulary } from './reference-facets';
import type { JumpEntry, JumpSection } from './quick-jump';

type Copy = { zh: string; en: string };
type Lang = keyof Copy;
type Row = { id: string; category: string; tag: string; kind?: string; official?: boolean; fx?: readonly string[] };
export type JumpInput = { rows: Row[]; collections: { slug: string; short: Copy; items: string[] }[]; docs: number; guides: number; skills: number; versions: number };

// Short enough for one line on the inner ring.
const copy = { docs: { zh: '文档', en: 'Docs' }, collections: { zh: '合集', en: 'Collections' }, guides: { zh: '指南', en: 'Guides' }, skills: { zh: '技能', en: 'Skills' }, versions: { zh: '更新记录', en: 'Changelog' } } satisfies Record<string, Copy>;
// Ring text for names too long for a small wheel; links and screen readers keep the full name.
const shorts: Record<string, string> = { 'Official products': 'Official', 'Food and drink': 'Food', Dashboard: 'Panel', 'Design in motion': 'Motion', Collections: 'Sets', Documentation: 'Docs', 'Developer tools': 'Dev tools', 'Personal portfolios': 'Portfolios', Interaction: 'Interact', 'AI products': 'AI', 首屏产品界面: '首屏界面' };
const units = {
  references: { zh: ['条参考', '条参考'], en: ['reference', 'references'] }, collections: { zh: ['个合集', '个合集'], en: ['collection', 'collections'] },
  docs: { zh: ['篇文章', '篇文章'], en: ['article', 'articles'] }, guides: { zh: ['个回答', '个回答'], en: ['answer', 'answers'] },
  skills: { zh: ['个技能', '个技能'], en: ['skill', 'skills'] }, versions: { zh: ['个版本', '个版本'], en: ['version', 'versions'] },
} satisfies Record<string, Record<Lang, [string, string]>>;
// Sections without types of their own open on the feed filter that divides them best: websites by industry, official products by page.
const facetOf = { web: 'industry', interface: 'pageTypes' } as const;
export const mostTags = 6;

export function jumpSections({ rows, collections, docs, guides, skills, versions }: JumpInput, lang: Lang): JumpSection[] {
  const entry = (name: Copy, href: string, n: number, unit: keyof typeof units): JumpEntry => ({ name: name[lang], ...(shorts[name[lang]] ? { short: shorts[name[lang]] } : {}), href, n, note: units[unit][lang][n === 1 ? 0 : 1] });
  const library = sections.flatMap(s => {
    const own = rows.filter(r => sectionOf(r) === s.id), href = `/browse/${s.id}`;
    if (!own.length) return [];
    let tags: JumpEntry[];
    if (s.types) tags = s.types.map(v => entry(v.name, `${href}?type=${v.id}`, own.filter(r => videoTypeOf(r) === v.id).length, 'references'));
    else {
      const facet = facetOf[s.id as keyof typeof facetOf];
      tags = !facet ? [] : Object.entries(facetVocabulary[facet] as Record<string, Copy>)
        .map(([v, name]) => entry(name, `${href}?f=${facet}:${v}`, own.filter(r => r.fx?.includes(`${facet}:${v}`)).length, 'references'))
        .filter(t => t.n > 1).sort((a, b) => b.n - a.n).slice(0, mostTags);
    }
    return [{ ...entry(s.name, href, own.length, 'references'), tags: tags.filter(t => t.n) }];
  });
  return [...library,
    ...(collections.length ? [{ ...entry(copy.collections, '/collections', collections.length, 'collections'), tags: collections.slice(0, mostTags).map(c => entry(c.short, `/collections/${c.slug}`, c.items.length, 'references')) }] : []),
    { ...entry(copy.docs, '/docs', docs, 'docs'), tags: [entry(copy.guides, '/guides', guides, 'guides'), entry(copy.skills, '/skills', skills, 'skills'), entry(copy.versions, '/changelog', versions, 'versions')] }];
}
