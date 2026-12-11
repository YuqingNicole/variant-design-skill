import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { handleThumb, thumbSources } from './thumb.mjs';
import entry from '../../api/thumb.mjs';

const source = 'https://past-cap.example/og.png';
async function call(url, { method = 'GET', fetcher, sources = new Set([source]) } = {}) {
  let status, headers, body; const calls = [];
  const response = { statusCode: 200, writeHead(s, h) { status = s; headers = h; }, end(b) { body = b; status ??= this.statusCode; } };
  const handled = await handleThumb({ url, method }, response, { sources, fetcher: async (...a) => { calls.push(a); return fetcher(...a); } });
  return { handled, status, headers, body, calls };
}
const image = (type = 'image/png', bytes = 8, extra = {}) => async () => new Response(new Uint8Array(bytes), { headers: { 'content-type': type, ...extra } });

test('only /api/thumb is handled, so the other API routes still reach api-handler', async () => {
  assert.equal((await call('/api/status', { fetcher: image() })).handled, false);
});

test('a preview image is fetched and passed on with a cache header for the image service', async () => {
  const r = await call(`/api/thumb?u=${encodeURIComponent(source)}`, { fetcher: image('image/png', 12) });
  assert.equal(r.status, 200); assert.equal(r.headers['content-type'], 'image/png'); assert.equal(r.body.length, 12);
  assert.match(r.headers['cache-control'], /s-maxage=\d+/); assert.equal(r.calls[0][0], source);
});

test('it is not an open proxy: an address that is not a stored preview is refused without a fetch', async () => {
  for (const u of ['https://evil.example/x.png', `${source}?x=1`, 'http://past-cap.example/og.png', '']) {
    const r = await call(`/api/thumb?u=${encodeURIComponent(u)}`, { fetcher: image() });
    assert.equal(r.status, 404); assert.equal(r.calls.length, 0);
  }
  assert.equal((await call(`/api/thumb?u=${encodeURIComponent(source)}`, { method: 'POST', fetcher: image() })).status, 405);
});

test('a response that is not a raster image, or is too large, is refused', async () => {
  const u = `/api/thumb?u=${encodeURIComponent(source)}`;
  for (const fetcher of [image('text/html'), image('image/svg+xml'), image('image/SVG+xml; charset=utf-8'), image('image/x-icon'), async () => new Response('', { status: 404, headers: { 'content-type': 'image/png' } }),
    image('image/png', 8, { 'content-length': String(16 * 1024 * 1024) }), async () => { throw new Error('offline'); }])
    assert.equal((await call(u, { fetcher })).status, 502);
  // A repeated header (`image/png, image/png`, sent by one stored preview's host) and a parameter are read as the type itself.
  for (const type of ['image/png, image/png', 'IMAGE/JPEG; q=1']) assert.equal((await call(u, { fetcher: image(type) })).status, 200, type);
});

test('a redirect is not followed, so a listed address cannot lead the route to another host', async () => {
  const r = await call(`/api/thumb?u=${encodeURIComponent(source)}`, { fetcher: async () => new Response(null, { status: 302, headers: { location: 'http://169.254.169.254/latest/meta-data' } }) });
  assert.equal(r.status, 502); assert.equal(r.calls.length, 1); assert.equal(r.calls[0][1].redirect, 'manual');
});

test('the size limit holds while reading a response that states no length', async () => {
  let pulled = 0, cancelled = false;
  const stream = new ReadableStream({ pull(c) { pulled += 1; c.enqueue(new Uint8Array(1024 * 1024)); }, cancel() { cancelled = true; } });
  const r = await call(`/api/thumb?u=${encodeURIComponent(source)}`, { fetcher: async () => new Response(stream, { headers: { 'content-type': 'image/png' } }) });
  assert.equal(r.status, 502); assert.ok(pulled <= 17, `read ${pulled} MB before stopping`); assert.ok(cancelled);
});

test('the allowed set is the https images of link-previews.json, including the hosts past the remotePatterns cap', () => {
  const previews = JSON.parse(fs.readFileSync(new URL('../src/link-previews.json', import.meta.url), 'utf8'));
  const hosts = new Set(JSON.parse(fs.readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8')).images.remotePatterns.map(p => p.hostname));
  const images = Object.values(previews).map(p => p?.image).filter(u => typeof u === 'string' && u.startsWith('https://'));
  assert.deepEqual([...thumbSources].sort(), [...new Set(images)].sort());
  assert.ok(images.some(u => !hosts.has(new URL(u).hostname)), 'no preview is past the cap; /api/thumb may no longer be needed');
});

test('the Vercel entry answers 404 for anything the handler does not take', async () => {
  let status; await entry({ url: '/api/other', method: 'GET' }, { set statusCode(s) { status = s; }, end() {} });
  assert.equal(status, 404);
});
