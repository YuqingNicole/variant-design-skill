// The site-wide search dialog, opened from the header's Search button, ⌘K / Ctrl+K anywhere, or / on a page without its own
// search field (SiteChrome.tsx SearchButton). It finds references (name, maker, platform, tag, reviewed facets, both languages'
// notes), guides and docs articles (title, answer, section text) and the published collection pages (title, intro), grouped by type, each a link to its page. This file and
// the index (`virtual:inspiration/search`, built from inspiration-data.ts) load only when the dialog first opens, so no page
// carries them up front. Matching is in global-search.ts. Signed in, opening a result saves the query to the account and an
// empty field lists those recent searches (search-history.ts); signed out it keeps no history.
import { useDeferredValue, useEffect, useMemo, useRef, useState, type KeyboardEvent as KeyEvent } from 'react';
import { createPortal } from 'react-dom';
import { t, type Localized } from './i18n/localized';
import { localePath } from './i18n/locale-route';
import { showDrafts } from './i18n/translations';
import type { Locale } from './i18n/locales';
import { sectionById, sectionPath } from './inspiration-sections';
import { excerpt, facetHits, groupHits, guideDoc, marks, searchFilterValues, searchGuides, searchReferences, sectionHit, type FilterDoc, type GuideDoc, type SearchDoc } from './global-search';
import { loadSearchCollections, loadSearchFilters, loadSearchIndex } from './global-search-index';
import { guides } from './guides-content';
import { docsArticles } from './docs-articles';
import { useSearchHistory } from './search-history';
import { useLeave } from './leave';
import { useVideos } from './videos-access';

const m = {
  dialog: { zh: '搜索全站', en: 'Search the site' }, placeholder: { zh: '搜索素材、作者、平台、标签或指南', en: 'Search references, makers, platforms, tags or guides' },
  close: { zh: '关闭', en: 'Close' }, loading: { zh: '正在载入索引…', en: 'Loading the index…' }, failed: { zh: '索引没有载入，请检查网络后重试。', en: 'The index did not load. Check the connection and try again.' },
  retry: { zh: '重试', en: 'Retry' }, guides: { zh: '指南与文章', en: 'Guides and articles' }, collections: { zh: '设计合集', en: 'Collections' }, filters: { zh: '筛选标签', en: 'Filters' }, try: { zh: '试试搜索', en: 'Try' },
  hint: { zh: '素材可按名称、作者、来源平台、标签和笔记搜索；指南按标题和正文，设计合集按标题和简介。中英文都可以。', en: 'Find references by name, maker, platform, tag or notes, guides by title or text, and collections by title or intro, in English or Chinese.' },
  none: { zh: '没有找到相关的素材或文章', en: 'Nothing matches' }, noneHint: { zh: '换个更短的词，或者换成英文 / 中文再试。', en: 'Try a shorter word, or the same idea in Chinese or English.' },
  keys: { zh: '↑↓ 选择 · ↵ 打开 · Esc 关闭', en: '↑↓ to move · ↵ to open · Esc to close' },
  recent: { zh: '最近搜索', en: 'Recent searches' }, clear: { zh: '清空', en: 'Clear all' }, clearLabel: { zh: '清空最近搜索', en: 'Clear recent searches' },
  unsaved: { zh: '没能把搜索历史保存到账号，下次搜索时会再试。', en: 'Your search history could not be saved to your account. It will try again on your next search.' },
} satisfies Record<string, Localized>;
const removeLabel: Localized<(term: string) => string> = { zh: term => `删除“${term}”`, en: term => `Remove “${term}”` };
const examples: Localized<string[]> = { zh: ['深色', '定价页', '微交互', 'Linear', 'Behance', '撤回'], en: ['Dark', 'Pricing', 'Micro-interaction', 'Linear', 'Behance', 'Undo'] };
const perGroup = 5, perFilters = 4;
const count = (n: number, language: Locale) => language === 'zh' ? `${n} 条结果` : `${n} result${n === 1 ? '' : 's'}`;
const tagged = (n: number, language: Locale) => language === 'zh' ? `${n} 条素材` : `${n} reference${n === 1 ? '' : 's'}`;
const more = (n: number, language: Locale) => language === 'zh' ? `在该分区查看全部 ${n} 条` : `See all ${n} in this section`;
const guideList: GuideDoc[] = [...guides, ...docsArticles].map(guideDoc);

type Option = { key: string; href: string; group: string; kind: 'reference' | 'guide' | 'more' | 'filter'; title: string; meta?: string; text?: string };
const Marked = ({ text, query }: { text: string; query: string }) => <>{marks(text, query).map((part, i) => i % 2 ? <mark key={i}>{part}</mark> : part)}</>;
const Glyph = ({ d }: { d: string }) => <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>;


export { loadSearchIndex } from './global-search-index';

export function GlobalSearch({ language, onClose }: { language: Locale; onClose: () => void }) {
  const l = (k: keyof typeof m) => t(m[k], language), input = useRef<HTMLInputElement>(null), root = useRef<HTMLDivElement>(null), list = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(''), query = useDeferredValue(value.trim()), [docs, setDocs] = useState<SearchDoc[] | null>(null), [failed, setFailed] = useState(false), [active, setActive] = useState(0);
  const [filters, setFilters] = useState<FilterDoc[]>([]), [sets, setSets] = useState<GuideDoc[]>([]);
  const layer = useRef<HTMLDivElement>(null); useLeave(layer);
  const load = () => { setFailed(false); loadSearchIndex().then(setDocs, () => setFailed(true)); loadSearchFilters().then(setFilters, () => {}); loadSearchCollections().then(setSets, () => {}); };
  const history = useSearchHistory(), used = () => { history.add(query, true); };
  // Read again when the owner's Videos records arrive or leave.
  useEffect(load, [useVideos()]);
  const other = language === 'zh' ? 'en' : 'zh';
  const { groups, options, total } = useMemo(() => {
    const options: Option[] = [], groups: { id: string; label: string; options: Option[] }[] = [];
    if (!query) return { groups, options, total: 0 };
    const refs = groupHits(searchReferences(docs ?? [], query, { locale: language, drafts: showDrafts }), d => d.s, perGroup);
    const found = groupHits(searchGuides(guideList, query, { locale: language, drafts: showDrafts }), () => 'guides', perGroup);
    // Collection pages (review M5): matched like guides, by title then intro; the build lists only the ones it publishes.
    const collected = groupHits(searchGuides(sets, query, { locale: language, drafts: showDrafts }), () => 'collections', perGroup);
    let total = 0;
    // A filter value named like the query comes first: it opens Inspiration filtered by it, e.g. every reference tagged Light.
    const values = searchFilterValues(filters, query).slice(0, perFilters);
    if (values.length) {
      const rows: Option[] = values.map(({ item: f }) => ({ key: 'f:' + f.code, href: localePath('/', language) + '?' + new URLSearchParams({ f: f.code }), group: 'filters', kind: 'filter', title: t(f.label, language), meta: `${t(f.group, language)} · ${tagged(f.n, language)}` }));
      total += rows.length; options.push(...rows); groups.push({ id: 'filters', label: l('filters'), options: rows });
    }
    for (const g of [...refs, ...found, ...collected].sort((a, b) => b.best - a.best)) {
      const isGuide = g.id === 'guides' || g.id === 'collections', label = isGuide ? l(g.id as 'guides' | 'collections') : t(sectionById(g.id)?.name ?? { zh: g.id, en: g.id }, language), rows: Option[] = [];
      total += g.total;
      for (const { item } of g.hits) {
        if (isGuide) {
          const doc = item as GuideDoc, section = sectionHit(doc, query), body = section ? `${t(section.heading, language)} — ${section.text[language] || section.text[other]}` : doc.answer[language] || doc.answer[other];
          rows.push({ key: 'g:' + doc.href, href: localePath(doc.href, language) + (section ? '#' + section.id : ''), group: g.id, kind: 'guide', title: doc.title[language] || doc.title[other], text: excerpt(body, query) });
        } else {
          const doc = item as SearchDoc, note = [doc.d?.[language], doc.a?.[language], doc.x, doc.d?.[other], doc.a?.[other]].find(s => s && marks(s, query).length > 1) ?? doc.a?.[language] ?? doc.d?.[language];
          rows.push({ key: 'r:' + doc.id, href: localePath(`/inspiration/${doc.id}`, language), group: g.id, kind: 'reference', title: doc.n, meta: [doc.t, doc.by?.[0] ?? doc.p, doc.pl, ...facetHits(doc, query, language).slice(0, 2)].filter(Boolean).join(' · '), text: note && excerpt(note, query) });
        }
      }
      if (!isGuide && g.total > g.hits.length) rows.push({ key: 'm:' + g.id, href: localePath(sectionPath(g.id), language) + '?' + new URLSearchParams({ q: query, search: 'global' }), group: g.id, kind: 'more', title: more(g.total, language) });
      options.push(...rows);
      groups.push({ id: g.id, label, options: rows });
    }
    return { groups, options, total };
  }, [query, docs, filters, sets, language]);
  useEffect(() => setActive(0), [query]);
  // The list can also shrink under the same query, when the owner's Videos leave with a sign-out.
  useEffect(() => setActive(a => a < options.length ? a : 0), [options]);
  // Keep the highlighted row in view while the arrows move through a long list.
  useEffect(() => { list.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }); }, [active, options]);
  // A modal: focus starts in the field, Tab wraps inside the dialog, Escape closes it, and focus returns to what opened it.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab' || !root.current) return;
      const items = [...root.current.querySelectorAll<HTMLElement>('input,button,a[href]:not([tabindex="-1"])')].filter(el => !el.hasAttribute('disabled'));
      const first = items[0], last = items.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    };
    const overflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    addEventListener('keydown', onKey);
    return () => { removeEventListener('keydown', onKey); document.body.style.overflow = overflow; if (before?.isConnected) before.focus({ preventScroll: true }); };
  }, []);
  const onFieldKey = (e: KeyEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing || !options.length) return;// an IME choosing characters owns the arrows and Enter
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setActive(a => (a + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length); }
    else if (e.key === 'Enter') { e.preventDefault(); const o = options[active]; if (o) { used(); location.assign(o.href); } }
  };
  const id = (i: number) => `gs-option-${i}`, loading = !docs && !failed && Boolean(query);
  let index = -1;
  // Rendered on <body>, like the phone search sheet: a transformed ancestor would otherwise trap the fixed layer.
  return createPortal(<div ref={layer} className="gs-layer content-page" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div ref={root} className="gs-panel" role="dialog" aria-modal="true" aria-label={l('dialog')}>
      <div className="gs-field">
        <Glyph d="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM14 14l-3.5-3.5"/>
        <input ref={input} type="search" role="combobox" aria-label={l('dialog')} aria-expanded={options.length > 0} aria-controls="gs-results" aria-autocomplete="list"
          aria-activedescendant={options.length ? id(active) : undefined} enterKeyHint="go" autoComplete="off" spellCheck={false}
          value={value} placeholder={l('placeholder')} onChange={e => setValue(e.target.value)} onKeyDown={onFieldKey}/>
        <button type="button" className="gs-close" onClick={onClose} aria-label={l('close')}><span aria-hidden="true">Esc</span></button>
      </div>
      <p className="gs-visually-hidden" role="status" aria-live="polite">{query && docs ? total ? count(total, language) : l('none') : ''}</p>
      <div className="gs-body" ref={list}>
        {!query && history.terms.length > 0 && <section className="gs-recent" aria-labelledby="gs-recent-label">
          <header><p className="gs-label" id="gs-recent-label">{l('recent')}</p><button type="button" className="gs-clear" aria-label={l('clearLabel')} onClick={() => { history.clear(); input.current?.focus(); }}>{l('clear')}</button></header>
          <ul className="gs-chips">{history.terms.map(x => <li key={x}><button type="button" onClick={() => { setValue(x); input.current?.focus(); }}>{x}</button>
            <button type="button" className="gs-remove" aria-label={t(removeLabel, language)(x)} onClick={() => { history.remove(x); input.current?.focus(); }}><Glyph d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></button></li>)}</ul></section>}
        {history.failed && <p className="gs-note gs-unsaved" role="alert">{l('unsaved')}</p>}
        {!query && <div className="gs-start"><p>{l('hint')}</p><p className="gs-label">{l('try')}</p>
          <div className="gs-chips">{t(examples, language).map(x => <button key={x} type="button" onClick={() => { setValue(x); input.current?.focus(); }}>{x}</button>)}</div></div>}
        {loading && <p className="gs-note">{l('loading')}</p>}
        {failed && <div className="gs-note" role="alert">{l('failed')} <button type="button" className="gs-retry" onClick={load}>{l('retry')}</button></div>}
        <div id="gs-results" role="listbox" aria-label={l('dialog')} hidden={!options.length}>
          {groups.map(g => <div key={g.id} role="group" aria-labelledby={`gs-group-${g.id}`} className="gs-group">
            <p className="gs-label" id={`gs-group-${g.id}`} role="presentation">{g.label}</p>
            {g.options.map(o => { const i = ++index; return <a key={o.key} id={id(i)} role="option" aria-selected={i === active} tabIndex={-1} href={o.href}
              className={`gs-option gs-${o.kind}`} onClick={used} onAuxClick={used} onMouseMove={() => { if (i !== active) setActive(i); }}>
              <span className="gs-title">{o.kind === 'more' ? o.title : <Marked text={o.title} query={query}/>}</span>
              {o.meta && <span className="gs-meta"><Marked text={o.meta} query={query}/></span>}
              {o.text && <span className="gs-text"><Marked text={o.text} query={query}/></span>}
            </a>; })}
          </div>)}
        </div>
        {query && docs && !options.length && <div className="gs-empty"><p className="gs-empty-title">{l('none')}{language === 'zh' ? `：“${query}”` : ` “${query}”`}</p><p>{l('noneHint')}</p></div>}
      </div>
      <p className="gs-foot" aria-hidden="true">{l('keys')}</p>
    </div>
  </div>, document.body);
}
