import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { batches, changedUrls, ENDPOINT, KEY, main, parseSitemap, run, SITE } from './indexnow.mjs';
import { sitemap } from './prerender.mjs';

delete process.env.GITHUB_OUTPUT; delete process.env.GITHUB_STEP_SUMMARY;
const url = p => `${SITE}${p}`;
const xml = pages => `<urlset>${Object.entries(pages).map(([p, d]) => `<url><loc>${url(p)}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`).join('')}</urlset>`;
// Serves a sitemap and the key file, and records what is posted.
function network(pages, { status = 200, key = KEY } = {}) {
  const posts = [];
  const fetcher = async (address, options) => {
    if (address === url('/sitemap.xml')) return new Response(xml(pages));
    if (address === url(`/${KEY}.txt`)) return new Response(key);
    assert.equal(address, ENDPOINT);
    posts.push(JSON.parse(options.body));
    return new Response(null, { status });
  };
  return { posts, fetcher };
}
const stateFile = () => path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'indexnow-')), 'sitemap.json');

test('the key file at the site root holds the key', () => {
  assert.match(KEY, /^[a-f0-9]{32}$/);
  assert.equal(fs.readFileSync(new URL(`../public/${KEY}.txt`, import.meta.url), 'utf8'), KEY);
});
test('the sitemap the build writes is read back, and other hosts are left out', () => {
  const real = parseSitemap(sitemap(['/', '/zh', '/docs'], SITE, { '/docs': '2026-12-01' }));
  assert.equal(real[url('/docs')], '2026-12-01');
  assert.equal(Object.keys(real).length, 3);
  assert.deepEqual(parseSitemap('<url><loc>https://example.com/a</loc></url><url><loc>https://variantdesign.xyz/?a=1&amp;b=2</loc></url>'), { [url('/?a=1&b=2')]: '' });
});
test('new, changed and removed pages are sent; without a saved sitemap everything is', () => {
  const before = { a: '1', b: '1', gone: '' }, now = { a: '1', b: '2', c: '' };
  assert.deepEqual(changedUrls(before, now), ['b', 'c', 'gone']);
  assert.deepEqual(changedUrls(null, now), ['a', 'b', 'c']);
  assert.deepEqual(changedUrls(before, now, true), ['a', 'b', 'c', 'gone']);
});
test('one call carries at most 10,000 URLs', async () => {
  assert.deepEqual(batches(Array(20_001).fill('u')).map(b => b.length), [10_000, 10_000, 1]);
  const { posts, fetcher } = network(Object.fromEntries(Array.from({ length: 10_001 }, (_, i) => [`/${i}`, ''])));
  await run({ fetcher, pause: 0 });
  assert.deepEqual(posts.map(p => p.urlList.length), [10_000, 1]);
});
test('the first run sends all pages, the next only the changes, and an unchanged site sends nothing', async () => {
  const file = stateFile(), first = network({ '/': '1', '/docs': '1' });
  assert.equal(await main(['--state', file], first), true);
  assert.deepEqual(first.posts, [{ host: 'variantdesign.xyz', key: KEY, keyLocation: url(`/${KEY}.txt`), urlList: [url('/'), url('/docs')] }]);
  const second = network({ '/': '1', '/docs': '2' }, { status: 202 });
  assert.equal(await main(['--state', file], second), true);
  assert.deepEqual(second.posts[0].urlList, [url('/docs')]);
  const third = network({ '/': '1', '/docs': '2' });
  assert.equal(await main(['--state', file], third), false);
  assert.equal(third.posts.length, 0);
  const all = network({ '/': '1' });
  await main(['--state', file, '--all'], all);
  assert.deepEqual(all.posts[0].urlList, [url('/'), url('/docs')]);
});
test('a failure does not throw and keeps the saved sitemap, so the next run sends the same pages', async () => {
  const file = stateFile(); fs.writeFileSync(file, JSON.stringify({ [url('/')]: '1' }));
  const before = fs.readFileSync(file, 'utf8'), pages = { '/': '2' };
  for (const net of [network(pages, { status: 429 }), network(pages, { key: '<html>challenge</html>' }), network({}), { fetcher: async () => { throw new Error('offline'); } }]) {
    assert.equal(await main(['--state', file], net), false);
    assert.equal(fs.readFileSync(file, 'utf8'), before);
  }
  const dry = network(pages);
  assert.equal(await main(['--state', file, '--dry-run'], dry), false);
  assert.equal(dry.posts.length, 0);
});
