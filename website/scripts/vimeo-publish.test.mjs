import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { readItems } from './x-publish.mjs';
import { importTs } from './ts-module.mjs';
import { buildPrompt, entryFor, run, report, NO_TEXT_EVIDENCE } from './vimeo-publish.mjs';
import { paths } from './vimeo-discovery.mjs';
const { PLATFORMS, isPlatformVideo, platformEmbed } = await importTs(new URL('../src/platform-video.ts', import.meta.url).pathname);

const good = { name: 'Paper city', tag: 'Animation', focus: { zh: '纸折质感的城市一格一格立起来，再被一阵风吹平', en: 'A paper-look city rises shot by shot, then a gust flattens it' }, application: { zh: '一个画面里的起落节奏', en: 'Rise and fall in one scene' } };
const scored = (scores, extra = {}) => JSON.stringify({ vetoes: [], scores: Object.fromEntries(Object.entries(scores).map(([k, n]) => [k, { score: n, reason: `${k} line` }])), ai: true, humanChoices: true, ...good, ...extra });
const HIGH = { idea: 5, completeness: 4, craft: 4, originality: 4, shareability: 4 }, MID = { idea: 3, completeness: 3, craft: 4, originality: 3, shareability: 3 };
const id = n => String(1000000000 + n);
const cand = (n, extra = {}) => ({ id: id(n), url: `https://vimeo.com/${id(n)}`, title: `T${n}`, channel: `Maker${n}`, channelUrl: `https://vimeo.com/maker${n}`, text: 'An AI animated short film.', seconds: 90, publishedAt: '2026-11-30T10:00:00.000Z', poster: { url: `https://i.vimeocdn.com/video/${n}-d_640?region=us`, width: 640, height: 360 }, capturedAt: '2026-12-01T00:00:00.000Z', feed: 'aivideo', status: 'pending', aiEvidence: 'AI animated short film', ...extra });

test('the prompt is the Videos rules over one Vimeo poster and the author text', () => {
  const p = buildPrompt(cand(1), '/p.jpg');
  assert.match(p, /one still[\s\S]*cannot play the video/); assert.match(p, /Description by the author: "An AI animated short film\."/);
  assert.match(p, /Reject fan work[\s\S]*"ai": true when[\s\S]*First check the vetoes[\s\S]*studio or agency reel[\s\S]*Calibration[\s\S]*1\. Music video/);
  assert.match(buildPrompt(cand(1, { text: '' }), '/p.jpg'), /wrote no description/);
});

test('an entry is a platform-video the site can play, with the oEmbed poster', () => {
  const e = entryFor(cand(1), good, '2026-12-01T01:02:03.000Z');
  assert.deepEqual([e.id, e.kind, e.url, e.ai, e.category, e.designer], [`vimeo-${id(1)}`, 'platform-video', `https://vimeo.com/${id(1)}`, true, 'practice', 'Maker1']);
  assert.ok(isPlatformVideo(e.video)); assert.equal(PLATFORMS.vimeo.page.exec(e.url)?.[1], e.video.id);
  assert.equal(platformEmbed(e.video, e.url), `https://player.vimeo.com/video/${id(1)}?dnt=1&autoplay=1`);
  assert.deepEqual(e.video, { platform: 'vimeo', id: id(1), channel: 'Maker1', channelUrl: 'https://vimeo.com/maker1', date: '2026-11-30', seconds: 90, poster: cand(1).poster });
});

test('a run publishes accepts with AI text, holds the rest for review, and applies one-per-maker and vetoes', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'vp-test-'));
  const files = { config: paths.config, inbox: path.join(dir, 'inbox.json'), data: path.join(dir, 'data.ts'), others: [path.join(dir, 'x.json')] };
  const existing = { id: 'x-old', designer: 'Taken', post: { handle: 'taken' } };
  const source = `export const inspirationItems = [\n  ${JSON.stringify(existing)}\n];\n`;
  await fs.writeFile(files.data, source);
  await fs.writeFile(files.others[0], JSON.stringify({ candidates: [{ id: '1', text: `see https://vimeo.com/${id(7)}` }] }));
  const candidates = [cand(1), cand(2, { text: 'A quiet film about a lighthouse.', title: 'Lighthouse', aiEvidence: undefined }), cand(3, { channel: 'Taken', channelUrl: 'https://vimeo.com/taken' }), cand(4), cand(5), cand(6), cand(7), cand(8, { status: 'rejected', reason: 'earlier' }), cand(9, { channel: 'Maker1', channelUrl: 'https://vimeo.com/maker1' })];
  await fs.writeFile(files.inbox, JSON.stringify({ candidates }));
  const io = {
    oembed: async v => v === id(4) ? { status: 403 } : { title: 'x' },
    poster: async c => { if (c.id === id(5)) throw new Error('poster: 500'); return '/p.jpg'; },
    ask: async prompt => prompt.includes('T6') ? JSON.stringify({ vetoes: ['promo'], reason: 'A studio service reel' }) : scored(HIGH),
  };
  const dry = await run({ files, io, dryRun: true, now: new Date('2026-12-01T00:00:00Z') });
  assert.equal(await fs.readFile(files.data, 'utf8'), source); assert.equal(dry.accepted.length, 1);
  const s = await run({ files, io, now: new Date('2026-12-01T00:00:00Z') });
  assert.deepEqual(s.accepted.map(a => a[1]), [`vimeo-${id(1)}`]);
  assert.deepEqual(s.review.map(r => r[1]), [id(2)]); assert.match(s.review[0][2].reason, new RegExp(`→ review.*${NO_TEXT_EVIDENCE}`));
  assert.deepEqual(s.rejected.map(r => r[1]).sort(), [`The library already has a video by this maker (vimeo-${id(1)})`, `The same film is already collected (1)`, 'The library already has a video by this maker (x-old)', 'Veto promo: A studio service reel', 'Vimeo does not serve this video for embedding (oEmbed HTTP 403)'].sort());
  assert.deepEqual(s.kept.map(k => k[1]), ['poster: 500']);
  const stored = JSON.parse(await fs.readFile(files.inbox, 'utf8')).candidates, by = n => stored.find(c => c.id === id(n));
  assert.deepEqual([by(1).status, by(1).entry, by(2).status, by(2).draft.id, by(5).status, by(8).reason], ['published', `vimeo-${id(1)}`, 'review', `vimeo-${id(2)}`, 'pending', 'earlier']);
  assert.equal(readItems(await fs.readFile(files.data, 'utf8')).at(-1).id, `vimeo-${id(1)}`);
  const text = report(s);
  assert.match(text, /^Vimeo: accepted 1, rejected 5, left pending 1, held for review 1\./); assert.match(text, /\n~ 1000000002 /);
});

test('a middling score stays in review even with AI text', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'vp-mid-'));
  const files = { config: paths.config, inbox: path.join(dir, 'inbox.json'), data: path.join(dir, 'data.ts'), others: [] };
  await fs.writeFile(files.data, 'export const inspirationItems = [\n];\n'); await fs.writeFile(files.inbox, JSON.stringify({ candidates: [cand(1)] }));
  const s = await run({ files, io: { oembed: async () => ({ title: 'x' }), poster: async () => '/p.jpg', ask: async () => scored(MID) } });
  assert.equal(s.review.length, 1); assert.equal(s.accepted.length, 0);
});

test('a poster that does not look AI-made is not out of scope when the author text says AI made it', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'vp-ev-'));
  const files = { config: paths.config, inbox: path.join(dir, 'inbox.json'), data: path.join(dir, 'data.ts'), others: [] };
  await fs.writeFile(files.data, 'export const inspirationItems = [\n];\n');
  // The poster of a photoreal AI film looks filmed; the author's description is what says AI made it.
  await fs.writeFile(files.inbox, JSON.stringify({ candidates: [cand(1, { text: 'A short film made entirely with AI.' }), cand(2, { text: 'A quiet film about a lighthouse.' })] }));
  const prompts = [];
  const ask = async p => { prompts.push(p); return scored(HIGH, { ai: false }); };
  const s = await run({ files, io: { oembed: async () => ({ title: 'x' }), poster: async () => '/p.jpg', ask } });
  assert.deepEqual(s.accepted.map(a => a[1]), [`vimeo-${id(1)}`]);
  assert.match(prompts.find(p => p.includes('lighthouse') === false), /AI evidence recorded for this video: the author's description says "made entirely with AI"/);
  assert.doesNotMatch(prompts.find(p => p.includes('lighthouse')), /AI evidence recorded/);
  assert.deepEqual(s.rejected.map(r => r[1]), [`Veto out-of-scope: ${(await import('./screening-rubric.mjs')).NOT_AI}`]);
});

const PROMPTS = () => [buildPrompt(cand(1), '/p.jpg')];
test('the prompt asks for the three-part note (idea, elements, technique)', () => {
  for (const p of PROMPTS()) { assert.match(p, /想法：<[\s\S]*素材：<[\s\S]*手法：</); assert.match(p, /Idea: … Elements: … Technique: …/); assert.match(p, /short line per frame or screen/); assert.match(p, /"application" is "<where it fits>/); assert.doesNotMatch(p, /"focus": \{"zh": "<what/); }
  assert.match(PROMPTS()[0], /素材：<the characters, setting/);
});
