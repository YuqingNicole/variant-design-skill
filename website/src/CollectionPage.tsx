import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from 'react';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { t, type Localized } from './i18n/localized';
import { locales, type Locale } from './i18n/locales';
import { useLocale } from './i18n/LocaleProvider';
import { localePath, parseLocale } from './i18n/locale-route';
import { isDraft, showDrafts } from './i18n/translations';
import { references, referencesFor, referenceOf, permissionOf, previewOf, ensure, loadIndex, subscribe, snapshot } from './reference-library';
import { ReferenceCover, mediaFor, platformOf, portfolioOf, youtubeOf } from './InspirationPage';
import { cardIdea, groupWorks, hang, pickCovers, weight, noteMax, type Hung } from './collection-cards';
import { titleOf } from './title-zh';
import { visibleCollections, collectionTitle, collectionBySlug, collectionState, minimumReviewed } from './collections';
import facetData from './reference-facets.json';
import type { ReferenceFacets } from './reference-facets';
import { topics, topicBySlug } from './topics';
import { TopicPage } from './TopicPage';
import './content-pages.css';
import './collections.css';
const facets = facetData as Record<string, ReferenceFacets>;
const m = {
  index: { zh: '设计合集', en: 'Design collections' }, indexTitle: { zh: '设计合集 — Variant Design', en: 'Design collections — Variant Design' },
  indexIntro: { zh: '按行业、页面模式、交互技法和视觉风格整理的参考合集。每一条都附出处和我们的笔记。', en: 'References grouped by industry, page pattern, interaction technique and visual style, each with its source and our notes.' },
  all: { zh: '全部', en: 'All' }, home: { zh: '灵感', en: 'Inspiration' }, crumbs: { zh: '路径', en: 'Breadcrumb' }, everyOne: { zh: '所有合集', en: 'All collections' },
  draft: { zh: '预览：这一页的属性还是初稿，没有人打开作品核对过，正式站不会显示这一页。', en: 'Preview: the attributes on this page are drafts nobody has checked against the work yet. The live site does not show this page.' },
  yours: { zh: '做出你的版本', en: 'Make your version' }, yoursNote: { zh: '挑几条加入参考包，让 variant-design 技能在你自己的项目里生成 A/B/C 三个方向。', en: 'Pick a few for your reference pack and let the variant-design skill generate three A/B/C directions in your own project.' },
  topics: { zh: '设计决策', en: 'Design decisions' }, topicsIntro: { zh: '一个设计决策一页：几种做法、各自适合什么情况，用真实页面对照。', en: 'One design decision per page: the approaches, when each fits, compared on real pages.' },
  criteria: { zh: '收录标准：', en: 'What is included: ' },
  draftTag: { zh: '初稿', en: 'draft' }, install: { zh: '安装技能', en: 'Install the skill' }, empty: { zh: '还没有可以公开的合集。', en: 'No collections are public yet.' },
} satisfies Record<string, Localized>;
// Who published it: the X handle for a post, the channel for a video, the host for a site.
const sourceOf = (r: { url: string; post?: { handle: string }; video?: { channel?: string } }) => r.post ? `@${r.post.handle}` : r.video?.channel ?? new URL(r.url).hostname.replace(/^www\./, '');
const count = { zh: (n: number) => `${n} 条参考`, en: (n: number) => `${n} references` };
const collectionCount = { zh: (n: number) => `${n} 个合集`, en: (n: number) => `${n} collections` };
const seeAll = { zh: (n: number) => `查看全部 ${n} 个`, en: (n: number) => `See all ${n}` };
const reviewedCount = { zh: (n: number) => `${n} 条已核对，满 ${minimumReviewed} 条才会上线`, en: (n: number) => `${n} reviewed; ${minimumReviewed} needed to go live` };

// A work's picture, as its card draws it (InspirationPage.tsx ReferenceCover): its address and stored size; '' when it has none.
function pictureOf(id: string): { src: string; width?: number; height?: number } | undefined {
  const r = referenceOf(id); if (!r) return undefined;
  const media = mediaFor(r), yt = youtubeOf(r), poster = platformOf(r)?.poster, cover = portfolioOf(r)?.cover, preview = previewOf(id);
  return media ? { src: media.poster, width: media.width, height: media.height } : yt ? { src: yt.id, width: 320, height: 180 }
    : poster ? { src: poster.url, width: poster.width, height: poster.height } : cover ? { src: cover.url, width: cover.width, height: cover.height }
    : preview && !platformOf(r) ? { src: preview.image, width: preview.width, height: preview.height } : { src: permissionOf(r) ? id : '' };
}
const coversOf = (list: { slug: string; items: string[]; cover?: string }[]) => pickCovers(list, id => pictureOf(id)?.src);
// Before the first render: the full records of the collection's members (the SSR build has them all), or of the index's covers.
// Which works those are depends on their records, so the index asks until it has what it needs; a failed load does not ask twice.
async function loadCovers() {
  const list = visibleCollections(facets, referencesFor(parseLocale(location.pathname).locale), showDrafts);
  for (let last = ''; ;) { const { missing } = coversOf(list), key = missing.join(' '); if (!key || key === last) return; last = key; await ensure(missing); }
}
export function prepare(slug: string) { const c = collectionBySlug(slug), topic = shownTopic(slug);
  // The membership is read from the index, so it comes first.
  return loadIndex().then(() => topic ? ensure(topic.examples.map(e => e.id)) : c ? ensure(collectionState(c, facets, references).members) : loadCovers(), () => {}); }
// A decision topic shares the /collections address space. Production shows only one a person marked ready (the prerender has
// already refused a ready topic that fails the gate, so the status is enough here); previews show drafts too.
const shownTopic = (slug: string) => { const topic = topicBySlug(slug); return topic && (showDrafts || topic.status === 'ready') ? topic : undefined; };

// A picture's shape, when its size is stored.
const shapeOf = (id: string) => { const p = pictureOf(id); return p?.src && p.width && p.height ? p.width / p.height : undefined; };
// Where a work hangs (collection-cards.ts): its row's frame for three columns (--r) and for two (--p), and how wide it is in each.
type Spot = { wide?: Hung; narrow?: Hung };
const spots = (works: { shape?: number; lead?: boolean; bare?: boolean }[]): Spot[] => { const wide = hang(works, 3), narrow = hang(works, 2); return works.map((_, i) => ({ wide: wide[i], narrow: narrow[i] })); };
const spotClass = ({ wide, narrow }: Spot) => [wide?.of === 2 && 'is-half', wide?.of === 1 && 'is-solo', narrow?.of === 1 && 'is-full'].filter(Boolean).join(' ') || undefined;
const frameOf = ({ wide, narrow }: Spot) => wide && narrow ? { '--r': +wide.frame.toFixed(4), '--p': +narrow.frame.toFixed(4) } as CSSProperties : undefined;
// A lead keeps its picture's own shape, trimmed to 5:4 when it is taller. Any other cover fills its row's frame, or hangs whole on a mat
// there. Without a stored size the picture is fitted whole. A work wider than a third of the page asks for the lead's picture sizes.
function Cover({ id, locale, spot }: { id: string; locale: Locale; spot?: Spot }) {
  const r = referenceOf(id), shape = shapeOf(id); if (!r) return null;
  const look = shape ? `${spot?.wide?.mat ? ' is-mat' : ''}${spot?.narrow?.mat ? ' is-mat-narrow' : ''}` : ' is-fitted';
  return <span className={`collection-cover${look}`} style={spot ? frameOf(spot) : { aspectRatio: shape ? Math.max(5 / 4, shape) : 1200 / 630 }}><ReferenceCover item={r} locale={locale} feed lead={!spot || (spot.wide?.of ?? 3) < 3}/></span>;
}

export function CollectionPage({ slug = '' }: { slug?: string }) {
  const topic = shownTopic(slug);
  return topic ? <TopicPage topic={topic} ready={topic.status === 'ready'}/> : <FacetCollectionPage slug={slug}/>;
}
function FacetCollectionPage({ slug }: { slug: string }) {
  const asked = useLocale(); useSyncExternalStore(subscribe, snapshot, snapshot);
  const strip = useRef<HTMLDivElement>(null), publishes = (at: Locale) => visibleCollections(facets, referencesFor(at), showDrafts);
  // A collection with too few references in reviewed English has no English page: that address serves the Chinese one (the
  // prerender, noindex), so the script renders the same rather than draft text.
  const own = publishes(asked), language = slug && !own.some(c => c.slug === slug) && publishes('zh').some(c => c.slug === slug) ? 'zh' : asked;
  const l = (k: keyof typeof m) => t(m[k], language), list = language === asked ? own : publishes(language), current = list.find(c => c.slug === slug);
  const listedTopics = topics.filter(tp => showDrafts || (tp.status === 'ready' && !isDraft(tp, language)));
  const title = current ? collectionTitle(current, current.items.length, language) : l('indexTitle');
  useEffect(() => { document.title = title; document.documentElement.lang = locales[language].htmlLang; }, [language, title]);
  // Centre the current name in the strip (sideways only, the page stays put), and fade each edge that has more names past it.
  useEffect(() => { const box = strip.current, on = box?.querySelector<HTMLElement>('[aria-current="page"]'); if (!box) return;
    if (on) box.scrollLeft += on.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - on.offsetWidth) / 2;
    const fade = () => { box.toggleAttribute('data-before', box.scrollLeft > 1); box.toggleAttribute('data-after', box.scrollLeft < box.scrollWidth - box.clientWidth - 1); };
    fade(); box.addEventListener('scroll', fade, { passive: true }); const size = new ResizeObserver(fade); size.observe(box);
    return () => { box.removeEventListener('scroll', fade); size.disconnect(); }; }, [slug, language]);
  const link = (c: typeof list[number]) => <a key={c.slug} href={localePath(`/collections/${c.slug}`, language)} aria-current={c.slug === slug ? 'page' : undefined}>{t(c.short, language)}</a>;
  // The strip keeps the other collections one tap away. "See all" leads to the whole list at the end: a mouse cannot easily scroll sideways.
  const channels = <nav className="collection-channels" aria-label={l('index')}><div className="site-shell"><div className="collection-strip" ref={strip}><a href={localePath('/collections', language)}>{l('all')}</a>{list.map(link)}</div>
    <a className="collection-see-all" href="#all-collections">{t(seeAll, language)(list.length)}</a></div></nav>;
  const crumbs = <nav className="collection-crumbs" aria-label={l('crumbs')}><a href={localePath('/', language)}>{l('home')}</a>{current && <><span aria-hidden="true">/</span><a href={localePath('/collections', language)}>{l('index')}</a></>}</nav>;
  const covers = current ? undefined : coversOf(list).covers;
  const works = current ? groupWorks(current.items.flatMap(id => { const r = referenceOf(id); return r ? [{ id, r, text: t(r.focus, language), size: pictureOf(id) }] : []; }), language) : [];
  const hung = spots(works.map(({ work, lead }) => ({ shape: shapeOf(work.id), lead: lead >= 0, bare: !work.size?.src })));
  const indexSpots = covers ? spots(list.map(c => ({ shape: shapeOf(covers.get(c.slug) ?? '') }))) : [];
  return <main className={`content-page collection-page collection-set${current ? ' collection-one' : ''}`}><SiteHeader language={language}/>
    {current ? <>
      <header className="site-shell collection-top">{crumbs}<h1>{t(current.title, language)}</h1><p className="collection-intro">{t(current.intro, language)}</p>
        <div className="collection-facts"><p>{t(count, language)(current.items.length)}</p><p className="collection-criteria">{l('criteria')}{t(current.criteria, language)}</p></div></header>
      {channels}
      {!current.ready && <div className="site-shell"><p className="collection-draft" role="note">{l('draft')} {t(reviewedCount, language)(current.reviewed)}</p></div>}
      <ul className="site-shell collection-works">{works.map(({ work: { id, r, text, size }, lead }, i) => { const note = cardIdea(text, language), bare = !size?.src, leads = lead >= 0, spot = hung[i];
        // The whole card is one link to our notes (a large touch target); the source is one tap further, on that page.
        return <li key={id} className={leads ? `is-lead${lead % 2 ? ' is-flipped' : ''}` : spotClass(spot)}><a className="collection-card" href={localePath(`/inspiration/${id}`, language)}>
          {/* A work without a picture shows its note where the picture would be, and does not repeat it below. */}
          {bare ? <span className={`collection-say${weight(note, language) > noteMax ? ' is-long' : ''}`} style={frameOf(spot)}>{note}</span> : <Cover id={id} locale={language} spot={leads ? undefined : spot}/>}
          <span className="collection-text">{leads && <span className="collection-idea">{note}</span>}<b>{titleOf(r, language)}</b>{!leads && !bare && <span className="collection-note">{note}</span>}
            <small>{sourceOf(r)}{facets[id]?.status === 'draft' && <em>{l('draftTag')}</em>}</small></span></a></li>; })}</ul>
      <section className="site-shell collection-end" id="all-collections" aria-labelledby="all-collections-title"><h2 id="all-collections-title">{l('everyOne')}</h2><ul>{list.map(c => <li key={c.slug}>{link(c)}</li>)}</ul>
        <div className="collection-yours"><p><b>{l('yours')}</b> {l('yoursNote')}</p><a href={localePath('/docs/install', language)}>{l('install')}</a></div></section>
    </> : <>
      <header className="site-shell collection-top">{crumbs}<h1>{l('index')}</h1><p className="collection-intro">{l('indexIntro')}</p>{list.length > 0 && <div className="collection-facts"><p>{t(collectionCount, language)(list.length)}</p></div>}</header>
      {list.length ? <ul className="site-shell collection-works">{list.map((c, i) => { const cover = covers?.get(c.slug);
        return <li key={c.slug} className={spotClass(indexSpots[i])}><a className="collection-card" href={localePath(`/collections/${c.slug}`, language)}>{cover && <Cover id={cover} locale={language} spot={indexSpots[i]}/>}
          <span className="collection-text"><b>{t(c.title, language)}</b><small>{t(count, language)(c.items.length)}{!c.ready && <em>{l('draftTag')}</em>}</small></span></a></li>; })}</ul>
        : <p className="site-shell">{l('empty')}</p>}
      {/* Decision topics published in this language (previews list drafts too, tagged): linked from here and from nowhere else in the feed. */}
      {listedTopics.length > 0 && <section className="site-shell collection-topics" aria-labelledby="collection-topics"><h2 id="collection-topics">{l('topics')}</h2><p>{l('topicsIntro')}</p>
        <ul>{listedTopics.map(tp => <li key={tp.slug}><a href={localePath(`/collections/${tp.slug}`, language)}>{t(tp.title, language)}</a>{(tp.status !== 'ready' || isDraft(tp, language)) && <em>{l('draftTag')}</em>}</li>)}</ul></section>}
    </>}
    <SiteFooter language={language}/></main>;
}
