import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
import { loadEntries } from './content.mjs';
import { readFacets } from './reference-facets.mjs';
import { escape, guideRoute, loadReferences, renderSite, sectionPages } from './prerender.mjs';
import { pageProblems, pageTypes, pictureAlts, schemaProblems, structuredData } from './page-check.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), source = f => importTs(path.join(root, 'src', f));
const meta = await source('page-meta.ts'), { altMax } = await source('card-text.ts'), { visibleCollections, collectionTitle, examplesTitle } = await source('collections.ts'), { guides, guideTitle, guideSteps } = await source('guides-content.ts'), { docsArticles } = await source('docs-articles.ts'), { topics } = await source('topics.ts');
const docs = await source('docs-content.ts'), articles = [...guides, ...docsArticles], references = loadReferences();
const template = '<!doctype html><html><head>\n<meta name="description" content="old" />\n<title>Old</title>\n</head><body><div id="root"></div></body></html>';
const decode = v => v.replace(/&#(?:39|x27);/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const titleOf = html => decode(/<title>([^<]*)/.exec(html)[1]), descriptionOf = html => decode(/name="description" content="([^"]*)"/.exec(html)[1]);

// The site as the build renders it, with accounts on (as on Vercel) so the sign-in dialog would show up if it were prerendered.
let built;
const site = () => built ??= (async () => {
  const { createServer } = await import('vite'), before = { ...process.env };
  Object.assign(process.env, { VITE_SUPABASE_URL: 'https://fake.supabase.test', VITE_SUPABASE_ANON_KEY: 'public-anon-key' });
  const server = await createServer({ root, configFile: path.join(root, 'vite.config.ts'), cacheDir: 'node_modules/.vite-page-check', logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true } });
  try {
    const { renderPages } = await server.ssrLoadModule('/src/ssr-pages.tsx'), { zh: rendered, en: english } = renderPages();
    const collections = visibleCollections(readFacets(), references, true);
    return { rendered, english, collections, pages: renderSite(loadEntries().entries, template, 'https://example.test', references, { docs, guides: articles, rendered, english, sections: sectionPages(references), collections, topics: topics.map(t => ({ ...t, ready: true })) }) };
  } finally { await server.close(); for (const k of ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY']) if (before[k] === undefined) delete process.env[k]; else process.env[k] = before[k]; }
})();

test('on every page the h1 is the first heading, reference pictures have alt text and structured data is valid, with accounts on', async () => {
  const { pages, english } = await site();
  assert.ok(english['/'].includes('site-account'), 'accounts are on in this render');
  assert.deepEqual([...pages].filter(([, html]) => !html.includes('content="noindex"')).flatMap(([route, html]) => pageProblems(html).map(p => `${route}: ${p}`)), []);
  for (const [route, html] of pages) assert.ok(!html.includes('account-dialog') && !html.includes('Sign in to Variant Design') && !html.includes('登录 Variant Design'), route);
  const alts = ['/', '/zh', '/browse/web', '/zh/browse/design-motion', '/zh/collections', '/inspiration/linear'].map(r => pictureAlts(pages.get(r)));
  for (const list of alts) { assert.ok(list.length > 0); assert.ok(list.every(a => decode(a).length <= altMax)); }
  assert.match(pictureAlts(pages.get('/inspiration/linear'))[0], /^Linear — Website design: /);
  assert.ok(pictureAlts(pages.get('/zh/browse/web')).every(a => / — 网站设计：/.test(a)));
});

// Site audit Q1 (2026-12-28): Chinese details, cases and the install guide had their own short template, unlike the page readers get.
test('Chinese pages are the React pages, header and content included, as the English ones are', async () => {
  const { pages } = await site(), { topicLinks } = await source('topic-links.ts'), text = route => decode(pages.get(route).replace(/<script[\s\S]*?<\/script>/g, ''));
  const entries = loadEntries().entries, routes = [...references.map(r => `/inspiration/${r.id}`), ...entries.flatMap(e => [`/d/${e.slug}`, `/c/${e.category}`]), '/docs/install'];
  for (const route of routes) for (const at of [route, `/zh${route}`]) assert.ok(pages.get(at).includes('<nav class="site-nav') && pages.get(at).includes('<footer') && pages.get(at).includes('<main class="content-page'), at);
  for (const r of references) { const html = pages.get(`/zh/inspiration/${r.id}`); assert.ok(html.includes('href="/zh"') && decode(html).includes(`href="${r.url}"`), r.id); }
  assert.match(pages.get('/zh/inspiration/linear'), />同类参考<\/h2>/);
  for (const e of entries) for (const d of e.directions) assert.ok(text(`/zh/d/${e.slug}`).includes(d.name[0]), `${e.slug} ${d.id}`);
  assert.match(pages.get('/zh/d/pulse'), /这三版怎么选？/); assert.match(pages.get('/zh/d/pulse'), /<a href="\/zh\/docs\/install">用自己的任务比较三版<\/a>/);
  const guide = text('/zh/docs/install');
  assert.ok(guide.includes(docs.installCommand) && guide.includes(docs.prompts.first.zh));
  // Commands for one agent at a time, as in English; the reader picks another, and /llms-full.txt lists them all.
  assert.ok(docs.agents.some(a => guide.includes(docs.verify(a.path, true))));
  for (const [q, a] of docs.faq) assert.ok(guide.includes(q.zh) && guide.includes(a.zh), q.en);
  for (const [id, link] of Object.entries(topicLinks)) assert.ok(pages.get(`/zh/inspiration/${id}`).includes(`href="/zh/collections/${escape(link.slug)}"`), id);
  assert.ok(!pages.get('/zh/inspiration/figma-pricing').includes('href="/zh/collections/saas-pricing-page-examples"'));
});

test('docs, guides and their index pages carry the right structured data', async () => {
  const { pages } = await site(), graph = route => structuredData(pages.get(route)).flatMap(d => d['@graph'] ?? [d]);
  for (const g of articles) for (const route of [guideRoute(g), `/zh${guideRoute(g)}`]) {
    assert.deepEqual(pageTypes(pages.get(route)), ['Article', 'BreadcrumbList', ...(g.steps ? ['HowTo'] : [])], route);
    const [article] = graph(route);
    assert.deepEqual([article.author.name, article.publisher.name, article.dateModified], ['Variant Design', 'Variant Design', g.updatedAt ?? g.publishedAt]);
  }
  // A HowTo only where a reader does the numbered sections in order.
  assert.deepEqual(articles.filter(g => g.steps).map(g => [g.slug, guideSteps(g).map(s => s.heading.en)]), [
    ['compare-design-directions', ['1. Install the complete directory', '2. Give the brief inside your project', '3. Compare and try edits', '4. Pick and integrate']],
    ['frontend-design-in-codex', ['1. Install', '2. Give it the brief', '3. Preview inside the sandbox', '4. Refine, undo, integrate']]]);
  const links = html => new Set([...html.matchAll(/href="([^"#]+)"/g)].map(m => m[1]));
  for (const route of ['/docs', '/zh/docs', '/guides', '/zh/guides']) {
    const [page] = graph(route), shown = links(pages.get(route)), items = page.mainEntity.itemListElement;
    assert.equal(page['@type'], 'CollectionPage'); assert.equal(items.length, /docs/.test(route) ? docsArticles.length + 1 : guides.length);
    for (const x of items) assert.ok(shown.has(x.url.replace('https://example.test', '')), `${route} lists ${x.url} but does not link it`);
  }
  assert.ok(pageTypes(pages.get('/docs/install')).includes('BreadcrumbList'));
});

test('titles and descriptions fit a result page, never repeat, and count what the page shows', async () => {
  const { pages, collections } = await site();
  const checked = [...pages].filter(([route, html]) => /^(\/zh)?\/(inspiration|browse|collections|docs|guides)(\/|$)/.test(route) && !html.includes('noindex'));
  assert.ok(checked.length > references.length);
  for (const lang of ['zh', 'en']) { const list = checked.filter(([r]) => r.startsWith('/zh') === (lang === 'zh'));
    for (const [route, html] of list) { assert.ok(meta.width(titleOf(html)) <= meta.titleMax, `${route}: ${titleOf(html)}`); assert.ok(meta.width(descriptionOf(html)) <= meta.descriptionMax, `${route}: ${descriptionOf(html)}`); }
    assert.equal(new Set(list.map(([, html]) => titleOf(html))).size, list.length, `${lang} titles`); }
  for (const c of collections) for (const prefix of ['', '/zh']) { const html = pages.get(`${prefix}/collections/${c.slug}`), shown = html.match(/class="collection-card"/g).length;
    assert.equal(Number(/^\d+/.exec(titleOf(html))[0]), shown, c.slug); assert.equal(structuredData(html)[0]['@graph'][1].mainEntity.numberOfItems, shown, c.slug); }
  for (const id of ['web', 'interface', 'design-motion']) for (const prefix of ['', '/zh']) { const html = pages.get(`${prefix}/browse/${id}`);
    assert.equal(/[(（](\d+)[)）]/.exec(titleOf(html))[1], /inspiration-count"[^>]*>\D*(\d+)/.exec(html)?.[1], `${prefix}/browse/${id}`); }
});

test('title rules', () => {
  const linear = { name: 'Linear', category: 'landing', tag: 'SaaS' }, long = { ...linear, name: 'A very long name for a studio that sells several kinds of things' };
  assert.equal(meta.detailTitle(linear, 'en'), 'Linear — Website design inspiration and notes');
  assert.equal(meta.detailTitle(linear, 'zh'), 'Linear — 网站设计灵感与笔记');
  assert.match(meta.detailTitle(long, 'en'), /^A very long name .*… — Website design$/);
  assert.equal(meta.sectionTitle({ title: { zh: '网站灵感', en: 'Website inspiration' } }, 24, 'en'), 'Website inspiration (24) — Variant Design');
  const c = (en, zh = '深色网站设计灵感') => ({ title: { en, zh } });
  assert.equal(collectionTitle(c('Dark website design inspiration'), 24, 'en'), '24 dark website design examples — Variant Design');
  assert.equal(collectionTitle(c('Dark website design examples'), 24, 'en'), '24 dark website design examples — Variant Design');
  assert.equal(collectionTitle(c('AI product website design inspiration', 'AI 产品网站设计灵感'), 24, 'en'), '24 AI product website design examples — Variant Design');
  assert.equal(collectionTitle(c('', 'AI 产品网站设计灵感'), 24, 'zh'), '24 个 AI 产品网站设计案例 — Variant Design');
  assert.equal(collectionTitle(c('Landing pages with the product UI in the hero'), 9, 'en'), '9 landing pages with the product UI in the hero');
  // Only a plain capitalised word loses its capital inside a title.
  assert.equal(collectionTitle(c('SaaS pricing page examples', 'SaaS 定价页设计灵感'), 14, 'zh'), '14 个 SaaS 定价页设计案例 — Variant Design');
  assert.equal(collectionTitle(c('SaaS pricing page examples'), 14, 'en'), '14 SaaS pricing page examples — Variant Design');
  assert.equal(examplesTitle(6, 'SaaS pricing page', 'en'), '6 SaaS pricing page examples — Variant Design');
  assert.equal(guideTitle(guides.find(g => g.slug === 'undo-ai-design-changes'), 'en'), 'How to undo design changes made by AI — Variant Design');
  assert.equal(meta.describe('One. Two.'), 'One. Two.');
  assert.equal(meta.describe(`${'word '.repeat(20)}end. ${'more '.repeat(30)}`), `${'word '.repeat(20)}end.`);
});

test('the page check finds what it is for', () => {
  const context = { '@context': 'https://schema.org' }, item = { '@type': 'ListItem', position: 1, name: 'x', url: 'https://a.test/' };
  assert.deepEqual(schemaProblems({ ...context, '@type': 'ItemList', numberOfItems: 1, itemListElement: [item] }), []);
  assert.match(schemaProblems({ ...context, '@type': 'ItemList', numberOfItems: 2, itemListElement: [item] }).join(), /not its length/);
  assert.match(schemaProblems({ ...context, '@type': 'ItemList', numberOfItems: 1, itemListElement: [{ ...item, position: 2 }] }).join(), /positions/);
  assert.match(schemaProblems({ ...context, '@type': 'Article', headline: 'x' }).join(), /Article\.dateModified is missing/);
  assert.match(schemaProblems({ ...context, '@type': 'Recipe' }).join(), /no rules for Recipe/);
  assert.match(schemaProblems({ '@type': 'WebSite' }).join(), /@context/);
  assert.match(pageProblems('<h2>Sign in</h2><h1>Page</h1>').join(), /first heading is an h2/);
  assert.match(pageProblems('<h1>P</h1><a><img class="insp-vcard-media" src="x" alt=""></a>').join(), /1 reference pictures/);
  assert.match(pageProblems('<h1>P</h1><div class="insp-thumb insp-thumb-media"><div class="insp-thumb-fallback">x</div><img src="x" alt=""/></div>').join(), /1 reference pictures/);
  assert.deepEqual(pageProblems('<h1>P</h1><img class="insp-vcard-avatar" src="x" alt="">'), []);
});
