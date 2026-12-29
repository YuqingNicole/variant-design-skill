// /collections: every published collection with a cover of its own and its count. Both are worked out at build time (scripts/inspiration-split.mjs
// `collectionIndex`), so the page loads one small file and not the library, the facets or the collections' own texts.
import { useEffect } from 'react';
import { index as publicIndex } from 'virtual:inspiration/collection-index';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { t, type Localized } from './i18n/localized';
import { locales } from './i18n/locales';
import { useLocale } from './i18n/LocaleProvider';
import { localePath } from './i18n/locale-route';
import { lendPictures } from './reference-library';
import { useVideos } from './videos-access';
import { Cover, copy, count, shapeOf, spotClass, spots } from './CollectionParts';
const m = {
  ...copy, title: { zh: '设计合集 — Variant Design', en: 'Design collections — Variant Design' },
  intro: { zh: '按行业、页面模式、交互技法和视觉风格整理的参考合集。每一条都附出处和我们的笔记。', en: 'References grouped by industry, page pattern, interaction technique and visual style, each with its source and our notes.' },
  topics: { zh: '设计决策', en: 'Design decisions' }, topicsIntro: { zh: '一个设计决策一页：几种做法、各自适合什么情况，用真实页面对照。', en: 'One design decision per page: the approaches, when each fits, compared on real pages.' },
  empty: { zh: '还没有可以公开的合集。', en: 'No collections are public yet.' },
} satisfies Record<string, Localized>;
const collectionCount = { zh: (n: number) => `${n} 个合集`, en: (n: number) => `${n} collections` };

export function CollectionsIndex() {
  // The signed-in owner's counts and covers include the videos (videos-part.ts).
  const language = useLocale(), index = useVideos()?.collectionIndex ?? publicIndex, { list, topics } = index[language], l = (k: keyof typeof m) => t(m[k], language);
  lendPictures(index);
  useEffect(() => { document.title = t(m.title, language); document.documentElement.lang = locales[language].htmlLang; }, [language]);
  const shapes = list.map(c => shapeOf(c.picture)), hung = spots(shapes.map(shape => ({ shape })));
  return <main className="content-page collection-page collection-set"><SiteHeader language={language}/>
    <header className="site-shell collection-top"><nav className="collection-crumbs" aria-label={l('crumbs')}><a href={localePath('/', language)}>{l('home')}</a></nav><h1>{l('index')}</h1><p className="collection-intro">{l('intro')}</p>{list.length > 0 && <div className="collection-facts"><p>{t(collectionCount, language)(list.length)}</p></div>}</header>
    {list.length ? <ul className="site-shell collection-works">{list.map((c, i) => { const cover = c.cover && index.records[c.cover];
      return <li key={c.slug} className={spotClass(hung[i])}><a className="collection-card" href={localePath(`/collections/${c.slug}`, language)}>{cover && <Cover item={cover} shape={shapes[i]} locale={language} spot={hung[i]}/>}
        <span className="collection-text"><b>{c.title}</b><small>{t(count, language)(c.count)}{c.draft && <em>{l('draftTag')}</em>}</small></span></a></li>; })}</ul>
      : <p className="site-shell">{l('empty')}</p>}
    {/* Decision topics published in this language (previews list drafts too, tagged): linked from here and from nowhere else in the feed. */}
    {topics.length > 0 && <section className="site-shell collection-topics" aria-labelledby="collection-topics"><h2 id="collection-topics">{l('topics')}</h2><p>{l('topicsIntro')}</p>
      <ul>{topics.map(tp => <li key={tp.slug}><a href={localePath(`/collections/${tp.slug}`, language)}>{tp.title}</a>{tp.draft && <em>{l('draftTag')}</em>}</li>)}</ul></section>}
    <SiteFooter language={language}/></main>;
}
