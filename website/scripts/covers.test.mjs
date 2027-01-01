import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { avatarFile, coverBase, coversDir, encode, fetchCovers, filesOf, localise, picturesOf, posterOf, publish, readStored, run, setFrame, sourcesOf, usedFiles, WIDTHS } from './covers.mjs';
import { imageSize } from './image-size.mjs';
import { importTs } from './ts-module.mjs';

const { own, picture: pictureOf, sized } = await importTs(new URL('../src/image-proxy.ts', import.meta.url).pathname);
const avatar = 'https://pbs.twimg.com/profile_images/1/a_bigger.jpg', x = 'https://pbs.twimg.com/media/p.jpg', og = 'https://site.example/og.png';
const library = {
  items: [{ id: 'site' }, { id: 'x-a', post: {} }, { id: 'x-b', post: {} }, { id: 'yt', video: { platform: 'youtube', id: 'abc' } }, { id: 'vimeo', video: { platform: 'vimeo', poster: { url: 'https://i.vimeocdn.com/v.jpg' } } }, { id: 'be', portfolio: { cover: { url: 'https://mir-s3-cdn-cf.behance.net/c.jpg' } } }, { id: 'shot' }, { id: 'bare' }],
  previews: { site: { image: og }, shot: { image: '/covers/shot-12345678', capture: '2026-12-27', width: 1280, height: 800, source: 'https://shot.example/og.png' } },
  media: { 'x-a': { poster: x, avatar }, 'x-b': { poster: `${x}2`, avatar } },
};
const picture = async (width = 1600, height = 800) => { const { default: sharp } = await import('sharp'); return sharp({ create: { width, height, channels: 3, background: '#369' } }).png().toBuffer(); };

test('every cover and each avatar once is listed; a cover that is already ours is not', () => {
  assert.deepEqual(picturesOf(library).map(p => p.id), ['site', 'x-a', 'x-b', 'yt', 'vimeo', 'be', 'avatar']);
});

test('a remote address becomes ours only where every file exists; the rest keep their source', () => {
  // Nothing downloaded: every address is the source's, our screenshot's too, and one with no source is the text card.
  const none = localise(library, new Set()); assert.deepEqual(none, { ...library, previews: { ...library.previews, shot: { image: 'https://shot.example/og.png' } } });
  assert.equal(JSON.stringify(none).includes('/covers/'), false);
  assert.deepEqual(localise({ ...library, previews: { shot: { image: '/covers/shot-12345678', capture: '2026-12-27' } } }, new Set()).previews, {});
  assert.equal(localise(library, new Set([`${coverBase('site', og)}-640.webp`])).previews.site.image, og, 'one size of four is not enough');
  const all = localise(library, usedFiles(library)), of = id => all.items.find(i => i.id === id);
  assert.equal(all.previews.site.image, coverBase('site', og)); assert.equal(all.media['x-a'].avatar, avatarFile(avatar));
  for (const url of [all.media['x-b'].poster, of('yt').video.cover, of('vimeo').video.poster.url, of('be').portfolio.cover.url]) assert.match(url, /^\/covers\/[\w-]+-[0-9a-f]{8}$/);
  assert.equal(all.previews.shot.image, library.previews.shot.image);
});

test('a chosen frame is the cover, is made again at the same time, and the poster stands in while it has no file', async () => {
  const video = 'https://video.twimg.com/a.mp4?tag=1', lib = { items: [{ id: 'x-a', post: {} }], previews: {}, media: { 'x-a': { video, poster: x, coverAt: 0 } } }, at = `${video}#t=0`;
  assert.deepEqual(picturesOf(lib).map(p => p.url), [at]); assert.equal(posterOf({ poster: x, coverAt: 3 }), x, 'a photo has no frames');
  const shown = files => localise(lib, new Set(files)).media['x-a'];
  assert.equal(shown([]).poster, x); assert.equal(shown(filesOf(coverBase('x-a', x))).poster, coverBase('x-a', x));
  assert.equal(shown(usedFiles(lib)).poster, coverBase('x-a', at)); assert.equal('coverAt' in shown([]), false, 'the page does not need the time');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'covers-')), file = path.join(dir, 'x-media.json'), asked = [], get = async url => { asked.push(url); return picture(); };
  try {
    fs.writeFileSync(file, JSON.stringify(lib.media)); const base = await setFrame('x-a', 4.5, { file, dir, get }), media = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.equal(media['x-a'].coverAt, 4.5); assert.equal(base, coverBase('x-a', `${video}#t=4.5`)); assert.deepEqual(filesOf(base).filter(f => !fs.existsSync(path.join(dir, path.basename(f)))), []);
    for (const f of filesOf(base)) fs.rmSync(path.join(dir, path.basename(f))); assert.equal((await run({ library: { ...lib, media }, dir, get })).made, 1);
    assert.deepEqual(asked, [`${video}#t=4.5`, `${video}#t=4.5`]); await assert.rejects(setFrame('x-a', NaN, { file, dir, get }), /seconds/); await assert.rejects(setFrame('none', 1, { file, dir, get }), /No X video/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('the page asks for the files the script writes, and leaves a remote address alone', () => {
  const base = coverBase('site', og);
  assert.deepEqual(WIDTHS.map(w => sized(base, w)), filesOf(base));
  assert.deepEqual(pictureOf(base, '50vw'), { srcSet: WIDTHS.map(w => `${base}-${w}.webp ${w}w`).join(', '), sizes: '50vw', src: `${base}-640.webp` });
  assert.deepEqual(pictureOf(og, '50vw'), { src: og }, 'a remote address has one size'); assert.deepEqual(pictureOf(og, '50vw', 'https://small.example/a'), { src: 'https://small.example/a' });
  assert.equal(sized(avatarFile(avatar), 640), avatarFile(avatar)); assert.equal(sized(og, 640), og); assert.equal(own(og), false);
});

test('a run writes what is missing, deletes what nothing uses only when asked, and reports what it could not fetch without stopping', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'covers-')), bytes = await picture(), asked = [];
  try {
    fs.writeFileSync(path.join(dir, 'gone-00000000-640.webp'), ''); for (const f of filesOf('/covers/shot-12345678')) fs.writeFileSync(path.join(dir, path.basename(f)), '');
    const get = async url => { asked.push(url); if (url === og) throw new Error('HTTP 404'); return bytes; };
    await run({ library: { items: [], previews: {}, media: {} }, dir, get }); assert.ok(fs.existsSync(path.join(dir, 'gone-00000000-640.webp')));
    const first = await run({ library, dir, get, prune: true, log: () => {} });
    assert.deepEqual([first.pictures, first.made, first.removed, first.failed.map(f => f.id)], [7, 6, 1, ['site']]);
    assert.ok(fs.existsSync(path.join(dir, 'shot-12345678-640.webp')), 'our own screenshot stays');
    assert.deepEqual(filesOf(coverBase('x-a', x)).map(f => imageSize(fs.readFileSync(path.join(dir, path.basename(f))))), WIDTHS.map(width => ({ width, height: width / 2 })));
    asked.length = 0; const again = await run({ library, dir, get, log: () => {} });
    assert.equal(again.made, 0); assert.deepEqual(asked, [og], 'only the missing one is asked for again');
    // A size added later comes from our largest copy, a captured cover's too, and the sizes already here stay as they are.
    const large = f => path.join(dir, path.basename(f)), cover = filesOf(coverBase('x-a', x)), shot = filesOf('/covers/shot-12345678'), small = (await encode(await picture(800, 400), '/covers/a-1')).at(-1);
    fs.writeFileSync(large(shot[3]), small); for (const f of [cover[0], cover[2], shot[0], shot[2]]) fs.rmSync(large(f)); fs.writeFileSync(large(cover[1]), 'kept'); asked.length = 0;
    const later = await run({ library, dir, get, log: () => {} }), widths = l => l.map(f => imageSize(fs.readFileSync(large(f))).width);
    assert.equal(later.made, 2); assert.deepEqual(asked, [og]); assert.deepEqual(widths([cover[0], cover[2], shot[0]]), [360, 960, 360]);
    assert.equal(fs.readFileSync(large(cover[1]), 'utf8'), 'kept'); assert.ok(fs.readFileSync(large(shot[2])).equals(small), 'an 800px copy serves as the 960 one, not encoded twice');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('an SVG and a tiny placeholder are not covers, and a small picture is never enlarged', async () => {
  await assert.rejects(encode(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="500"/>'), '/covers/a-1'), /not a photograph/);
  await assert.rejects(encode(await picture(120, 90), '/covers/a-1'), /placeholder/);
  assert.deepEqual((await encode(await picture(800, 400), '/covers/a-1')).map(b => imageSize(b).width), [360, 640, 800, 800]);
  assert.equal(imageSize((await encode(await picture(200, 200), '/covers/avatar-1.webp'))[0]).width, 84);
});

test('the largest copy a host offers is tried first, the stored address last', () => {
  for (const url of [x, avatar, 'https://i.ytimg.com/vi/abc/mqdefault.jpg']) { const s = sourcesOf(url); assert.equal(s.length, 2); assert.equal(s.at(-1), url); }
  assert.deepEqual(sourcesOf(og), [og]);
});

const git = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', ...args], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
// A stand-in for the media repository: a bare repository with a main branch that already holds one picture.
async function media(fn) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'media-')), bare = path.join(tmp, 'media.git'), seed = path.join(tmp, 'seed'), saved = { ...process.env };
  Object.assign(process.env, { GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.com', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.com' });
  try {
    git(tmp, 'init', '-q', '--bare', '-b', 'main', bare); git(tmp, 'clone', '-q', bare, seed); git(seed, 'checkout', '-q', '-B', 'main');
    fs.mkdirSync(path.join(seed, 'covers')); fs.writeFileSync(path.join(seed, 'covers/other-00000000-640.webp'), 'x'); git(seed, 'add', '.'); git(seed, 'commit', '-q', '-m', 'seed'); git(seed, 'push', '-q', 'origin', 'main');
    await fn({ bare: `file://${bare}`, seed, dir: path.join(tmp, 'local'), files: () => git(bare, 'ls-tree', '--name-only', 'main', 'covers/').trim().split('\n').map(f => `/${f}`), commits: () => Number(git(bare, 'rev-list', '--count', 'main')) });
  } finally { process.env = saved; fs.rmSync(tmp, { recursive: true, force: true }); }
}

test('publishing pushes only new files, keeps other work, survives a push in between, and prunes only when asked', async () => {
  await media(async ({ bare, seed, dir, files, commits }) => {
    const bytes = await picture(); let raced = false;
    // Our screenshot exists only on this machine until it is published.
    fs.mkdirSync(dir); for (const f of filesOf('/covers/shot-12345678')) fs.writeFileSync(path.join(dir, path.basename(f)), 's');
    const get = async () => { if (!raced) { raced = true; fs.writeFileSync(path.join(seed, 'covers/rival-00000000-640.webp'), 'y'); git(seed, 'add', '.'); git(seed, 'commit', '-q', '-m', 'rival'); git(seed, 'push', '-q', 'origin', 'main'); } return bytes; };
    const first = await publish({ library, remote: bare, dir, get, log: () => {} });
    assert.equal(first.added, usedFiles(library).size); assert.equal(commits(), 3);
    assert.deepEqual(new Set(files()), new Set([...usedFiles(library), '/covers/other-00000000-640.webp', '/covers/rival-00000000-640.webp']));
    const again = await publish({ library, remote: bare, dir, get }); assert.deepEqual([again.made, again.added, commits()], [0, 0, 3], 'nothing new, no commit');
    const pruned = await publish({ library, remote: bare, dir, get, prune: true }); assert.equal(pruned.removed, 2); assert.deepEqual(new Set(files()), usedFiles(library));
  });
});

test('the download fills the folder, asks again only for changes, and a failure leaves the build to go on', async () => {
  const http = await import('node:http');
  await media(async ({ bare, dir }) => {
    const tar = execFileSync('git', ['archive', '--format=tar.gz', '--prefix=media-main/', 'main'], { cwd: new URL(bare).pathname }), seen = [], lines = [];
    const server = http.createServer((req, res) => { seen.push(req.headers['if-none-match']); if (req.url === '/gone') return res.writeHead(503).end(); if (req.url === '/bad') return res.end('not an archive'); if (req.headers['if-none-match'] === '"v1"') return res.writeHead(304).end(); res.writeHead(200, { etag: '"v1"' }).end(tar); });
    await new Promise(r => server.listen(0, '127.0.0.1', r)); const at = p => `http://127.0.0.1:${server.address().port}${p}`, tagFile = `${dir}.etag`, get = p => fetchCovers({ url: at(p), dir, tagFile, log: l => lines.push(l) });
    try {
      assert.equal(await get('/gone'), false); assert.equal(await get('/bad'), false); assert.match(lines[0], /HTTP 503.*load from their sources/);
      assert.equal(await get('/ok'), true); assert.deepEqual(fs.readdirSync(dir), ['other-00000000-640.webp']);
      assert.equal(await get('/ok'), true); assert.deepEqual(seen, [undefined, undefined, undefined, '"v1"']);
      fs.rmSync(dir, { recursive: true }); assert.equal(await get('/ok'), true); assert.equal(fs.readdirSync(dir).length, 1, 'an emptied folder is downloaded again');
    } finally { server.close(); }
  });
});

// The downloaded set. The scheduled jobs merge on their own once CI passes, so one picture a source refused must not stop them; many
// missing ones mean nothing was published. CI downloads the files before the tests; without them there is nothing to check.
test('the media repository has the library\'s pictures', { skip: !fs.existsSync(coversDir) && 'no files here; run node website/scripts/covers.mjs --fetch' }, () => {
  const stored = readStored(), files = new Set(fs.readdirSync(coversDir).map(f => `/covers/${f}`)), missing = picturesOf(stored).filter(p => !filesOf(p.base).every(f => files.has(f)));
  assert.ok(missing.length <= 10, `run node website/scripts/covers.mjs --publish: ${missing.length} pictures have no file (${missing.map(p => p.id).join(', ')})`);
  for (const [id, p] of Object.entries(stored.previews)) if (p.capture) for (const f of filesOf(p.image)) assert.ok(files.has(f), `${id}: ${f}`);
});
