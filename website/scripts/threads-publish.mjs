#!/usr/bin/env node
// Closes the loop after Threads discovery. A Threads post is a lead; what the library collects is the site it points to.
// For each `pending` candidate with a link, this opens the site once in headless Chrome (a 1280×800 viewport, scrolled
// screen by screen, the first three screens stacked as one image; see site-capture.mjs), reads its share preview, and asks a model to score it
// against the material benchmark (screening-rubric.mjs) with bilingual notes; the code turns the scores into accept, review (held in the inbox) or reject.
// Nothing here publishes by itself: run-threads-weekly.sh puts the change in a pull request that merges once CI passes, with no person reviewing it.
// The same screening serves the curated-gallery inbox (site-discovery.mjs): pass --inbox website/content/site-inbox.json.
// A lead that is a Dribbble, Behance or Figma Community post with a recorded `portfolio` is screened on its cover image instead (below).
// Usage: node website/scripts/threads-publish.mjs [--inbox file] [--limit n] [--dry-run]
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readItems, appendItems, askClaude, report } from './x-publish.mjs';
import { parseMeta } from './link-preview.mjs';
import { paletteFromFile } from './site-palette.mjs';
import { fetchImageSize } from './image-size.mjs';
import { captureScreens } from './site-capture.mjs';
import { coverFault, firstScreen } from './cover-check.mjs';
import { coversDir, ownCover } from './covers.mjs';
import { webFetch } from './web-fetch.mjs';
import { madeWith } from './tool-credits.mjs';
import { rubricBlock, answerBlock, screen, record, reviewLines, builderHost, noteRule, NOTE_FIELDS, OFFICIAL, OFFICIAL_FIELD, officialOf, tagLine } from './screening-rubric.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
// Loaded only for a portfolio lead, so a run of ordinary sites never needs the TypeScript transpiler (run-sites-weekly.sh installs it later).
const portfolioModule = async () => (await import('./ts-module.mjs')).importTs(path.join(here, '../src/portfolio-post.ts'));
export const PORTFOLIO_HOSTS = ['dribbble.com', 'behance.net', 'figma.com'];
const inboxPath = path.resolve(here, '../content/threads-post-inbox.json');
const dataPath = path.resolve(here, '../src/inspiration-data.ts');
const previewsPath = path.resolve(here, '../src/link-previews.json');

export const SITE_TAGS = ['Developer', 'SaaS', 'AI', 'Commerce', 'Studio', 'Creative', 'Fintech', 'Knowledge', 'Analytics'];
const cjk = /[㐀-鿿]/, latin = /[A-Za-z]{3}/;

const hostOf = url => { try { return new URL(url).hostname.replace(/^www\./, '').toLowerCase(); } catch { return null; } };
export const siteInLibrary = (items, url) => { const host = hostOf(url); return host ? items.find(i => !i.post && !['youtube-video', 'platform-video', 'portfolio-post'].includes(i.kind) && hostOf(i.url) === host) ?? null : null; };
// `drinkpoppi.com` → `drinkpoppi`; a clash gets the next free number, so ids never repeat.
export function idFor(url, taken) {
  const base = (hostOf(url) ?? 'site').split('.').slice(0, -1).join('-').replace(/[^a-z0-9-]/g, '') || 'site';
  let id = base, n = 2;
  while (taken.has(id)) id = `${base}-${n++}`;
  return id;
}

// `shot`: the capture's image path, or the capture itself ({ file, moved, gate }) so the prompt can say when the page did not
// move and when an entry gate was clicked. `rubric` is 'product' for a product page (a pricing page, a docs page, an in-product
// screen; screening-rubric.mjs rubricFor), which the benchmark and library re-scores use; weekly gallery sites stay on 'design'.
export const PRODUCT_OUT_OF_SCOPE = 'not the interface or own page of a real product (a store listing, a social profile, a link-in-bio page, a help article with no interface in it)';
export function buildPrompt(candidate, preview, shot, { rubric = 'design' } = {}) {
  const sheet = typeof shot === 'string' ? shot : shot.file;
  const still = (shot.moved ?? []).flatMap((went, i) => (went === false ? [i + 1] : []));
  const stuck = still.length ? `\nThe capture checked this: the page did not move to reach screen ${still.join(' or ')}, even after a second wheel pass and the Page Down key, so the repeat is how the page behaves (a fixed hero, a drag or click-to-explore scene), not a capture fault.` : '';
  const on = (shot.further ?? []).map(n => `screen ${n}${typeof shot.offsets?.[n - 1] === 'number' ? ` (${shot.offsets[n - 1]}px from the top)` : ''}`);
  const skipped = on.length ? `\nThe capture checked this: one screen height further down, the page showed only its background, so it waited and then scrolled on to the next content for ${on.join(' and ')}. That empty stretch is how the page scrolls (a scroll-driven transition), not missing content.` : '';
  const door = shot.gate ? `\nBefore the first screen the capture clicked the page's full-screen entry button ${JSON.stringify(shot.gate)} once, as a visitor would, so the screens show the page behind that entry screen.` : '';
  const cookie = shot.consent?.length ? `\nBefore the first screen the capture accepted the page's cookie-consent banner (${shot.consent.map(t => JSON.stringify(t)).join(', then ')}), as a visitor would, so the screens show the page without it; the banner itself is not part of the design to judge.` : '';
  const popup = shot.closed?.length ? `\nThe capture closed what covered the page (${shot.closed.map(t => JSON.stringify(t)).join(', then ')}), such as a promo pop-up or a sound choice, as a visitor would, and it is not part of the design to judge, even if it came back on a later screen.` : '';
  return `You are screening one website for Variant Design's design inspiration library. Entries that score in the collect band go live without a person reviewing them.
Read the image at ${sheet}: the first three screens of ${candidate.link} in a 1280×800 browser window, one above the other with a thin grey line between them. Each screen was reached by scrolling the mouse wheel one screen height and waiting for the page to settle, so a screen that repeats the one above means the page did not scroll further (or swapped a slide in place).${stuck}${skipped}${cookie}${popup}${door} You cannot interact with the site or see it on a phone, so describe only what the screens show.

${candidate.source ? `It was picked by ${candidate.sourceName}, a curated website gallery, as ${JSON.stringify(candidate.title)}; a gallery pick is a lead, not proof of quality.` : `It was found in a Threads post by @${candidate.username ?? 'unknown'}: ${JSON.stringify(candidate.text)}`}
Its share preview title: ${JSON.stringify(preview.title)}

A page whose screens repeat because it did not render past the first screen, or that shows only one screen of content, scores low on ${rubric === 'product' ? 'clarity' : 'hierarchy'} and consistency unless the capture says the page is built that way; a small cookie banner alone is not a fault.
${rubricBlock(rubric, { outOfScope: rubric === 'product' ? PRODUCT_OUT_OF_SCOPE : 'not a website for a real product, brand, studio or project (a document, a store listing, a social profile, a link-in-bio page)' })}

Card fields: write notes a designer can use. ${noteRule({ elements: 'the page top to bottom with an arrow between sections, real copy in quotes', focusMax: 450 })} ${OFFICIAL.site} Do not invent names, claims or tools.

${answerBlock(rubric, `"name": "<the site's own name>", "tag": "<one of ${SITE_TAGS.join(', ')}>", ${OFFICIAL_FIELD}, ${NOTE_FIELDS}`)}`;
}

const text = (value, max) => typeof value === 'string' && value.trim() && value.trim().length <= max && !/TODO/i.test(value);
export function parseVerdict(output, tags = SITE_TAGS) {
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
  if (!tags.includes(v.tag)) throw new Error(`"tag" must be one of ${tags.join(', ')}`);
  // An over-long note says how long and asks for a shorter one, so screen()'s one retry can fix it (as x-publish.mjs does); with
  // only "needs ... at most 700" the model rewrote Candela Office at the same length twice and the row was left pending (#479).
  for (const [key, max] of [['focus', 700], ['application', 240]]) {
    for (const lang of ['zh', 'en']) {
      const value = v[key]?.[lang];
      if (!text(value, max)) throw new Error(typeof value === 'string' && value.trim().length > max
        ? `"${key}" ${lang} is ${value.trim().length} characters; shorten it to under ${max} characters, keeping the three parts`
        : `"${key}" needs zh and en text of at most ${max} characters`);
    }
    if (!cjk.test(v[key].zh) || !latin.test(v[key].en)) throw new Error(`"${key}" zh must be Chinese and en must be English`);
  }
  return { accept: true, name: v.name.trim(), tag: v.tag, official: officialOf(v), focus: { zh: v.focus.zh.trim(), en: v.focus.en.trim() }, application: { zh: v.application.zh.trim(), en: v.application.en.trim() } };
}

// `official`: a page that shows the product's own screens is filed as a product page, in Official products; any other site stays in Web.
// The product's own page is not a work made with the product, so an official site records no `madeWith`.
// `palette`: for a site with no share image, its main colours measured on our capture (site-palette.mjs); its card is then a text card.
export function entryFor(candidate, verdict, id, at, palette) {
  const page = new URL(candidate.link);
  return {
    id, name: verdict.name, category: verdict.official ? 'product' : 'landing', tag: verdict.tag, ...(verdict.official ? { official: true } : madeWith(candidate, candidate.text)), url: `${page.origin}${page.pathname === '/' ? '/' : page.pathname}`, source: 'link-only',
    focus: verdict.focus, application: verdict.application, publisher: verdict.name, kind: 'official-site', designer: null,
    checkedAt: at.slice(0, 10), addedAt: at, verification: 'official-public-source', mobile: 'not-tested', via: candidate.url, ...(palette?.length ? { palette } : {}),
  };
}

// `draft` and `draftPreview` are what a review-band row would publish (review-queue.mjs); a new decision replaces them.
export function review(candidate, patch, today) {
  const { reason, entry, draft, draftPreview, needsCapture, ...rest } = candidate;
  return { ...rest, ...patch, reviewedAt: today };
}

// A lead may point to design work posted on Dribbble, Behance or Figma Community (portfolio-post.ts, owner 2026-12-04). That is not a
// site: it is screened as an image, on the cover the platform publishes for the post, with the maker's own description. The platforms turn
// scripted page loads away (Behance answers 403, Dribbble a challenge) and their terms forbid scraping, so this never loads the post page:
// the lead carries `portfolio` (platform, id, maker, makerUrl, cover, optional date) and `description`, recorded once by whoever found it,
// as a link preview would. Only the cover image is fetched, from the platform's own CDN, for the model to read.
// docs/research/2026-12-04-portfolio-posts.md.
export const PORTFOLIO_TAGS = ['Branding', 'Illustration', 'Poster', 'Print', 'Interaction', 'Motion', 'Web'];
export async function portfolioLink(url) {
  if (!PORTFOLIO_HOSTS.includes(hostOf(url))) return null;
  const { PORTFOLIO_PLATFORMS } = await portfolioModule();
  for (const [platform, spec] of Object.entries(PORTFOLIO_PLATFORMS)) { const id = spec.page.exec(String(url))?.[1]; if (id) return { platform, id }; }
  return null;
}
// The lead's recorded post, when it holds together and matches its link.
export async function portfolioLead(candidate) {
  const link = await portfolioLink(candidate.link), p = candidate.portfolio;
  return link && (await portfolioModule()).isPortfolioPost(p) && p.platform === link.platform && p.id === link.id ? p : null;
}
const platformNames = { dribbble: 'Dribbble', behance: 'Behance', 'figma-community': 'Figma Community' };
export function buildPortfolioPrompt(candidate, post, image) {
  const name = platformNames[post.platform];
  return `You are screening one piece of design work for Variant Design's design inspiration library. Entries that score in the collect band go live without a person reviewing them.
Read the image at ${image}: the cover ${name} publishes for the post ${candidate.link}, the picture its card would show. The post has more pictures on ${name} that you cannot see; score only what this cover and the maker's own words show, and when a dimension cannot be judged from one picture, give the lower score.
It was posted by ${post.maker} (${post.makerUrl})${post.date ? ` on ${post.date}` : ''}. Its title: ${JSON.stringify(candidate.title ?? '')}
The maker's description: ${JSON.stringify(String(candidate.description ?? '').slice(0, 1500))}
${rubricBlock('design', { still: true, outOfScope: 'not design work its poster made: a photo dump, a UI kit, template, mockup or asset pack for sale or download, a free-resource giveaway, a job post or a "hire me" sheet, or a reupload of someone else\'s work' })}

Card fields: write notes a designer can use. ${noteRule({ elements: 'what the cover shows (objects, materials, type, colour, real copy in quotes), plus what the description says the cover cannot show', focusMax: 450 })} "ai" is true only when the description, title or listed tools say a generative model or tool (Midjourney, Nano Banana, Figma Make, Firefly, Stable Diffusion, an LLM...) made a substantial part of the work; a look alone is not evidence. ${OFFICIAL.post} Do not invent names, claims or tools.

${answerBlock('design', `"name": "<the work's own name>", "tag": "<one of ${PORTFOLIO_TAGS.join(', ')}>", "ai": <true or false>, ${OFFICIAL_FIELD}, ${NOTE_FIELDS}`, { still: true })}`;
}
export function parsePortfolioVerdict(output) {
  const v = parseVerdict(output, PORTFOLIO_TAGS);
  if (!v.accept) return v;
  const raw = JSON.parse(/\{[\s\S]*\}/.exec(String(output))[0]);
  if (typeof raw.ai !== 'boolean') throw new Error('"ai" must be true or false');
  return { ...v, ai: raw.ai };
}
export function portfolioEntryFor(candidate, post, verdict, at) {
  return {
    id: `${post.platform}-${post.id}`, name: verdict.name, category: 'practice', tag: verdict.tag, ...(verdict.official ? { official: true } : madeWith(candidate, candidate.title, candidate.description, candidate.text)), ...(verdict.ai ? { ai: true } : {}), url: candidate.link, source: 'link-only',
    focus: verdict.focus, application: verdict.application, publisher: post.maker, kind: 'portfolio-post', designer: post.maker,
    checkedAt: at.slice(0, 10), addedAt: at, verification: 'public-post', mobile: 'not-tested', portfolio: post, ...(candidate.url && candidate.url !== candidate.link ? { via: candidate.url } : {}),
  };
}
// Downloads the cover to the run's folder so the model can read it.
export async function fetchCover(url, file) {
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36', accept: 'image/*' }, signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`the cover answered HTTP ${res.status}`);
  // The model's image reader goes by the file name, so the file takes the type the CDN answered with.
  const type = (res.headers.get('content-type') ?? '').split(';')[0], ext = { 'image/png': '.png', 'image/jpeg': '.jpg', 'image/webp': '.webp', 'image/gif': '.gif' }[type];
  if (!ext) throw new Error(`the cover is not an image (${type || 'no type'})`);
  await fs.writeFile(`${file}${ext}`, Buffer.from(await res.arrayBuffer()));
  return `${file}${ext}`;
}

// One headless load, the page's first three screens as a single image, with whether the page moved between them.
export async function screenshot(url, dir) {
  return captureScreens(url, path.join(dir, 'site.png'));
}

// Exported so benchmark.mjs screens a site exactly as a weekly run does.
export async function fetchPage(url) {
  const res = await webFetch(url, { headers: { accept: 'text/html' }, signal: AbortSignal.timeout(20000) });
  return { status: res.status, url: res.url, html: res.ok ? await res.text() : '' };
}
// `size` reads the preview image's width and height so the feed can lay its cover out before it loads. `palette` reads the
// capture of a site with no share image; the capture stays in the run's temporary folder and is deleted with it.
const defaults = { page: fetchPage, screenshot, ask: askClaude, size: url => fetchImageSize(url).catch(() => null), cover: fetchCover, fault: coverFault, first: firstScreen, palette: shot => paletteFromFile(typeof shot === 'string' ? shot : shot.file) };

// A capture that still showed only a loader, an intro or a blank page after its one longer wait (site-capture.mjs `loader`) is
// not scored: Unhued (#450) and Benoît Nihant (#467) were rejected on a loader screen. The row stays `pending`, marked
// `needsCapture`, and later runs try it again after the rows that were never tried, the longest-waiting first. The report counts it
// apart ("awaiting recapture"): the site, not the machine, failed, so weekly-guard.mjs does not count it as unread.
export const LOADER_ONLY = 'The capture showed only a loader, an intro or a blank page, even after a longer wait; not scored, left for a later capture';
// The same holds for a capture whose screen below the first still showed only the page's background after its retry
// (site-capture.mjs `blank`): premotio (#487) was rejected 23/45 on two empty grey screens of a scroll-pinned page.
export const BLANK_SCREEN = 'A screen below the first showed only the page background, even after a longer wait and further scrolling; not scored, left for a later capture';
// Why a capture cannot be scored, or null when it can.
export const unscoreable = shot => (shot?.loader === 'stuck' ? LOADER_ONLY : shot?.blank?.length ? BLANK_SCREEN : null);

// A candidate that cannot be read this time (network, Chrome, the model) stays `pending`; only a decision changes it.
export async function run({ inbox: inboxFile = inboxPath, data: dataFile = dataPath, previews: previewsFile = previewsPath, covers = coversDir, limit = 10, dryRun = false, now = new Date(), io = {} } = {}) {
  const dep = { ...defaults, ...io };
  const inbox = JSON.parse(await fs.readFile(inboxFile, 'utf8'));
  let source = await fs.readFile(dataFile, 'utf8');
  const items = readItems(source), today = now.toISOString().slice(0, 10), stamp = now.toISOString();
  const previews = JSON.parse(await fs.readFile(previewsFile, 'utf8')), newPreviews = {};
  const added = [], summary = { accepted: [], rejected: [], kept: [], review: [], recapture: [], covers: [] };
  const queue = inbox.candidates.filter(c => c.status === 'pending' || !c.status).sort((a, b) => Boolean(a.needsCapture) - Boolean(b.needsCapture) || String(a.needsCapture?.at ?? '').localeCompare(String(b.needsCapture?.at ?? ''))).slice(0, limit);
  let marked = 0;
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'threads-publish-'));
  const decide = (candidate, patch) => { inbox.candidates[inbox.candidates.indexOf(candidate)] = review(candidate, patch, today); };
  const reject = (candidate, label, reason) => { decide(candidate, { status: 'rejected', reason }); summary.rejected.push([label, reason]); };
  try {
    for (const candidate of queue) {
      const label = candidate.source ? `${candidate.sourceName}: ${candidate.title}` : candidate.portfolio?.maker && !candidate.username ? `${candidate.portfolio.maker}: ${candidate.title ?? candidate.id}` : `@${candidate.username ?? '?'} ${candidate.id}`;
      try {
        if (!candidate.link || !/^https:\/\//.test(candidate.link)) { reject(candidate, label, 'The lead points to no website; the library collects sites, not posts'); continue; }
        if (await portfolioLink(candidate.link)) {
          const post = await portfolioLead(candidate);
          if (!post) { summary.kept.push([label, 'A portfolio post needs its recorded maker, profile and cover (portfolio) before it can be screened']); continue; }
          const id = `${post.platform}-${post.id}`;
          if ([...items, ...added].some(i => i.id === id)) { reject(candidate, label, `The library already has this post (${id})`); continue; }
          const image = await dep.cover(post.cover.url, path.join(dir, id));
          const scored = await screen(dep.ask, buildPortfolioPrompt(candidate, post, image), dir, 'design', parsePortfolioVerdict, { still: true }), screening = record('design', scored, stamp);
          if (scored.band === 'reject') { decide(candidate, { status: 'rejected', reason: scored.reason, screening }); summary.rejected.push([label, scored.reason]); continue; }
          const entry = portfolioEntryFor(candidate, post, scored.notes, stamp);
          if (scored.band === 'review') { decide(candidate, { status: 'review', reason: scored.reason, draft: entry, screening }); summary.review.push([label, candidate.id, scored, entry.name]); continue; }
          added.push(entry); decide(candidate, { status: 'published', entry: id, screening });
          summary.accepted.push([label, id, tagLine(entry), entry.name, scored]);
          continue;
        }
        if (builderHost(candidate.link)) { reject(candidate, label, `Veto template: ${new URL(candidate.link).hostname} is a site-builder subdomain, a template demo rather than a real brand's site`); continue; }
        const own = siteInLibrary([...items, ...added], candidate.link);
        if (own) { reject(candidate, label, `The library already has this site (${own.id})`); continue; }
        const page = await dep.page(candidate.link);
        if (!page.html) { reject(candidate, label, `The site answered HTTP ${page.status}`); continue; }
        // A site with no share image is screened like any other (until 2026-12-04 it was rejected for that alone) and published
        // with a text card: its name, focus, domain and main colours, never our capture (RFC-008 §6, owner 2026-12-04).
        const meta = parseMeta(page.html, page.url), preview = meta.image ? meta : null;
        if (siteInLibrary([...items, ...added], page.url)) { reject(candidate, label, 'The link redirects to a site the library already has'); continue; }
        const shot = await dep.screenshot(candidate.link, dir);
        const unscored = unscoreable(shot);
        if (unscored) {
          inbox.candidates[inbox.candidates.indexOf(candidate)] = { ...candidate, status: 'pending', needsCapture: { at: stamp, attempts: (candidate.needsCapture?.attempts ?? 0) + 1 } };
          marked++; summary.recapture.push([label, unscored]); continue;
        }
        const prompt = buildPrompt(candidate, meta, shot);
        const scored = await screen(dep.ask, prompt, dir, 'design', parseVerdict), screening = record('design', scored, stamp);
        if (scored.band === 'reject') { decide(candidate, { status: 'rejected', reason: scored.reason, screening }); summary.rejected.push([label, scored.reason]); continue; }
        const id = idFor(candidate.link, new Set([...items, ...added].map(i => i.id)));
        const palette = preview ? null : await dep.palette(shot);
        const entry = entryFor(candidate, scored.notes, id, stamp, palette), fault = preview && await dep.fault(preview.image, shot, dir, dep.ask);
        let card = preview && { ...preview, ...(await dep.size(preview.image) ?? {}), fetchedAt: today };
        // The share image does not open or shows nothing of the page (cover-check.mjs): the first screen the model just read is the cover. A held
        // row keeps only the finding, since the files of this run go nowhere until a card uses them; review-queue.mjs accept says what to run.
        if (fault) {
          const state = scored.band === 'review' ? 'held' : dryRun ? 'planned' : 'captured';
          if (state === 'held') card = { ...card, fault };
          if (state === 'captured') card = await ownCover(id, await dep.first(shot), card, { at: today, dir: covers });
          summary.covers.push([label, id, fault, state]); // only once the files are written
        }
        if (scored.band === 'review') { decide(candidate, { status: 'review', reason: scored.reason, draft: entry, ...(card ? { draftPreview: card } : {}), screening }); summary.review.push([label, candidate.id, scored, entry.name]); continue; }
        added.push(entry); if (card) newPreviews[id] = card;
        decide(candidate, { status: 'published', entry: id, screening });
        summary.accepted.push([label, id, tagLine(entry), entry.name, scored]);
      } catch (error) { summary.kept.push([label, error.message]); }
    }
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
  if (!dryRun && (added.length || summary.rejected.length || summary.review.length || marked)) {
    await fs.writeFile(dataFile, appendItems(source, added));
    if (added.length) await fs.writeFile(previewsFile, `${JSON.stringify({ ...previews, ...newPreviews }, null, 2)}\n`);
    inbox.updatedAt = stamp;
    const temporary = `${inboxFile}.tmp`;
    await fs.writeFile(temporary, `${JSON.stringify(inbox, null, 2)}\n`);
    await fs.rename(temporary, inboxFile);
  }
  return { ...summary, entries: added };
}

// One report format for every source, review band included.
export { report };
const coverStates = { captured: id => `the cover of ${id} is our capture of its first screen`, planned: id => `the cover of ${id} would be our capture of its first screen`, held: id => `if accepted, its cover needs covers.mjs --capture ${id}` };
export const coverLines = covers => covers.map(([label, id, fault, state]) => `▣ ${label}: ${coverStates[state](id)} (share image: ${fault})`).join('\n');

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), at = flag => args[args.indexOf(flag) + 1];
  const limit = args.includes('--limit') ? Number(at('--limit')) : 10;
  if (!Number.isInteger(limit) || limit < 1) { console.error('Usage: threads-publish.mjs [--inbox file] [--limit n] [--dry-run]'); process.exit(2); }
  const result = await run({ limit, dryRun: args.includes('--dry-run'), ...(args.includes('--inbox') ? { inbox: path.resolve(at('--inbox')) } : {}) });
  console.log([report(result), coverLines(result.covers)].filter(Boolean).join('\n'));
}
