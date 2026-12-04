// The main colours of a site, measured on our own screening capture (site-capture.mjs) for a site that publishes no share
// image. RFC-008 forbids showing our screenshots of third-party sites, so the capture is read here, in the run's temporary
// folder, and only the hex values are kept: the text card (InspirationPage TextCard) draws them as swatches.
// Colours are ranked by the area they cover on the three screens (the grey lines between screens are skipped) and kept only
// when they differ visibly from the ones already taken (CIELAB distance), so a page of near-whites gives one white, not five.
import fs from 'node:fs/promises';
import { decodePng, VIEWPORT, GAP } from './site-capture.mjs';

const lin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const f = t => t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116;
export function lab([r, g, b]) {
  const [R, G, B] = [r, g, b].map(lin);
  const x = f((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047), y = f(0.2126 * R + 0.7152 * G + 0.0722 * B), z = f((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
export const hex = rgb => `#${rgb.map(c => Math.round(c).toString(16).padStart(2, '0')).join('')}`;
export const isPalette = p => Array.isArray(p) && p.length >= 1 && p.length <= 5 && p.every(c => /^#[0-9a-f]{6}$/.test(c)) && new Set(p).size === p.length;

// `png`: a decoded image ({ width, height, at }). Up to `max` colours, at least `min` when the page has that many distinct ones;
// a colour past the `min`th needs `share` of the measured area, and any colour `floor` (so anti-aliasing never counts). `apart`: the smallest CIELAB distance between two kept colours.
export function paletteOf(png, { min = 3, max = 5, share = 0.02, floor = 0.002, apart = 14, step = 4, screen = VIEWPORT.height, gap = GAP } = {}) {
  const bins = new Map();
  let total = 0;
  for (let y = 0; y < png.height; y += step) {
    if (y % (screen + gap) >= screen) continue;
    for (let x = 0; x < png.width; x += step) {
      const [r, g, b] = png.at(x, y), key = (r >> 3) << 10 | (g >> 3) << 5 | b >> 3;
      const bin = bins.get(key) ?? bins.set(key, [0, 0, 0, 0]).get(key);
      bin[0] += r; bin[1] += g; bin[2] += b; bin[3]++; total++;
    }
  }
  const ranked = [...bins.values()].sort((a, b) => b[3] - a[3]).map(([r, g, b, n]) => ({ rgb: [r / n, g / n, b / n], n }));
  const kept = [];
  for (const c of ranked) {
    if (kept.length >= max || c.n < total * (kept.length >= min ? share : floor)) break;
    const l = lab(c.rgb), near = kept.find(k => distance(k.lab, l) < apart);
    if (near) near.n += c.n; else kept.push({ ...c, lab: l });
  }
  // Merging can move a colour ahead of one picked before it, so the order is settled by the merged areas.
  return [...new Set(kept.sort((a, b) => b.n - a.n).map(k => hex(k.rgb)))];
}

export async function paletteFromFile(file, options) {
  return paletteOf(decodePng(await fs.readFile(file)), options);
}
