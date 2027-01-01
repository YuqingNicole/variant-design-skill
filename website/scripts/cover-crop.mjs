// Which part of a cover a 16:9 card shows (docs/design-system.md 12.36: a cover must show the work). Worked out from our own files
// when the site is built, so a new reference needs nothing by hand. A picture's content is where neighbouring pixels differ. The window
// goes where most of it is, away from lines that would cut through something, and near the usual place (30% down) when that is as good.
// `whole`: the picture stands complete on the card's own ground, because no window shows enough of it. That is
//  - anything taller than 5:6: a window keeps less than half of it, and of a video we know only the first frame;
//  - anything up to 6:5 whose best window keeps less than three quarters of the content;
//  - a video up to 6:5 whose first frame is almost empty: what moves may be anywhere.
// Usage: node website/scripts/cover-crop.mjs    (lists every cover that is almost empty even when complete)
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { coversDir } from './covers.mjs';

export const FRAME = 16 / 9, usual = { x: 50, y: 30 };
// Below this share of busy pixels a video's first frame is not used as its cover (covers.mjs --frames). On 2027-01-01 the
// first frames of 23 of the 243 X videos were below it, all replaced by hand that day; the emptiest one that was looked at and kept has 0.051.
export const SPARSE = .05;
const WIDTH = 96, TALL = 5 / 6, SQUARE = 6 / 5, ENOUGH = .75, EMPTY = .035;

// Where the content of raw RGB pixels is: its total on each line across the direction the frame cuts, and the share of busy pixels.
export function linesOf(data, w, h, tall) {
  const at = (x, y, c) => data[(y * w + x) * 3 + c], lines = Array(tall ? h : w).fill(0); let busy = 0;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    let d = 0; for (let c = 0; c < 3; c++) d += Math.abs(at(x + 1, y, c) - at(x - 1, y, c)) + Math.abs(at(x, y + 1, c) - at(x, y - 1, c));
    d /= 3; if (d > 16) busy++; lines[tall ? y : x] += Math.max(0, Math.min(d, 90) - 8); }
  return { lines, busy: busy / (w * h) };
}
// The best window of `size` lines: { at: its first line, share: how much of the content it keeps }.
export function windowOf(lines, size, home) {
  const free = lines.length - size, sums = [0]; for (const v of lines) sums.push(sums.at(-1) + v); const total = sums.at(-1);
  if (free <= 0 || !total) return { at: Math.round(free * home), share: 1 };
  const mean = total / lines.length, share = i => (sums[i + size] - sums[i]) / total, cut = i => i > 0 && i < lines.length ? Math.min(2, (lines[i - 1] + lines[i]) / 2 / mean) : 0;
  const score = i => share(i) - .06 * (cut(i) + cut(i + size)) - .2 * Math.abs(i / free - home);
  let best = 0; for (let i = 1; i <= free; i++) if (score(i) > score(best) + 1e-9) best = i;
  // Everything fits: the content stands in the middle of the window, as far as the picture goes.
  const seen = lines.map((v, i) => v > mean * .1 ? i : -1).filter(i => i >= 0), from = seen[0], to = seen.at(-1);
  if (to - from + 1 <= size) best = Math.max(0, Math.min(free, Math.round((from + to + 1 - size) / 2)));
  return { at: best, share: share(best) };
}
export async function measure(file) {
  const { default: sharp } = await import('sharp'), image = sharp(file), { width, height } = await image.metadata(), ratio = width / height, h = Math.max(8, Math.round(WIDTH / ratio));
  const data = await image.flatten({ background: '#fff' }).resize(WIDTH, h, { fit: 'fill' }).toColourspace('srgb').removeAlpha().raw().toBuffer();
  const tall = ratio < FRAME, { lines, busy } = linesOf(data, WIDTH, h, tall), size = Math.min(lines.length, Math.round(tall ? WIDTH / FRAME : h * FRAME));
  return { ratio, tall, busy, free: lines.length - size, ...windowOf(lines, size, (tall ? usual.y : usual.x) / 100) };
}
// `whole`, an object-position, or nothing where the usual place is as good (a share image's 1200:630 stays in the middle).
export function cropFor({ ratio, tall, busy, free, at, share }, video) {
  if (ratio < TALL || ratio <= SQUARE && (share < ENOUGH || video && busy < EMPTY)) return 'whole';
  if (ratio > 1.7 && ratio < 2) return undefined;
  const place = free ? Math.round(at / free * 100) : usual.y;
  return Math.abs(place - (tall ? usual.y : usual.x)) < 5 ? undefined : tall ? `50% ${place}%` : `${place}% 30%`;
}
// Where a reference's cover is kept, or nothing when it has none of ours.
export const coverOf = (r, { previews, media }) => [media[r.id] ? media[r.id].poster : r.video ? r.video.cover ?? r.video.poster?.url : r.portfolio ? r.portfolio.cover.url : previews[r.id]?.image].find(u => u?.startsWith('/covers/'));
const isVideo = (r, { media }) => Boolean(r.video || media[r.id]?.video);
// The library (after `localise`) with each reference's `crop`. A file that cannot be read keeps the usual place.
export async function withCrops(library, dir = coversDir) {
  const items = await Promise.all(library.items.map(async r => { const base = coverOf(r, library); if (!base) return r;
    const found = await measure(path.join(dir, `${path.basename(base)}-360.webp`)).catch(() => null), crop = found && cropFor(found, isVideo(r, library));
    return crop ? { ...r, crop } : r; }));
  return { ...library, items };
}
// Not awaited at the top level: inspiration-split.mjs imports this file, and each would wait for the other.
async function list() {
  const { readLibrary } = await import('./inspiration-split.mjs'), { localise } = await import('./covers.mjs'), library = localise(readLibrary());
  for (const r of library.items) { const base = coverOf(r, library); if (!base) continue; const found = await measure(path.join(coversDir, `${path.basename(base)}-360.webp`)).catch(e => ({ error: e.message }));
    if (found.error) console.log(`${r.id}: ${found.error}`); else if (found.busy < EMPTY) console.log(`${r.id}: ${(found.busy * 100).toFixed(1)}% busy, ${cropFor(found, isVideo(r, library)) ?? 'usual place'}`); }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) void list();
