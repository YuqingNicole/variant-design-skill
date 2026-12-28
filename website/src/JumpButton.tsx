import { useEffect, useRef, useState } from 'react';
import { t } from './i18n/localized';
import type { Locale } from './i18n/locales';
import type { Press } from './QuickJump';
// Opens the quick-jump wheel (QuickJump.tsx, docs/design-system.md 12.30): press and drag, click, tap, or J anywhere outside a field.
// Sits above Feedback in the desktop margin and beside it on narrow screens. The wheel's script, styles and counts load on the first opening, not before.
const label = { zh: '跳转', en: 'Jump' }, name = { zh: '快速跳转', en: 'Quick jump' };
export function JumpButton({ language, route }: { language: Locale; route: string }) {
  const button = useRef<HTMLButtonElement>(null), back = useRef<Element | null>(null), busy = useRef(false);
  const [Wheel, setWheel] = useState<null | typeof import('./QuickJump').QuickJump>(null), [open, setOpen] = useState<null | { press?: Press }>(null);
  const show = (press?: Press) => {
    if (busy.current) return;
    busy.current = true; back.current = press ? button.current : document.activeElement;
    // The press can end before the wheel has loaded; the wheel then opens as after a click.
    if (press) { const end = () => { press.up = true; removeEventListener('pointerup', end); removeEventListener('pointercancel', end); }; addEventListener('pointerup', end); addEventListener('pointercancel', end); }
    import('./QuickJump').then(mod => { setWheel(() => mod.QuickJump); setOpen({ press }); }, () => { busy.current = false; });
  };
  const close = () => { busy.current = false; setOpen(null); (back.current instanceof HTMLElement && back.current !== document.body && back.current.isConnected ? back.current : button.current)?.focus({ preventScroll: true }); };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'j' || e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.isComposing || e.defaultPrevented) return;
      if (e.target instanceof HTMLElement && e.target.closest('input,textarea,select,video,iframe,[contenteditable]') || document.querySelector('dialog[open],[role=dialog],.filter-panel:not(.is-leaving)')) return;
      e.preventDefault(); show();
    };
    addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey);
  }, []);
  return <><button ref={button} type="button" className="site-jump" aria-haspopup="dialog" aria-expanded={!!open} aria-label={t(name, language)} aria-keyshortcuts="J" title={`${t(name, language)} (J)`}
    onPointerDown={e => { if (e.isPrimary && e.button === 0) show({ x: e.clientX, y: e.clientY, touch: e.pointerType !== 'mouse', up: false }); }} onClick={() => show()}>
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="10" cy="10" r="7.25"/><circle cx="10" cy="10" r="2.5"/><path d="M10 2.75v4.75M16.3 13.6l-4.1-2.35M3.7 13.6l4.1-2.35"/></svg><span aria-hidden="true">{t(label, language)}</span></button>
    {open && Wheel && <Wheel language={language} route={route} press={open.press} onClose={close}/>}</>;
}
