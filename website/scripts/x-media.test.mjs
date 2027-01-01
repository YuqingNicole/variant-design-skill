import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { pickMedia, pickPhoto, syndicationToken, collect, fromFxtwitter, postMedia } from './x-media.mjs';

const v = (w, h, bitrate) => ({ content_type: 'video/mp4', bitrate, url: `https://video.twimg.com/amplify_video/1/vid/avc1/${w}x${h}/a.mp4` });

test('picks the largest mp4 up to 720p for the detail and the lowest-bitrate one for the feed, with poster, size and a larger avatar', () => {
  const json = { user: { profile_image_url_https: 'https://pbs.twimg.com/profile_images/1/a_normal.jpg' },
    mediaDetails: [{ type: 'video', media_url_https: 'https://pbs.twimg.com/thumb.jpg', original_info: { width: 1440, height: 900 },
      video_info: { variants: [{ content_type: 'application/x-mpegURL', url: 'https://video.twimg.com/pl/a.m3u8' }, v(432, 270, 256000), v(1152, 720, 2176000), v(1440, 900, 10368000)] } }] };
  assert.deepEqual(pickMedia(json), { video: 'https://video.twimg.com/amplify_video/1/vid/avc1/1152x720/a.mp4', feed: 'https://video.twimg.com/amplify_video/1/vid/avc1/432x270/a.mp4', poster: 'https://pbs.twimg.com/thumb.jpg', width: 1440, height: 900, avatar: 'https://pbs.twimg.com/profile_images/1/a_bigger.jpg' });
});

test('a post without video yields nothing; the token matches the embed widget', () => {
  assert.equal(pickMedia({ mediaDetails: [{ type: 'photo' }] }), null);
  assert.equal(pickMedia({}), null);
  assert.match(syndicationToken('2114898325451444419'), /^[0-9a-z]+$/);
});

test('stored media belongs to X post entries and streams from X', () => {
  const source = fs.readFileSync(new URL('../src/inspiration-data.ts', import.meta.url), 'utf8');
  const from = source.indexOf('[', source.indexOf('export const inspirationItems = '));
  const items = new Map(JSON.parse(source.slice(from, source.indexOf('\n];', from) + 2)).map(i => [i.id, i]));
  for (const [id, m] of Object.entries(JSON.parse(fs.readFileSync(new URL('../src/x-media.json', import.meta.url), 'utf8')))) {
    const post = items.get(id)?.post; assert.ok(post, id);
    // A picture of a photo post has only its poster; every other record streams a video.
    if (post.photo) { assert.equal(m.video, undefined, id); assert.match(m.poster, /^https:\/\/pbs\.twimg\.com\/media\//, id); assert.ok(m.width > 0 && m.height > 0, id); continue; }
    assert.match(m.video, /^https:\/\/video\.twimg\.com\/[^?]+\.mp4(\?tag=\d+)?$/, id);
    if (m.feed !== undefined) { assert.match(m.feed, /^https:\/\/video\.twimg\.com\/[^?]+\.mp4(\?tag=\d+)?$/, id); assert.notEqual(m.feed, m.video, id); }
    assert.match(m.poster, /^https:\/\/pbs\.twimg\.com\//, id);
    assert.ok(m.width > 0 && m.height > 0, id);
  }
});

test('a photo post yields the picture at its 1-based index as a poster without video, and nothing past the last one', () => {
  const photo = (n, w) => ({ type: 'photo', media_url_https: `https://pbs.twimg.com/media/${n}.jpg`, original_info: { width: w, height: 4096 } });
  const json = { user: { profile_image_url_https: 'https://pbs.twimg.com/profile_images/1/a_normal.jpg' }, mediaDetails: [photo('a', 3033), photo('b', 1941)] };
  assert.deepEqual(pickPhoto(json, 2), { poster: 'https://pbs.twimg.com/media/b.jpg', width: 1941, height: 4096, avatar: 'https://pbs.twimg.com/profile_images/1/a_bigger.jpg' });
  assert.equal(pickPhoto(json, 3), null);
  assert.equal(pickMedia(json), null);
});

test('the pictures of one photo post become separate records from a single request', async () => {
  const asked = [];
  const json = { mediaDetails: [1, 2].map(n => ({ type: 'photo', media_url_https: `https://pbs.twimg.com/media/${n}.jpg`, original_info: { width: 3, height: 4 } })) };
  const posts = [1, 2, 3].map(n => ({ id: `p-${n}`, post: { id: '9', photo: n } }));
  const { out, added } = await collect({ posts, today: '2026-11-25', fetchJson: async id => { asked.push(id); return { ok: true, json: async () => json }; } });
  assert.deepEqual(asked, ['9']); assert.deepEqual(added, ['p-1', 'p-2']);
  assert.equal(out['p-2'].poster, 'https://pbs.twimg.com/media/2.jpg'); assert.equal(out['p-2'].video, undefined);
});

const answer = poster => ({ ok: true, json: async () => ({ mediaDetails: [{ type: 'video', media_url_https: poster, video_info: { variants: [v(1152, 720, 1)] } }] }) });

test('a run fetches only posts without a record and leaves the stored ones as they are', async () => {
  const stored = { old: { video: 'https://video.twimg.com/old.mp4', poster: 'https://pbs.twimg.com/old.jpg', fetchedAt: '2026-11-01' } };
  const asked = [];
  const { out, added } = await collect({ posts: [{ id: 'old', post: { id: '1' } }, { id: 'fresh', post: { id: '2' } }], stored, today: '2026-11-19',
    fetchJson: async id => { asked.push(id); return answer('https://pbs.twimg.com/new.jpg'); } });
  assert.deepEqual(asked, ['2']); assert.deepEqual(added, ['fresh']);
  assert.equal(out.old, stored.old); assert.equal(out.fresh.poster, 'https://pbs.twimg.com/new.jpg'); assert.equal(out.fresh.fetchedAt, '2026-11-19');
});

test('a post X does not answer for adds nothing, and refresh re-reads every post but keeps a record when X gives none', async () => {
  const stored = { a: { video: 'x', poster: 'p', fetchedAt: 'then', coverAt: 2.5 }, b: { video: 'y', poster: 'q', fetchedAt: 'then' } };
  const posts = [{ id: 'a', post: { id: '1' } }, { id: 'b', post: { id: '2' } }, { id: 'c', post: { id: '3' } }];
  const none = await collect({ posts, stored, fetchJson: async () => ({ ok: false, status: 404 }) });
  assert.deepEqual(none.added, []); assert.deepEqual(Object.keys(none.out), ['a', 'b']);
  const asked = [];
  const again = await collect({ posts, stored, refresh: true, today: '2026-11-19', fetchJson: async id => { asked.push(id); if (id === '2') throw new Error('timeout'); return id === '1' ? answer('https://pbs.twimg.com/a2.jpg') : { ok: false, status: 404 }; } });
  assert.deepEqual(asked, ['1', '2', '3']); assert.deepEqual(again.added, ['a']);
  assert.equal(again.out.a.poster, 'https://pbs.twimg.com/a2.jpg'); assert.equal(again.out.a.coverAt, 2.5, 'the chosen frame survives a refresh'); assert.equal(again.out.b, stored.b);
});

test('one variant only: the feed plays the detail\'s file, so no feed field is stored', () => {
  const json = { mediaDetails: [{ type: 'video', media_url_https: 'https://pbs.twimg.com/t.jpg', original_info: { width: 1, height: 1 }, video_info: { variants: [v(720, 720, 950000)] } }] };
  assert.equal('feed' in pickMedia(json), false);
});

test('--feed adds the small file to stored video records without one and changes nothing else', async () => {
  const stored = { a: { video: 'https://video.twimg.com/a.mp4', poster: 'https://pbs.twimg.com/a.jpg', fetchedAt: '2026-11-01' }, b: { video: 'https://video.twimg.com/b.mp4', feed: 'https://video.twimg.com/b-small.mp4', poster: 'https://pbs.twimg.com/b.jpg', fetchedAt: '2026-11-01' }, p: { poster: 'https://pbs.twimg.com/media/p.jpg', fetchedAt: '2026-11-01' } };
  const json = { mediaDetails: [{ type: 'video', media_url_https: 'https://pbs.twimg.com/changed.jpg', video_info: { variants: [v(320, 320, 256000), v(720, 720, 950000)] } }] };
  const asked = [], posts = [{ id: 'a', post: { id: '1' } }, { id: 'b', post: { id: '2' } }, { id: 'p', post: { id: '3', photo: 1 } }];
  const { out, added } = await collect({ posts, stored, feed: true, fetchJson: async id => { asked.push(id); return { ok: true, json: async () => json }; } });
  assert.deepEqual(asked, ['1']); assert.deepEqual(added, ['a']);
  assert.deepEqual(out.a, { ...stored.a, feed: 'https://video.twimg.com/amplify_video/1/vid/avc1/320x320/a.mp4' });
  assert.equal(out.b, stored.b); assert.equal(out.p, stored.p);
});

const fx = { tweet: { author: { avatar_url: 'https://pbs.twimg.com/profile_images/1/a_200x200.jpg' }, media: { all: [{ type: 'video', url: 'https://video.twimg.com/a/1920x1080/v.mp4', thumbnail_url: 'https://pbs.twimg.com/t.jpg', width: 1920, height: 1080,
  variants: [{ url: 'https://video.twimg.com/a/pl/v.m3u8', content_type: 'application/x-mpegURL' }, v(480, 270, 256000), v(1280, 720, 2176000), v(1920, 1080, 10368000)] }] } } };
const http = (status, body) => ({ ok: status === 200, status, json: async () => body });

test('fxtwitter\'s answer gives the same record as the embed endpoint: 720p, the small feed file, poster, size and the larger avatar', () => {
  assert.deepEqual(pickMedia(fromFxtwitter(fx)), { video: v(1280, 720).url, feed: v(480, 270).url, poster: 'https://pbs.twimg.com/t.jpg', width: 1920, height: 1080, avatar: 'https://pbs.twimg.com/profile_images/1/a_bigger.jpg' });
});

test('postMedia asks fxtwitter only when the embed endpoint fails (403 for every post since 2026-12-19)', async () => {
  const asked = [], direct = { mediaDetails: [] };
  const get = answers => async url => { const host = new URL(url).host; asked.push(host); return answers[host]; };
  assert.equal(await postMedia('9', get({ 'cdn.syndication.twimg.com': http(200, direct) })), direct);
  assert.deepEqual(asked.splice(0), ['cdn.syndication.twimg.com']);
  assert.equal(pickMedia(await postMedia('9', get({ 'cdn.syndication.twimg.com': http(403), 'api.fxtwitter.com': http(200, fx) }))).video, v(1280, 720).url);
  assert.deepEqual(asked, ['cdn.syndication.twimg.com', 'api.fxtwitter.com']);
});

test('a post neither source can read is an error, never a post without media, which the daily run would reject for good', async () => {
  const get = second => async url => (new URL(url).host === 'api.fxtwitter.com' ? second : http(403));
  await assert.rejects(postMedia('9', get(http(429))), /403 from cdn\.syndication\.twimg\.com; 429 from api\.fxtwitter\.com/);
  await assert.rejects(postMedia('9', get(http(200, { code: 404, message: 'NOT_FOUND', tweet: null }))), /no post in the fxtwitter answer \(NOT_FOUND\)/);
  assert.deepEqual(fromFxtwitter({ tweet: { text: 'words only' } }), { mediaDetails: [] });
});
