import { useEffect } from 'react';
import type { Language } from './direction-engine';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { guideListed, guideRoute, guideTitle, hubMeta, plainHeading, type GuideCard, type GuidePart } from './guide-meta';
import { branded } from './title-width';
import { loadArticle, loadList } from 'virtual:articles/loader';
import { t, type Localized } from './i18n/localized';
import { Callout, DocTable, Heading, lastRevised, Manual, type Base, type Fact } from './Manual';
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
  backDocs: { zh: '返回文档', en: 'Back to docs' }, backHome: { zh: '返回首页', en: 'Back to home' },
  updated: { zh: '更新', en: 'Updated' }, published: { zh: '发布', en: 'Published' }, type: { zh: '类型', en: 'Type' }, audience: { zh: '适合', en: 'Audience' }, answer: { zh: '速查', en: 'Quick answer' },
  print: { zh: '打印或存为 PDF', en: 'Print or save as PDF' },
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
  articles: { zh: '文章', en: 'Articles' }, more: { zh: '接着看', en: 'More' },
  audience: { zh: '用编码 Agent 做界面的人', en: 'People designing with a coding agent' }, answersAudience: { zh: '用 AI 做界面的人', en: 'People designing with AI' },
  changelog: { zh: '每个版本改了什么', en: 'What changed in each version' },
  changelogBody: { zh: '技能和网站的改动按版本分组，标出当前版本和日期。', en: 'Skill and website changes grouped by version, with the current version and dates.' },
} satisfies Record<string, Localized>;

// The page for an address: an article's own file (scripts/articles-split.mjs), or the index's titles and summaries.
export async function guidesPage(base: Base, slug?: string) {
  const pool = base === '/docs' ? 'docs' : 'guides';
  return slug ? <GuidesPage base={base} slug={slug} part={await loadArticle(pool, slug)}/> : <GuidesPage base={base} list={await loadList(pool)}/>;
}
const PrintButton = ({ language }: { language: Language }) => <button type="button" className="content-button" onClick={() => print()}>{t(m.print, language)}</button>;
const time = (date: string) => <time dateTime={date}>{date}</time>;
export function GuidesPage({ slug, base = '/guides', part, list = [] }: { slug?: string; base?: Base; part?: GuidePart; list?: GuideCard[] }) {
  const language = useLocale(), visible = list.filter(g => guideListed(g, language, showDrafts)), docs = base === '/docs', home = docs ? hub.title : m.title;
  // The two pages after this one in its own list; none when this language does not publish it.
  const next = part?.next[language] ?? [], guide = part?.next[language] ? part.guide : undefined, known = !slug || !!guide;
  const title = guide ? t(guide.title, language) : t(known ? home : m.missing, language);
  const docTitle = guide ? guideTitle(guide, language) : branded(known ? hubMeta[base].title[language] : title);
  useEffect(() => {
    document.title = docTitle; document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  }, [docTitle, language]);
  const frame = { language, base, title };
  return <main className={`content-page${known ? ' manual-page' : ''}`}><SiteHeader language={language}/>
    {guide ? <Manual {...frame} route={guideRoute(guide)} back={[base, t(docs ? m.backDocs : m.back, language)]} action={<PrintButton language={language}/>} hasOther={guideListed(guide, 'en', showDrafts)}
      contents={guide.sections.map(s => ({ id: s.id, label: plainHeading(t(s.heading, language)) }))}
      facts={[...(guide.updatedAt ? [[m.updated, time(guide.updatedAt)] as Fact] : []), [m.published, time(guide.publishedAt)], [m.type, t(docs ? hub.articleLabel : m.answer, language)], [m.audience, t(guide.audience, language)]]}>
      <p className="manual-answer">{t(guide.answer, language)}</p>
      {guide.sections.map((s, i) => <section id={s.id} key={s.id}><Heading n={i + 1}>{plainHeading(t(s.heading, language))}</Heading>
        {s.body.map(p => <p key={p.zh}>{t(p, language)}</p>)}
        {s.list && <ul>{s.list.map(item => <li key={item.zh}>{t(item, language)}</li>)}</ul>}
        {s.table && <DocTable table={s.table} language={language}/>}
        {s.code && <pre><code>{t(s.code, language)}</code></pre>}
        {s.media && <div className="guide-media">{s.media.map(f => <figure key={f.src}>{f.src.endsWith('.mp4') ? <video src={f.src} poster={f.poster} width={f.width} height={f.height} controls muted loop playsInline preload="metadata" aria-label={t(f.alt, language)}/> : <img src={f.src} width={f.width} height={f.height} loading="lazy" alt={t(f.alt, language)}/>}{f.caption && <figcaption>{t(f.caption, language)}</figcaption>}</figure>)}</div>}
        {s.note && <Callout label={t(s.note.label, language)}>{t(s.note.text, language)}</Callout>}
        {s.link && linkShown(s.link.href) && <p className="manual-link"><a href={localePath(s.link.href,language)}>{t(s.link.label, language)}</a></p>}
      </section>)}
      <div className="manual-end">{next.length > 0 && <><h2>{t(m.next, language)}</h2>{next.map(g => <a className="manual-next" key={g.slug} href={localePath(guideRoute(g),language)}><b>{t(g.title, language)}</b><span>{t(g.answer, language)}</span></a>)}</>}
        <p className="manual-link"><a href={localePath('/docs/install',language)}>{t(m.start, language)}</a></p></div>
    </Manual> : known ? <Manual {...frame} route={base} back={['/', t(m.backHome, language)]} lede={t(docs ? hub.intro : m.intro, language)}
      contents={(docs ? [['start', hub.startLabel], ['articles', hub.articles], ['more', hub.more]] as const : [['answers', hub.answers], ['more', hub.more]] as const).map(([id, label]) => ({ id, label: t(label, language) }))}
      facts={[[m.updated, time([...visible.map(g => lastRevised(guideRoute(g)) ?? g.publishedAt), ...(docs ? [lastRevised('/docs/install') ?? ''] : [])].sort().at(-1)!)], [docs ? hub.articles : hub.answersLabel, language === 'zh' ? `${visible.length} 篇` : String(visible.length)], [m.audience, t(docs ? hub.audience : hub.answersAudience, language)]]}>
      {docs && <section id="start"><Heading n={1}>{t(hub.startLabel, language)}</Heading><a className="manual-start" href={localePath('/docs/install',language)}><h3>{t(hub.installTitle, language)}</h3><p>{t(hub.installBody, language)}</p></a></section>}
      <section id={docs ? 'articles' : 'answers'}><Heading n={docs ? 2 : 1}>{t(docs ? hub.articles : hub.answers, language)}</Heading>
        <div className="manual-list">{visible.map(g => <a key={g.slug} href={localePath(guideRoute(g),language)}><h3>{t(g.title, language)}</h3><p>{t(g.answer, language)}</p></a>)}</div></section>
      <section id="more"><Heading n={docs ? 3 : 2}>{t(hub.more, language)}</Heading><div className="manual-list">
        {(docs ? [['/guides', hub.answers, hub.answersBody], ['/changelog', hub.changelog, hub.changelogBody]] as const : [['/docs/install', hub.installTitle, hub.installBody], ['/docs', hub.title, hub.intro]] as const).map(([href, name, body]) => <a key={href} href={localePath(href,language)}><h3>{t(name, language)}</h3><p>{t(body, language)}</p></a>)}</div></section>
    </Manual> : <header className="content-hero site-shell"><h1>{title}</h1><p><a href={localePath(base,language)}>{t(docs ? m.backDocs : m.back, language)}</a></p></header>}
    <SiteFooter language={language}/></main>;
}
