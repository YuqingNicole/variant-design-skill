import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { characterMap, charactersOf, parseRange as expand, usedCharacters, withUsedFaces } from './newsreader-used.mjs';

// The Newsreader files src/newsreader.css serves are cut by scripts/newsreader-subset.py. These checks keep the CSS, the files and
// the home headline in step: a face must hold every character its unicode-range claims, or the browser would draw that character
// in the fallback face; the core and the rest together must cover fontsource's Latin range, as the single file did.
const src = new URL('../src/', import.meta.url), css = fs.readFileSync(new URL('newsreader.css', src), 'utf8');
const fontsource = fs.readFileSync(new URL('../node_modules/@fontsource-variable/newsreader/opsz.css', import.meta.url), 'utf8');

const faces = text => [...text.matchAll(/@font-face\s*\{([^}]*)\}/g)].map(([, body]) => ({ family: body.match(/font-family:\s*'([^']+)'/)[1], style: body.match(/font-style:\s*(\w+)/)[1],
  src: body.match(/url\(([^)]+)\)/)[1], range: expand(body.match(/unicode-range:\s*([^;}]+)/)[1]) }));

const fileOf = face => new URL(face.src, src), codepoints = file => characterMap(fs.readFileSync(file));
const ours = faces(css), latin = faces(fontsource).find(f => f.src.includes('-latin-opsz-normal'));
const core = ours.find(f => f.src.includes('core')), rest = ours.find(f => f.src.includes('rest')), headline = ours.find(f => f.src.includes('headline'));

test('the core and the rest of Latin split fontsource\'s Latin range between them, with nothing left over or shared', () => {
  assert.deepEqual([...new Set([...core.range, ...rest.range])].sort((a, b) => a - b), [...latin.range].sort((a, b) => a - b));
  assert.deepEqual([...core.range].filter(c => rest.range.has(c)), []);
  // Vietnamese and Latin Extended keep fontsource's ranges and order, before the Latin faces.
  assert.deepEqual(ours.slice(0, 2).map(f => f.src.match(/newsreader-([\w-]+)-normal/)[1]), ['vietnamese', 'latin-ext']);
  for (const [i, name] of ['vietnamese', 'latin-ext'].entries()) assert.deepEqual([...ours[i].range], [...faces(fontsource).find(f => f.src.includes(`-${name}-opsz-normal`)).range], name);
});

test('each cut file holds a glyph for every character its face claims that fontsource\'s file had', () => {
  for (const face of [ours[0], ours[1], core, rest]) { const full = codepoints(new URL(`../node_modules/@fontsource-variable/newsreader/files/newsreader-${face.src.match(/(vietnamese|latin-ext)/)?.[1] ?? 'latin'}-opsz-normal.woff2`, import.meta.url)), has = codepoints(fileOf(face)); assert.deepEqual([...face.range].filter(c => full.has(c) && !has.has(c)), [], face.src); }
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

test('the core stays near 25 KB: it is preloaded on every page', () => {
  assert.ok(fs.statSync(fileOf(core)).size <= 28_000, `${fs.statSync(fileOf(core)).size} bytes`);
});

test('the build cuts the other faces to the characters the site uses and keeps the whole files behind them', async () => {
  const used = usedCharacters(); assert.ok(used.has(0x14c), 'the Ō of ŌMONO is in the library');
  const { css: built, cuts } = await withUsedFaces(css, used), all = faces(built);
  // Each cut comes after every whole file, so it is tried first; the whole faces are still there, unchanged, for any other character.
  const order = all.map(f => f.src.match(/newsreader-([\w-]+?)(-normal)?\.woff2/)[1]);
  assert.deepEqual(order, ['vietnamese', 'latin-ext', 'rest', ...cuts.map(c => c.name.replace('newsreader-', '')), 'core', 'headline-italic']);
  assert.deepEqual(all.filter(f => !f.src.includes('.newsreader/')), ours);
  for (const cut of cuts) {
    const has = characterMap(Buffer.from(cut.data)); assert.deepEqual(cut.range.filter(c => !has.has(c)), [], cut.name); // HarfBuzz may add a mirrored pair (‹ for ›)
    assert.ok(cut.data.length < 10_000, `${cut.name}: ${cut.data.length} bytes`);
  }
  assert.ok(cuts.find(c => c.name.endsWith('latin-ext')).range.includes(0x14c));
  // A character no text uses is in no cut, so the browser takes it from the whole file.
  const unused = [...ours[1].range].find(c => !used.has(c) && codepoints(fileOf(ours[1])).has(c));
  assert.ok(unused && !cuts.some(c => c.range.includes(unused)));
});

test('the text scan reads escapes, both cases and letters written with a combining mark', () => {
  assert.deepEqual([...charactersOf('plain')], []);
  for (const text of ['\u014c', '\\u014c', '\\u{14c}', 'o\u0304']) { const has = charactersOf(text); assert.ok(has.has(0x14c) && has.has(0x14d), JSON.stringify(text)); }
});
