// Variant Design service worker. It does two things: shows an offline page when a navigation fails, and keeps hashed build files
// so a repeat visit does not download them again. It never touches other origins, non-GET requests or /api/, never stores an
// address with a query string (sign-in callbacks carry one), and never stores a page that was redirected or answered with an error.
// v2 (2026-12-28) drops what earlier visits stored, because it could hold pages the site has since taken down (Videos).
const VERSION = 'v2', SHELL = `vd-shell-${VERSION}`, PAGES = `vd-pages-${VERSION}`, ASSETS = `vd-assets-${VERSION}`, LIBRARY = `vd-library-${VERSION}`, OFFLINE = '/offline.html';

const storable = r => r.ok && r.type === 'basic' && !r.redirected;
async function keep(name, request, response, max) {
  const cache = await caches.open(name);
  await cache.put(request, response);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - max)).map(k => cache.delete(k)));
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll([OFFLINE, '/icon-192.png', '/favicon.svg'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('vd-') && ![SHELL, PAGES, ASSETS, LIBRARY].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// The network answers first; the stored copy is only for when it cannot. Addresses with a query string are answered too (an
// offline visitor on /browse/videos?type=x still gets the offline page), but only query-free pages are stored, and the offline
// fallback for those ignores the query, so a sign-in callback is never kept.
async function navigate(e) {
  const u = new URL(e.request.url);
  try {
    const response = await fetch(e.request);
    if (!u.search && storable(response)) e.waitUntil(keep(PAGES, e.request, response.clone(), 40));
    // A page that is gone is not kept for offline either.
    else if (response.status === 404) e.waitUntil(caches.open(PAGES).then(c => c.delete(e.request, { ignoreSearch: true })));
    return response;
  } catch {
    return (await caches.match(e.request, { cacheName: PAGES, ignoreSearch: true })) || (await caches.match(OFFLINE, { cacheName: SHELL })) || Response.error();
  }
}
// Files under /assets/ have the build hash in their name, so a stored copy never goes stale.
async function hashed(e) {
  // The library's many small files (one per reference looked at) have their own store, so they never push out a page's scripts.
  const library = new URL(e.request.url).pathname.startsWith('/assets/library-'), name = library ? LIBRARY : ASSETS;
  const cached = await caches.match(e.request, { cacheName: name });
  if (cached) return cached;
  const response = await fetch(e.request);
  if (storable(response)) e.waitUntil(keep(name, e.request, response.clone(), library ? 200 : 120));
  return response;
}

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  if (r.mode === 'navigate') e.respondWith(navigate(e));
  else if (u.pathname.startsWith('/assets/')) e.respondWith(hashed(e));
});
