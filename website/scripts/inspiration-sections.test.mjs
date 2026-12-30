import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadEntries } from './content.mjs';
import { loadAllReferences, loadReferences, renderSite, sectionPages, sitemap, indexableRoutes, lastModified } from './prerender.mjs';
import { importTs } from './ts-module.mjs';
await importTs(new URL('../src/videos-section.ts', import.meta.url).pathname);// fills in the Videos section's own words
const { sections, sectionOf, sectionPath, activeSections, videoTypeOf, designTypeIds } = await importTs(new URL('../src/inspiration-sections.ts', import.meta.url).pathname);
const template = '<!doctype html><html><head>\n<meta name="description" content="old" />\n<title>Old</title>\n</head><body><div id="root"></div></body></html>';

test('every reference belongs to exactly one section, so no tab repeats another', () => {
  const refs = loadReferences(), ids = new Set(sections.map(s => s.id));
  assert.equal(new Set(sections.map(s => s.id)).size, sections.length);
  const byId = Object.groupBy(refs, sectionOf);
  for (const id of Object.keys(byId)) assert.ok(ids.has(id), `unknown section ${id}`);
  assert.equal(Object.values(byId).flat().length, refs.length);
  assert.equal(new Set(Object.values(byId).flat().map(r => r.id)).size, refs.length);
});

test('mapping rules: landing is web, official entries are official products, a video is creative or design work by its tag', () => {
  assert.equal(sectionOf({ category: 'landing', tag: 'SaaS' }), 'web');
  // `official` alone decides the Official products tab (owner, 2026-12-30), for a product page and a post alike.
  assert.equal(sectionOf({ category: 'product', tag: 'Editor', kind: 'product-page', official: true }), 'interface');
  assert.equal(sectionOf({ category: 'flow', tag: 'History', kind: 'documentation', official: true }), 'interface');
  for (const kind of ['social-post', 'threads-post', 'youtube-video', 'platform-video', 'portfolio-post']) for (const tag of ['Motion', 'Branding', 'Web']) assert.equal(sectionOf({ category: 'practice', tag, kind, official: true }), 'interface', kind);
  // Interface work nobody marked official is a designer's, so it is design work and never fills the official tab by its category.
  assert.equal(sectionOf({ category: 'product', tag: 'Editor' }), 'design-motion');
  // Videos is the owner's alone: a creative tag keeps an entry there even if someone marks it official.
  assert.equal(sectionOf({ category: 'practice', tag: 'Animation', kind: 'social-post', official: true }), 'videos');
  for (const kind of ['social-post', 'youtube-video', 'threads-post', 'platform-video']) {
    for (const tag of ['Motion', 'Interaction', 'Branding', 'Web', 'Illustration', 'Poster', 'Print', 'Anything else']) assert.equal(sectionOf({ category: 'practice', tag, kind }), 'design-motion', tag);
    for (const tag of ['Animation', 'Live-action style', 'Music video', 'VFX', 'Craft', 'Generative', 'Real-time', 'Live action', 'Humor']) assert.equal(sectionOf({ category: 'practice', tag, kind }), 'videos', tag);
  }
  assert.equal(sectionOf({ category: 'practice', tag: 'Motion' }), 'web');
  // A portfolio post (Dribbble, Behance, Figma Community) is a still of design work: always Design in motion, even with a creative tag.
  for (const tag of ['Branding', 'Poster', 'Illustration', 'Animation']) assert.equal(sectionOf({ category: 'practice', tag, kind: 'portfolio-post' }), 'design-motion', tag);
  // One picture of a photo post is a still: of a website in Web, of an interface by whether the product's own team posted it.
  assert.equal(sectionOf({ category: 'landing', tag: 'SaaS', kind: 'social-post' }), 'web');
  assert.equal(sectionOf({ category: 'product', tag: 'SaaS', kind: 'social-post' }), 'design-motion');
  assert.equal(sectionOf({ category: 'product', tag: 'SaaS', kind: 'social-post', official: true }), 'interface');
  // Inside a video section the type is the tag; an unknown design tag is a web video.
  for (const [tag, id] of [['Motion', 'motion'], ['Interaction', 'interaction'], ['Branding', 'branding'], ['Brand', 'branding'], ['Web', 'web'], ['Illustration', 'illustration'], ['Poster', 'posters'], ['Print', 'print'], ['Anything else', 'web'],
    ['Animation', 'animation'], ['Live-action style', 'live-action-style'], ['Music video', 'music-video'], ['VFX', 'vfx'], ['Code to video', 'code-to-video'],
    // Tags retired on 2026-11-28 (Humor) and 2026-11-30 (the human-made media) land in the nearest current type.
    ['Craft', 'animation'], ['Generative', 'animation'], ['Real-time', 'animation'], ['Live action', 'live-action-style'], ['Humor', 'live-action-style']]) assert.equal(videoTypeOf({ tag }), id, tag);
  const types = id => sections.find(s => s.id === id).types.map(v => v.id).sort();
  assert.deepEqual(types('design-motion'), ['branding', 'illustration', 'interaction', 'motion', 'posters', 'print', 'web']);
  assert.deepEqual(designTypeIds.sort(), types('design-motion'));
  assert.deepEqual(types('videos'), ['animation', 'code-to-video', 'live-action-style', 'music-video', 'vfx']);
  assert.equal(sections.find(s => s.id === 'web').types, undefined);
  assert.equal(sectionPath(''), '/'); assert.equal(sectionPath('web'), '/browse/web');
});

test('the publish scripts tag every accepted video with a creative type, so it lands in Videos', async () => {
  const { TAGS } = await import('./x-publish.mjs');
  for (const tag of TAGS) assert.equal(sectionOf({ category: 'practice', tag, kind: 'social-post' }), 'videos', tag);
  const { CODE_TAG } = await import('./x-publish.mjs');
  assert.equal(sectionOf({ category: 'practice', tag: CODE_TAG, kind: 'social-post' }), 'videos');
});

// Owner-approved tag review (2026-11-28): every published creative video carries a current tag, the AI marker is only ever
// `true`, and the two fan-work videos taken down that day stay out. Since 2026-12-02 (owner) a design reference whose maker says
// AI made it may carry the marker too: Videos must, other sections may.
test('Videos entries use the current tags, and the AI marker is a plain true, required on creative videos and optional on design', async () => {
  const { TAGS, CODE_TAG } = await import('./x-publish.mjs');
  const refs = loadAllReferences(), videos = refs.filter(r => sectionOf(r) === 'videos');
  for (const r of videos) assert.ok([...TAGS, CODE_TAG].includes(r.tag), `${r.id}: ${r.tag}`);
  for (const r of refs.filter(r => 'ai' in r)) assert.equal(r.ai, true, r.id);
  // The 2026-12-02 AI design batch (#394), the two image posts accepted from its review band, and the earlier owner-added post.
  // Silencio (x-oluwaphilemon1-018438) left the batch on 2026-12-12, taken down as a laptop screen filmed at an angle.
  const aiDesign = ['x-yanliudesign-611902', 'x-soontiago-287739', 'x-saragordic-798589', 'x-gaanasrini-859194', 'x-dari_designs-460083',
    'x-emishonowayi-284884', 'x-dari_designs-568987-02', 'x-jameygannon-101747-03', 'x-jaimintf-959134'];
  for (const id of aiDesign) { const r = refs.find(r => r.id === id); assert.ok(r, id); assert.equal(r.ai, true, id); assert.notEqual(sectionOf(r), 'videos', id); }
  // Second's post only documents the brand of an AI product and never says AI made it, so it stays unmarked.
  assert.ok(!('ai' in refs.find(r => r.id === 'x-ayushsoni_io-884760')));
  // The four borderline posts re-read on 2026-12-02 (paper widgets, Lucie Bajgart, Diego Fernandes, Benji Taylor) and Dann Petty's
  // Reframe were taken down with the low library scores (owner, 2026-12-04; docs/research/2026-12-04-library-takedown.md).
  for (const id of ['paper-widgets', 'x-luciebajgart-600400', 'x-dieegosf-331084', 'x-benjitaylor-585048', 'x-dannpetty-913262']) assert.ok(!refs.some(r => r.id === id), id);
  // Owner takedowns: fan work (2026-11-28); tests, demos, showcases and a tool promo (2026-11-29).
  for (const id of ['x-sicknire-355249', 'x-magalyn07-643821', 'x-jvl3djp-980695', 'x-r4nm4_64-527084', 'x-gen_xcx-902642', 'x-yokohara_h-342816', 'x-rivka_huehhh-958240', 'x-zhuwei030430-156163', 'x-xikhar-997818', 'x-xikhar-122403', 'x-xikhar-353617', 'x-chetaslua-275008', 'x-crazykaomei-351374']) assert.ok(!refs.some(r => r.id === id), id);
  // Videos holds AI creative videos only (owner, 2026-11-30): the human-made entries removed that day stay out, and since screening
  // has the same scope gate (screening-rubric.mjs `aiOnly`), every entry in the tab carries the marker.
  for (const id of ['x-kuro_40-017411', 'x-worldofio-344364', 'x-kanizo_cg_vfx-634349', 'x-kanetaaaaa-263840', 'x-thomasma_labs-829114', 'x-beigesthetic_-342738', 'x-picassotrigger8-728741']) assert.ok(!refs.some(r => r.id === id), id);
  for (const r of videos) assert.equal(r.ai, true, `${r.id} is in Videos without the AI marker`);
  // Come Find Me was taken down once its YouTube video went private (owner, 2026-12-27).
  assert.ok(!refs.some(r => r.id === 'yt-IvUHYgDjSl4'));
  // No Chinese-language videos (owner, 2026-12-07; docs/research/2026-12-07-chinese-video-takedown.md): the twenty taken down that day, and the
  // six first held as uncertain and then taken down by the owner, stay out.
  for (const id of ['bilibili-BV19iLv6bEKh', 'bilibili-BV1KTwCzsEqR', 'bilibili-BV1grgf61Ejx', 'douyin-7636435487360634483', 'bilibili-BV1kBNm6nEVG', 'bilibili-BV1a3th65EQb', 'bilibili-BV1fZJ26mEiY', 'bilibili-BV1VKwSzJEhC', 'bilibili-BV1CTApzoEVd', 'bilibili-BV1tFApzYEPb', 'bilibili-BV1dGJQ69EfM', 'bilibili-BV19R1xz8ETr', 'bilibili-BV13Eeb6pET4', 'bilibili-BV1sWsH6YEW4', 'bilibili-BV1T317zZErt', 'bilibili-BV1aQWB6sEEM', 'xiaohongshu-6b11675100000000160081f4', 'xiaohongshu-6ad12575000000000a01da25', 'xiaohongshu-6990980d000000000e03f6ff', 'xiaohongshu-6aedd96700000000240304f0',
    'bilibili-BV1E8hi67EiZ', 'xiaohongshu-69ac239f0000000015021934', 'xiaohongshu-6af43061000000002b005285', 'xiaohongshu-6ad4f792000000001400c800', 'x-haileyailabs-007302', 'x-aura_uniiiii-234774']) assert.ok(!refs.some(r => r.id === id), id);
});

// The owner's decision of 2026-12-30: official product posts left Design in motion, and work by designers, studios and makers stayed.
test('official products hold every product page and the official posts moved out of Design in motion', () => {
  const refs = loadAllReferences(), byId = new Map(refs.map(r => [r.id, r]));
  for (const r of refs) if ('official' in r) assert.equal(r.official, true, `${r.id}: leave the field out when it is not official`);
  // An authorised submission is its maker's own work and has no such field: whatever its category, it is never an official product.
  assert.equal(sectionOf({ category: 'product', tag: 'Editor', source: 'permission' }), 'design-motion');
  for (const r of refs.filter(r => r.source === 'link-only' && ['product', 'flow'].includes(r.category) && r.kind !== 'social-post')) assert.equal(r.official, true, `${r.id}: a product's own page is official`);
  for (const id of ['x-obsdmd-239950', 'x-polar_sh-195565', 'x-tobi-802567', 'x-hellohex-159441', 'x-evilrabbit_-563665', 'x-raphaelschaad-757747', 'x-jakubkrehel-379386', 'x-pontusab-141433', 'x-specials3241-701099']) assert.equal(sectionOf(byId.get(id)), 'interface', id);
  assert.equal(refs.filter(r => r.official && r.tag && sectionOf(r) !== 'interface').length, 0);
});

test('a section with no reference has no tab and no page until one exists', () => {
  assert.deepEqual(activeSections([{ category: 'practice', tag: 'Motion', kind: 'social-post' }]).map(s => s.id), ['design-motion']);
  assert.deepEqual(activeSections([{ category: 'practice', tag: 'Humor', kind: 'youtube-video' }]).map(s => s.id), ['videos']);
  const refs = loadReferences(), active = activeSections(refs).map(s => s.id);
  // Data-driven: a section is active exactly when a reference maps to it; the cases above keep the empty-section rule covered.
  for (const s of sections) assert.equal(active.includes(s.id), refs.some(r => sectionOf(r) === s.id), s.id);
  assert.ok(active.includes('design-motion'));
  assert.ok(sectionPages(refs).every(s => s.count.zh > 0));
});

test('each section page has its own address, title, description and canonical, listed once in the sitemap', () => {
  const { entries } = loadEntries(), refs = loadReferences(), list = sectionPages(refs);
  const english = Object.fromEntries(list.map(s => [`/browse/${s.id}`, '<main><h1>x</h1></main>']));
  const pages = renderSite(entries, template, 'https://example.test', refs, { sections: list, english });
  const titles = new Set(), descriptions = new Set();
  for (const s of list) {
    const zh = pages.get(`/zh/browse/${s.id}`), en = pages.get(`/browse/${s.id}`);
    assert.ok(zh && en, s.id);
    assert.ok(zh.includes(`<link rel="canonical" href="https://example.test/zh/browse/${s.id}">`));
    assert.ok(en.includes(`<link rel="canonical" href="https://example.test/browse/${s.id}">`));
    assert.ok(zh.includes(`<title>${s.title.zh}（${s.count.zh}） — Variant Design</title>`));
    titles.add(s.title.zh); descriptions.add(zh.match(/name="description" content="([^"]*)"/)[1]);
  }
  assert.equal(titles.size, list.length); assert.equal(descriptions.size, list.length);
  const map = sitemap(indexableRoutes(pages), 'https://example.test');
  for (const s of list) assert.equal(map.split(`<loc>https://example.test/browse/${s.id}</loc>`).length - 1, 1);
});

test('sitemap lastmod uses recorded dates only: newest of checked and added, newest in a section for the section and the home page', () => {
  const refs = [
    { id: 'a', category: 'landing', tag: 'SaaS', checkedAt: '2026-10-29', addedAt: '2026-10-07T20:39:49+08:00' },
    { id: 'b', category: 'practice', tag: 'Motion', kind: 'social-post', checkedAt: '2026-11-01', addedAt: '2026-11-05T09:00:00+08:00' },
    { id: 'c', category: 'practice', tag: 'Web', kind: 'social-post', checkedAt: 'not a date', addedAt: '2026-11-03T09:00:00+08:00' },
  ];
  const dates = lastModified({ references: refs, entries: [{ slug: 'forma', publishedAt: '2026-10-27' }], guides: [{ slug: 'g', publishedAt: '2026-11-02' }, { slug: 'bad', publishedAt: 'soon' }], sectionOf });
  assert.deepEqual(dates, { '/inspiration/a': '2026-10-29', '/inspiration/b': '2026-11-05', '/inspiration/c': '2026-11-03', '/browse/web': '2026-10-29', '/browse/design-motion': '2026-11-05', '/': '2026-11-05', '/d/forma': '2026-10-27', '/guides/g': '2026-11-02' });
  const map = sitemap(['/', '/zh', '/inspiration/a', '/zh/inspiration/a', '/cases', '/guides/bad'], 'https://example.test', dates);
  assert.ok(map.includes('<loc>https://example.test/</loc><lastmod>2026-11-05</lastmod>'));
  assert.ok(map.includes('<loc>https://example.test/zh</loc><lastmod>2026-11-05</lastmod>'));
  assert.ok(map.includes('<loc>https://example.test/zh/inspiration/a</loc><lastmod>2026-10-29</lastmod>'));
  assert.ok(map.includes('<loc>https://example.test/cases</loc><xhtml') || map.includes('<loc>https://example.test/cases</loc></url>'), 'undated page has no lastmod');
  assert.ok(!map.includes('/cases</loc><lastmod>') && !map.includes('/guides/bad</loc><lastmod>'));
  assert.equal(sitemap(['/cases'], 'https://example.test').includes('lastmod'), false);
});
