#!/usr/bin/env node
// Weekly discovery runs inside Ego Lite's Node runtime. It stores only links and public post metadata;
// x-publish.mjs screens each candidate and writes the bilingual notes; the weekly pull request merges once CI passes.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toolsIn, madeWith, knownTool } from './tool-credits.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const inboxPath = path.resolve(here, '../content/x-post-inbox.json');
const configPath = path.resolve(here, '../content/x-discovery.json');
const dataPath = path.resolve(here, '../src/inspiration-data.ts');

export function parseCount(value) {
  const match = String(value ?? '').match(/([\d,.]+)\s*([KMB])?/i);
  if (!match) return 0;
  const amount = Number(match[1].replace(/,/g, ''));
  return Math.round(amount * ({ k: 1e3, m: 1e6, b: 1e9 }[match[2]?.toLowerCase()] ?? 1));
}

// Search groups live in `website/content/x-discovery.json`. A group has an id, keyword `queries` ({ terms, minLikes,
// required?, tool? }) and `accounts` ({ handle, minLikes }), a window in `days` and, optionally, how many extra `screens` to
// scroll. Groups marked `weekly` run on the schedule; the others run only when named. `minLikes` is per search because
// a small account's best post would never reach a keyword search's floor. The top-level `exclude` is appended to every
// keyword query. A query's `tool` (tool-credits.mjs) keeps only posts that name that AI tool. `skipHandles` ({ handle, reason }) lists accounts that only ever brought reposts or promotion.
// `authors` ({ days, minLikes, list: [{ handle, added, from, why }], declined: [{ handle, reason }] }) are makers who post their own AI creative videos; a run
// reads their recent posts first and lets the keyword searches fill only the slots left (owner, 2026-11-28: keyword searches
// kept finding fan work of existing IP). docs/x-discovery.md says how to add or remove one; x-authors.mjs does it.
const idPattern = /^[a-z0-9][a-z0-9-]*$/, handlePattern = /^[A-Za-z0-9_]{1,15}$/;
const wholeNumber = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
const addedByScript = /\b(filter:videos|min_faves:|since:|until:)/i;

export function validateConfig(config) {
  const fail = message => { throw new Error(`x-discovery.json: ${message}`); };
  if (!Array.isArray(config?.groups) || !config.groups.length) fail('"groups" must be a non-empty list');
  const ids = new Set();
  for (const group of config.groups) {
    const id = group?.id;
    if (typeof id !== 'string' || !idPattern.test(id) || id === 'all') fail(`group id ${JSON.stringify(id)} must be lowercase letters, digits or hyphens, and not "all"`);
    if (ids.has(id)) fail(`group "${id}" is listed twice`);
    ids.add(id);
    if (!wholeNumber(group.days, 1, 90)) fail(`group "${id}" needs "days" from 1 to 90`);
    if (group.screens !== undefined && !wholeNumber(group.screens, 0, 5)) fail(`group "${id}": "screens" must be from 0 to 5`);
    if (group.weekly !== undefined && typeof group.weekly !== 'boolean') fail(`group "${id}": "weekly" must be true or false`);
    const queries = group.queries ?? [], accounts = group.accounts ?? [];
    if (!Array.isArray(queries) || !Array.isArray(accounts) || !(queries.length + accounts.length)) fail(`group "${id}" needs at least one query or account`);
    for (const query of queries) {
      if (typeof query?.terms !== 'string' || !query.terms.trim()) fail(`group "${id}" has a query without "terms"`);
      // The script adds these itself; a second copy in the terms would silently fight the configured values.
      if (addedByScript.test(query.terms)) fail(`group "${id}": leave filter:videos, min_faves:, since: and until: out of "terms" (${query.terms})`);
      if (!wholeNumber(query.minLikes, 1, 1e7)) fail(`group "${id}": "minLikes" must be a positive whole number (${query.terms})`);
      if (query.required !== undefined && typeof query.required !== 'boolean') fail(`group "${id}": "required" must be true or false (${query.terms})`);
      if (!knownTool(query.tool)) fail(`group "${id}": unknown "tool" ${JSON.stringify(query.tool)} (tool-credits.mjs)`);
    }
    const handles = new Set();
    for (const account of accounts) {
      if (typeof account?.handle !== 'string' || !handlePattern.test(account.handle)) fail(`group "${id}" has an invalid handle ${JSON.stringify(account?.handle)}`);
      if (handles.has(account.handle.toLowerCase())) fail(`group "${id}" lists @${account.handle} twice`);
      handles.add(account.handle.toLowerCase());
      if (!wholeNumber(account.minLikes, 1, 1e7)) fail(`group "${id}": @${account.handle} needs a positive whole "minLikes"`);
    }
  }
  if (!config.groups.some(group => group.weekly)) fail('at least one group must be marked "weekly"');
  if (config.groups.some(group => group.id === 'authors')) fail('"authors" is the author list\'s own id; give the group another one');
  if (config.authors !== undefined) {
    const { days, minLikes, list } = config.authors ?? {};
    if (!wholeNumber(days, 1, 90)) fail('"authors.days" must be from 1 to 90');
    if (!wholeNumber(minLikes, 1, 1e7)) fail('"authors.minLikes" must be a positive whole number');
    if (!Array.isArray(list)) fail('"authors.list" must be a list');
    const seen = new Set();
    for (const author of list) {
      if (typeof author?.handle !== 'string' || !handlePattern.test(author.handle)) fail(`authors.list has an invalid handle ${JSON.stringify(author?.handle)}`);
      if (seen.has(author.handle.toLowerCase())) fail(`authors.list has @${author.handle} twice`);
      seen.add(author.handle.toLowerCase());
      for (const field of ['added', 'from', 'why']) if (typeof author[field] !== 'string' || !author[field].trim()) fail(`authors.list: @${author.handle} needs "${field}" (when it was added, how it was found, and why)`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(author.added)) fail(`authors.list: @${author.handle} "added" must be a date like 2026-11-28`);
    }
    // Accounts that were checked and left out, so x-authors.mjs does not suggest them again.
    for (const entry of config.authors.declined ?? []) {
      if (typeof entry?.handle !== 'string' || !handlePattern.test(entry.handle)) fail(`authors.declined has an invalid handle ${JSON.stringify(entry?.handle)}`);
      if (typeof entry.reason !== 'string' || !entry.reason.trim()) fail(`authors.declined: @${entry.handle} needs a "reason"`);
      if (seen.has(entry.handle.toLowerCase())) fail(`@${entry.handle} is both listed and declined`);
    }
  }
  if (config.exclude !== undefined && (typeof config.exclude !== 'string' || addedByScript.test(config.exclude))) fail('"exclude" must be text without filter:videos, min_faves:, since: or until:');
  const skipped = new Set();
  for (const entry of config.skipHandles ?? []) {
    if (typeof entry?.handle !== 'string' || !handlePattern.test(entry.handle)) fail(`skipHandles has an invalid handle ${JSON.stringify(entry?.handle)}`);
    if (typeof entry.reason !== 'string' || !entry.reason.trim()) fail(`skipHandles: @${entry.handle} needs a "reason"`);
    if (skipped.has(entry.handle.toLowerCase())) fail(`skipHandles lists @${entry.handle} twice`);
    skipped.add(entry.handle.toLowerCase());
  }
  return config;
}

export async function readConfig(file = configPath) {
  return validateConfig(JSON.parse(await fs.readFile(file, 'utf8')));
}

const maxQuery = 500;
const searchUrl = query => `https://x.com/search?q=${encodeURIComponent(query)}&src=typed_query&f=top`;

export function makeSearchUrl(terms, date, minLikes) {
  return searchUrl(`${terms} filter:videos min_faves:${minLikes} since:${date}`);
}

export function makeAccountSearchUrl(handle, date, minLikes) {
  return searchUrl(`from:${handle} -filter:replies filter:videos min_faves:${minLikes} since:${date}`);
}

// Listed authors are searched several at a time, `(from:a OR from:b) ...`, each batch as long as X still answers.
export function makeAuthorQuery(handles, date, minLikes) {
  return `(${handles.map(handle => `from:${handle}`).join(' OR ')}) -filter:replies -filter:quote filter:videos min_faves:${minLikes} since:${date}`;
}
export function batchAuthors(handles, date, minLikes, max = maxQuery) {
  const batches = [];
  for (const handle of handles) {
    const last = batches.at(-1);
    if (last && makeAuthorQuery([...last, handle], date, minLikes).length <= max) last.push(handle);
    else batches.push([handle]);
  }
  return batches;
}

const wantedNames = names => (Array.isArray(names) ? names : String(names ?? '').split(',')).map(name => name.trim()).filter(Boolean);

// Which groups a run covers: nothing named means the weekly ones, "all" means every group, otherwise the named ids in config order.
// "authors" names the author list, which is not a group; it runs whenever the weekly groups or "all" do (see includesAuthors).
export function selectGroups(config, names) {
  const wanted = wantedNames(names);
  if (!wanted.length) return config.groups.filter(group => group.weekly);
  if (wanted.includes('all')) return config.groups;
  const unknown = wanted.filter(name => name !== 'authors' && !config.groups.some(group => group.id === name));
  if (unknown.length) throw new Error(`Unknown discovery group: ${unknown.join(', ')}. Known groups: ${config.groups.map(group => group.id).join(', ')}, "authors", or "all".`);
  return config.groups.filter(group => wanted.includes(group.id));
}
export function includesAuthors(config, names) {
  const wanted = wantedNames(names);
  return Boolean(config.authors?.list?.length) && (!wanted.length || wanted.includes('all') || wanted.includes('authors'));
}

// The searches of one run, in order: the author list in batches (kind "authors", group "authors"), then each selected group's
// keyword queries and its accounts. `days` overrides every window. The same search reached through two groups runs once,
// under the first. `inLibrary` (lowercased handles) holds authors the library already has an entry by: x-publish.mjs rejects a
// second video from the same author, so searching them would only fill slots with posts that cannot be published.
export function planSearches(config, { groups, days, now = new Date(), inLibrary = new Set() } = {}) {
  const override = days === undefined || days === '' ? undefined : Number(days);
  if (override !== undefined && !wholeNumber(override, 1, 90)) throw new Error(`--days must be a whole number from 1 to 90, got ${JSON.stringify(days)}.`);
  const searches = [], seen = new Set();
  const sinceFor = window => new Date(now.getTime() - (override ?? window) * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  if (includesAuthors(config, groups)) {
    const { minLikes } = config.authors, since = sinceFor(config.authors.days);
    const handles = config.authors.list.map(author => author.handle).filter(handle => !inLibrary.has(handle.toLowerCase()));
    for (const batch of batchAuthors(handles, since, minLikes)) {
      const query = makeAuthorQuery(batch, since, minLikes);
      if (query.length > maxQuery) throw new Error(`authors: the search for @${batch[0]} alone is ${query.length} characters; X shows nothing past ${maxQuery}.`);
      // Four scrolls, not two: a batch is about twenty makers over 30 days, more posts than two screens show (readRows reads every screen).
      searches.push({ group: 'authors', screens: 4, query, kind: 'authors', label: `${batch.length} listed authors (@${batch[0]}…)`, handles: batch, url: searchUrl(query), minLikes, required: false });
    }
  }
  for (const group of selectGroups(config, groups)) {
    const since = sinceFor(group.days);
    const add = search => {
      if (seen.has(search.url)) return;
      seen.add(search.url);
      const query = new URL(search.url).searchParams.get('q');
      // X's web search shows no results at all for a longer query (a 516-character one failed, 483 worked; 2026-11-23).
      if (query.length > maxQuery) throw new Error(`group "${group.id}": the search for ${search.label} is ${query.length} characters with the exclusions and filters; X shows nothing past ${maxQuery}. Shorten the terms or "exclude".`);
      searches.push({ group: group.id, screens: group.screens ?? 0, query, ...search });
    };
    const exclude = config.exclude?.trim();
    for (const { terms, minLikes, required, tool } of group.queries ?? []) add({ ...(tool ? { tool } : {}), kind: 'query', label: terms, url: makeSearchUrl(exclude ? `${terms.trim()} ${exclude}` : terms.trim(), since, minLikes), minLikes, required: Boolean(required) });
    for (const { handle, minLikes } of group.accounts ?? []) add({ kind: 'account', label: `@${handle}`, handle, url: makeAccountSearchUrl(handle, since, minLikes), minLikes, required: false });
  }
  return searches;
}

// Cheap checks before a candidate costs a model screening. Each pattern is a kind of post x-publish.mjs rejected again and
// again (inbox, 2026-11-16 to 11-22): repo and tool lists, reposts of someone else's video, growth and income posts,
// promotion, and showcases of an AI model (narrowed for the AI-only tab on 2026-11-30, below). A quote post is skipped too: its video is usually the quoted account's.
// Fan work and shots made for someone else's video are out too (owner, 2026-11-26). Only explicit markers are matched, since a bare franchise name
// can sit in an original post ("my OC in a FNAF style"); the screening prompt catches the rest from the frames. After the 2026-11-27 run screened six
// posts and kept none, the markers grew to what those posts and their accounts actually carried: fan tags inside hashtags (#deadlockfanart), fandom
// hashtags (only as hashtags, from rejected posts), "AU", someone else's rig or model, and game-asset or commission sales (#robloxugc, ko-fi shop links).
const aiModels = 'fable|opus|sonnet|claude|gpt|chatgpt|gemini|grok|veo|sora|kling|midjourney|seedance|dreamina|higgsfield|magi|runway|hailuo|pika|wan';
const fandomTags = 'fnaf|hazbinhotel|helluvaboss|alastor|deltarune|undertale|dandysworld|wemmbu|unstableuniverse|dreamsmp|smg4|mrpuzzles|tlok|looneytunes|wileroad|monsterhunter|deadlock|harrypotter|dracomalfoy';
export const SKIP_TEXT = [
  // Chinese and Japanese captions since the CN/JP keyword queries (2026-12-06): "13 个仓库", "20 个免费开源仓库", "30選".
  ['resource list', /\b\d+\s+(?:[\w-]+\s+){0,2}(?:repos?|repositories|tools|skills|prompts|resources|websites|plugins)\b|\bbookmark (?:this|these|it)\b|🧵|\d+\s*个\s*(?:免费|开源|好用|宝藏)*\s*(?:仓库|项目|工具|网站|技能|插件|提示词)|\d+\s*選(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}])/iu],
  ['repo or tool promotion', /\bgithub\b|\brepo\b|\bremotion\b|\bcomfyui\b|\bopen[- ]source\b/i],
  // "This AI animation is giving me goosebumps", "This AI video animation is better than Disney": reactions to someone else's video (dry run 2026-12-06).
  ['repost', /\bthis ai (?:[\w-]+ ){0,2}is (?:giving me goosebumps|better than)\b|\bwho made this\b|\bcredits?\s*(?::|to\b|goes\b)|\bvia\s+@|\bnot mine\b|(?:^|\s)(?:source|🎥|📹)\s*:|\binstagram\s*(?:🎥|📸|story|post|update|live)/iu],
  ['income or growth claim', /\$\s?\d[\d,.]*\s*[km]?\s*(?:\/|per|a|in)\s*(?:month|mo|week|day)\b|\bpassive income\b|\bmake money\b|\bfollowers in \d+\s*(?:days|weeks)\b|月入|印钞机|副業/iu],
  ['promotion', /\blink in bio\b|\buse code\b|\bpre-?order\b|\bkickstarter\b|\bgiveaway\b|\bsponsored\b|#ad\b|\bwishlist\b/i],
  // Short-drama app funnels (keyword test 2026-12-06): serialised dramas posted with a link into DramaBox, NetShort or ReelShort
  // ("link: short.inbeidou.ai/link/netshort/…"), and Chinese 短剧 platform tags. They answer "ai series" and AI短剧 searches daily.
  ['short-drama app funnel', /inbeidou\.ai|\b(?:dramabox|netshort|reelshort|shortmax|flextv|goodshort)\b|(?:红果|禁果|橙果|黄果|成人|爽)短剧|#短剧推荐|完整版\s*[:：]\s*https?/iu],
  // AI-tool promotion (owner, 2026-12-01): five of the eight rejections in #381 were paid campaigns, three of them one Dreamina
  // "Drama Studio" launch. A tool name alone is a maker's credit ("made with Kling", "Made with: @higgsfield") and stays; what is
  // skipped is the campaign's own phrasing: a sign-up pitch, an offer, an affiliate or campaign link, or a tool name next to one.
  ['AI tool promotion', new RegExp([
    String.raw`\bcreate your own\b|\btry (?:it|this)(?: out)? (?:now|here|for free|free)\b|\btry [\w. ]{1,30}?\s*[:：👇→]\s*(?:https?:\/\/|[\w-]+\.(?:com|ai|io|app)\b)|\bsign up (?:now|here|free|for free)\b|\bclaim (?:your|up to \d)`,
    String.raw`\b\d{1,2}\s*%\s*off\b|(?:^|\s)-\d{1,2}\s*%|\bblack friday\b|\bcyber monday\b|\bdiscount (?:code|link)\b|\b\d{1,2}\s*% discount\b|\bpromo code\b|\blimited[- ]time (?:offer|deal)\b|\bsubscribed members\b|\bunlimited (?:ai )?(?:image |video )?generations?\b|\bfree (?:credits|generations|trial)\b`,
    String.raw`\[ad\]|\(ad\)|(?:^|\s)ad:|#(?:sponsored|partner|affiliate)\b|\bpaid partnership\b|\baffiliate\b|\breferral\b|utm_campaign=|[?&](?:fpr|ref|aff|referral|invite)=`,
    String.raw`\bworld['’]?s first ai\b|\byou don['’]?t need (?:a )?(?:production crew|professional|any (?:skills|experience))|\bno (?:professional )?(?:editing )?(?:skills|experience) (?:needed|required)\b`,
    String.raw`\b(?:dreamina|drama studio|higgsfield|globalgpt|glbgpt|capcut|openart)\b[^.!?]{0,60}\b(?:try (?:it|now)|subscribe|offer|deal|unlimited|for free|free (?:credits|generations|trial|plan))\b`,
  ].join('|'), 'iu')],
  ['fan work', new RegExp(String.raw`\bfan[- ]?(?:art|animation|animatic|film|game|remake|made)s?\b|\bfanart\b|#\w*fan(?:art|made|anim|animation|animatic|work|fic)s?\b|#(?:${fandomTags})\b|\boc\s*x\s*canon\b|\bcanon\s*x\s*oc\b`, 'i')],
  // Case-sensitive: "my Undertale AU", "ACTOR AU", #UndertaleAU, but not "shipping to AU" or #artnouveau.
  ['fan work', /#\w*AU\b|(?<!\b(?:to|in|from|across)\s)\bAU\b(?![$\d])/],
  ["someone else's rig or model", /\b(?:rig|model|face animation)s?\s*(?:by|credits?)\b(?!\s*:?\s*(?:me|myself|hand)\b)/i],
  ['asset or commission sale', /#robloxugc\b|\bugc\b|\b(?:animation|asset|emote|model|vfx|sprite)\s+packs?\b|\bemotes?\s+(?:is|are)\s+(?:on sale|out)\b|\bon sale\b|\bavailable (?:now )?on (?:the )?(?:roblox|marketplace|gumroad|itch|booth|fab|ko-?fi|unity asset store|blender ?market|superhive)\b|\b(?:commissions?|comms)\s+(?:are\s+)?open\b|\bopen(?:ed)? for (?:commissions?|comms)\b|ko-?fi\.com\/s\/|gumroad\.com|itch\.io\b/i],
  ['made for someone else', /\b(?:shots?|scenes?|parts?|stuff|bits)\s+(?:i|we)\s+(?:animated|made|did)\s+for\s+(?:@?\w+'s\b|an?\s+client)|\bcommissioned by\b|\bcommission for @/i],
  // Since 2026-11-30 the tab is AI-only, so naming a model ("made with Seedance 2.5") is normal in a maker's credits and no longer
  // skipped on its own. What is skipped is the AI feed's own noise, read from X that day: model showcases and comparisons
  // ("Gemini 4 Argon vs Claude Opus 5.5", "MAGI-2 is the king of animation"), prompt bait ("Prompt in CS👇"), process threads,
  // creator-programme hashtags (#dreaminacpp) and the "this video is literally a masterpiece, made with seedance" template.
  ['AI model showcase or comparison', new RegExp(String.raw`\bearly access to @|\b(?:vs\.?|versus)\s+(?:@?[\w-]+\s+){0,2}[\w-]*\d|\bwhich (?:ai |video )?model\b|\b(?:this )?model (?:cooked|test|comparison)\b|\btesting (?:the new|out the)\b|\b(?:${aiModels})(?:[\s-]+[a-z]+)?[\s-]*[\d.]*\s+(?:is|just|hits|has)\s+(?:insane|crazy|wild|unreal|unfair|here|out|live|now|dropped|released|the king|better|cooked|different)\b`, 'i')],
  ['prompt bait or tutorial', /\bprompts?\s+(?:in|below|👇)|\bprompt in cs\b|\bcomment\s+["'“]?\w+["'”]?\s+(?:and|to|for)\b|\bdm (?:me )?for (?:the )?prompts?\b|\bprompt (?:pack|guide|bundle|library)\b|\bhere'?s how (?:i|we|to)\b|\bhow (?:i|we) made\b|\bstep[- ]by[- ]step\b|\btutorial\b|(?:完整|全部)?提示词(?:在|放|见|已)?(?:评论|下方|置顶|分享|公开)|教程|保姆级|手把手|プロンプト(?:は|を|も)?(?:こちら|リプ|コメント|配布|公開|下に|全文|付き)|のやり方/iu],
  // A video drawn by code says so ("not generative AI", or "動画生成AIは使っていません" next to three.js or JavaScript); the screening rejected three
  // of these as out of scope in the 2026-12-06 dry run. Denying video generation alone is not enough: Midjourney stills animated by hand still count.
  ['no generative AI in the pictures', new RegExp(String.raw`\bnot (?:using )?generative ai\b|生成AIではありません|^(?!.*\b(?:midjourney|niji|flux|gpt[- ]?image|seedream|imagen|nano banana|stable diffusion|dall-?e)\b)(?=.*(?:three\.?js|javascript|\bcode\b|コード|webgl|p5\.js|shader)).*(?:\bno (?:ai )?video generation\b|\bwithout (?:using )?(?:any )?(?:ai )?video[- ]generation\b|\bdidn['’]?t use any (?:ai )?video[- ]generation\b|動画生成AIは使って(?:い)?ません|動画生成(?:AI)?を使わず)`, 'iu')],
  ['creator programme or template post', /#\w+(?:cpp|ambassador)\b|创作者成长计划|创作者计划|\b(?:created|made) with [\w .-]{2,30} on @\w+|\bthis (?:ai )?(?:video|animation|film|short) is (?:literally |absolutely |nothing short of )?(?:a )?masterpiece\b|\bthanks to [@#]?\w+ for (?:giving me )?(?:early )?access\b/iu],
];

// Why a row from the results page is not worth screening, or null. `skipHandles` holds lowercased handles from the config;
// `inLibrary` holds lowercased handles the library already has an entry by (x-publish.mjs would reject them without a look).
export function skipReason(row, skipHandles = new Set(), inLibrary = new Set()) {
  const handle = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\//.exec(row.url ?? '')?.[1]?.toLowerCase();
  if (handle && skipHandles.has(handle)) return 'skipped account';
  if (handle && inLibrary.has(handle)) return 'author already in the library';
  if (row.quote) return 'quote post';
  // X breaks the text at every mention and link ("on \n@GlbGPT"), so line breaks are read as spaces.
  const text = String(row.text ?? '').replace(/\s+/g, ' ');
  return SKIP_TEXT.find(([, pattern]) => pattern.test(text))?.[0] ?? null;
}

// `options.handle` (or `options.handles`, for an author batch) keeps only those accounts' own posts (an account search can
// show others' reposts) and marks them as watched; x-publish.mjs screens watched candidates first. `options.group` records
// which configured group found the post.
export function extractCandidates(rows, capturedAt, query, { minLikes = 100, handle, handles, group } = {}) {
  const only = handles ? new Set(handles.map(h => h.toLowerCase())) : handle ? new Set([handle.toLowerCase()]) : null;
  const byId = new Map();
  for (const row of rows) {
    const match = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{5,25})/.exec(row.url ?? '');
    const likes = parseCount(row.metrics?.match(/([\d,.]+\s*[KMB]?)\s*likes?/i)?.[1]);
    if (!match || likes < minLikes) continue;
    const [, handle, id] = match;
    if (only && !only.has(handle.toLowerCase())) continue;
    byId.set(id, {
      id, url: `https://x.com/${handle}/status/${id}`, handle,
      author: String(row.author ?? '').trim(), publishedAt: row.publishedAt || null,
      likes, views: parseCount(row.metrics?.match(/([\d,.]+\s*[KMB]?)\s*views?/i)?.[1]),
      capturedAt, query, status: 'pending', ...(only ? { watched: true } : {}), ...(group ? { group } : {}), ...madeWith(null, row.text),
    });
  }
  return [...byId.values()];
}

async function readInbox(file) {
  try {
    const parsed = JSON.parse(await fs.readFile(file, 'utf8'));
    return Array.isArray(parsed.candidates) ? parsed : { candidates: [] };
  } catch (error) {
    if (error.code === 'ENOENT') return { candidates: [] };
    throw error;
  }
}

// X keeps only the posts near the viewport in the page (a virtualised timeline), so the rows are read after every scroll and
// merged by link: read once at the end, a four-screen author batch had already dropped its top posts (dry run 2026-12-06).
function articleRows() {
  return [...document.querySelectorAll('article')].map(article => {
    const status = [...article.querySelectorAll('a[href*="/status/"]')]
      .map(a => a.href.split(/[?#]/)[0]).find(href => /\/status\/\d+$/.test(href));
    const group = article.querySelector('[role="group"]');
    const author = article.querySelector('[data-testid="User-Name"]')?.innerText ?? '';
    const publishedAt = article.querySelector('time')?.getAttribute('datetime') ?? '';
    // The text is read for skipReason only and is not stored. A second author name inside the article is a quoted post.
    const text = article.querySelector('[data-testid="tweetText"]')?.innerText ?? '';
    const quote = article.querySelectorAll('[data-testid="User-Name"]').length > 1;
    return status ? { url: status, metrics: group?.getAttribute('aria-label') ?? '', author, publishedAt, text, quote } : null;
  }).filter(Boolean);
}

export function mergeRows(rows, more) {
  const seen = new Set(rows.map(row => row.url));
  return rows.concat(more.filter(row => !seen.has(row.url) && seen.add(row.url)));
}

export async function readRows(page, url, screens = 0) {
  await page.goto(url);
  await page.waitForSelector('article', { timeout: 20000 });
  let rows = await page.evaluate(articleRows);
  for (let i = 0; i < screens; i++) {
    await page.evaluate(() => window.scrollBy(0, window.innerHeight * 2));
    await new Promise(resolve => setTimeout(resolve, 1800));
    rows = mergeRows(rows, await page.evaluate(articleRows));
  }
  return rows;
}

// One new post per author, the one with the most likes: x-publish.mjs takes one video per author, so a second post by the
// same maker would only use up a slot (an author batch on 2026-11-28 returned four posts by one account). Posts already
// in the inbox are left alone.
export function onePerAuthor(found, known) {
  const best = new Map();
  for (const candidate of found) {
    if (known.has(candidate.id)) continue;
    const key = candidate.handle.toLowerCase(), seen = best.get(key);
    if (!seen || candidate.likes > seen.likes) best.set(key, candidate);
  }
  const kept = new Set([...best.values()].map(candidate => candidate.id));
  return found.filter(candidate => known.has(candidate.id) || kept.has(candidate.id));
}

// Keyword candidates only fill the slots the listed authors left: the `slots` new ones with the most likes are kept; posts
// already in the inbox are kept too, since they add nothing new.
export function fillSlots(found, known, slots) {
  const seen = new Set(), fresh = [];
  for (const candidate of found) {
    if (known.has(candidate.id) || seen.has(candidate.id)) continue;
    seen.add(candidate.id);
    fresh.push(candidate);
  }
  const kept = new Set(fresh.sort((a, b) => b.likes - a.likes).slice(0, Math.max(0, slots)).map(candidate => candidate.id));
  return { kept: found.filter(candidate => known.has(candidate.id) || kept.has(candidate.id)), dropped: fresh.length - kept.size };
}

// Rejections from a run that opened no pull request are kept in a file outside the repository (run-x-weekly.sh), so the next
// run does not screen the same posts again. They are added back into the inbox: a missing or still pending row takes the
// carried decision; a row master already decided is left as it is.
export function applyCarried(candidates, carried) {
  const byId = new Map(candidates.map(item => [item.id, item]));
  let applied = 0;
  for (const row of carried) {
    if (!row?.id || row.status !== 'rejected') continue;
    const current = byId.get(row.id);
    if (current && current.status && current.status !== 'pending') continue;
    byId.set(row.id, row);
    applied++;
  }
  const list = [...byId.values()].sort((a, b) => b.capturedAt.localeCompare(a.capturedAt) || a.id.localeCompare(b.id));
  return { candidates: list, applied };
}

// Adds what a run found to the inbox without touching candidates already there (they may be reviewed), and counts per group.
export function mergeCandidates(existing, found) {
  const byId = new Map(existing.map(item => [item.id, item]));
  const fresh = new Set(), groups = new Map();
  const count = group => groups.get(group) ?? groups.set(group, { qualifying: 0, added: 0 }).get(group);
  for (const candidate of found) {
    if (fresh.has(candidate.id)) continue;
    const known = byId.has(candidate.id);
    if (!known) byId.set(candidate.id, candidate);
    fresh.add(candidate.id);
    const tally = count(candidate.group ?? 'ungrouped');
    tally.qualifying++;
    if (!known) tally.added++;
  }
  const candidates = [...byId.values()].sort((a, b) => b.capturedAt.localeCompare(a.capturedAt) || a.id.localeCompare(b.id));
  return { candidates, groups, qualifying: fresh.size, added: [...groups.values()].reduce((sum, tally) => sum + tally.added, 0) };
}

// Which Ego Lite profile the run opens its task space in. Without one, Ego Lite picked a profile that was not logged in to X
// (2026-12-06: the 10:00 run read no posts while the default profile was logged in), so the run names it: `wanted` (a profile
// id such as "Profile 1", or its exact name) or else the profile Ego Lite marks as default. `list` is what profiles() returns.
export function pickProfile(list, wanted) {
  if (!Array.isArray(list) || !list.length) {
    if (wanted) throw new Error(`No Ego Lite profile "${wanted}": Ego Lite listed no profiles.`);
    return undefined;
  }
  if (wanted) {
    const found = list.find(profile => profile.id === wanted) ?? list.find(profile => profile.name === wanted);
    if (!found) throw new Error(`No Ego Lite profile "${wanted}". Profiles: ${list.map(profile => `${profile.id} (${profile.name || 'no name'})`).join(', ')}.`);
    return found.id;
  }
  return list.find(profile => profile.isDefault)?.id;
}

const noPosts = 'X returned no readable posts; the inbox was left unchanged. Open x.com in Ego Lite first and check that it is still logged in.';

// Lowercased handles the library already has an entry by; x-publish.mjs collects one video per author.
export async function libraryHandles(file = dataPath) {
  const { readItems } = await import('./x-publish.mjs');
  return new Set(readItems(await fs.readFile(file, 'utf8')).map(item => item.post?.handle?.toLowerCase()).filter(Boolean));
}

// `groups` is a comma-separated list of group ids, "authors" or "all"; empty means the author list and the groups marked weekly.
// `days` overrides each window. `limit` is how many new candidates the run aims for, the number x-publish.mjs screens:
// listed authors come first and the keyword searches only fill what is left. `config`, `inbox`, `data` and `pause`
// (milliseconds between searches) are there for the tests. `profile` names the Ego Lite profile (see pickProfile).
export async function run({ groups, days, limit = 20, profile, config = configPath, inbox: inboxFile = inboxPath, data = dataPath, pause = 3000 } = {}) {
  const now = new Date();
  const capturedAt = now.toISOString();
  const settings = await readConfig(config);
  const inLibrary = await libraryHandles(data);
  const searches = planSearches(settings, { groups, days, now, inLibrary });
  const listedInLibrary = includesAuthors(settings, groups) ? settings.authors.list.filter(author => inLibrary.has(author.handle.toLowerCase())).length : 0;
  const skipHandles = new Set((settings.skipHandles ?? []).map(entry => entry.handle.toLowerCase()));
  const inbox = await readInbox(inboxFile);
  const known = new Set(inbox.candidates.map(candidate => candidate.id));
  const slots = Number(limit);
  if (!wholeNumber(slots, 1, 1000)) throw new Error(`--limit must be a whole number from 1 to 1000, got ${JSON.stringify(limit)}.`);
  const skipped = new Map();
  const profileId = pickProfile(typeof profiles === 'function' ? await profiles() : [], profile);
  const task = await taskSpace(`X AI creative video discovery ${capturedAt.replace(/[:.]/g, '-')}`, ...(profileId ? [{ profileId }] : []));
  const page = task.page('p1');

  // A search marked `required` must read posts, or the run stops and the inbox is left unchanged. For any other search,
  // nothing in the window and a page X would not show look the same, so a miss is counted, not treated as an error.
  const quiet = new Map();
  let fromAuthors = [], fromKeywords = [], read = 0, ran = 0, left = slots;
  for (const search of searches) {
    // Listed authors run first; once their new posts fill the run, the keyword searches are not needed.
    if (search.kind !== 'authors' && left <= 0) break;
    if (ran++) await new Promise(resolve => setTimeout(resolve, pause));
    // X sometimes leaves a results page empty partway through a run, and the same search reads fine a minute later
    // (2026-11-23: three of five searches timed out in one run and returned posts when tried again), so a timeout gets one retry.
    let rows = [];
    try { rows = await readRows(page, search.url, search.screens); } catch {
      await new Promise(resolve => setTimeout(resolve, pause * 5));
      try { rows = await readRows(page, search.url, search.screens); } catch (error) { if (search.required) throw new Error(`${noPosts} (${error.message})`); }
    }
    if (search.required && !rows.length) throw new Error(noPosts);
    read += rows.length;
    const kept = rows.filter(row => {
      const reason = skipReason(row, skipHandles, inLibrary);
      if (!reason && search.tool && !toolsIn(row.text).includes(search.tool)) { skipped.set('other use of a tool name', (skipped.get('other use of a tool name') ?? new Set()).add(row.url)); return false; }
      if (reason) skipped.set(reason, (skipped.get(reason) ?? new Set()).add(row.url));
      return !reason;
    });
    const own = extractCandidates(kept, capturedAt, search.query, { minLikes: search.minLikes, handle: search.handle, handles: search.handles, group: search.group });
    const fresh = list => new Set(list.filter(candidate => !known.has(candidate.id)).map(candidate => candidate.handle.toLowerCase())).size;
    if (!own.length) quiet.set(search.group, [...(quiet.get(search.group) ?? []), search.label]);
    if (search.kind === 'authors') {
      fromAuthors = fromAuthors.concat(own);
      left = slots - fresh(fromAuthors);
    } else {
      fromKeywords = fromKeywords.concat(own);
      left = slots - fresh([...fromAuthors, ...fromKeywords]);
    }
  }
  if (!read) throw new Error(noPosts);

  fromAuthors = onePerAuthor(fromAuthors, known);
  const authorNew = new Set(fromAuthors.filter(candidate => !known.has(candidate.id)).map(candidate => candidate.id));
  const authorHandles = new Set(fromAuthors.map(candidate => candidate.handle.toLowerCase()));
  const keywordOnly = onePerAuthor(fromKeywords.filter(candidate => !authorNew.has(candidate.id) && (known.has(candidate.id) || !authorHandles.has(candidate.handle.toLowerCase()))), known);
  const fill = fillSlots(keywordOnly, known, slots - authorNew.size);
  const merged = mergeCandidates(inbox.candidates, [...fromAuthors, ...fill.kept]);
  await task.finish({ keep: [] });
  const skippedSearches = searches.length - ran;
  console.log(`X AI creative video discovery: ${merged.qualifying} qualifying posts, ${merged.added} new (${authorNew.size} from listed authors, ${merged.added - authorNew.size} from keyword searches), from ${ran} searches${skippedSearches ? `; ${skippedSearches} keyword searches not needed` : ''}`);
  if (listedInLibrary) console.log(`  ${listedInLibrary} listed authors already have an entry in the library and were not searched (one video per author)`);
  for (const group of new Set(searches.map(search => search.group))) {
    const tally = merged.groups.get(group) ?? { qualifying: 0, added: 0 }, misses = quiet.get(group) ?? [];
    const total = searches.filter(search => search.group === group).length;
    console.log(`  ${group}: ${tally.qualifying} qualifying, ${tally.added} new; ${misses.length}/${total} searches gave nothing (${misses.join('; ') || 'none'})`);
  }
  if (fill.dropped) console.log(`  ${fill.dropped} new keyword posts left out: the run already has ${slots} new candidates`);
  if (skipped.size) console.log(`  skipped before screening: ${[...skipped].map(([reason, urls]) => `${urls.size} ${reason}`).join(', ')}`);
  // A run that found nothing new leaves the inbox file alone, so the daily job sees no change and opens no pull request.
  if (!merged.added) { console.log(`  nothing new; ${inboxFile} left unchanged`); return merged; }
  const output = {
    updatedAt: capturedAt,
    source: 'Ego Lite on X search',
    reviewPolicy: 'Candidates reach the library only through x-publish.mjs, which reads video frames and writes bilingual notes into a pull request that merges itself once CI passes; nobody reviews entries one by one.',
    candidates: merged.candidates,
  };
  const temporary = `${inboxFile}.tmp`;
  await fs.writeFile(temporary, `${JSON.stringify(output, null, 2)}\n`);
  await fs.rename(temporary, inboxFile);
  console.log(`  written to ${inboxFile}`);
  return merged;
}

// Carried rejections (see applyCarried): `--carry-save FILE` adds the inbox's rejections to FILE, `--carry-load FILE` puts
// FILE's rejections back into the inbox. run-x-weekly.sh uses both; neither needs a browser.
export async function saveCarried(file, inboxFile = inboxPath) {
  const inbox = await readInbox(inboxFile);
  const old = await readInbox(file);
  const merged = applyCarried(old.candidates, inbox.candidates.filter(row => row.status === 'rejected'));
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, `${JSON.stringify({ candidates: merged.candidates }, null, 2)}\n`);
  return merged.candidates.length;
}
export async function loadCarried(file, inboxFile = inboxPath) {
  const carried = await readInbox(file);
  if (!carried.candidates.length) return 0;
  const inbox = JSON.parse(await fs.readFile(inboxFile, 'utf8'));
  const merged = applyCarried(inbox.candidates, carried.candidates);
  if (!merged.applied) return 0;
  await fs.writeFile(inboxFile, `${JSON.stringify({ ...inbox, candidates: merged.candidates }, null, 2)}\n`);
  return merged.applied;
}

// `node website/scripts/x-discovery.mjs --plan [--groups a,b|all] [--days n]` lists the searches a run would make, without a browser.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), value = flag => args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined;
  try {
    if (value('--carry-save')) { console.log(`Carried rejections: ${await saveCarried(value('--carry-save'))} in ${value('--carry-save')}`); process.exit(0); }
    if (value('--carry-load')) { console.log(`Carried rejections put back into the inbox: ${await loadCarried(value('--carry-load'))}`); process.exit(0); }
    if (!args.includes('--plan')) {
      console.error('Usage: node website/scripts/x-discovery.mjs --plan [--groups a,b|authors|all] [--days n] | --carry-save FILE | --carry-load FILE\nA real run needs Ego Lite: website/scripts/run-x-discovery.sh [--groups a,b|authors|all] [--days n] [--limit n]');
      process.exit(2);
    }
    const config = await readConfig();
    const inLibrary = await libraryHandles();
    console.log(`Groups: ${includesAuthors(config) ? `authors (${config.authors.list.length} listed, ${config.authors.list.filter(a => inLibrary.has(a.handle.toLowerCase())).length} already in the library), ` : ''}${config.groups.map(group => `${group.id}${group.weekly ? ' (weekly)' : ''}`).join(', ')}`);
    for (const search of planSearches(config, { groups: value('--groups'), days: value('--days'), inLibrary })) console.log(`${search.group}\t${search.query}`);
  } catch (error) { console.error(error.message); process.exit(1); }
}
