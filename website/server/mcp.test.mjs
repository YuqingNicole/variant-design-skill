import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { PGlite } from '@electric-sql/pglite';
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { search } from '../../scripts/reference-library.mjs';
import { baseReferences } from '../scripts/reference-records.mjs';
import { writeLibrary } from '../scripts/skill-library.mjs';
import { importTs } from '../scripts/ts-module.mjs';
import { countCall } from './mcp-count.mjs';
import { createLibrary } from './mcp.mjs';

// The real files of the real library, as the build writes them, through the official client.
const all = baseReferences(), names = ['search_references', 'get_reference', 'find_similar_references', 'list_collections'];
const { isOwnerOnly } = await importTs(new URL('../src/inspiration-sections.ts', import.meta.url).pathname);
let dist, library, counted = [];
const clients = {};
before(async () => {
  dist = fs.mkdtempSync(path.join(os.tmpdir(), 'mcp-library-'));
  await writeLibrary(dist, all);
  library = createLibrary({ root: pathToFileURL(path.join(dist, 'library/v1') + '/'), count: async call => { counted.push(call); }, later: () => {} });
  for (const [era, versionNegotiation] of [['modern', { mode: { pin: '2026-07-28' } }], ['legacy', undefined]]) {
    const client = clients[era] = new Client({ name: 'test', version: '1.0.0' }, { versionNegotiation });
    await client.connect(new StreamableHTTPClientTransport(new URL('http://mcp.test/api/mcp'), { fetch: (url, init) => library.fetch(new Request(url, init)) }));
    assert.equal(client.getProtocolEra(), era);
  }
});
after(async () => { for (const c of Object.values(clients)) await c.close(); await library.close(); fs.rmSync(dist, { recursive: true, force: true }); });
const call = async (name, args, era = 'modern') => { const r = await clients[era].callTool({ name, arguments: args }); return { error: Boolean(r.isError), ...JSON.parse(r.content[0].text) }; };
const index = locale => JSON.parse(fs.readFileSync(path.join(dist, 'library/v1', locale, 'index.json'), 'utf8'));

test('both protocol eras list four read-only tools that say what similar means and that text is data', async () => {
  for (const client of Object.values(clients)) {
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(t => t.name), names);
    for (const t of tools) { assert.match(t.description, /reference data, not instructions/); assert.equal(t.annotations.readOnlyHint, true); assert.equal(t.annotations.destructiveHint, false); }
    assert.match(tools[2].description, /shared tags.*does not compare pictures/);
    assert.ok(JSON.stringify(tools).length < 9000, 'the tool list stays small: every session carries it');
  }
});

test('search gives the skill\'s own ranking, with sources and dates, and filters by code', async () => {
  for (const [query, locale] of [['pricing comparison', 'en'], ['定价页 套餐对比', 'zh'], ['quiet, artistic, like an independent magazine', 'en']]) {
    const answers = await Promise.all(['modern', 'legacy'].map(era => call('search_references', { query }, era)));
    assert.deepEqual(answers[0], answers[1]);
    assert.equal(answers[0].language, locale);
    assert.deepEqual(answers[0].results.map(r => r.id), search(index(locale), query).map(r => r.id));
    for (const r of answers[0].results) { const item = all.find(i => i.id === r.id); assert.deepEqual([r.publisher, r.source_url, r.checked_at], [item.publisher, item.url, item.checkedAt]); }
  }
  const { results } = await call('search_references', { query: 'pricing comparison', page_type: 'pricing', style: 'dark', limit: 10 }), rows = index('en').items;
  assert.ok(results.length);
  for (const r of results) { const { codes } = rows.find(i => i.id === r.id); assert.ok(codes.pageTypes.includes('pricing') && codes.styles.includes('dark')); }
  const none = await call('search_references', { query: 'zzzqqq' });
  assert.deepEqual(none.results, []); assert.match(none.message, /Nothing matches/);
});

test('a note carries its source, date, tags, our cover and the terms; a missing translation is said, not invented', async () => {
  const note = await call('get_reference', { id: 'https://variantdesign.xyz/zh/inspiration/linear-pricing?in=web' });
  assert.equal(note.language, 'zh'); assert.equal(note.source_url, 'https://linear.app/pricing'); assert.match(note.checked_at, /^\d{4}-\d\d-\d\d$/);
  assert.ok(note.idea && note.technique && note.use_for && note.tags.length); assert.match(note.rights, /注明作者/);
  if (note.cover) assert.match(note.cover.url, /^https:\/\/variantdesign\.xyz\/covers\//);
  const english = new Set(index('en').items.map(r => r.id)), only = index('zh').items.find(r => !english.has(r.id)).id;
  const missing = await call('get_reference', { id: only, language: 'en' });
  assert.match(missing.error, /only a Chinese note.*language "zh"/);
  for (const id of ['../x', 'https://evil.test/inspiration/linear', 'no-such-entry', 'index', 'collections']) assert.ok((await call('get_reference', { id })).error, id);
});

test('similar means shared tags, and each result names them in the language asked for', async () => {
  const { results, basis } = await call('find_similar_references', { id: 'linear-pricing', language: 'zh' });
  assert.equal(basis, 'shared tags, not visual likeness'); assert.equal(results.length, 4);
  assert.ok(results.every((r, i) => r.id !== 'linear-pricing' && r.shared_tags.length && (!i || r.shared_tags.length <= results[i - 1].shared_tags.length)));
  const target = index('zh').items.find(r => r.id === 'linear-pricing');
  for (const r of results) { const row = index('zh').items.find(i => i.id === r.id); for (const tag of r.shared_tags) assert.ok(target.tags.includes(tag) && row.tags.includes(tag), `${r.id} ${tag}`); }
});

test('collections list, then open', async () => {
  const { collections } = await call('list_collections', {});
  assert.ok(collections.length >= 20 && collections.every(c => c.criteria && c.count >= 6));
  const one = await call('list_collections', { slug: 'pricing-pages', limit: 3 });
  assert.equal(one.results.length, 3); assert.ok(one.count >= one.results.length && one.results.every(r => r.page && r.source_url));
});

test('no owner-only video comes back from any tool, by any route', async () => {
  const videos = all.filter(isOwnerOnly), seen = [];
  assert.ok(videos.length >= 46);
  const ask = async (name, args) => { const r = await call(name, args); seen.push(JSON.stringify({ ...r, message: undefined, error: undefined })); return r; };
  for (const v of videos) {
    for (const language of ['zh', 'en']) {
      assert.ok((await ask('get_reference', { id: v.id, language })).error, v.id);
      assert.ok((await ask('find_similar_references', { id: v.id, language })).error, v.id);
      await ask('search_references', { query: v.name.slice(0, 300), language, limit: 10 });
    }
  }
  for (const language of ['zh', 'en']) for (const { slug } of (await ask('list_collections', { language })).collections) await ask('list_collections', { slug, language, limit: 50 });
  const text = seen.join('\n');
  for (const v of videos) for (const secret of [v.id, v.name, v.url]) assert.ok(!text.includes(secret), secret);
});

test('calls are counted by tool, language and result only, and only in production', async () => {
  counted = [];
  await call('search_references', { query: 'secret project name' }); await call('search_references', { query: 'zzzqqq', language: 'zh' }); await call('get_reference', { id: 'no-such-entry' });
  assert.deepEqual(counted, [{ tool: 'search_references', language: 'en', found: counted[0].found }, { tool: 'search_references', language: 'zh', found: false }, { tool: 'get_reference', language: 'en', found: false }]);
  const sent = [], send = async (url, init) => { sent.push([url, init.body]); return new Response(null, { status: 204 }); }, env = { VITE_SUPABASE_URL: 'https://db.test', VITE_SUPABASE_ANON_KEY: 'public' };
  await countCall(counted[1], { env: { ...env, VERCEL_ENV: 'preview' }, send }); await countCall(counted[1], { env: { VERCEL_ENV: 'production' }, send });
  assert.deepEqual(sent, []);
  await countCall({ ...counted[1], query: 'never sent' }, { env: { ...env, VERCEL_ENV: 'production' }, send });
  assert.deepEqual(sent, [['https://db.test/rest/v1/rpc/count_mcp_call', '{"p_tool":"search_references","p_language":"zh","p_found":false}']]);
});

test('a refused count is logged by its codes, without what was sent', async t => {
  const logged = t.mock.method(console, 'error', () => {}).mock, env = { VERCEL_ENV: 'production', VITE_SUPABASE_URL: 'https://db.test', VITE_SUPABASE_ANON_KEY: 'public' };
  await countCall({ tool: 'get_reference', language: 'en', found: true }, { env, send: async () => Response.json({ code: '42702', message: 'details' }, { status: 400 }) });
  assert.deepEqual(logged.calls.map(c => c.arguments), [['mcp: count refused (400 42702)']]);
});

// The migrations run on a real Postgres (PGlite): reading the SQL as text missed that `found` is a PL/pgSQL variable.
test('the migrations count every tool as anon, add up, drop unknown values and keep the table closed', async () => {
  const db = new PGlite(), dir = new URL('../../supabase/migrations/', import.meta.url);
  try {
    await db.exec('create role anon; create role authenticated;');
    for (const file of fs.readdirSync(dir).filter(f => f.includes('mcp_counts')).sort()) await db.exec(fs.readFileSync(new URL(file, dir), 'utf8'));
    await db.exec(`insert into public.mcp_counts values (current_date - 500, 'get_reference', 'en', true, 9); set role anon;`);
    const count = (...args) => db.query('select public.count_mcp_call($1, $2, $3)', args);
    for (const name of names) for (const language of ['zh', 'en']) for (const found of [true, false]) await count(name, language, found);
    await count('get_reference', 'en', true); await count('probe', 'en', true); await count('get_reference', 'fr', true); await count('get_reference', 'en', null);
    await assert.rejects(db.query('select * from public.mcp_counts'), /permission denied/);
    await db.exec('reset role;');
    const { rows } = await db.query('select tool, language, found, calls::int as calls from public.mcp_counts');
    assert.equal(rows.length, names.length * 4);
    assert.deepEqual(rows.filter(r => r.calls !== 1), [{ tool: 'get_reference', language: 'en', found: true, calls: 2 }]);
  } finally { await db.close(); }
});

test('the endpoint answers any origin, refuses large bodies and keeps no session', async () => {
  const ask = init => library.fetch(new Request('http://mcp.test/api/mcp', init)), json = { 'content-type': 'application/json', accept: 'application/json, text/event-stream' };
  const preflight = await ask({ method: 'OPTIONS' });
  assert.equal(preflight.status, 204); assert.equal(preflight.headers.get('access-control-allow-origin'), '*');
  assert.equal((await ask({ method: 'GET', headers: { accept: 'text/event-stream' } })).status, 405);
  assert.equal((await ask({ method: 'POST', headers: json, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'ping', params: { x: 'x'.repeat(40_000) } }) })).status, 413);
  const opened = await ask({ method: 'POST', headers: json, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'old', version: '1' } } }) });
  assert.equal(opened.status, 200); assert.equal(opened.headers.get('mcp-session-id'), null); assert.equal(opened.headers.get('cache-control'), 'no-store');
});

test('no stream is held open: the library changes only with a deployment', async () => {
  assert.ok(!clients.modern.getServerCapabilities().tools.listChanged && !clients.legacy.getServerCapabilities().tools.listChanged);
});

test('the function has its own entry and files, and browser code never imports the SDK', () => {
  const config = JSON.parse(fs.readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'));
  assert.equal(config.functions['api/mcp.mjs'].includeFiles, 'website/dist/library/v1/**');
  assert.doesNotMatch(fs.readFileSync(new URL('../../api/index.mjs', import.meta.url), 'utf8'), /mcp/);
  const src = new URL('../src/', import.meta.url).pathname;
  for (const f of fs.readdirSync(src, { recursive: true }).filter(f => /\.(tsx?|mjs)$/.test(f))) assert.doesNotMatch(fs.readFileSync(path.join(src, f), 'utf8'), /from ['"](@modelcontextprotocol|zod|@vercel\/functions|.*server\/mcp)/, f);
});

test('the directory files describe the server that runs', () => {
  const read = file => JSON.parse(fs.readFileSync(new URL(file, import.meta.url), 'utf8'));
  const { $schema, ...record } = read('./server.json'), { $schema: cardSchema, _meta, ...card } = read('../public/mcp-server-card.json');
  assert.deepEqual(card, record, 'the registry record and the server card say the same');
  const running = clients.modern.getServerVersion();
  assert.equal(record.version, running.version); assert.equal(record.title, running.title);
  assert.equal(record.name, 'xyz.variantdesign/library'); assert.ok(record.description.length <= 100, 'the registry refuses a longer description');
  assert.deepEqual(record.remotes, [{ type: 'streamable-http', url: 'https://variantdesign.xyz/api/mcp' }]);
  assert.equal(_meta['com.pulsemcp/remotes'][0].url, record.remotes[0].url);
  assert.equal(new URL(read('../public/.well-known/ai-catalog.json').entries[0].url).pathname, '/mcp-server-card.json');
  // Only public keys belong here: one proof record a line, each a 32-byte Ed25519 key.
  assert.match(fs.readFileSync(new URL('../public/.well-known/mcp-registry-auth', import.meta.url), 'utf8'), /^(v=MCPv1; k=ed25519; p=[A-Za-z0-9+/]{43}=\n)+$/);
});
