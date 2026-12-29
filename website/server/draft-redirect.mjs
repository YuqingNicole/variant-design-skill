// Where the English address of a reference with unreviewed English goes: its Chinese page, with the query kept (owner, 2026-12-28).
// `drafts` is the build's dist/draft-english.json (scripts/prerender.mjs); in previews it is empty, because they show the draft.
export function draftRedirect(url, drafts) {
  const route = url.pathname.replace(/\/+$/, '');
  if (!drafts.includes(route)) return null;
  // Vercel may add what `:path*` matched in the rewrite to the query as `path`; the site has no such key, so it is not passed on.
  const query = url.searchParams; if (query.has('path')) query.delete('path');
  return `/zh${route}${url.search}`;
}
