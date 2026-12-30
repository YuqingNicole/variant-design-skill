#!/usr/bin/env node
// Closes the loop after weekly discovery: every `pending` candidate in the X inbox gets its video frames read by a model,
// which scores it against the material benchmark (screening-rubric.mjs) and writes bilingual notes; the code turns the scores into
// accept (into the library), review (held in the inbox for the owner) or reject. Every decision is written to the inbox.
// Nothing here publishes by itself: run-x-weekly.sh puts the change in a pull request that merges once CI passes, with no person reviewing it.
// Usage: node website/scripts/x-publish.mjs [--limit n] [--dry-run]
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parsePostUrl, fromOembed, draftEntry } from './x-post.mjs';
import { pickMedia, postMedia } from './x-media.mjs';
import { madeWith, toolNote } from './tool-credits.mjs';
import { rubricBlock, answerBlock, screen, record, reviewLines, noteRule, NOTE_FIELDS, holdChineseText } from './screening-rubric.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const inboxPath = path.resolve(here, '../content/x-post-inbox.json');
const dataPath = path.resolve(here, '../src/inspiration-data.ts');
const configPath = path.resolve(here, '../content/x-discovery.json');

// The Videos tab collects fun, creative videos that are not design work (maintainer, 2026-11-20), and since 2026-11-30 only AI-made
// ones (owner): short films, gags and music videos whose pictures were made with generative AI by the person posting them.
// The tag is the form a piece takes, and inspiration-sections.ts files a video under `videos` by it. The earlier medium tags
// (Craft, Generative, Real-time, Live action) described how people made things by hand or in code; for AI work the medium is always
// the same, so they would have put every entry under one tag. Comedy is not a tag for the reason Humor left on 2026-11-28: it is
// a tone, and most AI shorts in the library are funny, so it would hold nearly everything.
export const TAGS = ['Animation', 'Live-action style', 'Music video', 'VFX'];
// Added by hand only (owner, 2026-12-08): films rendered from code an AI wrote. It is not in TAGS, so the weekly screeners
// neither offer it nor accept such videos (AI_RULE below still applies to them).
export const CODE_TAG = 'Code to video';
// Shared with youtube-publish.mjs, so both sources apply one definition of what belongs in the tab.
export const SCOPE = `The Videos tab holds fun, creative short videos made with generative AI that have nothing to do with design: AI short films and animated shorts, skits and gags, music videos, and AI effects in the author's own footage, made by the person posting them. Human-made work with no generative AI, however good, is outside this tab. A viewer should enjoy it or want to share it.`;
// One tag per video, by its form. The rules are checked in order and the first that fits wins, so a borderline video has one answer.
export const TAG_GUIDE = `Pick exactly one tag by the form of the video. Go through these in order and take the first that fits:
1. Music video: made to a song, usually the author's own, and the edit follows the music (lyrics, beats, a performance). Example: a song the author wrote, set to Midjourney images animated with Veo.
2. VFX: the author's own filmed footage with an AI-generated effect, creature or transformation composited into it; the real footage is the base.
3. Live-action style: fully generated, but it looks filmed: photoreal people, animals or places, shot like live action. Examples: a prison seen through a chicken's eyes; a cat that cleans the kitchen the wrong way.
4. Animation: fully generated with an animated look: 3D cartoon, 2D or anime, or a clay, felt or stop-motion look. Examples: a felt-look pirate captain and a giant octopus; a jelly-faced bathroom in the author's own aunties world.
Comedy is a quality, not a tag: a funny video takes the tag of its form.`;
// The AI marker (2026-11-28) is now the scope itself: every entry in the tab carries "ai": true, and false is out of scope.
export const AI_RULE = `Set "ai": true when the post text, title or description, or the frames, show that generative AI made a substantial part of the pictures: the footage, the characters or the animation (for example "made with AI", "AI short film", #aifilm, a named image or video model such as Sora, Veo, Kling, Runway, Midjourney, Pika, Hailuo or Seedance, or a model's watermark in the frames). An account note saying a person listed the author as an AI filmmaker also counts. A look alone is not evidence: polished CG, stop-motion or animation with no such sign is "ai": false. Code written by an AI that renders a scene does not count. When "ai" is false the video is out of scope.`;
export const SCOPE_REJECTS = `not made with generative AI, or no evidence that it was (the AI rule above); design work of any kind (interfaces, apps, websites, logos, brand identities, posters, print, typography, product or UI animation); ads, trailers and official music videos, including a brand's or an AI company's own film, and anything a product's or company's own account posts about itself; pranks or stunts that hurt or humiliate someone; sexual or suggestive (innuendo and sexualised framing count without nudity), violent or shock content`;
// Fan work of someone else's characters is out even when the craft is good (owner, 2026-11-26): the model accepted a Bonnie-like
// animatronic and Sega's Whisper the Wolf while rejecting Looney Tunes and TUGS fan work in the same batches, so the rule is spelled out.
export const IP_RULE = `Reject fan work: a video whose main characters are existing characters from someone else's franchise or IP, however good the craft. That covers games, anime, cartoons, comics, films, TV, toys and mascots, for example Five Nights at Freddy's animatronics (Freddy, Bonnie, Chica, Foxy), Sonic characters (Sonic, Tails, Shadow, Whisper the Wolf), Pokémon, Mario, Looney Tunes, Disney or Pixar characters, TUGS, Hazbin Hotel, anime heroes and Minecraft mobs. Fan art, fan animation, fan remakes, "my version of", redesigns, crossovers, cosplay, and an "OC" that is plainly a known character in another name all count. If a character looks like it might come from an existing franchise and you cannot tell it is the author's own, reject. Original characters in a familiar style or medium (a voxel world, a cartoon look, a furry or mascot suit) are fine when nothing ties them to an existing franchise. Also reject shots made for someone else's video, a commission or a client excerpt ("for @someone's video", "commissioned by", "my part in"): the finished work belongs to someone else.`;
// The source's own `out-of-scope` veto and card fields for the material benchmark (screening-rubric.mjs); youtube-publish.mjs shares both.
export const VIDEO_OUT_OF_SCOPE = `${SCOPE_REJECTS}; a montage of clips; a tutorial, workflow breakdown or "how to"; a model test or comparison; frames too unclear to describe`;
// The note rule for a video (screening-rubric.mjs noteRule): the idea is what makes it fun, and the technique is a maker's move, not a model list.
export const VIDEO_NOTES = `Card fields: the idea is what makes it fun or clever; the elements and the technique are what another maker can learn from it, not a list of models. ${noteRule({ elements: 'the characters, setting, materials or look, and what happens, as the pictures show them', focusMax: 400, focusMaxEn: 600 })}`;
export const VIDEO_CARD = `"name": "<short title, at most 60 characters>", "tag": "<one of ${TAGS.join(', ')}>", ${NOTE_FIELDS}`;
const cjk = /[㐀-鿿]/, latin = /[A-Za-z]{3}/;

// The library is a TS module of JSON literals: `export const inspirationItems = [ ... ];`.
export function readItems(source) {
  const from = source.indexOf('[', source.indexOf('export const inspirationItems = '));
  const end = source.indexOf('\n];', from);
  if (from < 0 || end < 0) throw new Error('inspiration-data.ts: inspirationItems array not found');
  return JSON.parse(source.slice(from, end + 2));
}
export function appendItems(source, entries) {
  if (!entries.length) return source;
  const from = source.indexOf('[', source.indexOf('export const inspirationItems = '));
  const end = source.indexOf('\n];', from);
  const body = entries.map(entry => JSON.stringify(entry, null, 2).replace(/^/gm, '  ')).join(',\n');
  return `${source.slice(0, end)},\n${body}${source.slice(end)}`;
}

// A second video from an author already in the library is not collected (maintainer's batch rule).
export function authorInLibrary(items, handle) {
  const h = handle.toLowerCase();
  return items.find(i => i.post?.handle?.toLowerCase() === h) ?? null;
}

// A listed author (x-discovery.json `authors.list`) was checked by a person as an AI filmmaker, so the list's note counts as evidence
// for the AI rule: the 2026-11-30 dry run turned away two listed AI makers whose post text was only a title.
export function makerNote(config, handle) {
  const author = config?.authors?.list?.find(a => a.handle.toLowerCase() === String(handle).toLowerCase());
  return author ? `Account note: a person checked @${author.handle}'s recent videos on ${author.added} and listed them as an AI filmmaker (${author.why}). Count this as evidence for "ai": true unless the frames clearly show filmed footage or handmade work with no generative AI.` : '';
}

export function buildPrompt(candidate, meta, sheet, note = '') {
  return `You are screening one X video post for the Videos tab of Variant Design's inspiration library. Entries that score in the collect band go live without a person reviewing them.
${SCOPE}
Read the image at ${sheet}: six frames from the post's video, left to right, top to bottom. You cannot play the video, so describe only what the frames show.

Post: https://x.com/${candidate.handle}/status/${candidate.id} by ${meta.author} (@${meta.handle}), ${meta.date}, ${candidate.likes} likes.
Post text: ${JSON.stringify(meta.text)}${note ? `\n${note}` : ''}

${IP_RULE}
${AI_RULE}
${rubricBlock('video', { outOfScope: VIDEO_OUT_OF_SCOPE })}

${VIDEO_NOTES}
${TAG_GUIDE}
Do not invent: no names, claims or tools the frames and the text do not show. Keep the author's own credit if the text gives one.

${answerBlock('video', VIDEO_CARD)}`;
}

const text = (value, max) => typeof value === 'string' && value.trim() && value.trim().length <= max && !/TODO/i.test(value);

export function parseVerdict(output) {
  const match = /\{[\s\S]*\}/.exec(String(output ?? ''));
  if (!match) throw new Error('no JSON object in the model answer');
  let v;
  try { v = JSON.parse(match[0]); } catch { throw new Error('the model answer is not valid JSON'); }
  if (v.accept === false) {
    if (!text(v.reason, 400)) throw new Error('a rejection needs a reason');
    return { accept: false, reason: v.reason.trim() };
  }
  if (v.accept !== true) throw new Error('"accept" must be true or false');
  if (!text(v.name, 60)) throw new Error('"name" must be 1–60 characters');
  if (!TAGS.includes(v.tag)) throw new Error(`"tag" must be one of ${TAGS.join(', ')}`);
  if (typeof v.ai !== 'boolean') throw new Error('"ai" must be true or false');
  // The three-part notes (#425) run 560–720 characters in English against 170–240 in Chinese, so English gets its own cap. Video
  // cards never ride in the home script (they list on the Videos page), so a longer English line does not touch the home budgets.
  for (const [key, max] of [['focus', { zh: 600, en: 800 }], ['application', { zh: 240, en: 240 }]]) {
    for (const lang of ['zh', 'en']) {
      const value = v[key]?.[lang];
      if (!text(value, max[lang])) throw new Error(typeof value === 'string' && value.trim().length > max[lang]
        ? `"${key}" ${lang} is ${value.trim().length} characters; shorten it to at most ${max[lang]}, keeping the three parts`
        : `"${key}" needs zh and en text of at most ${max.zh} and ${max.en} characters`);
    }
    if (!cjk.test(v[key].zh) || !latin.test(v[key].en)) throw new Error(`"${key}" zh must be Chinese and en must be English`);
  }
  return { accept: true, name: v.name.trim(), tag: v.tag, ai: v.ai, focus: { zh: v.focus.zh.trim(), en: v.focus.en.trim() }, application: { zh: v.application.zh.trim(), en: v.application.en.trim() } };
}

export function entryFor(candidate, meta, verdict, at) {
  const post = parsePostUrl(candidate.url);
  const entry = draftEntry(post, meta, verdict.tag, at);
  // X labels Indonesian `in`; the library writes the standard code, as the earlier batches did.
  const lang = { in: 'id' }[entry.post.lang] ?? entry.post.lang;
  // Everything that reaches the tab is AI-made (the scope gate in screening-rubric.mjs), so the marker is set, not asked.
  return { ...entry, name: verdict.name, ai: true, ...madeWith(candidate, meta.text), focus: verdict.focus, application: verdict.application, post: { ...entry.post, lang } };
}

// `draft` is the card a review-band row would publish (review-queue.mjs); a new decision replaces it.
export function review(candidate, patch, today) {
  const { reason, entry, draft, ...rest } = candidate;
  return { ...rest, ...patch, reviewedAt: today };
}

// Six frames into one contact sheet, streamed from the post's own video address; nothing is kept but the sheet.
export function makeSheet(videoUrl, dir) {
  const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', videoUrl], { encoding: 'utf8', timeout: 60000 });
  const duration = Number(probe.stdout);
  if (!(duration > 0)) throw new Error('ffprobe could not read the video duration');
  const sheet = path.join(dir, 'sheet.jpg');
  const made = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', videoUrl, '-vf', `fps=6/${duration.toFixed(3)},scale=480:-2,tile=3x2`, '-frames:v', '1', sheet], { timeout: 120000 });
  if (made.status !== 0) throw new Error(`ffmpeg failed: ${String(made.stderr).slice(0, 200)}`);
  return sheet;
}

// The model runs through the Claude Code CLI the maintainer already has; `--allowedTools Read` lets it open the sheet and nothing else.
export function askClaude(prompt, dir) {
  const run = spawnSync('claude', ['-p', '--allowedTools', 'Read', '--add-dir', dir, '--output-format', 'json', prompt], { encoding: 'utf8', timeout: 300000, cwd: dir });
  if (run.status !== 0) throw new Error(`claude exited ${run.status}: ${String(run.stderr).slice(0, 200)}`);
  return JSON.parse(run.stdout).result;
}

async function fetchJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).host}`);
  return res.json();
}
const defaults = {
  oembed: post => fetchJson(`https://publish.x.com/oembed?url=${encodeURIComponent(post.url)}&omit_script=1&dnt=1`),
  syndication: postMedia,
  sheet: makeSheet,
  ask: askClaude,
};

// Pending candidates in the order they are screened: posts from listed authors and watched accounts (`watched`, set by
// x-discovery.mjs) first, then the rest; most likes first within each.
export function screeningOrder(candidates) {
  return candidates.filter(c => c.status === 'pending' || !c.status).sort((a, b) => Number(Boolean(b.watched)) - Number(Boolean(a.watched)) || b.likes - a.likes);
}

// A candidate that cannot be read this time (network, X, the model) stays `pending` for the next run; only a decision changes it.
export async function run({ inbox: inboxFile = inboxPath, data: dataFile = dataPath, config: configFile = configPath, limit = 10, dryRun = false, now = new Date(), io = {} } = {}) {
  const dep = { ...defaults, ...io };
  const inbox = JSON.parse(await fs.readFile(inboxFile, 'utf8'));
  const config = JSON.parse(await fs.readFile(configFile, 'utf8').catch(() => '{}'));
  let source = await fs.readFile(dataFile, 'utf8');
  const items = readItems(source), today = now.toISOString().slice(0, 10);
  const added = [], summary = { accepted: [], rejected: [], kept: [], review: [] };
  const queue = screeningOrder(inbox.candidates).slice(0, limit);
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'x-publish-'));
  const decide = (candidate, patch) => { inbox.candidates[inbox.candidates.indexOf(candidate)] = review(candidate, patch, today); };
  try {
    for (const candidate of queue) {
      const label = `@${candidate.handle} ${candidate.id}`;
      try {
        const own = authorInLibrary([...items, ...added], candidate.handle);
        if (own) { decide(candidate, { status: 'rejected', reason: `The library already has a post by this author (${own.id})` }); summary.rejected.push([label, 'author already in the library']); continue; }
        const post = parsePostUrl(candidate.url);
        const media = pickMedia(await dep.syndication(post.id));
        if (!media) { decide(candidate, { status: 'rejected', reason: 'The post has no video the embed endpoint serves' }); summary.rejected.push([label, 'no video']); continue; }
        const meta = fromOembed(await dep.oembed(post), post);
        const prompt = buildPrompt(candidate, meta, await dep.sheet(media.video, dir), [makerNote(config, candidate.handle), toolNote(madeWith(candidate, meta.text).madeWith)].filter(Boolean).join('\n'));
        const scored = holdChineseText(await screen(dep.ask, prompt, dir, 'video', parseVerdict), meta.text), screening = record('video', scored, now.toISOString());
        if (scored.band === 'reject') { decide(candidate, { status: 'rejected', reason: scored.reason, screening }); summary.rejected.push([label, scored.reason]); continue; }
        const entry = entryFor(candidate, meta, scored.notes, now.toISOString());
        if (items.some(i => i.id === entry.id) || added.some(i => i.id === entry.id)) throw new Error(`entry id ${entry.id} already exists`);
        if (scored.band === 'review') { decide(candidate, { status: 'review', reason: scored.reason, draft: entry, screening }); summary.review.push([label, candidate.id, scored, entry.name]); continue; }
        added.push(entry);
        decide(candidate, { status: 'published', entry: entry.id, screening });
        summary.accepted.push([label, entry.id, entry.tag, entry.name, scored]);
      } catch (error) { summary.kept.push([label, error.message]); }
    }
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
  if (!dryRun && (added.length || summary.rejected.length || summary.review.length)) {
    source = appendItems(source, added);
    await fs.writeFile(dataFile, source);
    inbox.updatedAt = now.toISOString();
    const temporary = `${inboxFile}.tmp`;
    await fs.writeFile(temporary, `${JSON.stringify(inbox, null, 2)}\n`);
    await fs.rename(temporary, inboxFile);
  }
  return { ...summary, entries: added };
}

// The first line is what weekly-guard.mjs reads; the review band gets its own section, one line per candidate.
export function report(summary) {
  const review = summary.review ?? [];
  const lines = [`Accepted ${summary.accepted.length}, rejected ${summary.rejected.length}, left pending ${summary.kept.length}, held for review ${review.length}${summary.recapture?.length ? `, awaiting recapture ${summary.recapture.length}` : ''}.`];
  for (const [label, id, tag, name, s] of summary.accepted) lines.push(`+ ${label} → ${id} (${tag}) ${name}${s ? ` [${s.total}/${s.max}]` : ''}`);
  for (const [label, reason] of summary.rejected) lines.push(`- ${label}: ${reason}`);
  for (const [label, reason] of summary.kept) lines.push(`? ${label}: ${reason}`);
  for (const [label, reason] of summary.recapture ?? []) lines.push(`↻ ${label}: ${reason}`);
  return [...lines, ...reviewLines(review)].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), at = flag => args[args.indexOf(flag) + 1];
  const limit = args.includes('--limit') ? Number(at('--limit')) : 10;
  if (!Number.isInteger(limit) || limit < 1) { console.error('Usage: x-publish.mjs [--limit n] [--dry-run]'); process.exit(2); }
  console.log(report(await run({ limit, dryRun: args.includes('--dry-run') })));
}
