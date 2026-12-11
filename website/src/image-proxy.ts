// Remote images are resized and cached by Vercel's image service (vercel.json `images`), which also lets
// visitors who cannot reach the source host (pbs.twimg.com from mainland China) see them. Locally,
// server.mjs redirects these URLs to the original.
// The service resizes a remote address only when its host is in `images.remotePatterns`, which Vercel caps at 50 (TODO.md); a
// host past the cap goes through our own /api/thumb (server/thumb.mjs), which the service reads as a local path, so it is
// resized too instead of loading the original. The host list is vercel.json's, read at build time (vite.config.ts).
declare const __IMAGE_HOSTS__: string[] | undefined;
const hosts = new Set(typeof __IMAGE_HOSTS__ === 'undefined' ? [] : __IMAGE_HOSTS__);
const source = (src: string) => { try { const u = new URL(src); return u.protocol !== 'https:' || hosts.has(u.hostname) || !hosts.size ? src : `/api/thumb?u=${encodeURIComponent(src)}`; } catch { return src; } };
export const sized=(src:string,w:number)=>`/_vercel/image?url=${encodeURIComponent(source(src))}&w=${w}&q=75`;
// X posters and avatars go through the service; other hosts are only proxied where a caller asks.
export const proxied=(src:string,w:number)=>/^https:\/\/pbs\.twimg\.com\//.test(src)?sized(src,w):src;
