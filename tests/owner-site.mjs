import { test as base } from '@playwright/test';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// Videos are the signed-in owner's only (website/src/videos-access.ts). This builds the site once more, with accounts on and an invented
// owner (the real address is nowhere in this repository), and serves it beside the ordinary build. The session is the one Supabase's own
// library keeps in localStorage, so the page runs its real sign-in and owner check; nothing here reaches Supabase.
// `test` works as Playwright's own; a test tagged `@owner` has its `page` on that site, signed in as the owner.
export const ownerEmail = 'owner@example.test', supabase = 'https://fake.supabase.test', tokenKey = 'sb-fake-auth-token';
const website = fileURLToPath(new URL('../website/', import.meta.url)), out = fileURLToPath(new URL(`.owner-site/${process.pid}/`, import.meta.url));// one per worker
export const user = ({ email = ownerEmail, verified = true, provider = 'email' } = {}) => ({ id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: 'authenticated', email, created_at: '2026-12-01T00:00:00Z', app_metadata: { provider }, user_metadata: {},
  ...(verified ? { email_confirmed_at: '2026-12-01T00:00:00Z' } : {}), identities: [{ id: '1', user_id: '1', identity_id: '1', provider, identity_data: { email } }] });
export const session = who => ({ access_token: 'e30.e30.c2ln', refresh_token: 'fake', token_type: 'bearer', expires_in: 360000, expires_at: Math.floor(Date.now() / 1000) + 360000, user: user(who) });
// Signs a page or a context in before its scripts run; the first load only, so signing out in the test stays signed out.
export const signIn = (target, who) => target.addInitScript(([key, value]) => { if (sessionStorage.getItem('signed-in-once')) return; sessionStorage.setItem('signed-in-once', '1'); localStorage.setItem(key, value); }, [tokenKey, JSON.stringify(session(who))]);
const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json' };
async function start() {
  const { build } = await import(path.join(website, 'node_modules/vite/dist/node/index.js')), before = { cwd: process.cwd(), ...process.env };
  Object.assign(process.env, { VITE_SUPABASE_URL: supabase, VITE_SUPABASE_ANON_KEY: 'public-anon-key', VITE_OWNER_EMAIL_SHA256: crypto.createHash('sha256').update(ownerEmail).digest('hex') });
  process.chdir(website);// vite.config.ts names its entries relative to the website
  try { await build({ root: website, logLevel: 'error', build: { outDir: out, emptyOutDir: true, copyPublicDir: false, minify: false } }); }
  finally { process.chdir(before.cwd); for (const k of ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY', 'VITE_OWNER_EMAIL_SHA256']) if (before[k] === undefined) delete process.env[k]; else process.env[k] = before[k]; }
  const server = http.createServer((request, response) => {
    const route = decodeURIComponent(new URL(request.url, 'http://x').pathname), found = route !== '/' && [out, path.join(website, 'public')].map(d => path.join(d, path.normalize(route))).find(f => fs.existsSync(f) && fs.statSync(f).isFile());
    if (!found && path.extname(route)) { response.writeHead(404); return response.end(); }
    const file = found || path.join(out, 'index.html'); response.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' }); fs.createReadStream(file).pipe(response);
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  return { url: `http://127.0.0.1:${server.address().port}`, close: () => { server.closeAllConnections(); server.close(); fs.rmSync(out, { recursive: true, force: true }); } };
}
export const test = base.extend({
  asOwner: async ({}, use, info) => use(info.tags.includes('@owner')),
  // Built when a test first asks, once per worker.
  ownerSite: [async ({}, use) => { let site; await use(() => site ??= start()); (await site)?.close(); }, { scope: 'worker', timeout: 120_000 }],
  baseURL: async ({ asOwner, ownerSite, baseURL }, use) => use(asOwner ? (await ownerSite()).url : baseURL),
  context: async ({ asOwner, context }, use) => {
    if (asOwner) { await signIn(context); await context.route(supabase + '/**', r => r.request().url().includes('/logout') ? r.fulfill({ status: 204 }) : r.fulfill({ contentType: 'application/json', body: '[]' })); }
    await use(context);
  },
});
