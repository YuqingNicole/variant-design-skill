import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewLine, RUBRICS, CALIBRATION, VETOES, bandFor, parseScreening, rubricBlock, answerBlock, builderHost, reviewLines, record, NOT_PROMO, PROMO_DESIGN, PROMO_VIDEO, NOT_ORIGINAL, NOT_AI, STILL_INPUT, PRODUCT_INPUT, rubricFor, vetoesFor, noteRule, NOTE_FIELDS, NOTE_LABELS, CHINESE_VIDEO, FILMED, mostlyChinese, holdChineseText, VIDEOS_TAB_TAGS, onVideosTab } from './screening-rubric.mjs';

const answer = (scores, extra = {}) => JSON.stringify({ vetoes: [], scores: Object.fromEntries(Object.entries(scores).map(([k, n]) => [k, { score: n, reason: `${k} line` }])), ...extra });
const notes = json => { const v = JSON.parse(json); if (!v.name) throw new Error('"name" must be 1–60 characters'); return { name: v.name }; };

test('the rubrics match the owner-approved standard: weights, maxima, bands (from the owner\'s decisions, 2026-12-26) and floors', () => {
  for (const [kind, max] of [['design', 45], ['product', 45], ['video', 40]]) assert.equal(RUBRICS[kind].dims.reduce((n, d) => n + 5 * d.weight, 0), max, kind);
  // docs/research/2026-12-26-screening-thresholds.md: a change here needs a benchmark run behind it.
  assert.deepEqual(['design', 'product', 'video'].map(k => [RUBRICS[k].review, RUBRICS[k].accept]), [[32, 34], [33, 36], [29, 32]]);
  assert.deepEqual([reviewLine('design'), reviewLine('design', true), reviewLine('product', true), reviewLine('video', true)], [32, 30, 33, 29]);
  assert.deepEqual(Object.keys(RUBRICS.design.floors), ['concept', 'craft', 'originality']);
  assert.deepEqual(Object.keys(RUBRICS.video.floors), ['idea', 'completeness']);
});

test('the bands are computed in code at the edges, floors reject, and vetoes win', () => {
  const v = (idea, completeness, craft, originality, shareability) => ({ idea, completeness, craft, originality, shareability });
  assert.equal(bandFor('video', v(4, 4, 4, 4, 4)).band, 'accept');           // 32
  assert.equal(bandFor('video', v(4, 4, 4, 4, 3)).band, 'review');           // 31
  assert.equal(bandFor('video', v(4, 4, 4, 3, 2)).band, 'review');           // 29
  assert.equal(bandFor('video', v(4, 4, 3, 3, 3)).band, 'reject');           // 28
  assert.deepEqual(bandFor('video', v(2, 5, 5, 5, 5)).below, ['idea']);      // 34, but idea is under its floor
  assert.equal(bandFor('video', v(2, 5, 5, 5, 5)).band, 'reject');
  assert.equal(bandFor('video', v(5, 5, 5, 5, 5), { vetoes: ['fan-work'] }).band, 'reject');
  const d = (concept, craft, originality, hierarchy, consistency, learnability) => ({ concept, craft, originality, hierarchy, consistency, learnability });
  assert.equal(bandFor('design', d(4, 4, 4, 4, 3, 3)).total, 34); assert.equal(bandFor('design', d(4, 4, 4, 4, 3, 3)).band, 'accept');
  assert.equal(bandFor('design', d(4, 4, 4, 3, 3, 3)).band, 'review');       // 33
  assert.equal(bandFor('design', d(4, 4, 3, 4, 3, 3)).band, 'review');       // 32
  assert.equal(bandFor('design', d(4, 4, 3, 3, 3, 3)).band, 'reject');       // 31
  // One still cover (a portfolio post) reaches a person from 30, and is accepted at the same 34.
  assert.deepEqual([d(4, 4, 3, 3, 3, 2), d(4, 3, 3, 3, 3, 3), d(4, 4, 4, 4, 3, 3)].map(x => bandFor('design', x, { still: true }).band), ['review', 'reject', 'accept']);   // 30, 29, 34
  assert.equal(bandFor('design', d(5, 5, 2, 5, 5, 5)).band, 'reject');       // originality under its floor
  // A brand scores extensibility in place of hierarchy.
  assert.equal(bandFor('design', { concept: 4, craft: 5, originality: 4, extensibility: 4, consistency: 4, learnability: 3 }).total, 37);
});

test('an AI-generated video with no visible human choices is held for review at most', () => {
  const top = { idea: 5, completeness: 5, craft: 5, originality: 5, shareability: 5 };
  assert.equal(bandFor('video', top, { ai: { generated: true, humanChoices: false } }).band, 'review');
  assert.equal(bandFor('video', top, { ai: { generated: true, humanChoices: true } }).band, 'accept');
  // The Videos tab is AI-only (owner, 2026-11-30): a piece that is not AI-made is out of scope before any score counts.
  assert.deepEqual([bandFor('video', top, { ai: { generated: false } }).band, bandFor('video', top, { ai: { generated: false } }).outOfScope], ['reject', true]);
  const r = parseScreening(answer(top, { ai: true, name: 'Pirates' }), 'video', notes);
  assert.deepEqual([r.band, r.capped, r.ai], ['review', true, { generated: true, humanChoices: false }]);
  assert.match(r.reason, /AI-generated with no visible human choices/);
});

test('the calibration items land in the bands the standard gives them', () => {
  const totals = { 'Linear Pricing (plan columns and comparison table)': 37, 'Linear · Projects (a docs page on creating a project)': 36, 'Screen Studio (an editor shown playing on its own homepage)': 39, 'Raycast Pricing': 39,
    "jeetnirnejak's booking date range picker (UI detail, video frames)": 36, "samselikoff's one spinner for buttons, inputs and text (UI detail, video frames)": 34,
    'A download button that morphs into a progress bar with percent and time left (UI detail, video frames)': 26, 'A nurse-station dashboard sidebar that drags wider or collapses to an icon rail, on synthetic data (UI detail, video frames)': 26,
    "Mimo's one scene in four tools (motion design video)": 38, "Ayush Soni's Second identity (brand)": 37, 'AI felt-look pirate short': 28,
    "Jamey Gannon's logo explorations for an AI start-up, made in Midjourney and Figma (image post)": 35, "Dari_Designs' bloom face-serum packaging, Midjourney + Photoshop + Nano Banana (image post)": 36, 'Truly Type (type foundry site)': 34,
    "Andrew Salter's JAILBIRD: prison through a chicken's eyes (AI short)": 33, "Kurt Loy's Ziela: superhuman reflexes, ordinary lunch problems (AI short)": 32, "niceaunties' Nice Shower: a jelly-faced bathroom (AI short)": 31 };
  // Every scored video example is AI-made, and the human-made crosswalk that used to be an accept is now an out-of-scope example.
  for (const c of CALIBRATION.video.filter(c => c.scores)) assert.equal(c.ai?.generated, true, c.name);
  assert.ok(CALIBRATION.video.some(c => c.vetoes?.includes('out-of-scope') && /crosswalk/.test(c.name)));
  for (const [kind, items] of Object.entries(CALIBRATION)) for (const c of items) {
    const r = bandFor(kind, c.scores ?? {}, { vetoes: c.vetoes ?? [], ai: c.ai });
    assert.equal(r.band, c.band, c.name);
    if (c.scores) assert.equal(r.total, totals[c.name], c.name);
  }
});

// Profile-type material is no longer collected (owner, 2026-12-30), whichever source found it.
test('a profile or portfolio is vetoed on every rubric, and the rejected list says so in plain words', () => {
  for (const kind of ['design', 'product', 'video']) {
    const r = parseScreening('{"vetoes": ["profile"], "reason": "A designer\'s personal site."}', kind, notes);
    assert.deepEqual([r.band, r.vetoes, r.reason], ['reject', ['profile'], "Veto profile / portfolio: A designer's personal site."]);
    assert.match(rubricBlock(kind, { outOfScope: 'x' }), /- profile: the main subject[^\n]*Not this veto: the homepage of a studio or agency/);
  }
  assert.equal(CALIBRATION.design.filter(c => c.vetoes?.includes('profile')).length, 2);
});

test('parseScreening checks every dimension, the veto codes and the reasons, and asks for card notes only when not rejected', () => {
  const ok = { idea: 5, completeness: 4, craft: 4, originality: 4, shareability: 4 };
  const r = parseScreening(`Here: ${answer(ok, { ai: true, humanChoices: true, name: 'Stairs' })}`, 'video', notes);
  assert.deepEqual([r.band, r.total, r.notes.name, r.scores.idea.reason], ['accept', 34, 'Stairs', 'idea line']);
  assert.match(r.reason, /^Score 34\/40 → accept\. Weakest: completeness 4/);
  // A rejection by score needs no card; a review does.
  assert.equal(parseScreening(answer({ ...ok, idea: 1 }, { ai: true, humanChoices: true }), 'video', notes).band, 'reject');
  assert.throws(() => parseScreening(answer({ idea: 4, completeness: 3, craft: 4, originality: 4, shareability: 3 }, { ai: true, humanChoices: true }), 'video', notes), /"name"/);
  // The scope gate: "ai": false is an out-of-scope rejection, whatever the scores, with no scores or card needed.
  const human = parseScreening(answer(ok, { ai: false, name: 'Stairs' }), 'video', notes);
  assert.deepEqual([human.band, human.vetoes, human.total, human.ai], ['reject', ['out-of-scope'], null, { generated: false }]);
  assert.match(human.reason, /^Veto out-of-scope: not AI-made/);
  assert.equal(parseScreening('{"vetoes": [], "ai": false}', 'video', notes).band, 'reject');
  const vetoed = parseScreening('{"vetoes": ["fan-work"], "reason": "Sonic and Tails."}', 'video', notes);
  assert.deepEqual([vetoed.band, vetoed.reason, vetoed.total], ['reject', 'Veto fan-work: Sonic and Tails.', null]);
  for (const bad of [
    '', '{"accept": true}', '{"vetoes": ["template"], "reason": "x"}', '{"vetoes": ["fan-work"]}',
    answer({ ...ok, idea: 6 }, { ai: true }), answer({ ...ok, idea: 4.5 }, { ai: true }),
    answer({ idea: 5, completeness: 4, craft: 4, originality: 4 }, { ai: true }), answer(ok, {}),
    JSON.stringify({ vetoes: [], scores: { ...Object.fromEntries(Object.keys(ok).map(k => [k, { score: 4, reason: '' }])) }, ai: true }),
  ]) assert.throws(() => parseScreening(bad, 'video', notes), undefined, bad);
  // `template` is a design veto, `fan-work` a video one.
  assert.equal(parseScreening('{"vetoes": ["template"], "reason": "A builder demo."}', 'design', notes).band, 'reject');
  assert.throws(() => parseScreening('{"vetoes": ["fan-work"], "reason": "x"}', 'design', notes), /unknown veto fan-work/);
});

test('the prompt blocks name every veto for their kind, the scale, the thresholds and the answer shape', () => {
  const design = rubricBlock('design', { outOfScope: 'NOT A SITE' }), video = rubricBlock('video', { outOfScope: 'NOT A VIDEO' });
  // A code can have one text per kind (promo), so a code is expected in a prompt when any of its entries covers that kind.
  const covers = (code, kind) => VETOES.some(x => x.code === code && x.kinds.includes(kind));
  for (const v of VETOES.map(x => ({ code: x.code, kinds: ['design', 'video'].filter(k => covers(x.code, k)) }))) {
    if (v.kinds.includes('design')) assert.match(design, new RegExp(`- ${v.code}: `)); else assert.doesNotMatch(design, new RegExp(`- ${v.code}: `));
    if (v.kinds.includes('video')) assert.match(video, new RegExp(`- ${v.code}: `)); else assert.doesNotMatch(video, new RegExp(`- ${v.code}: `));
  }
  assert.match(design, /out-of-scope: NOT A SITE/); assert.match(video, /humanChoices/); assert.doesNotMatch(design, /humanChoices/);
  assert.match(video, /collects AI-made video only[^\n]*"ai": false is rejected as out of scope/); assert.doesNotMatch(design, /AI-made video only/);
  assert.match(video, /model comparison \("X vs Y"/); assert.match(video, /prompt bait/);
  assert.match(design, /when you are unsure, give the lower score/);
  assert.match(answerBlock('design', '"name": "<n>"'), /"learnability": \{"score": <1-5>, "reason": "<one line>"\}\}, "name": "<n>"\}/);
});

test('site-builder subdomains are caught by host, real domains are not', () => {
  assert.equal(builderHost('https://snapa.sites.uprock.pro/'), 'uprock.pro');
  assert.equal(builderHost('https://studio.framer.website/work'), 'framer.website');
  assert.equal(builderHost('https://framer.com/'), null); assert.equal(builderHost('https://glebich.com/'), null); assert.equal(builderHost('not a url'), null);
});

test('the review section lists one line per candidate, and the inbox record keeps the scores', () => {
  const s = parseScreening(answer({ idea: 4, completeness: 3, craft: 4, originality: 4, shareability: 3 }, { ai: true, humanChoices: true, name: 'Test' }), 'video', notes);
  assert.deepEqual(reviewLines([]), []);
  const lines = reviewLines([['@a 1', '1', s, 'Test']]);
  assert.match(lines[1], /Held for review \(1\)/); assert.match(lines[2], /^~ 1 29\/40 Test \(@a 1\)\. Score 29\/40 → review/);
  assert.deepEqual(Object.keys(record('video', s, 'T')), ['rubric', 'band', 'total', 'max', 'vetoes', 'scores', 'ai', 'at']);
});

test('the shock veto counts suggestive framing and innuendo without nudity (Fishbowl Spartacus, owner takedown 2026-11-30)', () => {
  const video = rubricBlock('video', { outOfScope: 'X' });
  assert.match(video, /- shock: sexual or suggestive.*innuendo without any nudity.*keep swinging boy/);
});

// Real post texts from the 2026-12-03 library run (docs/research/2026-12-03-library-scores.md). `promo: false` are the owner's false
// positives (crediting or explaining the AI in one's own work); `promo: true` are launches, ads and bait. Each quote is verbatim from
// the post and must sit in the matching part of the veto text, so the model sees the real case on the right side of the line.
const POSTS = [
  { id: 'x-designerdaniyel-414535', promo: false, quote: 'Made with Claude (opus 5.5)', text: 'Really happy with how my portfolio turned out.  \n\nIf it can be imagined, it can be built just by describing it. Made with Claude (opus 5.5)' },
  { id: 'x-gizakdag-914922-02', promo: false, quote: 'Branding: Opus 5.5', text: "Branding explorations with the latest AI models. As a brand designer, I was curious to see how far they've come. Thoughts?\n\nBloomhead\nLogo: Midjourney V8.2\nBranding: Opus 5.5" },
  { id: 'x-lexnlin-238295', promo: false, quote: 'Claude logo animation made with Fable 5.2 high', text: 'Claude logo animation made with Fable 5.2 high' },
  { id: 'x-oluwaphilemon1-018438', promo: false, quote: 'How I built with Claude 👇', text: 'How I built with Claude 👇\n\nPrompt: "Design an agency site where services are presented as supermarket product packaging in 3D"\n\nUse Three.js with WebGL to render all products in real time in the browser\n\nUse Blender to model the packaging then export as GLTF to load in Three.js' },
  { id: 'x-jaimintf-959134', promo: false, quote: 'prompt & artifact example ↓', text: 'people overcomplicate designing apps.\n\n> give claude references\n> ask it for 10 inspired designs\n> tell it to present it in an artifact\n> choose the winner\n\nprompt & artifact example ↓' },
  { id: 'x-hayashimon1-406859', promo: false, quote: 'すべてプロンプトだけで構築してみました', text: 'Claude Opus 5.5への指示でBlenderで雰囲気あるコインランドリーの3DCGを作成しました。\nBlenderを手動で操作することなく、すべてプロンプトだけで構築してみました。\n基本的な制作の流れはリプで⬇️' },
  { id: 'x-nono_ai_archive-286698', promo: false, quote: '클로드에게 인터랙션 디자인 맡겨봤습니다', text: 'Opus 5.5\n\n1. 모바일 ui 인터랙션\n2. 레이아웃 디자인 제작 영상\n\n잉여디자인 주고 \n클로드에게 인터랙션 디자인 맡겨봤습니다.' },
  { id: 'x-aura_uniiiii-234774', promo: false, quote: '下面用同一个场景展示四种常见的制作方案', text: '同样是用 Claude 做视频，为什么有人做出来像动画电影，有人做出来却像 PPT？🥹\n\n下面用同一个场景展示四种常见的制作方案，从左到右，效果差异一目了然👻' },
  { id: 'x-emilkowalski-406396160540738', promo: false, quote: 'New skill: /gestures', text: 'New skill: /gestures\n\nHelps you build beautiful, intuitive gestures for your app.\n\nAdds rubber banding, velocity support for dragging, drags that carry momentum, everything I learned from building Sonner and Vaul, and more.' },
  { id: 'x-elayadesigns-175174', promo: false, quote: 'I designed all of these landing pages', text: 'I designed all of these landing pages in the last two months, using @higgsfield , Claude, and Cursor with my custom AI designer skill.\n\nThe skill is open source:' },
  { id: 'x-dannpetty-913262', promo: true, quote: 'I built Reframe', text: 'After I finish a design project,\nthe last thing I want to do is open Figma again just to make a post image.\n\nI usually default to a plain screenshot.\n\nThat’s why I built Reframe.\n(Entirely in @Figma Make!)\n\nPaste any image — and an entire grid of layout options generates' },
  { id: 'x-jsngr-648801', promo: true, quote: 'we design and build @mainframe inside of Mainframe', text: "we design and build @mainframe inside of Mainframe\n\nhere's our full frontend and backend running on our canvas" },
  { id: 'x-abduzeedo-262917', promo: true, quote: 'Fun effects created in just a few clicks with', text: 'Fun effects created in just a few clicks with https://t.co/mbr7KhrzqS. I love typography and kinetic type, so why not make them easy to build?' },
  { id: 'x-tanglele0318-961255514378', promo: true, quote: '封装成skill开源出来，欢迎体验', text: '之前这个风格的代码建模演示视频意外获得了不少关注，这两天得空封装成skill开源出来，欢迎体验😆' },
  { id: 'x-sumitxbravo-781327', promo: false, quote: 'Available now! 👇', text: 'A garden behind glass. 🌼✨\n✦ Built with React Native, @expo, and WebGPU\n\nAvailable now! 👇 https://t.co/tp6OcVTxO0' },
  { id: 'paper-widgets', promo: true, quote: 'Free prompt here ↓', text: 'I love minimalistic cards\n\nFree prompt here ↓' },
  { id: 'x-kirtanlb-639231', promo: true, quote: 'project files link in the comments', text: 'now you can open the exact files and skip the guessing.\n\nproject files link in the comments ↓' },
];

test('promo: crediting or explaining the AI in one\'s own work is not promotion; launches, ads and bait are (real posts, 2026-12-03)', () => {
  const design = rubricBlock('design', { outOfScope: 'X' });
  const cut = PROMO_DESIGN.indexOf('It is not promo when'), launch = PROMO_DESIGN.slice(0, cut), craft = PROMO_DESIGN.slice(cut);
  assert.ok(cut > 0 && PROMO_DESIGN.endsWith(NOT_PROMO) && design.includes(`- promo: ${PROMO_DESIGN}`));
  for (const p of POSTS) {
    assert.ok(p.text.includes(p.quote), `${p.id}: the quote is verbatim`);
    if (p.promo) assert.ok(launch.includes(p.quote), `${p.id} is on the promo side`);
    else assert.ok(craft.includes(p.quote), `${p.id} is on the not-promo side`);
  }
  // The clause that vetoed them is gone from both rubrics; the Videos tab keeps model showcases and comparisons, and also says credits are fine.
  for (const t of [design, rubricBlock('video', { outOfScope: 'X' })]) assert.doesNotMatch(t, /main selling point is "made with model X"/);
  assert.match(PROMO_VIDEO, /model or tool showcase[\s\S]*model comparison[\s\S]*saying the short was made with AI, is not a promotion/);
  // A maker's own festival entry is a film when the post is about the film (owner, 2026-12-06; the Higgsfield entries of AI video batch 5).
  const festival = PROMO_VIDEO.slice(PROMO_VIDEO.indexOf("A maker's own entry"));
  for (const q of ['This is the piece I submitted to the Higgsfield Talent Contest', 'Made for the Higgsfield Global Film Festival 2026', 'a story I carried in my head for eleven years']) assert.ok(festival.includes(q), q);
  assert.match(festival, /promo only when the post mainly pushes the tool or the festival/);
  assert.ok(rubricBlock('video', { outOfScope: 'X' }).includes(`- promo: ${PROMO_VIDEO}`) && !rubricBlock('video', { outOfScope: 'X' }).includes(NOT_PROMO));
  // Mimo's four-tool comparison is the design calibration accept the old wording vetoed.
  assert.match(CALIBRATION.design[0].why, /not a promotion/);
  assert.match(design, /AI-made work is scored like any other[^\n]*never for the credit line/);
  assert.doesNotMatch(rubricBlock('video', { outOfScope: 'X' }), /AI-made work is scored like any other/);
});

// Misses of the 2026-12-26 benchmark run (docs/research/2026-12-26-screening-thresholds.md): the quotes are the posts' own words.
test('tool campaigns, platform collabs and model output showcases are promo; a serial episode is incomplete; a building\'s screen may be filmed', () => {
  for (const quote of ['@capcutapp_jp #CapCutAllinOne', 'Created with @FishCreativeHQ using Seedance 2.5']) assert.ok(PROMO_VIDEO.slice(0, PROMO_VIDEO.indexOf('Naming the models')).includes(quote), quote);
  const launch = PROMO_DESIGN.slice(0, PROMO_DESIGN.indexOf('It is not promo when'));
  for (const quote of ['Model: GPT-6.3 Astra', 'Its all code, LITERALLY']) assert.ok(launch.includes(quote), quote);
  assert.match(RUBRICS.video.dims.find(d => d.key === 'completeness').low, /later episode of a running series that only makes sense with the others \(an episode number alone is not the fault[\s\S]*trailer or teaser/);
  assert.match(FILMED, /steady shot of the installed screen is the only way to show it/);
});

test('not-original asks whether the poster made a multi-picture post: a roundup is out, a maker\'s own set is not', () => {
  // @uisabor's owner-sent link stays a true positive; Dmitri's "this is truly insane" is a reaction to someone else's icons.
  for (const quote of ['20 landing page designs. Which one would you ship?', 'this is truly insane']) assert.ok(NOT_ORIGINAL.includes(quote), quote);
  assert.match(NOT_ORIGINAL, /presents as their own[^;]*is original/);
  // Owner-confirmed rejects from AI design batch 2 (#397) and #392: animating another account's generated images; a site selling NFT avatars.
  assert.match(NOT_ORIGINAL, /only animated, restyled or remixed/); assert.match(PROMO_DESIGN, /sells NFTs, tokens or avatar drops/); assert.match(NOT_ORIGINAL, /many pictures is not by itself a reason/);
  for (const kind of ['design', 'video']) assert.ok(rubricBlock(kind, { outOfScope: 'X' }).includes(`- not-original: ${NOT_ORIGINAL}`));
});

test('recorded AI evidence settles the Videos scope for a platform video scored from a poster or small frames', () => {
  const ok = { idea: 4, completeness: 4, craft: 4, originality: 4, shareability: 4 };
  const evidence = 'AI creation contest; tags AI, 可灵AI';
  const block = rubricBlock('video', { outOfScope: 'X', aiEvidence: evidence });
  assert.match(block, /AI evidence recorded for this video: AI creation contest; tags AI, 可灵AI\. The scope question is settled/);
  assert.doesNotMatch(rubricBlock('video', { outOfScope: 'X' }), /AI evidence recorded/); assert.doesNotMatch(rubricBlock('design', { outOfScope: 'X', aiEvidence: evidence }), /AI evidence recorded/);
  // Paper Phone (bilibili-BV1tFApzYEPb) looks filmed in small frames; with its recorded evidence an "ai": false answer is scored, not rejected.
  const answerFalse = answer(ok, { ai: false, humanChoices: true, name: 'Paper Phone' });
  assert.deepEqual([parseScreening(answerFalse, 'video', notes).band, parseScreening(answerFalse, 'video', notes).reason], ['reject', `Veto out-of-scope: ${NOT_AI}`]);
  const r = parseScreening(answerFalse, 'video', notes, { aiEvidence: evidence });
  assert.deepEqual([r.band, r.total, r.ai], ['accept', 32, { generated: true, humanChoices: true }]);
  // A veto the model names for another reason still rejects.
  assert.equal(parseScreening('{"vetoes": ["promo"], "reason": "A brand film for a voice assistant."}', 'video', notes, { aiEvidence: evidence }).band, 'reject');
});

// A portfolio post's cover (owner 2026-12-04) is scored on the design rubric as one still picture; sites and videos are unchanged.
test('a still picture of design work is scored on the design rubric with the still-input note, and only there', () => {
  const still = rubricBlock('design', { outOfScope: 'x', still: true });
  assert.ok(still.includes(STILL_INPUT)); assert.match(still, /read "page" in the dimensions as "the work"/); assert.match(still, /34 or more is collected, 30–33 goes to a person/); assert.match(answerBlock('design', '"name": "<n>"', { still: true }), /total is below 30/); assert.match(answerBlock('design', '"name": "<n>"'), /total is below 32/);
  assert.ok(!rubricBlock('design', { outOfScope: 'x' }).includes(STILL_INPUT));
  assert.ok(!rubricBlock('video', { outOfScope: 'x', still: true }).includes(STILL_INPUT));
});

// Product UI (owner, 2026-12-04): functional pages are judged on clarity, craft and interaction, with originality counted once and no
// originality floor. The design rubric put owner-kept pricing pages in the reject band through that floor.
test('the product rubric has the design maximum and its own bands, floors on clarity and craft, and no originality floor', () => {
  const p = RUBRICS.product;
  assert.deepEqual([p.max, p.accept, p.review, p.family], [45, 36, 33, 'design']);
  assert.deepEqual(Object.fromEntries(p.dims.map(d => [d.key, d.weight])), { clarity: 2, craft: 2, interaction: 2, consistency: 1, learnability: 1, originality: 1 });
  assert.deepEqual(p.floors, { clarity: 3, craft: 3 });
  const s = (clarity, craft, interaction, consistency, learnability, originality) => ({ clarity, craft, interaction, consistency, learnability, originality });
  // Linear Pricing as the design rubric's library re-score saw it (originality 2): rejected there, collected here.
  assert.equal(bandFor('design', { concept: 3, craft: 4, originality: 2, hierarchy: 4, consistency: 4, learnability: 3 }).band, 'reject');
  assert.deepEqual([bandFor('product', s(5, 5, 4, 4, 3, 2)).band, bandFor('product', s(5, 5, 4, 4, 3, 2)).total], ['accept', 37]);
  assert.equal(bandFor('product', s(4, 4, 4, 4, 4, 1)).band, 'review');      // 33, originality 1 is no floor
  assert.equal(bandFor('product', s(4, 4, 4, 3, 3, 2)).band, 'reject');      // 32
  assert.equal(bandFor('product', s(4, 4, 4, 4, 4, 4)).band, 'accept');      // 36
  assert.deepEqual(bandFor('product', s(2, 5, 5, 5, 5, 5)).below, ['clarity']);
  assert.deepEqual(bandFor('product', s(5, 2, 5, 5, 5, 5)).below, ['craft']);
  assert.equal(bandFor('product', s(5, 5, 5, 5, 5, 5), { vetoes: ['template'] }).band, 'reject');
});

test('the product prompt keeps the design vetoes, says a familiar layout is no fault and a pricing page is not promo', () => {
  assert.deepEqual(vetoesFor('product').map(v => v.code), vetoesFor('design').map(v => v.code));
  const block = rubricBlock('product', { outOfScope: 'NOT US' });
  assert.ok(block.includes(PRODUCT_INPUT)); assert.match(block, /not for novelty/); assert.match(block, /pricing, feature, changelog or docs page is not `promo`/);
  assert.match(block, /- interaction \(interaction and usability, weight ×2\)/); assert.match(block, /clarity ≥ 3, craft ≥ 3 are needed/);
  assert.match(block, /Linear Pricing .* = 37\/45 → accept/); assert.match(block, /out-of-scope: NOT US/);
  assert.doesNotMatch(block, /concept \(/); assert.match(block, /Originality goes down only for what you can see/);
  assert.doesNotMatch(rubricBlock('design', { outOfScope: 'x' }), /This is product UI/);
  const parsed = parseScreening(answer({ clarity: 5, craft: 5, interaction: 4, consistency: 4, learnability: 3, originality: 2 }, { name: 'Linear Pricing' }), 'product', notes);
  assert.deepEqual([parsed.band, parsed.total, parsed.max, record('product', parsed, 'now').rubric], ['accept', 37, 45, 'product']);
  assert.match(answerBlock('product', '"name": "<n>"'), /"interaction": \{"score"/);
});

test('rubricFor sends interface, functional pages and UI details to the product rubric, and expressive work to design', () => {
  const r = (category, tag, facets) => rubricFor({ category, tag }, facets);
  assert.equal(r('product', 'Editor', { pageTypes: ['homepage'] }), 'product');          // Screen Studio, the interface section
  assert.equal(r('flow', 'Creation', { pageTypes: ['docs'] }), 'product');               // Linear · Projects
  assert.equal(r('landing', 'Pricing', { pageTypes: ['pricing'] }), 'product');
  assert.equal(r('landing', 'Changelog', {}), 'product');
  assert.equal(r('landing', 'Developer', { pageTypes: ['docs'] }), 'product');
  assert.equal(r('landing', 'Studio', { pageTypes: ['homepage'] }), 'design');
  assert.equal(r('practice', 'Interaction', { medium: 'web-app', components: ['loader', 'button'] }), 'product');   // Paco's skeletons
  assert.equal(r('practice', 'Interaction', { medium: 'website', components: ['slider'] }), 'product');
  assert.equal(r('practice', 'Interaction', { medium: '3d', components: [] }), 'design');                            // Sheep pasture
  assert.equal(r('practice', 'Interaction', { medium: 'website', components: ['toggle'], styles: ['rendered-3d'] }), 'design');  // a three.js apartment
  assert.equal(r('practice', 'Interaction', { medium: 'website', components: ['button'], pageTypes: ['homepage'] }), 'design');  // a homepage hero
  // Peel. Cut. Uncover. (#412 follow-up): a die-cut newspaper collage whose peel-all button only triggers it is expressive work.
  assert.equal(r('practice', 'Interaction', { medium: 'web-app', components: ['button'], styles: ['editorial', 'texture', 'photographic'] }), 'design');
  assert.equal(r('practice', 'Interaction', { medium: 'mobile-app', components: ['button'], pageTypes: ['onboarding'], styles: ['glass', 'texture'] }), 'product');  // sumitXbravo's garden onboarding
  assert.equal(r('practice', 'Interaction', { medium: 'website', components: [] }), 'design');
  assert.equal(r('practice', 'Interaction', { medium: 'web-app', components: ['carousel'] }), 'design');                        // a pop-up book of rooms
  assert.equal(r('practice', 'Interaction', { medium: 'website', components: ['card', 'chart'] }), 'product');
  assert.equal(r('practice', 'Branding', { medium: 'website', components: ['button'] }), 'design');
});

// The three-part note (owner, 2026-12-06): idea → elements → technique in "focus", where it fits and one move in "application".
test('the note rule asks for idea, elements and technique, the AI workflow, per-frame lines and the limits', () => {
  const rule = noteRule({ elements: 'the page top to bottom', focusMax: 450 });
  const [zh, en] = [NOTE_LABELS.zh.join('[\\s\\S]*'), NOTE_LABELS.en.join('[\\s\\S]*')];
  assert.match(rule, new RegExp(zh)); assert.match(rule, new RegExp(en.replace(/:/g, ':')));
  assert.match(rule, /素材：<the page top to bottom>/);
  assert.match(rule, /AI-made work, the technique names the key prompt, model or workflow choice the maker shows[\s\S]*never guess a model/);
  assert.match(rule, /series, carousel or multi-screen piece[\s\S]*a short line per frame or screen/);
  assert.match(rule, /within 450 characters per language[\s\S]*"application" is "<where it fits>: <one move[\s\S]*within 160 characters/);
  assert.match(noteRule({ elements: 'x', focusMax: 400, applicationMax: 120 }), /within 400 characters[\s\S]*within 120 characters/);
  assert.match(noteRule({ elements: 'x', focusMax: 400, focusMaxEn: 600 }), /within 400 characters in Chinese and 600 in English/);
  assert.match(NOTE_FIELDS, /"focus": \{"zh": "<想法：… 素材：… 手法：…>", "en": "<Idea: … Elements: … Technique: …>"\}, "application"/);
});

// No Chinese-language videos (owner, 2026-12-07): judged by what the video says and shows, not by platform or maker.
test('the chinese veto is a video veto about the video\'s language, and parses to a rejection', () => {
  assert.deepEqual(VETOES.filter(v => v.code === 'chinese').map(v => v.kinds), [['video']]);
  const video = rubricBlock('video', { outOfScope: 'X' }), design = rubricBlock('design', { outOfScope: 'X' });
  assert.ok(video.includes(`- chinese: ${CHINESE_VIDEO}`)); assert.doesNotMatch(design, /- chinese: /);
  for (const words of ['voice-over', 'dialogue', 'subtitles', 'title cards', 'Cantonese', 'A wordless video', 'Chinese maker', 'Japanese text', 'a Chinese caption alone is not this veto']) assert.ok(CHINESE_VIDEO.includes(words), words);
  assert.ok(CALIBRATION.video.some(c => c.vetoes?.includes('chinese') && c.band === 'reject'));
  const out = parseScreening(JSON.stringify({ vetoes: ['chinese'], reason: 'Chinese dialogue with Chinese subtitles throughout.' }), 'video', () => { throw new Error('no notes on a veto'); });
  assert.deepEqual([out.band, out.vetoes], ['reject', ['chinese']]); assert.match(out.reason, /^Veto chinese: /);
  assert.throws(() => parseScreening(JSON.stringify({ vetoes: ['chinese'], reason: 'x' }), 'design', () => ({})), /unknown veto chinese/);
});

// No filmed footage as material (owner, 2026-12-16): a design veto, narrow enough that recordings, renders and generated video pass.
test('the filmed veto rejects phone or camera footage on the design rubrics only, and names what it does not cover', () => {
  assert.deepEqual(VETOES.filter(v => v.code === 'filmed').map(v => v.kinds), [['design']]);
  const design = rubricBlock('design', { outOfScope: 'X' }), product = rubricBlock('product', { outOfScope: 'X' }), video = rubricBlock('video', { outOfScope: 'X' });
  assert.ok(design.includes(`- filmed: ${FILMED}`)); assert.ok(product.includes(`- filmed: ${FILMED}`));
  // The Videos tab collects AI VFX over a maker's own footage; filmed footage without generated work is already out of scope there.
  assert.doesNotMatch(video, /- filmed: /);
  for (const words of ['pointed at a monitor, laptop, tablet or phone screen', 'hands holding, tilting or flipping a printed piece', 'behind-the-scenes or vlog', 'camera footage of a physical object, installation, event or room']) assert.ok(FILMED.includes(words), words);
  for (const words of ['screen recordings', 'rendered or exported motion', '3D renders', 'generated (AI) video even when it looks filmed', 'WebGL or creative-coding output', 'animation', 'still images', 'short filmed insert is scored, not vetoed']) assert.ok(FILMED.includes(words), words);
  assert.ok(CALIBRATION.design.some(c => c.vetoes?.includes('filmed') && c.band === 'reject'));
  assert.match(design, /lenticular gradient poster[^\n]*veto filmed → reject/);
  const out = parseScreening(JSON.stringify({ vetoes: ['filmed'], reason: 'A phone filming hands flipping through a printed zine.' }), 'product', () => { throw new Error('no notes on a veto'); });
  assert.deepEqual([out.band, out.vetoes], ['reject', ['filmed']]); assert.match(out.reason, /^Veto filmed: /);
  assert.throws(() => parseScreening(JSON.stringify({ vetoes: ['filmed'], reason: 'x' }), 'video', () => ({})), /unknown veto filmed/);
});

test('mostlyChinese reads the caption language: Chinese yes; Japanese, Korean, English and short mixed lines no', () => {
  for (const t of ['新作《敕勒川》', '用 AI 把一个脑洞做成了动画：《偷太阳的女孩》', '用 Claude 做了一个能登山的个人网站：爬山、打僵尸、开宝箱', '《敕勒川》 the textbook poem 新编歌词']) assert.equal(mostlyChinese(t), true, t);
  for (const t of ['higgsfieldタレントコンテストに提出した作品です。人工太阳によって、夜がなくなった世界', 'AI로 만든 단편 애니메이션입니다 新作', 'My new AI short film, made with Veo', 'Made with 可灵 Kling and Veo for the festival', '', null, '#AI短片 #AIGC https://t.co/abc @某人']) assert.equal(mostlyChinese(t), false, String(t));
});

test('an accept whose own text is mostly Chinese is held for review; other bands and other languages pass through', () => {
  const accept = { band: 'accept', reason: 'Score 34/40 → accept. Weakest: idea 4 (x)', notes: { tag: 'Animation' } };
  const held = holdChineseText(accept, '我用 AI 做了一部动画短片，讲外婆的故事');
  assert.equal(held.band, 'review'); assert.equal(held.chineseText, true); assert.match(held.reason, /^Score 34\/40 → review\. .*; the title or post text is mostly Chinese/);
  assert.equal(record('video', { ...held, total: 34, max: 40, vetoes: [], scores: {} }, 't').chineseText, true);
  assert.equal(holdChineseText(accept, 'My new AI short'), accept);
  // Title and description are checked one by one: a long English description does not cancel a Chinese title.
  assert.equal(holdChineseText(accept, '我用模型做动画', 'An original short film made with generative AI about a girl and her grandmother.').band, 'review');
  assert.equal(holdChineseText(accept, 'Paper city', '', undefined), accept);
  const review = { band: 'review', reason: 'r' }, reject = { band: 'reject', reason: 'r' };
  assert.equal(holdChineseText(review, '我用 AI 做了一部动画短片，讲外婆的故事'), review); assert.equal(holdChineseText(reject, '我用 AI 做了一部动画短片'), reject);
  assert.equal('chineseText' in record('video', { band: 'accept', total: 34, max: 40, vetoes: [], scores: {} }, 't'), false);
});

// Owner, 2026-12-11: no Chinese-language videos is a Videos-tab rule. Design work with Chinese text (a Xiaohongshu poster, a site) keeps its band.
test('the Chinese-text hold applies only to cards that file under the Videos tab', async () => {
  const zh = '用 AI 做了个字体混排动效海报';
  for (const tag of ['Animation', 'Live-action style', 'Music video', 'VFX', 'Code to video']) assert.equal(holdChineseText({ band: 'accept', reason: 'Score 34/40 → accept.', notes: { tag } }, zh).band, 'review', tag);
  for (const tag of ['Motion', 'Poster', 'Web', 'Branding', 'Interaction', 'Illustration', 'Print']) {
    const design = { band: 'accept', reason: 'Score 34/45 → accept.', notes: { tag } };
    assert.equal(holdChineseText(design, zh), design, tag);
  }
  const noCard = { band: 'accept', reason: 'Score 35/45 → accept.' };
  assert.equal(holdChineseText(noCard, '用 Claude 做了个 3D 个人网站'), noCard);
  // The list matches where the site files a video: every Videos tag lands on the Videos tab, a design tag on Design in motion.
  const { importTs } = await import('./ts-module.mjs');
  const { sectionOf } = await importTs(new URL('../src/inspiration-sections.ts', import.meta.url).pathname);
  for (const tag of VIDEOS_TAB_TAGS) assert.equal(sectionOf({ category: 'practice', tag, kind: 'platform-video' }), 'videos', tag);
  for (const tag of ['Motion', 'Poster', 'Web']) { assert.equal(onVideosTab(tag), false); assert.equal(sectionOf({ category: 'practice', tag, kind: 'platform-video' }), 'design-motion', tag); }
});
