import { flushSync } from 'react-dom';

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let pending = false;
let queued: (() => void) | null = null;

// Animates a state change with the View Transitions API where it exists; otherwise, or with reduced motion, it just applies the change.
// A change that lands while one is pending is queued (latest wins) and runs once it has applied, so a quick second
// choice is not lost. Updates must not close over state that the pending update changes: use functional updaters.
// `cover` finds the one picture this change is about, before and after the update. Only that element is named (the detail's own
// picture carries `cover` in its markup), so it alone travels: a name on every card would lift every card above the dialog.
export function transition(update: () => void, cover?: () => HTMLElement | null | undefined) {
  const doc = document as Document & { startViewTransition?: (callback: () => void) => { updateCallbackDone: Promise<void>; finished: Promise<void> } };
  if (!doc.startViewTransition || still()) return update();
  if (pending) { queued = () => transition(update, cover); return; }
  pending = true;
  let named: HTMLElement | null | undefined;
  const name = () => {
    named?.style.removeProperty('view-transition-name');
    named = cover?.();
    const box = named?.getBoundingClientRect();
    // A picture scrolled out of sight stays put instead of flying across the page.
    if (box && box.bottom > 0 && box.top < innerHeight) named!.style.setProperty('view-transition-name', 'cover'); else named = null;
  };
  name();
  const vt = doc.startViewTransition(() => { flushSync(update); name(); });
  vt.updateCallbackDone.finally(() => { pending = false; const next = queued; queued = null; next?.(); });
  vt.finished.finally(() => named?.style.removeProperty('view-transition-name'));
}

// New content in a place that stays (a filtered list, another page of it) settles in instead of being swapped in one frame. The
// change itself is already applied, so nothing waits for it. --dur-base and --ease-out, which a script cannot read as numbers.
export const settle = (el?: Element | null, from: PropertyIndexedKeyframes = { opacity: [.25, 1] }) => { if (el && !still()) el.animate(from, { duration: 200, easing: 'cubic-bezier(.22,1,.36,1)' }); };
