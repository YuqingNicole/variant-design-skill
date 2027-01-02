import test from 'node:test';
import assert from 'node:assert/strict';
import { importTs } from './ts-module.mjs';
import { cardLocales, cardOf, cardsSource, homeWorks, libraryOptions, readLibrary, splitReferences } from './inspiration-split.mjs';

const load = name => importTs(new URL(`../src/${name}`, import.meta.url).pathname);
const { pageSize, pageSlots, perPage, sponsorAt, withSponsor } = await load('feed-groups.ts');
const { cardFocus, cardNote } = await load('card-text.ts');
const { sectionOf, pageOf } = await load('inspiration-sections.ts');

test('a batch and a page fill whole rows of three columns and of two', () => {
  for (const n of [pageSize, perPage]) assert.deepEqual([n % 3, n % 2], [0, 0]);
  assert.equal(perPage % pageSize, 0); assert.ok(perPage <= 100);
});

test('the sponsor card stands after the first batch of the home, at the end of a row, and the works around it keep their order', () => {
  const list = Array.from({ length: 40 }, (_, i) => i);
  assert.equal(sponsorAt, 26); assert.ok(sponsorAt >= pageSize, 'after the first batch'); assert.equal((sponsorAt + 1) % 3, 0, 'ends a row of three'); assert.equal(withSponsor(list).indexOf(null), 26); assert.deepEqual(withSponsor(list).filter(x => x !== null), list); assert.deepEqual(withSponsor([1, 2, 3]), [1, 2, 3]);
});

test('the page bar keeps the first, current and last page, and at most four numbers on a phone', () => {
  const read = (at, pages, phone) => pageSlots(at, pages).filter(s => !phone || s.phone).map(s => `${(phone ? s.phoneGap : s.gap) ? '… ' : ''}${s.n}`).join(' ');
  assert.deepEqual([read(2, 5, true), read(1, 6, true), read(2, 6, true), read(4, 6, true), read(6, 6, true), read(6, 12, true)], ['1 2 3 4 5', '1 2 … 6', '1 2 … 6', '1 … 4 … 6', '1 … 5 6', '1 … 6 … 12']);
  assert.deepEqual([read(2, 6), read(7, 7), read(1, 8), read(6, 12)], ['1 2 3 4 5 6', '1 2 3 4 5 6 7', '1 2 … 8', '1 … 5 6 7 … 12']);
  for (let pages = 6; pages <= 30; pages++) for (let at = 1; at <= pages; at++) {
    const shown = pageSlots(at, pages).filter(s => s.phone).map(s => s.n);
    assert.ok(shown.length <= 4 && [1, at, pages].every(n => shown.includes(n)), `${at} of ${pages}`);
  }
});

test('a note loses its label, and a cut note stays the same when it is cut again', () => {
  assert.equal(cardNote("Idea: present a font as a neighbour. Elements: x"), 'Present a font as a neighbour.');
  assert.equal(cardNote('想法：把字体做成邻居一样热情好客。素材：甲'), '把字体做成邻居一样热情好客。');
  assert.equal(cardNote('Core entry point and extensions'), 'Core entry point and extensions');
  assert.equal(cardNote('A small serif line “More than a browser. A better day.” over leaves'), 'A small serif line “More than a browser. A better day.” over leaves');
  for (const r of readLibrary().items) for (const l of Object.keys(cardLocales)) { const once = cardFocus(r.focus[l] ?? r.focus.zh); assert.equal(cardFocus(once), once, r.id); }
});

test("the home's first cards keep the feed's order, and every card has the same parts", () => {
  const lib = readLibrary(), split = splitReferences(lib.items, sectionOf, { ...lib, ...libraryOptions(pageOf, true) });
  for (const locale of Object.keys(cardLocales)) {
    const part = split.firsts[locale], cards = JSON.parse(cardsSource(part, locale).match(/^export const items=(.*?);export const previews=/s)[1]);
    assert.deepEqual(cards.map(c => c.id), part.items.map(r => r.id)); assert.equal(cards.length, homeWorks);
    for (const c of cards) { assert.ok(c.focus.zh, c.id); assert.equal('technique' in c, false); }
  }
});

test('a sponsored flag reaches the card', () => {
  const [r] = readLibrary().items; assert.equal('sponsored' in cardOf(r, 'zh'), false);
  assert.deepEqual(cardOf({ ...r, sponsored: { until: '2999-01-01' } }, 'zh').sponsored, { until: '2999-01-01' });
});
