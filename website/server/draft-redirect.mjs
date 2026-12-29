// Where the English address of a reference with unreviewed English goes: its Chinese page, with the query kept (owner, 2026-12-28).
// `drafts` is the build's dist/draft-english.json (scripts/prerender.mjs); in previews it is empty, because they show the draft.
export function draftRedirect(url, drafts) {
  const route = url.pathname.replace(/\/+$/, '');
  return drafts.includes(route) ? `/zh${route}${url.search}` : null;
}
