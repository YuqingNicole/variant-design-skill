import { useEffect, useRef, useState } from 'react';
import { useLocale, useRoute } from './i18n/LocaleProvider';
import { toolRoute } from './tool-route';
import { choiceKey, openEvent, readChoice, refused } from './choices';
// Asks once about the optional counts, and reopens from the footer (docs/design-system.md 12.32). The card, its copy and its styles
// load after the page has, when the browser is idle, so they are never in the way of the first paint. The full-screen tools do not ask.
export function ChoiceSlot() {
  const language = useLocale(), route = useRoute(), back = useRef<Element | null>(null);
  const [Card, setCard] = useState<null | typeof import('./ChoiceCard').ChoiceCard>(null), [view, setView] = useState<null | 'ask' | 'settings'>(null);
  const due = () => !readChoice() && !refused();
  useEffect(() => {
    const load = () => import('./ChoiceCard').then(m => setCard(() => m.ChoiceCard));
    const ask = () => { if (due()) load().then(() => setView(v => v ?? (due() ? 'ask' : null)), () => {}); };
    const later = () => { if ('requestIdleCallback' in window) requestIdleCallback(ask, { timeout: 2000 }); else setTimeout(ask, 200); };
    const open = () => { back.current = document.activeElement; load().then(() => setView('settings'), () => {}); };
    // Answered in another tab: this one stops asking.
    const other = (e: StorageEvent) => { if (e.key === choiceKey && !due()) setView(v => v === 'ask' ? null : v); };
    addEventListener(openEvent, open); addEventListener('storage', other);
    if (!toolRoute(route)) { if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true }); }
    return () => { removeEventListener(openEvent, open); removeEventListener('storage', other); removeEventListener('load', later); };
  }, []);
  const close = () => { setView(due() ? 'ask' : null); if (back.current instanceof HTMLElement && back.current.isConnected) back.current.focus({ preventScroll: true }); back.current = null; };
  return Card && view && <Card language={language} view={view} onSettings={() => setView('settings')} onClose={close}/>;
}
