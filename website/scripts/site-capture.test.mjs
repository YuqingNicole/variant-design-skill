import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { blankScreen, captureScreens, changed, decodePng, drawn, field, graphics, ink, launch, loaderOnly, moved, sheetHtml, sheetHeight, sweep, VIEWPORT, GAP } from './site-capture.mjs';

const chrome = [process.env.CHROME_BIN, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium']
  .find(file => file && existsSync(file));

// Ubuntu 24.04 (the CI runner) blocks Chrome's sandbox; the page here is our own.
const sandbox = process.platform === 'linux' ? ['--no-sandbox'] : [];

test('the sheet stacks one viewport-sized shot per screen with a gap between', () => {
  assert.equal(sheetHeight(3), 3 * VIEWPORT.height + 2 * GAP);
  const html = sheetHtml(['QQ==', 'Qg==', 'Qw==']);
  assert.equal(html.match(/<img /g).length, 3);
  assert.match(html, /width="1280" height="800"/);
});

test('a Chrome that cannot start fails the capture instead of crashing the run', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    await assert.rejects(captureScreens('https://example.com/', path.join(dir, 'site.png'), { chrome: path.join(dir, 'no-chrome') }), /Chrome could not start/);
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
});

// The two failures seen in the 2026-11-22 run (#314): a `100vh` hero filled the whole capture, and content revealed on
// scroll stayed blank. The page below has both; each screen must show its own section, revealed.
const page = `<!doctype html><html><head><style>
  body { margin: 0 } section { height: 100vh } #hero { background: rgb(255,0,0) }
  #reveal { background: rgb(255,255,255); transition: background .3s } #reveal.in { background: rgb(0,160,0) }
  #last { background: rgb(0,0,255) }
</style></head><body><section id="hero"><button style="margin:20px">Explore</button></section><section id="reveal"></section><section id="last"></section>
<script>new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: .5 }).observe(document.getElementById('reveal'))</script>
</body></html>`;

test('each screen is one viewport, reached by scrolling, after scroll reveals ran', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const server = http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(page); });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { file, offsets, gate, canvas, loader, blank, further } = await captureScreens(`http://127.0.0.1:${server.address().port}/`, path.join(dir, 'site.png'), { chrome, settle: 600, intro: 300, args: sandbox });
    assert.deepEqual(offsets, [0, 800, 1600]);
    assert.deepEqual([blank, further], [[], []], 'a full-bleed colour section is a section, not a blank screen');
    assert.equal(gate, null, 'a button on a page that scrolls is not an entry gate');
    assert.equal(canvas, null);
    assert.equal(loader, null, 'a flat hero with a few words is not a loader');
    const png = decodePng(await fs.readFile(file));
    assert.deepEqual([png.width, png.height], [1280, sheetHeight(3)]);
    const middle = screen => png.at(640, screen * (VIEWPORT.height + GAP) + 400);
    assert.deepEqual(middle(0), [255, 0, 0], 'screen 1 is the hero');
    assert.deepEqual(middle(1), [0, 160, 0], 'screen 2 is the revealed section, not more hero');
    assert.deepEqual(middle(2), [0, 0, 255], 'screen 3 is the last section');
    assert.deepEqual(png.at(640, VIEWPORT.height + GAP / 2), [154, 154, 154], 'a grey line separates the screens');
  } finally {
    server.close();
    await fs.rm(dir, { recursive: true, force: true });
  }
});

const serve = async handler => {
  const server = http.createServer(handler);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return { url: `http://127.0.0.1:${server.address().port}/`, close: () => { server.closeAllConnections(); server.close(); } };
};
const alive = pid => { try { process.kill(pid, 0); return true; } catch { return false; } };
const fast = { chrome, settle: 600, intro: 300, still: 0, args: sandbox };

test('a screen counts as moved when the scroll offset or most of the content moved', () => {
  const tops = [0, 100, 900, 1700];
  assert.equal(moved({ offset: 0, tops }, { offset: 800, tops }), true);
  assert.equal(moved({ offset: 0, tops }, { offset: 0, tops: tops.map(t => t - 800) }), true, 'a transform scroller never changes scrollY');
  assert.equal(moved({ offset: 0, tops }, { offset: 0, tops: [0, 100, 900, 1650] }), false, 'one carousel slide is not a scroll');
  assert.equal(moved({ offset: 0, tops: [] }, { offset: 0, tops: [] }), false);
  assert.equal(moved({ offset: 0, tops }, null), null, 'a measurement that timed out is unknown, not a standstill');
  assert.equal(moved(null, { offset: 0, tops }), null);
});

// The scheduled run of 2026-11-24 lost 9 of 10 sites, 7 to "Chrome did not open its DevTools port" on a machine deep in swap.
test('a Chrome that does not open its port is stopped with its children, and started once more', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  const fake = path.join(dir, 'chrome'), starts = path.join(dir, 'starts'), kids = path.join(dir, 'kids');
  await fs.writeFile(fake, `#!/bin/sh\necho start >> "${starts}"\nsleep 30 &\necho $! >> "${kids}"\nwait\n`, { mode: 0o755 });
  try {
    await assert.rejects(launch({ chrome: fake, startup: 2000 }), /did not open its DevTools port within 2s/);
    assert.equal((await fs.readFile(starts, 'utf8')).trim().split('\n').length, 2, 'one retry');
    for (const pid of (await fs.readFile(kids, 'utf8')).trim().split('\n').map(Number)) assert.equal(alive(pid), false, `helper ${pid} was left running`);
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
});

test('closing Chrome stops its helpers and leaves no profile behind', { skip: !chrome && 'no Chrome on this machine', timeout: 60000 }, async () => {
  const browser = await launch({ chrome, args: sandbox });
  await browser.close();
  assert.equal(alive(-browser.pid), false, 'the process group is gone');
  await new Promise(resolve => setTimeout(resolve, 1000));
  assert.equal(existsSync(browser.profile), false, 'no helper wrote the profile back after it was deleted');
});

// Protip Marketing was rejected as "never scrolled" from the scheduled run but scrolls fine when the machine is idle: a wheel
// pass that arrives before the page is ready must not end the capture's attempt to move.
test('a page that ignores the first wheel pass is scrolled by the second', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  // The page unlocks 900 ms after the first wheel event: after that pass (four steps, ~0.5 s) and before the next one, which
  // follows the settle time. A fixed delay from load raced the capture's own first-screen checks.
  const late = page.replace('<script>', `<script>document.documentElement.style.overflow = 'hidden'; addEventListener('wheel', () => setTimeout(() => document.documentElement.style.overflow = '', 900), { once: true });`);
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(late); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { offsets, moved: went } = await captureScreens(site.url, path.join(dir, 'site.png'), fast);
    assert.deepEqual(went, [null, true, true]);
    assert.deepEqual(offsets, [0, 800, 1600]);
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

test('a page that genuinely does not scroll is reported as not moving', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const fixed = `<!doctype html><html><body style="margin:0;overflow:hidden"><div style="height:100vh;background:rgb(255,0,0)"></div><div style="height:100vh"></div></body></html>`;
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(fixed); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { offsets, moved: went } = await captureScreens(site.url, path.join(dir, 'site.png'), fast);
    assert.deepEqual(went, [null, false, false]);
    assert.deepEqual(offsets, [0, 0, 0]);
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

// The Brink Agency and Gleb Kuznetsov failed with "capture took longer than 75s": a page that never finishes loading is shot
// as far as it got within the budget instead of being lost.
test('a page that never finishes loading is captured as it stands when the budget runs out', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const site = await serve((req, res) => {
    if (req.url === '/hang') return; // never answers, so the load event never fires
    res.writeHead(200, { 'content-type': 'text/html' }); res.end(page.replace('<section id="hero">', '<section id="hero"><img src="/hang">'));
  });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const started = Date.now();
    const { file, late, offsets } = await captureScreens(site.url, path.join(dir, 'site.png'), { ...fast, timeout: 6000 });
    assert.equal(late, true);
    assert.deepEqual(offsets, [0, 800, 1600]);
    assert.ok(Date.now() - started < 30000, 'bounded by the budget, not by the page');
    assert.deepEqual(decodePng(await fs.readFile(file)).at(640, 400), [255, 0, 0]);
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

test('a canvas counts as drawn once more than a flat colour shows', () => {
  const image = (w, h, colour) => ({ width: w, height: h, at: (x, y) => colour(x, y) });
  assert.equal(drawn(image(96, 60, () => [0, 0, 0])), false, 'a black scene still loading');
  assert.equal(drawn(image(96, 60, (x, y) => (x < 2 && y < 2 ? [255, 255, 255] : [0, 0, 0]))), false, 'a few pixels of noise');
  assert.equal(drawn(image(96, 60, x => (x < 48 ? [200, 30, 30] : [0, 0, 0]))), true);
});

// A DAY (#356) showed only "Cannot read properties of null (reading 'getSupportedExtensions')": headless Chrome had no WebGL.
// This scene needs WebGL and draws only after a delay; the first screen must wait for it and show it.
test('a WebGL scene renders and is shot once it has drawn', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const scene = `<!doctype html><html><body style="margin:0;background:#000"><canvas id="c" width="1280" height="800" style="display:block;width:100vw;height:100vh"></canvas>
<script>const gl = document.getElementById('c').getContext('webgl', { preserveDrawingBuffer: true }); document.title = gl ? 'webgl' : 'none';
setTimeout(() => { if (!gl) return; gl.clearColor(1, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, 640, 800); gl.clearColor(0, 0, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT); }, 2500);</script></body></html>`;
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(scene); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { file, canvas } = await captureScreens(site.url, path.join(dir, 'site.png'), fast);
    assert.equal(canvas, 'drawn');
    const png = decodePng(await fs.readFile(file));
    assert.deepEqual(png.at(320, 400), [0, 0, 255]);
    assert.deepEqual(png.at(960, 400), [255, 0, 0]);
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

// Rinat Seif (#356) showed its "Enter with sound / Without" gate on all three screens. The silent choice is clicked once.
test('a full-screen entry gate is clicked once, on its silent choice', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const gated = page.replace('<script>', `<div id="gate" style="position:fixed;inset:0;background:#000;display:flex;gap:40px;align-items:center;justify-content:center">
<span id="loud" style="cursor:pointer;color:#fff">Enter with sound</span><span id="quiet" style="cursor:pointer;color:#fff">Without</span></div>
<script>document.body.style.overflow = 'hidden';
for (const [id, colour] of [['loud', 'rgb(255,255,0)'], ['quiet', 'rgb(255,0,0)']]) document.getElementById(id).addEventListener('click', () => {
  document.getElementById('gate').remove(); document.body.style.overflow = ''; document.getElementById('hero').style.background = colour; });</script><script>`);
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(gated); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { file, gate, offsets } = await captureScreens(site.url, path.join(dir, 'site.png'), fast);
    assert.equal(gate, 'Without');
    assert.deepEqual(offsets, [0, 800, 1600]);
    const png = decodePng(await fs.readFile(file));
    assert.deepEqual(png.at(640, 400), [255, 0, 0], 'the hero behind the gate, entered without sound');
    assert.deepEqual(png.at(640, 2 * (VIEWPORT.height + GAP) + 400), [0, 0, 255]);
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

test('a capture counts as loader-only on a loader layer or a blank page that is nearly one colour', () => {
  const image = (w, h, colour) => ({ width: w, height: h, at: (x, y) => colour(x, y) });
  assert.equal(ink(image(10, 10, () => [0, 0, 0])), 0);
  assert.equal(ink(image(10, 10, x => (x < 5 ? [255, 0, 0] : [0, 0, 0]))), 0.5);
  const flat = 0.002, busy = 0.4;
  assert.equal(loaderOnly({ overlay: true, progress: false, empty: false }, flat), true, 'a ring loader on a flat field');
  assert.equal(loaderOnly({ overlay: true, progress: true, empty: false }, busy), true, 'a loader showing a progress count over imagery');
  assert.equal(loaderOnly({ overlay: true, progress: false, empty: false }, busy), false, 'an "intro" layer that shows the site');
  assert.equal(loaderOnly({ overlay: false, progress: false, empty: true }, flat), true, 'a blank page');
  assert.equal(loaderOnly({ overlay: false, progress: false, empty: false }, flat), false, 'a flat hero with words is a design');
  assert.equal(loaderOnly(null, flat), false, 'unknown is never a loader');
  assert.equal(loaderOnly({ overlay: true, progress: true, empty: false }, null), false);
});

// Benoît Nihant (#467) showed only a copper ring on charcoal on all three screens and was scored 9/45 on that. A loader that
// outlasts the first wait gets one longer wait; the site behind it is then shot.
const preloaded = after => page.replace('<script>', `<div id="preloader" class="site-preloader" style="position:fixed;inset:0;background:rgb(40,40,40);display:flex;align-items:center;justify-content:center">
<div style="width:40px;height:40px;border:2px solid rgb(184,115,51);border-radius:50%"></div></div>
${after == null ? '' : `<script>setTimeout(() => document.getElementById('preloader').remove(), ${after});</script>`}<script>`).replace('<button style="margin:20px">Explore</button>', '<h1>Benoit</h1><p>Chocolatier in Liege since 1993</p>');
test('a loader that outlasts the first wait is waited out once, then the site is shot', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(preloaded(3000)); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { file, loader } = await captureScreens(site.url, path.join(dir, 'site.png'), { ...fast, linger: 4000, idle: 1000 });
    assert.equal(loader, 'cleared');
    assert.deepEqual(decodePng(await fs.readFile(file)).at(640, 600), [255, 0, 0], 'the hero, not the loader');
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});
test('a loader that never ends is reported as stuck', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(preloaded(null)); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { loader } = await captureScreens(site.url, path.join(dir, 'site.png'), { ...fast, linger: 500, idle: 500 });
    assert.equal(loader, 'stuck');
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

// A preloader slid off-screen (translateY(-100%)) keeps its size; it is gone, and a flat hero behind it is not a loader.
test('a loader moved off-screen no longer counts', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const gone = preloaded(null).replace('id="preloader" class="site-preloader" style="', 'id="preloader" class="site-preloader" style="transform:translateY(-100%);');
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(gone); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { loader } = await captureScreens(site.url, path.join(dir, 'site.png'), { ...fast, linger: 500, idle: 500 });
    assert.equal(loader, null);
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

// A preloader inside a wrapper faded to opacity 0 has its own opacity at 1; it is hidden all the same.
test('a loader hidden by a faded wrapper does not count', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const faded = preloaded(null).replace('<div id="preloader"', '<div style="opacity:0"><div id="preloader"').replace('border-radius:50%"></div></div>', 'border-radius:50%"></div></div></div>');
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(faded); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { loader } = await captureScreens(site.url, path.join(dir, 'site.png'), { ...fast, linger: 500, idle: 500 });
    assert.equal(loader, null);
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

const flatPng = (color, marks = 0) => ({ width: 100, height: 10, at: (x, y) => (y * 100 + x < marks ? [0, 0, 0] : color) });
test('a screen is blank only when it is nearly the page background and nothing is in view', () => {
  const grey = [245, 245, 247], page = { bg: grey, content: false };
  assert.deepEqual(field(flatPng(grey, 5)), { ink: 0.005, color: grey });
  assert.equal(ink(flatPng(grey, 5)), 0.005);
  assert.equal(blankScreen(page, field(flatPng(grey, 5))), true, "premotio: the page's grey with a tick rail and a cookie bar");
  assert.equal(blankScreen({ ...page, content: true }, field(flatPng(grey, 5))), false, 'a line of text on the background is content');
  assert.equal(blankScreen(page, field(flatPng([0, 160, 0]))), false, 'a full-bleed colour block is a section');
  assert.equal(blankScreen(page, field(flatPng(grey, 100))), false, 'a screen with ink is not blank');
  assert.equal(blankScreen(null, field(flatPng(grey))), false, 'unknown is never blank');
  assert.equal(blankScreen(page, null), false);
});

// premotio (#487) was scored 23/45 on two empty grey screens: its sections are pinned on a 45,000px scroll timeline, so one
// section fades out about a screen before the next fades in. This page has the same shape: the hero, then a stretch of page
// background where only a fixed nav, a rail and a cookie bar (inside a window-sized fixed layer) show, then the next section.
const pinned = (gap, after = '') => `<!doctype html><html><head><style>
  html, body { margin: 0; background: rgb(245,245,247); font: 20px sans-serif }
  nav { position: fixed; top: 10px; left: 40px; } .rail { position: fixed; right: 0; top: 0; width: 12px; height: 100vh; border-left: 1px solid #999 }
  .consent { position: fixed; inset: 0; pointer-events: none } .consent p { position: absolute; left: 40px; bottom: 20px; margin: 0; pointer-events: auto }
  #hero { height: 100vh; background: rgb(255,0,0) } #hero h1 { margin: 0 } #gap { height: ${gap}px } #next { height: 200vh; background: rgb(0,0,255); color: white }
</style></head><body><nav>Home Work</nav><div class="rail"></div><div class="consent"><p>Can we use cookies? Accept</p></div>
<section id="hero"><h1>Hero</h1></section><div id="gap">${after}</div><section id="next"><h2>Next</h2></section></body></html>`;
test('a screen that shows only the page background is retried by scrolling on to the next content', { skip: !chrome && 'no Chrome on this machine', timeout: 120000 }, async () => {
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(pinned(2400)); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { file, offsets, blank, further } = await captureScreens(site.url, path.join(dir, 'site.png'), { ...fast, linger: 500, idle: 500 });
    assert.deepEqual([offsets, blank, further], [[0, 3200, 4000], [], [2]]);
    const png = decodePng(await fs.readFile(file));
    assert.deepEqual(png.at(640, VIEWPORT.height + GAP + 400), [0, 0, 255], 'screen 2 is the next section, not the empty stretch');
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

test('content that arrives late on a blank screen is waited for without scrolling on', { skip: !chrome && 'no Chrome on this machine', timeout: 120000 }, async () => {
  const late = `<div id="late"></div><script>new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); setTimeout(() => document.getElementById('late').innerHTML = '<h2 style="font-size:120px;margin:0">Arrived</h2>', 4000); } })).observe(document.getElementById('late'));</script>`;
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(pinned(800, late).replace('#gap { height', '#gap { padding-top: 200px; box-sizing: border-box; height')); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { offsets, blank, further } = await captureScreens(site.url, path.join(dir, 'site.png'), { ...fast, linger: 5000, idle: 500 });
    assert.deepEqual([offsets, blank, further], [[0, 800, 1600], [], []]);
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

test('a screen still blank after its retry is reported, so the capture is not scored', { skip: !chrome && 'no Chrome on this machine', timeout: 120000 }, async () => {
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(pinned(20000)); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { blank } = await captureScreens(site.url, path.join(dir, 'site.png'), { ...fast, linger: 300, idle: 300, onward: 1 });
    assert.deepEqual(blank, [2, 3]);
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

// A heading inside a window-sized fixed stage is the page (scroll-pinned sites put everything there); the cookie bar and the nav
// in the same kind of layer stay chrome because they are bands along an edge. Transparent text shows nothing and is not content.
const staged = style => pinned(2400, `<div id="stage" style="position:fixed;inset:0;opacity:0"><h2 style="position:absolute;top:45%;left:40%;margin:0;font-size:40px;${style}">Pinned</h2></div>
<script>addEventListener('scroll', () => document.getElementById('stage').style.opacity = scrollY > 400 && scrollY < 3000 ? 1 : 0);</script>`);
test('a heading in a pinned stage is content; transparent text is not', { skip: !chrome && 'no Chrome on this machine', timeout: 240000 }, async () => {
  // The fill colour paints the text: transparent `color` under an opaque `-webkit-text-fill-color` still shows.
  for (const [style, expected] of [['', [[0, 800, 1600], [], []]], ['color:transparent', [[0, 3200, 4000], [], [2]]], ['color:transparent;-webkit-text-fill-color:black', [[0, 800, 1600], [], []]]]) {
    const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(staged(style)); });
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
    try {
      const { offsets, blank, further } = await captureScreens(site.url, path.join(dir, 'site.png'), { ...fast, linger: 500, idle: 500 });
      assert.deepEqual([offsets, blank, further], expected, style || 'a visible heading');
    } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
  }
});

// A cookie-consent layer covered every screen of Meyers (Siiimple, #502) and the site was vetoed as broken. The fixtures below are
// the page above with a consent layer on top; `consented` marks the hero once the right button was clicked.
const withConsent = (layer, script = '') => page.replace('<script>', `${layer}<script>${script}</script><script>`);
const consented = `document.getElementById('hero').style.background = 'rgb(255,0,255)'`;
const shoot = async (html, check) => {
  const visits = [];
  const site = await serve((req, res) => { visits.push(req.url); res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(html); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const shot = await captureScreens(site.url, path.join(dir, 'site.png'), fast);
    await check({ ...shot, png: decodePng(await fs.readFile(shot.file)), visits });
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
};
const middle = (png, screen) => png.at(640, screen * (VIEWPORT.height + GAP) + 400);

test('a consent platform modal (OneTrust) that locks scrolling is accepted, and the page scrolls again', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  // The modal covers the window and locks the body; its accept handler removes the modal but leaves the lock, as some sites do.
  const html = withConsent(`<div id="onetrust-consent-sdk"><div style="position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:9"><div role="dialog" style="margin:200px auto;width:500px;background:#fff;padding:20px">
<p>We use cookies to improve your experience.</p><a href="/cookie-policy">Cookie policy</a> <button id="onetrust-reject-all-handler">Reject all</button> <button id="onetrust-accept-btn-handler">Accept All Cookies</button></div></div></div>`,
  `document.body.style.overflow = 'hidden'; document.getElementById('onetrust-accept-btn-handler').addEventListener('click', () => { document.getElementById('onetrust-consent-sdk').remove(); ${consented}; });`);
  await shoot(html, ({ consent, unlocked, offsets, png, visits }) => {
    assert.deepEqual(consent, ['Accept All Cookies']);
    assert.equal(unlocked, true, 'the lock the modal left is lifted');
    assert.deepEqual(offsets, [0, 800, 1600]);
    assert.deepEqual(middle(png, 0), [255, 0, 255], 'screen 1 shows the hero, accepted, without the modal');
    assert.deepEqual(middle(png, 2), [0, 0, 255]);
    assert.deepEqual(visits.filter(u => u !== '/favicon.ico'), ['/'], 'the cookie-policy link was not followed');
  });
});

test('a consent platform inside an open shadow root (Usercentrics) is accepted', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const html = withConsent(`<div id="usercentrics-root" style="position:fixed;inset:0;z-index:9"></div>`,
  `const root = document.getElementById('usercentrics-root').attachShadow({ mode: 'open' });
root.innerHTML = '<div style="position:fixed;left:0;right:0;bottom:0;height:300px;background:#222;color:#fff">Privacy settings <button>Deny</button> <button data-testid="uc-accept-all-button">Accept All</button></div>';
root.querySelector('[data-testid=uc-accept-all-button]').addEventListener('click', () => { document.getElementById('usercentrics-root').remove(); ${consented}; });`);
  await shoot(html, ({ consent, unlocked, png }) => {
    assert.deepEqual(consent, ['Accept All']);
    assert.equal(unlocked, false, 'nothing was locked');
    assert.deepEqual(png.at(640, 700), [255, 0, 255], 'the bottom of screen 1 shows the hero, not the banner');
  });
});

// Hume (2026-12-30): CookieYes shows visitors in some places an opt-out notice, with nothing to accept, only a close button.
test('an opt-out notice with only a close button (CookieYes) is closed', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const html = withConsent(`<div class="cky-consent-container" style="position:fixed;left:40px;bottom:40px;width:440px;height:240px;background:#222;color:#fff">Your privacy choices <button class="cky-banner-btn-close" aria-label="Close"><img alt=""></button> <button class="cky-btn cky-btn-do-not-sell">Do Not Sell or Share My Personal Information</button></div>`,
  `document.querySelector('.cky-banner-btn-close').addEventListener('click', () => { document.querySelector('.cky-consent-container').remove(); ${consented}; });`);
  await shoot(html, ({ consent, png }) => {
    assert.deepEqual(consent, ['Close']);
    assert.deepEqual(png.at(200, 700), [255, 0, 255], 'the hero is where the notice was');
  });
});

test('a cookie bar with no known platform is accepted by its button text, in Japanese too', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  for (const [bar, label] of [
    ['<div class="site-notice" style="position:fixed;left:0;right:0;bottom:0;padding:30px;background:#111;color:#fff">This website uses cookies. <a href="/privacy">Learn more</a> <button class="btn">Accept</button></div>', 'Accept'],
    ['<div style="position:fixed;left:0;right:0;bottom:0;padding:30px;background:#111;color:#fff">当サイトはクッキーを使用しています。<a href="/privacy">詳しく</a> <span role="button" class="btn">同意する</span></div>', '同意する'],
  ]) {
    const html = withConsent(bar, `document.querySelector('.btn').addEventListener('click', e => { e.target.parentElement.remove(); ${consented}; });`);
    await shoot(html, ({ consent, png, visits }) => {
      assert.deepEqual(consent, [label]);
      assert.deepEqual(png.at(640, 760), [255, 0, 255], `${label}: the bar is gone`);
      assert.deepEqual(visits.filter(u => u !== '/favicon.ico'), ['/']);
    });
  }
});

test('a link that leaves the page, and an OK outside a consent layer, are never clicked', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const html = withConsent(`<div style="position:fixed;left:0;right:0;bottom:0;padding:30px;background:#111;color:#fff">We use cookies. <a id="go" href="/accept-cookies">Accept</a></div>
<div style="position:fixed;top:0;right:0;padding:20px;background:#ff0">Join our newsletter <button id="ok">OK</button></div>`,
  `document.getElementById('ok').addEventListener('click', () => { ${consented}; });`);
  await shoot(html, ({ consent, unlocked, png, visits }) => {
    assert.deepEqual([consent, unlocked], [[], false]);
    assert.deepEqual(middle(png, 0), [255, 0, 0], 'the newsletter OK was not pressed');
    assert.ok(!visits.includes('/accept-cookies'), 'the accept link to another page was not followed');
  });
});

test('a disabled accept is passed over, an ampersand reads as "and", and a newsletter with a privacy link is not a consent layer', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const html = withConsent(`<div id="bar" style="position:fixed;left:0;right:0;bottom:0;padding:30px;background:#111;color:#fff">We use cookies.
<button id="onetrust-accept-btn-handler" disabled>Accept</button> <button class="btn">Accept &amp; close</button></div>
<div style="position:fixed;top:0;right:0;padding:20px;background:#ff0">Join our newsletter. <a href="#privacy">Privacy policy</a> <button id="ok">OK</button></div>`,
  `document.querySelector('.btn').addEventListener('click', () => { document.getElementById('bar').remove(); ${consented}; });
document.getElementById('ok').addEventListener('click', () => { document.getElementById('hero').style.background = 'rgb(0,255,255)'; });`);
  await shoot(html, ({ consent, png }) => {
    assert.deepEqual(consent, ['Accept & close']);
    assert.deepEqual(middle(png, 0), [255, 0, 255], 'the cookie bar was accepted and the newsletter OK was not pressed');
  });
});

test('a lock held by another open layer (a menu) stays after a consent click', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const html = withConsent(`<div id="menu" role="dialog" style="position:fixed;inset:0 0 0 50%;background:#333;color:#fff">Menu</div>
<div id="bar" style="position:fixed;left:0;right:0;bottom:0;padding:30px;background:#111;color:#fff">Cookies help us. <button class="btn">Allow all</button></div>`,
  `document.body.classList.add('menu-open'); document.body.style.overflow = 'hidden';
document.querySelector('.btn').addEventListener('click', () => document.getElementById('bar').remove());`);
  await shoot(html, ({ consent, unlocked }) => assert.deepEqual([consent, unlocked], [['Allow all'], false]));
});

test('a small open menu, by role or by aria-controls, keeps its lock after a consent click', { skip: !chrome && 'no Chrome on this machine', timeout: 120000 }, async () => {
  for (const menu of ['<ul id="nav" role="menu" style="position:fixed;top:60px;right:0;width:200px;background:#333;color:#fff"><li>Work</li></ul>',
    '<button aria-expanded="true" aria-controls="other&#9;sections&#10;more">Menu</button><ul id="sections" style="position:fixed;top:60px;right:0;width:200px;background:#333;color:#fff"><li>Work</li></ul>']) {
    const html = withConsent(`${menu}<div id="bar" style="position:fixed;left:0;right:0;bottom:0;padding:30px;background:#111;color:#fff">Cookies help us. <button class="btn">Allow all</button></div>`,
    `document.body.style.overflow = 'hidden'; document.querySelector('.btn').addEventListener('click', () => document.getElementById('bar').remove());`);
    await shoot(html, ({ consent, unlocked }) => assert.deepEqual([consent, unlocked], [['Allow all'], false]));
  }
});

test('an accept in the first legend of a disabled fieldset is usable; a faded-out dialog and an open FAQ answer do not keep the lock', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const html = withConsent(`<button aria-expanded="true" aria-controls="answer">Question</button><div id="answer">Answer</div>
<div id="wrap" style="position:fixed;inset:0;background:rgba(0,0,0,.8)"><div role="dialog" style="margin:200px auto;width:500px;background:#fff;padding:20px">
<fieldset disabled><legend>We use cookies <button class="btn">Accept all</button></legend><button>Save</button></fieldset></div></div>`,
  `document.body.style.overflow = 'hidden'; document.querySelector('.btn').addEventListener('click', () => { const w = document.getElementById('wrap'); w.style.opacity = '0'; w.style.pointerEvents = 'none'; ${consented}; });`);
  await shoot(html, ({ consent, unlocked, offsets }) => {
    assert.deepEqual([consent, unlocked], [['Accept all'], true]);
    assert.deepEqual(offsets, [0, 800, 1600]);
  });
});

test('an open menu inside a shadow root keeps its lock after a consent click', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const html = withConsent(`<site-menu></site-menu><div id="bar" style="position:fixed;left:0;right:0;bottom:0;padding:30px;background:#111;color:#fff">Cookies help us. <button class="btn">Allow all</button></div>`,
  `document.querySelector('site-menu').attachShadow({ mode: 'open' }).innerHTML = '<ul role="menu" style="position:fixed;top:60px;right:0;width:200px;background:#333;color:#fff"><li>Work</li></ul>';
document.body.style.overflow = 'hidden'; document.querySelector('.btn').addEventListener('click', () => document.getElementById('bar').remove());`);
  await shoot(html, ({ consent, unlocked }) => assert.deepEqual([consent, unlocked], [['Allow all'], false]));
  // The same menu with no role, opened through aria-controls inside the shadow root.
  const named = html.replace('<ul role="menu" style=', '<button aria-expanded="true" aria-controls="items">Menu</button><ul id="items" style=');
  assert.notEqual(named, html);
  await shoot(named, ({ consent, unlocked }) => assert.deepEqual([consent, unlocked], [['Allow all'], false]));
});

test('a page that locks the window on purpose (fullPage.js) keeps its lock after a consent click', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const html = withConsent(`<div id="CybotCookiebotDialog" style="position:fixed;left:0;right:0;bottom:0;padding:30px;background:#111;color:#fff">Cookies <button id="CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll">Allow all</button></div>`,
  `document.documentElement.classList.add('fp-enabled'); document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
document.getElementById('CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll').addEventListener('click', () => document.getElementById('CybotCookiebotDialog').remove());`);
  await shoot(html, ({ consent, unlocked }) => {
    assert.deepEqual([consent, unlocked], [['Allow all'], false]);
  });
});

// Other layers over the page (#514): Sullivan Street Bakery's season pop-up and Dā Art Lab's sound choice. The hero turns magenta when
// the right control was used and yellow when one that must never be pressed was.
const wrong = `document.getElementById('hero').style.background = 'rgb(255,255,0)'`;
const modal = inner => `<div id="layer" class="MuiModal-root" style="position:fixed;inset:0;z-index:9"><div style="position:fixed;inset:0;background:rgba(255,255,255,.9)"></div><div style="position:relative;margin:150px auto;width:700px;height:400px;background:#fff">${inner}</div></div>`;
const shuts = `document.querySelector('.shut').addEventListener('click', () => { document.getElementById('layer').remove(); document.body.style.overflow = ''; ${consented}; }); document.querySelectorAll('.wrong').forEach(el => el.addEventListener('click', () => { ${wrong}; }));`;
const seen = visits => visits.filter(u => u !== '/favicon.ico');

test('a promo pop-up under a near-opaque backdrop is closed by its unlabelled icon, not by its offer', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const html = withConsent(modal(`<svg class="shut" role="button" aria-hidden="true" data-testid="medium-close" style="position:absolute;top:10px;right:10px;width:24px;height:24px;cursor:pointer"><path d="M2 2 22 22M22 2 2 22" stroke="#000"/></svg>
<h3>It's Panettone Season!</h3><button type="button" class="wrong">Give the gift of panettone</button> <a href="/shop">Shop now</a>`), `document.body.style.overflow = 'hidden'; ${shuts}`);
  await shoot(html, ({ closed, consent, offsets, png, visits }) => {
    assert.deepEqual([closed, consent], [['close icon'], []]);
    assert.deepEqual(offsets, [0, 800, 1600]);
    assert.deepEqual(middle(png, 0), [255, 0, 255]);
    assert.deepEqual(seen(visits), ['/']);
  });
});

test('a pop-up is closed by its words or its ×, in Japanese too', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  for (const label of ['No, thanks', '×', '閉じる']) {
    await shoot(withConsent(modal(`Join our newsletter <button type="button" class="wrong">Sign up</button> <button type="button" class="shut">${label}</button>`), shuts), ({ closed, png }) => {
      assert.deepEqual(closed, [label]); assert.deepEqual(middle(png, 0), [255, 0, 255], label);
    });
  }
});

for (const [loud, silent] of [['Enter with sound', 'Just look'], ['Turn sound on', 'Continue without sound'], ['With music', 'Browse the work']]) {
  test(`a sound choice is entered without sound: ${silent}`, { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
    const html = withConsent(`<header style="position:fixed;top:0;right:0;z-index:1"><button class="wrong" aria-label="Play music">♫</button><a href="/studio" aria-label="Close" title="Close">x</a></header>
<div id="layer" role="dialog" aria-modal="true" style="position:fixed;inset:0;z-index:9;display:grid;place-items:center;background:rgba(0,0,0,.6)"><div style="background:#fff;padding:60px"><h2>Made to be heard.</h2>
<button type="button" class="wrong">${loud}</button><button type="button" class="shut">${silent}</button></div></div>`, shuts);
    await shoot(html, ({ closed, png, visits }) => {
      assert.deepEqual(closed, [silent]);
      assert.deepEqual(middle(png, 0), [255, 0, 255], `${silent}: entered without sound`);
      assert.deepEqual(seen(visits), ['/']);
    });
  });
}

const none = `document.querySelectorAll('.wrong').forEach(el => el.addEventListener('click', () => { ${wrong}; }));`;
for (const [what, html] of [
  ['sound, a link elsewhere or to a new window, or a submit button', withConsent(modal('This page has music. <button type="button" class="wrong">Play with sound</button> <button type="button" class="wrong">OK</button> <a href="/shop">Close</a> <a href="#" target="_blank">Skip</a> <form action="/join"><button class="wrong">No thanks</button></form>'), none)],
  ['an age gate\'s No', withConsent(modal('Are you over 18? <button type="button" class="wrong">Yes</button> <button type="button" class="wrong">No</button>'), none)],
  ['a Close on a page built inside a fixed wrapper', withConsent('<div style="position:fixed;inset:0"><p style="margin-top:380px;text-align:center">The site itself</p><button type="button" class="wrong">Close</button></div>', none)],
]) test(`the pop-up closer never presses ${what}`, { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  await shoot(html, ({ closed, gate, png, visits }) => {
    assert.deepEqual([closed, gate], [[], null]);
    assert.deepEqual(seen(visits), ['/']);
    // The hero is red, seen through a 90% white backdrop as (255, 230, 230); a wrong press makes it yellow, (255, 255, 230).
    const [, g, b] = png.at(1200, 700); assert.ok(Math.abs(g - b) <= 5, `nothing was pressed (${png.at(1200, 700)})`);
  });
});

test('a pop-up with no close control is closed with Escape, and one that opens on scroll is closed before the next screen', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const escape = withConsent(modal('Winter hours'), `addEventListener('keydown', e => { if (e.key === 'Escape') { document.getElementById('layer')?.remove(); ${consented}; } });`);
  await shoot(escape, ({ closed, png }) => { assert.deepEqual(closed, ['Escape']); assert.deepEqual(middle(png, 0), [255, 0, 255]); });
  const late = withConsent(modal('Subscribe <button type="button" class="shut">Maybe later</button>').replace('z-index:9', 'z-index:9;display:none'), `${shuts} addEventListener('scroll', () => { const l = document.getElementById('layer'); if (l) l.style.display = 'block'; });`);
  await shoot(late, ({ closed, offsets, png }) => {
    assert.deepEqual([closed, offsets], [['Maybe later'], [0, 800, 1600]]);
    assert.deepEqual(middle(png, 0), [255, 0, 0]); assert.deepEqual(middle(png, 1), [0, 160, 0]); assert.deepEqual(middle(png, 2), [0, 0, 255]);
  });
});

// Dā Art Lab and Tree.Arecibo (#514) came out at a quarter of their size in the top-left corner, the rest black: a quarter-scale probe given
// up on a busy machine was still running when the screen was shot. `probe: 1` gives up on every probe at once.
test('a probe that is given up does not shrink the screen shot after it', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const html = `<!doctype html><body style="margin:0;height:100vh;overflow:hidden;background:rgb(0,0,255)"><canvas width="1280" height="800" style="position:fixed;inset:0"></canvas><script>
const c = document.querySelector('canvas').getContext('2d'); let n = 0; (function draw() { const end = performance.now() + 60; while (performance.now() < end); c.fillStyle = 'rgb(255,0,0)'; c.fillRect(0, 0, 1280, 800); c.fillStyle = '#fff'; c.fillRect(n++ % 200, 0, 100, 100); requestAnimationFrame(draw); })()</script></body>`;
  const site = await serve((req, res) => { res.writeHead(200, { 'content-type': 'text/html' }); res.end(html); });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try {
    const { file } = await captureScreens(site.url, path.join(dir, 'site.png'), { ...fast, probe: 1, paint: 1000 });
    const png = decodePng(await fs.readFile(file));
    for (const n of [0, 1, 2]) assert.deepEqual([middle(png, n), png.at(1270, n * (VIEWPORT.height + GAP) + 790)], [[255, 0, 0], [255, 0, 0]], `screen ${n + 1} fills the window`);
  } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
});

test('a pop-up inside a fixed page wrapper is reported closed, and one that is hidden and opens again is closed again', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const wrapped = `<!doctype html><body style="margin:0"><div style="position:fixed;inset:0;background:rgb(255,0,0)"><button type="button" class="wrong">Close</button>${modal('Subscribe <button type="button" class="shut">No thanks</button>')}</div><div id="hero"></div><script>${shuts}</script></body>`;
  await shoot(wrapped, ({ closed, png }) => { assert.deepEqual(closed, ['No thanks']); assert.deepEqual(middle(png, 0), [255, 0, 0]); });
  const again = withConsent(modal('Subscribe <button type="button" class="shut">Not now</button>'), `const l = document.getElementById('layer'); let back = 1;
document.querySelector('.shut').addEventListener('click', () => { l.style.display = 'none'; }); addEventListener('scroll', () => { if (back-- > 0) l.style.display = 'block'; });`);
  await shoot(again, ({ closed, png }) => { assert.deepEqual(closed, ['Not now', 'Not now']); assert.deepEqual([middle(png, 0), middle(png, 1), middle(png, 2)], [[255, 0, 0], [0, 160, 0], [0, 0, 255]]); });
});

test('a sound choice counts as the entry, so an Explore on the first screen behind it is not pressed; behind a promo the gate still is', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const stage = '<div id="stage" style="position:fixed;inset:0;background:rgb(0,255,255)"><button type="button" id="explore">Explore</button></div>', opens = `document.getElementById('explore').addEventListener('click', () => document.getElementById('stage').remove());`;
  await shoot(withConsent(stage + modal('Made to be heard <button type="button" class="wrong">With sound</button> <button type="button" class="shut">Without</button>'), shuts + opens),
    ({ closed, gate, png }) => { assert.deepEqual([closed, gate], [['Without'], null]); assert.deepEqual(middle(png, 0), [0, 255, 255]); });
  await shoot(withConsent(stage + modal('Winter sale <button type="button" class="shut">Close</button>'), shuts + opens),
    ({ closed, gate, png }) => { assert.deepEqual([closed, gate], [['Close'], 'Explore']); assert.deepEqual(middle(png, 0), [255, 0, 255]); });
});

// SHIKI and Pierre (#516), and four sites before them, were lost to "Chrome stopped answering": the page's main thread froze on CPU-drawn WebGL,
// and the next screenshot was awaited with no limit until the watchdog threw the whole capture away.
// `freeze` stops the page's main thread for good at the first wheel event, once its first screen is taken.
const freeze = `addEventListener('wheel', () => { for (;;); });`;
const freezing = async (frozen, check, options = {}, html = page) => {
  let visits = 0;
  const site = await serve((req, res) => {
    if (req.url !== '/') { res.writeHead(404); return res.end(); }
    visits++; res.writeHead(200, { 'content-type': 'text/html' }); res.end(html.replace('<script>', `<script>${frozen(visits)}`));
  });
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-'));
  try { await check(() => captureScreens(site.url, path.join(dir, 'site.png'), { ...fast, limit: 4000, ...options }), () => visits); } finally { site.close(); await fs.rm(dir, { recursive: true, force: true }); }
};

test('a page that freezes mid-capture is tried once more in a fresh browser', { skip: !chrome && 'no Chrome on this machine', timeout: 120000 }, async () => {
  await freezing(visit => (visit === 1 ? freeze : ''), async (capture, visits) => {
    const { tries, offsets, file } = await capture();
    assert.deepEqual([tries, visits(), offsets], [2, 2, [0, 800, 1600]]);
    const png = decodePng(await fs.readFile(file));
    assert.deepEqual([0, 1, 2].map(n => middle(png, n)), [[255, 0, 0], [0, 160, 0], [0, 0, 255]]);
  });
});

test('a page that freezes every time is given up at the command that hung, twice, and does not hold up the next site', { skip: !chrome && 'no Chrome on this machine', timeout: 120000 }, async () => {
  await freezing(() => freeze, async (capture, visits) => {
    // The message names a command's own limit, not the watchdog's.
    await assert.rejects(capture(), /Chrome stopped answering \(\S+ had no answer in 4s\); tried 2 times/);
    assert.equal(visits(), 2);
  });
  await freezing(() => '', async capture => assert.equal((await capture()).tries, 1));
});

test('an alert does not stop the capture', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  await freezing(() => `alert('Best viewed in full screen');`, async capture => { const { tries, offsets } = await capture(); assert.deepEqual([tries, offsets], [1, [0, 800, 1600]]); });
});

test('a Mac draws WebGL with its own GPU, everything else with SwiftShader', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async t => {
  assert.ok(!graphics('darwin').includes('--disable-gpu') && !graphics('darwin').some(a => a.includes('angle=swiftshader')));
  assert.ok(graphics('linux').includes('--use-angle=swiftshader'));
  if (process.platform !== 'darwin' || process.env.CI) return t.diagnostic('renderer checked on a real Mac only');
  const html = page.replace('<script>', `<script>const gl = document.createElement('canvas').getContext('webgl'), info = gl?.getExtension('WEBGL_debug_renderer_info');
if (info && /Metal/.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))) document.getElementById('hero').style.background = 'rgb(0,255,255)';`);
  await freezing(() => '', async capture => { const { file } = await capture(); assert.deepEqual(middle(decodePng(await fs.readFile(file)), 0), [0, 255, 255]); }, {}, html);
});

// SHIKI's intro wipes through plain white, then draws a bar across its loader; its first screen was shot in the middle of either.
test('the first screen waits for an intro to end, whether it is flat or moving', { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  const half = 'linear-gradient(90deg, rgb(0,0,255) 50%, rgb(255,0,0) 50%)';
  const html = page.replace('<script>', `<script>const cover = document.createElement('div'); cover.style.cssText = 'position:fixed;inset:0;background:#fff'; document.body.append(cover);
addEventListener('load', () => { document.getElementById('hero').style.background = '${half}'; let n = 0; const timer = setInterval(() => { n++; if (n > 5) cover.style.background = 'linear-gradient(#000 ' + (n * 13 % 80) + '%, #fff 0)'; if (n > 12) { clearInterval(timer); cover.remove(); } }, 400); });`);
  await freezing(() => '', async capture => { const { file } = await capture(); const png = decodePng(await fs.readFile(file)); assert.deepEqual([png.at(200, 400), png.at(1000, 400)], [[0, 0, 255], [255, 0, 0]]); }, { still: 12000 }, html);
});

test('two pictures count as changed by the share of pixels that clearly differ', () => {
  const image = (w, colour) => ({ width: w, height: 10, at: (x, y) => colour(x, y) }), black = image(10, () => [0, 0, 0]);
  assert.equal(changed(black, image(10, x => (x < 5 ? [255, 255, 255] : [0, 0, 0]))), 0.5);
  assert.equal(changed(black, image(10, () => [30, 30, 30])), 0, 'a slow fade is not a change');
  assert.equal(changed(black, image(5, () => [0, 0, 0])), 1);
});

// Three headless Chromes were left on the owner's Mac by 2026-12-28, from runs killed half-way. A wrapper notes the pid (exec keeps
// it, so it is also the process group) and profile of every Chrome a capture starts, and `left` names those that are still there.
const recorded = async check => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-')), log = path.join(dir, 'log'), wrapper = path.join(dir, 'chrome');
  await fs.writeFile(wrapper, `#!/bin/sh\necho "$$ $*" >> "${log}"\nexec "${chrome}" "$@"\n`, { mode: 0o755 });
  const started = async () => (await fs.readFile(log, 'utf8').catch(() => '')).trim().split('\n').filter(Boolean).map(line => ({ pid: Number(line.split(' ')[0]), profile: / --user-data-dir=(.*?\/site-capture-\w{6}) /.exec(line)[1] }));
  const left = async () => (await started()).filter(({ pid, profile }) => alive(-pid) || existsSync(profile));
  try { await check({ dir, wrapper, started, left }); } finally {
    for (const { pid, profile } of await started()) { try { process.kill(-pid, 'SIGKILL'); } catch {} await fs.rm(profile, { recursive: true, force: true, maxRetries: 3 }).catch(() => {}); }
    await fs.rm(dir, { recursive: true, force: true });
  }
};
const until = async (check, ms) => { for (const end = Date.now() + ms; Date.now() < end;) { if (await check()) return true; await new Promise(resolve => setTimeout(resolve, 100)); } return false; };

test('no Chrome is left after a capture that worked, one that failed and one that timed out twice', { skip: !chrome && 'no Chrome on this machine', timeout: 180000 }, async () => {
  await recorded(async ({ wrapper, started, left }) => {
    await freezing(() => '', async capture => { await capture(); }, { chrome: wrapper });
    assert.deepEqual([(await started()).length, await left()], [1, []], 'worked');
    await assert.rejects(captureScreens('http://127.0.0.1:1/', path.join(os.tmpdir(), 'never.png'), { ...fast, chrome: wrapper }), /could not open the page/);
    assert.deepEqual([(await started()).length, await left()], [2, []], 'failed');
    await freezing(() => freeze, async capture => { await assert.rejects(capture(), /tried 2 times/); }, { chrome: wrapper });
    assert.deepEqual([(await started()).length, await left()], [4, []], 'timed out');
  });
});

for (const signal of ['SIGINT', 'SIGTERM', 'SIGKILL']) test(`no Chrome is left when the capturing process gets ${signal} half-way`, { skip: !chrome && 'no Chrome on this machine', timeout: 90000 }, async () => {
  let asked = false;
  const site = await serve(() => { asked = true; }); // never answers, so the capture is under way until it is killed
  try {
    await recorded(async ({ dir, wrapper, started, left }) => {
      const code = `const { captureScreens } = await import(${JSON.stringify(new URL('./site-capture.mjs', import.meta.url).href)});
await captureScreens(${JSON.stringify(site.url)}, ${JSON.stringify(path.join(dir, 'site.png'))}, ${JSON.stringify({ chrome: wrapper, args: sandbox })});`;
      const run = spawn(process.execPath, ['--input-type=module', '-e', code], { stdio: 'ignore' });
      const ended = new Promise(resolve => run.once('exit', (_, by) => resolve(by)));
      try {
        assert.ok(await until(() => asked, 60000), 'the capture reached the page');
        assert.equal((await left()).length, 1, 'Chrome runs while the capture does');
      } finally { run.kill(signal); }
      assert.equal(await ended, signal);
      await until(async () => !(await left()).length, 15000);
      assert.deepEqual([(await started()).length, await left()], [1, []]);
    });
  } finally { site.close(); }
});

test('the sweep stops only a headless Chrome that has long been running on a profile of ours', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'capture-test-')), fake = path.join(dir, 'chrome'), running = [];
  await fs.writeFile(fake, '#!/bin/sh\nsleep 60 &\nwait\n', { mode: 0o755 });
  const profile = async (name, args) => {
    const at = path.join(dir, name); await fs.mkdir(at);
    const child = spawn(fake, args(at), { stdio: 'ignore', detached: true }); running.push(child.pid);
    await fs.symlink(`some-host.local-${child.pid}`, path.join(at, 'SingletonLock'));
    return { at, pid: child.pid };
  };
  try {
    const ours = await profile('site-capture-ours', at => ['--headless=new', `--user-data-dir=${at}`, 'about:blank']);
    const reused = await profile('site-capture-reused', () => ['--headless=new', `--user-data-dir=${dir}/another`, 'about:blank']);
    const window = await profile('site-capture-window', at => [`--user-data-dir=${at}`, 'about:blank']);
    const other = await profile('someone-else', at => ['--headless=new', `--user-data-dir=${at}`, 'about:blank']);
    await new Promise(resolve => setTimeout(resolve, 300));
    await sweep(dir, { age: 0 });
    assert.deepEqual([alive(-ours.pid), existsSync(ours.at)], [true, true], 'a capture under way keeps its Chrome and its profile');
    await sweep(dir, { stuck: 0 });
    assert.deepEqual([alive(-ours.pid), existsSync(ours.at)], [false, false], 'the leftover and its helpers are gone');
    for (const { pid } of [reused, window, other]) assert.equal(alive(-pid), true);
  } finally {
    for (const pid of running) try { process.kill(-pid, 'SIGKILL'); } catch {}
    await fs.rm(dir, { recursive: true, force: true });
  }
});
