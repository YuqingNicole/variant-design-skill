// Marks <html data-away> while the reader scrolls down a page, so what floats over the text on narrow screens (the home's search field
// on phones, the Jump and Feedback buttons on small tablets; motion.css) steps aside, and unmarks it on the way up, at the top and at the end of the page.
export function watchScroll() {
  const root = document.documentElement, near = 80, turn = 12; let last = scrollY;
  const onScroll = () => {
    const end = root.scrollHeight - innerHeight, y = Math.max(0, Math.min(scrollY, end)), edge = y < near || y > end - near;
    // A turn counts once it has gone 12px, so a resting thumb does not make them flicker.
    if (!edge && Math.abs(y - last) < turn) return;
    root.toggleAttribute('data-away', !edge && y > last); last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  return () => { removeEventListener('scroll', onScroll); root.removeAttribute('data-away'); };
}
