import previews from '../src/link-previews.json' with { type: 'json' };
// A link preview's image, fetched for Vercel's image service (src/image-proxy.ts). The service resizes only hosts listed in
// vercel.json `images.remotePatterns`, which Vercel caps at 50 (TODO.md, full since 2026-11-12); a site past the cap used to load
// its original, a 1 MB PNG on the home's first screen. The service resizes local paths without a list, so those previews go
// through this route: `/_vercel/image?url=/api/thumb?u=<image>`. It answers only an address that is a preview in
// link-previews.json, so it is not a proxy for anything else, and the service caches what it makes (minimumCacheTTL).
export const thumbSources = new Set(Object.values(previews).map(p => p?.image).filter(u => typeof u === 'string' && u.startsWith('https://')));
const maxBytes = 15 * 1024 * 1024, timeoutMs = 10000, rasterTypes = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif']);

export async function handleThumb(request, response, { sources = thumbSources, fetcher = fetch } = {}) {
  const url = new URL(request.url || '/', 'http://localhost');
  if (url.pathname !== '/api/thumb') return false;
  const fail = (status, error) => { response.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); response.end(JSON.stringify({ error })); return true; };
  if (request.method !== 'GET' && request.method !== 'HEAD') return fail(405, 'method_not_allowed');
  const source = url.searchParams.get('u') || '';
  if (!sources.has(source)) return fail(404, 'not_a_preview');
  let upstream;
  // Redirects are not followed: the address checked above is the only one fetched, so a listed host cannot send this route on to
  // another host or to plain http (none of the stored previews redirects to an image, 2026-12-11). A 3xx is refused below.
  try { upstream = await fetcher(source, { redirect: 'manual', signal: AbortSignal.timeout(timeoutMs), headers: { accept: 'image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8' } }); }
  catch { return fail(502, 'fetch_failed'); }
  // Only raster formats the image service resizes; SVG is refused (dangerouslyAllowSVG is off, and it could carry script).
  // The media type is compared without case or parameters, so `image/SVG+xml` is refused too.
  const type = (upstream.headers.get('content-type') || '').split(/[;,]/)[0].trim().toLowerCase(); // a repeated header arrives joined by commas
  if (upstream.status !== 200 || !rasterTypes.has(type)) { await upstream.body?.cancel().catch(() => {}); return fail(502, 'not_an_image'); }
  if (Number(upstream.headers.get('content-length') || 0) > maxBytes) { await upstream.body?.cancel().catch(() => {}); return fail(502, 'too_large'); }
  // The limit holds while reading, so a response without a length is not buffered past it; leaving the loop cancels the stream.
  const chunks = []; let size = 0;
  try { for await (const chunk of upstream.body ?? []) { size += chunk.length; if (size > maxBytes) return fail(502, 'too_large'); chunks.push(chunk); } }
  catch { return fail(502, 'fetch_failed'); }
  const body = Buffer.concat(chunks);
  response.writeHead(200, { 'content-type': type, 'content-length': body.length, 'cache-control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800', 'x-content-type-options': 'nosniff' });
  response.end(request.method === 'HEAD' ? undefined : body);
  return true;
}
