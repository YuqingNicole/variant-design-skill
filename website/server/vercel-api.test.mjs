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
test('a missing /zh/ address gets the Chinese 404 page with status 404', async () => {
  const { chineseNotFound } = await import('../../api/index.mjs');
  const config = JSON.parse(readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'));
  assert.deepEqual(config.rewrites.at(-1), { source: '/zh/:path*', destination: '/api' });
  assert.equal(config.functions['api/index.mjs'].includeFiles, 'website/dist/zh/404.html');
  const answer = async (opts) => { let status, headers, body; await chineseNotFound({ headers: { host: 'variant.example' } }, { writeHead(s, h) { status = s; headers = h; }, end(b) { body = b; } }, opts); return { status, type: headers['content-type'], body }; };
  // Neither the bundled file nor the deployment's copy can be read: a bare Chinese page, still 404.
  const bare = await answer({ read: () => Promise.reject(new Error('not bundled')), get: async () => ({ ok: false, status: 401 }) });
  assert.equal(bare.status, 404); assert.match(bare.type, /text\/html/); assert.match(bare.body, /<html lang="zh-CN">/); assert.match(bare.body, /页面不存在/); assert.match(bare.body, /noindex/);
  // Through the handler, any path outside /api is this page (a refused port stands in for the deployment).
  let status, body; await handler({ url: '/zh/nope-xyz', method: 'GET', headers: { host: '127.0.0.1:9' } }, { writeHead(s) { status = s; }, end(b) { body = b; } });
  assert.equal(status, 404); assert.match(body, /页面不存在/);
  const served = await answer({ read: async () => '<html lang="zh-CN"><h1>页面不存在</h1><nav class="site-nav"></nav></html>' });
  assert.match(served.body, /site-nav/);
});
