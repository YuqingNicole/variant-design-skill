import { useEffect, useState } from 'react';
import type { Language } from './direction-engine';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { guideListed, guideRoute, guideTitle, hubMeta, type GuideCard, type GuidePart } from './guide-meta';
import { branded } from './title-width';
import { loadArticle, loadList } from 'virtual:articles/loader';
import { t, type Localized } from './i18n/localized';
import './content-pages.css';
import { useLocale } from './i18n/LocaleProvider';
import { localePath } from './i18n/locale-route';
import { showDrafts } from './i18n/translations';
import { linkShown } from './case-visibility';

const m = {
  title: { zh: '指南', en: 'Guides' },
  intro: { zh: '用 AI 做界面时常见问题的回答。开头直接给结论，后面是步骤和实测记录。', en: 'Answers to common questions about designing interfaces with AI. Each starts with the answer, then gives steps and recorded runs.' },
  missing: { zh: '页面不存在', en: 'Not found' },
  back: { zh: '返回指南', en: 'Back to guides' },
  start: { zh: '安装并开始使用', en: 'Install and get started' },
  updated: { zh: '发布于', en: 'Published' },
  contents: { zh: '本页内容', en: 'On this page' },
  next: { zh: '接着读', en: 'Read next' },
} satisfies Record<string, Localized>;

const hub = {
  title: { zh: '文档', en: 'Docs' },
  intro: { zh: '怎样用 AI 做出高质量的界面：从安装技能，到比较方向、检查结果、定动效规则和测量页面。每篇都来自我们实际跑过的记录，并写明没有验证的部分。', en: 'How to make good interfaces with AI: from installing the skill to comparing directions, checking the result, setting motion rules and measuring the page. Each article comes from runs we actually did and says what was not verified.' },
  installTitle: { zh: '安装与开始使用', en: 'Install and get started' },
  installBody: { zh: '安装技能，确认可用，然后在你的项目里走完一次：生成、比较、试改、撤回、接入。', en: 'Install the skill, confirm it works, then go through one full loop in your project: generate, compare, refine, undo, integrate.' },
  startLabel: { zh: '从这里开始', en: 'Start here' },
  articleLabel: { zh: '文章', en: 'Article' },
  answersLabel: { zh: '速查', en: 'Quick reference' },
  answers: { zh: '常见问题的回答', en: 'Quick answers' },
  answersBody: { zh: '比较方向、撤回修改、避免千篇一律、选择 Git 还是快照、给参考标明来源。', en: 'Comparing directions, undoing changes, avoiding generic results, Git or snapshots, and sourcing references.' },
  changelogLabel: { zh: '更新记录', en: 'Changelog' },
  changelog: { zh: '每个版本改了什么', en: 'What changed in each version' },
  changelogBody: { zh: '技能和网站的改动按版本分组，标出当前版本和日期。', en: 'Skill and website changes grouped by version, with the current version and dates.' },
} satisfies Record<string, Localized>;

type Base = '/guides' | '/docs';
// The page for an address: an article's own file (scripts/articles-split.mjs), or the index's titles and summaries.
export async function guidesPage(base: Base, slug?: string) {
  const pool = base === '/docs' ? 'docs' : 'guides';
  return slug ? <GuidesPage base={base} slug={slug} part={await loadArticle(pool, slug)}/> : <GuidesPage base={base} list={await loadList(pool)}/>;
}
export function GuidesPage({ slug, base = '/guides', part, list = [] }: { slug?: string; base?: Base; part?: GuidePart; list?: GuideCard[] }) {
  const language = useLocale(), visible = list.filter(g => guideListed(g, language, showDrafts));
  // The two pages after this one in its own list; none when this language does not publish it.
  const next = part?.next[language] ?? [], guide = part?.next[language] ? part.guide : undefined, known = !slug || !!guide;
  const contents = guide?.sections.map(s => <a key={s.id} href={`#${s.id}`}>{t(s.heading, language)}</a>);
  const title = guide ? t(guide.title, language) : t(known ? (base === '/docs' ? hub.title : m.title) : m.missing, language);
  const docTitle = guide ? guideTitle(guide, language) : branded(known ? hubMeta[base].title[language] : title);
  useEffect(() => {
    document.title = docTitle; document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  }, [docTitle, language]);
  return <main className={`content-page${guide ? ' article-page' : ''}`}><SiteHeader language={language}/>
    {guide ? <div className="site-shell article">
      <aside className="article-side"><nav aria-label={t(m.contents, language)}>{contents}</nav></aside>
      <article>
        <p className="article-crumb"><a href={localePath(base,language)}>{t(base === '/docs' ? hub.title : m.title, language)}</a><span aria-hidden="true">/</span><span>{t(m.updated, language)} <time dateTime={guide.publishedAt}>{guide.publishedAt}</time></span></p>
        <h1>{title}</h1><p className="article-answer">{t(guide.answer, language)}</p>
        <details className="article-contents"><summary>{t(m.contents, language)}</summary><nav aria-label={t(m.contents, language)}>{contents}</nav></details>
        {guide.sections.map(s => <section id={s.id} key={s.id}><h2>{t(s.heading, language)}</h2>
        {s.body.map(p => <p key={p.zh}>{t(p, language)}</p>)}
        {s.list && <ul>{s.list.map(item => <li key={item.zh}>{t(item, language)}</li>)}</ul>}
        {s.code && <pre className="guide-code"><code>{t(s.code, language)}</code></pre>}
        {s.media && <div className="guide-media">{s.media.map(f => <figure key={f.src}>{f.src.endsWith('.mp4') ? <video src={f.src} poster={f.poster} width={f.width} height={f.height} controls muted loop playsInline preload="metadata" aria-label={t(f.alt, language)}/> : <img src={f.src} width={f.width} height={f.height} loading="lazy" alt={t(f.alt, language)}/>}{f.caption && <figcaption>{t(f.caption, language)}</figcaption>}</figure>)}</div>}
        {s.link && linkShown(s.link.href) && <p className="content-link"><a href={localePath(s.link.href,language)}>{t(s.link.label, language)} →</a></p>}
        </section>)}
        <div className="article-end">{next.length > 0 && <><h2>{t(m.next, language)}</h2>{next.map(g => <a className="article-next" key={g.slug} href={localePath(guideRoute(g),language)}><b>{t(g.title, language)}</b><span>{t(g.answer, language)}</span></a>)}</>}
          <p className="content-link"><a href={localePath('/docs/install',language)}>{t(m.start, language)}</a></p></div>
      </article>
    </div> : <>
      <header className="content-hero site-shell"><h1>{title}</h1>{known ? <p>{t(base === '/docs' ? hub.intro : m.intro, language)}</p> : <p><a href={localePath(base,language)}>{t(m.back, language)}</a></p>}</header>
      {known && <section className={`site-shell guide-list${base === '/docs' ? ' docs-hub' : ''}`}>
        {base === '/docs' && <article className="docs-start"><small>{t(hub.startLabel, language)}</small><h2><a href={localePath('/docs/install',language)}>{t(hub.installTitle, language)}</a></h2><p>{t(hub.installBody, language)}</p></article>}
        {visible.map(g => <article key={g.slug} className={base === '/docs' ? 'docs-card' : undefined}>{base === '/docs' && <small>{t(hub.articleLabel, language)} · {g.publishedAt}</small>}<h2><a href={localePath(guideRoute(g),language)}>{t(g.title, language)}</a></h2><p>{t(g.answer, language)}</p></article>)}
        {base === '/docs' && <article className="docs-answers"><small>{t(hub.answersLabel, language)}</small><h2><a href={localePath('/guides',language)}>{t(hub.answers, language)}</a></h2><p>{t(hub.answersBody, language)}</p></article>}
        {base === '/docs' && <article className="docs-changelog"><small>{t(hub.changelogLabel, language)}</small><h2><a href={localePath('/changelog',language)}>{t(hub.changelog, language)}</a></h2><p>{t(hub.changelogBody, language)}</p></article>}
      </section>}
    </>}
    <SiteFooter language={language}/></main>;
}
