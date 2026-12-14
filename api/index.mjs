import { readFile } from 'node:fs/promises';
import { handleApi } from '../website/server/api-handler.mjs';
// Vercel entry for the website's /api routes. Projects are not stored here: off loopback hosts
// the canvas store routes refuse with 403, and web mode keeps projects in the visitor's browser.
// Model routes spend the configured key for every visitor, so they stay off unless the project
// sets PUBLIC_MODEL_ROUTES=1 (RFC-002 §7), or enables only the canvas with
// PUBLIC_CANVAS_MODEL_ROUTES=1. The key always stays on the server.
export default async function handler(request, response) {
  const url = new URL(request.url || '/', 'http://localhost'),pathname=url.pathname;
  if (!pathname.startsWith('/api/') && pathname !== '/api') return chineseNotFound(request, response);
  const canvasEnabled=process.env.PUBLIC_CANVAS_MODEL_ROUTES==='1'&&(request.method==='POST'&&['/api/canvas/documents','/api/canvas/suggest','/api/canvas/variations'].includes(pathname)||request.method==='GET'&&pathname==='/api/status'&&url.searchParams.get('scope')==='canvas');
  if (process.env.PUBLIC_MODEL_ROUTES !== '1' && !canvasEnabled) {
    const status = pathname === '/api/status' && request.method === 'GET';
    response.writeHead(status ? 200 : 404, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
    response.end(JSON.stringify(status ? { configured: false } : { error: 'not_found' }));
    return;
  }
  if (!(await handleApi(request, response))) { response.statusCode = 404; response.end(); }
}

// vercel.json sends /zh/ addresses with no file behind them here (rewrites apply only after the filesystem misses), so a mistyped
// Chinese address gets the Chinese 404 page with status 404 instead of the English dist/404.html. The page is the prerendered
// dist/zh/404.html (functions.includeFiles); if the bundle lacks it, it is read from this deployment, and as a last resort a bare page.
const bare = '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>页面不存在 — Variant Design</title></head><body><main><h1>页面不存在</h1><p>这个地址没有页面。<a href="/zh">浏览灵感</a></p></main></body></html>';
let page;
export async function chineseNotFound(request, response, { read = () => readFile(new URL('../website/dist/zh/404.html', import.meta.url), 'utf8'), get = fetch } = {}) {
  page ??= await read().catch(async () => { const r = await get(`https://${request.headers.host}/zh/404.html`); if (!r.ok) throw new Error(String(r.status)); return r.text(); }).catch(() => null);
  response.writeHead(404, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate' });
  response.end(page ?? bare);
}
