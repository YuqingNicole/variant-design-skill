import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { validateConfig, parseFeed, aiEvidence, skipReason, authorKeys, libraryMakers, makerInLibrary, knownVideo, discover, run, report, saveCarried, loadCarried, paths } from './vimeo-discovery.mjs';

const config = validateConfig(JSON.parse(await fs.readFile(paths.config, 'utf8')));
const item = (id, { title = `Film ${id}`, author = `Maker ${id}`, date = 'Mon, 30 Nov 2026 14:24:26 -0500', seconds = 120, text = 'A short.' } = {}) =>
  `<item><title>${title}</title><pubDate>${date}</pubDate><link>https://vimeo.com/channels/staffpicks/${id}</link><description>${text}</description><guid isPermaLink="false">tag:vimeo,2026-11-30:clip${id}</guid><media:content medium="video" duration="${seconds}"><media:player url="https://player.vimeo.com/video/${id}?h=ad"/><media:credit role="author" scheme="urn:ebu">${author}</media:credit><media:thumbnail height="540" width="960" url="https://i.vimeocdn.com/video/1-d_960"/></media:content></item>`;
const feed = items => `<?xml version="1.0"?><rss><channel><title>Vimeo / x</title>${items.join('')}</channel></rss>`;
const meta = (id, extra = {}) => ({ title: `Film ${id}`, author_name: `Maker ${id}`, author_url: `https://vimeo.com/maker${id}`, duration: 120, description: 'An AI animated short film made with Kling.', thumbnail_url: `https://i.vimeocdn.com/video/${id}-d_640?region=us`, thumbnail_width: 640, thumbnail_height: 360, upload_date: '2026-11-30 10:00:00', ...extra });
const now = new Date('2026-12-01T00:00:00Z');

test('the shipped feed list holds together and every feed says why it is there', () => {
  assert.ok(config.feeds.length >= 3);
  for (const f of config.feeds) assert.match(f.url, /^https:\/\/vimeo\.com\/.+\/videos\/rss$/, f.id);
  assert.ok(config.feeds.some(f => f.id === 'staffpicks' && f.requireAiText));
  assert.throws(() => validateConfig({ ...config, feeds: [{ ...config.feeds[0], url: 'https://vimeo.com/search?q=ai' }] }), /RSS feed/);
  assert.throws(() => validateConfig({ ...config, feeds: [{ ...config.feeds[0], why: '' }] }), /why/);
  assert.throws(() => validateConfig({ ...config, feeds: [config.feeds[0], config.feeds[0]] }), /unique/);
  assert.throws(() => validateConfig({ ...config, feeds: [config.feeds[0], { ...config.feeds[0], id: 'again' }] }), /already listed/);
});

test('creator feeds need AI text, because only a poster is visible and creators also post client and human-made work', () => {
  const creators = config.feeds.filter(f => !/vimeo\.com\/(channels|groups)\//.test(f.url));
  assert.ok(creators.length);
  for (const f of creators) assert.equal(f.requireAiText, true, f.id);
});

test('a feed parses into ids, titles, credits, dates and lengths, entities decoded', () => {
  const [a] = parseFeed(feed([item('1245566075', { title: 'We &amp; Them', author: 'The New Yorker', seconds: 656 })]));
  assert.deepEqual([a.id, a.title, a.author, a.seconds, a.publishedAt], ['1245566075', 'We & Them', 'The New Yorker', 656, '2026-11-30T19:24:26.000Z']);
  assert.deepEqual(parseFeed('<item><title>no id</title><link>https://vimeo.com/channels/x</link></item>'), []);
});

test('AI evidence comes from the author text; skip words catch trailers, reels, ads and tutorials', () => {
  for (const t of ['Mateo & Pip | AI Animated Short Film', 'made entirely with AI', 'Shot with Veo 3 and Kling', '#AIanimation #ShortFilm', 'A generative AI fable']) assert.ok(aiEvidence(config, t), t);
  for (const t of ['We Were Here: a mockumentary about the A.I. replacing them', 'Paris runway show 2026', 'Lo que veo', 'A hand-drawn short']) assert.equal(aiEvidence(config, t), null, t);
  for (const t of ['Official Trailer', 'Showreel 2026', 'Fireberry SaaS Explainer', 'Kling vs Veo', 'How to animate with AI']) assert.ok(skipReason(config, t), t);
  assert.equal(skipReason(config, 'Mateo & Pip'), null);
});

test('one maker, one video across platforms: names, handles and profile addresses are compared', () => {
  assert.deepEqual([...authorKeys('ARCANEWIZ | DANIEL ATZIL', 'https://vimeo.com/arcanewiz')].sort(), ['arcanewiz', 'danielatzil']);
  const items = [
    { id: 'x-a', designer: 'NOBUNAGA🇯🇵🏯', post: { handle: 'japan_nobunaga', author: 'NOBUNAGA🇯🇵🏯' } },
    { id: 'vimeo-1249430057', url: 'https://vimeo.com/1249430057', video: { platform: 'vimeo', id: '1249430057', channel: 'ARCANEWIZ | DANIEL ATZIL', channelUrl: 'https://vimeo.com/arcanewiz' } },
    { id: 'yt-b', video: { platform: 'youtube', id: 'bbbbbbbbbbb', channel: 'Zoe Teo', channelUrl: 'https://www.youtube.com/@thezoeteo' } },
  ];
  const makers = libraryMakers(items);
  assert.equal(makerInLibrary(makers, { channel: 'Nobunaga', channelUrl: 'https://vimeo.com/someone' }), 'x-a');
  assert.equal(makerInLibrary(makers, { channel: 'Studio', channelUrl: 'https://vimeo.com/japan_nobunaga' }), 'x-a');
  assert.equal(makerInLibrary(makers, { channel: 'Daniel Atzil', channelUrl: null }), 'vimeo-1249430057');
  assert.equal(makerInLibrary(makers, { channel: 'Zoe Teo', channelUrl: 'https://vimeo.com/zoeteo' }), 'yt-b');
  assert.equal(makerInLibrary(makers, { channel: 'Someone New', channelUrl: 'https://vimeo.com/new' }), null);
  assert.equal(knownVideo(items, [], '1249430057'), 'vimeo-1249430057');
  assert.equal(knownVideo([], [{ id: '2126', text: 'watch it here https://vimeo.com/channels/x/1111111111' }], '1111111111'), '2126');
  assert.equal(knownVideo(items, [], '1111111111'), null);
});

test('discovery adds only new, short, AI-declared films by new makers, and counts why the rest were passed over', async () => {
  const feeds = {
    'https://vimeo.com/channels/staffpicks/videos/rss': feed([
      item('1000000001'), item('1000000002', { title: 'Official Trailer' }), item('1000000003', { seconds: 4000 }),
      item('1000000004', { date: 'Mon, 01 Sep 2025 10:00:00 -0400' }), item('1000000005'), item('1000000006'), item('1249430057'), item('1000000008'),
    ]),
    'https://vimeo.com/channels/aivideo/videos/rss': feed([item('1000000009'), item('1000000010')]),
  };
  const metas = { '1000000005': meta('1000000005', { description: 'A hand-made stop-motion short.' }), '1000000006': { status: 404 }, '1000000008': meta('1000000008', { author_name: 'Taken Maker', author_url: 'https://vimeo.com/takenmaker' }), '1000000010': meta('1000000010', { author_name: 'Maker 1000000001', author_url: 'https://vimeo.com/maker1000000001' }) };
  const io = { feed: async url => { if (!feeds[url]) throw new Error('404'); return feeds[url]; }, oembed: async id => metas[id] ?? meta(id) };
  const inbox = { candidates: [{ id: '1000000000', status: 'rejected' }] };
  const items = [{ id: 'vimeo-1249430057', url: 'https://vimeo.com/1249430057', video: { platform: 'vimeo', id: '1249430057', channel: 'A', channelUrl: null } }, { id: 'x-t', designer: 'Taken Maker' }];
  const { added, skipped, errors } = await discover({ config, inbox, items, now, io, feeds: ['staffpicks', 'aivideo', 'shortfilms'] });
  assert.deepEqual(added.map(c => c.id), ['1000000001', '1000000009']);
  const c = added[0];
  assert.deepEqual([c.url, c.channel, c.channelUrl, c.seconds, c.feed, c.status, c.poster.width, c.aiEvidence], ['https://vimeo.com/1000000001', 'Maker 1000000001', 'https://vimeo.com/maker1000000001', 120, 'staffpicks', 'pending', 640, 'AI animated']);
  assert.deepEqual(skipped['no AI evidence in the title or description'], ['staffpicks:1000000005']);
  assert.ok(skipped['a trailer is not a finished short (completeness; the Douyin batch on 2026-11-30)']);
  assert.deepEqual(skipped['older than 30 days'], ['staffpicks:1000000004']);
  assert.ok(skipped['length outside 20–900 s']); assert.ok(skipped['Vimeo does not serve it for embedding (oEmbed HTTP 404)']);
  assert.deepEqual(skipped['the same film is already collected or in another inbox'], ['staffpicks:1249430057']);
  assert.deepEqual(skipped['maker already in the library'], ['staffpicks:1000000008']);
  assert.deepEqual(skipped['maker already waiting in the inbox'], ['aivideo:1000000010']);
  assert.deepEqual(errors, ['shortfilms: 404']);
  assert.match(report({ added, skipped, errors }), /^Vimeo discovery: 2 new candidates, \d+ passed over, 1 feed or oEmbed error\./);
});

test('a run writes the inbox only when something is new, and carried rejections round-trip', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'vd-test-'));
  const files = { config: paths.config, inbox: path.join(dir, 'inbox.json'), data: path.join(dir, 'data.ts'), others: [path.join(dir, 'missing.json')] };
  await fs.writeFile(files.data, 'export const inspirationItems = [\n];\n');
  const io = { feed: async url => url.includes('staffpicks') ? feed([item('1000000001')]) : feed([]), oembed: async id => meta(id) };
  await run({ files, io, now, dryRun: true });
  await assert.rejects(fs.access(files.inbox));
  const first = await run({ files, io, now });
  assert.equal(first.added.length, 1);
  const written = await fs.readFile(files.inbox, 'utf8');
  assert.equal((await run({ files, io, now: new Date('2026-12-02T00:00:00Z') })).added.length, 0);
  assert.equal(await fs.readFile(files.inbox, 'utf8'), written);
  const inbox = JSON.parse(written); inbox.candidates[0].status = 'rejected'; await fs.writeFile(files.inbox, JSON.stringify(inbox));
  const carry = path.join(dir, 'carry', 'vimeo.json');
  assert.equal(await saveCarried(carry, files.inbox), 1);
  await fs.writeFile(files.inbox, JSON.stringify({ candidates: [] }));
  assert.equal(await loadCarried(carry, files.inbox), 1); assert.equal(await loadCarried(carry, files.inbox), 0);
  assert.equal(JSON.parse(await fs.readFile(files.inbox, 'utf8')).candidates[0].status, 'rejected');
});

test('the daily job leaves Vimeo off unless --vimeo or VIMEO_DISCOVERY=1 turns it on (owner, 2026-12-11)', async () => {
  const lines = (await fs.readFile(new URL('./run-x-weekly.sh', import.meta.url), 'utf8')).split('\n');
  assert.ok(lines.some(l => l.includes('VIMEO="${VIMEO_DISCOVERY:-0}"')), 'Vimeo defaults to off');
  assert.ok(lines.some(l => /--vimeo\) VIMEO=1/.test(l)), '--vimeo turns it on');
  let gated = false;
  for (const l of lines) {
    if (/^if \(\( VIMEO \)\); then/.test(l)) gated = true;
    else if (gated && /^fi\b/.test(l)) gated = false;
    else if (/node website\/scripts\/vimeo-|rm -f "\$VCARRY"/.test(l)) assert.ok(gated || l.includes('(( VIMEO ))'), `ungated Vimeo step: ${l}`);
  }
});
