// What a guide is and what the pages around it say, apart from the texts (guides-content.ts, docs-articles.ts): the browser loads this
// with GuidesPage and each text on its own page (scripts/articles-split.mjs).
import type { Localized } from './i18n/localized';
import type { Translations } from './i18n/translations';
import { branded } from './title-width';

// `media` is our own output, served from public/: a still (image) or a short clip (video, with a poster still).
export type GuideMedia = { src: string; poster?: string; width: number; height: number; alt: Localized; caption?: Localized };
// `head` and `rows` run left to right; `code` sets the first column as typed commands. `note` is a callout: a limit or a principle, under a short label.
export type GuideTable = { caption: Localized; head: Localized[]; rows: Localized[][]; code?: true };
export type GuideNote = { label: Localized; text: Localized };
export type GuideSection = { id: string; heading: Localized; body: Localized[]; note?: GuideNote; list?: Localized[]; table?: GuideTable; code?: Localized; media?: GuideMedia[]; link?: { href: string; label: Localized } };
// `base` is the route a page lives under: the Q&A answers at /guides, the longer articles at /docs.
export type Guide = { slug: string; base?: '/guides' | '/docs'; title: Localized; short: Localized; audience: Localized; metaTitle?: Localized; steps?: true; answer: Localized; publishedAt: string; updatedAt?: string; sections: GuideSection[]; translations?: Translations };
// `short` is the name in the list of all documents and `audience` who the text is for (Manual.tsx).
// `metaTitle` is the browser title where the heading is too long for a result page or does not ask the question; `steps` marks a
// guide whose numbered sections are steps done in order, which the prerender describes as a HowTo; `updatedAt` is the day its
// text last changed in substance, when that is later than `publishedAt`.
export const guideTitle = (g: Pick<Guide, 'title' | 'metaTitle'>, lang: 'zh' | 'en') => branded((g.metaTitle ?? g.title)[lang]);
export const guideSteps = (g: Guide) => g.steps ? g.sections.filter(s => /^\d+\. /.test(s.heading.en) && !/^\d+\. What we checked/.test(s.heading.en)) : [];
// Headings are numbered by their place on the page, so the number some carry in the data is left out.
export const plainHeading = (heading: string) => heading.replace(/^\d+\. /, '');
// A section as plain text, for the structured data.
export const sectionText = (s: GuideSection, lang: 'zh' | 'en') => [...s.body, ...(s.list ?? []), ...(s.table?.rows.map(r => ({ zh: r.map(c => c.zh).join('：'), en: r.map(c => c.en).join(': ') })) ?? []), ...(s.note ? [s.note.text] : []), ...(s.code ? [s.code] : [])].map(v => v[lang]).join('\n');
// The two index pages' browser titles and descriptions; their headings stay "Docs" and "Guides".
export const hubMeta = {
  '/docs': { title: { zh: '怎么用 AI 做出好界面：文档', en: 'How to design interfaces with AI: docs' },
    description: { zh: '怎样用 AI 做出高质量的界面：安装技能，比较方向，检查结果，定动效规则，测量页面。每篇都来自实际跑过的记录。', en: 'How to make good interfaces with AI: install the skill, compare directions, check the result, set motion rules and measure the page.' } },
  '/guides': { title: { zh: '用 AI 做界面的常见问题解答', en: 'AI interface design questions, answered' },
    description: { zh: '用 AI 做界面时常见问题的回答：怎么比较方向、怎么撤回修改、怎么避免千篇一律。', en: 'Answers to common questions about designing interfaces with AI: comparing directions, undoing changes and avoiding generic results.' } },
} satisfies Record<string, { title: Localized; description: Localized }>;
export const guideRoute = (g: Pick<Guide, 'slug' | 'base'>) => `${g.base ?? '/guides'}/${g.slug}`;

// One guide as its page needs it: the text, and per language the two after it in its own list, starting over at the end. A guide whose
// English is a draft is not in the English list where drafts are hidden (`en` is then null: that address has no page).
export type GuideCard = Pick<Guide, 'slug' | 'base' | 'title' | 'answer' | 'publishedAt' | 'translations'>;
export type GuidePart = { guide: Guide; next: { zh: GuideCard[] | null; en: GuideCard[] | null } };
export const guideCard = ({ slug, base, title, answer, publishedAt, translations }: Guide): GuideCard => ({ slug, ...(base ? { base } : {}), title, answer, publishedAt, ...(translations ? { translations } : {}) });
export const guideListed = (g: Pick<Guide, 'translations'>, lang: 'zh' | 'en', showDrafts: boolean) => showDrafts || lang === 'zh' || g.translations?.[lang]?.status !== 'draft';
export function guidePart(pool: Guide[], slug: string, showDrafts: boolean): GuidePart | undefined {
  const guide = pool.find(g => g.slug === slug); if (!guide) return undefined;
  const next = (lang: 'zh' | 'en') => { const list = pool.filter(g => guideListed(g, lang, showDrafts)), at = list.indexOf(guide); return at < 0 ? null : [...list.slice(at + 1), ...list.slice(0, at)].slice(0, 2).map(guideCard); };
  return { guide, next: { zh: next('zh'), en: next('en') } };
}
