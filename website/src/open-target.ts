import { useEffect } from 'react';
// Pages that fold part of their text (/changelog, /submit) still open and show the part an address names: when the page loads,
// when the #hash changes, and when a link to the current #hash is clicked again. An id with nothing folded is left to the browser.
function openTarget() {
  const target = document.getElementById(location.hash.slice(1)), fold = target?.closest('details') ?? target?.querySelector('details');
  if (!target || !fold) return;
  fold.open = true;
  // No `instant`: the browser's own smooth scroll may still be running, and Chrome adds what is left of it to an instant jump.
  target.scrollIntoView();
}
export function useOpenTarget() {
  useEffect(() => {
    // The browser scrolled to the #hash in the prerendered page, which this render replaced, so it is done again here.
    openTarget();
    const again = (e: MouseEvent) => { const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null; if (a && a.href === location.href) openTarget(); };
    addEventListener('hashchange', openTarget); document.addEventListener('click', again);
    return () => { removeEventListener('hashchange', openTarget); document.removeEventListener('click', again); };
  }, []);
}
