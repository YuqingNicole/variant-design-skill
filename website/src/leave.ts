import { type RefObject, useLayoutEffect } from 'react';
// The exit of an overlay that React removes at once. A copy fades out where it stood (motion.css .is-leaving), so focus, keys and
// the scroll lock are back the moment it closes and nothing waits for the animation. The copy is inert and has no role, so
// neither a pointer, a screen reader nor the page's own "is a dialog open?" checks can find it. Native <dialog>s need none of this.
// `up`: how many wrappers around the overlay React removes with it.
export function useLeave(ref: RefObject<HTMLElement | null>, up = 0) {
  useLayoutEffect(() => {
    const el = ref.current;
    let place = el?.parentElement;
    for (let i = 0; i < up; i++) place = place?.parentElement;
    return () => {
      const to = place;
      if (!el || !to || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const copy = el.cloneNode(true) as HTMLElement, scroller = '.gs-body,.search-sheet-body,.filter-panel-body';
      copy.inert = true; copy.ariaHidden = 'true'; copy.classList.add('is-leaving');
      for (const e of [copy, ...copy.querySelectorAll('[role],[id]')]) { e.removeAttribute('role'); e.removeAttribute('id'); }
      const top = el.querySelector(scroller)?.scrollTop;
      // After this commit: the place may be on its way out too.
      queueMicrotask(() => {
        if (!to.isConnected || el.isConnected) return;
        to.append(copy); const body = copy.querySelector(scroller); if (body && top) body.scrollTop = top;
        setTimeout(() => copy.remove(), 200);
      });
    };
  }, []);
}
