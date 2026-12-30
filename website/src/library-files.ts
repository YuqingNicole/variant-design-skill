// The library's own files (scripts/inspiration-split.mjs `libraryJson`), one folder per build and language: `<id>` is one reference with
// everything its page shows, `cards/<section>-<n>` one batch of cards, `collection/<slug>` a collection page's works, `search/<part>` the search index
// (global-search-index.ts). main.tsx asks for a
// page's file beside its script, and the page then waits for the same request. A failure is forgotten, so asking again tries again.
import { base } from 'virtual:inspiration/files';
import type { Locale } from './i18n/locales';
const asked = new Map<string, Promise<unknown>>();
export class NoFile extends Error {}
export function libraryFile<T>(locale: Locale, name: string): Promise<T> {
  const path = `${locale}/${name}.json`; let file = asked.get(path);
  if (!file) { file = /^[\w-]+(\/[\w-]+)?$/.test(name) ? fetch(base + path).then(r => { if (r.ok) return r.json(); throw r.status === 404 ? new NoFile(path) : new Error(`${path}: ${r.status}`); }) : Promise.reject(new NoFile(path));
    asked.set(path, file); file.catch(() => asked.delete(path)); }
  return file as Promise<T>;
}
