#!/usr/bin/env node
// Reads the video address, poster and author avatar of each X post entry from the endpoint X's own embed widget
// uses (cdn.syndication.twimg.com). An entry that stands for one picture of a photo post (`post.photo`, X's 1-based
// /photo/N index) gets that picture as its poster and no video. The maintainer chose this on 2026-11-01 over the paid X API; it is
// undocumented and may stop working, in which case cards fall back to the poster or the stored text. It has answered 403 for
// every post since 2026-12-19, so postMedia below then asks the public fxtwitter API, which lists the same addresses.
// Nothing is downloaded: the page streams the video from video.twimg.com.
// Usage: node website/scripts/x-media.mjs [--refresh|--feed]   (adds records for new posts to src/x-media.json; --refresh re-reads
// every post; --feed adds the small feed file to video records stored without one)
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

// The token the embed widget sends with each request, derived from the post id.
export const syndicationToken = id => ((Number(id) / 1e15) * Math.PI).toString(36).replace(/(0+|\.)/g, '');

// fxtwitter's answer in the shape pickMedia and pickPhoto read. An answer without a post is an error, not a post without media:
// x-publish.mjs rejects a post with no video for good, and only leaves it pending when reading it fails.
export function fromFxtwitter(json) {
  if (!json?.tweet) throw new Error(`no post in the fxtwitter answer (${json?.message ?? 'no message'})`);
  const all = json.tweet.media?.all ?? [], avatar = json.tweet.author?.avatar_url;
  return {
    ...(avatar ? { user: { profile_image_url_https: avatar.replace(/_200x200(?=\.\w+$)/, '_normal') } } : {}),
    mediaDetails: all.map(m => ({ type: m.type === 'gif' ? 'animated_gif' : m.type, media_url_https: m.type === 'photo' ? m.url : m.thumbnail_url, original_info: { width: m.width, height: m.height }, ...(m.type === 'photo' ? {} : { video_info: { variants: m.variants ?? [{ url: m.url, content_type: 'video/mp4' }] } }) })),
  };
}
async function readJson(url, get) {
  const res = await get(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).host}`);
  return res.json();
}
// The one way every script reads a post's media: X's embed endpoint, then fxtwitter. Neither needs a login or a cookie.
// Rejects with both reasons when neither answers. `get` stands in for fetch in tests.
export async function postMedia(id, get = fetch) {
  try { return await readJson(`https://cdn.syndication.twimg.com/tweet-result?id=${id}&lang=en&token=${syndicationToken(id)}`, get); } catch (first) {
    try { return fromFxtwitter(await readJson(`https://api.fxtwitter.com/status/${id}`, get)); } catch (second) { throw new Error(`${first.message}; ${second.message}`); }
  }
}

// Cards are about 500px wide, so 720p is enough on 2x screens; larger files only slow the first frame.
export function pickMedia(json, maxHeight = 720) {
  const media = json.mediaDetails?.find(m => m.type === 'video' || m.type === 'animated_gif');
  const mp4 = (media?.video_info?.variants ?? []).filter(v => v.content_type === 'video/mp4' && v.url?.startsWith('https://video.twimg.com/'));
  const height = v => +(/\/(\d+)x(\d+)\//.exec(v.url)?.[2] ?? 0);
  const video = mp4.filter(v => height(v) <= maxHeight).sort((a, b) => height(b) - height(a))[0] ?? mp4.sort((a, b) => height(a) - height(b))[0];
  if (!video) return null;
  // `feed` is the smallest file X offers, for feed cards (about 180px wide on a phone, 300px on a desktop), which loop it
  // muted; the detail player keeps `video`. Front-end review H2 (2026-12-14): 720p loops cost up to 2.9 MB each on phones.
  const feed = [...mp4].sort((a, b) => (a.bitrate ?? Infinity) - (b.bitrate ?? Infinity) || height(a) - height(b))[0];
  const { width, height: h } = media.original_info ?? {};
  return { video: video.url, ...(feed.url !== video.url ? { feed: feed.url } : {}), poster: media.media_url_https, width, height: h, avatar: json.user?.profile_image_url_https?.replace('_normal.', '_bigger.') ?? null };
}

// One picture of a photo post, as a poster-only record; null when the post has no picture at that index.
export function pickPhoto(json, photo) {
  const media = (json.mediaDetails ?? []).filter(m => m.type === 'photo')[photo - 1];
  if (!media?.media_url_https?.startsWith('https://pbs.twimg.com/')) return null;
  const { width, height } = media.original_info ?? {};
  return { poster: media.media_url_https, width, height, avatar: json.user?.profile_image_url_https?.replace('_normal.', '_bigger.') ?? null };
}

// Only posts with no stored record are fetched, so a run adds records and never rewrites the ones already there (the poster and
// video addresses X returns change between calls). `refresh` re-reads every post, keeping the stored record when X gives none.
// `feed` re-reads only video records stored before `feed` existed and adds that one field, leaving the rest as it was.
export async function collect({ posts, stored = {}, refresh = false, feed = false, today = new Date().toISOString().slice(0, 10), fetchJson, log = () => {} }) {
  const out = { ...stored }, added = [], answers = new Map();
  // Every picture of a photo post is its own entry; the post is asked for once per run.
  const answer = id => { if (!answers.has(id)) answers.set(id, fetchJson(id).then(async res => ({ status: res.status, json: res.ok ? await res.json() : null }))); return answers.get(id); };
  for (const { id, post } of posts) {
    const backfill = feed && !refresh && stored[id]?.video && !stored[id].feed && !post.photo;
    if (stored[id] && !refresh && !backfill) continue;
    try {
      const { status, json } = await answer(post.id);
      if (backfill) { const small = json && pickMedia(json)?.feed; if (small) { out[id] = { ...stored[id], feed: small }; added.push(id); } log(`${small ? 'feed' : 'same'} ${id}${json ? '' : ` (${status})`}`); continue; }
      const media = json && (post.photo ? pickPhoto(json, post.photo) : pickMedia(json));
      // `coverAt` is our choice, not X's (covers.mjs --frames or --frame).
      if (media) { out[id] = { ...media, fetchedAt: today, ...(media.video && stored[id]?.coverAt !== undefined ? { coverAt: stored[id].coverAt } : {}) }; added.push(id); }
      log(`${media ? 'ok  ' : 'none'} ${id}${json ? '' : ` (${status})`}`);
    } catch (e) { log(`fail ${id} (${e.message})`); }
  }
  return { out, added };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const source = fs.readFileSync(new URL('../src/inspiration-data.ts', import.meta.url), 'utf8');
  const from = source.indexOf('[', source.indexOf('export const inspirationItems = '));
  const posts = JSON.parse(source.slice(from, source.indexOf('\n];', from) + 2)).filter(i => i.post);
  const file = new URL('../src/x-media.json', import.meta.url), stored = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const fetchJson = async id => { const json = await postMedia(id); return { ok: true, status: 200, json: async () => json }; };
  const { out, added } = await collect({ posts, stored, refresh: process.argv.includes('--refresh'), feed: process.argv.includes('--feed'), fetchJson, log: m => console.error(m) });
  if (added.length) fs.writeFileSync(file, `${JSON.stringify(out, null, 2)}\n`);
  console.error(`${added.length} record${added.length === 1 ? '' : 's'} written${added.length ? '' : '; nothing to add'}`);
}
