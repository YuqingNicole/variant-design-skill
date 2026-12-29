// When the version pill shows (VersionPill.tsx). Plain functions, so scripts/release-notice.test.mjs can import them.
export const seenKey = 'variant-seen-version';
const parts = (version: string) => version.split(/\D+/).map(Number);
export function isOlder(a: string, b: string) {
  const x = parts(a), y = parts(b), i = y.findIndex((n, at) => n !== (x[at] ?? 0));
  return i >= 0 && (x[i] ?? 0) < y[i];
}
// True when this visitor has an update to hear about. A first visit records the current version and stays quiet. Someone who came
// before the pill existed has nothing stored either; the service worker that controls their page tells them apart (`returning`),
// and they are recorded as "0", so the pill waits for them on every page until they answer it. If storage is blocked the answer
// could not be kept, so there is no pill.
export function hasUpdate(storage: () => Pick<Storage, 'getItem' | 'setItem'>, current: string, returning: boolean) {
  try {
    const store = storage();
    const seen = store.getItem(seenKey) || (returning ? '0' : current);
    store.setItem(seenKey, seen); // Also proves the answer can be kept.
    return isOlder(seen, current);
  } catch { return false; }
}
// Records the answer. Another tab may already have recorded a newer release, which stays.
export function recordSeen(storage: () => Pick<Storage, 'getItem' | 'setItem'>, current: string) {
  try { const store = storage(), seen = store.getItem(seenKey); if (!seen || isOlder(seen, current)) store.setItem(seenKey, current); } catch { /* storage blocked: hidden for this page */ }
}
