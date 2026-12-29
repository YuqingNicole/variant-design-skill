// Which prerendered pages React takes over as they are (hydrateRoot) instead of drawing them again (main.tsx, scripts/prerender.mjs).
// Plain functions, so the prerender and the tests read the same rules as the browser.
// The home, the sections and the reference pages: their first render in the browser is the prerendered one. The other pages still use createRoot.
export const hydrates = (route: string) => route === '/' || /^\/(browse|inspiration)\/./.test(route);
// What InspirationPage reads from the address for its first render. The HTML was made without any of it, so an address that carries one is
// drawn from scratch; any other parameter (a campaign tag) changes nothing on the page.
export const viewParams = ['q', 'search', 'topic', 'type', 'sort', 'f', 'page', 'in'];
export const plainView = (search: string) => { const p = new URLSearchParams(search); return !viewParams.some(k => p.has(k)); };
