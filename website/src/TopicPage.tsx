// A decision topic (src/topics.ts) in the collection page's style: the approaches to choose between, the examples sorted under
// them (each pictured by our structure diagram, TopicDiagram.tsx) with when to use and avoid each, a table of design observations, a brief to copy, and related guides.
import { useEffect, useState, useSyncExternalStore } from 'react';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { t, type Localized } from './i18n/localized';
import { localePath } from './i18n/locale-route';
import { useLocale } from './i18n/LocaleProvider';
import { isDraft, showDrafts } from './i18n/translations';
import { referenceOf, subscribe, snapshot } from './reference-library';
import { locales } from './i18n/locales';
import { titleOf } from './title';
import { DiagramTag, TopicDiagram } from './TopicDiagram';
import { titles as guideTitles } from 'virtual:articles/titles';
import { branded } from './title-width';
import { linked } from './CollectionParts';
import { topicBySlug, type Topic } from './topics';
// A decision topic shares the /collections address space (CollectionPage.tsx asks here for a slug that names no collection). Production
// shows only one a person marked ready (the prerender has already refused a ready topic that fails the gate, so the status is enough
// here); previews show drafts too.
export const shownTopic = (slug: string) => { const topic = topicBySlug(slug); return topic && (showDrafts || topic.status === 'ready') ? topic : undefined; };
const m = {
  draft: { zh: '预览：这一页是初稿，正式站不会显示，也不会被搜索引擎收录。', en: 'Preview: this page is a draft. The live site does not show it and search engines do not index it.' },
  intent: { zh: '这一页帮你决定', en: 'The decision' }, approaches: { zh: '有哪几种做法', en: 'The approaches' }, examples: { zh: '案例', en: 'Examples' },
  diagrams: { zh: '每张图是我们按原页结构画的示意图，不是截图：价格画成色条、功能画成短线，只保留方案名和标签原文。原页的样子以链接为准。', en: 'Each picture is our own diagram of the page’s structure, not a screenshot: prices are bars, features are lines, and only plan names and badges keep their original words. Follow the link for the page itself.' },
  use: { zh: '适合', en: 'Use when' }, avoid: { zh: '别用', en: 'Avoid when' }, compare: { zh: '设计观察对比', en: 'Design observations compared' },
  page: { zh: '页面', en: 'Page' }, brief: { zh: '可以直接用的需求', en: 'A brief to copy' },
  briefNote: { zh: '复制给你的 agent，让 variant-design 技能在你自己的项目里做出三个可比较的方向。', en: 'Copy it to your agent and the variant-design skill builds three comparable directions in your own project.' },
  copy: { zh: '复制需求', en: 'Copy brief' }, copied: { zh: '已复制', en: 'Copied' }, copyFailed: { zh: '无法访问剪贴板，请选中上面的文字手动复制。', en: 'Clipboard unavailable. Select the text above and copy it by hand.' },
  guides: { zh: '相关指南', en: 'Related guides' }, also: { zh: '更多 SaaS 定价页', en: 'More SaaS pricing pages' }, questions: { zh: '常见问题', en: 'Questions' },
} satisfies Record<string, Localized>;
const count = { zh: (n: number) => `${n} 个案例`, en: (n: number) => `${n} ${n === 1 ? 'example' : 'examples'}` };

export function TopicPage({ topic, ready }: { topic: Topic; ready: boolean }) {
  const language = useLocale(), [notice, setNotice] = useState(''); useSyncExternalStore(subscribe, snapshot, snapshot);
  // Unreviewed English falls back to Chinese where drafts are hidden, as the collection pages do.
  const at = showDrafts || !isDraft(topic, language) ? language : 'zh';
  const l = (k: keyof typeof m) => t(m[k], language), c = (v: Localized) => t(v, at), brief = c(topic.brief);
  async function copy() { try { if (!navigator.clipboard) throw new Error('no clipboard'); await navigator.clipboard.writeText(brief); setNotice(l('copied')); } catch { setNotice(l('copyFailed')); } }
  const nameOf = (id: string) => { const r = referenceOf(id); return r ? titleOf(r, at) : id; }, title = branded(c(topic.metaTitle));
  useEffect(() => { document.title = title; document.documentElement.lang = locales[language].htmlLang; }, [language, title]);
  return <main className="content-page collection-page topic-page" lang={at === language ? undefined : 'zh-CN'}><SiteHeader language={language}/>
    <header className="content-hero site-shell topic-hang collection-hero"><h1>{c(topic.title)}</h1><p className="collection-intro is-open">{c(topic.intro)}</p></header>
    {!ready && <div className="site-shell"><p className="collection-draft" role="note">{l('draft')}</p></div>}
    <section className="site-shell topic-section topic-hang"><h2>{l('intent')}</h2><p className="topic-lede">{c(topic.intent)}</p></section>
    <section className="site-shell topic-section topic-hang"><h2>{l('approaches')}</h2><ol className="topic-approaches">{topic.approaches.map(a => <li key={a.id}><a href={`#${a.id}`}><b>{c(a.name)}</b></a> <span>{c(a.summary)}</span> <small>{t(count, language)(topic.examples.filter(e => e.approach === a.id).length)}</small></li>)}</ol></section>
    <section className="site-shell topic-section"><header className="topic-hang"><h2>{l('examples')}</h2><p className="topic-note">{l('diagrams')}</p></header>
      {topic.approaches.map(a => { const list = topic.examples.filter(e => e.approach === a.id); return list.length ? <div key={a.id} id={a.id} className="topic-approach">
        <h3>{c(a.name)}</h3><ul className="topic-feed">{list.map(e => { const r = referenceOf(e.id); return r ? <li key={e.id}>
          <a className="collection-card" href={localePath(`/inspiration/${e.id}`, language)}><span className="collection-cover"><TopicDiagram diagram={e.diagram} locale={language} alt={c(e.diagram.alt)}/></span>
            <span className="work-text"><b>{titleOf(r, at)}</b><DiagramTag locale={language}/></span></a>
          <dl className="topic-when"><div><dt>{l('use')}</dt><dd>{c(e.useWhen)}</dd></div><div><dt>{l('avoid')}</dt><dd>{c(e.avoidWhen)}</dd></div></dl></li> : null; })}</ul></div> : null; })}</section>
    <section className="site-shell topic-section"><header className="topic-hang"><h2>{l('also')}</h2><p className="topic-note">{linked(c(topic.alsoNote), language)}</p></header>
      <ul className="topic-also">{topic.also.map(e => <li key={e.id}><a href={localePath(`/inspiration/${e.id}`, language)}>{nameOf(e.id)}</a> <span>{c(e.line)}</span></li>)}</ul></section>
    <section className="site-shell topic-section"><header className="topic-hang"><h2>{l('compare')}</h2><p className="topic-note">{c(topic.comparison.note)}</p></header>
      <div className="topic-table" tabIndex={0} role="region" aria-label={l('compare')}><table><thead><tr><th scope="col">{l('page')}</th>{topic.comparison.columns.map(col => <th key={col.key} scope="col">{c(col.label)}</th>)}</tr></thead>
        <tbody>{topic.comparison.rows.map(row => <tr key={row.id}><th scope="row"><a href={localePath(`/inspiration/${row.id}`, language)}>{nameOf(row.id)}</a></th>{topic.comparison.columns.map(col => <td key={col.key}>{c(row.cells[col.key])}</td>)}</tr>)}</tbody></table></div></section>
    <section className="site-shell topic-section topic-hang"><div><h2>{l('brief')}</h2><p className="topic-note">{l('briefNote')}</p></div>
      <div><pre className="guide-code topic-brief">{brief}</pre><button type="button" className="topic-copy" onClick={copy}>{l('copy')}</button><p className="topic-notice" role="status" aria-live="polite">{notice}</p></div></section>
    <section className="site-shell collection-faq" aria-labelledby="topic-faq"><h2 id="topic-faq">{l('questions')}</h2><div>{topic.faq.map(([q, a]) => <div key={q.en}><h3>{c(q)}</h3><p>{linked(c(a), language)}</p></div>)}</div></section>
    {topic.guides.length > 0 && <section className="site-shell topic-section topic-hang collection-yours"><h2>{l('guides')}</h2><ul className="topic-guides">{topic.guides.map(g => { const title = guideTitles[g]; return title ? <li key={g}><a href={localePath(g, language)}>{t(title, language)}</a></li> : null; })}</ul></section>}
    <SiteFooter language={language}/></main>;
}
