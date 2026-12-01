#!/usr/bin/env node
// Daily Vimeo discovery for the AI-only Videos tab (owner approved 2026-12-01; plan in docs/research/2026-11-30-video-sources.md,
// Phase D). It reads only what Vimeo publishes for automated readers: the RSS feeds listed in vimeo-discovery.json and the public
// oEmbed (`vimeo.com/api/oembed.json`, no key) for the full description, length and poster. No vimeo.com page is scraped and no
// video is downloaded. New candidates go into vimeo-video-inbox.json as `pending`; vimeo-publish.mjs screens them.
// Usage: node website/scripts/vimeo-discovery.mjs [--feeds a,b] [--dry-run]
//        node website/scripts/vimeo-discovery.mjs --carry-save FILE | --carry-load FILE
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readItems } from './x-publish.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const paths = {
  inbox: path.resolve(here, '../content/vimeo-video-inbox.json'),
  config: path.resolve(here, '../content/vimeo-discovery.json'),
  data: path.resolve(here, '../src/inspiration-data.ts'),
  // Other video inboxes, so the same film or maker found on another platform is not collected twice.
  others: ['x-post-inbox.json', 'youtube-video-inbox.json', 'threads-video-inbox.json'].map(name => path.resolve(here, '../content', name)),
};
const reviewPolicy = 'Candidates reach the library only through vimeo-publish.mjs, which reads the poster Vimeo publishes in its oEmbed and the author\'s own description, and writes bilingual notes into the daily pull request. Nothing from a video is downloaded or kept.';
const feedId = /^[a-z0-9][a-z0-9-]*$/;
const feedUrl = /^https:\/\/vimeo\.com\/(?:channels\/[A-Za-z0-9_-]+|groups\/[A-Za-z0-9_-]+|[A-Za-z0-9_-]+)\/videos\/rss$/;
export const vimeoId = /^\d{6,12}$/;

export function validateConfig(config) {
  const fail = message => { throw new Error(`vimeo-discovery.json: ${message}`); };
  if (!Array.isArray(config?.feeds) || !config.feeds.length) fail('"feeds" must be a non-empty list');
  const ids = new Set(), urls = new Set();
  for (const f of config.feeds) {
    if (!feedId.test(f.id ?? '') || ids.has(f.id)) fail(`feed id ${JSON.stringify(f.id)} must be unique lowercase letters, digits and hyphens`);
    ids.add(f.id);
    if (!feedUrl.test(f.url ?? '')) fail(`feed ${f.id}: url must be a vimeo.com channel, group or user RSS feed (…/videos/rss)`);
    if (urls.has(f.url.toLowerCase())) fail(`feed ${f.id}: ${f.url} is already listed under another id`);
    urls.add(f.url.toLowerCase());
    if (typeof f.requireAiText !== 'boolean') fail(`feed ${f.id}: "requireAiText" must be true or false`);
    if (typeof f.why !== 'string' || f.why.trim().length < 20) fail(`feed ${f.id}: "why" must say why the feed is here`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(f.added ?? '')) fail(`feed ${f.id}: "added" must be a date`);
  }
  for (const key of ['days', 'minSeconds', 'maxSeconds']) if (!Number.isInteger(config[key]) || config[key] < 1) fail(`"${key}" must be a positive whole number`);
  if (config.minSeconds >= config.maxSeconds) fail('"minSeconds" must be below "maxSeconds"');
  for (const s of config.skipText ?? []) { if (typeof s.why !== 'string' || !s.why.trim()) fail(`skipText ${s.pattern}: needs a "why"`); new RegExp(s.pattern, 'i'); }
  if (!Array.isArray(config.aiEvidence) || !config.aiEvidence.length) fail('"aiEvidence" must list at least one pattern');
  config.aiEvidence.forEach(p => new RegExp(p, 'i'));
  return config;
}

// The first pattern that finds AI evidence in the text, or null. The model still applies the AI rule; this decides only which
// broad-feed items are worth screening and whether an accept may publish without a person (vimeo-publish.mjs).
export function aiEvidence(config, text) {
  for (const p of config.aiEvidence) { const m = new RegExp(p, 'i').exec(String(text ?? '')); if (m) return m[0]; }
  return null;
}
export function skipReason(config, text) {
  return (config.skipText ?? []).find(s => new RegExp(s.pattern, 'i').test(String(text ?? '')))?.why ?? null;
}

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
export const decode = s => String(s ?? '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : entities[e.toLowerCase()] ?? m);
const tag = (xml, name) => { const m = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`).exec(xml); return m ? decode(m[1]).trim() : ''; };
const attr = (xml, name, key) => { const m = new RegExp(`<${name}\\s[^>]*?${key}="([^"]*)"`).exec(xml); return m ? decode(m[1]) : ''; };
const stripHtml = s => decode(String(s ?? '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ')).replace(/[ \t]+/g, ' ').trim();

// Vimeo's RSS 2.0 with Media RSS: the id comes from the guid (`clip<id>`) or the link's last path part.
export function parseFeed(xml) {
  return [...String(xml).matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
    const guid = tag(item, 'guid'), link = tag(item, 'link');
    const id = /clip(\d{6,12})\b/.exec(guid)?.[1] ?? /\/(\d{6,12})(?:[/?#]|$)/.exec(link)?.[1] ?? null;
    const date = new Date(tag(item, 'pubDate'));
    return {
      id, title: tag(item, 'title'), text: stripHtml(tag(item, 'description')),
      author: decode(/<media:credit[^>]*>([\s\S]*?)<\/media:credit>/.exec(item)?.[1] ?? tag(item, 'dc:creator')).trim(),
      publishedAt: Number.isNaN(date.getTime()) ? null : date.toISOString(),
      seconds: Number(attr(item, 'media:content', 'duration')) || null,
    };
  }).filter(i => i.id && vimeoId.test(i.id));
}

// Who made a piece, as comparable keys: "ARCANEWIZ | DANIEL ATZIL" → arcanewiz, danielatzil, and the profile slug.
export const nameKey = s => String(s ?? '').normalize('NFKD').toLowerCase().replace(/^@/, '').replace(/[^\p{L}\p{N}]+/gu, '');
export function authorKeys(...values) {
  const keys = new Set();
  for (const v of values.filter(Boolean)) {
    const slug = /^https:\/\/(?:www\.)?(?:vimeo\.com|x\.com|twitter\.com|www\.youtube\.com|youtube\.com|www\.threads\.net|www\.threads\.com)\/@?([^/?#]+)\/?$/.exec(v)?.[1];
    for (const part of slug ? [slug] : String(v).split(/[|·,/()]|\s[-–—]\s/)) { const k = nameKey(part); if (k.length >= 4) keys.add(k); }
  }
  return keys;
}
// Every maker already in the library, on any platform: one maker, one video (the maintainer's batch rule, now across platforms).
export function libraryMakers(items) {
  const makers = new Map();
  for (const i of items) for (const k of authorKeys(i.designer, i.post?.handle, i.post?.author, i.thread?.handle, i.video?.channel, i.video?.channelUrl)) if (!makers.has(k)) makers.set(k, i.id);
  return makers;
}
export function makerInLibrary(makers, candidate) {
  for (const k of authorKeys(candidate.channel, candidate.channelUrl)) if (makers.has(k)) return makers.get(k);
  return null;
}
// The same Vimeo film already in the library, or linked from another source's inbox (an X post of a vimeo.com link, say).
export function knownVideo(items, others, id) {
  const re = new RegExp(`vimeo\\.com/(?:[^\\s"]*/)?${id}\\b`);
  return items.find(i => (i.video?.platform === 'vimeo' && i.video.id === id) || re.test(i.url ?? ''))?.id
    ?? others.find(row => re.test(JSON.stringify(row)))?.id ?? null;
}

async function fetchText(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { accept: 'application/rss+xml, application/xml' } });
  if (!res.ok) throw new Error(`${res.status} from ${url}`);
  return res.text();
}
// oEmbed answers only for a public video that may be embedded, which is also what the library plays it with.
export async function oembed(id) {
  const res = await fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(`https://vimeo.com/${id}`)}&width=640&dnt=1`, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) return { status: res.status };
  return res.json();
}
export const defaults = { feed: fetchText, oembed };

export function candidateFrom(item, meta, feed, now) {
  const poster = meta.thumbnail_url && /^https:\/\/i\.vimeocdn\.com\//.test(meta.thumbnail_url) ? { url: meta.thumbnail_url, width: meta.thumbnail_width, height: meta.thumbnail_height } : null;
  const text = String(meta.description ?? item.text ?? '').trim();
  return {
    id: item.id, url: `https://vimeo.com/${item.id}`, title: meta.title ?? item.title, channel: meta.author_name ?? item.author,
    channelUrl: /^https:\/\/vimeo\.com\/[^/?#]+$/.test(meta.author_url ?? '') ? meta.author_url : null,
    text: text.length > 1200 ? `${text.slice(0, 1200)}…` : text,
    ...(meta.duration || item.seconds ? { seconds: meta.duration || item.seconds } : {}),
    ...(item.publishedAt || meta.upload_date ? { publishedAt: item.publishedAt ?? new Date(`${meta.upload_date.replace(' ', 'T')}Z`).toISOString() } : {}),
    ...(poster && Number.isInteger(poster.width) && Number.isInteger(poster.height) ? { poster } : {}),
    capturedAt: now.toISOString(), feed: feed.id, status: 'pending',
  };
}

// Reads every feed, then checks each new item in turn: window, length, skip words, AI text (for feeds that need it), the same film
// or maker already collected, and finally oEmbed. Returns what it added and a count of every reason an item was passed over.
export async function discover({ config, inbox, items, others = [], feeds = null, now = new Date(), io = {} }) {
  const dep = { ...defaults, ...io };
  const seen = new Set(inbox.candidates.map(c => c.id)), makers = libraryMakers(items), pendingMakers = new Map();
  for (const c of inbox.candidates.filter(c => c.status === 'pending' || c.status === 'review')) for (const k of authorKeys(c.channel, c.channelUrl)) pendingMakers.set(k, c.id);
  const since = now.getTime() - config.days * 86400000;
  const added = [], skipped = {}, errors = [];
  const skip = (why, item, feed) => { (skipped[why] ??= []).push(`${feed.id}:${item.id}`); };
  for (const feed of config.feeds.filter(f => !feeds || feeds.includes(f.id))) {
    let list;
    try { list = parseFeed(await dep.feed(feed.url)); } catch (error) { errors.push(`${feed.id}: ${error.message}`); continue; }
    for (const item of list) {
      if (seen.has(item.id)) { skip('already in the inbox', item, feed); continue; }
      if (item.publishedAt && Date.parse(item.publishedAt) < since) { skip(`older than ${config.days} days`, item, feed); continue; }
      if (item.seconds && (item.seconds < config.minSeconds || item.seconds > config.maxSeconds)) { skip(`length outside ${config.minSeconds}–${config.maxSeconds} s`, item, feed); continue; }
      const early = skipReason(config, item.title);
      if (early) { skip(early, item, feed); continue; }
      const known = knownVideo(items, others, item.id);
      if (known) { skip('the same film is already collected or in another inbox', item, feed); continue; }
      let meta;
      try { meta = await dep.oembed(item.id); } catch (error) { errors.push(`${feed.id}:${item.id}: ${error.message}`); continue; }
      if (!meta?.title) { skip(`Vimeo does not serve it for embedding (oEmbed HTTP ${meta?.status ?? '?'})`, item, feed); continue; }
      const candidate = candidateFrom(item, meta, feed, now);
      if (candidate.seconds && (candidate.seconds < config.minSeconds || candidate.seconds > config.maxSeconds)) { skip(`length outside ${config.minSeconds}–${config.maxSeconds} s`, item, feed); continue; }
      const late = skipReason(config, `${candidate.title}\n${candidate.text.slice(0, 300)}`);
      if (late) { skip(late, item, feed); continue; }
      const evidence = aiEvidence(config, `${candidate.title}\n${candidate.text}`);
      if (feed.requireAiText && !evidence) { skip('no AI evidence in the title or description', item, feed); continue; }
      const maker = makerInLibrary(makers, candidate);
      if (maker) { skip('maker already in the library', item, feed); continue; }
      const queued = [...authorKeys(candidate.channel, candidate.channelUrl)].map(k => pendingMakers.get(k)).find(Boolean);
      if (queued) { skip('maker already waiting in the inbox', item, feed); continue; }
      for (const k of authorKeys(candidate.channel, candidate.channelUrl)) pendingMakers.set(k, candidate.id);
      if (evidence) candidate.aiEvidence = evidence;
      seen.add(item.id); added.push(candidate);
    }
  }
  return { added, skipped, errors };
}

export const readJson = async (file, fallback) => { try { return JSON.parse(await fs.readFile(file, 'utf8')); } catch (error) { if (error.code === 'ENOENT' && fallback) return fallback; throw error; } };
export async function writeJson(file, value) {
  const temporary = `${file}.tmp`;
  await fs.writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`);
  await fs.rename(temporary, file);
}
const emptyInbox = () => ({ updatedAt: null, source: 'Vimeo RSS feeds and oEmbed', reviewPolicy, candidates: [] });

export async function run({ files = paths, feeds = null, dryRun = false, now = new Date(), io = {} } = {}) {
  const config = validateConfig(await readJson(files.config));
  const inbox = await readJson(files.inbox, emptyInbox());
  const items = readItems(await fs.readFile(files.data, 'utf8'));
  const others = [];
  for (const file of files.others ?? []) others.push(...(await readJson(file, { candidates: [] })).candidates ?? []);
  const result = await discover({ config, inbox, items, others, feeds, now, io });
  // No new candidate, no write: the file (and its updatedAt) stays as it was, so a quiet day leaves no diff.
  if (!dryRun && result.added.length) await writeJson(files.inbox, { ...inbox, updatedAt: now.toISOString(), candidates: [...inbox.candidates, ...result.added] });
  return result;
}

export function report({ added, skipped, errors }) {
  const passed = Object.values(skipped).reduce((n, list) => n + list.length, 0);
  const lines = [`Vimeo discovery: ${added.length} new candidate${added.length === 1 ? '' : 's'}, ${passed} passed over, ${errors.length} feed or oEmbed error${errors.length === 1 ? '' : 's'}.`];
  for (const c of added) lines.push(`  + ${c.feed}:${c.id} ${c.channel}: ${c.title}${c.aiEvidence ? ` (AI text: "${c.aiEvidence}")` : ''}`);
  for (const [why, list] of Object.entries(skipped)) lines.push(`  · ${list.length} ${why}`);
  for (const e of errors) lines.push(`  ! ${e}`);
  return lines.join('\n');
}

// Rejections from a day that opened no pull request wait outside the repository (run-x-weekly.sh), so the same films are not
// screened again; the next pull request takes them in. The X job does the same with x-discovery.mjs.
export async function saveCarried(file, inboxFile = paths.inbox) {
  const inbox = await readJson(inboxFile, emptyInbox()), old = await readJson(file, { candidates: [] });
  const byId = new Map(old.candidates.map(c => [c.id, c]));
  for (const c of inbox.candidates.filter(c => c.status === 'rejected')) byId.set(c.id, c);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await writeJson(file, { candidates: [...byId.values()] });
  return byId.size;
}
export async function loadCarried(file, inboxFile = paths.inbox) {
  const carried = await readJson(file, { candidates: [] });
  if (!carried.candidates.length) return 0;
  const inbox = await readJson(inboxFile, emptyInbox()), ids = new Set(inbox.candidates.map(c => c.id));
  const fresh = carried.candidates.filter(c => !ids.has(c.id));
  if (fresh.length) await writeJson(inboxFile, { ...inbox, candidates: [...inbox.candidates, ...fresh] });
  return fresh.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), value = flag => args.includes(flag) ? args[args.indexOf(flag) + 1] : null;
  try {
    if (value('--carry-save')) { console.log(`Vimeo carried rejections: ${await saveCarried(value('--carry-save'))} in ${value('--carry-save')}`); process.exit(0); }
    if (value('--carry-load')) { console.log(`Vimeo carried rejections put back into the inbox: ${await loadCarried(value('--carry-load'))}`); process.exit(0); }
    const feeds = value('--feeds')?.split(',') ?? null;
    if (feeds && !feeds.every(f => feedId.test(f))) { console.error('Usage: vimeo-discovery.mjs [--feeds a,b] [--dry-run] | --carry-save FILE | --carry-load FILE'); process.exit(2); }
    console.log(report(await run({ feeds, dryRun: args.includes('--dry-run') })));
  } catch (error) { console.error(error.message); process.exit(1); }
}
