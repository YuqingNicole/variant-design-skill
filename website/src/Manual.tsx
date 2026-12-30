import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Language } from './direction-engine';
import { guideListed, type GuideTable } from './guide-meta';
import { logs, names } from 'virtual:articles/manual';
import { localePath } from './i18n/locale-route';
import { rememberLocale } from './i18n/LocaleProvider';
import { locales, publishedLocales } from './i18n/locales';
import { t, type Localized } from './i18n/localized';
import { listsLanguage, showDrafts } from './i18n/translations';
import './manual.css';

// The one frame of the docs and guides (docs/design-system.md 12.33): head, numbered contents, reading column, facts.
const m = {
  contents: { zh: '目录', en: 'Contents' }, all: { zh: '全部文档', en: 'All documents' }, allGuides: { zh: '全部速查', en: 'All quick answers' },
  removed: { zh: '删去一节', en: 'Section removed' },
  overview: { zh: '概览', en: 'Overview' }, install: { zh: '安装与开始使用', en: 'Install & get started' }, answers: { zh: '速查', en: 'Quick answers' }, docs: { zh: '文档', en: 'Docs' }, changelog: { zh: '更新记录', en: 'Changelog' },
  facts: { zh: '文档信息', en: 'About this page' }, language: { zh: '语言', en: 'Language' }, history: { zh: '版本历史', en: 'Version history' },
  opening: { zh: '开头', en: 'Opening' }, published: { zh: '发布', en: 'Published' }, first: { zh: '最早记录', en: 'First record' },
} satisfies Record<string, Localized>;
export type Base = '/guides' | '/docs';
export type Contents = { id: string; label: string }[];
export type Fact = [label: Localized, value: ReactNode];
const figure = (i: number) => String(i + 1).padStart(2, '0');
export const lastRevised = (route: string) => logs[route]?.[0]?.[0];
const Chevron = () => <svg className="manual-chevron" viewBox="0 0 12 8" width="12" height="8" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1.5 1.75 6 6.25l4.5-4.5"/></svg>;

// The section being read: the last one whose heading has passed the top third of the window.
function useReading(contents: Contents) {
  const [at, setAt] = useState(0), ids = contents.map(c => c.id).join();
  useEffect(() => {
    const read = () => setAt(ids.split(',').reduce((last, id, i) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight / 3 ? i : last, 0));
    read(); addEventListener('scroll', read, { passive: true }); addEventListener('resize', read);
    return () => { removeEventListener('scroll', read); removeEventListener('resize', read); };
  }, [ids]);
  return at;
}
function Lists({ contents, at, base, route, language, onPick }: { contents: Contents; at: number; base: Base; route: string; language: Language; onPick?: () => void }) {
  const docs = base === '/docs', entry = (href: string, label: Localized) => [href, t(label, language)];
  const all = [entry(base, m.overview), ...(docs ? [entry('/docs/install', m.install)] : []), ...names[docs ? 'docs' : 'guides'].filter(g => guideListed(g, language, showDrafts)).map(g => entry(`${base}/${g.slug}`, g.short)),
    ...(docs ? [entry('/guides', m.answers), entry('/changelog', m.changelog)] : [entry('/docs', m.docs)])];
  return <>
    {contents.length > 0 && <nav className="manual-contents" aria-label={t(m.contents, language)}><ol>{contents.map((c, i) => <li key={c.id}><a href={`#${c.id}`} aria-current={i === at ? 'location' : undefined} onClick={onPick}><span className="manual-figure" aria-hidden="true">{figure(i)}</span><span>{c.label}</span></a></li>)}</ol></nav>}
    <nav className="manual-all" aria-label={t(docs ? m.all : m.allGuides, language)}><p>{t(docs ? m.all : m.allGuides, language)}</p><ul>{all.map(([href, label]) => <li key={href}><a href={localePath(href, language)} aria-current={href === route ? 'page' : undefined}>{label}</a></li>)}</ul></nav>
  </>;
}
// `hasOther`: the page exists in the other language. A row we cannot fill is left out, so a page without a recorded history has none.
function Facts({ route, language, facts, hasOther }: { route: string; language: Language; facts: Fact[]; hasOther: boolean }) {
  const log = logs[route] ?? [], article = route !== '/docs/install';
  const parts = (n: number[], i: number) => i === log.length - 1 ? t(article ? m.published : m.first, language) : !n.length ? t(m.opening, language) : !n[0] ? t(m.removed, language) : language === 'zh' ? `第 ${n.join('、')} 节` : `${n.length > 1 ? 'Sections' : 'Section'} ${n.join(', ')}`;
  return <aside className="manual-facts" aria-label={t(m.facts, language)}>
    <dl>{facts.map(([label, value]) => <div key={label.en}><dt>{t(label, language)}</dt><dd>{value}</dd></div>)}
      <div><dt>{t(m.language, language)}</dt><dd className="manual-languages">{publishedLocales.filter(l => l === language || hasOther && listsLanguage(l)).map(l => l === language ? <span key={l} aria-current="true">{locales[l].label}</span>
        : <a key={l} href={localePath(route, l)} hrefLang={locales[l].htmlLang} lang={locales[l].htmlLang} onClick={() => rememberLocale(l)}>{locales[l].label}</a>)}</dd></div></dl>
    {log.length > 0 && <details><summary>{t(m.history, language)}<Chevron/></summary><ol>{log.map(([date, n], i) => <li key={date}><time dateTime={date}>{date}</time><span>{parts(n, i)}</span></li>)}</ol></details>}
  </aside>;
}
export function Manual({ language, base, route, back, title, lede, action, contents = [], facts = [], hasOther = true, children }: { language: Language; base: Base; route: string; back: [href: string, label: string]; title: string; lede?: string; action?: ReactNode; contents?: Contents; facts?: Fact[]; hasOther?: boolean; children: ReactNode }) {
  const at = useReading(contents), bar = useRef<HTMLDetailsElement>(null), lists = { contents, at, base, route, language };
  return <div className="site-shell manual">
    <header className="manual-head"><p className="manual-back"><a href={localePath(back[0], language)}><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M13 8H3m4-4L3 8l4 4"/></svg>{back[1]}</a></p>
      <h1>{title}</h1>{lede && <p className="manual-lede">{lede}</p>}{action && <div className="manual-action">{action}</div>}</header>
    <details className="manual-bar" ref={bar}><summary><b>{t(m.contents, language)}</b>{contents[at] && <span><span className="manual-figure">{figure(at)}</span> {contents[at].label}</span>}<Chevron/></summary>
      <div><Lists {...lists} onPick={() => bar.current?.removeAttribute('open')}/></div></details>
    <div className="manual-side"><Lists {...lists}/></div>
    <article className="manual-text">{children}</article>
    <Facts route={route} language={language} facts={facts} hasOther={hasOther}/>
  </div>;
}
export const Heading = ({ n, children }: { n: number; children: ReactNode }) => <h2><span>{n}.</span> {children}</h2>;
export const Callout = ({ label, children }: { label: string; children: ReactNode }) => <div className="manual-callout" role="note"><p className="manual-label">{label}</p><p>{children}</p></div>;
// A wide table scrolls inside its own box.
export function DocTable({ table, language }: { table: GuideTable; language: Language }) {
  return <div className="manual-table" data-cols={table.head.length}><table><caption>{t(table.caption, language)}</caption>
    <thead><tr>{table.head.map(h => <th key={h.en} scope="col">{t(h, language)}</th>)}</tr></thead>
    <tbody>{table.rows.map(row => <tr key={row[0].en}>{row.map((cell, i) => i ? <td key={i}>{t(cell, language)}</td> : <th key={i} scope="row">{table.code ? <code>{t(cell, language)}</code> : t(cell, language)}</th>)}</tr>)}</tbody></table></div>;
}
