import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { run, SKIP_TEXT, skipReason, extractCandidates, makeAccountSearchUrl, makeSearchUrl, mergeCandidates, parseCount, planSearches, readConfig, selectGroups, validateConfig, batchAuthors, makeAuthorQuery, includesAuthors, fillSlots, onePerAuthor, applyCarried, saveCarried, loadCarried, libraryHandles, pickProfile, readRows, mergeRows } from './x-discovery.mjs';

const config = await readConfig();
const now = new Date('2026-11-14T01:00:00.000Z');

test('parses X engagement counts and creates a seven-day eligible search URL', () => {
  assert.equal(parseCount('11,181 Likes'), 11181);
  assert.equal(parseCount('2.4K likes'), 2400);
  assert.equal(parseCount('1.2M views'), 1200000);
  assert.equal(parseCount('none'), 0);
  const url = new URL(makeSearchUrl('(design OR UI)', '2026-10-30', 100));
  assert.equal(url.hostname, 'x.com');
  assert.equal(url.searchParams.get('q'), '(design OR UI) filter:videos min_faves:100 since:2026-10-30');
});

test('keeps only qualified X posts and deduplicates status ids', () => {
  const capturedAt = '2026-11-06T07:18:09.000Z';
  const rows = [
    { url: 'https://x.com/designer/status/2114049200749175174/analytics', metrics: '11,181 Likes, 876,755 views', author: 'Elaya', publishedAt: '2026-10-25' },
    { url: 'https://x.com/designer/status/2114049200749175174', metrics: '11,181 Likes, 876,755 views', author: 'Elaya', publishedAt: '2026-10-25' },
    { url: 'https://x.com/other/status/2114049200749175175', metrics: '99 likes', author: 'Other' },
    { url: 'https://example.com/not-an-x-post', metrics: '1000 likes', author: 'Invalid' },
  ];
  assert.deepEqual(extractCandidates(rows, capturedAt, 'design search'), [{
    id: '2114049200749175174', url: 'https://x.com/designer/status/2114049200749175174', handle: 'designer',
    author: 'Elaya', publishedAt: '2026-10-25', likes: 11181, views: 876755,
    capturedAt, query: 'design search', status: 'pending',
  }]);
});

test('an account search keeps only that account, uses its own like threshold and marks the posts as watched', () => {
  const url = new URL(makeAccountSearchUrl('ibelick', '2026-11-03', 50));
  assert.equal(url.searchParams.get('q'), 'from:ibelick -filter:replies filter:videos min_faves:50 since:2026-11-03');
  const capturedAt = '2026-11-10T01:00:00.000Z';
  const rows = [
    { url: 'https://x.com/ibelick/status/2120000000000000001', metrics: '62 likes, 4,100 views', author: 'Ibelick', publishedAt: '2026-11-08' },
    { url: 'https://x.com/IBELICK/status/2120000000000000002', metrics: '49 likes', author: 'Ibelick' },
    { url: 'https://x.com/someoneelse/status/2120000000000000003', metrics: '9,000 likes', author: 'Someone' },
  ];
  const got = extractCandidates(rows, capturedAt, 'q', { minLikes: 50, handle: 'ibelick' });
  assert.deepEqual(got.map(c => [c.id, c.watched]), [['2120000000000000001', true]]);
  assert.equal(extractCandidates(rows, capturedAt, 'q').length, 1, 'the keyword search keeps its 100-like floor and has no watched mark');
});

test('the shipped config searches for AI creative videos posted by their makers, not design work, tool lists or model news (Videos tab, 2026-11-20; AI-only 2026-11-30)', () => {
  const weekly = planSearches(config, { now }).filter(s => s.kind !== 'authors');
  assert.deepEqual([...new Set(weekly.map(s => s.group))], ['weekly', 'seedworld']);
  assert.ok(weekly.length >= 1 && weekly[0].required && weekly[0].kind === 'query');
  assert.match(weekly[0].query, /"ai short film".*"i made".*filter:videos min_faves:\d+ since:2026-11-07$/);
  // The 2026-11-22 run screened six posts and rejected all six: repo lists, income claims, "who made this" reposts.
  for (const s of planSearches(config, { groups: 'all', now }).filter(s => s.kind !== 'authors')) {
    assert.doesNotMatch(s.label.replace(/(^|\s)-\S+/g, ''), /\b(design|typography|dashboard|branding|rebrand|ui|interaction|prototype)\b/i, s.label);
    for (const term of ['-filter:quote', '-filter:replies', '-repos', '-github', '-"who made"']) assert.ok(s.query.includes(term), `${s.label} lacks ${term}`);
    assert.ok(s.query.length <= 500, `${s.label} is ${s.query.length} characters`);
  }
  // Every weekly search names AI, and asks for a maker's own phrasing, a "made with" credit or a finished form (short, episode, music video).
  // Since 2026-12-06 one of them is Japanese: JP makers caption AI anime in Japanese (AIアニメ, 作りました, 第1話).
  // The seedworld group asks for one tool by name instead (tool-credits.test.mjs).
  for (const s of weekly.filter(s => !s.tool)) {
    assert.match(s.label, /"ai |#ai|\b(?:sora|veo|kling|seedance)\b|AI(?:アニメ|映画|短編|ショート)/i, `${s.label} does not ask for AI work`);
    assert.match(s.label, /"i made"|"made this"|"made with"|"short film"|episode|作りました|第1話/, `${s.label} has no maker or finished-work phrasing`);
  }
  assert.ok(weekly.some(s => /AIアニメ/.test(s.label)), 'a weekly search covers Japanese AI anime captions');
  for (const s of planSearches(config, { groups: 'all', now }).filter(s => s.kind !== 'authors')) {
    for (const term of ['-vs', '-prompt', '-tutorial', '-#dreaminacpp', '-masterpiece', '-fanmade']) assert.ok(s.query.includes(term), `${s.label} lacks ${term}`);
  }
  assert.ok(config.skipHandles.some(entry => entry.handle === 'e1genqq'));
  // Fan work filled the 2026-11-27 pool (0 of 6 kept); the commonest markers are cut at search time for every query.
  for (const s of planSearches(config, { groups: 'all', now }).filter(s => s.kind !== 'authors')) {
    // The franchise hashtags of the human-made era (#fnaf, #hazbinhotel, robloxugc) left the exclusions on 2026-11-30 to make room
    // for the AI feed's noise; the pre-filter and IP_RULE still catch them.
    for (const term of ['-fanart', '-fanmade']) assert.ok(s.query.includes(term), `${s.label} lacks ${term}`);
    // Only hashtags for franchises (a bare name can sit in an original post), and no -"rig by", which would drop "rig by me".
    assert.doesNotMatch(s.query, / -(?:fnaf|hazbinhotel|"rig by")(?:\s|$)/);
  }
  for (const handle of ['ButtercupWinnie', 'NothingS_ecial']) assert.ok(config.skipHandles.some(entry => entry.handle === handle), handle);
  // Owner 2026-12-21: every post from @hero_you__key was held or rejected (gameplay captures, a family video, a held episode).
  assert.ok(config.skipHandles.some(entry => entry.handle === 'hero_you__key'));
  assert.ok(!config.authors.list.some(entry => entry.handle === 'hero_you__key'));
});

test('posts the screening always rejected are skipped before they cost a model call', () => {
  const row = (text, extra = {}) => ({ url: 'https://x.com/maker/status/2120000000000000001', metrics: '900 likes', text, ...extra });
  const rejected = [
    ['18 GitHub repos. One map. Bookmark this', 'resource list'],
    ['20 open-source repos to make motion graphics with Remotion', 'resource list'],
    ['Remotion just made video editing free', 'repo or tool promotion'],
    ['Who made this 😭😂', 'repost'],
    ['so good. credit: @someone', 'repost'],
    ['I make $12k/month with these AI videos', 'income or growth claim'],
    ['My short is live on Kickstarter now', 'promotion'],
    ['This video is just 10KB of code. I made it with my shader-skills repo', 'repo or tool promotion'],
    // The AI feed's own noise, read from X on 2026-11-30 when the tab became AI-only.
    ['Gemini 4 Argon vs Claude Opus 5.5', 'AI model showcase or comparison'],
    ['MAGI-2 is the king of animation.  I tested hundreds of styles', 'AI model showcase or comparison'],
    ['Seedance 2.5 just dropped and it is wild', 'AI model showcase or comparison'],
    ['Damn, this Model Cooked!🤯\n\nPrompt in CS👇', 'AI model showcase or comparison'],
    ['Pixar/Dreamworks Animation\n\nPrompt in CS👇', 'prompt bait or tutorial'],
    ['Let me share part of the process on how I made my recent Ai film', 'prompt bait or tutorial'],
    ['Comment "FILM" and I will DM you the prompt', 'prompt bait or tutorial'],
    ['This Ai animation is literally A masterpiece 🔥  Made with seedance 2.5', 'creator programme or template post'],
    ['"The Seventh Gate of Darkness" Part 2  @dreamina_ai  #dreaminacpp #aicinema', 'creator programme or template post'],
    ['I tried a story on this one. Thanks to #Dreamina for giving me access to #seedance.', 'creator programme or template post'],
    // From the 2026-11-30 dry run: platform and ambassador credits, and a sponsor sale banner.
    ['Created with Seedance 2.5 on @ElevenLabs @ElevenCreative #ElevenLabsAmbassador', 'creator programme or template post'],
    ['Created with Seedance 2.5 on @GlbGPT. Create your own', 'AI tool promotion'],
    ['Higgsfield Black Friday -75%, my new Hogwarts short', 'AI tool promotion'],
    ['261121 choi hyunsuk instagram 🎥✨ #최현석', 'repost'],
    // Fan work and shots made for someone else's video (owner, 2026-11-26).
    ['Sonic fan animation I finished this week', 'fan work'],
    ['little fanart of my fav duo, animated', 'fan work'],
    ['Bonnie walk cycle test #FNAF #blender', 'fan work'],
    ["shots i animated for jude's new video 113 hours of work, some of my best", 'made for someone else'],
    ['animation commissioned by @studio for their channel', 'made for someone else'],
    // Post text read from X on 2026-11-27: the run's six rejections and the recent posts of those accounts.
    ["#deadlockfanart #deadlock #blender #3danimation ( https:// open3dlab.com/user/266094/) made by, RS_VorT [WIP] I finished Ivy's Ani", 'fan work'],
    ['New WIP my guys! I already made it to the chorus #alastor #WIP #blender #animation #HazbinHotel', 'fan work'],
    ['(1/?) ACTOR AU #wileroad #LooneyTunes #RoadRage #CoyoteVsAcme #RoadRunner', 'fan work'],
    ['Paolumu are finished 🥰 Handmade crafts inspired by #monsterhunter', 'fan work'],
    ['walk cycle for my #UndertaleAU', 'fan work'],
    ['#wpnz , #mrpuzzles animation! That also almost broke my animation program 💔 I really do love cav and smg4', 'fan work'],
    ['my oc x canon animatic is done', 'fan work'],
    ['lil animation i made Face animation by: @RichardAnims123 Mr Puzzles rig by: @catmationz', "someone else's rig or model"],
    ['I made an animation pack that lets you hold your weapons! #Roblox #RobloxDev #RobloxAnimation #robloxugc', 'asset or commission sale'],
    ["Baby Don't Worry Emote is on sale! #Roblox #RobloxDev #RobloxAnimation #robloxugc", 'asset or commission sale'],
    ['Opened for commissions! https:// ko-fi.com/winniebuttercup #commissions #blender #3Danimation', 'asset or commission sale'],
    ['https:// ko-fi.com/s/3ab50bc277 HERE IT IS! MY 3D MODEL FOR BLENDER!', 'asset or commission sale'],
    ['free pixel VFX pack, grab it on itch.io', 'asset or commission sale'],
    ["The stuff I animated for Judelow's latest video", 'made for someone else'],
    // AI-tool promotion: post text read from X on 2026-12-01 for the rejections in #381, line breaks as X renders them.
    ["\"A wedding, a very unexpected guest, and possibly the most chaotic objection in history. 😭\"\n\nThis is my latest AI microdrama, created with Dreamina Drama Studio by \n@dreamina_ai\n   the world's first AI short-drama Agent.\n\nYou don't need a production crew or professional editing skills.", 'AI tool promotion'],
    ['Most AI video tools hand you a clip. \n@dreamina_ai\n just built one that hands you a season.\n\nDrama Studio is the world’s first AI short-drama Agent: for the first time, one Agent can produce a full serialized short drama.', 'AI tool promotion'],
    ["Script in, Series out.\n\nYour first experimentation is effectively unlimited. The only thing you need to bring is the story.\n\nTry it： \nhttps://\ndreamina.capcut.com/ai-tool/novel?\nutm_medium=social&utm_source=x&utm_campaign=nov_drama_xirissy\n…", 'AI tool promotion'],
    ['Created with Seedance 2.5 on \n@GlbGPT\n \n\nCreate your own : \nhttps://\nglbgpt.com/?fpr=sydney-bl\nake-68fc2b\n…\n\nPlanning a memorable Thanksgiving dinner on short notice can feel overwhelming', 'AI tool promotion'],
    ['Created with Seedance 2.5 on \n@GlbGPT', 'creator programme or template post'],
    ['Wishing everyone a warm Thanksgiving. https://\nglbgpt.com/?fpr=sydney-bl\nake-68fc2b', 'AI tool promotion'],
    ['Seed Audio 1.5 is officially on CapCut Web! Try it in CapCut Web. https:// capcut.com/my-edit?utm_campaign=x', 'AI tool promotion'],
    ['Got CapCut Pro? Dreamina is giving you free Seedance 2.0 generations. Sign in with the same account and claim up to 10 free videos.', 'AI tool promotion'],
    ['Limited-time offer: eligible subscribed members get 30 days of unlimited generation', 'AI tool promotion'],
    ['my new short (ad) thanks to the sponsor', 'AI tool promotion'],
    ['use my discount code ANIM20 for 20% discount', 'AI tool promotion'],
    // The fifth (@Andrio_Rio) carried its Higgsfield sale banner only in the frames; the text marks the fan work.
    ['It looks like you guys need to watch from the beginning to understand the context of my Malfoy/Malfoid multiverse of madness 😂 Enjoy this episode! #malfoy #malfoid #harrypotter #dracomalfoy \n\nMade with : \n@higgsfield\n \nuse seedance 2.5 & Magi2', 'fan work'],
    // Chinese and Japanese captions read in Ego Lite for the CN/JP keyword queries (2026-12-06).
    ['这简直是一个金矿！！! 13 个仓库，把视频工作室的家底都凑齐了👇', 'resource list'],
    ['正在用 Claude Code 做游戏的朋友，可以把这 20 个免费开源仓库直接丢给你的 Agent。', 'resource list'],
    ['AIアニメ制作に使えるツール30選', 'resource list'],
    ['卧槽！有人已经把 Claude 玩成了 YouTube 印钞机！ 不露脸，做动画科普，博主自曝月入9.7万美金！', 'income or growth claim'],
    ['AI动画短片，完整提示词放评论区', 'prompt bait or tutorial'],
    ['保姆级教程：一个人做 AI 短剧', 'prompt bait or tutorial'],
    ['AIアニメのプロンプトはこちら', 'prompt bait or tutorial'],
    ['🥵link： https:// short.inbeidou.ai/link/netshort/ serial/22mhpIDn/11 … 🫦His lost lover is the final boss', 'short-drama app funnel'],
    ['🏳️‍🌈link： https:// short.inbeidou.ai/link/dramabox/ serial/2lDNl4TX/11 … Find the full series on the "DramaBox" app', 'short-drama app funnel'],
    ['近水楼台先得月 #Ai短剧推荐 #橙果短剧 #原创短剧 #剧情短剧', 'short-drama app funnel'],
    ['【神瞳觉醒】EP01 完整版： https:// 8y8gb.com（不用翻墙啦) #禁果短剧', 'short-drama app funnel'],
    ['天降萌宝1 #AIGC #短剧 #萌宝全片由即梦短剧制作 #即梦AI创作者成长计划', 'creator programme or template post'],
    // Rejected by the screening in the 2026-12-06 dry run; the wording is from the posts and the verdicts.
    ['This Ai Animation is giving me goosebumps', 'repost'],
    ['This AI video animation is better than Disney 😱', 'repost'],
    ['桃太郎のアニメ。動画生成AIは使っていません。全部JavaScriptで描いています', 'no generative AI in the pictures'],
    ['I made this with Claude Opus 5.5 × @threejs . I didn’t use any AI video generation tools.', 'no generative AI in the pictures'],
    ['Momotaro, drawn entirely in code. This is not generative AI.', 'no generative AI in the pictures'],
  ];
  for (const [text, reason] of rejected) assert.equal(skipReason(row(text)), reason, text);
  const kept = [
    'I made a low-poly cat and animated its walk cycle in Blender.',
    'Brutally clean shader transition I made yesterday',
    'my original character, a little voxel rabbit, finally walks',
    'my original character in a FNAF style, first walk cycle',
    'made my first fan for the summer, a paper fan that folds itself',
    // Original work read from X on 2026-11-27, and near misses for the newer markers.
    'Mixed media stop motion I made using 50 pics of Novembers full beaver moon 🔭🦫',
    'the cutest animation WIP i have ever made in my life HEHE',
    'Beethoven animation test',
    'my stop motion short, shipping prints to AU and NZ next week',
    'Art Nouveau poster loop I animated #artnouveau',
    'model by me, rig by me, animated in two weeks',
    'I sculpted the model by hand and shot it frame by frame',
    'my new short is available now on YouTube',
    // Published 2026-11-24 (@gen_xcx): an original Roblox effect, so #RobloxDev alone must not count as an asset sale.
    "black hole i made with rocca's textures, the math for the rocks took me too much time 🥀\nbetter quality in my port#Roblox #RobloxVFX #RobloxDev #VFX #realtimevfx",
    'finished my first stop motion, it took me 3 weeks',
    // Makers name their models in the credits of a finished AI short; since 2026-11-30 that alone is not a showcase.
    'A curious dragon discovers a mirror. A Dragon’s Life | Episode 3  Created with Seedance 2.5',
    'I wrote this song as a reminder. Images: #Midjourney Animation: #VEO 3',
    'Episode 5: Mary Sue Doesn\'t Need Rescuing. Seedance 2.5 4K.',
    'Cats vs Dogs, my new AI short',
    'Fable 5.2 did not cheat on this one!!! 100% code',
    // A maker crediting the tool in a finished short is not promotion (library entries and listed authors, read 2026-12-01).
    'My Dad Hated Getting Wet. A one-minute story, made with Kling',
    'Hermione finally gets some rest. Made with: \n@higgsfield\n Use MAGI2',
    'Created with Fable 5.2 + Magi 2 on Higgsfield. A sky that splits open, a root monster, and a dragon queen.',
    'The Little Dog Who Unraveled the World A whimsical adventure blending traditional stop-motion animation, hand-drawn paper puppets and mixed-media storytelling.',
    '用 AI 把一个脑洞做成了动画：《偷太阳的女孩》☀️ 这次尝试了真人实拍与二维剪纸动画融合的风格。',
    'I wanted to try something new: a short told only in shadows',
    'I try to keep it free of dialogue, so the music carries it',
    'my dragon short, 50% hand-drawn, made in Dreamina',
    'Lupa sudah tamat, episode 3 made with Seedance',
    'My new AI short: a haunted discount store after closing. Made with Kling.',
    '先看这条 1 分钟的短片《死神来了 · 名单先生》：一位面无表情的死神绅士拿着当天的名单准时出现',
    'オリジナルAIアニメ「GOROGORO」第1話を公開しました',
    // Near misses from the PR #421 review.
    'オリジナルAIアニメ新作を公開。AIFF2026選出作品です',
    'オリジナルAIアニメ新作。映像：Midjourney、プロンプト・編集：自分。',
    'AI短片《偷太阳的女孩》，提示词：自己写的',
    'All images made with Midjourney; no AI video generation, animated by hand in After Effects',
    'No AI video generation here: Midjourney stills and a paper stop-motion rig',
    'This AI short is my best work yet, made with Kling',
    'Made with generative AI: a cooking battle anime with a one-turn kill',
  ];
  for (const text of kept) assert.equal(skipReason(row(text)), null, text);
  assert.equal(skipReason(row('I made this', { quote: true })), 'quote post');
  assert.equal(skipReason(row('I made this', { url: 'https://x.com/E1GENQQ/status/2120000000000000002' }), new Set(['e1genqq'])), 'skipped account');
  assert.ok(SKIP_TEXT.every(([reason, pattern]) => typeof reason === 'string' && pattern instanceof RegExp));
});

test('the exclusions are appended to every keyword query, and a query X would answer with nothing is refused', () => {
  const base = { groups: [{ id: 'g', weekly: true, days: 7, queries: [{ terms: 'claymation', minLikes: 300 }], accounts: [{ handle: 'akella', minLikes: 50 }] }] };
  const [query, account] = planSearches(validateConfig({ ...base, exclude: '-filter:quote -repos' }), { now });
  assert.equal(query.query, 'claymation -filter:quote -repos filter:videos min_faves:300 since:2026-11-07');
  assert.equal(query.label, 'claymation');
  assert.doesNotMatch(account.query, /-repos/, 'an account search is not given the keyword exclusions');
  assert.throws(() => planSearches(validateConfig({ ...base, exclude: 'x'.repeat(480) }), { now }), /group "g": the search for claymation is \d+ characters .* X shows nothing past 500/);
});

// Group selection and windows, on a fixed config so the rules stay covered whatever the shipped groups are.
const groupsFixture = validateConfig({ groups: [
  { id: 'weekly', weekly: true, days: 7, queries: [{ terms: '(animation OR vfx)', minLikes: 1000, required: true }], accounts: [{ handle: 'someone', minLikes: 50 }] },
  { id: 'print', days: 30, screens: 3, queries: [{ terms: '("packaging design" OR zine)', minLikes: 150 }] },
  { id: 'designers', days: 30, screens: 3, accounts: [{ handle: 'posterlad', minLikes: 50 }] },
] });

test('a run covers the weekly groups unless groups are named; named groups keep groupsFixture order, their own window and screens', () => {
  assert.deepEqual(selectGroups(groupsFixture).map(g => g.id), groupsFixture.groups.filter(g => g.weekly).map(g => g.id));
  assert.deepEqual(selectGroups(groupsFixture, '').map(g => g.id), selectGroups(groupsFixture).map(g => g.id));
  assert.deepEqual(selectGroups(groupsFixture, 'designers, print').map(g => g.id), ['print', 'designers']);
  assert.deepEqual(selectGroups(groupsFixture, ['all']).map(g => g.id), groupsFixture.groups.map(g => g.id));
  assert.throws(() => selectGroups(groupsFixture, 'print,nope'), /Unknown discovery group: nope\. Known groups: weekly, print, designers, "authors", or "all"\./);

  const print = planSearches(groupsFixture, { groups: 'print', now });
  assert.equal(print.length, 1);
  assert.match(print[0].query, /^\("packaging design" OR .* filter:videos min_faves:150 since:2026-10-15$/);
  assert.equal(print[0].screens, 3);
  assert.equal(print[0].required, false);
  assert.match(planSearches(groupsFixture, { groups: 'print', days: '14', now })[0].query, /since:2026-10-31$/);
  assert.ok(planSearches(groupsFixture, { groups: 'weekly', days: 3, now }).every(s => s.query.endsWith('since:2026-11-11')));
  for (const bad of ['0', '91', '7.5', 'week']) assert.throws(() => planSearches(groupsFixture, { days: bad, now }), /--days must be a whole number from 1 to 90/);
  assert.equal(planSearches(groupsFixture, { groups: 'all', now }).length, groupsFixture.groups.reduce((n, g) => n + (g.queries?.length ?? 0) + (g.accounts?.length ?? 0), 0));
});

test('the same search reached through two groups runs once, under the first', () => {
  const twice = { groups: [
    { id: 'a', weekly: true, days: 7, queries: [{ terms: 'zine', minLikes: 150 }], accounts: [{ handle: 'akella', minLikes: 100 }] },
    { id: 'b', days: 7, queries: [{ terms: 'zine', minLikes: 150 }, { terms: 'zine', minLikes: 200 }], accounts: [{ handle: 'akella', minLikes: 100 }] },
  ] };
  assert.deepEqual(planSearches(validateConfig(twice), { groups: 'all', now }).map(s => [s.group, s.label, s.minLikes]), [['a', 'zine', 150], ['a', '@akella', 100], ['b', 'zine', 200]]);
});

test('a config that would search the wrong thing is refused with the reason', () => {
  const group = extra => ({ groups: [{ id: 'g', weekly: true, days: 7, queries: [{ terms: 'zine', minLikes: 150 }], ...extra }] });
  assert.doesNotThrow(() => validateConfig(group({})));
  const cases = [
    [{}, /"groups" must be a non-empty list/],
    [group({ id: 'All Posters' }), /group id "All Posters" must be lowercase/],
    [group({ id: 'all' }), /not "all"/],
    [{ groups: [...group({}).groups, ...group({}).groups] }, /group "g" is listed twice/],
    [group({ days: 0 }), /needs "days" from 1 to 90/],
    [group({ screens: 9 }), /"screens" must be from 0 to 5/],
    [group({ weekly: 'yes' }), /"weekly" must be true or false/],
    [group({ weekly: false }), /at least one group must be marked "weekly"/],
    [group({ queries: [] }), /needs at least one query or account/],
    [group({ queries: [{ terms: ' ', minLikes: 150 }] }), /a query without "terms"/],
    [group({ queries: [{ terms: 'zine min_faves:10', minLikes: 150 }] }), /leave filter:videos, min_faves:, since: and until: out of "terms"/],
    [group({ queries: [{ terms: 'zine', minLikes: 0 }] }), /"minLikes" must be a positive whole number/],
    [group({ queries: [{ terms: 'zine', minLikes: 150, required: 1 }] }), /"required" must be true or false/],
    [group({ accounts: [{ handle: '@akella', minLikes: 100 }] }), /invalid handle "@akella"/],
    [group({ accounts: [{ handle: 'akella', minLikes: 100 }, { handle: 'Akella', minLikes: 50 }] }), /lists @Akella twice/],
    [group({ accounts: [{ handle: 'akella' }] }), /@akella needs a positive whole "minLikes"/],
    [{ ...group({}), exclude: '-repos min_faves:10' }, /"exclude" must be text without filter:videos/],
    [{ ...group({}), exclude: 3 }, /"exclude" must be text/],
    [{ ...group({}), skipHandles: [{ handle: '@e1genqq', reason: 'lists' }] }, /skipHandles has an invalid handle "@e1genqq"/],
    [{ ...group({}), skipHandles: [{ handle: 'e1genqq' }] }, /skipHandles: @e1genqq needs a "reason"/],
    [{ ...group({}), skipHandles: [{ handle: 'e1genqq', reason: 'a' }, { handle: 'E1genqq', reason: 'b' }] }, /skipHandles lists @E1genqq twice/],
  ];
  for (const [bad, message] of cases) assert.throws(() => validateConfig(bad), message);
});

test('new posts join the inbox with their group, reviewed candidates are left as they are, and the report counts per group', () => {
  const capturedAt = '2026-11-14T01:00:00.000Z';
  const row = (handle, id, likes) => ({ url: `https://x.com/${handle}/status/${id}`, metrics: `${likes} likes`, author: handle, publishedAt: '2026-11-12' });
  const weekly = extractCandidates([row('one', '2120000000000000011', 400), row('two', '2120000000000000012', 400)], capturedAt, 'q1', { group: 'weekly' });
  const print = extractCandidates([row('two', '2120000000000000012', 400), row('three', '2120000000000000013', 160)], capturedAt, 'q2', { minLikes: 150, group: 'print' });
  assert.equal(weekly[0].group, 'weekly');
  assert.equal('group' in extractCandidates([row('one', '2120000000000000011', 400)], capturedAt, 'q1')[0], false);
  const reviewed = { id: '2120000000000000011', capturedAt: '2026-11-07T01:00:00.000Z', status: 'rejected', reason: 'tool promotion', reviewedAt: '2026-11-08' };
  const merged = mergeCandidates([reviewed], [...weekly, ...print]);
  assert.deepEqual(merged.candidates.map(c => [c.id, c.status, c.group]), [
    ['2120000000000000012', 'pending', 'weekly'], ['2120000000000000013', 'pending', 'print'], ['2120000000000000011', 'rejected', undefined],
  ]);
  assert.equal(merged.candidates.at(-1), reviewed);
  assert.deepEqual([merged.qualifying, merged.added], [3, 2]);
  assert.deepEqual([...merged.groups], [['weekly', { qualifying: 2, added: 1 }], ['print', { qualifying: 1, added: 1 }]]);
});

// A stand-in for Ego Lite's task space: each search URL answers with the rows listed for its query, or times out.
async function runWith(pages, options = {}) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'x-discovery-'));
  const configFile = path.join(dir, 'x-discovery.json'), inbox = path.join(dir, 'inbox.json'), data = path.join(dir, 'inspiration-data.ts');
  await fs.writeFile(data, `export const inspirationItems = [\n${JSON.stringify({ id: 'x-oldmaker-1', tag: 'Animation', post: { handle: 'OldMaker' } })}\n];\n`);
  await fs.writeFile(configFile, JSON.stringify({ skipHandles: [{ handle: 'lister', reason: 'repo lists' }], ...(options.authors ? { authors: options.authors } : {}), groups: [
    { id: 'weekly', weekly: true, days: 7, queries: [{ terms: 'design', minLikes: 100, required: true }], accounts: [{ handle: 'akella', minLikes: 50 }] },
    { id: 'print', days: 30, queries: [{ terms: 'zine', minLikes: 150 }, { terms: 'letterpress', minLikes: 150 }] },
  ] }));
  if (options.existing) await fs.writeFile(inbox, JSON.stringify({ candidates: options.existing }));
  const visited = [], lines = [];
  let current, finished = false;
  const page = {
    goto: async url => { current = new URL(url).searchParams.get('q'); visited.push(current); },
    waitForSelector: async () => {
      if (options.flaky?.has(current.split(' ')[0])) { options.flaky.delete(current.split(' ')[0]); throw new Error('Timeout 20000ms exceeded'); }
      if (!Object.keys(pages).some(key => current.startsWith(key))) throw new Error('Timeout 20000ms exceeded');
    },
    evaluate: async () => pages[Object.keys(pages).find(key => current.startsWith(key))],
  };
  const log = console.log;
  let spaceArgs;
  globalThis.taskSpace = async (...args) => { spaceArgs = args; return { page: () => page, finish: async () => { finished = true; } }; };
  if (options.profiles) globalThis.profiles = async () => options.profiles;
  console.log = line => lines.push(line);
  let error;
  try { await run({ groups: options.groups, limit: options.limit, profile: options.profile, config: configFile, inbox, data, pause: 0 }); } catch (caught) { error = caught; } finally { console.log = log; delete globalThis.taskSpace; delete globalThis.profiles; }
  const written = await fs.readFile(inbox, 'utf8').then(JSON.parse, () => null);
  await fs.rm(dir, { recursive: true });
  return { visited, lines, error, written, finished, spaceArgs };
}
const post = (handle, id, likes) => ({ url: `https://x.com/${handle}/status/${id}`, metrics: `${likes} likes, 9,000 views`, author: handle, publishedAt: '2026-11-12' });

test('a run reads each planned search, writes new candidates with their group and reports each group separately', async () => {
  const reviewed = { id: '2120000000000000021', capturedAt: '2026-11-07T01:00:00.000Z', status: 'published', entry: 'x-one' };
  const got = await runWith({
    design: [post('one', '2120000000000000021', 500), post('two', '2120000000000000022', 99)],
    'from:akella': [post('akella', '2120000000000000023', 60)],
    zine: [post('four', '2120000000000000024', 150)],
  }, { groups: 'all', existing: [reviewed] });
  assert.equal(got.error, undefined);
  assert.deepEqual(got.visited.map(q => q.split(' ')[0]), ['design', 'from:akella', 'zine', 'letterpress', 'letterpress'], 'a search that times out is tried once more');
  assert.deepEqual(got.written.candidates.map(c => [c.id, c.status, c.group, c.watched]), [
    ['2120000000000000023', 'pending', 'weekly', true], ['2120000000000000024', 'pending', 'print', undefined], ['2120000000000000021', 'published', undefined, undefined],
  ]);
  assert.equal(got.lines[0], 'X AI creative video discovery: 3 qualifying posts, 2 new (0 from listed authors, 2 from keyword searches), from 4 searches');
  assert.deepEqual(got.lines.slice(1, -1), [
    '  weekly: 2 qualifying, 1 new; 0/2 searches gave nothing (none)',
    '  print: 1 qualifying, 1 new; 1/2 searches gave nothing (letterpress)',
  ]);
  assert.match(got.lines.at(-1), /^  written to .*inbox\.json$/);
  assert.equal(got.finished, true);
});

test('quote posts, skipped accounts and list or repost text never reach the inbox, and the report counts them', async () => {
  const got = await runWith({ design: [
    { ...post('maker', '2120000000000000031', 500), text: 'I made a little claymation frog' },
    { ...post('quoter', '2120000000000000032', 500), text: 'this is incredible', quote: true },
    { ...post('lister', '2120000000000000033', 500), text: 'my animation' },
    { ...post('reposter', '2120000000000000034', 500), text: 'Who made this 😭' },
    { ...post('hustler', '2120000000000000035', 500), text: '18 GitHub repos for motion' },
  ] });
  assert.deepEqual(got.written.candidates.map(c => c.handle), ['maker']);
  assert.equal('text' in got.written.candidates[0], false, 'the post text is read for the check, not stored');
  assert.equal(got.lines.at(-2), '  skipped before screening: 1 quote post, 1 skipped account, 1 repost, 1 resource list');
});

test('a results page that times out once is read on the retry', async () => {
  const got = await runWith({ design: [post('one', '2120000000000000021', 500)], 'from:akella': [post('akella', '2120000000000000023', 60)] }, { flaky: new Set(['design', 'from:akella']) });
  assert.equal(got.error, undefined);
  assert.deepEqual(got.visited.map(q => q.split(' ')[0]), ['design', 'design', 'from:akella', 'from:akella']);
  assert.deepEqual(got.written.candidates.map(c => c.handle), ['one', 'akella']);
});

test('with no groups named only the weekly group is searched', async () => {
  const got = await runWith({ design: [post('one', '2120000000000000021', 500)] });
  assert.deepEqual(got.visited.map(q => q.split(' ')[0]), ['design', 'from:akella', 'from:akella']);
  assert.deepEqual(got.lines.slice(1, -1), ['  weekly: 1 qualifying, 1 new; 1/2 searches gave nothing (@akella)']);
});

test('the inbox is left unchanged when a required search, or every search of the run, reads nothing', async () => {
  const existing = [{ id: '2120000000000000021', capturedAt: '2026-11-07T01:00:00.000Z', status: 'published', entry: 'x-one' }];
  const loggedOut = await runWith({ 'from:akella': [post('akella', '2120000000000000023', 60)] }, { existing });
  assert.match(loggedOut.error?.message, /^X returned no readable posts; the inbox was left unchanged\. Open x\.com in Ego Lite first and check that it is still logged in\. \(Timeout 20000ms exceeded\)$/);
  assert.deepEqual(loggedOut.visited.map(q => q.split(' ')[0]), ['design', 'design'], 'the run stops at the required search after one retry');
  assert.deepEqual(loggedOut.written, { candidates: existing });

  const empty = await runWith({ design: [] }, { existing });
  assert.match(empty.error?.message, /^X returned no readable posts; the inbox was left unchanged\./);
  const nothing = await runWith({}, { groups: 'print', existing });
  assert.match(nothing.error?.message, /^X returned no readable posts; the inbox was left unchanged\./);
  assert.equal(nothing.visited.length, 4, 'a group with no required search tries all of its searches, each twice, first');
  assert.deepEqual(nothing.written, { candidates: existing });
});

// The author list (owner, 2026-11-28): keyword searches kept bringing fan work, so listed makers are read first.
const authorsFixture = { days: 7, minLikes: 100, list: ['maker_one', 'maker_two', 'OldMaker'].map(handle => ({ handle, added: '2026-11-28', from: 'library: x', why: 'posts own animation' })) };

test('listed authors are searched first, in batches X still answers, without authors the library already has', () => {
  const handles = Array.from({ length: 40 }, (_, i) => `maker_number_${i}`);
  const batches = batchAuthors(handles, '2026-11-21', 100);
  assert.deepEqual(batches.flat(), handles, 'every author once, in list order');
  assert.ok(batches.length > 1);
  for (const batch of batches) assert.ok(makeAuthorQuery(batch, '2026-11-21', 100).length <= 500);
  assert.equal(makeAuthorQuery(['a', 'b'], '2026-11-21', 100), '(from:a OR from:b) -filter:replies -filter:quote filter:videos min_faves:100 since:2026-11-21');

  const withAuthors = validateConfig({ ...groupsFixture, authors: authorsFixture });
  const plan = planSearches(withAuthors, { now, inLibrary: new Set(['oldmaker']) });
  assert.equal(plan[0].kind, 'authors');
  assert.deepEqual(plan[0].handles, ['maker_one', 'maker_two']);
  assert.equal(plan[0].query, '(from:maker_one OR from:maker_two) -filter:replies -filter:quote filter:videos min_faves:100 since:2026-11-07');
  assert.deepEqual(plan.slice(1).map(s => s.group), ['weekly', 'weekly']);
  assert.equal(includesAuthors(withAuthors, 'print'), false, 'a named group runs without the author list');
  assert.deepEqual(planSearches(withAuthors, { groups: 'authors', now }).map(s => s.kind), ['authors']);
  assert.equal(planSearches(withAuthors, { groups: 'all', now })[0].kind, 'authors');

  // The shipped list: every listed author is searched unless the library already has them, and each batch fits.
  // Rebuilt for the AI-only tab (owner, 2026-11-30): AI makers only; the human-made makers moved to `declined` with the reason.
  assert.ok(config.authors.list.length >= 8);
  assert.ok(config.authors.list.some(a => a.handle === 'niceaunties') && config.authors.list.some(a => a.handle === 'Nexoxh'));
  for (const handle of ['kuro_40', 'worldofio', 'kevinbparry', 'thomasma_labs']) assert.match(config.authors.declined.find(e => e.handle === handle)?.reason ?? '', /out of scope since 2026-11-30/, handle);
  const shipped = planSearches(config, { now, inLibrary: new Set(['nexoxh']) }).filter(s => s.kind === 'authors');
  assert.deepEqual(shipped.flatMap(s => s.handles), config.authors.list.map(a => a.handle).filter(h => h !== 'Nexoxh'));
  for (const s of shipped) assert.ok(s.query.length <= 500, `${s.label} is ${s.query.length} characters`);
  for (const a of config.authors.list) assert.ok(!config.skipHandles.some(e => e.handle.toLowerCase() === a.handle.toLowerCase()), `@${a.handle} is listed and skipped`);
  // Refilled 2026-12-06: the daily search had shrunk to three makers (the rest were already in the library). Most listed makers
  // must be ones the library does not have yet, and each batch scrolls four screens so a quieter maker's post is not crowded out.
  const library = new Set(['nexoxh', 'niceaunties', 'antrofrog', 'mxvdxn', 'henrydaubrez', 'kellyeld', 'lordofacca', 'anuragteewari', 'agonyframe', 'haileyailabs', 'jaiostds', 'artedeingenio', 'japan_nobunaga', '99bubbls']);
  const searched = planSearches(config, { now, inLibrary: library }).filter(s => s.kind === 'authors');
  // 2026-12-10 the owner cut six listed makers whose posts were mostly model tests and sponsored showcases, then RatteSub (36 left);
  // 2026-12-21 hero_you__key, whose posts were all held or rejected.
  assert.ok(searched.flatMap(s => s.handles).length >= 34, 'at least 34 listed makers are not in the library yet');
  for (const handle of ['Diesol', 'cfryant', 'studio_oneroom', 'JoshDaws', 'BGKuaci', 'NVTDanh', 'AI_employee_', '__ramu0e__', 'lmlm1523', 'FlowMinds_AI', 'RatteSub'])
    assert.match(config.skipHandles.find(e => e.handle === handle)?.reason ?? '', /owner 2026-12-10/, handle);
  // RatteSub's one accept (Ceres Heart Ep. 6) was taken down as a serial episode, so it would come back as a searched author: it is skipped.
  assert.ok(!config.authors.list.some(a => a.handle === 'RatteSub'), 'RatteSub is off the list: all three posts are rejected');
  assert.ok(searched.every(s => s.screens === 4));
  assert.ok(config.authors.days >= 14, 'listed makers post every week or two, so their window is longer than the keyword one');
  for (const a of config.authors.list.filter(a => a.added === '2026-12-06')) assert.match(a.from, /followed by @|keyword test|known AI filmmaker/, `@${a.handle} says where it was found`);
});

test('an author list that says too little is refused with the reason', () => {
  const group = { groups: [{ id: 'g', weekly: true, days: 7, queries: [{ terms: 'zine', minLikes: 150 }] }] };
  const author = extra => ({ handle: 'maker', added: '2026-11-28', from: 'library: x', why: 'animation', ...extra });
  const cases = [
    [{ days: 0, minLikes: 100, list: [] }, /"authors\.days" must be from 1 to 90/],
    [{ days: 7, minLikes: 0, list: [] }, /"authors\.minLikes" must be a positive whole number/],
    [{ days: 7, minLikes: 100 }, /"authors\.list" must be a list/],
    [{ days: 7, minLikes: 100, list: [author({ handle: '@maker' })] }, /invalid handle "@maker"/],
    [{ days: 7, minLikes: 100, list: [author(), author({ handle: 'Maker' })] }, /@Maker twice/],
    [{ days: 7, minLikes: 100, list: [author({ why: ' ' })] }, /@maker needs "why"/],
    [{ days: 7, minLikes: 100, list: [author({ added: 'today' })] }, /"added" must be a date/],
    [{ days: 7, minLikes: 100, list: [author()], declined: [{ handle: 'maker', reason: 'fan work' }] }, /both listed and declined/],
    [{ days: 7, minLikes: 100, list: [], declined: [{ handle: 'fan' }] }, /authors\.declined: @fan needs a "reason"/],
  ];
  for (const [authors, message] of cases) assert.throws(() => validateConfig({ ...group, authors }), message);
  assert.throws(() => validateConfig({ groups: [{ ...group.groups[0], id: 'authors' }] }), /"authors" is the author list's own id/);
});

test('keyword posts only fill the slots the listed authors left, most likes first', () => {
  const c = (id, likes) => ({ id, likes });
  const got = fillSlots([c('1', 300), c('2', 900), c('known', 50), c('3', 500), c('2', 900)], new Set(['known']), 2);
  assert.deepEqual(got.kept.map(x => x.id), ['2', 'known', '3', '2']);
  assert.equal(got.dropped, 1);
  assert.deepEqual(fillSlots([c('1', 300)], new Set(), 0).kept, []);
});

test('a run reads listed authors first and stops searching once their new posts fill the run', async () => {
  const got = await runWith({
    '(from:maker_one OR from:maker_two)': [post('maker_one', '2120000000000000041', 150), post('maker_two', '2120000000000000042', 120), post('stranger', '2120000000000000043', 9000)],
    design: [post('one', '2120000000000000044', 5000)],
  }, { authors: authorsFixture, limit: 2 });
  assert.equal(got.error, undefined);
  assert.deepEqual(got.visited.map(q => q.split(' ')[0]), ['(from:maker_one'], 'the keyword searches are not needed, and @OldMaker is not searched');
  assert.deepEqual(got.written.candidates.map(c => [c.handle, c.group, c.watched]), [['maker_one', 'authors', true], ['maker_two', 'authors', true]]);
  assert.equal(got.lines[0], 'X AI creative video discovery: 2 qualifying posts, 2 new (2 from listed authors, 0 from keyword searches), from 1 searches; 2 keyword searches not needed');
  assert.equal(got.lines[1], '  1 listed authors already have an entry in the library and were not searched (one video per author)');
});

test('keyword searches fill only what the listed authors left, and library authors are skipped before screening', async () => {
  const got = await runWith({
    '(from:maker_one': [post('maker_one', '2120000000000000051', 150)],
    design: [post('one', '2120000000000000052', 400), post('two', '2120000000000000053', 800), post('OldMaker', '2120000000000000054', 9000)],
  }, { authors: authorsFixture, limit: 2 });
  assert.equal(got.error, undefined);
  assert.deepEqual(got.written.candidates.map(c => c.handle).sort(), ['maker_one', 'two']);
  assert.ok(got.lines.includes('  1 new keyword posts left out: the run already has 2 new candidates'));
  assert.ok(got.lines.includes('  skipped before screening: 1 author already in the library'));
});

test('a run that finds nothing new leaves the inbox file alone, so the daily job opens no pull request', async () => {
  const existing = [{ id: '2120000000000000061', capturedAt: '2026-11-07T01:00:00.000Z', status: 'rejected', reason: 'fan work' }];
  const got = await runWith({ design: [post('one', '2120000000000000061', 500)] }, { existing });
  assert.equal(got.error, undefined);
  assert.deepEqual(got.written, { candidates: existing }, 'not rewritten, not even updatedAt');
  assert.match(got.lines.at(-1), /^  nothing new; .* left unchanged$/);
});

test('rejections from a run without a pull request are carried to the next run and never undo a decision', async () => {
  const row = (id, status, extra = {}) => ({ id, capturedAt: '2026-11-20T01:00:00.000Z', status, ...extra });
  const merged = applyCarried([row('1', 'pending'), row('2', 'published', { entry: 'x' }), row('4', 'rejected', { reason: 'master' })],
    [row('1', 'rejected', { reason: 'fan work' }), row('2', 'rejected', { reason: 'late' }), row('3', 'rejected', { reason: 'repost' }), row('5', 'pending'), row('4', 'rejected', { reason: 'carried' })]);
  assert.deepEqual(merged.candidates.map(c => [c.id, c.status, c.reason]), [['1', 'rejected', 'fan work'], ['2', 'published', undefined], ['3', 'rejected', 'repost'], ['4', 'rejected', 'master']]);
  assert.equal(merged.applied, 2);

  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'x-carry-'));
  const inbox = path.join(dir, 'inbox.json'), carry = path.join(dir, 'state', 'carry.json');
  await fs.writeFile(inbox, JSON.stringify({ updatedAt: 'then', candidates: [row('1', 'rejected', { reason: 'fan work' }), row('2', 'pending')] }));
  assert.equal(await saveCarried(carry, inbox), 1);
  await fs.writeFile(inbox, JSON.stringify({ updatedAt: 'master', candidates: [row('2', 'pending')] }));
  assert.equal(await loadCarried(carry, inbox), 1);
  const back = JSON.parse(await fs.readFile(inbox, 'utf8'));
  assert.equal(back.updatedAt, 'master');
  assert.deepEqual(back.candidates.map(c => [c.id, c.status]), [['1', 'rejected'], ['2', 'pending']]);
  assert.equal(await loadCarried(path.join(dir, 'missing.json'), inbox), 0);
  await fs.rm(dir, { recursive: true });
});

test('the library handles come from the shipped data file, lowercased', async () => {
  const handles = await libraryHandles();
  assert.ok(handles.has('nexoxh') && handles.has('niceaunties'));
  assert.ok([...handles].every(h => h === h.toLowerCase()));
});

test('a run keeps one new post per author, the one with the most likes', async () => {
  const c = (id, handle, likes) => ({ id, handle, likes });
  assert.deepEqual(onePerAuthor([c('1', 'a', 100), c('2', 'A', 300), c('3', 'b', 50), c('old', 'a', 900)], new Set(['old'])).map(x => x.id), ['2', '3', 'old']);
  const got = await runWith({
    '(from:maker_one': [post('maker_one', '2120000000000000071', 150), post('maker_one', '2120000000000000072', 400)],
    design: [post('maker_one', '2120000000000000073', 5000), post('one', '2120000000000000074', 600)],
  }, { authors: authorsFixture, limit: 5 });
  assert.deepEqual(got.written.candidates.map(c => c.id).sort(), ['2120000000000000072', '2120000000000000074']);
});

// 2026-12-06: the 10:00 run opened its task space in a profile that was not logged in to X and read no posts.
test('the run opens its task space in the named Ego Lite profile, or else the default one', async () => {
  const list = [{ id: 'Profile 2', name: 'claude', isDefault: false }, { id: 'Profile 1', name: 'Nicole', isDefault: true }];
  assert.equal(pickProfile(list), 'Profile 1');
  assert.equal(pickProfile(list, 'Profile 2'), 'Profile 2');
  assert.equal(pickProfile(list, 'claude'), 'Profile 2');
  assert.throws(() => pickProfile(list, 'Claude'), /No Ego Lite profile "Claude"\. Profiles: Profile 2 \(claude\), Profile 1 \(Nicole\)/);
  assert.equal(pickProfile([]), undefined);
  assert.throws(() => pickProfile([], 'Profile 1'), /No Ego Lite profile "Profile 1": Ego Lite listed no profiles/);
  assert.equal(pickProfile([{ id: 'Profile 3', name: 'AR' }]), undefined);
  const pages = { design: [post('maker', '2120000000000000091', 500)] };
  const byDefault = await runWith(pages, { profiles: list });
  assert.deepEqual(byDefault.spaceArgs[1], { profileId: 'Profile 1' });
  const named = await runWith(pages, { profiles: list, profile: 'claude' });
  assert.deepEqual(named.spaceArgs[1], { profileId: 'Profile 2' });
  const without = await runWith(pages);
  assert.equal(without.spaceArgs.length, 1);
});

// X unmounts posts that scroll out of view. Reading once after the last scroll lost a batch's top posts (dry run 2026-12-06).
test('a results page is read after every scroll, so the posts X unmounts on the way down are kept', async () => {
  const windows = [['a', 'b', 'c'], ['c', 'd', 'e'], ['e', 'f'], ['f', 'g']].map(ids => ids.map(id => ({ url: `https://x.com/m/status/212000000000000000${id.charCodeAt(0) % 10}`, id })));
  let shown = 0;
  const page = {
    goto: async () => {}, waitForSelector: async () => {},
    evaluate: async fn => { if (/scrollBy/.test(String(fn))) { shown = Math.min(shown + 1, windows.length - 1); return; } return windows[shown]; },
  };
  const rows = await readRows(page, 'https://x.com/search?q=x', 3);
  assert.deepEqual(rows.map(row => row.id), ['a', 'b', 'c', 'd', 'e', 'f', 'g']);
  assert.deepEqual(mergeRows([{ url: 'u1' }], [{ url: 'u1' }, { url: 'u2' }, { url: 'u2' }]).map(row => row.url), ['u1', 'u2']);
});

// No Chinese-language videos (owner, 2026-12-07): the Chinese AI-short query (cn-ai-short) left the config, and no keyword search
// may target Chinese captions again. Japanese searches stay; Chinese makers still arrive through the English queries and the author list.
test('no keyword search targets Chinese-language posts', async () => {
  const { mostlyChinese } = await import('./screening-rubric.mjs');
  assert.ok(!config.groups.some(g => g.id === 'cn-ai-short'));
  for (const s of planSearches(config, { groups: 'all', now }).filter(s => s.kind !== 'authors')) {
    const words = s.label.replace(/(^|\s)-\S+/g, ' ');
    assert.ok(!mostlyChinese(words) && !/AI短片|AI动画|AI微电影|AIGC短片|AI电影|我做的/.test(words), `${s.group}: ${s.label}`);
  }
});
