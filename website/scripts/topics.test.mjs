import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
import { indexableRoutes, renderSite, loadReferences, topicContext, sitemap } from './prerender.mjs';
import { readFacets } from './reference-facets.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
const { topics, topicGate, visibleTopics, assertReadyTopics, topicRules, keywordKey } = await importTs(path.join(here, '../src/topics.ts'));
const { collections } = await importTs(path.join(here, '../src/collections.ts'));
const { guides } = await importTs(path.join(here, '../src/guides-content.ts')), { docsArticles } = await importTs(path.join(here, '../src/docs-articles.ts'));
const previews = JSON.parse(fs.readFileSync(path.join(here, '../src/link-previews.json'), 'utf8'));
const references = loadReferences(), real = topicContext(references, readFacets(), [...guides, ...docsArticles], previews);
const pricing = topics.find(t => t.slug === 'saas-pricing-page-examples');
const template = '<!doctype html><html><head>\n<meta name="description" content="old" />\n<title>Old</title>\n</head><body><div id="root"></div></body></html>';
const withTopics = list => { const original = [...topics]; topics.splice(0, topics.length, ...list); return () => topics.splice(0, topics.length, ...original); };

test('the SaaS pricing topic passes the gate against the real library and stays a draft until a person flips it', () => {
  const gate = topicGate(pricing, real);
  assert.deepEqual(gate.problems, []);
  assert.ok(gate.valid.length >= topicRules.minimumExamples && gate.approaches.length >= topicRules.minimumApproaches);
  assert.ok(gate.valid.includes('vercel-pricing'));
  assert.equal(pricing.status, 'draft');
  assert.equal(pricing.translations?.en?.status, 'draft'); // RFC-005: the English is unreviewed
});

test('the gate refuses thin or broken topics', () => {
  const problems = over => topicGate({ ...pricing, ...over }, real).problems.join('\n');
  assert.match(problems({ examples: pricing.examples.slice(0, 4) }), /4 valid examples, 5 needed/);
  assert.match(problems({ examples: pricing.examples.map(e => ({ ...e, approach: 'plan-columns' })) }), /1 approaches covered, 3 needed/);
  assert.match(problems({ examples: [...pricing.examples, { ...pricing.examples[0], id: 'linear' }] }), /linear: does not match/);
  assert.match(problems({ examples: [...pricing.examples, { ...pricing.examples[0], id: 'no-such-entry' }] }), /not a published library entry/);
  assert.match(problems({ examples: [...pricing.examples, pricing.examples[0]] }), /listed twice/);
  assert.match(problems({ comparison: { ...pricing.comparison, rows: pricing.comparison.rows.slice(1) } }), /no row for linear-pricing/);
  assert.match(problems({ comparison: { ...pricing.comparison, note: { zh: '', en: '' } } }), /comparison needs a note/);
  assert.match(problems({ brief: { zh: ' ', en: 'x' } }), /brief is missing/);
  assert.match(problems({ guides: ['/guides/no-such-guide'] }), /does not resolve/);
  assert.match(topicGate(pricing, { ...real, hasCover: id => id !== 'figma-pricing' }).problems.join('\n'), /figma-pricing: has no cover image/);
  assert.match(problems({ examples: pricing.examples.map(e => e.id === 'notion-pricing' ? { ...e, diagram: undefined } : e) }), /notion-pricing: has no structure diagram/);
  assert.match(problems({ examples: pricing.examples.map(e => e.id === 'vercel-pricing' ? { ...e, diagram: { ...e.diagram, alt: { zh: '', en: 'x' } } } : e) }), /vercel-pricing: has no structure diagram/);
  assert.match(topicGate(pricing, { ...real, facets: { ...real.facets, 'attio-pricing': { ...real.facets['attio-pricing'], status: 'draft' } } }).problems.join('\n'), /attio-pricing: facets not reviewed/);
});

test('production builds only ready topics that pass; previews build drafts; a ready topic failing the gate stops the build', () => {
  assert.deepEqual(visibleTopics(real, false).map(t => t.slug), []);
  assert.deepEqual(visibleTopics(real, true).map(t => [t.slug, t.ready]), [['saas-pricing-page-examples', false]]);
  let restore = withTopics([{ ...pricing, status: 'ready' }]);
  try { assert.deepEqual(visibleTopics(real, false).map(t => [t.slug, t.ready]), [['saas-pricing-page-examples', true]]); assertReadyTopics(real); } finally { restore(); }
  restore = withTopics([{ ...pricing, status: 'ready', examples: pricing.examples.slice(0, 3) }]);
  try { assert.deepEqual(visibleTopics(real, false), []); assert.throws(() => assertReadyTopics(real), /saas-pricing-page-examples: 3 valid examples/); } finally { restore(); }
});

// The pictures are our structure diagrams (RFC-008 §5: no third-party screenshots), dated, described as ours in both languages,
// and the table no longer has blank "not in our notes" cells.
test('every pricing example carries a dated diagram that says it is ours, and every comparison cell is filled', () => {
  for (const e of pricing.examples) {
    assert.match(e.diagram.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(e.diagram.alt.zh.startsWith('我们画的') && e.diagram.alt.en.startsWith('Our diagram'), e.id);
    assert.ok(e.diagram.plans.length >= 3, e.id);
  }
  for (const r of pricing.comparison.rows) for (const c of Object.values(r.cells)) assert.ok(!/笔记未记录|Not in our notes/.test(c.zh + c.en), r.id);
});

test('near-duplicate keywords share one topic, and topics never take a collection address', () => {
  const keys = topics.flatMap(t => t.keywords.map(keywordKey));
  assert.equal(new Set(keys).size, keys.length);
  const slugs = [...collections, ...topics].map(c => c.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test('a draft topic page is noindex with no canonical and no sitemap line; a ready one is canonical and listed', () => {
  const page = ready => renderSite([], template, 'https://example.test', references, { topics: [{ ...pricing, ready }] });
  const draft = page(false), html = draft.get('/zh/collections/saas-pricing-page-examples');
  assert.ok(html.includes('<meta name="robots" content="noindex">') && !html.includes('rel="canonical"'));
  assert.ok(html.includes('"@type":"ItemList"') && html.includes('https://example.test/zh/inspiration/vercel-pricing'));
  assert.ok(!sitemap(indexableRoutes(draft), 'https://example.test').includes('saas-pricing'));
  const live = page(true), listed = indexableRoutes(live);
  assert.ok(listed.includes('/zh/collections/saas-pricing-page-examples'));
  assert.ok(live.get('/zh/collections/saas-pricing-page-examples').includes('<link rel="canonical" href="https://example.test/zh/collections/saas-pricing-page-examples">'));
  assert.ok(!listed.includes('/collections/saas-pricing-page-examples')); // no English page rendered: the unprefixed address is noindex
});
