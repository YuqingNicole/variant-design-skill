import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { readItems } from './x-publish.mjs';
import { entryFor, portfolioEntryFor, parseVerdict, buildPrompt, idFor, siteInLibrary, run, report, BLANK_SCREEN, SITE_TAGS, portfolioLink, buildPortfolioPrompt, parsePortfolioVerdict, PORTFOLIO_TAGS } from './threads-publish.mjs';
import { screen } from './screening-rubric.mjs';

const good = { accept: true, name: 'Acme', tag: 'SaaS', official: false, focus: { zh: '主张 → 产品界面 → 定价', en: 'Proposition → interface → pricing' }, application: { zh: '软件产品首页', en: 'Software product homepages' } };
// Scored answers in the material-benchmark shape (screening-rubric.mjs): 36/45 collects, 32/45 is held for review.
const HIGH = { concept: 4, craft: 5, originality: 5, hierarchy: 3, consistency: 3, learnability: 2 }, MID = { concept: 3, craft: 4, originality: 3, hierarchy: 4, consistency: 4, learnability: 4 };
const scored = (scores, card = good) => JSON.stringify({ vetoes: [], scores: Object.fromEntries(Object.entries(scores).map(([k, n]) => [k, { score: n, reason: `${k} line` }])), ...card });
const site = (id, url) => ({ id, name: id, category: 'landing', url, kind: 'official-site' });
const source = `export const inspirationItems = [\n  ${JSON.stringify(site('old', 'https://www.old.example/'), null, 2).replace(/\n/g, '\n  ')}\n];\n\nexport const inspirationTopics = [];\n`;
const cand = (id, link, extra = {}) => ({ id, url: `https://www.threads.com/@u/post/${id}`, username: 'u', text: 'launch', link, capturedAt: '2026-11-17T00:00:00Z', status: 'pending', ...extra });
const html = '<html lang="en"><head><meta property="og:image" content="https://cdn.acme.example/og.png"><meta property="og:title" content="Acme"></head></html>';

test('a site is the same site with or without www, and ids never repeat', () => {
  assert.equal(siteInLibrary([site('old', 'https://www.old.example/')], 'https://old.example/pricing').id, 'old');
  assert.equal(siteInLibrary([{ id: 'p', url: 'https://x.com/old.example/status/1', post: { id: '1' } }], 'https://old.example/'), null);
  // A YouTube video is not the site youtube.com: a post linking to it must not be rejected as a site the library already has.
  assert.equal(siteInLibrary([{ id: 'yt-a', url: 'https://www.youtube.com/watch?v=aaaaaaaaaaa', kind: 'youtube-video', video: { platform: 'youtube' } }], 'https://youtube.com/'), null);
  assert.equal(idFor('https://www.drinkpoppi.com/', new Set()), 'drinkpoppi');
  assert.equal(idFor('https://acme.co.uk/', new Set(['acme-co', 'acme-co-2'])), 'acme-co-3');
});

test('parseVerdict takes site tags only and needs both languages', () => {
  assert.equal(parseVerdict(JSON.stringify(good)).tag, 'SaaS');
  for (const b of [{ ...good, tag: 'Interaction' }, { ...good, focus: { zh: 'English', en: 'English' } }, { ...good, name: '' }, { accept: false }])
    assert.throws(() => parseVerdict(JSON.stringify(b)), undefined, JSON.stringify(b));
  const p = buildPrompt(cand('1', 'https://a.example/'), { title: 'A' }, '/s.png');
  assert.match(p, /broken: the page itself fails: a block page[\s\S]*SaaS/);
  // The material benchmark (owner, 2026-11-28): design dimensions, bands and calibration items.
  assert.match(p, /concept \(concept and memorability, weight ×2\)/); assert.match(p, /extensibility/); assert.match(p, /34 or more is collected, 32–33 goes to a person for review/);
  assert.match(p, /Gleb Kuznetsov's personal site: veto profile → reject/); assert.match(p, /Snapa[^\n]*veto template/);
});

test('an accepted site answers whether it shows an official product, and the answer picks its tab', async () => {
  const { importTs } = await import('./ts-module.mjs'), { sectionOf } = await importTs(new URL('../src/inspiration-sections.ts', import.meta.url).pathname);
  const lead = cand('1', 'https://acme.example/features'), at = '2026-12-30T00:00:00.000Z', file = v => entryFor(lead, parseVerdict(JSON.stringify(v)), 'acme', at);
  const landing = file(good), product = file({ ...good, official: true });
  assert.deepEqual([landing.category, 'official' in landing, sectionOf(landing)], ['landing', false, 'web']);
  assert.deepEqual([product.category, product.official, sectionOf(product)], ['product', true, 'interface']);
  for (const official of [undefined, 'yes']) assert.throws(() => parseVerdict(JSON.stringify({ ...good, official })), /"official" must be true or false/);
  const p = buildPrompt(lead, { title: 'A' }, '/s.png');
  assert.match(p, /"official": <true or false>/); assert.match(p, /profile: the main subject of the page or post is one individual introducing themselves/);
  assert.match(p, /not a website for a real product, brand, studio or project/);
});

test('the prompt says when the capture checked that the page did not move, and stays silent otherwise', () => {
  const stuck = buildPrompt(cand('1', 'https://a.example/'), { title: 'A' }, { file: '/s.png', moved: [null, false, false] });
  assert.match(stuck, /Read the image at \/s\.png/);
  assert.match(stuck, /did not move to reach screen 2 or 3, even after a second wheel pass and the Page Down key/);
  assert.match(stuck, /shows only one screen of content, scores low/, 'the rule that scores it down is unchanged');
  assert.doesNotMatch(buildPrompt(cand('1', 'https://a.example/'), { title: 'A' }, { file: '/s.png', moved: [null, true, true] }), /did not move/);
  assert.match(buildPrompt(cand('1', 'https://a.example/'), { title: 'A' }, { file: '/s.png', moved: [null, true, true], gate: 'Without' }), /clicked the page's full-screen entry button "Without" once/);
  assert.doesNotMatch(buildPrompt(cand('1', 'https://a.example/'), { title: 'A' }, { file: '/s.png', moved: [null, true, true], gate: null }), /entry button/);
});

test('a run records every decision, adds the preview or the measured colours, and keeps unreadable sites pending', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'tp-test-'));
  const inbox = path.join(dir, 'inbox.json'), data = path.join(dir, 'data.ts'), previews = path.join(dir, 'previews.json');
  const candidates = [
    cand('1', 'https://acme.example/'), cand('2', null), cand('3', 'https://www.old.example/about'), cand('4', 'https://gone.example/'),
    cand('5', 'https://bare.example/'), cand('6', 'https://flaky.example/'), cand('7', 'https://gate.example/'), cand('8', 'https://x.example/', { status: 'rejected', reason: 'earlier' }),
    cand('9', 'https://snapa.sites.uprock.pro/'), cand('10', 'https://maybe.example/'),
  ];
  await fs.writeFile(inbox, JSON.stringify({ candidates })); await fs.writeFile(data, source); await fs.writeFile(previews, '{"old":{"image":"https://o/x.png"}}');
  const asked = [], palettes = [];
  const io = {
    page: async url => url.includes('gone') ? { status: 404, url, html: '' } : url.includes('flaky') ? Promise.reject(new Error('timeout')) : { status: 200, url, html: url.includes('bare') ? '<html></html>' : html },
    screenshot: () => '/s.png', fault: async () => null, size: async () => ({ width: 1200, height: 630 }), palette: async shot => { palettes.push(shot); return ['#f4f1ea', '#111111', '#c8452d']; },
    ask: prompt => { asked.push(prompt); return prompt.includes('gate.example') ? '{"vetoes": ["broken"], "reason": "A verification gate covers the page."}' : prompt.includes('maybe.example') ? scored(MID, { ...good, name: 'Maybe' }) : scored(HIGH); },
  };
  const result = await run({ inbox, data, previews, io, now: new Date('2026-11-17T01:00:00Z') });
  assert.equal(asked.length, 4, 'only the readable sites reach the model; a site-builder subdomain never does');
  const stored = JSON.parse(await fs.readFile(inbox, 'utf8')), by = id => stored.candidates.find(c => c.id === id);
  assert.deepEqual([by('1').status, by('1').entry, by('1').reviewedAt], ['published', 'acme', '2026-11-17']);
  assert.match(by('2').reason, /no website/); assert.match(by('3').reason, /already has this site \(old\)/);
  assert.match(by('4').reason, /HTTP 404/); assert.deepEqual([by('5').status, by('5').entry], ['published', 'bare'], 'a site with no share image is screened, not rejected for it');
  assert.equal(by('6').status, 'pending'); assert.equal(by('7').reason, 'Veto broken: A verification gate covers the page.'); assert.equal(by('8').reason, 'earlier');
  assert.match(by('9').reason, /^Veto template: snapa\.sites\.uprock\.pro is a site-builder subdomain/);
  assert.deepEqual([by('10').status, by('10').draft.id, by('10').draftPreview.image, by('10').screening.total], ['review', 'maybe', 'https://cdn.acme.example/og.png', 32]);
  assert.equal(by('1').screening.total, 36);
  const entry = readItems(await fs.readFile(data, 'utf8')).find(i => i.id === 'acme');
  assert.deepEqual([entry.id, entry.url, entry.kind, entry.designer, entry.via, entry.source], ['acme', 'https://acme.example/', 'official-site', null, 'https://www.threads.com/@u/post/1', 'link-only']);
  const p = JSON.parse(await fs.readFile(previews, 'utf8'));
  assert.equal(p.acme.image, 'https://cdn.acme.example/og.png'); assert.equal(p.acme.fetchedAt, '2026-11-17'); assert.ok(p.old);
  assert.deepEqual([p.acme.width, p.acme.height], [1200, 630], 'the preview keeps its image size for the feed');
  assert.match(report(result), /Accepted 2, rejected 5, left pending 1, held for review 1\./);
  // The text card's colours come from our own capture; nothing of it is stored but the hex values, and no preview is made up.
  const bare = readItems(await fs.readFile(data, 'utf8')).find(i => i.id === 'bare');
  assert.deepEqual(bare.palette, ['#f4f1ea', '#111111', '#c8452d']); assert.deepEqual(palettes, ['/s.png'], 'only the site without a share image is measured');
  assert.equal(entry.palette, undefined, 'a site with a share image keeps its preview and gets no palette');
  assert.equal(p.bare, undefined);
  assert.equal(JSON.parse(await fs.readFile(previews, 'utf8')).maybe, undefined, 'a held site adds no preview yet');
});

test('a dry run, and two posts for one site, publish once and write nothing', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'tp-test-'));
  const inbox = path.join(dir, 'inbox.json'), data = path.join(dir, 'data.ts'), previews = path.join(dir, 'previews.json');
  const body = JSON.stringify({ candidates: [cand('1', 'https://acme.example/'), cand('2', 'https://www.acme.example/pricing')] });
  await fs.writeFile(inbox, body); await fs.writeFile(data, source); await fs.writeFile(previews, '{}');
  const io = { page: async url => ({ status: 200, url, html }), screenshot: () => '/s.png', ask: () => scored(HIGH), fault: async () => null, size: async () => null };
  const r = await run({ inbox, data, previews, io, dryRun: true });
  assert.equal(r.accepted.length, 1); assert.equal(r.rejected.length, 1);
  assert.equal(await fs.readFile(inbox, 'utf8'), body); assert.equal(await fs.readFile(data, 'utf8'), source); assert.equal(await fs.readFile(previews, 'utf8'), '{}');
  assert.ok(SITE_TAGS.includes('Fintech'));
});

test('an answer that fails validation is retried once with the reason, then the failure stands', async () => {
  const seen = [];
  const bad = scored(HIGH, { ...good, focus: { zh: '长'.repeat(800), en: 'long' } });
  assert.equal((await screen(p => { seen.push(p); return seen.length === 1 ? bad : scored(HIGH); }, 'P', '/d', 'design', parseVerdict)).notes.name, 'Acme');
  assert.match(seen[1], /previous answer was rejected: "focus" zh is 800 characters; shorten it to under 700 characters/i);
  await assert.rejects(screen(() => bad, 'P', '/d', 'design', parseVerdict), /"focus" zh is 800 characters/);
  // English over the limit names its own length; an empty note keeps the plain message.
  assert.throws(() => parseVerdict(JSON.stringify({ ...good, accept: true, focus: { zh: good.focus.zh, en: 'x'.repeat(701) } })), /"focus" en is 701 characters; shorten it to under 700/);
  assert.throws(() => parseVerdict(JSON.stringify({ ...good, accept: true, application: { zh: '', en: 'Use it' } })), /"application" needs zh and en text of at most 240/);
});

// A lead that points to a Dribbble, Behance or Figma Community post (owner 2026-12-04) is screened as an image on its recorded cover; the
// post page is never loaded (the platforms refuse scripted loads and their terms forbid scraping).
const post = (id, extra = {}) => ({ platform: 'behance', id, maker: 'Ana', makerUrl: 'https://www.behance.net/ana', date: '2026-08-02', cover: { url: `https://mir-s3-cdn-cf.behance.net/project_modules/1400/${id}.png`, width: 1400, height: 788 }, ...extra });
const work = { ...good, name: 'Bizarre', tag: 'Branding', ai: true };

test('portfolio links are recognised per platform, and the verdict takes design tags and the AI flag', async () => {
  assert.deepEqual(await portfolioLink('https://www.behance.net/gallery/245685841/Bizarre-Art-Wooden-Toys-Brand-Identity-%28AI%29'), { platform: 'behance', id: '245685841' });
  assert.deepEqual(await portfolioLink('https://dribbble.com/shots/27695917-Auren'), { platform: 'dribbble', id: '27695917' });
  assert.deepEqual(await portfolioLink('https://www.figma.com/community/file/1529932739396860076/fortune-cookie'), { platform: 'figma-community', id: '1529932739396860076' });
  for (const url of ['https://dribbble.com/ana', 'https://www.behance.net/ana', 'https://acme.example/', null]) assert.equal(await portfolioLink(url), null, url);
  assert.equal(parsePortfolioVerdict(JSON.stringify(work)).ai, true);
  // A company's own portfolio post lands in Official products; a designer's stays design work and carries no field.
  const draft = v => portfolioEntryFor({ link: 'https://dribbble.com/shots/1' }, { platform: 'dribbble', id: '1', maker: 'Acme' }, parsePortfolioVerdict(JSON.stringify(v)), '2026-12-30T00:00:00.000Z');
  assert.equal(draft({ ...work, official: true }).official, true); assert.ok(!('official' in draft(work)));
  assert.throws(() => parsePortfolioVerdict(JSON.stringify({ ...work, ai: 'yes' })), /"ai" must be true or false/);
  assert.throws(() => parsePortfolioVerdict(JSON.stringify({ ...work, tag: 'SaaS' })), /"tag" must be one of Branding/);
  assert.ok(PORTFOLIO_TAGS.includes('Poster'));
  const p = buildPortfolioPrompt({ link: 'https://www.behance.net/gallery/1234567/x', title: 'Bizarre', description: 'Made with Midjourney.' }, post('1234567'), '/c.png');
  assert.match(p, /Read the image at \/c\.png: the cover Behance publishes/); assert.match(p, /posted by Ana \(https:\/\/www\.behance\.net\/ana\) on 2026-08-02/);
  assert.match(p, /Made with Midjourney/); assert.match(p, /not a website: read "page" in the dimensions as "the work"/); assert.match(p, /34 or more is collected, 30–33 goes/); assert.match(p, /total is below 30/); assert.doesNotMatch(p, /1280×800/);
});

test('a portfolio lead is screened on its cover, publishes a portfolio-post entry, and never loads the post page', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'tp-test-'));
  const inbox = path.join(dir, 'inbox.json'), data = path.join(dir, 'data.ts'), previews = path.join(dir, 'previews.json');
  const link = id => `https://www.behance.net/gallery/${id}/Work`;
  const candidates = [
    { id: 'a', link: link('1111111'), title: 'Bizarre', description: 'Midjourney art direction', portfolio: post('1111111'), status: 'pending' },
    { id: 'b', link: link('2222222'), title: 'Bare', status: 'pending' },
    { id: 'c', link: link('3333333'), title: 'Wrong', portfolio: post('4444444'), status: 'pending' },
    // 30/45: under the review line for a site, held for a person as a still cover.
    { id: 'd', link: link('5555555'), title: 'Maybe', portfolio: post('5555555'), status: 'pending' },
  ];
  await fs.writeFile(inbox, JSON.stringify({ candidates })); await fs.writeFile(data, source); await fs.writeFile(previews, '{}');
  const covers = [];
  const io = { page: () => { throw new Error('the post page must not be loaded'); }, screenshot: () => { throw new Error('no capture'); }, fault: async () => null, size: async () => null,
    cover: async (url, file) => { covers.push(url); return `${file}.png`; },
    ask: prompt => prompt.includes('Maybe') ? scored({ ...MID, learnability: 3, hierarchy: 3 }, { ...work, name: 'Maybe', ai: false }) : scored(HIGH, work) };
  const result = await run({ inbox, data, previews, io, now: new Date('2026-12-04T01:00:00Z') });
  assert.deepEqual(covers, ['https://mir-s3-cdn-cf.behance.net/project_modules/1400/1111111.png', 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/5555555.png']);
  const stored = JSON.parse(await fs.readFile(inbox, 'utf8')), by = id => stored.candidates.find(c => c.id === id);
  assert.deepEqual([by('a').status, by('a').entry, by('a').screening.total], ['published', 'behance-1111111', 36]);
  assert.equal(by('b').status, 'pending'); assert.equal(by('c').status, 'pending', 'a recorded post that does not match its link is not screened');
  assert.deepEqual([by('d').status, by('d').draft.kind, by('d').draft.ai, by('d').draftPreview], ['review', 'portfolio-post', undefined, undefined]);
  const entry = readItems(await fs.readFile(data, 'utf8')).at(-1);
  assert.deepEqual([entry.id, entry.kind, entry.category, entry.tag, entry.ai, entry.designer, entry.url, entry.portfolio.maker], ['behance-1111111', 'portfolio-post', 'practice', 'Branding', true, 'Ana', link('1111111'), 'Ana']);
  assert.deepEqual(JSON.parse(await fs.readFile(previews, 'utf8')), {}, 'a portfolio post adds no link preview');
  assert.match(report(result), /Accepted 1, rejected 0, left pending 2, held for review 1\./);
  // A second run does not screen the same post again.
  const again = JSON.parse(await fs.readFile(inbox, 'utf8')); again.candidates.push({ id: 'e', link: link('1111111'), portfolio: post('1111111'), status: 'pending' }); await fs.writeFile(inbox, JSON.stringify(again));
  await run({ inbox, data, previews, io, now: new Date('2026-12-04T02:00:00Z') });
  assert.match(JSON.parse(await fs.readFile(inbox, 'utf8')).candidates.find(c => c.id === 'e').reason, /already has this post \(behance-1111111\)/);
});

test('a held site with no share image keeps its colours in the draft and has no draft preview', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'tp-test-'));
  const inbox = path.join(dir, 'inbox.json'), data = path.join(dir, 'data.ts'), previews = path.join(dir, 'previews.json');
  await fs.writeFile(inbox, JSON.stringify({ candidates: [cand('1', 'https://plain.example/')] })); await fs.writeFile(data, source); await fs.writeFile(previews, '{}');
  const io = { page: async url => ({ status: 200, url, html: '<title>Plain</title>' }), screenshot: () => ({ file: '/s.png', moved: [null, true, true] }), ask: () => scored(MID, { ...good, name: 'Plain' }), palette: async () => ['#ffffff', '#000000', '#3355ff'], fault: async () => null, size: async () => { throw new Error('no image to size'); } };
  await run({ inbox, data, previews, io, now: new Date('2026-12-04T01:00:00Z') });
  const row = JSON.parse(await fs.readFile(inbox, 'utf8')).candidates[0];
  assert.deepEqual([row.status, row.draft.palette, row.draftPreview], ['review', ['#ffffff', '#000000', '#3355ff'], undefined]);
});

const PROMPTS = () => [buildPrompt(cand('1', 'https://a.example/'), { title: 'A' }, '/s.png'), buildPortfolioPrompt({ link: 'https://www.behance.net/gallery/1234567/x', title: 'B', description: 'd' }, post('1234567'), '/c.png')];
test('the prompt asks for the three-part note (idea, elements, technique)', () => {
  for (const p of PROMPTS()) { assert.match(p, /想法：<[\s\S]*素材：<[\s\S]*手法：</); assert.match(p, /Idea: … Elements: … Technique: …/); assert.match(p, /short line per frame or screen/); assert.match(p, /"application" is "<where it fits>/); assert.doesNotMatch(p, /"focus": \{"zh": "<what/); }
  assert.match(PROMPTS()[0], /素材：<the page top to bottom with an arrow/); assert.match(PROMPTS()[1], /素材：<what the cover shows/);
});

// Benoît Nihant (#467) was rejected at 9/45 on three screens of a loading ring. A capture still stuck on a loader is not scored:
// the row stays pending, marked needsCapture, and goes behind rows never tried; a later capture that clears is scored as usual.
test('a capture stuck on a loader is not scored and stays pending behind fresh rows', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'tp-test-'));
  const inbox = path.join(dir, 'inbox.json'), data = path.join(dir, 'data.ts'), previews = path.join(dir, 'previews.json');
  await fs.writeFile(inbox, JSON.stringify({ candidates: [cand('1', 'https://loader.example/'), cand('2', 'https://fresh.example/')] })); await fs.writeFile(data, source); await fs.writeFile(previews, '{}');
  const asked = [], order = [];
  const io = (loader) => ({ page: async url => ({ status: 200, url, html }), screenshot: url => { order.push(url); return { file: '/s.png', moved: [null, true, true], loader: url.includes('loader') ? loader : null }; }, ask: () => { asked.push(1); return scored(HIGH); }, fault: async () => null, size: async () => null });
  const first = await run({ inbox, data, previews, io: io('stuck'), limit: 1, now: new Date('2026-12-11T01:00:00Z') });
  assert.equal(asked.length, 0, 'the model is not asked');
  assert.match(first.recapture[0][1], /only a loader/);
  assert.match(report(first), /^Accepted 0, rejected 0, left pending 0, held for review 0, awaiting recapture 1\.\n↻ /);
  let rows = JSON.parse(await fs.readFile(inbox, 'utf8')).candidates;
  assert.deepEqual([rows[0].status, rows[0].needsCapture, rows[0].screening], ['pending', { at: '2026-12-11T01:00:00.000Z', attempts: 1 }, undefined]);
  order.length = 0;
  await run({ inbox, data, previews, io: io('cleared'), now: new Date('2026-12-18T01:00:00Z') });
  assert.deepEqual(order, ['https://fresh.example/', 'https://loader.example/'], 'the row never tried goes first');
  rows = JSON.parse(await fs.readFile(inbox, 'utf8')).candidates;
  assert.equal(rows[0].status, 'published');
  assert.equal(rows[0].needsCapture, undefined, 'a decision clears the mark');
});

// premotio (#487) was rejected 23/45 on two empty grey screens. A capture with a screen still blank after its retry
// (site-capture.mjs `blank`) is not scored either; one whose retry scrolled on to content is scored, and the prompt says why.
test('a capture with a blank screen is not scored, and a screen reached by scrolling on is explained', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'tp-test-'));
  const inbox = path.join(dir, 'inbox.json'), data = path.join(dir, 'data.ts'), previews = path.join(dir, 'previews.json');
  await fs.writeFile(inbox, JSON.stringify({ candidates: [cand('1', 'https://blank.example/')] })); await fs.writeFile(data, source); await fs.writeFile(previews, '{}');
  const asked = [], io = shot => ({ page: async url => ({ status: 200, url, html }), screenshot: () => ({ file: '/s.png', moved: [null, true, true], loader: null, ...shot }), ask: p => { asked.push(p); return scored(HIGH); }, fault: async () => null, size: async () => null });
  const first = await run({ inbox, data, previews, io: io({ offsets: [0, 4000, 4800], blank: [2, 3], further: [2] }), now: new Date('2026-12-14T01:00:00Z') });
  assert.equal(asked.length, 0, 'the model is not asked');
  assert.deepEqual(first.recapture.map(r => r[1]), [BLANK_SCREEN]);
  let [row] = JSON.parse(await fs.readFile(inbox, 'utf8')).candidates;
  assert.deepEqual([row.status, row.needsCapture, row.screening], ['pending', { at: '2026-12-14T01:00:00.000Z', attempts: 1 }, undefined]);
  await run({ inbox, data, previews, io: io({ offsets: [0, 3200, 4000], blank: [], further: [2] }), now: new Date('2026-12-15T01:00:00Z') });
  assert.equal(asked.length, 1);
  assert.match(asked[0], /scrolled on to the next content for screen 2 \(3200px from the top\)/);
  [row] = JSON.parse(await fs.readFile(inbox, 'utf8')).candidates;
  assert.equal(row.status, 'published');
  assert.doesNotMatch(buildPrompt(cand('1', 'https://a.example/'), { title: 'A' }, { file: '/s.png', moved: [null, true, true], offsets: [0, 800, 1600], further: [] }), /scrolled on/);
});

test('a capture that accepted a cookie banner says so in the prompt, and one that did not stays silent', () => {
  const shot = consent => ({ file: '/s.png', moved: [null, true, true], offsets: [0, 800, 1600], further: [], consent });
  assert.match(buildPrompt(cand('1', 'https://a.example/'), { title: 'A' }, shot(['Tillad alle'])), /accepted the page's cookie-consent banner \("Tillad alle"\)/);
  assert.doesNotMatch(buildPrompt(cand('1', 'https://a.example/'), { title: 'A' }, shot([])), /cookie-consent banner/);
  assert.match(buildPrompt(cand('1', 'https://a.example/'), { title: 'A' }, { ...shot([]), closed: ['Just look'] }), /closed what covered the page \("Just look"\)/);
  assert.doesNotMatch(buildPrompt(cand('1', 'https://a.example/'), { title: 'A' }, { ...shot([]), closed: [] }), /closed what covered/);
});

test('rows waiting for a recapture take turns, the longest-waiting first', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'tp-test-'));
  const inbox = path.join(dir, 'inbox.json'), data = path.join(dir, 'data.ts'), previews = path.join(dir, 'previews.json');
  await fs.writeFile(inbox, JSON.stringify({ candidates: [cand('a', 'https://a.example/', { needsCapture: { at: '2026-12-18T01:00:00.000Z', attempts: 2 } }), cand('b', 'https://b.example/', { needsCapture: { at: '2026-12-11T01:00:00.000Z', attempts: 1 } })] }));
  await fs.writeFile(data, source); await fs.writeFile(previews, '{}');
  const order = [], io = { page: async url => ({ status: 200, url, html }), screenshot: url => { order.push(url); return { file: '/s.png', loader: 'stuck' }; }, ask: () => scored(HIGH), fault: async () => null, size: async () => null };
  await run({ inbox, data, previews, io, limit: 1, now: new Date('2026-12-25T01:00:00Z') });
  await run({ inbox, data, previews, io, limit: 1, now: new Date('2027-01-01T01:00:00Z') });
  assert.deepEqual(order, ['https://b.example/', 'https://a.example/']);
});
