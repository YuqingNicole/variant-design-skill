#!/usr/bin/env node
// Runs the screening over the benchmark set (website/content/benchmark.json) in dry run and compares the model with the labels:
// band agreement per rubric, veto agreement, how far totals land from the standard's calibration estimates, and per dimension
// how well the scores separate accepted items from rejected ones. Nothing is written to an inbox or the library.
// Each item goes through the same steps as a weekly run (screening-rubric.mjs and the source's own prompt), without the
// "already in the library" checks, since many labelled items are in the library. Costs one model call per item (two on a retry).
// Usage: node website/scripts/benchmark.mjs [--only id,id] [--rubric design|product|video] [--confirmed] [--jobs n] [--json file [--resume]]
//        node website/scripts/benchmark.mjs --rescore file [--confirmed]
// --confirmed skips items whose label is still a draft. --json is rewritten after every item; --resume keeps what it
// already holds and screens only the rest. --rescore reads such a file and applies
// today's thresholds and labels to its stored scores, with no model call: how a threshold change is measured.
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { RUBRICS, BANDS, STILL_INPUT, rubricBlock, answerBlock, screen, builderHost, bandFor } from './screening-rubric.mjs';
import * as xp from './x-publish.mjs';
import * as tp from './threads-publish.mjs';
import { parsePostUrl, fromOembed } from './x-post.mjs';
import { pickMedia, pickPhoto, syndicationToken } from './x-media.mjs';
import { parsePreview } from './link-preview.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const setPath = path.resolve(here, '../content/benchmark.json');

// X posts the owner added as design references (the Videos prompt would turn them away as design work): six frames, the design rubric,
// or the product rubric for a UI detail (item.rubric 'product', screening-rubric.mjs rubricFor).
export function designPostPrompt(candidate, meta, sheet, rubric = 'design', pictures = 0) {
  return `You are scoring one X post for Variant Design's design inspiration library (interfaces, websites, brands, motion design).
Read the image at ${sheet}: ${pictures ? `${pictures === 1 ? 'one picture' : `${pictures} pictures, left to right, top to bottom,`} from the post. ${STILL_INPUT}` : "six frames from the post's video, left to right, top to bottom. You cannot play the video, so judge only what the frames show."}

Post: https://x.com/${candidate.handle}/status/${candidate.id} by ${meta.author} (@${meta.handle}), ${meta.date}.
Post text: ${JSON.stringify(meta.text)}

${rubricBlock(rubric, { outOfScope: 'not design work: a creative video with no design subject, a meme, a screenshot of someone else\'s product with nothing of the author\'s own' })}
${rubric === 'design' ? 'Score a brand identity, logo or icon set on extensibility instead of hierarchy.\n' : ''}
${answerBlock(rubric, '"name": "<short title, at most 60 characters>"')}`;
}
const nameOnly = json => { const v = JSON.parse(json); if (typeof v.name !== 'string' || !v.name.trim() || v.name.length > 60) throw new Error('"name" must be 1–60 characters'); return { name: v.name.trim() }; };

async function fetchJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).host}`);
  return res.json();
}
// X's embed endpoint has answered 403 for every post since 2026-12-21 (docs/research/2026-12-21-design-motion-batch-11.md). The public
// fxtwitter API lists the same video.twimg.com and pbs.twimg.com addresses; this puts its answer in the shape pickMedia reads.
export function fromFxtwitter(json) {
  const all = json.tweet?.media?.all ?? [];
  return { mediaDetails: all.map(m => ({ type: m.type === 'gif' ? 'animated_gif' : m.type, media_url_https: m.type === 'photo' ? m.url : m.thumbnail_url, original_info: { width: m.width, height: m.height }, ...(m.type === 'photo' ? {} : { video_info: { variants: m.variants ?? [{ url: m.url, content_type: 'video/mp4' }] } }) })) };
}
async function postMedia(id) {
  try { return await fetchJson(`https://cdn.syndication.twimg.com/tweet-result?id=${id}&lang=en&token=${syndicationToken(id)}`); } catch { return fromFxtwitter(await fetchJson(`https://api.fxtwitter.com/status/${id}`)); }
}
// The pictures of a photo post on one sheet: the one the item names (`candidate.photo`), else the first four.
async function pictureSheet(urls, dir) {
  const files = await Promise.all(urls.map((url, i) => tp.fetchCover(url, path.join(dir, `picture-${i}`))));
  const sheet = path.join(dir, 'sheet.jpg'), n = files.length, fit = 'scale=800:800:force_original_aspect_ratio=decrease,pad=800:800:(ow-iw)/2:(oh-ih)/2:white,setsar=1,format=yuv420p';
  const layout = ['0_0', '800_0', '0_800', '800_800'].slice(0, n).join('|');
  const filter = n === 1 ? ['-vf', 'scale=1200:1600:force_original_aspect_ratio=decrease'] : ['-filter_complex', `${files.map((_, i) => `[${i}:v]${fit}[p${i}]`).join(';')};${files.map((_, i) => `[p${i}]`).join('')}xstack=inputs=${n}:layout=${layout}:fill=white`];
  await command('ffmpeg', ['-v', 'error', '-y', ...files.flatMap(f => ['-i', f]), ...filter, '-frames:v', '1', sheet], { timeout: 60000 });
  return sheet;
}
// Rejects with what the program said, never with the whole command line (a prompt is thousands of characters).
const command = (bin, args, options) => new Promise((resolve, reject) => {
  const child = execFile(bin, args, { encoding: 'utf8', maxBuffer: 1 << 26, ...options }, (error, stdout, stderr) => (error ? reject(new Error(`${bin} exited ${error.code ?? error.signal}: ${String(stderr || stdout).slice(0, 160)}`)) : resolve(stdout)));
  child.stdin?.end();
});
// x-publish.mjs askClaude without blocking the process, so `jobs` really run at once. No MCP servers: only Read is allowed anyway.
const ask = async (prompt, dir) => JSON.parse(await command('claude', ['-p', '--allowedTools', 'Read', '--add-dir', dir, '--strict-mcp-config', '--output-format', 'json', prompt], { timeout: 300000, cwd: dir })).result;
const defaults = {
  ask, syndication: postMedia, pictures: pictureSheet,
  oembed: post => fetchJson(`https://publish.x.com/oembed?url=${encodeURIComponent(post.url)}&omit_script=1&dnt=1`),
  sheet: xp.makeSheet, page: tp.fetchPage, screenshot: tp.screenshot,
};

// One item, screened as its source would. Returns the scored screening (or a code-level veto), never writes anything.
export async function screenItem(item, dep, dir) {
  const c = item.candidate;
  if (item.source === 'x') {
    const post = parsePostUrl(c.url);
    const json = await dep.syndication(post.id), media = pickMedia(json);
    const photos = c.photo ? [pickPhoto(json, c.photo)].filter(Boolean) : media ? [] : [1, 2, 3, 4].map(n => pickPhoto(json, n)).filter(Boolean);
    if (photos.length && item.rubric !== 'video') {
      const still = fromOembed(await dep.oembed(post), post), sheet = await dep.pictures(photos.map(p => p.poster), dir);
      return screen(dep.ask, designPostPrompt(c, still, sheet, item.rubric, photos.length), dir, item.rubric, nameOnly);
    }
    if (!media) throw new Error('the post has no video the embed endpoint serves');
    const meta = fromOembed(await dep.oembed(post), post), sheet = await dep.sheet(media.video, dir);
    return item.rubric === 'video' ? screen(dep.ask, xp.buildPrompt(c, meta, sheet), dir, 'video', xp.parseVerdict) : screen(dep.ask, designPostPrompt(c, meta, sheet, item.rubric), dir, item.rubric, nameOnly);
  }
  if (item.source === 'site') {
    if (builderHost(c.link)) return { band: 'reject', vetoes: ['template'], total: null, max: RUBRICS[item.rubric].max, scores: {}, reason: 'Veto template: site-builder subdomain (checked in code)' };
    const page = await dep.page(c.link);
    if (!page.html) throw new Error(`the site answered HTTP ${page.status}`);
    const preview = parsePreview(page.html, page.url) ?? { title: '' };
    const shot = await dep.screenshot(c.link, dir);
    if (shot?.loader === 'stuck') throw new Error('the capture showed only a loader, an intro or a blank page');
    if (shot?.blank?.length) throw new Error(`the capture showed only the page background on screen ${shot.blank.join(' and ')}`);
    return screen(dep.ask, tp.buildPrompt(c, preview, shot, { rubric: item.rubric }), dir, item.rubric, tp.parseVerdict);
  }
  throw new Error(`unknown source ${item.source}`);
}

const pct = (n, d) => (d ? `${Math.round((100 * n) / d)}%` : '–');
const mean = xs => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

// `results`: [{ item, screening } | { item, error }]. Pure, so the arithmetic is tested without a model.
export function agreement(results) {
  const done = results.filter(r => r.screening), out = { screened: done.length, errors: results.length - done.length, rubrics: {} };
  for (const kind of Object.keys(RUBRICS)) {
    const rs = done.filter(r => r.item.rubric === kind);
    if (!rs.length) continue;
    const confusion = Object.fromEntries(BANDS.map(l => [l, Object.fromEntries(BANDS.map(p => [p, 0]))]));
    for (const r of rs) confusion[r.item.label][r.screening.band]++;
    const same = rs.filter(r => r.item.label === r.screening.band).length;
    const independent = rs.filter(r => !r.item.calibration), sameIndependent = independent.filter(r => r.item.label === r.screening.band).length;
    // Collect or not: the decision that puts a card on the site. Review counts as "not collected".
    const collect = rs.filter(r => (r.item.label === 'accept') === (r.screening.band === 'accept')).length;
    const vetoItems = rs.filter(r => r.item.expected?.vetoes?.length), vetoHits = vetoItems.filter(r => r.item.expected.vetoes.some(v => r.screening.vetoes?.includes(v))).length;
    const totals = rs.filter(r => r.item.expected?.total != null && r.screening.total != null).map(r => Math.abs(r.screening.total - r.item.expected.total));
    const dims = RUBRICS[kind].dims.map(d => {
      const scoreOf = r => r.screening.scores?.[d.key]?.score ?? (d.alt ? r.screening.scores?.[d.alt.key]?.score : undefined);
      const by = label => mean(rs.filter(r => r.item.label === label).map(scoreOf).filter(n => n != null));
      const a = by('accept'), j = by('reject');
      return { key: d.key, accept: a, review: by('review'), reject: j, gap: a != null && j != null ? a - j : null };
    });
    // A decision's precision: how often the owner agrees when the model makes it. Its recall: how much of the owner's the model finds.
    const decision = b => { const said = rs.filter(r => r.screening.band === b), owner = rs.filter(r => r.item.label === b), both = said.filter(r => r.item.label === b).length; return { said: said.length, owner: owner.length, both }; };
    const scored = rs.filter(r => r.screening.total != null), distribution = {};
    for (const r of scored) { const d = (distribution[r.screening.total] ??= Object.fromEntries(BANDS.map(b => [b, 0]))); d[r.item.label]++; }
    out.rubrics[kind] = { decisions: { accept: decision('accept'), reject: decision('reject') }, distribution, n: rs.length, same, independent: independent.length, sameIndependent, collect, vetoItems: vetoItems.length, vetoHits, totalGap: mean(totals), totalsCompared: totals.length, confusion, dims };
  }
  return out;
}

const f1 = n => (n == null ? '–' : n.toFixed(1));
export function format(results, a = agreement(results)) {
  const lines = [];
  for (const r of results) {
    if (r.error) { lines.push(`? ${r.item.id} [${r.item.rubric}] label ${r.item.label}: could not screen (${r.error})`); continue; }
    const s = r.screening, mark = s.band === r.item.label ? '=' : '≠';
    lines.push(`${mark} ${r.item.id} [${r.item.rubric}] label ${r.item.label} → ${s.band}${s.total != null ? ` ${s.total}/${s.max}` : ''}${s.vetoes?.length ? ` veto ${s.vetoes.join(',')}` : ''}${r.item.calibration ? ' (calibration item)' : ''}`);
  }
  lines.push('', `Screened ${a.screened}, could not screen ${a.errors}.`);
  for (const [kind, k] of Object.entries(a.rubrics)) {
    lines.push('', `${kind}: band agreement ${k.same}/${k.n} (${pct(k.same, k.n)}); without calibration items ${k.sameIndependent}/${k.independent} (${pct(k.sameIndependent, k.independent)}); collect-or-not ${k.collect}/${k.n} (${pct(k.collect, k.n)}).`);
    lines.push(`  vetoes found ${k.vetoHits}/${k.vetoItems}; totals vs the standard's estimates: mean gap ${f1(k.totalGap)} points over ${k.totalsCompared}.`);
    lines.push(`  label → model   ${BANDS.map(b => b.padStart(7)).join('')}`);
    for (const l of BANDS) lines.push(`  ${l.padEnd(14)} ${BANDS.map(b => String(k.confusion[l][b]).padStart(7)).join('')}`);
    for (const [b, d] of Object.entries(k.decisions)) lines.push(`  ${b}: precision ${d.both}/${d.said} (${pct(d.both, d.said)}), recall ${d.both}/${d.owner} (${pct(d.both, d.owner)})`);
    lines.push(`  totals (accept+reject by label): ${Object.entries(k.distribution).map(([t, d]) => `${t}: ${d.accept}+${d.reject}`).join(', ')}`);
    lines.push('  mean score by label (accept / review / reject; gap = accept − reject):');
    for (const d of k.dims) lines.push(`  ${d.key.padEnd(14)} ${f1(d.accept)} / ${f1(d.review)} / ${f1(d.reject)}   gap ${f1(d.gap)}`);
  }
  return lines.join('\n');
}

// A step that never settles (a capture whose Chrome died) would otherwise end the process with nothing saved, as the first run did.
const within = (promise, ms) => { let timer; return Promise.race([promise, new Promise((_, no) => { timer = setTimeout(() => no(new Error(`no answer within ${ms / 60000} minutes`)), ms); })]).finally(() => clearTimeout(timer)); };

// Sources screenItem can screen. Other items (Vimeo, Bilibili) carry owner decisions for when a screening path exists; a run skips them.
export const SCREENABLE = ['x', 'site'];
export const unscreenable = items => items.filter(i => !SCREENABLE.includes(i.source));

// `save` gets the results so far after every item, so a long run that is stopped keeps what it finished.
export async function run({ set = setPath, only = null, rubric = null, confirmed = false, jobs = 3, io = {}, timeout = 600000, save = null, done = [] } = {}) {
  const dep = { ...defaults, ...io };
  // Sites capture one at a time (each opens Chrome), but the next capture may start while the last site is with the model.
  const shoot = dep.screenshot;
  let last = Promise.resolve();
  dep.screenshot = (...args) => { const shot = last.then(() => shoot(...args)); last = shot.catch(() => {}); return shot; };
  const items = JSON.parse(await fs.readFile(set, 'utf8')).items.filter(i => SCREENABLE.includes(i.source) && (!only || only.includes(i.id)) && (!rubric || i.rubric === rubric) && (!confirmed || i.labelStatus === 'confirmed'));
  const kept = new Map(done.filter(r => r.screening).map(r => [r.item.id, r.screening]));
  const results = items.map(item => (kept.has(item.id) ? { item, screening: kept.get(item.id) } : undefined));
  // Two site lanes share the one capture at a time; X items run `jobs` at once.
  const todo = items.map((item, i) => [item, i]).filter(([, i]) => !results[i]), lanes = [todo.filter(([item]) => item.source === 'site'), todo.filter(([item]) => item.source !== 'site')];
  const worker = async queue => {
    for (let next; (next = queue.shift());) {
      const [item, i] = next, dir = await fs.mkdtemp(path.join(os.tmpdir(), 'benchmark-'));
      try { results[i] = { item, screening: await within(screenItem(item, dep, dir), timeout) }; } catch (error) { results[i] = { item, error: error.message.slice(0, 160) }; } finally { await fs.rm(dir, { recursive: true, force: true }); }
      process.stderr.write(`${results[i].screening ? '.' : '?'}`);
      if (save) await save(results.filter(Boolean));
    }
  };
  await Promise.all([worker(lanes[0]), worker(lanes[0]), ...Array.from({ length: Math.max(1, jobs) }, () => worker(lanes[1]))]);
  process.stderr.write('\n');
  return results;
}

// Stored results under today's labels and thresholds; vetoes and the model's scores stay as they were.
export function rescore(results, items) {
  const by = new Map(items.map(i => [i.id, i]));
  return results.filter(r => by.has(r.item.id)).map(r => {
    const item = by.get(r.item.id), s = r.screening;
    if (s?.total == null) return { ...r, item };
    const b = bandFor(item.rubric, Object.fromEntries(Object.entries(s.scores).map(([k, x]) => [k, x.score])), { ai: s.ai });
    return { item, screening: { ...s, band: b.band, total: b.total } };
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), at = flag => (args.includes(flag) ? args[args.indexOf(flag) + 1] : null);
  const all = JSON.parse(await fs.readFile(setPath, 'utf8')).items, confirmed = args.includes('--confirmed');
  const items = all.filter(i => !confirmed || i.labelStatus === 'confirmed');
  if (at('--rescore')) console.log(format(rescore(JSON.parse(await fs.readFile(at('--rescore'), 'utf8')), items)));
  else {
    const save = at('--json') ? done => fs.writeFile(at('--json'), `${JSON.stringify(done, null, 2)}\n`) : null;
    const done = args.includes('--resume') && at('--json') ? JSON.parse(await fs.readFile(at('--json'), 'utf8').catch(() => '[]')) : [];
    let calls = 0;
    const io = { ask: (...a) => { calls++; return ask(...a); } };
    console.log(format(await run({ only: at('--only')?.split(','), rubric: at('--rubric'), confirmed, jobs: Number(at('--jobs') ?? 3), io, save, done })));
    console.log(`\nModel calls: ${calls}.`);
    const skipped = unscreenable(items);
    if (skipped.length) console.log(`Not screened: ${skipped.length} labelled items from sources with no screening path yet (${[...new Set(skipped.map(i => i.source))].join(', ')}).`);
  }
}
