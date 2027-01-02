// The feed's filter panel (2026-12-12): every facet group with its values and how many references each would show, several
// values at once. Loaded on demand from InspirationPage the first time it opens or a link carries `?f=`, so the home script
// stays the same. On desktop it is a column beside the works; on phones it is a full-screen sheet with a "show results" button, the way
// shopping apps filter. The choice lives in the URL (filter-match.ts), so a filtered feed can be shared.
import { useEffect, useRef, useState } from 'react';
import { t, type Localized } from './i18n/localized';
import type { Locale } from './i18n/locales';
import { filterCounts } from './filter-counts';
import { byGroup, passes } from './filter-match';
import { useLeave } from './leave';
import { filterGroups, knownFilters, labelOf, groupById } from './reference-filters';

const m = {
  title: { zh: '筛选', en: 'Filters' }, clear: { zh: '清除筛选', en: 'Clear filters' }, close: { zh: '关闭筛选', en: 'Close filters' },
  more: { zh: '更多', en: 'More' }, less: { zh: '收起', en: 'Less' }, remove: { zh: '去掉筛选', en: 'Remove filter' },
  note: { zh: '同一组里多选是“或”，不同组之间是“且”。数字是选上后会显示的条数。', en: 'Values in one group widen the list; values in different groups narrow it. Numbers are what each choice would show.' },
} satisfies Record<string, Localized>;
// The feed's test for a reference's codes, handed over with the panel so the feed's own script does not carry the matching.
export const matcher = (chosen: readonly string[]) => { const groups = byGroup(chosen); return (codes?: readonly string[]) => passes(codes, groups); };
const show = (n: number): Localized => ({ zh: `查看 ${n} 条`, en: `Show ${n} ${n === 1 ? 'result' : 'results'}` });
const folded = 8;
const Glyph = ({ d }: { d: string }) => <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>;
const close = 'M4 4l8 8M12 4l-8 8';

export function FilterPanel({ language, rows, chosen, results, onChange, onClose }: {
  language: Locale; rows: readonly { fx?: readonly string[] }[]; chosen: string[]; results: number;
  onChange: (next: string[]) => void; onClose: () => void;
}) {
  const l = (k: keyof typeof m) => t(m[k], language), root = useRef<HTMLElement>(null), [open, setOpen] = useState<Set<string>>(new Set());
  useLeave(root, 1);
  const counts = filterCounts(rows, chosen), picked = new Set(chosen);
  // Focus moves into the panel when it opens and back to the button that opened it when it closes; Escape closes it.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    root.current?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); onClose(); } };
    addEventListener('keydown', onKey);
    return () => { removeEventListener('keydown', onKey); if (before?.isConnected) before.focus({ preventScroll: true }); };
  }, []);
  const toggle = (code: string) => onChange(picked.has(code) ? chosen.filter(c => c !== code) : [...chosen, code]);
  const groups = filterGroups.map(g => {
    // A value no reference here carries is hidden, unless it is chosen (a shared link), so it can be taken off.
    const values = Object.entries(g.values).flatMap(([v, label]) => { const code = `${g.id}:${v}`, n = counts.get(code) ?? 0; return n || picked.has(code) ? [{ code, label, n }] : []; });
    return { g, values };
  }).filter(x => x.values.length > 0);
  return <section ref={root} className="filter-panel" aria-labelledby="filter-panel-title">
    <header className="filter-panel-head">
      <h2 id="filter-panel-title" tabIndex={-1}>{l('title')}</h2>
      {chosen.length > 0 && <button type="button" className="filter-panel-clear" onClick={() => onChange([])}>{l('clear')}</button>}
      <button type="button" className="filter-panel-close" aria-label={l('close')} onClick={onClose}><Glyph d={close}/></button>
    </header>
    <div className="filter-panel-body">
      <p className="filter-panel-note">{l('note')}</p>
      {groups.map(({ g, values }) => {
        const unfolded = open.has(g.id), list = unfolded ? values : values.filter((v, i) => i < folded || picked.has(v.code));
        return <div key={g.id} className="filter-group" role="group" aria-labelledby={`filter-group-${g.id}`}>
          <h3 id={`filter-group-${g.id}`}>{t(g.name, language)}</h3>
          <div className="filter-values">
            {list.map(v => <button key={v.code} type="button" aria-pressed={picked.has(v.code)} onClick={() => toggle(v.code)}>{t(v.label, language)} <small>{v.n}</small></button>)}
            {values.length > folded && <button type="button" className="filter-more" aria-expanded={unfolded} onClick={() => setOpen(s => { const n = new Set(s); if (n.has(g.id)) n.delete(g.id); else n.add(g.id); return n; })}>{l(unfolded ? 'less' : 'more')}{!unfolded && <small>{values.length - list.length}</small>}</button>}
          </div>
        </div>;
      })}
    </div>
    <footer className="filter-panel-foot"><button type="button" onClick={onClose}>{t(show(results), language)}</button></footer>
  </section>;
}

// The chosen filters as removable chips above the results, with "Clear filters" when there are two or more.
export function FilterChips({ language, chosen, onChange }: { language: Locale; chosen: string[]; onChange: (next: string[]) => void }) {
  const l = (k: keyof typeof m) => t(m[k], language), list = knownFilters(chosen);
  if (!list.length) return null;
  return <div className="filter-chips" role="group" aria-label={l('title')}>
    {list.map(code => { const label = t(labelOf(code)!, language), group = t(groupById(code.split(':')[0])!.name, language);
      return <button key={code} type="button" aria-label={`${l('remove')}：${group} · ${label}`} onClick={() => onChange(chosen.filter(c => c !== code))}><span className="filter-chip-group">{group}</span>{label}<Glyph d={close}/></button>; })}
    {list.length > 1 && <button type="button" className="filter-chips-clear" onClick={() => onChange([])}>{l('clear')}</button>}
  </div>;
}
