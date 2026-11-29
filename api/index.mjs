import { handleApi } from '../website/server/api-handler.mjs';
// Vercel entry for the website's /api routes. Projects are not stored here: off loopback hosts
// the canvas store routes refuse with 403, and web mode keeps projects in the visitor's browser.
// Model routes spend the configured key for every visitor, so they stay off unless the project
// sets PUBLIC_MODEL_ROUTES=1 (RFC-002 §7), or enables only the canvas with
// PUBLIC_CANVAS_MODEL_ROUTES=1. The key always stays on the server.
export default async function handler(request, response) {
  const url = new URL(request.url || '/', 'http://localhost'),pathname=url.pathname;
  const canvasEnabled=process.env.PUBLIC_CANVAS_MODEL_ROUTES==='1'&&(request.method==='POST'&&['/api/canvas/documents','/api/canvas/suggest','/api/canvas/variations'].includes(pathname)||request.method==='GET'&&pathname==='/api/status'&&url.searchParams.get('scope')==='canvas');
  if (process.env.PUBLIC_MODEL_ROUTES !== '1' && !canvasEnabled) {
    const status = pathname === '/api/status' && request.method === 'GET';
    response.writeHead(status ? 200 : 404, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
    response.end(JSON.stringify(status ? { configured: false } : { error: 'not_found' }));
    return;
  }
  if (!(await handleApi(request, response))) { response.statusCode = 404; response.end(); }
}
