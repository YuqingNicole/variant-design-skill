import test from 'node:test';
import assert from 'node:assert/strict';
import { articlesPlugin, readArticles } from './articles-split.mjs';

const { pools, guideRoute } = await readArticles(), context = { addWatchFile() {} };
const load = async (plugin, name) => import('data:text/javascript,' + encodeURIComponent(await plugin.load.call(context, `\0virtual:articles/${name}`)));
// A sentence only the article itself carries.
const bodies = Object.values(pools).flat().map(g => [g.slug, JSON.stringify(g.sections.flatMap(s => s.body)[0].en)]);

test('an article\'s file has its own whole text and no other article\'s, and names the two after it', async () => {
  for (const drafts of [true, false]) { const plugin = articlesPlugin({ showDrafts: drafts });
    for (const [base, pool] of Object.entries(pools)) for (const guide of pool) {
      const source = await plugin.load.call(context, `\0virtual:articles/${base}/${guide.slug}`), { part } = await load(plugin, `${base}/${guide.slug}`);
      assert.deepEqual(part.guide, JSON.parse(JSON.stringify(guide)));
      for (const [slug, body] of bodies) if (slug !== guide.slug) assert.ok(!source.includes(body), `${guide.slug} carries ${slug}`);
      for (const l of ['zh', 'en']) {
        // The list goes round, so with two articles the only other one comes once.
        const list = pool.filter(g => drafts || l === 'zh' || g.translations?.en?.status !== 'draft'), at = list.indexOf(guide);
        // Not published in this language: the page says so, as it does for an unknown address.
        if (at < 0) { assert.equal(part.next[l], null); continue; }
        assert.deepEqual(part.next[l].map(g => g.slug), [1, 2].filter(n => n < list.length).map(n => list[(at + n) % list.length].slug), `${guide.slug} ${l}`);
      }
    } }
});
test('the frame gets each list\'s short names in order and the dated revisions, not the words they were read from', async () => {
  const { names, logs } = await load(articlesPlugin(), 'manual');
  for (const [base, pool] of Object.entries(pools)) assert.deepEqual(names[base].map(g => [g.slug, g.short]), pool.map(g => [g.slug, g.short]));
  assert.deepEqual(Object.keys(logs).length, Object.values(pools).flat().length + 1);
  for (const log of Object.values(logs)) for (const [date, sections] of log) { assert.match(date, /^\d{4}-/); assert.ok(sections.every(Number.isInteger)); }
});
test('an index carries titles and summaries in order, the loader names every file, and an unknown address has none', async () => {
  const plugin = articlesPlugin(), loader = await plugin.load.call(context, '\0virtual:articles/loader');
  for (const [base, pool] of Object.entries(pools)) {
    const { list } = await load(plugin, `list-${base}`);
    assert.deepEqual(list.map(g => [g.slug, g.title, g.answer, g.publishedAt]), pool.map(g => [g.slug, g.title, g.answer, g.publishedAt])); assert.ok(list.every(g => !('sections' in g)));
    for (const g of pool) assert.ok(loader.includes(`import("virtual:articles/${base}/${g.slug}")`), g.slug);
  }
  const { titles } = await load(plugin, 'titles'); assert.deepEqual(titles, Object.fromEntries(Object.values(pools).flat().map(g => [guideRoute(g), g.title])));
  const { loadArticle } = await load(plugin, 'loader'); assert.equal(await loadArticle('guides', 'no-such-guide'), undefined); assert.equal(await loadArticle('docs', 'constructor'), undefined);
  await assert.rejects(plugin.load.call(context, '\0virtual:articles/guides/no-such-guide'), /Unknown module/);
});
