import { readFile } from 'node:fs/promises';
import { handleApi } from '../website/server/api-handler.mjs';
import { draftRedirect } from '../website/server/draft-redirect.mjs';
// Vercel entry for the website's /api routes. Projects are not stored here: off loopback hosts
// the canvas store routes refuse with 403, and web mode keeps projects in the visitor's browser.
// Model routes spend the configured key for every visitor, so they stay off unless the project
// sets PUBLIC_MODEL_ROUTES=1 (RFC-002 §7), or enables only the canvas with
// PUBLIC_CANVAS_MODEL_ROUTES=1. The key always stays on the server.
export default async function handler(request, response) {
  const url = new URL(request.url || '/', 'http://localhost'),pathname=url.pathname;
  if (!pathname.startsWith('/api/') && pathname !== '/api') return answerMiss(request, response);
  const canvasEnabled=process.env.PUBLIC_CANVAS_MODEL_ROUTES==='1'&&(request.method==='POST'&&['/api/canvas/documents','/api/canvas/suggest','/api/canvas/variations'].includes(pathname)||request.method==='GET'&&pathname==='/api/status'&&url.searchParams.get('scope')==='canvas');
  if (process.env.PUBLIC_MODEL_ROUTES !== '1' && !canvasEnabled) {
    const status = pathname === '/api/status' && request.method === 'GET';
    response.writeHead(status ? 200 : 404, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
    response.end(JSON.stringify(status ? { configured: false } : { error: 'not_found' }));
    return;
  }
  if (!(await handleApi(request, response))) { response.statusCode = 404; response.end(); }
}

// vercel.json sends /zh/ and /inspiration/ addresses with no file behind them here (rewrites apply only after the filesystem misses).
// A reference whose English is still a draft has no English file: its address goes to the Chinese page. The 308 is not kept by
// browsers (max-age=0), because the address becomes a page once the English is reviewed; Vercel's own copy ends with the deployment.
// Anything else is a miss and gets the 404 page of its language with status 404: the prerendered dist/404.html or dist/zh/404.html.
// Those files come with the function (functions.includeFiles); if the bundle lacks one, it is read from this deployment, and as a
// last resort the 404 is a bare page.
const bare = {
  en: '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Not found — Variant Design</title></head><body><main><h1>Not found</h1><p>No page lives at this address. <a href="/">Browse inspiration</a></p></main></body></html>',
  zh: '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>页面不存在 — Variant Design</title></head><body><main><h1>页面不存在</h1><p>这个地址没有页面。<a href="/zh">浏览灵感</a></p></main></body></html>',
};
const files = new Map();
const bundled = file => readFile(new URL(`../website/dist/${file}`, import.meta.url), 'utf8');
export async function answerMiss(request, response, { read = bundled, get = fetch, cache = files } = {}) {
  const load = async file => {
    if (!cache.has(file)) { const text = await read(file).catch(async () => { const r = await get(`https://${request.headers.host}/${file}`); if (!r.ok) throw new Error(String(r.status)); return r.text(); }).catch(() => null); if (text === null) return null; cache.set(file, text); }
    return cache.get(file);
  };
  const url = new URL(request.url || '/', 'http://localhost'), lang = /^\/zh(\/|$)/.test(url.pathname) ? 'zh' : 'en';
  const chinese = lang === 'en' && draftRedirect(url, JSON.parse(await load('draft-english.json') ?? '[]'));
  if (chinese) { response.writeHead(308, { location: chinese, 'cache-control': 'public, max-age=0, s-maxage=86400, must-revalidate' }); return response.end(); }
  response.writeHead(404, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate' });
  response.end(await load(lang === 'zh' ? 'zh/404.html' : '404.html') ?? bare[lang]);
}
