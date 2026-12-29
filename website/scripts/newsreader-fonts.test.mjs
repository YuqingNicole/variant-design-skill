import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import zlib from 'node:zlib';

// The Newsreader files src/newsreader.css serves are cut by scripts/newsreader-subset.py. These checks keep the CSS, the files and
// the home headline in step: a face must hold every character its unicode-range claims, or the browser would draw that character
// in the fallback face; the core and the rest together must cover fontsource's Latin range, as the single file did.
const src = new URL('../src/', import.meta.url), css = fs.readFileSync(new URL('newsreader.css', src), 'utf8');
const fontsource = fs.readFileSync(new URL('../node_modules/@fontsource-variable/newsreader/opsz.css', import.meta.url), 'utf8');

const expand = range => new Set(range.split(',').flatMap(r => { const [a, b = a] = r.trim().replace(/^U\+/i, '').split('-').map(h => parseInt(h, 16)); return Array.from({ length: b - a + 1 }, (_, i) => a + i); }));
const faces = text => [...text.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(([, body]) => ({ family: body.match(/font-family:\s*'([^']+)'/)[1], style: body.match(/font-style:\s*(\w+)/)[1],
  src: body.match(/url\(([^)]+)\)/)[1], range: expand(body.match(/unicode-range:\s*([^;}]+)/)[1]) }));

// Code points a WOFF2 font maps to glyphs: its cmap table (format 4 or 12), read from the brotli-compressed table stream.
const knownTags = ['cmap', 'head', 'hhea', 'hmtx', 'maxp', 'name', 'OS/2', 'post', 'cvt ', 'fpgm', 'glyf', 'loca', 'prep', 'CFF ', 'VORG', 'EBDT', 'EBLC', 'gasp', 'hdmx', 'kern', 'LTSH', 'PCLT', 'VDMX', 'vhea', 'vmtx', 'BASE', 'GDEF', 'GPOS', 'GSUB', 'EBSC', 'JSTF', 'MATH', 'CBDT', 'CBLC', 'COLR', 'CPAL', 'SVG ', 'sbix', 'acnt', 'avar', 'bdat', 'bloc', 'bsln', 'cvar', 'fdsc', 'feat', 'fmtx', 'fvar', 'gvar', 'hsty', 'just', 'lcar', 'mort', 'morx', 'opbd', 'prop', 'trak', 'Zapf', 'Silf', 'Glat', 'Gloc', 'Feat', 'Sill'];
function codepoints(file) {
  const b = fs.readFileSync(file); assert.equal(b.toString('latin1', 0, 4), 'wOF2', file);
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
const fileOf = face => new URL(face.src, src);
const ours = faces(css), latin = faces(fontsource).find(f => f.src.includes('-latin-opsz-normal'));
const core = ours.find(f => f.src.includes('core')), rest = ours.find(f => f.src.includes('rest')), headline = ours.find(f => f.src.includes('headline'));

test('the core and the rest of Latin split fontsource\'s Latin range between them, with nothing left over or shared', () => {
  assert.deepEqual([...new Set([...core.range, ...rest.range])].sort((a, b) => a - b), [...latin.range].sort((a, b) => a - b));
  assert.deepEqual([...core.range].filter(c => rest.range.has(c)), []);
  // Vietnamese and Latin Extended stay fontsource's own faces, declared before ours as in fontsource's file.
  assert.deepEqual(ours.filter(f => f.src.includes('node_modules')).map(f => f.src.match(/newsreader-([\w-]+)-opsz/)[1]), ['vietnamese', 'latin-ext']);
});

test('each cut file holds a glyph for every character its face claims that the full Latin file had', () => {
  const full = codepoints(new URL('../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2', import.meta.url));
  for (const face of [core, rest]) { const has = codepoints(fileOf(face)); assert.deepEqual([...face.range].filter(c => full.has(c) && !has.has(c)), [], face.src); }
  // ASCII is all in the core, which every page preloads (vite.config.ts).
  for (let c = 0x20; c < 0x7f; c++) assert.ok(core.range.has(c), c.toString(16));
});

test('the headline italic covers exactly the marked word of the English home headline', () => {
  const word = fs.readFileSync(new URL('InspirationPage.tsx', src), 'utf8').match(/titleMark:\{zh:'[^']*',en:'([^']+)'\}/)[1];
  const letters = new Set([...word + ' '].map(ch => ch.codePointAt(0))); // the space makes it the em's first available font
  assert.equal(headline.style, 'italic');
  assert.deepEqual([...headline.range].sort(), [...letters].sort(), `unicode-range should be exactly the letters of "${word}" and the space; rerun scripts/newsreader-subset.py after changing it`);
  const has = codepoints(fileOf(headline)); assert.deepEqual([...letters].filter(c => !has.has(c)), []);
  // It is a face of the display family, declared after fontsource's italic faces, so it is the one tried first for these characters.
  assert.equal(headline.family, 'Newsreader Variable');
  const styles = fs.readFileSync(new URL('site-styles.ts', src), 'utf8');
  assert.ok(styles.indexOf('newsreader/opsz-italic.css') < styles.indexOf('./newsreader.css'), 'site-styles.ts must import newsreader.css after opsz-italic.css');
  assert.equal(ours.at(-1), headline);
});
