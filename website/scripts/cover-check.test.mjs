import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { coverFault, coverPrompt, firstScreen } from './cover-check.mjs';
import { filesOf } from './covers.mjs';
import { imageSize } from './image-size.mjs';
import { coverLines, run } from './threads-publish.mjs';
import { decide } from './review-queue.mjs';

const { default: sharp } = await import('sharp');
const picture = (width, height, background) => sharp({ create: { width, height, channels: 3, background } }).png().toBuffer();
const temporary = async fn => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cover-check-')); try { return await fn(dir); } finally { fs.rmSync(dir, { recursive: true, force: true }); } };
// A capture as site-capture.mjs makes it: three stacked screens, here a red first one over blue.
const sheet = async dir => { const file = path.join(dir, 'site.png'); await sharp({ create: { width: 1280, height: 2416, channels: 3, background: '#00f' } }).composite([{ input: await picture(1280, 800, '#f00'), left: 0, top: 0 }]).png().toFile(file); return { file, moved: [null, true, true] }; };

// Il Capo Production (#561): the declared share image answered 404. Sylvain Monchocé (#561): it was a portrait of the musician.
test('a share image that does not open, or that the model says shows nothing of the page, is a fault with its reason', async () => {
  await temporary(async dir => {
    const shot = await sheet(dir), asked = [], bytes = await picture(1200, 630, '#111'), get = async () => bytes;
    const ask = answer => (prompt, at) => { asked.push([prompt, at]); return answer; };
    const never = () => { throw new Error('the model must not be asked'); };
    assert.equal(await coverFault('https://a.example/og.png', shot, dir, never, { get: async () => { throw new Error('HTTP 404'); } }), 'does not open, HTTP 404');
    assert.match(await coverFault('https://a.example/og.svg', shot, dir, never, { get: async () => Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="500"/>') }), /^does not open, not a photograph format/);
    assert.equal(await coverFault('https://a.example/og.png', shot, dir, ask('{"fits": false, "shows": "a portrait of a musician"}'), { get }), 'shows nothing of the page, a portrait of a musician');
    assert.equal(asked[0][1], dir); assert.equal(asked[0][0], coverPrompt(path.join(dir, 'share.png'), shot.file)); assert.ok(fs.existsSync(path.join(dir, 'share.png')));
    assert.equal(await coverFault('https://a.example/og.png', shot, dir, ask('{"fits": true, "shows": "a screenshot"}'), { get }), null);
    // A check that fails is not a finding: the site's own image stays.
    assert.equal(await coverFault('https://a.example/og.png', shot, dir, ask('no idea'), { get }), null);
    assert.equal(await coverFault('https://a.example/og.png', shot, dir, () => { throw new Error('claude exited 1'); }, { get }), null);
  });
});

const html = '<html lang="en"><head><meta property="og:image" content="https://cdn.example/og.png"><meta property="og:title" content="Acme"></head></html>';
const notes = { name: 'Acme', tag: 'SaaS', official: false, focus: { zh: '主张 → 产品界面 → 定价', en: 'Proposition → interface → pricing' }, application: { zh: '软件产品首页', en: 'Software product homepages' } };
const answer = scores => JSON.stringify({ vetoes: [], scores: Object.fromEntries(Object.entries(scores).map(([k, score]) => [k, { score, reason: `${k} line` }])), ...notes });
const HIGH = { concept: 4, craft: 5, originality: 5, hierarchy: 3, consistency: 3, learnability: 2 }, MID = { concept: 3, craft: 4, originality: 3, hierarchy: 4, consistency: 4, learnability: 4 };

test('a published site with a faulty share image gets our first screen as its cover; a held one records the fault, and accepting it says so', async () => {
  await temporary(async dir => {
    const content = path.join(dir, 'content'), inbox = path.join(content, 'site-inbox.json'), data = path.join(dir, 'data.ts'), previews = path.join(dir, 'previews.json'), covers = path.join(dir, 'covers');
    fs.mkdirSync(content);
    const reset = () => {
      fs.writeFileSync(inbox, JSON.stringify({ candidates: ['dead', 'fine', 'held'].map(id => ({ id, source: 'g', sourceName: 'G', title: id, url: `https://g.example/${id}`, link: `https://${id}.example/`, status: 'pending' })) }));
      fs.writeFileSync(data, 'export const inspirationItems = [\n  {\n    "id": "old",\n    "url": "https://old.example/"\n  }\n];\n\nexport const inspirationTopics = [];\n'); fs.writeFileSync(previews, '{}');
    };
    const shot = await sheet(dir);
    let current;
    const io = { page: async url => { current = url; return { status: 200, url, html }; }, screenshot: async () => shot, size: async () => null, ask: () => answer(current.includes('held') ? MID : HIGH), fault: async () => (current.includes('fine') ? null : 'does not open, HTTP 404') };
    const options = { inbox, data, previews, covers, io, now: new Date('2026-12-29T07:00:00Z') };
    reset(); const dry = await run({ ...options, dryRun: true });
    assert.match(coverLines(dry.covers), /the cover of dead would be our capture/);
    // A capture that cannot be written leaves the row pending, and the report claims no cover.
    const broken = await run({ ...options, io: { ...io, first: async () => { throw new Error('unreadable capture'); } }, limit: 1, dryRun: false });
    assert.deepEqual([broken.covers, broken.kept.length], [[], 1]); assert.equal(JSON.parse(fs.readFileSync(inbox, 'utf8')).candidates[0].status, 'pending');
    assert.equal(fs.existsSync(covers), false, 'a dry run writes no picture');

    const result = await run(options), stored = JSON.parse(fs.readFileSync(previews, 'utf8'));
    assert.equal(stored.fine.image, 'https://cdn.example/og.png'); assert.equal(stored.fine.capture, undefined);
    assert.match(stored.dead.image, /^\/covers\/dead-[0-9a-f]{8}$/);
    assert.deepEqual([stored.dead.capture, stored.dead.source, stored.dead.width, stored.dead.height, stored.dead.title], ['2026-12-29', 'https://cdn.example/og.png', 1280, 800, 'Acme']);
    const file = path.join(covers, path.basename(filesOf(stored.dead.image).at(-1)));
    assert.deepEqual(imageSize(fs.readFileSync(file)), { width: 1280, height: 800 });
    const [r, , b] = (await sharp(file).stats()).channels.map(c => c.mean); assert.ok(r > 240 && b < 15, 'only the first screen');
    assert.match(coverLines(result.covers), /the cover of dead is our capture[^\n]*HTTP 404\)\n[^\n]*if accepted, its cover needs covers\.mjs --capture held/);

    const row = JSON.parse(fs.readFileSync(inbox, 'utf8')).candidates.find(c => c.id === 'held');
    assert.deepEqual([row.status, row.draftPreview.image, row.draftPreview.fault], ['review', 'https://cdn.example/og.png', 'does not open, HTTP 404']);
    const accepted = await decide({ id: 'held', action: 'accept', content, data, previews });
    assert.equal(accepted.coverFault, 'does not open, HTTP 404');
    assert.equal(JSON.parse(fs.readFileSync(previews, 'utf8')).held.fault, undefined);
    assert.equal(JSON.parse(fs.readFileSync(inbox, 'utf8')).candidates.find(c => c.id === 'held').coverFault, undefined, 'the row does not keep it');
  });
});

test('the first screen is the top of a stacked capture, whether given as a file or as the capture', async () => {
  await temporary(async dir => { const shot = await sheet(dir); for (const s of [shot, shot.file]) assert.deepEqual(imageSize(await firstScreen(s)), { width: 1280, height: 800 }); });
});
