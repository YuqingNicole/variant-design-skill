import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { cropFor, measure, withCrops } from './cover-crop.mjs';
const { default: sharp } = await import('sharp');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cover-crop-')); test.after(() => fs.rmSync(dir, { recursive: true, force: true }));
// A flat ground with black-and-white stripes at the given places: [left, top, width, height].
const draw = async (name, width, height, boxes) => { const file = path.join(dir, `${name}-360.webp`);
  const stripes = ([x, y, w, h]) => Array.from({ length: Math.ceil(h / 16) }, (_, i) => `<rect x="${x}" y="${y + i * 16}" width="${w}" height="8" fill="#fff"/>`).join('');
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#111"/>${boxes.map(stripes).join('')}</svg>`)).webp().toFile(file); return file; };
const crop = async (name, w, h, boxes, video = false) => cropFor(await measure(await draw(name, w, h, boxes)), video), place = value => Number(/^50% (\d+)%$/.exec(value)?.[1]);

test('the window moves to the content, and stays at the usual place when that shows it as well', async () => {
  assert.ok(place(await crop('low', 360, 360, [[60, 260, 240, 80]])) > 85, 'content at the bottom of a square');
  assert.ok(place(await crop('high', 360, 270, [[60, 4, 240, 60]])) < 10, 'content at the top');
  assert.equal(await crop('flat', 360, 300, []), undefined, 'nothing to find');
  assert.equal(await crop('share', 1200, 630, [[0, 0, 300, 600]]), undefined, 'a share image stays in the middle');
  assert.match(await crop('wide', 720, 300, [[600, 60, 110, 160]]), /^(9\d|100)% 30%$/, 'a wide picture moves sideways');
});
test('a picture no window can show stands whole', async () => {
  assert.equal(await crop('poster', 360, 640, [[20, 20, 320, 600]]), 'whole');
  assert.equal(await crop('square', 360, 360, [[20, 10, 320, 340]]), 'whole');
  assert.equal(await crop('tall-video', 360, 450, [[60, 360, 240, 60]], true), 'whole', 'the first frame does not say where a tall video moves');
  assert.equal(await crop('blank-video', 360, 360, [[150, 300, 40, 8]], true), 'whole');
  assert.match(await crop('blank-still', 360, 360, [[150, 300, 40, 8]]), /^50% /, 'a still shows all there is');
});
test('each kind of reference is measured from its own cover; one without our file keeps the usual place', async () => {
  await draw('a', 360, 640, [[20, 20, 320, 600]]);
  const url = '/covers/a', { items } = await withCrops({ previews: { site: { image: url }, gone: { image: '/covers/none' }, far: { image: 'https://example.com/a.png' } }, media: { post: { poster: url } },
    items: [{ id: 'site' }, { id: 'gone' }, { id: 'far' }, { id: 'post' }, { id: 'film', video: { poster: { url } } }, { id: 'tube', video: { cover: url } }, { id: 'folio', portfolio: { cover: { url } } }, { id: 'words' }] }, dir);
  assert.deepEqual(items.filter(r => r.crop === 'whole').map(r => r.id), ['site', 'post', 'film', 'tube', 'folio']); assert.ok(items.filter(r => r.crop !== 'whole').every(r => !('crop' in r)));
});
