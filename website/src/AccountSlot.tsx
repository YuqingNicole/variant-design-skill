import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { Language } from './direction-engine';
import { t } from './i18n/localized';
import { openSignIn, useAccountState } from './account';
import { memberStats, type MemberStats } from './member-stats';
// The header's account control as the page first draws it (2026-11-28): a sign-in button, or a signed-in visitor's menu.
// The dialog and the menu (AccountDialog.tsx) load only when someone opens the dialog or is signed in, so a plain visit to
// the home does not carry them; a pointer over the button starts the fetch early.
const AccountDialog = lazy(() => import('./AccountDialog').then(m => ({ default: m.AccountDialog })));
const AccountMenu = lazy(() => import('./AccountDialog').then(m => ({ default: m.AccountMenu })));
const preload = () => { void import('./AccountDialog'); };
// The SSR build hands the module over up front, so the prerendered HTML keeps the closed dialog it always had (ssr-pages.tsx).
let eager: typeof import('./AccountDialog') | undefined;
export const provideAccountDialog = (parts: typeof import('./AccountDialog')) => { eager = parts; };
const signIn = { zh: '登录', en: 'Sign in' };

export function SignInButton({ language, busy }: { language: Language; busy: boolean }) {
  return <button type="button" className="site-language site-account" aria-busy={busy || undefined} onPointerEnter={preload} onFocus={preload} onClick={() => openSignIn('header')}>{t(signIn, language)}</button>;
}

// A stored session starts the menu's fetch while Supabase confirms it; until the menu is here a signed-in visitor sees their
// initial on a disabled button, never a sign-in button that would open the dialog.
export function AccountButton({ language }: { language: Language }) {
  const { account } = useAccountState();
  useEffect(() => { if (account.status === 'loading' || account.status === 'signed-in') preload(); }, [account.status]);
  if (account.status !== 'signed-in' || !account.user) return <SignInButton language={language} busy={account.status === 'loading'}/>;
  const u = account.user, waiting = <button type="button" className="site-language site-account" aria-busy disabled>{u.avatar ? <img src={u.avatar} alt="" width="24" height="24" referrerPolicy="no-referrer"/> : <span aria-hidden="true">{(u.name || u.email || '?').trim().charAt(0).toUpperCase()}</span>}</button>;
  return <Suspense fallback={waiting}><AccountMenu language={language}/></Suspense>;
}

// Mounted the first time the dialog is asked for and kept, so it opens itself (showModal) on that first render.
export function AccountDialogSlot({ language }: { language: Language }) {
  const { dialog } = useAccountState(), [wanted, setWanted] = useState(false);
  useEffect(() => { if (dialog) setWanted(true); }, [dialog]);
  if (eager) return <eager.AccountDialog language={language}/>;
  return wanted ? <Suspense fallback={null}><AccountDialog language={language}/></Suspense> : null;
}

// The footer's join block (owner request 2026-11-29): a sign-up pill that opens the same lazy dialog as the header, and one
// line under it. The line is the real member total once member_stats() reports one (src/member-stats.ts), otherwise what an
// account is for. It asks for the total only when the footer comes near the screen, and the whole block goes once signed in.
const join = {
  action: { zh: '注册', en: 'Sign up' },
  why: { zh: '收藏的参考换设备也在，还能一键生成参考指令。', en: 'Keep saved references on every device and turn them into a brief.' },
  members: { zh: (n: string, y: string) => `加入 ${n} 位成员${y ? `，其中 ${y} 位昨天刚注册` : ''}。`, en: (n: string, y: string) => `Join ${n} members${y ? `, including ${y} who signed up yesterday` : ''}.` },
};
export function JoinBlock({ language }: { language: Language }) {
  const { account } = useAccountState(), ref = useRef<HTMLDivElement>(null), [stats, setStats] = useState<MemberStats | null>(null);
  useEffect(() => {
    const el = ref.current; if (!el || typeof IntersectionObserver === 'undefined') return;
    let live = true;
    const io = new IntersectionObserver(entries => { if (!entries.some(e => e.isIntersecting)) return; io.disconnect(); memberStats().then(s => { if (live) setStats(s); }); }, { rootMargin: '600px 0px' });
    io.observe(el); return () => { live = false; io.disconnect(); };
  }, []);
  if (account.status === 'signed-in') return null;
  const n = (v: number) => v.toLocaleString(language === 'zh' ? 'zh-CN' : 'en-US');
  return <div className="site-footer-join" ref={ref}>
    <button type="button" className="site-footer-signup" aria-busy={account.status === 'loading' || undefined} onPointerEnter={preload} onFocus={preload} onClick={() => openSignIn('join')}>{t(join.action, language)}</button>
    <p className="site-footer-note">{stats ? t(join.members, language)(n(stats.members), stats.yesterday ? n(stats.yesterday) : '') : t(join.why, language)}</p>
  </div>;
}
