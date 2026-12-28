import { useEffect, useRef, useState } from 'react';
import { t, type Localized } from './i18n/localized';
import { localePath } from './i18n/locale-route';
import { useLocale, useRoute } from './i18n/LocaleProvider';
import { toolRoute } from './tool-route';
import { hasUpdate, recordSeen } from './release-notice';
import { transition } from './view-transition';
// The current skill release, read from VERSION and CHANGELOG.md at build time (vite.config.ts).
declare const __RELEASE__: { version: string; id: string };
const { version, id } = __RELEASE__;
const m = { news: { zh: '新版本', en: 'What’s new' }, deploy: { zh: '有新版本 · 刷新', en: 'New version · refresh' }, close: { zh: '关闭', en: 'Dismiss' } } satisfies Record<string, Localized>;
// Read while the entry script runs: the service worker registers after `load`, so on a first visit nothing controls the page yet.
const update = hasUpdate(() => localStorage, version, !!navigator.serviceWorker?.controller);
const markSeen = () => recordSeen(() => localStorage, version);
// One pill, two messages: a release this visitor has not seen, or (after ten minutes, when they come back to the tab) a newer
// build of the site than the one it runs. It is part of the entry script because a chunk asked for after a deploy may be gone.
// The full-screen tools hold unsaved work, so nothing floats over them or offers to reload them.
export function VersionPill() {
  const language = useLocale(), route = useRoute(), changelog = route === '/changelog', tool = toolRoute(route);
  const [kind, setKind] = useState<'news' | 'deploy' | null>(update && !changelog && !tool ? 'news' : null), [said, setSaid] = useState(false);
  // Declining a refresh brings back a release still waiting to be read.
  const unread = useRef(kind === 'news');
  const close = () => { if (kind === 'news') { markSeen(); unread.current = false; } setKind(unread.current ? 'news' : null); }, closing = useRef(close);
  closing.current = close;
  useEffect(() => {
    if (changelog) markSeen();
    if (tool) return;
    // The entry script's name carries a hash of everything it imports; version.json names the one that is live now.
    let checked = Date.now(), build = new URL(import.meta.url).pathname;
    const check = async () => {
      if (document.hidden || Date.now() - checked < 600_000) return;
      checked = Date.now();
      try {
        const live = (await (await fetch('/version.json', { cache: 'no-store' })).json()).build;
        if (live && live !== build) { build = live; setKind('deploy'); }
      } catch { /* offline, or no such file: ask again later */ }
    };
    document.addEventListener('visibilitychange', check); addEventListener('focus', check);
    return () => { document.removeEventListener('visibilitychange', check); removeEventListener('focus', check); };
  }, []);
  useEffect(() => {
    setSaid(false);
    if (!kind) return;
    // The live region is on the page before its words, or screen readers skip them.
    const timer = setTimeout(() => setSaid(true), 300);
    // Capture, so an open dialog is still open here and Escape closes only that.
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !(e.target as Element).closest?.('input,textarea,select') && !document.querySelector('dialog[open],[role=dialog],.filter-panel')) closing.current(); };
    addEventListener('keydown', onKey, true);
    return () => { clearTimeout(timer); removeEventListener('keydown', onKey, true); };
  }, [kind]);
  if (!kind) return null;
  const text = kind === 'news' ? `v${version} · ${t(m.news, language)}` : t(m.deploy, language);
  return <div className="version-pill content-page"><span role="status">{said && text}</span>
    {kind === 'news' ? <a href={`${localePath('/changelog', language)}#${id}`} onClick={close} onAuxClick={close}>{text} <i aria-hidden="true">→</i></a> : <button type="button" onClick={() => location.reload()}>{text} <i aria-hidden="true">↻</i></button>}
    <button type="button" className="version-pill-close" aria-label={t(m.close, language)} onClick={() => transition(close)}>×</button></div>;
}
