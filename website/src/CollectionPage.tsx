import { Fragment, lazy, Suspense, useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { t, type Localized } from './i18n/localized';
import { locales, type Locale } from './i18n/locales';
import { useLocale } from './i18n/LocaleProvider';
import { localePath } from './i18n/locale-route';
import { isDraft, showDrafts } from './i18n/translations';
import { referencesFor, cardOf, mediaOf, previewOf, ensure, guideFor, loadCollection, loadIndex, subscribe, snapshot } from './reference-library';
import { NoFile } from './library-files';
import { Cover, copy, count, frameOf, linked, shapeOf, spotClass, spots } from './CollectionParts';
import { pictureFor } from './cover-picture';
import { cardIdea, groupWorks, weight, noteMax } from './collection-cards';
import { titleOf } from './title';
import { visibleCollections, collectionTitle, collectionBySlug, minimumReviewed } from './collections';
import facetData from './reference-facets.json';
import type { ReferenceFacets } from './reference-facets';
const facets = facetData as Record<string, ReferenceFacets>;
const m = {
  ...copy, all: { zh: '全部', en: 'All' }, everyOne: { zh: '所有合集', en: 'All collections' },
  draft: { zh: '预览：这一页的属性还是初稿，没有人打开作品核对过，正式站不会显示这一页。', en: 'Preview: the attributes on this page are drafts nobody has checked against the work yet. The live site does not show this page.' },
  yours: { zh: '做出你的版本', en: 'Make your version' }, yoursNote: { zh: '挑几条加入参考包，让 variant-design 技能在你自己的项目里生成 A/B/C 三个方向。', en: 'Pick a few for your reference pack and let the variant-design skill generate three A/B/C directions in your own project.' },
  criteria: { zh: '收录标准：', en: 'What is included: ' },
  install: { zh: '安装技能', en: 'Install the skill' }, questions: { zh: '常见问题', en: 'Questions' },
} satisfies Record<string, Localized>;
// Who published it: the X handle for a post, the channel for a video, the host for a site.
const sourceOf = (item: { url: string; post?: unknown; video?: unknown }, r = item as { url: string; post?: { handle: string }; video?: { channel?: string } }) => r.post ? `@${r.post.handle}` : r.video?.channel ?? new URL(r.url).hostname.replace(/^www\./, '');
const seeAll = { zh: (n: number) => `查看全部 ${n} 个`, en: (n: number) => `See all ${n}` };
const reviewedCount = { zh: (n: number) => `${n} 条已核对，满 ${minimumReviewed} 条才会上线`, en: (n: number) => `${n} reviewed; ${minimumReviewed} needed to go live` };

const pictureOf = (id: string) => { const r = cardOf(id); return r && pictureFor(r, mediaOf(id), previewOf(id)); };
// What an address shows when we publish nothing under it. It carries its own data, so it loads only then.
const CollectionsIndex = lazy(() => import('./CollectionsIndex').then(m => ({ default: m.CollectionsIndex })));
const unpublished = <Suspense fallback={null}><CollectionsIndex/></Suspense>;
// The page for a slug, once the records its first render shows are here (the SSR build has them all). A slug that names no collection is
// a decision topic, whose texts and diagrams load only then, or nothing we publish, which shows the index.
export async function collectionPage(slug: string, locale: Locale) {
  const c = collectionBySlug(slug);
  if (!c) { const { TopicPage, shownTopic } = await import('./TopicPage'), topic = shownTopic(slug); if (!topic) return unpublished;
    await ensure([...topic.examples, ...topic.also].map(e => e.id), showDrafts || !isDraft(topic, locale) ? locale : 'zh'); return <TopicPage topic={topic} ready={topic.status === 'ready'}/>; }
  // The strip of other collections is worked out from the index. A collection this language does not publish has no file in it: its address
  // serves the Chinese page, and one published in no language the index of collections.
  // One the index does publish lost its file to a deploy: the page reloads once, as for a missing script, and otherwise says so (main.tsx).
  const index = loadIndex(), none = (e: unknown) => { if (!(e instanceof NoFile)) throw e; };
  await Promise.all([index, loadCollection(slug, locale).catch(e => { none(e); return loadCollection(slug, 'zh').catch(async e => { none(e); await index;
    if (visibleCollections(facets, referencesFor('zh'), showDrafts).some(c => c.slug === slug)) { dispatchEvent(new Event('vite:preloadError', { cancelable: true })); throw e; } }); })]);
  return <CollectionPage slug={slug}/>;
}

// `otherwise` replaces the lazy index in the SSR build, which cannot wait for it.
export function CollectionPage({ slug, otherwise = unpublished }: { slug: string; otherwise?: ReactNode }) {
  const asked = useLocale(); useSyncExternalStore(subscribe, snapshot, snapshot);
  const strip = useRef<HTMLDivElement>(null), publishes = (at: Locale) => visibleCollections(facets, referencesFor(at), showDrafts);
  // A collection with too few references in reviewed English has no English page: that address serves the Chinese one (the
  // prerender, noindex), so the script renders the same rather than draft text.
  const own = publishes(asked), language = !own.some(c => c.slug === slug) && publishes('zh').some(c => c.slug === slug) ? 'zh' : asked;
  const l = (k: keyof typeof m) => t(m[k], language), list = language === asked ? own : publishes(language), current = list.find(c => c.slug === slug);
  const title = current && collectionTitle(current, current.items.length, language);
  useEffect(() => { if (!title) return; document.title = title; document.documentElement.lang = locales[language].htmlLang; }, [language, title]);
  // Centre the current name in the strip (sideways only, the page stays put), and fade each edge that has more names past it.
  useEffect(() => { const box = strip.current, on = box?.querySelector<HTMLElement>('[aria-current="page"]'); if (!box) return;
    if (on) box.scrollLeft += on.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - on.offsetWidth) / 2;
    const fade = () => { box.toggleAttribute('data-before', box.scrollLeft > 1); box.toggleAttribute('data-after', box.scrollLeft < box.scrollWidth - box.clientWidth - 1); };
    fade(); box.addEventListener('scroll', fade, { passive: true }); const size = new ResizeObserver(fade); size.observe(box);
    return () => { box.removeEventListener('scroll', fade); size.disconnect(); }; }, [slug, language]);
  // Nothing published under this name: the index, which sets its own title.
  if (!current) return otherwise;
  const link = (c: typeof list[number]) => <a key={c.slug} href={localePath(`/collections/${c.slug}`, language)} aria-current={c.slug === slug ? 'page' : undefined}>{t(c.short, language)}</a>;
  // The strip keeps the other collections one tap away. "See all" leads to the whole list at the end: a mouse cannot easily scroll sideways.
  const channels = <nav className="collection-channels" aria-label={l('index')}><div className="site-shell"><div className="collection-strip" ref={strip}><a href={localePath('/collections', language)}>{l('all')}</a>{list.map(link)}</div>
    <a className="collection-see-all" href="#all-collections">{t(seeAll, language)(list.length)}</a></div></nav>;
  const crumbs = <nav className="collection-crumbs" aria-label={l('crumbs')}><a href={localePath('/', language)}>{l('home')}</a><span aria-hidden="true">/</span><a href={localePath('/collections', language)}>{l('index')}</a></nav>;
  // A collection with groups hangs each on its own, under its name and one line about it.
  const guide = guideFor(slug, language), groups = guide?.groups ?? [{ id: '', name: '', note: '', ids: current.items }];
  const grid = (ids: string[]) => { const works = groupWorks(ids.flatMap(id => { const r = cardOf(id); return r ? [{ id, r, text: t(r.focus, language), size: pictureOf(id) }] : []; }), language);
    const hung = spots(works.map(({ work, lead }) => ({ shape: shapeOf(work.size), lead: lead >= 0, bare: !work.size?.src })));
    return <ul className="site-shell collection-works">{works.map(({ work: { id, r, text, size }, lead }, i) => { const note = cardIdea(text, language), bare = !size?.src, leads = lead >= 0, spot = hung[i];
      // The whole card is one link to our notes (a large touch target); the source is one tap further, on that page.
      return <li key={id} className={leads ? `is-lead${lead % 2 ? ' is-flipped' : ''}` : spotClass(spot)}><a className="collection-card" href={localePath(`/inspiration/${id}`, language)}>
        {/* A work without a picture shows its note where the picture would be, and does not repeat it below. */}
        {bare ? <span className={`collection-say${weight(note, language) > noteMax ? ' is-long' : ''}`} style={frameOf(spot)}>{note}</span> : <Cover item={r} shape={shapeOf(size)} locale={language} spot={leads ? undefined : spot}/>}
        <span className="collection-text">{leads && <span className="collection-idea">{note}</span>}<b>{titleOf(r, language)}</b>{!leads && !bare && <span className="collection-note">{note}</span>}
          <small>{sourceOf(r)}{facets[id]?.status === 'draft' && <em>{l('draftTag')}</em>}</small></span></a></li>; })}</ul>; };
  return <main className="content-page collection-page collection-set collection-one"><SiteHeader language={language}/>
    <header className="site-shell collection-top">{crumbs}<h1>{t(current.title, language)}</h1><div className="collection-lede"><p className="collection-intro">{t(current.intro, language)}</p>{guide && <p className="collection-intro">{linked(guide.more, language)}</p>}</div>
      <div className="collection-facts"><p>{t(count, language)(current.items.length)}</p><p className="collection-criteria">{l('criteria')}{t(current.criteria, language)}</p></div></header>
    {channels}
    {!current.ready && <div className="site-shell"><p className="collection-draft" role="note">{l('draft')} {t(reviewedCount, language)(current.reviewed)}</p></div>}
    {groups.map(g => g.id ? <section key={g.id} aria-labelledby={g.id}><header className="site-shell collection-group"><h2 id={g.id}>{g.name}</h2><p>{g.note}</p></header>{grid(g.ids)}</section> : <Fragment key="all">{grid(g.ids)}</Fragment>)}
    {guide && <section className="site-shell collection-faq" aria-labelledby="collection-faq"><h2 id="collection-faq">{l('questions')}</h2><div>{guide.faq.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{linked(a, language)}</p></div>)}</div></section>}
    <section className="site-shell collection-end" id="all-collections" aria-labelledby="all-collections-title"><h2 id="all-collections-title">{l('everyOne')}</h2><ul>{list.map(c => <li key={c.slug}>{link(c)}</li>)}</ul>
      <div className="collection-yours"><p><b>{l('yours')}</b> {l('yoursNote')}</p><a href={localePath('/docs/install', language)}>{l('install')}</a></div></section>
    <SiteFooter language={language}/></main>;
}
