// The guides and docs articles split for the browser (2026-12-29): a page carries its own text and nothing of the others, an index page
// only the titles and summaries. Served as virtual modules so src/guides-content.ts and src/docs-articles.ts stay the single source (the
// prerender, the search and the tests read them whole) and Vite names each file by content.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
import { historyFile, readHistory, shownLog } from './docs-history.mjs';

const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src');
const files = ['guides-content.ts', 'docs-articles.ts', 'docs-content.ts', 'guide-meta.ts'].map(f => path.join(src, f)).concat(historyFile);
const prefix = 'virtual:articles/', resolved = '\0' + prefix;
export async function readArticles(cache) {
  const read = f => importTs(path.join(src, f), cache), { guides } = await read('guides-content.ts'), { docsArticles } = await read('docs-articles.ts');
  return { ...await read('guide-meta.ts'), pools: { guides, docs: docsArticles } };
}
export function articlesPlugin({ showDrafts = true } = {}) {
  let data;
  return {
    name: 'variant-articles-split',
    resolveId(id) { if (id.startsWith(prefix)) return '\0' + id; },
    watchChange(file) { if (files.includes(file)) data = undefined; },
    async load(id) {
      if (!id.startsWith(resolved)) return;
      for (const f of files) this.addWatchFile(f);
      const what = id.slice(resolved.length), { pools, guideCard, guidePart, guideRoute } = await (data ??= readArticles(new Map())), load = p => `()=>import(${JSON.stringify(prefix + p)})`;
      // `loader` names every file; each arrives when its page asks for it. An unknown address has none.
      if (what === 'loader') return `const lists={${Object.keys(pools).map(b => `${b}:${load(`list-${b}`)}`).join(',')}},pages={${Object.entries(pools).map(([b, pool]) => `${b}:{${pool.map(g => `${JSON.stringify(g.slug)}:${load(`${b}/${g.slug}`)}`).join(',')}}`).join(',')}};`
        + 'export const loadList=b=>lists[b]().then(m=>m.list);export const loadArticle=(b,slug)=>Object.hasOwn(pages[b],slug)?pages[b][slug]().then(m=>m.part):Promise.resolve(undefined);';
      // Every guide's title by its address, for a page that links to a few of them (TopicPage.tsx).
      if (what === 'titles') return `export const titles=${JSON.stringify(Object.fromEntries(Object.values(pools).flat().map(g => [guideRoute(g), g.title])))};`;
      // What the frame around every page needs (Manual.tsx): each list's short names, and the dated revisions by address.
      if (what === 'manual') return `export const names=${JSON.stringify(Object.fromEntries(Object.entries(pools).map(([b, pool]) => [b, pool.map(g => ({ slug: g.slug, short: g.short, ...(g.translations ? { translations: g.translations } : {}) }))])))};`
        + `export const logs=${JSON.stringify(Object.fromEntries(Object.entries(readHistory()).map(([route, h]) => [route, shownLog(h)])))};`;
      if (what.startsWith('list-') && pools[what.slice(5)]) return `export const list=${JSON.stringify(pools[what.slice(5)].map(guideCard))};`;
      const [base, slug] = what.split('/'), part = slug && pools[base] && guidePart(pools[base], slug, showDrafts);
      if (part) return `export const part=${JSON.stringify(part)};`;
      throw new Error(`Unknown module ${id}`);
    },
  };
}
