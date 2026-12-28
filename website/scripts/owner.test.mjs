import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import { importTs } from './ts-module.mjs';
import { indexableRoutes, loadAllReferences, loadReferences, referenceIndex, renderSite, rss, sectionPages, sitemap } from './prerender.mjs';
const { isOwner } = await importTs(new URL('../src/owner.ts', import.meta.url).pathname), { isOwnerOnly } = await importTs(new URL('../src/inspiration-sections.ts', import.meta.url).pathname);
const hash = crypto.createHash('sha256').update('owner@example.test').digest('hex');

test('only the owner\'s own verified address passes the owner check', async () => {
  const confirmed = { email_confirmed_at: '2026-12-01T00:00:00Z' }, google = email => ({ identities: [{ provider: 'google', identity_data: { email } }] });
  for (const email of ['owner@example.test', ' Owner@Example.TEST ']) for (const proof of [confirmed, google('Owner@example.test')]) assert.equal(await isOwner({ email, proof }, hash), true, email);
  for (const proof of [undefined, {}, google('reader@example.test'), { identities: [{ provider: 'email', identity_data: { email: 'owner@example.test' } }] }]) assert.equal(await isOwner({ email: 'owner@example.test', proof }, hash), false, 'an unverified address');
  for (const email of ['', 'reader@example.test', 'owner@example.test.evil.test', hash]) assert.equal(await isOwner({ email, proof: confirmed }, hash), false, email);
  // Without a build override the owner is the hash in owner.ts, never a plain address.
  assert.equal(await isOwner({ email: 'owner@example.test', proof: confirmed }), false);
  const source = fs.readFileSync(new URL('../src/owner.ts', import.meta.url), 'utf8'); assert.match(source, /'[0-9a-f]{64}'/); assert.doesNotMatch(source, /\w@\w/);
});

test('videos get no page, sitemap line, feed item or index link, and every other reference keeps its own', () => {
  const all = loadAllReferences(), references = loadReferences(), videos = all.filter(isOwnerOnly), site = 'https://example.test';
  assert.ok(videos.length > 0); assert.deepEqual(references, all.filter(r => !isOwnerOnly(r)), 'ranks included');
  const english = Object.fromEntries(['/', ...references.map(r => `/inspiration/${r.id}`)].map(route => [route, '<main><h1>x</h1></main>']));
  const template = '<html lang="zh-CN"><head><title>x</title><meta name="description" content="x" /></head><body><div id="root"></div></body></html>';
  const pages = renderSite([], template, site, references, { sections: sectionPages(references), english }), map = sitemap(indexableRoutes(pages), site), feed = rss([], site, references);
  assert.ok(!pages.has('/browse/videos') && !pages.has('/zh/browse/videos') && !map.includes('/browse/videos'));
  for (const r of videos) { assert.ok(!pages.has(`/inspiration/${r.id}`) && !pages.has(`/zh/inspiration/${r.id}`), r.id); for (const text of [map, feed, referenceIndex(references)]) assert.ok(!text.includes(`/inspiration/${r.id}<`) && !text.includes(`/inspiration/${r.id}"`), r.id); }
  for (const r of references) assert.ok(map.includes(`/inspiration/${r.id}</loc>`), r.id);
});
