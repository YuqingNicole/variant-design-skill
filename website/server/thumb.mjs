import previews from '../src/link-previews.json' with { type: 'json' };
// A link preview's image, fetched for Vercel's image service (src/image-proxy.ts). The service resizes only hosts listed in
// vercel.json `images.remotePatterns`, which Vercel caps at 50 (TODO.md, full since 2026-11-12); a site past the cap used to load
// its original, a 1 MB PNG on the home's first screen. The service resizes local paths without a list, so those previews go
// through this route: `/_vercel/image?url=/api/thumb?u=<image>`. It answers only an address that is a preview in
// link-previews.json, so it is not a proxy for anything else, and the service caches what it makes (minimumCacheTTL).
export const thumbSources = new Set(Object.values(previews).map(p => p?.image).filter(u => typeof u === 'string' && u.startsWith('https://')));
const maxBytes = 15 * 1024 * 1024, timeoutMs = 10000;

export async function handleThumb(request, response, { sources = thumbSources, fetcher = fetch } = {}) {
  const url = new URL(request.url || '/', 'http://localhost');
  if (url.pathname !== '/api/thumb') return false;
  const fail = (status, error) => { response.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); response.end(JSON.stringify({ error })); return true; };
  if (request.method !== 'GET' && request.method !== 'HEAD') return fail(405, 'method_not_allowed');
  const source = url.searchParams.get('u') || '';
  if (!sources.has(source)) return fail(404, 'not_a_preview');
  let upstream;
  try { upstream = await fetcher(source, { redirect: 'follow', signal: AbortSignal.timeout(timeoutMs), headers: { accept: 'image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8' } }); }
  catch { return fail(502, 'fetch_failed'); }
  const type = upstream.headers.get('content-type') || '';
  // SVG is refused: the image service does not resize it (dangerouslyAllowSVG is off), and it could carry script.
  if (!upstream.ok || !/^image\//.test(type) || /svg/.test(type)) return fail(502, 'not_an_image');
  if (Number(upstream.headers.get('content-length') || 0) > maxBytes) return fail(502, 'too_large');
  const body = Buffer.from(await upstream.arrayBuffer());
  if (body.length > maxBytes) return fail(502, 'too_large');
  response.writeHead(200, { 'content-type': type, 'content-length': body.length, 'cache-control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800', 'x-content-type-options': 'nosniff' });
  response.end(request.method === 'HEAD' ? undefined : body);
  return true;
}
