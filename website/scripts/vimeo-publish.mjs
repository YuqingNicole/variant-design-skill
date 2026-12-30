#!/usr/bin/env node
// Screens the Vimeo candidates that vimeo-discovery.mjs found, with the same Videos rules as X and YouTube (x-publish.mjs scope, AI
// rule, fan-work rule; screening-rubric.mjs scores, vetoes and bands). The model sees the poster Vimeo publishes in its oEmbed and
// the author's own title and description; nothing is downloaded from the video. Because one poster says little about a film, an
// accept publishes without a person only when the title or description itself says generative AI made it (Phase D of
// docs/research/2026-11-30-video-sources.md); otherwise it is held for review. Accepted films become `platform-video` entries.
// Usage: node website/scripts/vimeo-publish.mjs [--limit n] [--dry-run]
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readItems, appendItems, askClaude, parseVerdict, TAG_GUIDE, AI_RULE, SCOPE, IP_RULE, VIDEO_OUT_OF_SCOPE, VIDEO_CARD, VIDEO_NOTES, review } from './x-publish.mjs';
import { madeWith } from './tool-credits.mjs';
import { rubricBlock, answerBlock, screen, record, reviewLines, holdChineseText } from './screening-rubric.mjs';
import { paths, vimeoId, aiEvidence, validateConfig, libraryMakers, makerInLibrary, knownVideo, readJson, writeJson, oembed } from './vimeo-discovery.mjs';

export const NO_TEXT_EVIDENCE = 'held for review: the model saw one poster, and the title and description do not say the film was made with generative AI';

// `evidence`: the author's own words that say generative AI made it (aiEvidence), recorded so the poster alone does not decide the scope.
export function buildPrompt(candidate, image, evidence = null) {
  const facts = [`Title: ${JSON.stringify(candidate.title)}`, `Author: ${candidate.channel}${candidate.channelUrl ? ` (${candidate.channelUrl})` : ''}`,
    candidate.seconds ? `Length: ${candidate.seconds} seconds` : null, candidate.publishedAt ? `Published: ${candidate.publishedAt.slice(0, 10)}` : null,
    candidate.text ? `Description by the author: ${JSON.stringify(candidate.text)}` : 'The author wrote no description.'].filter(Boolean).join('\n');
  return `You are screening one Vimeo video for the Videos tab of Variant Design's inspiration library. Entries that score in the collect band go live once CI passes, without a person reviewing them.
${SCOPE}
Read the image at ${image}: the poster Vimeo publishes for ${candidate.url}. It is one still, often chosen by the author. You cannot play the video, so judge the idea and completeness from the title and the description, describe only what the poster and the text show, and say nothing about motion, timing or sound that they do not. When the text says too little to tell whether it is a finished short with a payoff, give the lower score.

${facts}

${IP_RULE}
${AI_RULE}
${rubricBlock('video', { outOfScope: `${VIDEO_OUT_OF_SCOPE}; a course or tips list; a talk, interview, podcast or vlog; a studio or agency reel or a client piece (the description offers a service, a client or a call to action); a compilation of other people's work (the not-original veto); a poster too unclear to describe`, aiEvidence: evidence ? `the author's description says ${JSON.stringify(evidence)}` : null })}

${VIDEO_NOTES}
${TAG_GUIDE}
Do not invent: no names, claims or tools the poster and the text do not show. Keep the author's own credit if the text gives one.

${answerBlock('video', VIDEO_CARD)}`;
}

export function entryFor(candidate, verdict, at) {
  return {
    id: `vimeo-${candidate.id}`, name: verdict.name, category: 'practice', tag: verdict.tag, ai: true, ...madeWith(candidate, candidate.title, candidate.text), url: `https://vimeo.com/${candidate.id}`, source: 'link-only',
    focus: verdict.focus, application: verdict.application, publisher: candidate.channel, kind: 'platform-video', designer: candidate.channel,
    checkedAt: at.slice(0, 10), addedAt: at, verification: 'public-video', mobile: 'not-tested',
    video: { platform: 'vimeo', id: candidate.id, channel: candidate.channel, channelUrl: candidate.channelUrl ?? null,
      ...(candidate.publishedAt ? { date: candidate.publishedAt.slice(0, 10) } : {}), ...(candidate.seconds ? { seconds: candidate.seconds } : {}), ...(candidate.poster ? { poster: candidate.poster } : {}) },
  };
}

// The poster is fetched from Vimeo's image host into a temporary folder for the model and deleted with it.
export async function fetchPoster(candidate, dir) {
  if (!candidate.poster?.url) throw new Error('no poster from oEmbed');
  const res = await fetch(candidate.poster.url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`poster: ${res.status}`);
  const file = path.join(dir, `poster-${candidate.id}.jpg`);
  await fs.writeFile(file, Buffer.from(await res.arrayBuffer()));
  return file;
}
const defaults = { oembed, poster: fetchPoster, ask: askClaude };

// A candidate that cannot be read this time (network, the model) stays `pending`; only a decision changes it.
export async function run({ files = paths, limit = 10, dryRun = false, now = new Date(), io = {} } = {}) {
  const dep = { ...defaults, ...io };
  const config = validateConfig(await readJson(files.config));
  const inbox = await readJson(files.inbox, { candidates: [] });
  const source = await fs.readFile(files.data, 'utf8');
  const items = readItems(source), today = now.toISOString().slice(0, 10), stamp = now.toISOString();
  const others = [];
  for (const file of files.others ?? []) others.push(...(await readJson(file, { candidates: [] })).candidates ?? []);
  const added = [], summary = { accepted: [], rejected: [], kept: [], review: [] };
  const queue = inbox.candidates.filter(c => c.status === 'pending' || !c.status).sort((a, b) => Number(Boolean(b.aiEvidence)) - Number(Boolean(a.aiEvidence)) || (b.publishedAt ?? '').localeCompare(a.publishedAt ?? '')).slice(0, limit);
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'vimeo-publish-'));
  const decide = (candidate, patch) => { inbox.candidates[inbox.candidates.indexOf(candidate)] = review(candidate, patch, today); };
  const reject = (candidate, label, reason) => { decide(candidate, { status: 'rejected', reason }); summary.rejected.push([label, reason]); };
  try {
    for (const candidate of queue) {
      const label = `${candidate.channel} ${candidate.id}`;
      try {
        if (!vimeoId.test(candidate.id)) { reject(candidate, label, 'Not a Vimeo video id'); continue; }
        const library = [...items, ...added];
        const same = knownVideo(library, others, candidate.id);
        if (same) { reject(candidate, label, `The same film is already collected (${same})`); continue; }
        const own = makerInLibrary(libraryMakers(library), candidate);
        if (own) { reject(candidate, label, `The library already has a video by this maker (${own})`); continue; }
        const meta = await dep.oembed(candidate.id);
        if (!meta?.title) { reject(candidate, label, `Vimeo does not serve this video for embedding (oEmbed HTTP ${meta?.status ?? '?'})`); continue; }
        // The text gate: one poster is weak evidence, so an accept needs the author's own words to say generative AI made it. Those
        // words also settle the scope question, so a poster that does not look AI-made is not rejected as out of scope.
        const evidence = aiEvidence(config, `${candidate.title}\n${candidate.text}`);
        const scored = await screen(dep.ask, buildPrompt(candidate, await dep.poster(candidate, dir), evidence), dir, 'video', parseVerdict, { aiEvidence: evidence });
        if (scored.band === 'accept' && !evidence) Object.assign(scored, { band: 'review', reason: `${scored.reason.replace('→ accept', '→ review')}; ${NO_TEXT_EVIDENCE}` });
        Object.assign(scored, holdChineseText(scored, candidate.title, candidate.text));
        const screening = record('video', scored, stamp);
        if (scored.band === 'reject') { decide(candidate, { status: 'rejected', reason: scored.reason, screening }); summary.rejected.push([label, scored.reason]); continue; }
        const entry = entryFor(candidate, scored.notes, stamp);
        if (scored.band === 'review') { decide(candidate, { status: 'review', reason: scored.reason, draft: entry, screening }); summary.review.push([label, candidate.id, scored, entry.name]); continue; }
        added.push(entry);
        decide(candidate, { status: 'published', entry: entry.id, screening });
        summary.accepted.push([label, entry.id, entry.tag, entry.name, scored]);
      } catch (error) { summary.kept.push([label, error.message]); }
    }
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
  if (!dryRun && (added.length || summary.rejected.length || summary.review.length)) {
    await fs.writeFile(files.data, appendItems(source, added));
    await writeJson(files.inbox, { ...inbox, updatedAt: stamp });
  }
  return { ...summary, entries: added };
}

// The same shape as x-publish.mjs's report, under its own heading, so the daily pull request shows Vimeo as its own section
// and weekly-guard.mjs can read the first line.
export function report(summary) {
  const lines = [`Vimeo: accepted ${summary.accepted.length}, rejected ${summary.rejected.length}, left pending ${summary.kept.length}, held for review ${summary.review.length}.`];
  for (const [label, id, tag, name, s] of summary.accepted) lines.push(`+ ${label} → ${id} (${tag}) ${name}${s ? ` [${s.total}/${s.max}]` : ''}`);
  for (const [label, reason] of summary.rejected) lines.push(`- ${label}: ${reason}`);
  for (const [label, reason] of summary.kept) lines.push(`? ${label}: ${reason}`);
  return [...lines, ...reviewLines(summary.review)].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), at = flag => args[args.indexOf(flag) + 1];
  const limit = args.includes('--limit') ? Number(at('--limit')) : 10;
  if (!Number.isInteger(limit) || limit < 1) { console.error('Usage: vimeo-publish.mjs [--limit n] [--dry-run]'); process.exit(2); }
  try { console.log(report(await run({ limit, dryRun: args.includes('--dry-run') }))); } catch (error) { console.error(error.message); process.exit(1); }
}
