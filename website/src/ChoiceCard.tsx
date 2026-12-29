import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Locale } from './i18n/locales';
import { t, type Localized } from './i18n/localized';
import { localePath } from './i18n/locale-route';
import { readChoice, refused, saveChoice, type Optional } from './choices';
import { useLeave } from './leave';
import './choice-card.css';
// Loaded by ChoiceSlot.tsx. One card with two faces: the question, and the settings with a switch per category. It does not block the
// page, so it is a labelled region and not a dialog. Decline and Accept are the same button twice (docs/design-system.md 12.32).
const m = {
  title: { zh: 'variant design 的 Cookie', en: 'Cookies on variant design' },
  text: { zh: '本站只在你的浏览器里存运行所需的内容，不设置 Cookie。我们可以再匿名统计大家怎样使用本站，用来改进它并支持我们的推广吗？', en: 'We keep only what the site needs in your browser, and set no cookies. Can we also count, anonymously, how people use it, to improve it and support our marketing?' },
  privacy: { zh: '隐私说明', en: 'Privacy Policy' },
  settings: { zh: 'Cookie 设置', en: 'Cookie settings' },
  decline: { zh: '拒绝', en: 'Decline' },
  accept: { zh: '接受', en: 'Accept' },
  save: { zh: '保存', en: 'Save' },
  close: { zh: '关闭设置', en: 'Close settings' },
  refused: { zh: '你的浏览器要求网站不要跟踪（Global Privacy Control 或 Do Not Track），所以可选的两项保持关闭。', en: 'Your browser asks sites not to track you (Global Privacy Control or Do Not Track), so the two optional ones stay off.' },
} satisfies Record<string, Localized>;
const rows: { id: 'necessary' | Optional; name: Localized; text: Localized }[] = [
  { id: 'necessary', name: { zh: '必要', en: 'Necessary' }, text: { zh: '登录、语言、参考包、最近搜索和这里的选择。始终开启。', en: 'Sign-in, language, your reference pack, recent searches and this choice. Always on.' } },
  { id: 'usage', name: { zh: '使用统计', en: 'Usage counts' }, text: { zh: '安装命令、GitHub 和投稿入口被使用的次数，以及搜索过的词。没有访客编号。', en: 'How often the install command and the GitHub and submission links are used, and which terms are searched. No visitor ID.' } },
  { id: 'marketing', name: { zh: '推广', en: 'Marketing' }, text: { zh: '赞助入口被打开和赞助咨询发出的次数。不向赞助方提供任何关于你的信息。', en: 'How often our sponsorship links are opened and inquiries are sent. Sponsors get nothing about you.' } },
];

export function ChoiceCard({ language, view, onSettings, onClose }: { language: Locale; view: 'ask' | 'settings'; onSettings: () => void; onClose: () => void }) {
  const l = (k: keyof typeof m) => t(m[k], language), off = refused();
  const card = useRef<HTMLElement>(null), heading = useRef<HTMLHeadingElement>(null), sliders = useRef<HTMLButtonElement>(null), was = useRef(view);
  const [said, setSaid] = useState(false), [on, setOn] = useState(() => ({ usage: false, marketing: false, ...readChoice() }));
  useLeave(card);
  // The buttons at the bottom of a phone's screen move up by the card's height (choice-card.css).
  useLayoutEffect(() => {
    const root = document.documentElement, size = new ResizeObserver(() => root.style.setProperty('--choice-height', `${card.current?.offsetHeight ?? 0}px`));
    size.observe(card.current!); return () => { size.disconnect(); root.style.removeProperty('--choice-height'); };
  }, []);
  // The live region is on the page before its words, or screen readers skip them.
  useEffect(() => { const timer = setTimeout(() => setSaid(true), 300); return () => clearTimeout(timer); }, []);
  // Focus moves only when the visitor opens or closes the settings, never because the card appeared.
  useEffect(() => {
    if (view === 'settings') { setOn({ usage: false, marketing: false, ...readChoice() }); heading.current?.focus({ preventScroll: true }); }
    else if (was.current === 'settings' && (document.activeElement === document.body || !document.activeElement)) sliders.current?.focus({ preventScroll: true });
    was.current = view;
  }, [view]);
  useEffect(() => {
    if (view !== 'settings') return;
    // Capture, so a dialog above is still open here and Escape closes only that.
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !document.querySelector('dialog[open],[role=dialog],.filter-panel:not(.is-leaving)')) { e.stopPropagation(); onClose(); } };
    addEventListener('keydown', onKey, true); return () => removeEventListener('keydown', onKey, true);
  }, [view, onClose]);
  const answer = (choice: Record<Optional, boolean>) => { saveChoice(choice); onClose(); };
  return <section ref={card} className="choice-card content-page" aria-labelledby="choice-title">
    <span className="insp-visually-hidden" role="status">{said && view === 'ask' && l('title')}</span>
    {view === 'ask' ? <>
      <h2 id="choice-title"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a9 9 0 1 0 9 9 3.6 3.6 0 0 1-4.3-3.7A3.8 3.8 0 0 1 12 3z"/><path d="M8.5 9.5h.01M8 14.5h.01M12.5 12.5h.01M14.5 16.5h.01" strokeWidth="2"/></svg>{l('title')}</h2>
      <p>{l('text')} <a href={localePath('/privacy', language) + '#choices'}>{l('privacy')}</a></p>
      <div className="choice-actions">
        <button ref={sliders} type="button" className="choice-sliders" aria-label={l('settings')} title={l('settings')} onClick={onSettings}><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M3 6.5h7M15 6.5h2M3 13.5h2M10 13.5h7"/><circle cx="12.5" cy="6.5" r="2.25"/><circle cx="7.5" cy="13.5" r="2.25"/></svg></button>
        <button type="button" className="home-action-primary" onClick={() => answer({ usage: false, marketing: false })}>{l('decline')}</button>
        <button type="button" className="home-action-primary" onClick={() => answer({ usage: true, marketing: true })}>{l('accept')}</button>
      </div>
    </> : <form method="post" onSubmit={e => { e.preventDefault(); if (off) onClose(); else answer(on); }}>
      <h2 id="choice-title" ref={heading} tabIndex={-1}>{l('settings')}</h2>
      <button type="button" className="account-close" aria-label={l('close')} onClick={onClose}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round"/></svg></button>
      {off && <p>{l('refused')}</p>}
      <ul>{rows.map(({ id, name, text }) => <li key={id}><label htmlFor={`choice-${id}`}><b>{t(name, language)}</b></label>
        <input id={`choice-${id}`} type="checkbox" role="switch" aria-describedby={`choice-${id}-text`} disabled={id === 'necessary' || off} checked={id === 'necessary' || !off && on[id]} onChange={e => { if (id !== 'necessary') setOn({ ...on, [id]: e.target.checked }); }}/>
        <small id={`choice-${id}-text`}>{t(text, language)}</small></li>)}</ul>
      <div className="choice-actions"><button type="submit" className="home-action-primary">{l('save')}</button></div>
    </form>}
  </section>;
}
