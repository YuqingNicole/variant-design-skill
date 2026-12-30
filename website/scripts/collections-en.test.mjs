// The English collection pages as production publishes them: rendered by the real pages with VERCEL_ENV=production (drafts hidden)
// and passed through the prerender's own functions (docs/research/2026-12-27-seo-collections-en.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
import { readFacets } from './reference-facets.mjs';
import { draftRoutes, indexableRoutes, loadReferences, renderSite, sectionPages, sitemap, withoutDrafts } from './prerender.mjs';
import { pageProblems, structuredData } from './page-check.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), source = f => importTs(path.join(root, 'src', f));
const { cardIdea } = await source('collection-cards.ts'), { visibleCollections, englishDraftRoutes, collections: defined, minimumReviewed } = await source('collections.ts'), { topics } = await source('topics.ts');
const site = 'https://example.test', references = loadReferences(), facets = readFacets(), isDraft = r => r.translations?.en?.status === 'draft', byId = new Map(references.map(r => [r.id, r]));
const template = '<!doctype html><html><head>\n<meta name="description" content="old" />\n<title>Old</title>\n</head><body><div id="root"></div></body></html>';
const decode = v => v.replace(/&#(?:39|x27);/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const zh = visibleCollections(facets, references, false), en = visibleCollections(facets, references.filter(r => !isDraft(r)), false), hidden = zh.filter(c => !en.some(x => x.slug === c.slug)).map(c => c.slug);
const { guides: collectionGuides } = await source('collection-guides.ts'), wanted = Object.keys(collectionGuides);

let built;
const production = () => built ??= (async () => {
  const { createServer } = await import('vite'), before = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV = 'production';
  const server = await createServer({ root, configFile: path.join(root, 'vite.config.ts'), cacheDir: 'node_modules/.vite-collections-en', logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true } });
  try {
    const { renderPages } = await server.ssrLoadModule('/src/ssr-pages.tsx'), { zh: rendered, en: english } = renderPages(), englishReferences = references.filter(r => !isDraft(r));
    const ready = topics.filter(t => t.status === 'ready').map(t => ({ ...t, ready: true }));
    return renderSite([], template, site, references, { rendered, english: withoutDrafts(english, [...draftRoutes({ references }), ...englishDraftRoutes(zh, en, ready)]), sections: sectionPages(references, englishReferences), collections: zh, englishCollections: en, topics: ready });
  } finally { await server.close(); if (before === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = before; }
})();
const hrefs = html => [...html.matchAll(/href="([^"#]+)"/g)].map(m => m[1]);

test('English has its own list: only references with reviewed English, and only collections that still hold enough of them', () => {
  assert.ok(en.length > 0);
  for (const c of en) { assert.ok(c.items.length >= minimumReviewed, c.slug); assert.ok(c.items.every(id => !isDraft(byId.get(id))), c.slug); }
  for (const slug of hidden) assert.ok(zh.find(c => c.slug === slug).items.filter(id => !isDraft(byId.get(id))).length < minimumReviewed, slug);
});

// Since 2026-12-27 every published Chinese collection has enough reviewed English, so the data alone no longer shows the rule: put drafts back.
test('a collection that falls below the minimum of reviewed English loses its English page and nothing else does', () => {
  const pricing = zh.find(c => c.slug === 'pricing-pages'), reviewed = references.filter(r => !isDraft(r)), own = reviewed.filter(r => pricing.items.includes(r.id));
  const kept = n => { const out = new Set(own.slice(n).map(r => r.id)); return visibleCollections(facets, reviewed.filter(r => !out.has(r.id)), false); };
  assert.ok(own.length >= minimumReviewed); assert.ok(kept(minimumReviewed).some(c => c.slug === 'pricing-pages'));
  const below = kept(minimumReviewed - 1); assert.ok(!below.some(c => c.slug === 'pricing-pages'));
  assert.ok(englishDraftRoutes(zh, below, []).includes('/collections/pricing-pages')); assert.ok(!englishDraftRoutes(zh, en, []).includes('/collections/pricing-pages'));
});

test('every collection has an English title, a two or three sentence intro and a one-line criterion', () => {
  for (const c of defined) { const sentences = c.intro.en.match(/[.!?](?=\s|$)/g).length;
    assert.match(c.title.en, / examples$/, c.slug); assert.ok(sentences >= 2 && sentences <= 3, `${c.slug}: ${sentences} sentences`);
    assert.ok(c.criteria.zh && c.criteria.en && c.criteria.en.match(/\.(?=\s|$)/g).length === 1, c.slug); }
  assert.equal(new Set(defined.map(c => c.title.en)).size, defined.length);
});

test('an English collection page is indexable, paired with the Chinese one, in the sitemap, and lists what its data says', async () => {
  const pages = await production(), listed = indexableRoutes(pages), map = sitemap(listed, site);
  for (const [route, count] of [['/collections', en.length], ...en.map(c => [`/collections/${c.slug}`, c.items.length])]) {
    const html = pages.get(route), other = pages.get(`/zh${route}`);
    assert.ok(listed.includes(route) && listed.includes(`/zh${route}`), route); assert.match(html, /<html lang="en">/);
    assert.ok(html.includes(`<link rel="canonical" href="${site}${route}">`), route);
    for (const page of [html, other]) for (const [lang, address] of [['en', route], ['zh-CN', `/zh${route}`], ['x-default', route]]) assert.ok(page.includes(`<link rel="alternate" hreflang="${lang}" href="${site}${address}">`), `${route} ${lang}`);
    const line = map.split('\n').find(l => l.includes(`<loc>${site}${route}</loc>`)); assert.ok(line?.includes(`hreflang="zh-CN" href="${site}/zh${route}"`), route);
    assert.deepEqual(pageProblems(html), [], route);
    const nodes = structuredData(html).flatMap(d => d['@graph'] ?? [d]), page = nodes.find(n => n['@type'] === 'CollectionPage'), shown = [...html.matchAll(/class="collection-card" href="([^"]+)"/g)].map(m => site + m[1]);
    assert.equal(page.inLanguage, 'en'); assert.equal(page.mainEntity.numberOfItems, count); assert.deepEqual(page.mainEntity.itemListElement.map(x => x.url), shown, route);
    if (route !== '/collections') { assert.ok(nodes.some(n => n['@type'] === 'BreadcrumbList')); const asked = collectionGuides[route.split('/').pop()]?.faq.map(([q]) => q.en); assert.deepEqual(nodes.find(n => n['@type'] === 'FAQPage')?.mainEntity.map(q => q.name), asked, route); for (const q of asked ?? []) assert.ok(decode(html).includes(`<h3>${q}</h3>`), q); assert.match(html, new RegExp(`<title>${count} [^<]* examples(?: — Variant Design)?</title>`)); }
  }
});

test('a collection without enough English keeps its Chinese page only: no hreflang, no English link, one sitemap line', async () => {
  const pages = await production(), map = sitemap(indexableRoutes(pages), site), routes = hidden.map(s => `/collections/${s}`);
  for (const route of routes) {
    assert.match(pages.get(route), /noindex/); assert.ok(pages.get(route).includes(`<link rel="canonical" href="${site}/zh${route}">`), route);
    assert.ok(!pages.get(`/zh${route}`).includes('noindex') && !pages.get(`/zh${route}`).includes('hreflang'), route);
    assert.ok(!map.includes(`<loc>${site}${route}</loc>`) && map.includes(`<loc>${site}/zh${route}</loc>`), route);
  }
  for (const [route, html] of pages) if (html.includes('<html lang="en">')) assert.deepEqual(hrefs(html).filter(h => routes.includes(h)), [], route);
});

test('English collection pages show no draft reference: not its note, not its link, and no Chinese', async () => {
  const pages = await production(), drafts = references.filter(isDraft); assert.ok(drafts.length > 0);
  for (const route of ['/collections', ...en.map(c => `/collections/${c.slug}`)]) { const html = pages.get(route), links = new Set(hrefs(html)), text = decode(html.slice(html.indexOf('<h1'), html.indexOf('<footer')).replace(/<[^>]+>/g, '\n'));
    for (const r of drafts) { assert.ok(!links.has(`/inspiration/${r.id}`), `${route}: ${r.id}`); assert.ok(!text.includes(r.focus.en) && !text.includes(r.application.en), `${route}: draft text of ${r.id}`); }
    assert.ok(!html.slice(html.indexOf('<h1'), html.indexOf('<footer')).includes('lang="zh-CN"') && !html.includes('collection-draft'), route); }
  // Each card holds its own reference's English note.
  for (const c of en) { const html = pages.get(`/collections/${c.slug}`);
    for (const id of c.items) { const card = decode(html.split(`class="collection-card" href="/inspiration/${id}"`)[1].split('</a>')[0]); const note = card.match(/class="collection-(?:note|idea|say)(?: is-long)?"[^>]*>([^<]*)</)?.[1]; assert.equal(note, cardIdea(byId.get(id).focus.en, 'en'), `${c.slug}: ${id}`); assert.doesNotMatch(card, /Idea:|Elements:|Technique:/); }
    for (const v of [c.title.en, c.intro.en, c.criteria.en]) assert.ok(decode(html).includes(v), `${c.slug}: ${v}`); }
});

test('a detail page links exactly the published collections it is in, in both languages, and the browse pages and footer link the index', async () => {
  const pages = await production();
  for (const [prefix, list] of [['', en], ['/zh', zh]]) { let linked = 0;
    for (const r of references) { if (!prefix && isDraft(r)) continue; const html = pages.get(`${prefix}/inspiration/${r.id}`);
      const own = hrefs(html.split('<footer class="site-footer"')[0]).filter(h => h.startsWith(`${prefix}/collections/`) && !h.endsWith('/saas-pricing-page-examples')), expected = list.filter(c => c.items.includes(r.id)).map(c => `${prefix}/collections/${c.slug}`);
      assert.deepEqual(own, expected, `${prefix}/inspiration/${r.id}`); linked += expected.length; if (expected.length) assert.ok(html.includes(prefix ? '所在合集' : 'In collections')); }
    assert.equal(linked, list.reduce((n, c) => n + c.items.length, 0));
    const browse = [...pages.keys()].filter(r => r.startsWith('/browse/')); assert.ok(browse.length > 1);
    for (const route of browse) { const html = pages.get(`${prefix}${route}`), end = html.indexOf('<footer'); for (const part of [html.slice(0, end), html.slice(end)]) assert.ok(hrefs(part).includes(`${prefix}/collections`), prefix + route); }
    // The footer of every page, the home included, links the collections people search for; each is a page this language publishes.
    const foot = hrefs(pages.get(prefix || '/').split('<footer')[1]); assert.ok(foot.includes(`${prefix}/collections`));
    assert.deepEqual(foot.filter(h => h.startsWith(`${prefix}/collections/`)).sort(), wanted.filter(s => list.some(c => c.slug === s)).map(s => `${prefix}/collections/${s}`).sort()); assert.equal(foot.filter(h => h.startsWith(`${prefix}/collections/`)).length, 6); }
});
