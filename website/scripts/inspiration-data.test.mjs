import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { importTs } from './ts-module.mjs';
import { TOOLS } from './tool-credits.mjs';
const { PLATFORMS, isPlatformVideo, platformEmbed } = await importTs(new URL('../src/platform-video.ts', import.meta.url).pathname);
const { sectionOf } = await importTs(new URL('../src/inspiration-sections.ts', import.meta.url).pathname);
const { PORTFOLIO_PLATFORMS, isPortfolioPost, portfolioMatches, portfolioCard, portfolioLarge } = await importTs(new URL('../src/portfolio-post.ts', import.meta.url).pathname);
// The data module is plain JSON literals, so CI on Node 22 can read it without a TS loader.
const source = fs.readFileSync(new URL('../src/inspiration-data.ts', import.meta.url), 'utf8');
const read = name => { const start = source.indexOf(`export const ${name} = `); assert.ok(start >= 0, name); const from = source.indexOf('[', start); return JSON.parse(source.slice(from, source.indexOf('\n];', from) + 2)); };
const items = read('inspirationItems'), topics = read('inspirationTopics');
const date = /^\d{4}-\d{2}-\d{2}$/;

test('every external reference records provenance; unknown designers stay null', () => {
  assert.equal(new Set(items.map(i => i.id)).size, items.length);
  for (const i of items) {
    assert.equal(new URL(i.url).protocol, 'https:', i.id);
    assert.equal(i.source, 'link-only', i.id);
    assert.ok(i.publisher?.trim(), i.id);
    assert.ok(['official-site', 'product-page', 'documentation', 'social-post', 'youtube-video', 'threads-post', 'platform-video', 'portfolio-post'].includes(i.kind), i.id);
    assert.ok(i.designer === null || i.designer.trim(), i.id);
    assert.match(i.checkedAt, date, i.id);
    assert.ok(Number.isFinite(Date.parse(i.addedAt)), `${i.id}: first collection timestamp`);
  }
});

test('best-practice entries and other X links carry the oEmbed fields their card renders', () => {
  for (const i of items.filter(i => (i.category === 'practice' && !['youtube-video','threads-post','platform-video','portfolio-post'].includes(i.kind)) || i.post || i.kind === 'social-post')) {
    assert.ok(i.post, i.id); assert.equal(i.kind, 'social-post', i.id); assert.equal(i.source, 'link-only', i.id);
    const m = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)(?:\/photo\/(\d+))?$/.exec(i.url); assert.ok(m, i.id);
    assert.equal(i.post.handle, m[1], i.id); assert.equal(i.post.id, m[2], i.id);
    // One picture of a photo post: the link opens that picture on X, and the entry is filed as the page, interface or design work it shows.
    if (m[3] || 'photo' in i.post) {
      assert.ok(Number.isInteger(i.post.photo) && i.post.photo >= 1, i.id); assert.equal(m[3], String(i.post.photo), i.id); assert.ok(i.post.hasMedia, i.id);
      // A brand, illustration, poster or print picture (owner, 2026-12-02) is a still of design work, filed by its design tag.
      assert.ok(['landing', 'product', 'flow'].includes(i.category) || (i.category === 'practice' && ['Branding', 'Illustration', 'Poster', 'Print'].includes(i.tag)), i.id); assert.equal(i.id, `x-${i.post.handle.toLowerCase()}-${i.post.id.slice(-6)}-${String(i.post.photo).padStart(2, '0')}`, i.id);
    } else assert.equal(i.category, 'practice', i.id);
    // A media-only post has no text; it must then carry media and the no-linguistic-content language tag.
    assert.ok(i.post.author.trim() && typeof i.post.text === 'string' && typeof i.post.hasMedia === 'boolean', i.id);
    if (!i.post.text.trim()) { assert.ok(i.post.hasMedia, i.id); assert.equal(i.post.lang, 'zxx', i.id); }
    if (i.via) assert.match(i.via, /^https:\/\/[^/]+\//, i.id);
    assert.doesNotMatch(i.post.text, /&(amp|lt|gt|quot|#\d+);/, `${i.id}: store decoded text`); assert.match(i.post.date, date, i.id);
    assert.doesNotMatch(i.focus.zh + i.application.zh + i.name, /TODO/, i.id);
  }
});

test('YouTube entries name their video and have no X post fields', () => {
  for (const i of items.filter(i => i.kind === 'youtube-video' || (i.video && i.kind !== 'platform-video'))) {
    assert.equal(i.kind, 'youtube-video', i.id); assert.ok(!i.post, i.id); assert.equal(i.source, 'link-only', i.id); assert.equal(i.category, 'practice', i.id);
    assert.equal(i.video.platform, 'youtube', i.id); assert.match(i.video.id, /^[A-Za-z0-9_-]{11}$/, i.id);
    assert.equal(i.url, `https://www.youtube.com/watch?v=${i.video.id}`, i.id); assert.equal(i.id, `yt-${i.video.id}`, i.id);
    assert.ok(i.video.channel?.trim(), i.id); if (i.video.date) assert.match(i.video.date, date, i.id); if ('seconds' in i.video) assert.ok(i.video.seconds > 0, i.id);
    assert.doesNotMatch(i.focus.zh + i.application.zh + i.name, /TODO/, i.id);
  }
});

test('Threads video entries retain an original public post identity and no X or YouTube fields',()=>{
 for(const i of items.filter(i=>i.kind==='threads-post'||i.thread)){
  assert.equal(i.kind,'threads-post',i.id);assert.equal(i.category,'practice',i.id);assert.ok(!i.post&&!i.video,i.id);
  const p=i.thread;assert.match(p.id,/^[A-Za-z0-9_-]{11}$/,i.id);assert.match(p.handle,/^[A-Za-z0-9_][A-Za-z0-9._]{0,29}$/,i.id);
  assert.equal(i.id,`threads-${p.id}`);assert.equal(i.url,`https://www.threads.com/@${p.handle}/post/${p.id}`,i.id);
  assert.ok(p.author.trim()&&typeof p.text==='string'&&p.lang,i.id);assert.match(p.date,date,i.id);
  if(p.seconds)assert.ok(p.seconds>0,i.id);if(p.embedHeight)assert.ok(Number.isInteger(p.embedHeight)&&p.embedHeight>=400&&p.embedHeight<=1600,i.id);
 }
});

// The Videos tab is AI creative work only (owner, 2026-11-30), so a platform video filed there must carry `ai: true`. A human-made
// motion piece from a video platform (Vimeo and the like) may sit in Design in motion with a design tag (owner, 2026-12-11).
const platformVideoNeedsAi = i => sectionOf(i) === 'videos';
test('a platform video needs ai: true only when its tag files it under the Videos tab', () => {
  const v = tag => ({ kind: 'platform-video', category: 'practice', tag });
  for (const tag of ['Animation', 'Live-action style', 'Music video', 'VFX', 'Code to video']) assert.equal(platformVideoNeedsAi(v(tag)), true, tag);
  for (const tag of ['Motion', 'Interaction', 'Branding', 'Poster', 'Web']) assert.equal(platformVideoNeedsAi(v(tag)), false, tag);
  const human = items.filter(i => i.kind === 'platform-video' && !i.ai);
  assert.ok(human.length >= 1 && human.every(i => sectionOf(i) === 'design-motion'), 'human-made platform videos sit in Design in motion');
});

// A video on another platform (platform-video.ts): the link is that platform's page for the stored id, so the official player can only
// load that video; a poster, when stored, is the platform's own HTTPS address with its real size. Nothing is hosted here.
test('platform video entries hold their platform, id, credit and an address that matches them', () => {
  for (const i of items.filter(i => i.kind === 'platform-video')) {
    assert.ok(isPlatformVideo(i.video), i.id); assert.ok(!i.post && !i.thread, i.id); assert.equal(i.category, 'practice', i.id);
    if (platformVideoNeedsAi(i)) assert.equal(i.ai, true, `${i.id}: a platform video on the Videos tab is AI-made`);
    const v = i.video, spec = PLATFORMS[v.platform]; assert.equal(spec.page.exec(i.url)?.[1], v.id, i.id); assert.equal(i.id, `${v.platform}-${v.id}`, i.id);
    if (spec.embed) assert.ok(platformEmbed(v, i.url), i.id); else assert.equal(platformEmbed(v, i.url), null, i.id);
    assert.ok(v.channel?.trim(), i.id); if (v.channelUrl) assert.equal(new URL(v.channelUrl).protocol, 'https:', i.id);
    if (v.date) assert.match(v.date, date, i.id); if ('seconds' in v) assert.ok(v.seconds > 0, i.id);
    if (v.poster) { assert.equal(new URL(v.poster.url).protocol, 'https:', i.id); assert.ok(Number.isInteger(v.poster.width) && Number.isInteger(v.poster.height) && v.poster.width > 0 && v.poster.height > 0, i.id); }
  }
});

// Xiaohongshu share links carry an xsec_token from the logged-in browser that found the note: it belongs to that account and expires,
// so a record stores the plain note address only (owner, 2026-12-06). Logged-out visitors see a login wall either way.
test('xiaohongshu links are stored without a token or any query string', () => {
  for (const i of items) for (const value of [i.url, i.video?.channelUrl].filter(Boolean)) {
    if (!/xiaohongshu\.com|rednote\.com|xhslink\.com/.test(value)) continue;
    assert.ok(!/xsec_token|xsec_source/.test(value), `${i.id}: ${value}`);
    assert.equal(new URL(value).search, '', `${i.id}: ${value}`);
  }
});

test('the platform player refuses an address that does not carry the stored id', () => {
  assert.equal(platformEmbed({ platform: 'vimeo', id: '123456789', channel: 'a', channelUrl: null }, 'https://vimeo.com/123456789'), 'https://player.vimeo.com/video/123456789?dnt=1&autoplay=1');
  assert.equal(platformEmbed({ platform: 'vimeo', id: '123456789', channel: 'a', channelUrl: null }, 'https://vimeo.com/987654321'), null);
  assert.equal(platformEmbed({ platform: 'bilibili', id: 'BV1xx411c7mD', channel: 'a', channelUrl: null }, 'https://www.bilibili.com/video/BV1xx411c7mD/'), 'https://player.bilibili.com/player.html?bvid=BV1xx411c7mD&autoplay=1&high_quality=1');
  assert.equal(platformEmbed({ platform: 'xiaohongshu', id: '0123456789abcdef01234567', channel: 'a', channelUrl: null }, 'https://www.xiaohongshu.com/explore/0123456789abcdef01234567'), null);
  assert.equal(isPlatformVideo({ platform: 'youtube', id: 'aaaaaaaaaaa' }), false); assert.equal(isPlatformVideo({ platform: 'douyin', id: 'javascript:1' }), false);
});

// `madeWith` (tool-credits.mjs, 2026-12-30) names the AI tools a later collection page can gather works by; it is filled for new accepts only.
test('an entry that records its AI tools uses known ids, once each', () => {
  for (const i of items.filter(i => 'madeWith' in i)) assert.ok(Array.isArray(i.madeWith) && i.madeWith.length && new Set(i.madeWith).size === i.madeWith.length && i.madeWith.every(id => Object.hasOwn(TOOLS, id)), i.id);
});

// Design work on Dribbble, Behance or Figma Community (portfolio-post.ts, owner 2026-12-04): the link is the post for the stored id, the maker
// is named with a profile on the same platform, and the cover is the platform's own image at its real size. Link-only; nothing is hosted.
test('portfolio post entries hold their platform, id, maker and cover, and an address that matches them', () => {
  const posts = items.filter(i => i.kind === 'portfolio-post');
  assert.ok(posts.length >= 2, 'the first examples are in the library');
  for (const i of posts) {
    assert.ok(isPortfolioPost(i.portfolio), i.id); assert.ok(!i.post && !i.thread && !i.video, i.id); assert.equal(i.category, 'practice', i.id);
    const p = i.portfolio; assert.ok(portfolioMatches(p, i.url), i.id); assert.equal(i.id, `${p.platform}-${p.id}`, i.id);
    assert.equal(i.designer, p.maker, i.id); assert.equal(i.publisher, p.maker, i.id); assert.equal(i.verification, 'public-post', i.id);
    if (p.date) assert.match(p.date, date, i.id);
    assert.ok(Number.isInteger(p.cover.width) && Number.isInteger(p.cover.height), i.id);
    if ('ai' in i) assert.equal(i.ai, true, i.id);
  }
});

test('a portfolio record that does not hold together is refused, and cards ask the platform for its smaller copy', () => {
  const post = { platform: 'behance', id: '245685841', maker: 'A', makerUrl: 'https://www.behance.net/a', cover: { url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/1d9a25245685841.6ac51de4a77c0.png', width: 1400, height: 788 } };
  assert.equal(isPortfolioPost(post), true);
  assert.equal(portfolioMatches(post, 'https://www.behance.net/gallery/245685841/Bizarre'), true);
  assert.equal(portfolioMatches(post, 'https://www.behance.net/gallery/999999999/Other'), false);
  for (const bad of [{ ...post, platform: 'pinterest' }, { ...post, id: '12' }, { ...post, maker: ' ' }, { ...post, makerUrl: 'https://evil.example/a' }, { ...post, makerUrl: 'https://dribbble.com/a' },
    { ...post, cover: { ...post.cover, url: 'https://evil.example/x.png' } }, { ...post, cover: { ...post.cover, width: 0 } }, { ...post, cover: undefined }])
    assert.equal(isPortfolioPost(bad), false, JSON.stringify(bad));
  assert.equal(portfolioCard(post), 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1d9a25245685841.6ac51de4a77c0.png');
  // Behance has no 1400 copy of an image narrower than that; its cover is stored at `hd` and asks for the copy of that size.
  assert.equal(portfolioCard({ ...post, cover: { url: 'https://mir-s3-cdn-cf.behance.net/project_modules/hd/5a4bb4259370847.6b104c280303e.png', width: 1080, height: 1920 } }), 'https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/5a4bb4259370847.6b104c280303e.png');
  for (const i of items) if (i.portfolio?.platform === 'behance' && i.portfolio.cover.width < 1400) assert.doesNotMatch(portfolioCard(i.portfolio), /\/1400_webp\//, i.id);
  const shot = { platform: 'dribbble', id: '27695917', maker: 'B', makerUrl: 'https://dribbble.com/b', cover: { url: 'https://cdn.dribbble.com/userupload/48892584/file/1e20974cc13a6586ba413dd200819d7c.png?resize=1600x1200', width: 1600, height: 1200 } };
  assert.equal(isPortfolioPost(shot), true); assert.equal(portfolioMatches(shot, 'https://dribbble.com/shots/27695917-Auren-Branding-Product-Art-Direction'), true);
  assert.equal(portfolioCard(shot), 'https://cdn.dribbble.com/userupload/48892584/file/1e20974cc13a6586ba413dd200819d7c.png?format=webp&resize=800x600&vertical=center');
  assert.equal(portfolioLarge(shot), 'https://cdn.dribbble.com/userupload/48892584/file/1e20974cc13a6586ba413dd200819d7c.png?format=webp&resize=1600x1200&vertical=center');
  const file = { platform: 'figma-community', id: '1529932739396860076', maker: 'C', makerUrl: 'https://www.figma.com/@c', cover: { url: 'https://s3-alpha.figma.com/hub/file/2251065976681826440/b10f0179-2a05-4c11-8e59-d8a5afeec8ba-cover.png', width: 1427, height: 964 } };
  assert.equal(isPortfolioPost(file), true); assert.equal(portfolioMatches(file, 'https://www.figma.com/community/file/1529932739396860076/fortune-cookie'), true);
  assert.equal(portfolioCard(file), file.cover.url, 'Figma serves no smaller copy of a file cover, so the stored address stands');
  const carousel = { ...file, cover: { ...file.cover, url: 'https://s3-figma-hubfile-images-production-cdn-cgi.figma.com/cdn-cgi/image/format=auto,quality=auto,width=1600,height=960/hub/file/carousel/img/0aad/0c6a' } };
  assert.equal(portfolioCard(carousel), 'https://s3-figma-hubfile-images-production-cdn-cgi.figma.com/cdn-cgi/image/format=auto,quality=auto,width=800/hub/file/carousel/img/0aad/0c6a');
  assert.deepEqual(Object.keys(PORTFOLIO_PLATFORMS).sort(), ['behance', 'dribbble', 'figma-community']);
});

test('topics stay small, dated and point at existing references', () => {
  const ids = new Set(items.map(i => i.id));
  for (const t of topics) {
    assert.ok(t.items.length > 0 && t.items.length <= 12, t.id);
    assert.equal(new Set(t.items).size, t.items.length, t.id);
    for (const id of t.items) assert.ok(ids.has(id), `${t.id}: ${id}`);
    assert.match(t.linksCheckedAt, date, t.id);
  }
});

// RFC-005 P1: our own notes are values per language, never positional pairs; both published languages are written.
test('every note, topic and source label is written in both languages', () => {
  const sources = read('inspirationSources');
  const fields = [...items.flatMap(i => [[`${i.id}.focus`, i.focus], [`${i.id}.application`, i.application]]),
    ...topics.flatMap(t => [[`${t.id}.title`, t.title], [`${t.id}.task`, t.task]]), ...sources.map(s => [`${s.name}.type`, s.type])];
  for (const [name, value] of fields) {
    assert.ok(value && !Array.isArray(value), name);
    assert.deepEqual(Object.keys(value), ['zh', 'en'], name);
    assert.ok(value.zh.trim() && value.en.trim(), name);
  }
});

// A breakdown is hand-written from opening the site: dated, and every part written in both languages.
test('every breakdown is dated and complete in both languages', () => {
  // Notion's breakdown left with its entry in the low-score takedown (owner, 2026-12-04); it can be restored from git.
  const analysed = items.filter(i => i.analysis);
  assert.ok(analysed.length >= 4);
  for (const { id, analysis: a } of analysed) {
    assert.match(a.checkedAt, /^\d{4}-\d{2}-\d{2}$/, id);
    for (const key of ['structure', 'learn', 'avoid']) { assert.deepEqual(Object.keys(a[key]), ['zh', 'en'], `${id}.${key}`); assert.ok(a[key].zh.trim() && a[key].en.trim(), `${id}.${key}`); assert.ok(/[㐀-鿿]/.test(a[key].zh) && /[A-Za-z]{3}/.test(a[key].en), `${id}.${key} languages`); }
    assert.ok(a.measured.zh.length >= 2 && a.measured.zh.length === a.measured.en.length, `${id}.measured`);
    assert.ok([...a.measured.zh, ...a.measured.en].every(v => v.trim()), id);
  }
});

test('each public reference has a design reading, a use case and a preview source', async () => {
  const { noteBlocks } = await importTs(new URL('../src/card-text.ts', import.meta.url).pathname);
  const { diagramOf } = await importTs(new URL('../src/platform-video.ts', import.meta.url).pathname);
  const data = file => JSON.parse(fs.readFileSync(new URL('../src/' + file, import.meta.url), 'utf8'));
  const previews = data('link-previews.json'), media = data('x-media.json');
  const seen = {zh:new Set(), en:new Set()};
  for (const i of items.filter(i => sectionOf(i) !== 'videos')) {
    for (const l of ['zh', 'en']) {
      const id = i.id + '.' + l, study = i.study?.takeaway[l];
      assert.ok(i.application[l].trim() && i.focus[l].trim(), id);
      if (i.study) {
        assert.ok(study?.trim() && study !== i.focus[l] && study !== i.application[l], id);
        assert.ok(!seen[l].has(study), id);
        seen[l].add(study);
      } else assert.ok(noteBlocks(i.focus[l], l) || i.analysis, id);
    }
    const diagram = i.video && diagramOf(i.video);
    if (diagram) assert.ok(fs.existsSync(new URL('../public' + diagram.url, import.meta.url)), i.id);
    else assert.ok(previews[i.id]?.image || media[i.id]?.poster || i.portfolio?.cover.url || i.video?.poster || i.video?.platform === 'youtube', i.id);
  }
});
