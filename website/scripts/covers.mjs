#!/usr/bin/env node
// Our own copies of the library's pictures: every link preview, X poster, video poster and portfolio cover at four widths
// (360 for a phone's two columns, 640 and 960 for a card, 1280 for a detail; the browser picks), and every X avatar, as WebP files in public/covers. The site used to
// ask Vercel's image service to resize the remote originals; its quota ran out on 2026-12-27 and covers answered 402. Files of our
// own need no quota, stay up when the source moves its image, and load where the source host does not (pbs.twimg.com in mainland China).
// A file is named after its reference and its source address, so the build needs no list: `localise` (inspiration-split.mjs) swaps an
// address for our copy when the files are there and leaves the remote address when they are not. A changed address is a new file.
// The files are kept in a repository of their own, YuqingNicole/variant-design-media: every install of the skill copies this whole
// repository, and they would double it. public/covers is a git-ignored copy that `npm run dev` and `npm run build` download first.
// Usage: node website/scripts/covers.mjs                       (downloads the copy, then makes what is missing, on this machine only)
//        node website/scripts/covers.mjs --publish [--prune]   (the same, and pushes the new files to the media repository; --prune also
//                                                               deletes there what nothing on master uses, after a takedown)
//        node website/scripts/covers.mjs --publish --frames    (first picks a frame for each X video whose poster is almost empty and that
//                                                               has no time yet, and stores it in x-media.json; the X job runs this)
//        node website/scripts/covers.mjs --capture <id> [url]  (a dead or unusable preview: our screenshot of the first screen instead)
//        node website/scripts/covers.mjs --frame <id> <seconds>  (an X video whose own poster is almost empty: the frame at that time instead)
//        node website/scripts/covers.mjs --fetch | --check     (only download | only list what is missing)
// The scheduled jobs publish before they commit. A picture that cannot be fetched is reported and left out; the next run tries it again.
import { execFileSync, spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { webFetch } from './web-fetch.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const coversDir = path.resolve(here, '../public/covers');
const previewsPath = path.resolve(here, '../src/link-previews.json'), dataPath = path.resolve(here, '../src/inspiration-data.ts'), mediaPath = path.resolve(here, '../src/x-media.json');
export const WIDTHS = [360, 640, 960, 1280]; // src/image-proxy.ts names the same ones
const MEDIA = 'YuqingNicole/variant-design-media';
const archive = process.env.VARIANT_MEDIA_ARCHIVE || `https://codeload.github.com/${MEDIA}/tar.gz/main`, mediaGit = `https://github.com/${MEDIA}.git`;
// X's avatars are drawn at 28 CSS px, so 84 covers a 3x screen.
const AVATAR = 84, QUALITY = 72, MAX_BYTES = 40 * 1024 * 1024;

const digest = text => crypto.createHash('sha256').update(text).digest('hex').slice(0, 8);
const remote = url => typeof url === 'string' && url.startsWith('https://');
export const coverBase = (id, url) => `/covers/${id}-${digest(url)}`;
export const avatarFile = url => `/covers/avatar-${digest(url)}.webp`;
export const filesOf = base => base.endsWith('.webp') ? [base] : WIDTHS.map(w => `${base}-${w}.webp`);

// The addresses to try for a picture, largest useful copy first; the stored address is always the last.
export function sourcesOf(url) {
  const u = new URL(url);
  if (u.hostname === 'pbs.twimg.com' && !u.search && !u.pathname.startsWith('/profile_images/')) return [`${url}?name=large`, url];
  if (u.hostname === 'pbs.twimg.com' && url.includes('_bigger.')) return [url.replace('_bigger.', '_200x200.'), url];
  // YouTube's largest thumbnail exists only for HD uploads; mqdefault is the other one that is 16:9 with no black bars.
  if (u.hostname === 'i.ytimg.com') return [url.replace(/[^/]+\.jpg$/, 'maxresdefault.jpg'), url];
  return [url];
}
// The address of a shared post's cover: the poster X made, which is the video's first frame, or the video with the time of a better
// frame (`coverAt`, seconds, in x-media.json). The time is part of the address, so a rebuild takes the same frame and another time is a new file.
export const posterOf = m => m.video && m.coverAt !== undefined ? `${m.video}#t=${m.coverAt}` : m.poster;
const youtubeCover = id => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

// Every picture the site draws for these references: { id, url, base }, avatars once each. A cover that is already ours is not listed.
export function picturesOf({ items, previews, media }) {
  const list = [], add = (id, url) => { if (remote(url)) list.push({ id, url, base: coverBase(id, url) }); };
  for (const r of items) {
    if (media[r.id]) { add(r.id, posterOf(media[r.id])); continue; }
    if (r.video?.platform === 'youtube') add(r.id, youtubeCover(r.video.id));
    else if (r.video) add(r.id, r.video.poster?.url);
    else if (r.portfolio) add(r.id, r.portfolio.cover.url);
    else if (!r.post && !r.thread) add(r.id, previews[r.id]?.image);
  }
  const avatars = new Set(items.flatMap(r => remote(media[r.id]?.avatar) ? [media[r.id].avatar] : []));
  return [...list, ...[...avatars].map(url => ({ id: 'avatar', url, base: avatarFile(url) }))];
}

const present = (dir = coversDir) => new Set(fs.existsSync(dir) ? fs.readdirSync(dir).map(f => `/covers/${f}`) : []);
// The library with each remote picture replaced by our copy where all its files exist. The browser gets one address per picture, so
// a card carries no remote address it does not need; a picture without files keeps the original. A cover that is our screenshot has
// no remote original to keep: without its files it goes back to the preview the site publishes, or to the text card.
export function localise(library, files = present()) {
  const have = base => filesOf(base).every(f => files.has(f)), pick = (url, base) => remote(url) && have(base) ? base : url;
  const each = (record, fn) => Object.fromEntries(Object.entries(record).map(([id, v]) => [id, fn(id, v)]).filter(([, v]) => v));
  const published = ({ capture, source, width, height, ...p }) => source && { ...p, image: source };
  return { ...library,
    previews: each(library.previews, (id, p) => p.image?.startsWith('/covers/') && !have(p.image) ? published(p) : { ...p, image: pick(p.image, coverBase(id, p.image)) }),
    // A frame is only ever our own file: without it the poster stands in.
    media: each(library.media, (id, { coverAt, ...m }) => ({ ...m, poster: [posterOf({ ...m, coverAt }), m.poster].map(url => coverBase(id, url)).find(have) ?? m.poster, avatar: m.avatar && pick(m.avatar, avatarFile(m.avatar)) })),
    items: library.items.map(r => {
      if (r.video?.platform === 'youtube') { const base = coverBase(r.id, youtubeCover(r.video.id)); return have(base) ? { ...r, video: { ...r.video, cover: base } } : r; }
      if (r.video?.poster) return { ...r, video: { ...r.video, poster: { ...r.video.poster, url: pick(r.video.poster.url, coverBase(r.id, r.video.poster.url)) } } };
      if (r.portfolio) return { ...r, portfolio: { ...r.portfolio, cover: { ...r.portfolio.cover, url: pick(r.portfolio.cover.url, coverBase(r.id, r.portfolio.cover.url)) } } };
      return r;
    }) };
}
// The covers we captured: `image` is already a /covers/ address, and there is no source to fetch.
const captured = library => Object.entries(library.previews).filter(([, p]) => p.image?.startsWith('/covers/')).map(([id, p]) => ({ id, base: p.image }));
// Every file the library uses.
export const usedFiles = library => new Set([...picturesOf(library), ...captured(library)].flatMap(p => filesOf(p.base)));

// One frame of a video as a PNG; ffmpeg reads only the part of the file it needs. X's files name no colour matrix, and players read them
// as BT.709. A time past the end gives no frame, which is an error.
export function frame(video, seconds) {
  const bytes = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(seconds), '-i', video, '-frames:v', '1', '-vf', 'scale=in_color_matrix=bt709', '-f', 'image2pipe', '-c:v', 'png', '-'], { timeout: 120000, maxBuffer: MAX_BYTES, stdio: ['ignore', 'pipe', 'pipe'] });
  if (!bytes.length) throw new Error(`no frame at ${seconds} s`);
  return bytes;
}

export async function download(url) {
  const [, video, seconds] = /^(https:\/\/video\.twimg\.com\/[^#]+)#t=([\d.]+)$/.exec(url) ?? [];
  if (video) return frame(video, seconds);
  let failure;
  for (const source of sourcesOf(url)) {
    try {
      // No referrer is sent: Bilibili's host refuses another site's.
      const res = await webFetch(source, { agent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', headers: { accept: 'image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8' }, signal: AbortSignal.timeout(30000) });
      if (!res.ok) { await res.body?.cancel(); throw new Error(`HTTP ${res.status}`); }
      if (Number(res.headers.get('content-length') ?? 0) > MAX_BYTES) { await res.body?.cancel(); throw new Error('too large'); }
      return Buffer.from(await res.arrayBuffer());
    } catch (error) { failure ??= error; }
  }
  throw failure;
}

// The WebP files of one picture, or only `files` of them. A picture no wider than a size is not enlarged, and our own copy (`ours`) is then used as it is. Only photographs' formats are read: an SVG is a logo, not a cover, and could carry script.
export async function encode(bytes, base, { files = filesOf(base), ours = false } = {}) {
  const { default: sharp } = await import('sharp');
  const { format, width } = await sharp(bytes).metadata();
  if (!['jpeg', 'png', 'webp', 'gif', 'heif', 'avif'].includes(format)) throw new Error(`not a photograph format (${format})`);
  const avatar = base.endsWith('.webp');
  if (!avatar && width <= 120) throw new Error(`a ${width}px placeholder`); // YouTube's grey stand-in for a missing thumbnail
  const at = w => ours && width <= w ? bytes : sharp(bytes).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 6, smartSubsample: !avatar }).toBuffer();
  return Promise.all(files.map(f => at(avatar ? AVATAR : Number(f.match(/-(\d+)\.webp$/)[1]))));
}
const save = (files, buffers, dir = coversDir) => { fs.mkdirSync(dir, { recursive: true }); files.forEach((f, i) => fs.writeFileSync(path.join(dir, path.basename(f)), buffers[i])); };

export function readStored() {
  const source = fs.readFileSync(dataPath, 'utf8'), from = source.indexOf('[', source.indexOf('export const inspirationItems = ')), json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
  return { items: JSON.parse(source.slice(from, source.indexOf('\n];', from) + 2)), previews: json(previewsPath), media: json(mediaPath) };
}

export async function run({ library = readStored(), dir = coversDir, get = download, jobs = 6, prune = false, log = console.error } = {}) {
  const files = present(dir), pictures = picturesOf(library), failed = [];
  // A size added later is made from our largest copy: nothing is asked of the source, which may have moved or replaced its picture.
  const largest = p => { const f = filesOf(p.base).at(-1); return files.has(f) && path.join(dir, path.basename(f)); };
  const todo = [...pictures, ...captured(library).filter(largest)].filter(p => !filesOf(p.base).every(f => files.has(f)));
  let made = 0;
  await Promise.all(Array.from({ length: jobs }, async () => { for (let p; (p = todo.shift());) {
    const own = largest(p), lacking = own ? filesOf(p.base).filter(f => !files.has(f)) : filesOf(p.base);
    try { save(lacking, await encode(own ? fs.readFileSync(own) : await get(p.url), p.base, { files: lacking, ours: Boolean(own) }), dir); made++; } catch (error) { failed.push({ ...p, reason: error.message }); log(`no cover: ${p.id} (${error.message}) ${p.url}`); }
  } }));
  const used = usedFiles(library), stale = prune ? [...files].filter(f => !used.has(f)) : [];
  for (const f of stale) fs.rmSync(path.join(dir, path.basename(f)));
  return { pictures: pictures.length, made, failed, removed: stale.length };
}

const temporary = async fn => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'covers-')); try { return await fn(dir); } finally { fs.rmSync(dir, { recursive: true, force: true }); } };
// Copies the picture files `to` does not have. A file never changes under its name, so one that is there is the same.
function copyNew(from, to, wanted = () => true) {
  fs.mkdirSync(to, { recursive: true }); const have = new Set(fs.readdirSync(to));
  const files = fs.existsSync(from) ? fs.readdirSync(from).filter(f => /^[\w.-]+\.webp$/.test(f) && !have.has(f) && wanted(f)) : [];
  for (const f of files) fs.copyFileSync(path.join(from, f), path.join(to, f));
  return files.length;
}

// Downloads the media repository's files into public/covers. The build and the dev server run it first and must work without it: a
// failure is reported, and the pictures load from their sources. An unchanged repository answers 304 to the stored ETag.
export async function fetchCovers({ url = archive, dir = coversDir, tagFile = path.resolve(here, '../.media-etag'), wait = 90000, log = console.log } = {}) {
  try {
    const count = present(dir).size, tag = count && fs.existsSync(tagFile) ? fs.readFileSync(tagFile, 'utf8').trim() : '';
    const res = await fetch(url, { headers: tag ? { 'if-none-match': tag } : {}, signal: AbortSignal.timeout(wait) });
    if (res.status === 304) { log(`Covers: ${count} files, up to date.`); return true; }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    const added = await temporary(tmp => {
      const file = path.join(tmp, 'media.tar.gz'), out = path.join(tmp, 'media'); fs.writeFileSync(file, bytes); fs.mkdirSync(out);
      execFileSync('tar', ['-xzf', file, '-C', out, '--strip-components=1'], { stdio: ['ignore', 'ignore', 'pipe'] });
      const n = copyNew(path.join(out, 'covers'), dir); if (!present(dir).size) throw new Error('no pictures in the archive'); return n;
    });
    fs.writeFileSync(tagFile, `${res.headers.get('etag') ?? ''}\n`);
    log(`Covers: ${added} files downloaded (${(bytes.length / 1e6).toFixed(1)} MB), ${present(dir).size} here.`);
    return true;
  } catch (error) { log(`Covers were not downloaded (${error.cause?.message ?? error.message}); pictures without a file here load from their sources.`); return false; }
}

// Makes what the media repository lacks and pushes it there. It starts from a fresh clone each time, so when another job pushed in
// between it simply starts again, with this run's pictures already in `dir`. `choose` (chooseFrames) may first pick covers' frames.
export async function publish({ library = readStored(), remote: to = mediaGit, dir = coversDir, get, choose, prune = false, tries = 3, log = console.error } = {}) {
  for (let attempt = 1; ; attempt++) {
    const used = new Set([...usedFiles(library)].map(f => path.basename(f))); // `choose` changes it, and a second attempt reuses the frames the first one made
    const done = await temporary(async tmp => {
      // No prompt: a scheduled job must fail, not wait for a password.
      const git = (...args) => execFileSync('git', args, { cwd: tmp, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } });
      git('clone', '-q', '--depth', '1', '--branch', 'main', to, 'media');
      const repo = path.join(tmp, 'media'), covers = path.join(repo, 'covers'), inRepo = (...args) => git('-C', repo, ...args);
      copyNew(dir, covers, f => used.has(f));
      if (choose) library = await choose({ library, dir: covers, log });
      const result = await run({ library, dir: covers, prune, log, ...(get ? { get } : {}) });
      copyNew(covers, dir);
      inRepo('add', '-A', 'covers');
      const changed = inRepo('diff', '--cached', '--name-status', '--no-renames').trim().split('\n').filter(Boolean), added = changed.filter(l => l.startsWith('A')).length, removed = changed.length - added;
      const mb = fs.readdirSync(covers).reduce((sum, f) => sum + fs.statSync(path.join(covers, f)).size, 0) / 1e6;
      if (changed.length) {
        inRepo('commit', '-q', '-m', [added && `Add ${added} files`, removed && `Remove ${removed} files`].filter(Boolean).join(', '));
        try { inRepo('push', '-q', 'origin', 'HEAD:main'); } catch (error) { if (attempt >= tries || !/rejected|fetch first|failed to update ref|cannot lock ref/.test(error.stderr)) throw error; return null; }
      }
      return { ...result, added, removed, mb };
    });
    if (done) return done;
  }
}

// Our screenshot as a reference's cover: writes its files and returns the preview record. `source` keeps the address the site published;
// `capture` says the picture is ours and when it was taken.
export async function ownCover(id, bytes, { image, source, ...old } = {}, { at = new Date().toISOString().slice(0, 10), dir = coversDir } = {}) {
  const { default: sharp } = await import('sharp'), { width, height } = await sharp(bytes).metadata(), base = `/covers/${id}-${digest(bytes)}`, origin = source ?? image;
  save(filesOf(base), await encode(bytes, base), dir);
  return { ...old, image: base, width, height, capture: at, ...(origin ? { source: origin } : {}) };
}

// Replaces a reference's cover with a screenshot of its first screen, for a site whose own preview is dead or shows nothing of the page.
export async function capture(id, url, { shoot } = {}) {
  const library = readStored(), item = library.items.find(i => i.id === id); if (!item) throw new Error(`No reference ${id}`);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cover-'));
  try {
    shoot ??= async (u, f) => { const { captureScreens } = await import('./site-capture.mjs'); const shot = await captureScreens(u, f, { screens: 1 }); if (shot.loader === 'stuck') throw new Error('the capture showed only a loader'); return shot; };
    const { file } = await shoot(url ?? item.url, path.join(dir, 'site.png'));
    const at = new Date().toISOString().slice(0, 10), record = await ownCover(id, fs.readFileSync(file), { title: item.name, description: '', lang: '', fetchedAt: at, ...library.previews[id] }, { at });
    library.previews[id] = record;
    fs.writeFileSync(previewsPath, `${JSON.stringify(library.previews, null, 2)}\n`);
    return { base: record.image, width: record.width, height: record.height };
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

// Makes the frame at `seconds` the cover of an X video, and stores the time.
export async function setFrame(id, seconds, { file = mediaPath, dir = coversDir, get = download } = {}) {
  const media = JSON.parse(fs.readFileSync(file, 'utf8')); if (!media[id]?.video) throw new Error(`No X video ${id}`);
  if (!Number.isFinite(seconds) || seconds < 0) throw new Error('The time must be a number of seconds');
  media[id].coverAt = seconds; const url = posterOf(media[id]), base = coverBase(id, url);
  save(filesOf(base), await encode(await get(url), base), dir);
  fs.writeFileSync(file, `${JSON.stringify(media, null, 2)}\n`);
  return base;
}

// At most this many frames are read from a clip, evenly over its whole length and never closer than half a second.
const SAMPLES = 40, STEP = .5;
// Frames of a clip with their times: [{ at, busy }], `busy` being cover-crop.mjs's share of the picture that has content.
export async function sampleFrames(video) {
  const { measure } = await import('./cover-crop.mjs'), tool = (name, args) => { const r = spawnSync(name, args, { encoding: 'utf8', timeout: 120000, maxBuffer: MAX_BYTES }); if (r.error || r.status !== 0) throw new Error(`${name} failed: ${(r.error?.message ?? r.stderr).trim().split('\n').at(-1).slice(0, 200)}`); return r; };
  const duration = Number(tool('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]).stdout), step = Math.max(STEP, (duration || 0) / SAMPLES);
  return temporary(async dir => {
    // showinfo prints the time of each frame that was kept; a clip's frames need not be evenly spaced.
    const { stderr } = tool('ffmpeg', ['-hide_banner', '-nostats', '-i', video, '-an', '-vf', `select='isnan(prev_selected_t)+gte(t-prev_selected_t,${step})',scale=320:-2:in_color_matrix=bt709,showinfo`, '-fps_mode', 'passthrough', '-frames:v', String(SAMPLES), path.join(dir, '%03d.png')]);
    const times = [...stderr.matchAll(/pts_time:\s*([\d.]+)/g)].map(m => Number(m[1])), files = fs.readdirSync(dir).sort();
    if (!files.length || times.length < files.length) throw new Error('ffmpeg gave no frames');
    // Rounded down, so that `frame` lands on this frame and not on the next one.
    return Promise.all(files.map(async (f, i) => ({ at: Math.floor(times[i] * 100) / 100, busy: (await measure(path.join(dir, f))).busy })));
  });
}
// The frame with the most content. A frame counts for no more than the better of its neighbours, because the busiest single frame is
// often a transition; content that shows in one sample only is still better than an empty frame. The earliest wins a tie.
export function bestFrame(frames, sparse) {
  const most = score => frames.reduce((best, f, i) => score(f, i) > score(frames[best], best) ? i : best, 0), steady = (f, i) => Math.min(f.busy, Math.max(frames[i - 1]?.busy ?? 0, frames[i + 1]?.busy ?? 0));
  const held = most(steady); return frames[steady(frames[held], held) < sparse ? most(f => f.busy) : held];
}
// Chooses and stores `coverAt` for each X video that has none and whose poster is almost empty. A poster with content stays the cover, and
// a stored time is never changed. A clip that cannot be read is reported and keeps its poster; the next run tries it again.
export async function chooseFrames({ library = readStored(), file = mediaPath, dir = coversDir, get = download, sample = sampleFrames, jobs = 6, log = console.error } = {}) {
  const { measure, SPARSE } = await import('./cover-crop.mjs'), chosen = {}, todo = library.items.filter(r => library.media[r.id]?.video && library.media[r.id].coverAt === undefined);
  await Promise.all(Array.from({ length: jobs }, async () => { for (let r; (r = todo.shift());) {
    const m = library.media[r.id], ours = path.join(dir, path.basename(filesOf(coverBase(r.id, m.poster))[0]));
    try {
      if ((await measure(fs.existsSync(ours) ? ours : await get(m.poster))).busy >= SPARSE) continue;
      const { at, busy } = bestFrame(await sample(m.feed ?? m.video), SPARSE); chosen[r.id] = at;
      log(`cover frame: ${r.id} at ${at} s${busy < SPARSE ? ' (every frame is almost empty; look at it)' : ''}`);
    } catch (error) { log(`no cover frame chosen: ${r.id} (${error.message})`); }
  } }));
  // Read again: a time set by hand while the clips were read stays.
  const stored = JSON.parse(fs.readFileSync(file, 'utf8')), ids = Object.keys(chosen).filter(id => stored[id]?.video && stored[id].coverAt === undefined);
  for (const id of ids) stored[id].coverAt = chosen[id];
  if (ids.length) fs.writeFileSync(file, `${JSON.stringify(stored, null, 2)}\n`);
  return { ...library, media: stored };
}

const summary = r => `${r.pictures} pictures, ${r.made} made, ${r.failed.length} not available${r.failed.length ? ` (${r.failed.map(f => f.id).join(', ')}); those load from their source` : ''}`;
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [flag, id, url] = process.argv.slice(2);
  if (flag === '--fetch') await fetchCovers();
  else if (flag === '--capture' && id) { const c = await capture(id, url); console.log(`${id}: ${c.base} (${c.width}×${c.height}). Look at it, then run covers.mjs --publish.`); }
  else if (flag === '--frame' && id && url) console.log(`${id}: ${await setFrame(id, Number(url))}. Look at it, then run covers.mjs --publish.`);
  else if (flag === '--check') {
    const library = readStored(), files = present(), missing = picturesOf(library).filter(p => !filesOf(p.base).every(f => files.has(f)));
    for (const p of missing) console.log(`missing ${p.id} ${p.url}`);
    console.log(`Covers: ${picturesOf(library).length - missing.length} of ${picturesOf(library).length} have a file here.`);
  } else if (flag === '--publish') {
    const prune = process.argv.includes('--prune');
    // An older checkout would delete the pictures of everything added since.
    if (prune) { execFileSync('git', ['fetch', '-q', 'origin', 'master'], { cwd: here }); try { execFileSync('git', ['diff', '--quiet', 'origin/master', '--', dataPath, previewsPath, mediaPath], { cwd: here }); } catch { console.error('--prune needs the library as it is on master; update this checkout first.'); process.exit(1); } }
    try { const r = await publish({ prune, ...(process.argv.includes('--frames') ? { choose: chooseFrames } : {}) }); console.log(`Covers: ${summary(r)}. ${MEDIA}: ${r.added} files added, ${r.removed} removed, ${r.mb.toFixed(1)} MB in all.`); }
    catch (error) { console.log(`Covers were not published to ${MEDIA} (${(error.stderr || error.message).trim().split('\n').at(-1)}); the next run tries again.`); process.exitCode = 1; }
  } else if (!flag) { await fetchCovers(); console.log(`Covers: ${summary(await run())}. New files are on this machine only until covers.mjs --publish.`); }
  else { console.error('Usage: covers.mjs [--fetch | --check | --publish [--frames] [--prune] | --capture <id> [url] | --frame <id> <seconds>]'); process.exitCode = 2; }
}
