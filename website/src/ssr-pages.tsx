// Build-time entry (see the `build` script): renders pages to static HTML so they read without JavaScript and
// cannot drift from what the browser shows, in both languages.
import './ssr-shim';
import type { ReactNode } from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { hydrates } from './hydration';
import { ChangelogPage } from './ChangelogPage';
import { ContentPages } from './ContentPages';
import { GuidesPage } from './GuidesPage';
import { guides } from './guides-content';
import { docsArticles } from './docs-articles';
import { guideCard, guidePart, type Guide } from './guide-meta';
import { LocaleProvider } from './i18n/LocaleProvider';
import type { Locale } from './i18n/locales';
import { isDraft, providePrerendered, showDrafts } from './i18n/translations';
import { InspirationPage } from './InspirationPage';
import * as detailParts from './DetailMedia';
import { provideDetailMedia } from './detail-media';
import { provideGuides, references, referencesFor, withdrawnReferences } from './reference-library';
import { activeSections } from './inspiration-sections';
import {WithdrawnReferencePage} from './ReferencePermission';
import { LibraryPage } from './LibraryPage';
import { categories, entries } from './library-data';
import { PaperLanding } from './PaperLanding';
import { PricingPage } from './pricing';
import { PrivacyPage } from './PrivacyPage';
import { SkillsPage } from './SkillsPage';
import { SponsorPage } from './SponsorPage';
import { CollectionPage } from './CollectionPage';
import { CollectionsIndex } from './CollectionsIndex';
import { TopicPage } from './TopicPage';
import { collections, visibleCollections } from './collections';
import { guidePart as collectionGuide } from './collection-guides';
import facetData from './reference-facets.json';
import type { ReferenceFacets } from './reference-facets';
import { topics } from './topics';
import { SubmitPage } from './SubmitPage';

// Modules the browser loads on demand render into the HTML as they did before they were split off (2026-11-28).
provideDetailMedia(detailParts);
const facets = facetData as Record<string, ReferenceFacets>;
provideGuides((slug, locale) => { const c = visibleCollections(facets, referencesFor(locale), showDrafts).find(c => c.slug === slug); return c && collectionGuide(c, facets, locale); });
// The guides and docs with the data the browser fetches per page (scripts/articles-split.mjs).
const guidePages = (base: '/guides' | '/docs', pool: Guide[]) => ({ [base]: <GuidesPage base={base} list={pool.map(guideCard)}/>, ...Object.fromEntries(pool.map(g => [`${base}/${g.slug}`, <GuidesPage base={base} slug={g.slug} part={guidePart(pool, g.slug, showDrafts)}/>])) });
const pages: Record<string, ReactNode> = {
  ...Object.fromEntries(references.map(i => [`/inspiration/${i.id}`, <InspirationPage detail={i.id}/>])),
  ...Object.fromEntries(withdrawnReferences.map(i=>[`/inspiration/${i.id}`,<WithdrawnReferencePage record={i}/>])),
  '/about': <PaperLanding/>, '/pricing': <PricingPage repositoryUrl="https://github.com/YuqingNicole/variant-design-skill"/>,
  '/skills': <SkillsPage/>, '/submit': <SubmitPage/>, '/sponsor': <SponsorPage/>, '/privacy': <PrivacyPage/>, '/changelog': <ChangelogPage/>, '/': <InspirationPage/>, ...Object.fromEntries(activeSections(references).map(c=>[`/browse/${c.id}`,<InspirationPage section={c.id}/>])), '/cases': <LibraryPage view={{ kind: 'feed' }}/>,
  ...guidePages('/guides', guides), ...guidePages('/docs', docsArticles),
  // Every defined collection renders; the prerender decides which ones a build publishes (src/collections.ts).
  '/collections': <CollectionsIndex/>, ...Object.fromEntries(collections.map(c => [`/collections/${c.slug}`, <CollectionPage slug={c.slug} otherwise={<CollectionsIndex/>}/>])),
  ...Object.fromEntries(topics.map(tp => [`/collections/${tp.slug}`, <TopicPage topic={tp} ready={tp.status === 'ready'}/>])),
  '/docs/install': <ContentPages page="docs"/>,
  ...Object.fromEntries(categories.filter(c => entries.some(e => e.category === c.id)).map(c => [`/c/${c.id}`, <LibraryPage view={{ kind: 'category', id: c.id }}/>])),
  ...Object.fromEntries(entries.map(e => [`/d/${e.slug}`, <LibraryPage view={{ kind: 'entry', slug: e.slug }}/>])),
};
// Pages whose translation is a draft have no other language to offer (i18n/translations.ts listsLanguage).
const translated = [...references.map(r => [`/inspiration/${r.id}`, r] as const), ...guides.map(g => [`/guides/${g.slug}`, g] as const), ...docsArticles.map(g => [`/docs/${g.slug}`, g] as const), ...topics.map(tp => [`/collections/${tp.slug}`, tp] as const)];
const draftIn = (locale: Locale) => new Set<string>(translated.filter(([, item]) => isDraft(item, locale)).map(([route]) => route));
const drafts = { zh: draftIn('zh'), en: draftIn('en') };
let at = '/';
providePrerendered(locale => !drafts[locale].has(at));
const render = (pages: Record<string, ReactNode>, locale: Locale) => Object.fromEntries(Object.entries(pages).map(([route, node]) =>
  // A page the browser hydrates keeps React's text markers.
  [at = route, (hydrates(route) ? renderToString : renderToStaticMarkup)(<LocaleProvider locale={locale} route={route}>{node}</LocaleProvider>)]));
export const renderPages = () => ({ zh: render(pages, 'zh'), en: render(pages, 'en') });

// dist/404.html and dist/zh/404.html (scripts/prerender.mjs notFoundPage).
const notFound = { '/404': <LibraryPage view={{ kind: 'entry', slug: '' }}/> };
export const renderNotFound = () => ({ zh: render(notFound, 'zh')['/404'], en: render(notFound, 'en')['/404'] });
