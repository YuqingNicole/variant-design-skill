import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
import { quickJump, readLibrary, splitReferences, homeSummary, listedIn } from './inspiration-split.mjs';
const src = f => importTs(fileURLToPath(new URL(`../src/${f}`, import.meta.url)));
const { sizeFor, placeFor, fan, middle, aimAt, aimByKey, piece, labelArc, noAim, TAU, gap } = await src('quick-jump.ts');
const { jumpSections, mostTags } = await src('quick-jump-data.ts');
const { sectionOf } = await src('inspiration-sections.ts');
const deg = d => d * TAU / 360, size = sizeFor(1440, 900);

test('the wheel fits every window, beside the button that opened it', () => {
  for (const [w, h] of [[1440, 900], [390, 844], [320, 568], [844, 390]]) {
    const { radius, hub, ring, band } = sizeFor(w, h);
    assert.ok(0 < hub && hub < ring[0] && ring[0] < ring[1] && ring[1] < band[0] && band[0] < band[1] && band[1] === radius);
    assert.ok(band[1] - band[0] >= 36 && ring[1] - ring[0] >= 44, `${w}x${h}`);
    for (const near of [undefined, { x: w - 20, y: h - 20 }, { x: 5, y: 5 }]) { const p = placeFor(w, h, radius, near);
      assert.ok(p.x - radius >= 0 && p.x + radius <= w && p.y - radius >= 0 && p.y + radius <= h, `${w}x${h} ${JSON.stringify(p)}`); }
  }
});

test('a pointer highlights the section under it, and its tags once it passes the middle of the ring', () => {
  const at = (d, r, was = noAim, cells = []) => aimAt(deg(d), r, 6, size, was, cells);
  assert.deepEqual(at(0, size.hub - 1), noAim);
  assert.deepEqual(at(350, size.ring[0] + 2), { item: 0, tag: -1, out: false });
  assert.deepEqual(at(118, size.ring[1] - 2), { item: 2, tag: -1, out: true });
  const cells = fan(middle(2, 6), [40, 40, 40, 40, 40, 40, 40], 204), was = { item: 2, tag: -1, out: true }, out = (size.band[0] + size.band[1]) / 2;
  cells.forEach((c, tag) => assert.deepEqual(aimAt((c.from + c.to) / 2, out, 6, size, was, cells), { item: 2, tag, out: true }));
  assert.equal(at(300, out, was, cells).item, 5, 'away from the open tags the section under the pointer takes over');
  assert.equal(at(120, size.ring[0] + 2, was, cells).out, false, 'coming back in closes the tags');
});

test('the second ring is centred on its section, never overlaps itself, and every cell is wide enough to tap', () => {
  const cells = fan(deg(120), [10, 60, 200], 160);
  assert.ok(Math.abs((cells[0].from + cells.at(-1).to) / 2 - deg(120)) < 1e-9);
  cells.forEach((c, i) => { assert.ok((c.to - c.from) * 160 >= 44 + gap - 1e-6); if (i) assert.equal(c.from, cells[i - 1].to); });
  const many = fan(0, Array(20).fill(200), 160); assert.ok(many.at(-1).to - many[0].from <= TAU + 1e-9);
});

test('arrow keys go round each ring, down opens the tags and up returns', () => {
  const tags = [3, 0, 2];
  assert.deepEqual(aimByKey('ArrowRight', noAim, tags), { item: 0, tag: -1, out: false });
  assert.equal(aimByKey('ArrowLeft', { item: 0, tag: -1, out: false }, tags).item, 2);
  assert.deepEqual(aimByKey('ArrowDown', { item: 0, tag: -1, out: false }, tags), { item: 0, tag: 0, out: true });
  assert.equal(aimByKey('ArrowDown', { item: 1, tag: -1, out: false }, tags), undefined, 'nothing to open');
  assert.equal(aimByKey('ArrowLeft', { item: 0, tag: 0, out: true }, tags).tag, 2);
  assert.deepEqual(aimByKey('ArrowUp', { item: 0, tag: 1, out: true }, tags), { item: 0, tag: -1, out: false });
  assert.equal(aimByKey(' ', { item: 0, tag: -1, out: false }, tags), undefined, 'Space is left alone');
});

test('segments and label lines are finite paths', () => {
  for (const d of [piece({ from: 0, to: 1 }, size.ring), piece({ from: 5, to: 6.5 }, size.band), labelArc(0, 100, 13), labelArc(Math.PI, 100, 13)]) assert.doesNotMatch(d, /NaN|Infinity/);
});

test('sections, tags and counts are the pages’ own, in both languages', async () => {
  const lib = readLibrary(), { index, firsts } = splitReferences(lib.items, sectionOf, lib);
  for (const showDrafts of [true, false]) {
    const jump = await quickJump(index, lib.facets, showDrafts);
    assert.deepEqual(jump.zh.map(s => s.href), ['/browse/web', '/browse/interface', '/browse/design-motion', '/browse/videos', '/collections', '/docs']);
    for (const lang of ['zh', 'en']) {
      const { counts } = homeSummary(index, firsts[lang], sectionOf, listedIn(lang, showDrafts));
      for (const s of jump[lang]) {
        const id = s.href.match(/^\/browse\/(.+)/)?.[1]; if (id) assert.equal(s.n, counts[id], `${lang} ${id}`);
        assert.ok(s.tags.length && s.tags.length <= 7, s.name);
        for (const e of [s, ...s.tags]) { assert.ok(e.n > 0 && e.name && e.note, `${lang} ${s.name} ${e.name}`); assert.match(e.href, /^\/[a-z]/); if (lang === 'en') assert.doesNotMatch(e.name + e.note, /[\u4e00-\u9fff]/); }
      }
    }
  }
});

test('one entry reads in the singular, and an empty section or tag is left out', () => {
  const none = { rows: [], collections: [], docs: 1, guides: 2, skills: 3, versions: 1 };
  const [docs, ...rest] = jumpSections(none, 'en');
  assert.equal(rest.length, 0); assert.equal(docs.note, 'article'); assert.deepEqual(docs.tags.map(t => t.note), ['answers', 'tested skills', 'version']);
  const rows = Array.from({ length: 20 }, (_, i) => ({ id: `r${i}`, category: 'landing', tag: 'Web', fx: ['industry:ai', i ? 'tone:dark' : 'industry:studio'] }));
  const [web] = jumpSections({ ...none, rows }, 'en');
  assert.deepEqual(web.tags.map(t => [t.href, t.n]), [['/browse/web?f=industry:ai', 20]], 'a filter with one entry is no shortcut');
  assert.ok(mostTags <= 7);
});
