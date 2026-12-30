// The search index as the browser has it (audit item M3): JSON files per language among the library's own (library-files.ts, built by
// scripts/inspiration-split.mjs `searchFiles`). `loadNames` brings the small one, about 30 KB, which already answers a search by name,
// maker, tag or style; `loadNotes` then brings the notes in the same language, one section's for a search inside it, or every section's
// with the text of the articles, some 100 KB more. The site-wide search (GlobalSearch.tsx) and the search in a feed (page-search.ts) share
// the files. The other language's are never asked for.
import { addNotes, readNames, type ArticlesFile, type NamesFile, type NotesFile, type SearchIndex } from './global-search';
import { libraryFile, NoFile } from './library-files';
import { videosPart } from './videos-access';
import type { Locale } from './i18n/locales';

const asked = new Map<string, Promise<SearchIndex>>();// a failure is forgotten, so Retry asks again
const once = (key: string, get: () => Promise<SearchIndex>) => { let p = asked.get(key); if (!p) { asked.set(key, p = get()); p.catch(error => { asked.delete(key);
  // A deploy replaced this page's files: it reloads once, as for a missing script (main.tsx).
  if (error instanceof NoFile) dispatchEvent(new Event('vite:preloadError', { cancelable: true })); }); } return p; };
const names = (l: Locale) => once(l, () => libraryFile<NamesFile>(l, 'search/names').then(readNames));
const notes = (l: Locale, section: string) => once(`${l}/${section}`, async () => { const first = await names(l), ids = [...new Set(first.docs.map(d => d.s))].filter(s => !section || s === section);
  const [articles, ...parts] = await Promise.all([section ? undefined : libraryFile<ArticlesFile>(l, 'search/articles'), ...ids.map(s => libraryFile<NotesFile>(l, `search/notes-${s}`))]);
  return addNotes(first, Object.fromEntries(ids.map((s, i) => [s, parts[i]])), articles); });
// The owner's index has the Videos records too (videos-access.ts); their chunk brings them whole.
const withVideos = (index: SearchIndex, locale: Locale): SearchIndex => { const own = videosPart()?.docs[locale]; return own ? { ...index, docs: [...index.docs, ...own] } : index; };
export const loadNames = (locale: Locale) => names(locale).then(i => withVideos(i, locale));
export const loadNotes = (locale: Locale, section = '') => notes(locale, section).then(i => withVideos(i, locale));
