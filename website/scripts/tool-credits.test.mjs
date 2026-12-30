import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { toolsIn, madeWith, toolNote } from './tool-credits.mjs';
import * as x from './x-discovery.mjs';
import * as youtube from './youtube-discovery.mjs';
import * as threads from './threads-discovery.mjs';
import { run as publishX, readItems } from './x-publish.mjs';
import { entryFor as youtubeEntry, buildPrompt as youtubePrompt } from './youtube-publish.mjs';
import { entryFor as siteEntry } from './threads-publish.mjs';

const card = { name: 'Tide', tag: 'Animation', ai: true, focus: { zh: '潮水漫过街道', en: 'A tide crosses the street' }, application: { zh: '一镜到底', en: 'One unbroken shot' } };
const credit = 'A walk through a drowned city, made with SeedWorld';

test('SeedWorld is recognised by every name it goes by, and the seed magazine, the web3 game and plain seeds are not', () => {
  for (const text of [credit, 'Seed World by ByteDance is a world model', 'Seed-World 1.0 Preview: my first world', 'Doubao-Seed-World test film', '用豆包世界模型做的短片', '字节 SeedWorld 生成的小镇', 'Seed 世界模型', 'a farm at dawn, SeedWorld (ByteDance)', 'made with \n@SeedWorld', '#SeedWorld #worldmodel', 'Built in Seed World1.0']) assert.deepEqual(toolsIn(text), ['seedworld'], text);
  for (const text of ['Seed World magazine: corn yields in 2027', 'Seed World made with growers in mind', 'This cover story was made with Seed World and the seed industry', 'Play Seedworld, the web3 metaverse', 'a map made with Seedworld, $SWORLD airdrop', 'planting a seed, world peace', 'Minecraft seed worlds', 'seedworld', 'another world model by ByteDance Seed', '', undefined]) assert.deepEqual(toolsIn(text), [], String(text));
});

test('a tool search keeps only posts that name the tool, and every platform stores the credit on the candidate', async () => {
  const config = await x.readConfig(), search = x.planSearches(config, { groups: 'seedworld' })[0];
  assert.equal(search.tool, 'seedworld'); assert.ok(search.query.length <= 500);
  assert.ok(x.selectGroups(config).some(g => g.id === 'seedworld'), 'it runs with the daily scan');
  const row = { url: 'https://x.com/maker/status/2130000000000000001', metrics: '40 likes', author: 'M', text: credit };
  assert.deepEqual(x.extractCandidates([row], 'T', 'q', { minLikes: 30 })[0].madeWith, ['seedworld']);

  const video = (id, title, description = '') => ({ id, snippet: { title, description, channelTitle: 'C', channelId: 'UC1' }, contentDetails: { duration: 'PT45S' }, statistics: { viewCount: '900' } });
  const yt = youtube.planSearches(await youtube.readConfig(), {}).find(s => s.group === 'seedworld');
  const long = video('a', 'Tide', `${'d'.repeat(400)} made with SeedWorld`);
  assert.deepEqual(youtube.extractCandidates([long, video('b', 'Seed World: the soybean issue')], 'T', yt).map(c => [c.id, c.madeWith]), [['a', ['seedworld']]], 'a credit past the stored 280 characters still counts');

  const th = threads.planSearches(await threads.readConfig(), {}).find(s => s.group === 'seedworld');
  const post = (id, text) => ({ id, permalink: `https://www.threads.com/@a/post/${id}`, text });
  assert.deepEqual(threads.extractCandidates([post('1', credit), post('2', 'Seed World magazine is out')], 'T', th).map(c => [c.id, c.madeWith]), [['1', ['seedworld']]]);

  const bad = q => ({ groups: [{ id: 'g', weekly: true, days: 7, maxSeconds: 60, queries: [q] }] });
  assert.throws(() => x.validateConfig(bad({ terms: 'a', minLikes: 1, tool: 'sedworld' })), /unknown "tool" "sedworld"/);
  assert.throws(() => youtube.validateConfig(bad({ q: 'a', minViews: 1, tool: 'sedworld' })), /unknown "tool"/);
  assert.throws(() => threads.validateConfig(bad({ q: 'a', tool: 'sedworld' })), /unknown "tool"/);
});

test('a daily X run drops other uses of the name before screening and counts them', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'tool-credits-')), file = name => path.join(dir, name);
  await fs.writeFile(file('data.ts'), 'export const inspirationItems = [\n];\n');
  await fs.writeFile(file('c.json'), JSON.stringify({ groups: [{ id: 'seedworld', weekly: true, days: 7, queries: [{ terms: 'seedworld', minLikes: 30, tool: 'seedworld' }] }] }));
  const row = (n, text) => ({ url: `https://x.com/m${n}/status/213000000000000000${n}`, metrics: '40 likes', author: 'M', text });
  const page = { goto: async () => {}, waitForSelector: async () => {}, evaluate: async () => [row(1, credit), row(2, 'Seed World magazine: corn yields')] };
  const lines = [], log = console.log;
  globalThis.taskSpace = async () => ({ page: () => page, finish: async () => {} }); console.log = line => lines.push(line);
  try { await x.run({ config: file('c.json'), inbox: file('inbox.json'), data: file('data.ts'), pause: 0 }); } finally { console.log = log; delete globalThis.taskSpace; }
  assert.deepEqual(JSON.parse(await fs.readFile(file('inbox.json'), 'utf8')).candidates.map(c => [c.handle, c.madeWith]), [['m1', ['seedworld']]]);
  assert.ok(lines.includes('  skipped before screening: 1 other use of a tool name'), lines.join('\n'));
  await fs.rm(dir, { recursive: true });
});

test('an accepted X post records the tool, the prompt explains the name, and the same screening decides', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'tool-credits-')), inbox = path.join(dir, 'inbox.json'), data = path.join(dir, 'data.ts');
  await fs.writeFile(data, `export const inspirationItems = [\n  ${JSON.stringify({ id: 'a' })}\n];\n`);
  const cand = (id, handle, extra = {}) => ({ id, url: `https://x.com/${handle}/status/${id}`, handle, likes: 40, status: 'pending', ...extra });
  await fs.writeFile(inbox, JSON.stringify({ candidates: [cand('1000001', 'maker', { madeWith: ['seedworld'] }), cand('1000002', 'plain'), cand('1000003', 'promo', { madeWith: ['seedworld'] })] }));
  const prompts = {};
  const io = {
    oembed: p => ({ author_name: p.handle, html: `<blockquote><p lang="en" dir="ltr">Tide</p>&mdash; ${p.handle} (@${p.handle}) <a href="${p.url}">December 30, 2026</a></blockquote>` }),
    syndication: () => ({ mediaDetails: [{ type: 'video', media_url_https: 'https://pbs/x.jpg', original_info: { width: 1, height: 1 }, video_info: { variants: [{ content_type: 'video/mp4', url: 'https://video.twimg.com/a/720x720/v.mp4' }] } }], user: {} }),
    sheet: () => '/s.jpg',
    ask: prompt => {
      const handle = /x\.com\/(\w+)\/status/.exec(prompt)[1]; prompts[handle] = prompt;
      if (handle === 'promo') return JSON.stringify({ vetoes: ['promo'], reason: 'A model test.' });
      return JSON.stringify({ vetoes: [], scores: Object.fromEntries(Object.entries({ idea: 5, completeness: 4, craft: 4, originality: 4, shareability: 4 }).map(([k, score]) => [k, { score, reason: 'line' }])), humanChoices: true, accept: true, ...card });
    },
  };
  const result = await publishX({ inbox, data, config: path.join(dir, 'none.json'), io });
  assert.equal(result.rejected.length, 1, 'a SeedWorld credit does not lift a veto');
  const items = readItems(await fs.readFile(data, 'utf8'));
  assert.deepEqual(items.slice(1).map(i => [i.post.handle, i.madeWith]), [['maker', ['seedworld']], ['plain', undefined]]);
  assert.match(prompts.maker, /Tool note: SeedWorld is ByteDance's generative world model/); assert.doesNotMatch(prompts.plain, /Tool note:/);
  await fs.rm(dir, { recursive: true });
});

test('YouTube videos and sites record the tool too; the product\'s own page does not', () => {
  const at = '2026-12-30T00:00:00.000Z', video = { id: 'aaaaaaaaaaa', url: 'https://www.youtube.com/watch?v=aaaaaaaaaaa', title: credit, channel: 'C', text: '' };
  assert.deepEqual(youtubeEntry(video, card, at).madeWith, ['seedworld']); assert.match(youtubePrompt(video, '/s.jpg'), /Tool note: SeedWorld/);
  assert.ok(!('madeWith' in youtubeEntry({ ...video, title: 'Tide' }, card, at)));
  const lead = { link: 'https://tide.example/', url: 'https://www.threads.com/@a/post/1', text: credit };
  assert.deepEqual(siteEntry(lead, card, 'tide', at).madeWith, ['seedworld']);
  assert.ok(!('madeWith' in siteEntry(lead, { ...card, official: true }, 'tide', at)));
  assert.deepEqual(madeWith({ madeWith: ['seedworld'] }, credit), { madeWith: ['seedworld'] }); assert.deepEqual(madeWith({}, 'x'), {}); assert.equal(toolNote(undefined), '');
});
