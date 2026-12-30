// The accented and other extended characters of the display face, cut to what the site's own text uses, at build time.
// scripts/newsreader-subset.py writes three whole files for the characters outside the core; one Ō used to fetch all of Latin
// Extended. For each of them this adds a face that holds only the characters found in the site's text, declared after the whole
// one, so the browser tries it first. A character that is not in the text at build time (a new work, a reader's own words) still
// matches the whole file's face and is drawn from it, and one Newsreader lacks falls through to the next family in the stack.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const website = fileURLToPath(new URL('../', import.meta.url)), sheet = path.join(website, 'src/newsreader.css');
// Whatever can put text on a page. The discovery inboxes in content/ are left out: nothing in them is published.
const sources = ['src', 'shared', 'content/entries', 'index.html', '../CHANGELOG.md'].map(f => path.join(website, f));
const cache = path.join(website, 'node_modules/.newsreader');

const filesIn = file => fs.statSync(file).isDirectory() ? fs.readdirSync(file, { recursive: true }).map(f => path.join(file, f)).filter(f => /\.(tsx?|json|md|html|css)$/.test(f)) : [file];
export const parseRange = range => new Set(range.split(',').flatMap(r => { const [a, b = a] = r.trim().replace(/^U\+/i, '').split('-').map(h => parseInt(h, 16)); return Array.from({ length: b - a + 1 }, (_, i) => a + i); }));
export const formatRange = points => [...points].sort((a, b) => a - b).map(c => `U+${c.toString(16).toUpperCase().padStart(4, '0')}`).join(',');

/** Every code point past ASCII in a text, with \u escapes read, letters composed (o + ̈ is drawn as ö) and in both cases (text-transform). */
export function charactersOf(text) {
  const read = text.replace(/\\u\{([\da-f]{1,6})\}|\\u([\da-f]{4})/gi, (all, long, short) => { const c = parseInt(long ?? short, 16); return c <= 0x10ffff ? String.fromCodePoint(c) : all; });
  const some = new Set(read.match(/[^\x00-\x7f]|[a-z][\u0300-\u036f]+/gi)), points = new Set();
  for (const s of some) for (const form of [s, s.normalize('NFC')]) for (const cased of [form, form.toUpperCase(), form.toLowerCase()]) for (const ch of cased) if (ch > '\x7f') points.add(ch.codePointAt(0));
  return points;
}
export const usedCharacters = () => { const all = new Set(); for (const f of sources.flatMap(filesIn)) for (const c of charactersOf(fs.readFileSync(f, 'utf8'))) all.add(c); return all; };

// Code points a WOFF2 font maps to glyphs: its cmap table (format 4 or 12), read from the brotli-compressed table stream.
const knownTags = ['cmap', 'head', 'hhea', 'hmtx', 'maxp', 'name', 'OS/2', 'post', 'cvt ', 'fpgm', 'glyf', 'loca', 'prep', 'CFF ', 'VORG', 'EBDT', 'EBLC', 'gasp', 'hdmx', 'kern', 'LTSH', 'PCLT', 'VDMX', 'vhea', 'vmtx', 'BASE', 'GDEF', 'GPOS', 'GSUB', 'EBSC', 'JSTF', 'MATH', 'CBDT', 'CBLC', 'COLR', 'CPAL', 'SVG ', 'sbix', 'acnt', 'avar', 'bdat', 'bloc', 'bsln', 'cvar', 'fdsc', 'feat', 'fmtx', 'fvar', 'gvar', 'hsty', 'just', 'lcar', 'mort', 'morx', 'opbd', 'prop', 'trak', 'Zapf', 'Silf', 'Glat', 'Gloc', 'Feat', 'Sill'];
export function characterMap(b) {
  if (b.toString('latin1', 0, 4) !== 'wOF2') throw new Error('not a WOFF2 file');
  let p = 48; const base128 = () => { let v = 0; for (;;) { const x = b[p++]; v = v * 128 + (x & 127); if (!(x & 128)) return v; } };
  const tables = [];
  for (let i = 0, n = b.readUInt16BE(12); i < n; i++) {
    const flags = b[p++], tag = (flags & 63) === 63 ? b.toString('latin1', p, (p += 4)) : knownTags[flags & 63], version = flags >> 6, length = base128();
    const transformed = ['glyf', 'loca'].includes(tag) ? version === 0 : version !== 0;
    tables.push({ tag, length: transformed ? base128() : length });
  }
  const data = zlib.brotliDecompressSync(b.subarray(p, p + b.readUInt32BE(20)));
  let at = 0; const cmap = tables.find(t => (t.tag === 'cmap' || ((at += t.length), false)));
  const c = data.subarray(at, at + cmap.length), points = new Set();
  for (let i = 0; i < c.readUInt16BE(2); i++) {
    const o = c.readUInt32BE(8 + i * 8), format = c.readUInt16BE(o);
    if (format === 12) for (let g = 0; g < c.readUInt32BE(o + 12); g++) { const s = c.readUInt32BE(o + 16 + g * 12), e = c.readUInt32BE(o + 20 + g * 12); for (let x = s; x <= e; x++) points.add(x); }
    if (format === 4) { const segs = c.readUInt16BE(o + 6) / 2; for (let s = 0; s < segs; s++) { const end = c.readUInt16BE(o + 14 + s * 2), start = c.readUInt16BE(o + 16 + segs * 2 + s * 2); for (let x = start; x <= end && x !== 0xFFFF; x++) points.add(x); } }
  }
  return points;
}

/** src/newsreader.css with a face for the used characters after the whole files' faces, and the files it names: [{ name, data, range }]. */
export async function withUsedFaces(css, used) {
  const cuts = [], faces = [...css.matchAll(/@font-face\{[^}]*url\(\.\/fonts\/newsreader-(rest|latin-ext|vietnamese)-normal\.woff2\)[^}]*\}/g)];
  if (faces.length !== 3) throw new Error(`newsreader-used: expected 3 whole-file faces in newsreader.css, found ${faces.length}`);
  for (const [face, name] of faces) {
    const whole = fs.readFileSync(path.join(website, `src/fonts/newsreader-${name}-normal.woff2`)), has = characterMap(whole);
    const range = [...parseRange(face.match(/unicode-range:([^;}]+)/)[1])].filter(c => used.has(c) && has.has(c));
    if (!range.length) continue;
    cuts.push({ face, name: `newsreader-used-${name}`, range, data: await subsetFont(whole, String.fromCodePoint(...range), { targetFormat: 'woff2', notdefOutline: true }) });
  }
  const last = faces.at(-1), at = last.index + last[0].length;
  const added = cuts.map(c => c.face.replace(/url\([^)]+\)/, `url(../node_modules/.newsreader/${c.name}.woff2?no-inline)`).replace(/unicode-range:[^;}]+/, `unicode-range:${formatRange(c.range)}`));
  return { css: css.slice(0, at) + added.map(f => `\n${f}`).join('') + css.slice(at), cuts };
}

export function newsreaderPlugin() {
  return { name: 'newsreader-used', enforce: 'pre', async transform(code, id) {
    if (path.normalize(id.split('?')[0]) !== sheet) return;
    const { css, cuts } = await withUsedFaces(code, usedCharacters());
    fs.mkdirSync(cache, { recursive: true });
    // Written beside and renamed, so a second build running at the same time never reads half a file.
    for (const { name, data } of cuts) { const file = path.join(cache, `${name}.woff2`), part = `${file}.${process.pid}`; fs.writeFileSync(part, data); fs.renameSync(part, file); }
    return { code: css, map: null };
  } };
}
