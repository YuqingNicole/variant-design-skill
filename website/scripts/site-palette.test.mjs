import test from 'node:test';
import assert from 'node:assert/strict';
import { paletteOf, isPalette, lab, hex } from './site-palette.mjs';

// A fake decoded capture: `paint(x, y)` gives each pixel's colour.
const image = (width, height, paint) => ({ width, height, at: (x, y) => paint(x, y) });

test('colours are ranked by area, near-duplicates merge, and specks never count', () => {
  // 60% paper, 25% ink, 10% a red band, 4% a near-paper tint that must merge into the paper, 1 speck of green.
  const png = image(100, 100, (x, y) => x === 50 && y === 50 ? [0, 255, 0] : y < 60 ? [246, 243, 236] : y < 85 ? [20, 20, 22] : y < 95 ? [200, 60, 40] : [242, 240, 232]);
  const p = paletteOf(png, { step: 1, screen: 100, gap: 0 });
  assert.deepEqual(p.slice(0, 3), ['#f6f3ec', '#141416', '#c83c28']);
  assert.ok(!p.includes('#00ff00'), 'a single pixel is anti-aliasing noise, not a colour');
  assert.ok(isPalette(p));
});

test('merged areas decide the order', () => {
  // 40% white, then two darks of 35% and 25% that are one colour to the eye: together they cover 60% and come first.
  const png = image(100, 1, x => x < 40 ? [255, 255, 255] : x < 75 ? [8, 8, 8] : [16, 16, 16]);
  assert.deepEqual(paletteOf(png, { step: 1, screen: 1, gap: 0 }), ['#080808', '#ffffff']);
});

test('the grey lines between screens are not part of the page', () => {
  const png = image(10, 18, (x, y) => y >= 8 && y < 10 ? [154, 154, 154] : y < 8 ? [255, 255, 255] : [0, 0, 0]);
  assert.deepEqual(paletteOf(png, { step: 1, screen: 8, gap: 2 }), ['#ffffff', '#000000']);
});

test('at most five colours, and a flat page gives the one it has', () => {
  const stripes = [[255, 255, 255], [0, 0, 0], [220, 30, 30], [30, 160, 60], [40, 70, 220], [240, 200, 0], [120, 0, 160]];
  assert.equal(paletteOf(image(70, 10, x => stripes[Math.floor(x / 10)]), { step: 1, screen: 10, gap: 0 }).length, 5);
  assert.deepEqual(paletteOf(image(10, 10, () => [17, 17, 17]), { step: 1, screen: 10, gap: 0 }), ['#111111']);
});

test('palette shape and colour helpers', () => {
  assert.equal(hex([255, 0, 15.6]), '#ff0010');
  assert.deepEqual(lab([255, 255, 255]).map(v => Math.round(v) + 0), [100, 0, 0]);
  for (const bad of [[], ['#fff'], ['#FFFFFF'], Array(6).fill('#000000'), ['#000000', '#000000'], 'red']) assert.equal(isPalette(bad), false, JSON.stringify(bad));
});
