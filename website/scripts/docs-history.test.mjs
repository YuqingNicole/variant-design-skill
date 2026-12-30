import test from 'node:test';
import assert from 'node:assert/strict';
import { changedParts, currentParts, readHistory, revise, shownLog } from './docs-history.mjs';
import { readArticles } from './articles-split.mjs';

test('every docs page has its revisions recorded up to its present words', async () => {
  const history = readHistory(), now = await currentParts();
  assert.deepEqual(Object.keys(history).sort(), Object.keys(now).sort());
  for (const [route, parts] of Object.entries(now)) {
    assert.deepEqual(changedParts(history[route].parts, parts), [], `${route} changed: run node scripts/docs-history.mjs (--layout when the words are the same)`);
    const dates = history[route].log.map(([d]) => d); assert.ok(dates.length && dates.every(d => /^\d{4}-\d{2}-\d{2}$/.test(d)), route); assert.deepEqual(dates, [...new Set(dates)].sort().reverse(), route);
  }
});
test('an article gives the dates its history has', async () => {
  const history = readHistory(), { pools, guideRoute } = await readArticles();
  for (const g of Object.values(pools).flat()) {
    const { log } = history[guideRoute(g)];
    assert.deepEqual([g.publishedAt, g.updatedAt ?? g.publishedAt], [log.at(-1)[0], log[0][0]], `${g.slug}: set updatedAt to the last revision`);
  }
});
test('a change of words adds today with its sections, a second one the same day joins it, and a layout change adds nothing', () => {
  const start = { '/docs/a': { log: [['2026-11-01', ['one', 'two']]], parts: { intro: 'i', one: '1', two: '2' } } };
  const edited = revise(start, { '/docs/a': { intro: 'i', one: '1', two: '2b' } }, '2026-11-02');
  assert.deepEqual(edited['/docs/a'].log, [['2026-11-02', ['two']], ['2026-11-01', ['one', 'two']]]);
  assert.deepEqual(revise(edited, { '/docs/a': { intro: 'i2', one: '1', two: '2b' } }, '2026-11-02')['/docs/a'].log[0], ['2026-11-02', ['two', 'intro']]);
  const moved = revise(start, { '/docs/a': { intro: 'i', one: '1c', two: '2' } }, '2026-11-02', { layout: true });
  assert.deepEqual([moved['/docs/a'].log, moved['/docs/a'].parts.one], [start['/docs/a'].log, '1c']);
  assert.deepEqual(start['/docs/a'].log.length, 1);
  // Sections show by their present number; the opening and a removed section have none.
  assert.deepEqual(shownLog({ log: [['2026-11-02', ['two', 'intro', 'gone']]], parts: { intro: '', one: '', two: '' } }), [['2026-11-02', [2]]]);
  // A removed section is a revision of its own, not a change of the opening.
  const cut = revise(start, { '/docs/a': { intro: 'i', one: '1' } }, '2026-11-02')['/docs/a'];
  assert.deepEqual(cut.log[0], ['2026-11-02', ['two']]); assert.deepEqual(shownLog(cut), [['2026-11-02', [0]], ['2026-11-01', [1]]]);
  assert.deepEqual(revise({ '/docs/a': cut }, { '/docs/a': cut.parts }, '2026-11-03')['/docs/a'], cut);
  // A new page starts with the day it was first recorded.
  assert.deepEqual(revise({}, { '/docs/b': { intro: 'i', one: '1' } }, '2026-11-02')['/docs/b'].log, [['2026-11-02', ['intro', 'one']]]);
});
