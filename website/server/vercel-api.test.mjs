import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import handler from '../../api/index.mjs';
import { readFileSync } from 'node:fs';
async function call(url, method = 'POST', body = { brief: 'Test' }) {
  const request = Readable.from([Buffer.from(JSON.stringify(body))]); request.url = url; request.method = method; request.headers = { host: 'variant.example', origin: 'https://variant.example' };
  let status, payload; const response = { statusCode: 200, writeHead(s) { status = s; }, end(s) { payload = s ? JSON.parse(s) : undefined; status ??= this.statusCode; } };
  await handler(request, response); return { status, payload };
}
test('model routes stay off on the published site unless explicitly enabled', async () => {
  const old = { routes: process.env.PUBLIC_MODEL_ROUTES, key: process.env.ANTHROPIC_API_KEY };
  try {
    delete process.env.PUBLIC_MODEL_ROUTES; process.env.ANTHROPIC_API_KEY = 'test-only';
    assert.deepEqual(await call('/api/status', 'GET'), { status: 200, payload: { configured: false } });
    for (const route of ['/api/generate', '/api/canvas/documents', '/api/canvas/suggest']) assert.equal((await call(route)).status, 404);
    process.env.PUBLIC_MODEL_ROUTES = '1';
    assert.equal((await call('/api/status', 'GET')).payload.configured, true);
    assert.equal((await call('/api/canvas/projects')).status, 403);
  } finally {
    for (const [name, value] of [['PUBLIC_MODEL_ROUTES', old.routes], ['ANTHROPIC_API_KEY', old.key]]) if (value === undefined) delete process.env[name]; else process.env[name] = value;
  }
});

test('canvas-only flag enables canvas status while legacy model routes remain disabled',async()=>{
 const old={...process.env};try{
  delete process.env.PUBLIC_MODEL_ROUTES;process.env.PUBLIC_CANVAS_MODEL_ROUTES='1';process.env.ANTHROPIC_API_KEY='test-only';
  assert.equal((await call('/api/status?scope=canvas','GET')).payload.configured,true);
  assert.equal((await call('/api/status','GET')).payload.configured,false);
  assert.equal((await call('/api/generate')).status,404);
  assert.equal((await call('/api/canvas/projects')).status,404);
  assert.equal((await call('/api/canvas/variations', 'POST', {})).status,400);
 }finally{for(const name of ['PUBLIC_MODEL_ROUTES','PUBLIC_CANVAS_MODEL_ROUTES','ANTHROPIC_API_KEY'])if(old[name]===undefined)delete process.env[name];else process.env[name]=old[name];}
});

// Review M3 (2026-12-14): a /zh/ address with no file behind it reaches the function through vercel.json's last rewrite (rewrites apply
// only after the filesystem misses) and is answered with the Chinese 404 page and status 404, not the English dist/404.html.
// /inspiration/ takes the same way (site audit M5, 2026-12-28), so an unreviewed English address can redirect; other misses stay 404.
const miss = async (url, files = {}) => {
  const { answerMiss } = await import('../../api/index.mjs');
  let status, headers, body; await answerMiss({ url, headers: { host: 'variant.example' } }, { writeHead(s, h) { status = s; headers = h; }, end(b) { body = b; } },
    { cache: new Map(), read: async f => { if (files[f] === undefined) throw new Error('not bundled'); return files[f]; }, get: async () => ({ ok: false, status: 401 }) });
  return { status, headers, body };
};
const built = { '404.html': '<html lang="en"><h1>Not found</h1><nav class="site-nav"></nav></html>', 'zh/404.html': '<html lang="zh-CN"><h1>页面不存在</h1><nav class="site-nav"></nav></html>', 'draft-english.json': '["/inspiration/draft-one"]' };
test('a missing /zh/ or /inspiration/ address gets the 404 page of its language with status 404', async () => {
  const config = JSON.parse(readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'));
  assert.deepEqual(config.rewrites.slice(-2), [{ source: '/inspiration/:path*', destination: '/api' }, { source: '/zh/:path*', destination: '/api' }]);
  assert.equal(config.functions['api/index.mjs'].includeFiles, 'website/dist/{404.html,zh/404.html,draft-english.json}');
  for (const [url, lang, words] of [['/zh/nope-xyz', 'zh-CN', /页面不存在/], ['/inspiration/nope-xyz', 'en', /Not found/], ['/zh/inspiration/nope-xyz', 'zh-CN', /页面不存在/]]) {
    // Neither the bundled file nor the deployment's copy can be read: a bare page in the same language, still 404.
    for (const [files, check] of [[{}, /noindex/], [built, /site-nav/]]) {
      const r = await miss(url, files);
      assert.equal(r.status, 404, url); assert.match(r.headers['content-type'], /text\/html/); assert.ok(r.body.includes(`<html lang="${lang}">`), url); assert.match(r.body, words); assert.match(r.body, check);
    }
  }
  // Through the handler, any path outside /api is this answer (a refused port stands in for the deployment).
  let status, body; await handler({ url: '/zh/nope-xyz', method: 'GET', headers: { host: '127.0.0.1:9' } }, { writeHead(s) { status = s; }, end(b) { body = b; } });
  assert.equal(status, 404); assert.match(body, /页面不存在/);
});
test('the English address of a reference with draft English redirects to its Chinese page, and browsers do not keep the redirect', async () => {
  for (const [url, to] of [['/inspiration/draft-one', '/zh/inspiration/draft-one'], ['/inspiration/draft-one/', '/zh/inspiration/draft-one'], ['/inspiration/draft-one?in=web', '/zh/inspiration/draft-one?in=web'],
    ['/inspiration/draft-one?path=draft-one', '/zh/inspiration/draft-one'], ['/inspiration/draft-one?in=web&path=draft-one', '/zh/inspiration/draft-one?in=web']]) {
    const r = await miss(url, built);
    assert.equal(r.status, 308, url); assert.equal(r.headers.location, to); assert.match(r.headers['cache-control'], /max-age=0/);
  }
  for (const url of ['/inspiration/draft-one-more', '/zh/inspiration/draft-one', '/inspiration/other']) assert.equal((await miss(url, built)).status, 404, url);
});
