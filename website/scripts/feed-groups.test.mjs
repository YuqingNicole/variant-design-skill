import test from 'node:test';
import assert from 'node:assert/strict';
import { importTs } from './ts-module.mjs';
import { cardLocales, cardOf, cardsSource, canLead, homeSummary, leadsOf, libraryOptions, publicSplit, readLibrary, splitReferences } from './inspiration-split.mjs';

const load = name => importTs(new URL(`../src/${name}`, import.meta.url).pathname);
const { groupLeads, groupSize, landscape, pageSize, pageSlots, perPage, sponsorAt, withSponsor } = await load('feed-groups.ts');
const { cardNote, cardTechnique, leadNote, repeatsName, techniqueMax } = await load('card-text.ts');
const { sectionOf, pageOf } = await load('inspiration-sections.ts');

test('the first eligible reference of each seven opens its group and nothing else moves', () => {
  const list = Array.from({ length: 20 }, (_, i) => i);
  assert.deepEqual(groupLeads(list, n => n === 2 || n === 5 || n === 19), { list: [2, 0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 19, 14, 15, 16, 17, 18], leads: [2, 19] });
  assert.equal(pageSize % groupSize, 0); assert.equal(perPage % pageSize, perPage - 3 * pageSize); assert.equal(perPage % groupSize, 0); assert.ok(perPage <= 100);
  assert.deepEqual([landscape({ width: 1200, height: 630 }), landscape({ width: 1000, height: 1000 }), landscape({}), landscape(undefined)], [true, false, false, false]);
});

test('the sponsor card takes the sixth place of the home and the works around it keep their order', () => {
  const list = Array.from({ length: 20 }, (_, i) => i), at = lead => groupLeads(withSponsor(list), n => n === lead).list;
  assert.equal(sponsorAt, 5); assert.deepEqual(withSponsor(list).filter(x => x !== null), list); assert.deepEqual(withSponsor([1, 2, 3]), [1, 2, 3]);
  // Whichever work leads, even the one after it, the card stays sixth.
  for (const lead of [0, 3, 4, 5, 99]) { assert.equal(at(lead).indexOf(null), 5); assert.deepEqual(at(lead).filter(x => x !== null && x !== lead), list.filter(x => x !== lead)); }
  assert.deepEqual(groupLeads(withSponsor(list), n => n === 2 || n === 7).list.slice(0, 14), [2, 0, 1, 3, 4, null, 5, 7, 6, 8, 9, 10, 11, 12]);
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

test('a note loses its label, and only a whole three-part note can lead', () => {
  assert.equal(cardNote("Idea: present a font as a neighbour. Elements: x"), 'Present a font as a neighbour.');
  assert.equal(cardNote('想法：把字体做成邻居一样热情好客。素材：甲'), '把字体做成邻居一样热情好客。');
  assert.equal(cardNote('Core entry point and extensions'), 'Core entry point and extensions');
  assert.equal(leadNote('Core entry point and extensions'), false); assert.equal(leadNote(`Idea: ${'word '.repeat(60)}. Elements: x Technique: y`), false);
  assert.equal(cardTechnique('Idea: a. Elements: b. Technique: hover reveals it.', 'en'), 'Hover reveals it.'); assert.equal(cardTechnique('Plain.', 'en'), undefined);
  assert.ok(cardTechnique(`Idea: a. Elements: b. Technique: ${'word '.repeat(90)}`, 'en').length <= techniqueMax);
});

test('a source that only repeats the name is recognised', () => {
  for (const [name, source] of [['GT Standard', 'gt-standard.com'], ['LESLIE.WORLD', 'leslie.world'], ['Linear', 'linear.app']]) assert.ok(repeatsName(name, source), name);
  for (const [name, source] of [['No Limit', 'pokerbot.sequoiacap.com'], ['作字林', '@glamgraph_d'], ['Allo', 'allo.joshpuckett.me']]) assert.ok(!repeatsName(name, source), name);
});

test("the home's first cards carry Technique on leads only, and a cut card picks the same leads as its record", () => {
  const lib = readLibrary();
  for (const showDrafts of [true, false]) {
    const split = splitReferences(lib.items, sectionOf, { ...lib, ...libraryOptions(pageOf, showDrafts) });
    for (const locale of Object.keys(cardLocales)) {
      const part = split.firsts[locale], leads = leadsOf(part, locale), cards = JSON.parse(cardsSource(part, locale).match(/^export const items=(.*?);export const previews=/s)[1]);
      assert.ok(leads.size > 0);
      assert.deepEqual(cards.filter(c => c.technique).map(c => c.id), part.items.filter(r => leads.has(r)).map(r => r.id));
      for (const r of part.items) assert.equal(canLead(part, locale)({ ...r, focus: cardOf(r, locale).focus }), canLead(part, locale)(r), r.id);
    }
  }
});

test("a section opens with another work than the home's lead, in the browser's order and in the first cards alike", async () => {
  assert.deepEqual(groupLeads([0, 1, 2, 3], n => n < 2, n => n === 0), { list: [1, 0, 2, 3], leads: [1] });
  assert.deepEqual(groupLeads([0, 1, 2, 3], n => n < 1, n => n === 0).leads, [0], 'nothing else can lead');
  const { feedOrder } = await load('feed-view.ts'), lib = readLibrary(), split = publicSplit(lib, sectionOf, libraryOptions(pageOf, true));
  for (const l of Object.keys(cardLocales)) {
    const home = feedOrder(split.index.filter(r => !pageOf(r)), '', l).leads[0], own = sectionOf(home); assert.equal(home.id, [...leadsOf(split.firsts[l], l)][0].id, l);
    for (const id of Object.keys(split.views)) {
      const { list, leads } = feedOrder(split.index.filter(r => sectionOf(r) === id), id, l), part = split.views[id][l]; assert.notEqual(list[0].id, home.id, `${l} ${id}`);
      if (id === own) assert.ok(list.slice(1, groupSize).some(r => r.id === home.id), 'it stays among the first seven');
      const cards = JSON.parse(cardsSource(part, l, homeSummary(split.index, part, sectionOf, r => !pageOf(r), id), false).match(/^export const items=(.*?);export const previews=/s)[1]);
      assert.ok(cards.find(c => c.id === leads[0].id).technique !== undefined, `${l} ${id}: the lead's card carries its technique`);
    }
  }
});
