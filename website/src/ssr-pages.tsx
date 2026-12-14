// Build-time entry (see the `build` script): renders pages to static HTML so they read without JavaScript and
// cannot drift from what the browser shows. Chinese keeps its hand-written library and docs bodies in prerender.mjs.
import './ssr-shim';
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ChangelogPage } from './ChangelogPage';
import { ContentPages } from './ContentPages';
import { GuidesPage } from './GuidesPage';
import { guides } from './guides-content';
import { docsArticles } from './docs-articles';
import { LocaleProvider } from './i18n/LocaleProvider';
import type { Locale } from './i18n/locales';
import { InspirationPage } from './InspirationPage';
import * as detailParts from './DetailMedia';
import { provideDetailMedia } from './detail-media';
import * as accountParts from './AccountDialog';
import { provideAccountDialog } from './AccountSlot';
import { references,authorizedReferences,withdrawnReferences } from './reference-library';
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
import { collections } from './collections';
import { topics } from './topics';
import { SubmitPage } from './SubmitPage';

// Modules the browser loads on demand render into the HTML as they did before they were split off (2026-11-28).
provideDetailMedia(detailParts);provideAccountDialog(accountParts);
const standalone: Record<string, ReactNode> = {
  ...Object.fromEntries(authorizedReferences.map(i=>[`/inspiration/${i.id}`,<InspirationPage detail={i.id}/>])),
  ...Object.fromEntries(withdrawnReferences.map(i=>[`/inspiration/${i.id}`,<WithdrawnReferencePage record={i}/>])),
  '/about': <PaperLanding/>, '/pricing': <PricingPage repositoryUrl="https://github.com/YuqingNicole/variant-design-skill"/>,
  '/skills': <SkillsPage/>, '/submit': <SubmitPage/>, '/sponsor': <SponsorPage/>, '/privacy': <PrivacyPage/>, '/guides': <GuidesPage/>, '/changelog': <ChangelogPage/>, '/': <InspirationPage/>, ...Object.fromEntries(activeSections(references).map(c=>[`/browse/${c.id}`,<InspirationPage section={c.id}/>])), '/cases': <LibraryPage view={{ kind: 'feed' }}/>,
  ...Object.fromEntries(guides.map(g => [`/guides/${g.slug}`, <GuidesPage slug={g.slug}/>])),
  // Every defined collection renders; the prerender decides which ones a build publishes (src/collections.ts).
  '/collections': <CollectionPage/>, ...Object.fromEntries(collections.map(c => [`/collections/${c.slug}`, <CollectionPage slug={c.slug}/>])),
  ...Object.fromEntries(topics.map(tp => [`/collections/${tp.slug}`, <CollectionPage slug={tp.slug}/>])),
  '/docs': <GuidesPage base="/docs"/>, ...Object.fromEntries(docsArticles.map(g => [`/docs/${g.slug}`, <GuidesPage base="/docs" slug={g.slug}/>])),
};
const library: Record<string, ReactNode> = {
  '/docs/install': <ContentPages page="docs"/>,
  ...Object.fromEntries(categories.filter(c => entries.some(e => e.category === c.id)).map(c => [`/c/${c.id}`, <LibraryPage view={{ kind: 'category', id: c.id }}/>])),
  ...Object.fromEntries(entries.map(e => [`/d/${e.slug}`, <LibraryPage view={{ kind: 'entry', slug: e.slug }}/>])),
  ...Object.fromEntries(references.map(i => [`/inspiration/${i.id}`, <InspirationPage detail={i.id}/>])),
};
const render = (pages: Record<string, ReactNode>, locale: Locale) => Object.fromEntries(Object.entries(pages).map(([route, node]) =>
  [route, renderToStaticMarkup(<LocaleProvider locale={locale} route={route}>{node}</LocaleProvider>)]));
export const renderPages = () => ({ zh: render(standalone, 'zh'), en: render({ ...standalone, ...library }, 'en') });

// dist/404.html and dist/zh/404.html (scripts/prerender.mjs notFoundPage).
const notFound = { '/404': <LibraryPage view={{ kind: 'entry', slug: '' }}/> };
export const renderNotFound = () => ({ zh: render(notFound, 'zh')['/404'], en: render(notFound, 'en')['/404'] });
