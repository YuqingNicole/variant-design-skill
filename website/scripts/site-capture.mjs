// Captures a site's first screens the way a visitor sees them, for screening (threads-publish.mjs).
// A single tall `--screenshot` made the window 2400px high, so a `100vh` hero filled all three "screens", and content that
// appears on scroll (IntersectionObserver reveals, lazy images) never ran. Here the viewport is a real 1280×800: each screen
// is reached with mouse-wheel input (which also drives smooth-scroll libraries and inner scroll containers), given time to
// settle, and shot on its own; the shots are then stacked into one image in the same browser. No dependencies: Chrome is
// driven over the DevTools protocol with Node's built-in WebSocket.
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFile, spawn } from 'node:child_process';
import zlib from 'node:zlib';

export const VIEWPORT = { width: 1280, height: 800 };
export const GAP = 8;
// Headless Chrome with the GPU disabled has no WebGL at all, so WebGL sites rendered black or a script error (A DAY, PR #356;
// MORIMICHI, #342). SwiftShader draws WebGL on the CPU; since Chrome 137 it must be asked for explicitly. On the Mac that runs the
// scheduled job that was the cause of "Chrome stopped answering": a full-window shader took about a second of every core per frame, the
// page's main thread waited on it, for 90 s and more on a busy day (SHIKI and Pierre, #516), and every command waited with it. So a
// Mac draws with its own GPU, as a visitor's does, and SwiftShader stays allowed as Chrome's fallback; elsewhere (CI) it is the renderer.
export const WEBGL_ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
export const graphics = (platform = process.platform) => (platform === 'darwin' ? ['--use-angle=metal', '--enable-unsafe-swiftshader'] : ['--disable-gpu', ...WEBGL_ARGS]);
const defaultChrome = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
// Waits for `promise`, or `ms` at most; the timer is cleared so a finished capture does not keep the process alive.
const within = (promise, ms) => { let timer; return Promise.race([promise, new Promise(resolve => { timer = setTimeout(resolve, ms); })]).finally(() => clearTimeout(timer)); };

async function devtoolsPort(profile, child, ms) {
  const file = path.join(profile, 'DevToolsActivePort'), end = Date.now() + ms;
  while (Date.now() < end) {
    if (child.exitCode !== null || child.signalCode) throw new Error(`Chrome exited ${child.exitCode ?? child.signalCode}`);
    const text = await fs.readFile(file, 'utf8').catch(() => '');
    const [port, route] = text.split('\n');
    if (port && route) return `ws://127.0.0.1:${port.trim()}${route.trim()}`;
    await sleep(100);
  }
  throw new Error(`Chrome did not open its DevTools port within ${ms / 1000}s`);
}

const gone = pid => { try { process.kill(pid, 0); return false; } catch (error) { return error.code === 'ESRCH'; } };
// Chrome runs in its own process group; killing only the browser process left its helpers writing into the profile after it
// was deleted (33 such folders were left in TMPDIR by 2026-11-24). Kill the group, wait until it is gone, then delete.
async function stop(child, profile, guard) {
  if (child.pid) {
    try { process.kill(-child.pid, 'SIGKILL'); } catch { try { child.kill('SIGKILL'); } catch {} }
    for (const end = Date.now() + 5000; Date.now() < end && !gone(-child.pid);) await sleep(50);
  }
  await fs.rm(profile, { recursive: true, force: true, maxRetries: 3 }).catch(() => {});
  guard?.kill('SIGKILL');
}

// No `finally` runs when this process is killed, and Chrome, in its own group, lived on: three were found on 2026-12-28, up to three
// days old, from captures and test runs stopped half-way. So a small shell waits on a pipe only this process holds. However this
// process ends (a signal, SIGKILL included, a crash, process.exit), the pipe closes and the shell does what `stop` would have done.
// No `--` before the group: dash, Ubuntu's /bin/sh, does not take it.
const GUARD = `trap '' HUP INT TERM; read line; kill -KILL "-$1" 2>/dev/null; n=0
while [ $n -lt 50 ] && kill -0 "-$1" 2>/dev/null; do sleep 0.1; n=$((n+1)); done; rm -rf -- "$2"`;
function guardian(child, profile) {
  if (!child.pid) return null;
  const guard = spawn('/bin/sh', ['-c', GUARD, 'site-capture-guard', String(child.pid), profile], { stdio: ['pipe', 'ignore', 'ignore'], detached: true });
  for (const side of [guard, guard.stdin]) side?.on('error', () => {});
  guard.unref(); guard.stdin?.unref();
  return guard;
}

// The Chrome still running on one of our profiles, with its age in ms, or null. The profile's lock names the process, and that
// process must be a headless group leader started on this very profile, so a reused pid or the owner's own Chrome never matches.
async function owner(profile) {
  const pid = Number(/-(\d+)$/.exec(await fs.readlink(path.join(profile, 'SingletonLock')).catch(() => ''))?.[1]);
  if (!(pid > 1)) return null;
  const line = await new Promise(resolve => execFile('ps', ['-ww', '-o', 'pgid=,etime=,command=', '-p', String(pid)], (error, out) => resolve(error ? '' : out.trim())));
  const [, pgid, days = 0, hours = 0, minutes, seconds, command] = /^(\d+)\s+(?:(?:(\d+)-)?(\d+):)?(\d+):(\d+)\s+(.*)$/s.exec(line) ?? [];
  if (Number(pgid) !== pid || !command.includes(' --headless=new ') || !`${command} `.includes(` --user-data-dir=${profile} `)) return null;
  return { pid, age: (((+days * 24 + +hours) * 60 + +minutes) * 60 + +seconds) * 1000 };
}

// What a run could not clean up itself (the guard was killed too): a Chrome of ours that has run for `stuck` ms, then profiles
// nobody uses that are older than `age`. Both are far longer than any capture. A running Chrome keeps its profile's date fresh, so
// its age is the process's own.
export async function sweep(dir = os.tmpdir(), { age = 3600000, stuck = 3 * 3600000 } = {}) {
  const names = await fs.readdir(dir).catch(() => []);
  for (const name of names.filter(n => n.startsWith('site-capture-'))) {
    const at = path.join(dir, name), running = await owner(at);
    if (running) {
      if (running.age >= stuck) await stop({ pid: running.pid, kill() {} }, at);
      continue;
    }
    const stat = await fs.stat(at).catch(() => null);
    if (stat?.isDirectory() && Date.now() - stat.mtimeMs > age) await fs.rm(at, { recursive: true, force: true }).catch(() => {});
  }
}

// Starts a headless Chrome on a fresh profile and returns its DevTools endpoint. A failed start is cleaned up and tried once
// more: on the 8 GB machine that runs the scheduled job, a cold start under memory pressure (swap nearly full) can stall.
export async function launch({ chrome = defaultChrome, viewport = VIEWPORT, args = [], startup = 45000, attempts = 2 } = {}) {
  let last;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    const profile = await fs.mkdtemp(path.join(os.tmpdir(), 'site-capture-'));
    const child = spawn(chrome, ['--headless=new', ...graphics(), '--hide-scrollbars', '--mute-audio', '--no-first-run', '--no-default-browser-check',
      `--window-size=${viewport.width},${viewport.height}`, '--remote-debugging-port=0', `--user-data-dir=${profile}`, ...args, 'about:blank'], { stdio: 'ignore', detached: true });
    const guard = guardian(child, profile);
    // A missing or unrunnable binary fails the capture instead of crashing the process with an unhandled 'error' event.
    const failed = new Promise((_, reject) => child.once('error', error => reject(new Error(`Chrome could not start: ${error.message}`))));
    failed.catch(() => {});
    try {
      const endpoint = await Promise.race([devtoolsPort(profile, child, startup), failed]);
      return { endpoint, pid: child.pid, profile, close: () => stop(child, profile, guard) };
    } catch (error) {
      last = error;
      await stop(child, profile, guard);
      if (/could not start/.test(error.message)) break;
    }
  }
  throw last;
}

// Chrome or the page stopped answering: worth one more try in a fresh browser (captureScreens), unlike a site that is down.
const stall = message => Object.assign(new Error(message), { stalled: true });

// A minimal DevTools client over the browser endpoint, with flat sessions. No command waits forever: one that has no answer after
// `limit` ms is rejected, and `stalled` rejects with it, naming the command, so the capture ends there instead of at the watchdog.
// Input is the exception: a busy page may hold its acknowledgement while it still draws, and no caller depends on it.
function connect(url, limit) {
  const socket = new WebSocket(url), pending = new Map(), listeners = new Set();
  let next = 0, closed = false, fail;
  const stalled = new Promise((_, reject) => { fail = reject; });
  stalled.catch(() => {});
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id); pending.delete(message.id);
      message.error ? reject(new Error(message.error.message)) : resolve(message.result);
    } else if (message.method) for (const listener of listeners) listener(message);
  });
  const end = () => { closed = true; const error = stall('Chrome closed its DevTools connection'); for (const { reject } of pending.values()) reject(error); pending.clear(); fail(error); };
  socket.addEventListener('close', end);
  const opened = new Promise((resolve, reject) => { socket.addEventListener('open', resolve); socket.addEventListener('error', () => reject(stall('DevTools connection failed'))); });
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    if (closed) return reject(stall('Chrome closed its DevTools connection'));
    const id = ++next;
    const timer = method.startsWith('Input.') ? null : setTimeout(() => { pending.delete(id); const error = stall(`Chrome stopped answering (${method} had no answer in ${limit / 1000}s)`); reject(error); fail(error); }, limit);
    pending.set(id, { resolve: value => { clearTimeout(timer); resolve(value); }, reject: error => { clearTimeout(timer); reject(error); } });
    socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
  });
  return { opened, send, stalled, fail, on: listener => (listeners.add(listener), () => listeners.delete(listener)), close: () => { end(); socket.close(); } };
}

async function openPage(client, viewport) {
  const { targetId } = await client.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await client.send('Target.attachToTarget', { targetId, flatten: true });
  const send = (method, params) => client.send(method, params, sessionId);
  await send('Emulation.setDeviceMetricsOverride', { ...viewport, deviceScaleFactor: 1, mobile: false });
  await Promise.all([send('Page.enable'), send('Network.enable'), send('Runtime.enable')]);
  // Track requests in flight so each screen can wait for its lazy images and fonts, without waiting on streams forever.
  const inflight = new Set(); let changed = Date.now();
  client.on(({ method, params, sessionId: from }) => {
    if (from !== sessionId) return;
    // An alert, confirm or prompt stops the page, and every command to it, until it is answered.
    if (method === 'Page.javascriptDialogOpening') send('Page.handleJavaScriptDialog', { accept: params.type === 'alert' || params.type === 'beforeunload' }).catch(() => {});
    if (method === 'Inspector.targetCrashed') client.fail(stall('The page crashed in Chrome'));
    if (method === 'Network.requestWillBeSent') { inflight.add(params.requestId); changed = Date.now(); }
    if (method === 'Network.loadingFinished' || method === 'Network.loadingFailed') { inflight.delete(params.requestId); changed = Date.now(); }
  });
  const quiet = async (ms, max) => { const end = Date.now() + max; while (Date.now() < end && (inflight.size > 2 || Date.now() - changed < ms)) await sleep(100); };
  const evaluate = async expression => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.value;
  const loaded = () => new Promise(resolve => { const off = client.on(({ method, sessionId: from }) => { if (from === sessionId && method === 'Page.loadEventFired') { off(); resolve(); } }); });
  // One screenshot at a time. A scaled clip (the quarter-size probes) resizes what Chrome paints until it is done, so a second
  // screenshot sent meanwhile came out at that scale in the top-left corner with the rest black: a probe that ran past its
  // limit on a busy machine did this to Dā Art Lab and Tree.Arecibo (#514). A screenshot waits until the one before is finished;
  // a probe is given up after `ms` (its result is unknown, null) and is not even asked for while an abandoned one still runs.
  let last = Promise.resolve(), running = 0;
  const shot = (params = {}) => {
    running++;
    const run = last.then(() => send('Page.captureScreenshot', { format: 'png', ...params })).finally(() => { running--; });
    // After a screenshot Chrome never finished, the next one could come out at its scale, so it fails too.
    last = run.catch(error => { if (error.stalled) throw error; });
    last.catch(() => {});
    return run;
  };
  const probe = async (clip, ms) => (running ? null : (await within(shot({ clip }).catch(() => null), ms)) ?? null);
  return { targetId, send, quiet, evaluate, loaded, shot, probe, idle: () => last };
}

// The scroll position a visitor would see, whether the window or an inner container scrolls.
const scrolled = `(() => { let y = window.scrollY; for (const el of document.querySelectorAll('body, body *')) { if (el.scrollTop > y) y = el.scrollTop; } return Math.round(y); })()`;
const settled = `Promise.race([Promise.all([document.fonts?.ready, ...[...document.images].filter(i => !i.complete && i.getBoundingClientRect().top < innerHeight).map(i => new Promise(r => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); }))]), new Promise(r => setTimeout(r, 3000))]).then(() => true)`;

// Stacks the screens with a thin grey line between them, so a hero that ends at the fold reads as one screen, not three.
export function sheetHtml(images, viewport = VIEWPORT) {
  const shots = images.map(b64 => `<img src="data:image/png;base64,${b64}" width="${viewport.width}" height="${viewport.height}">`).join('');
  return `<!doctype html><html><head><style>html,body{margin:0;background:#9a9a9a}img{display:block}img+img{margin-top:${GAP}px}</style></head><body>${shots}</body></html>`;
}
export const sheetHeight = (screens, viewport = VIEWPORT) => screens * viewport.height + (screens - 1) * GAP;

// Where the content sits: the tops of the page's first few hundred visible boxes. Comparing two of these tells whether a
// screen actually moved, including on sites that scroll with transforms and never change scrollY.
const layout = `(() => { const tops = []; for (const el of document.querySelectorAll('body *')) { const r = el.getBoundingClientRect(); if (r.width * r.height > 2000) tops.push(Math.round(r.top)); if (tops.length >= 400) break; } return tops; })()`;
// null when either measurement is missing (the page did not answer in time): unknown, never "did not move".
export function moved(before, after) {
  if (!before || !after) return null;
  if (before.offset !== after.offset) return true;
  const n = Math.min(before.tops?.length ?? 0, after.tops?.length ?? 0);
  let shifted = 0;
  for (let i = 0; i < n; i++) if (Math.abs(before.tops[i] - after.tops[i]) >= 50) shifted++;
  return n > 0 && shifted > n / 3;
}

// Enough of PNG to read Chrome's screenshots: 8-bit RGB or RGBA, not interlaced.
export function decodePng(buf) {
  const width = buf.readUInt32BE(16), height = buf.readUInt32BE(20), channels = { 2: 3, 6: 4 }[buf[25]];
  if (buf[24] !== 8 || !channels || buf[28] !== 0) throw new Error('unexpected PNG format');
  const parts = [];
  for (let at = 8; at < buf.length;) {
    const length = buf.readUInt32BE(at), type = buf.toString('ascii', at + 4, at + 8);
    if (type === 'IDAT') parts.push(buf.subarray(at + 8, at + 8 + length));
    at += length + 12;
  }
  const raw = zlib.inflateSync(Buffer.concat(parts)), stride = width * channels, pixels = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)], line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? pixels[y * stride + x - channels] : 0, b = y ? pixels[(y - 1) * stride + x] : 0, c = x >= channels && y ? pixels[(y - 1) * stride + x - channels] : 0;
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      const predictor = [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][filter];
      pixels[y * stride + x] = (line[x] + predictor) & 255;
    }
  }
  return { width, height, at: (x, y) => [...pixels.subarray(y * stride + x * channels, y * stride + x * channels + 3)] };
}

// The share of an image's pixels outside its most common colour (coarsely binned). A WebGL scene that is still loading, a blank
// page or a thin loader ring on a flat field leaves almost all of them in one colour.
export const ink = png => field(png).ink;
// The same, with the image's most common colour (the mean of the pixels in its bin), or null for an empty image.
export function field(png) {
  const bins = new Map();
  for (let y = 0; y < png.height; y++) for (let x = 0; x < png.width; x++) {
    const [r, g, b] = png.at(x, y), key = (r >> 5) << 6 | (g >> 5) << 3 | b >> 5, bin = bins.get(key) ?? [0, 0, 0, 0];
    bin[0]++; bin[1] += r; bin[2] += g; bin[3] += b; bins.set(key, bin);
  }
  const total = png.width * png.height;
  if (!total) return { ink: 0, color: null };
  const [n, r, g, b] = [...bins.values()].reduce((a, c) => (c[0] > a[0] ? c : a));
  return { ink: (total - n) / total, color: [r, g, b].map(v => Math.round(v / n)) };
}
// Whether an image has been drawn on: more than 1% of its pixels fall outside its most common colour.
export const drawn = png => ink(png) > 0.01;

// The share of pixels that differ clearly between two pictures of the same size; 1 when the sizes differ.
export function changed(a, b) {
  if (a.width !== b.width || a.height !== b.height) return 1;
  let n = 0;
  for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) { const p = a.at(x, y), q = b.at(x, y); if (p.some((v, i) => Math.abs(v - q[i]) > 40)) n++; }
  return n / (a.width * a.height || 1);
}

// A capture that shows only a loader, an intro or nothing (Unhued, #450; Benoît Nihant, #467: a copper ring on charcoal on all
// three screens) says nothing about the site and was scored as if it did. `veil` reads the page: a layer covering the window
// whose id or class names a loader or intro, or whose short text is a progress count, and whether the page has any text or
// media at all. With the share of `ink` on the first screen, `loaderOnly` decides.
const veil = `(() => {
  const vw = innerWidth, vh = innerHeight, word = /(^|[^a-z])(pre-?loader|loader|loading|splash|intro)([^a-z]|$)/i, count = /loading|\\d{1,3}\\s*%|加载|読み込み/i;
  // checkVisibility also sees an ancestor at opacity 0 or hidden, which the element's own style does not.
  const shown = el => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && Number(s.opacity) > 0.5 && (el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? true); };
  let overlay = false, progress = false;
  for (const el of [...document.querySelectorAll('body *')].slice(0, 5000)) {
    const s = getComputedStyle(el);
    if (!['fixed', 'absolute'].includes(s.position)) continue;
    const r = el.getBoundingClientRect();
    // It must cover the window now: a dismissed loader moved off-screen (translateY(-100%)) keeps its size but not its place.
    if (r.width < vw * 0.9 || r.height < vh * 0.9 || r.top > vh * 0.05 || r.left > vw * 0.05 || r.bottom < vh * 0.95 || r.right < vw * 0.95 || !shown(el)) continue;
    const name = el.id + ' ' + (el.getAttribute('class') ?? ''), text = (el.innerText || '').replace(/\\s+/g, ' ').trim();
    if (word.test(name)) overlay = true;
    if (text && text.length <= 40 && count.test(text)) overlay = progress = true;
  }
  const text = (document.body?.innerText || '').replace(/\\s+/g, '').length;
  const media = [...document.querySelectorAll('img, video, canvas, svg, iframe')].some(el => { const r = el.getBoundingClientRect(); return r.width * r.height >= vw * vh * 0.05 && r.bottom > 0 && r.top < vh && shown(el); });
  return { overlay, progress, empty: text === 0 && !media };
})()`;
export const SPARSE = 0.04;
// `dom`: what `veil` returned; `share`: `ink` of the first screen. Unknown (either missing) is never a loader. A loader layer
// counts when the screen is nearly one colour or the layer shows a progress count; a page with no text or media at all, when
// it is nearly one colour (a flat hero with a few words is a design, not a blank).
export function loaderOnly(dom, share) {
  if (!dom || typeof share !== 'number') return false;
  const sparse = share < SPARSE;
  return Boolean((dom.overlay && (sparse || dom.progress)) || (dom.empty && sparse));
}

// A screen below the first that shows only the page's own background (premotio, #487: screens two and three were empty grey
// apart from a fixed tick rail and the cookie bar, and the site was scored 23/45 on that). `view` reads the window: the page's
// background colour, and whether any text or picture is in view outside fixed and sticky chrome (a nav, a cookie bar, a rail)
// and not faded out (each ancestor's opacity counts, the root's too: reveal-on-scroll text waits at 0.001) or see-through.
// A canvas does not count by its box: one that has not drawn shows the background, and the pixels already say whether it drew.
const view = `(() => {
  const vw = innerWidth, vh = innerHeight, seen = new Map();
  const solid = c => { const m = /rgba?\\(([^)]+)\\)/.exec(c); if (!m) return null; const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return a > 0.5 ? [r, g, b] : null; };
  const bg = solid(getComputedStyle(document.body).backgroundColor) ?? solid(getComputedStyle(document.documentElement).backgroundColor) ?? [255, 255, 255];
  const alphaOf = c => { const m = /rgba?\\(([^)]+)\\)/.exec(c ?? ''); if (!m) return 1; const a = m[1].split(/[ ,/]+/).filter(Boolean)[3]; return a == null ? 1 : parseFloat(a) / (String(a).endsWith('%') ? 100 : 1); };
  // Chrome is text or a picture in a fixed or sticky layer whose nearest positioned box is a band along an edge of the window:
  // a nav along the top, a cookie bar along the bottom (premotio's lives in a window-sized fixed layer), a rail down one side.
  // Anything else in a pinned stage (a fixed layer filling the window, as scroll-pinning libraries make), a centred heading
  // included, is the page itself. Content is also neither hidden nor faded below 0.1 by itself or an ancestor.
  const band = el => { const r = el.getBoundingClientRect();
    return (r.height <= vh * 0.25 && (r.top <= vh * 0.12 || r.bottom >= vh * 0.88)) || (r.width <= vw * 0.1 && (r.left <= vw * 0.05 || r.right >= vw * 0.95)); };
  const inFlow = el => { if (seen.has(el)) return seen.get(el); let ok = true, alpha = 1, box = null, pinned = false;
    for (let p = el; p; p = p.parentElement) { const s = getComputedStyle(p); alpha *= Number(s.opacity);
      if (s.visibility === 'hidden' || s.display === 'none' || alpha < 0.1) { ok = false; break; }
      if (!box && ['fixed', 'sticky', 'absolute'].includes(s.position)) box = p;
      if (['fixed', 'sticky'].includes(s.position)) pinned = true; }
    if (ok && pinned && box && band(box)) ok = false;
    seen.set(el, ok); return ok; };
  const inView = r => r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < vh && r.left < vw;
  let content = false;
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = 0, node; !content && n < 5000 && (node = walk.nextNode()); n++) {
    if (!node.textContent.trim() || !node.parentElement) continue;
    const range = document.createRange(); range.selectNodeContents(node);
    const s = getComputedStyle(node.parentElement);
    if (inView(range.getBoundingClientRect()) && alphaOf(s.webkitTextFillColor || s.color) > 0.1 && inFlow(node.parentElement)) content = true;
  }
  if (!content) content = [...document.querySelectorAll('img, video, svg, iframe, picture')].slice(0, 2000).some(el => { const r = el.getBoundingClientRect(); return inView(r) && r.width * r.height >= vw * vh * 0.01 && inFlow(el); });
  return { bg, content };
})()`;
// `dom`: what `view` returned; `screen`: `field` of the screen. Unknown (either missing) is never blank. Blank needs all three:
// nearly one colour, that colour the page's background (a full-bleed colour block is a section, not a blank), nothing in view.
export function blankScreen(dom, screen) {
  if (!dom || !screen || typeof screen.ink !== 'number' || !screen.color || !Array.isArray(dom.bg)) return false;
  return screen.ink < SPARSE && !dom.content && screen.color.every((c, i) => Math.abs(c - dom.bg[i]) <= 24);
}

// The largest visible canvas covering at least a quarter of the window, as a screenshot clip, or null.
const bigCanvas = `(() => { let best = null; for (const c of document.querySelectorAll('canvas')) { const r = c.getBoundingClientRect(), x = Math.max(0, r.left), y = Math.max(0, r.top), w = Math.min(innerWidth, r.right) - x, h = Math.min(innerHeight, r.bottom) - y; if (w > 0 && h > 0 && w * h >= innerWidth * innerHeight / 4 && getComputedStyle(c).visibility !== 'hidden' && (!best || w * h > best.width * best.height)) best = { x, y, width: w, height: h }; } return best; })()`;

// A full-screen entry gate ("Enter with sound / Without", "Skip intro", "Explore") hides the site on every screen (Rinat Seif,
// #356). This finds its button: short text that is only an entry word, inside a fixed or absolute layer that covers the window,
// or on a page that does not scroll yet, with few other things to click. The silent or plain choice wins over the others.
// Links to other pages or windows are never chosen. Returns the button's centre and text, or null.
const gate = `(() => {
  const vw = innerWidth, vh = innerHeight, entry = /^(enter|enter (the )?(site|website|experience)|enter without (sound|audio|music)|without( sound| audio| music)?|no (sound|audio|music)|sound off|mute|silent|skip|skip intro|start|explore|continue|begin|进入|进入网站|跳过|开始|探索|静音进入)$/;
  const quiet = /without|no (sound|audio|music)|sound off|mute|silent|skip|跳过|静音/;
  const visible = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < vh && r.left < vw && s.visibility !== 'hidden' && Number(s.opacity) > 0.05; };
  const clickable = el => el.matches('a[href], button, [role=button], [onclick], input[type=button], input[type=submit]') || getComputedStyle(el).cursor === 'pointer';
  const elsewhere = el => { const a = el.closest('a[href]'); if (!a) return false; if (a.target && a.target !== '_self') return true; const h = a.getAttribute('href'); if (/^(#|javascript:)/i.test(h)) return false; try { const u = new URL(a.href); return u.origin !== location.origin || u.pathname !== location.pathname; } catch { return false; } };
  const scrolls = (document.scrollingElement?.scrollHeight ?? 0) > vh * 1.2 && !['hidden', 'clip'].includes(getComputedStyle(document.documentElement).overflowY) && !['hidden', 'clip'].includes(getComputedStyle(document.body).overflowY);
  const layer = el => { for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) { const s = getComputedStyle(p), r = p.getBoundingClientRect(); if (['fixed', 'absolute', 'sticky'].includes(s.position) && r.width >= vw * 0.9 && r.height >= vh * 0.9) return p; } return null; };
  const targets = [...document.querySelectorAll('body *')].slice(0, 5000).filter(el => clickable(el) && visible(el));
  let best = null;
  for (const el of targets) {
    const text = (el.innerText || el.value || el.getAttribute('aria-label') || '').toLowerCase().replace(/[^\\p{L}\\p{N}\\s']/gu, ' ').replace(/\\s+/g, ' ').trim();
    if (!text || text.length > 40 || !entry.test(text) || elsewhere(el)) continue;
    const box = layer(el), around = box ? targets.filter(t => box.contains(t)) : targets;
    if (!(box || !scrolls) || around.length > 8) continue;
    const score = quiet.test(text) ? 2 : 1, r = el.getBoundingClientRect();
    if (!best || score > best.score) best = { score, text: (el.innerText || el.value || el.getAttribute('aria-label')).trim().replace(/\\s+/g, ' '), x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
  }
  return best && { text: best.text, x: best.x, y: best.y };
})()`;

// A cookie-consent banner or modal covered the page on every screen (Meyers on Siiimple, #502, was vetoed as broken for it).
// `consent` finds and clicks its accept button: first the known consent platforms (OneTrust, Cookiebot, Didomi, Usercentrics,
// Quantcast, and a few more), searching open shadow roots too; then any visible button whose whole text is an accept word,
// inside a dialog or a fixed or sticky layer whose text talks about cookies, consent or privacy. A link to another page is never
// clicked. Returns what it clicked ({ text, via }) or null. Consent platforms inside a cross-origin iframe are out of its reach.
const consent = `(() => {
  const vw = innerWidth, vh = innerHeight;
  const known = ['#onetrust-accept-btn-handler', '#accept-recommended-btn-handler', '#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll', '#CybotCookiebotDialogBodyButtonAccept',
    '#didomi-notice-agree-button', '[data-testid="uc-accept-all-button"]', '#uc-btn-accept-banner', '.qc-cmp2-summary-buttons button[mode="primary"]', '#qc-cmp2-ui button[mode="primary"]',
    '#truste-consent-button', '.cky-btn-accept', '.cky-banner-btn-close', '.cmplz-accept', '.osano-cm-accept-all', '[data-tid="banner-accept"]', '.iubenda-cs-accept-btn', '.cm-btn-accept-all', '#axeptio_btn_acceptAll',
    '.cc-allow', '.cc-dismiss', '#cookiescript_accept', '.fc-cta-consent', '#hs-eu-confirmation-button', '.js-cookie-consent-agree', '#wt-cli-accept-all-btn', '#cn-accept-cookie'];
  const accept = /^(accept|accept all|accept all cookies|accept cookies|accept and close|accept and continue|allow|allow all|allow all cookies|allow cookies|agree|i agree|agree and close|agree and continue|i accept|ok|okay|ok got it|got it|i understand|understood|consent|continue|yes|yes i agree|alle akzeptieren|akzeptieren|alle zulassen|zustimmen|einverstanden|tout accepter|accepter|j accepte|accepter et fermer|aceptar|aceptar todo|aceptar todas|accetta|accetta tutto|accetto|accepteren|alles accepteren|aceitar|aceitar todos|同意|全部同意|同意并继续|接受|全部接受|接受全部|允许|全部允许|我知道了|知道了|好的|確定|同意する|すべて同意|すべて同意する|全て同意|許可|許可する|すべて許可|すべて許可する|了解|承諾|承諾する|ok です)$/;
  // The layer must ask about cookies or consent; a privacy-policy link alone (a newsletter box has one) is not enough.
  const topic = /cookie|consent|gdpr|ccpa|einwilligung|クッキー|コンセント/i;
  const usable = el => !el.matches(':disabled') && el.getAttribute('aria-disabled') !== 'true';
  const visible = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < vh && r.left < vw && s.visibility !== 'hidden' && Number(s.opacity) > 0.05 && (el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? true); };
  const elsewhere = el => { const a = el.closest('a[href]'); if (!a) return false; const h = a.getAttribute('href'); if (/^(#|javascript:)/i.test(h)) return false; try { const u = new URL(a.href); return u.origin !== location.origin || u.pathname !== location.pathname || u.search !== location.search; } catch { return true; } };
  const roots = [document]; for (let i = 0; i < roots.length && roots.length < 50; i++) for (const el of roots[i].querySelectorAll('*')) if (el.shadowRoot) roots.push(el.shadowRoot);
  const all = sel => roots.flatMap(root => [...root.querySelectorAll(sel)]);
  const words = el => (el.innerText || el.value || el.getAttribute('aria-label') || '').toLowerCase().replace(/&/g, ' and ').replace(/[^\\p{L}\\p{N}\\s]/gu, ' ').replace(/\\s+/g, ' ').trim();
  const parent = el => el.parentElement ?? el.getRootNode()?.host ?? null;
  const press = (el, via) => { const text = (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' '); el.click(); return { text, via }; };
  for (const sel of known) for (const el of all(sel)) if (usable(el) && visible(el) && !elsewhere(el)) return press(el, sel);
  // A layer that holds the button: a dialog, or a fixed or sticky box (a bottom bar, a centred modal), with consent words in it.
  const layer = el => { for (let p = parent(el); p && p !== document.documentElement; p = parent(p)) {
    if (!(p instanceof Element)) continue;
    const s = getComputedStyle(p), dialog = p.matches('dialog, [role=dialog], [role=alertdialog], [aria-modal=true]');
    if ((dialog || ['fixed', 'sticky'].includes(s.position)) && topic.test((p.innerText || '') + ' ' + p.id + ' ' + (p.getAttribute('class') ?? '') + ' ' + (p.getAttribute('aria-label') ?? ''))) return p;
  } return null; };
  for (const el of all('button, [role=button], input[type=button], input[type=submit], a')) {
    const text = words(el);
    if (!text || text.length > 40 || !accept.test(text) || !usable(el) || !visible(el) || elsewhere(el) || !layer(el)) continue;
    return press(el, 'text');
  }
  return null;
})()`;
// Other layers that cover the page: a promo, newsletter or season pop-up (Sullivan Street Bakery's "It's Panettone Season!" under a
// near-opaque white backdrop) or a sound choice (Dā Art Lab's "Enter with sound / Just look"); both sites were vetoed as broken for
// them (#514). `overlay` finds the layer over the middle of the window (a dialog, or a window-sized fixed layer that has a
// see-through backdrop or is named as a pop-up, so a page built inside a fixed wrapper is not one) and the control that closes it:
// the silent choice first, then a close word or ×, then a control named close without any text. Never chosen: anything that offers
// sound, a link to another page or window, a submit button. Returns { text, x, y } to click, { escape: true } for a layer with no such
// control, or null when nothing covers the page. Each control and each layer's Escape is offered once per opening, so a stubborn layer ends the loop.
// `entered`: the control was the silent side of a sound choice, so the site has been entered and needs no entry gate.
const overlay = `(() => {
  const vw = innerWidth, vh = innerHeight, tried = Symbol.for('site-capture-tried');
  const parent = el => el.parentElement ?? el.getRootNode()?.host ?? null;
  const inside = (el, box) => { for (let p = el; p; p = parent(p)) if (p === box) return true; return false; };
  const top = (x, y) => { let el = document.elementFromPoint(x, y); while (el?.shadowRoot) { const deeper = el.shadowRoot.elementFromPoint(x, y); if (!deeper || deeper === el) break; el = deeper; } return el; };
  const alpha = c => { const m = /rgba?\\(([^)]+)\\)/.exec(c); if (!m) return 1; const a = m[1].split(/[ ,/]+/).filter(Boolean)[3]; return a == null ? 1 : Number(a); };
  const covers = el => { const r = el.getBoundingClientRect(); return r.width >= vw * 0.9 && r.height >= vh * 0.9 && r.top <= vh * 0.05 && r.left <= vw * 0.05; };
  const veil = el => { if (!covers(el)) return false; const s = getComputedStyle(el), a = alpha(s.backgroundColor); return (a > 0.05 && a < 1) || (a === 1 && Number(s.opacity) > 0.05 && Number(s.opacity) < 1) || (s.backdropFilter && s.backdropFilter !== 'none'); };
  const named = /(^|[^a-z])(modal|pop-?up|popup|lightbox|newsletter|promo|interstitial|overlay)([^a-z]|$)/i, nameOf = el => (el.id + ' ' + (el.getAttribute('class') ?? '')).replace(/([a-z])([A-Z])/g, '$1 $2');
  // The nearest layer, not a fixed wrapper the whole page lives in; a dialog card grows to the pop-up layer right around it, whose
  // close button may sit outside the card. The core is the innermost one: once it is gone, the layer was closed.
  let box = null, core = null;
  for (let p = top(vw / 2, vh / 2); p && p !== document.body && p !== document.documentElement; p = parent(p)) {
    const dialog = p.matches('dialog[open], [role=dialog], [role=alertdialog], [aria-modal=true]');
    if (dialog || (getComputedStyle(p).position === 'fixed' && covers(p) && (named.test(nameOf(p)) || veil(p) || [...(box ? p.children : p.querySelectorAll('*'))].slice(0, 500).some(veil)))) { box = p; core ??= p; if (covers(p)) break; }
  }
  if (!box) return null;
  window[Symbol.for('site-capture-layer')] = core;
  const used = (window[tried] ??= new Set());
  const sound = /sound|audio|music|サウンド|音声|音楽|音あり|声音|音乐|音樂/i;
  const silent = /\\b(without|no|mute|muted|silent|silently)\\b.*|\\b(sound|audio|music) off\\b|音なし|無音|サウンドなし|サウンドオフ|静音|无声|無聲/i;
  const quiet = /^(continue |enter |browse |view |explore |proceed )?(the site |site )?(without|with no|no) (the )?(sound|audio|music)$|^(enter |continue |browse )?(muted|silent|silently|in silence)$|^(sound|audio|music) off$|^(mute|without|just look|just looking|just browse|just browsing)$|^(音なし|無音|サウンドなし|サウンドオフ|静音|静音进入|无声)(で(見る|入る|続ける|進む))?$/;
  const shut = /^(close|close (this|the)? ?(dialog|modal|pop ?up|window|overlay|banner|message|newsletter)|dismiss|no thanks|no thank you|no thanks .{0,30}|not now|maybe later|later|remind me later|skip|skip for now|x|閉じる|とじる|スキップ|あとで|後で|今はしない|关闭|關閉|跳过|跳過|不用了|不了 谢谢|稍后|稍后再说|닫기|schließen|nein danke|fermer|non merci|cerrar|no gracias|chiudi|no grazie|sluiten|fechar)$/;
  const loud = /^(yes|ok|okay|play|start|listen|listen .*|play .*|on|turn .*|enable.*|unmute.*|allow.*|はい|再生|开始|播放|是|好)$/;
  const label = el => (el.innerText || el.value || el.getAttribute('aria-label') || el.getAttribute('title') || '').trim().replace(/\\s+/g, ' ');
  const words = raw => (/^[×✕✖✗╳⨯⨉]$/.test(raw) ? 'close' : raw.toLowerCase().replace(/['’]/g, '').replace(/[^\\p{L}\\p{N}\\s]/gu, ' ').replace(/\\s+/g, ' ').trim());
  const elsewhere = el => { const a = el.closest('a[href], area[href]'); if (!a) return false; if (a.target && a.target !== '_self') return true; const h = a.getAttribute('href'); if (/^(#|javascript:)/i.test(h)) return false; try { const u = new URL(a.href); return u.origin !== location.origin || u.pathname !== location.pathname || u.search !== location.search; } catch { return true; } };
  const submits = el => { const b = el.closest('button, input'); return Boolean(b?.form && b.form.method !== 'dialog' && ['submit', 'image'].includes(b.type)); };
  const native = 'a[href], button, [role=button], [onclick], input[type=button], input[type=submit]';
  // An icon that only inherits the pointer from a labelled button is that button's, so it is not a control of its own.
  const control = el => el.matches(native) || (getComputedStyle(el).cursor === 'pointer' && !(parent(el) && inside(el, box) && el !== box && (parent(el).closest(native) || getComputedStyle(parent(el)).cursor === 'pointer')));
  const roots = [box]; if (box.shadowRoot) roots.push(box.shadowRoot);
  for (let i = 0; i < roots.length && roots.length < 50; i++) for (const el of roots[i].querySelectorAll('*')) if (el.shadowRoot) roots.push(el.shadowRoot);
  const found = [];
  for (const el of roots.flatMap(r => [...r.querySelectorAll('*')]).slice(0, 5000)) {
    if (!control(el) || el.matches(':disabled') || el.getAttribute('aria-disabled') === 'true') continue;
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (!(r.width > 0 && r.height > 0 && x > 0 && y > 0 && x < vw && y < vh) || getComputedStyle(el).visibility === 'hidden') continue;
    const hit = top(x, y); // what a click there would reach
    if (!hit || !inside(hit, el)) continue;
    const raw = label(el), text = words(raw);
    found.push({ el, x: Math.round(x), y: Math.round(y), raw, text, plays: sound.test(raw) && !silent.test(text), off: elsewhere(el) || submits(el) });
  }
  const choice = found.filter(c => c.text && !c.off), offers = found.some(c => c.plays);
  let best = null;
  for (const c of found) {
    if (c.off || c.plays || used.has(c.el)) continue;
    const icon = !c.text && /(^|[^a-z])(close|dismiss)([^a-z]|$)/i.test([c.el, ...c.el.children].map(e => nameOf(e) + ' ' + (e.getAttribute('data-testid') ?? '') + ' ' + (e.getAttribute('data-icon') ?? '')).join(' '));
    // In a choice of two where one offers sound, the other is the silent one, whatever it is called, unless its words could play.
    const other = offers && choice.length === 2 && c.text && c.text.length <= 40 && !loud.test(c.text);
    const score = quiet.test(c.text) ? 4 : shut.test(c.text) ? 3 : icon ? 2 : other ? 1 : 0;
    if (score && (!best || score > best.score)) best = { ...c, score };
  }
  if (best) { used.add(best.el); return { text: best.raw || 'close icon', x: best.x, y: best.y, entered: offers || best.score === 4 }; }
  if (used.has(box)) return null;
  used.add(box);
  return { escape: true };
})()`;
// Whether the layer `overlay` last returned a control for no longer covers the middle of the window. If so, what was tried on it is
// forgotten: the same layer, only hidden, can open again on scroll.
const overlayGone = `(() => {
  const gone = () => { window[Symbol.for('site-capture-tried')]?.clear(); return true; };
  const box = window[Symbol.for('site-capture-layer')];
  if (!box?.isConnected) return gone();
  let el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
  while (el?.shadowRoot) { const deeper = el.shadowRoot.elementFromPoint(innerWidth / 2, innerHeight / 2); if (!deeper || deeper === el) break; el = deeper; }
  for (let p = el; p; p = p.parentElement ?? p.getRootNode()?.host ?? null) if (p === box) return false;
  return gone();
})()`;
// Consent layers often lock the page's scrolling (overflow: hidden on html or body, or a body fixed at -scrollY) and some do
// not let go once accepted. After a consent click, `unlock` lifts a lock that is still there, unless the page scrolls its own
// way (fullPage.js and its kin lock the window on purpose), has no more than a screen to scroll, or still shows another open layer
// (a dialog, a menu by role or opened through aria-controls, any fixed layer over half the window): that lock is the layer's, not the consent's. Returns true if it unlocked.
const unlock = `(() => {
  const html = document.documentElement, body = document.body, vh = innerHeight;
  if (!body || html.classList.contains('fp-enabled') || document.querySelector('#fullpage, .fp-section, .fp-wrapper, [data-fullpage]')) return false;
  const locked = el => ['hidden', 'clip'].includes(getComputedStyle(el).overflowY);
  const pinned = getComputedStyle(body).position === 'fixed';
  if (!locked(html) && !locked(body) && !pinned) return false;
  // Layers inside open shadow roots count too (a web-component menu or dialog).
  const roots = [document]; for (let i = 0; i < roots.length && roots.length < 50; i++) for (const el of roots[i].querySelectorAll('*')) if (el.shadowRoot) roots.push(el.shadowRoot);
  // A menu toggled open by a button names itself through aria-controls on that button, resolved in the button's own root (document or shadow root); an in-flow disclosure (an FAQ answer) is no layer.
  const expanded = new Set(roots.flatMap(root => [...root.querySelectorAll('[aria-expanded=true][aria-controls]')].flatMap(b => b.getAttribute('aria-controls').split(/[\\t\\n\\f\\r ]+/).filter(Boolean).map(id => root.getElementById(id)).filter(Boolean))));
  const open = roots.flatMap(root => [...root.querySelectorAll(root === document ? 'body *' : '*')]).slice(0, 5000).some(el => { const s = getComputedStyle(el); if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) < 0.05 || el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) === false) return false;
    const r = el.getBoundingClientRect(), area = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
    return area > 0 && (el.matches('dialog[open], [role=dialog], [role=alertdialog], [role=menu], [aria-modal=true]') || (expanded.has(el) && s.position !== 'static' && s.position !== 'relative') || (s.position === 'fixed' && area >= innerWidth * vh * 0.5)); });
  if (open) return false;
  const height = Math.max(html.scrollHeight, body.scrollHeight);
  if (height <= vh * 1.2) return false;
  const lockClass = /(^|[-_ ])(no-?scroll|noscroll|scroll-?lock|lock-?scroll|overflow-?hidden|modal-?open|is-?locked|locked|cookie|consent|cmp|didomi|onetrust|cky|cmplz|usercentrics|qc-cmp|truste|osano|klaro|iubenda|termly|cc)([-_ ]|$)/i;
  const top = pinned ? -parseInt(body.style.top || getComputedStyle(body).top || '0', 10) || 0 : 0;
  for (const el of [html, body]) {
    for (const name of [...el.classList]) if (lockClass.test(name)) el.classList.remove(name);
    if (locked(el)) { el.style.setProperty('overflow', 'visible', 'important'); el.style.setProperty('overflow-y', 'visible', 'important'); }
    if (el === body && pinned) { for (const p of ['position', 'top', 'left', 'right', 'width']) body.style.removeProperty(p); if (getComputedStyle(body).position === 'fixed') body.style.setProperty('position', 'static', 'important'); }
  }
  if (top) window.scrollTo(0, top);
  return true;
})()`;

// Returns the stacked image's path and, per screen, the scroll offset it was taken at and whether the page moved to reach it
// (`moved[0]` is null, and so is any screen whose position could not be measured). A page that does not move after a second wheel pass and the Page Down key genuinely does not scroll
// (a fixed hero, a drag-to-explore scene); its screens repeat, and the screening prompt says so.
// `timeout` is the page's budget: a slow page spends it loading, the remaining waits shrink to fit, and the screens show what
// loaded by then (`late: true`). Only a browser that stops answering fails a try: a command without an answer for `limit` ms, a
// crashed page, or the whole try running `hang` ms past the budget. The browser is then killed and the site tried once more in a
// fresh one (`tries` is how many it took). A site that fails both is an error, and the caller goes on to the next site.
// `startup`: how long Chrome may take to open its DevTools port, per attempt (see launch).
// `consent`: the texts of the cookie-consent buttons clicked before the first screen (empty when there was none); `unlocked`:
// whether a scroll lock was lifted after that click. `closed`: what closed the other layers that covered the page (see
// `overlay`), before the first screen or between screens: a button's text, 'close icon' or 'Escape'. `gate`: the text of the entry-gate button clicked once before the first screen, or null. `canvas`: for a page whose first
// screen is mostly a canvas, whether it had drawn when shot ('drawn', or 'blank' when `paint` ms ran out), else null.
// `loader`: null when the first screen showed the site; when it showed only a loader, an intro or nothing (`loaderOnly`), the
// capture waits for the network to go idle (up to `idle` ms), moves the mouse and waits `linger` ms more, once, on top of the
// budget (`retry` ms at most), then looks again: 'cleared' if the site came through, 'stuck' if not. A stuck capture is not
// scored (threads-publish.mjs keeps the row pending with `needsCapture`).
// `blank`: the screens below the first (numbered from 1) that still showed only the page's background after their one retry
// (see blankScreen and the loop below); a screen the retry scrolled on to find keeps its later offset in `offsets`. A capture
// with any blank screen is not scored either. `further`: the screens that retry scrolled on to reach (more than one screen
// height below the one above), so the screening prompt can say why.
export async function captureScreens(url, file, { attempts = 2, ...options } = {}) {
  for (let tries = 1; ; tries++) {
    try {
      // Only the try that succeeded writes the file, so an abandoned one can never overwrite it.
      const { image, ...shot } = await captureOnce(url, options);
      await fs.writeFile(file, image);
      return { file, ...shot, tries };
    } catch (error) {
      if (!error.stalled) throw error;
      if (tries >= attempts) throw new Error(tries > 1 ? `${error.message}; tried ${tries} times` : error.message);
      console.error(`Capture of ${url}: ${error.message}; trying again in a fresh browser`);
    }
  }
}

async function captureOnce(url, { screens = 3, viewport = VIEWPORT, chrome = defaultChrome, settle = 1200, intro = 2500, paint = 12000, timeout = 75000, hang = 30000, args = [], startup = 45000, idle = 15000, linger = 8000, retry = 30000, onward = 4, probe = 5000, limit = 30000, still = 8000 } = {}) {
  await sweep();
  const browser = await launch({ chrome, viewport, args, startup });
  let client;
  try { client = connect(browser.endpoint, limit); } catch (error) { await browser.close(); throw error; }
  let timer, late = false;
  let deadline = Date.now() + timeout; const left = () => deadline - Date.now();
  const budget = ms => { const rest = Math.max(0, Math.min(ms, left())); if (rest < ms) late = true; return rest; };
  const wait = ms => sleep(budget(ms));
  const work = (async () => {
    await client.opened;
    const page = await openPage(client, viewport);
    const load = page.loaded();
    const { errorText } = await page.send('Page.navigate', { url });
    if (errorText) throw new Error(`Chrome could not open the page: ${errorText}`);
    await within(load, budget(25000));
    await page.quiet(500, budget(6000));
    await within(page.evaluate(settled), budget(4000));
    await wait(intro); // entrance animations on the first screen (fade or blur-in) usually run 1–2s
    const measure = expression => within(page.evaluate(expression).catch(() => undefined), 3000);
    const where = async () => { const offset = await measure(scrolled), tops = await measure(layout); return typeof offset === 'number' && Array.isArray(tops) ? { offset, tops } : null; };
    const center = { x: viewport.width / 2, y: viewport.height / 2 };
    // Wheel input in small steps, as a trackpad would send it; scroll-jacking sites ignore window.scrollTo.
    // Chrome acknowledges input once the page has handled it; a busy page can hold that for seconds, so input does not wait long.
    const input = (method, params) => within(page.send(method, params).catch(() => {}), 2000);
    const wheel = async () => {
      await input('Input.dispatchMouseEvent', { type: 'mouseMoved', ...center });
      for (let step = 0; step < 4; step++) {
        await input('Input.dispatchMouseEvent', { type: 'mouseWheel', ...center, deltaX: 0, deltaY: viewport.height / 4 });
        await sleep(120);
      }
    };
    const pageDown = async () => {
      for (const type of ['keyDown', 'keyUp']) await input('Input.dispatchKeyEvent', { type, key: 'PageDown', code: 'PageDown', windowsVirtualKeyCode: 34 });
    };
    // The window as it is now, as a quarter-size picture; null when it could not be read.
    const look = async (ms = probe) => { const shot = await page.probe({ x: 0, y: 0, ...viewport, scale: 0.25 }, ms); try { return shot?.data ? decodePng(Buffer.from(shot.data, 'base64')) : null; } catch { return null; } };
    const looksLoading = async () => {
      const dom = await measure(veil);
      const now = await look();
      return dom && now ? loaderOnly(dom, ink(now)) : null; // null: the page did not answer, so unknown
    };
    let loader = null;
    if (await looksLoading()) {
      deadline = Math.max(deadline, Date.now()) + retry;
      await input('Input.dispatchMouseEvent', { type: 'mouseMoved', x: center.x, y: center.y + 40 });
      await page.quiet(1500, budget(idle)); await within(page.evaluate(settled), budget(4000)); await wait(linger);
      loader = (await looksLoading()) === false ? 'cleared' : 'stuck';
    }
    // A cookie-consent layer is accepted (up to three layers: a banner can open a second step), then a scroll lock it left is lifted.
    const accepted = [];
    let unlocked = false;
    const dismiss = async () => {
      let clicked = 0;
      for (; clicked < 3; clicked++) {
        const hit = await measure(consent);
        if (!hit) break;
        accepted.push(hit.text || hit.via);
        await page.quiet(400, budget(3000)); await wait(800);
      }
      if (clicked && await measure(unlock)) unlocked = true; // only after a click in this pass
    };
    await dismiss();
    // Real mouse input at a point, once no screenshot holds the page at another scale.
    const press = async ({ x, y }) => {
      await within(page.idle(), 5000);
      await input('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
      for (const type of ['mousePressed', 'mouseReleased']) await input('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
    };
    const closed = [];
    let entered = false;
    const clear = async () => {
      let worked = 0;
      for (let n = 0; n < 4; n++) {
        const hit = await measure(overlay);
        if (!hit) break;
        if (hit.escape) for (const type of ['keyDown', 'keyUp']) await input('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
        else await press(hit);
        await page.quiet(400, budget(3000)); await wait(800);
        // Recorded only when the layer it was aimed at is gone from the middle of the window.
        if (await measure(overlayGone)) { closed.push(hit.escape ? 'Escape' : hit.text); worked++; entered ||= Boolean(hit.entered); }
      }
      if (worked && await measure(unlock)) unlocked = true;
      return worked > 0;
    };
    await clear();
    // An entry gate is clicked once, at its centre with real mouse input, and the page gets the intro time again.
    const door = entered ? null : await measure(gate); // a sound choice was the gate; a second click would leave the first screen
    if (door) {
      await press(door);
      await page.quiet(500, budget(4000)); await within(page.evaluate(settled), budget(3000)); await wait(intro);
      await dismiss(); await clear(); // a consent layer or a pop-up can open behind the gate
    }
    // A canvas scene (WebGL on SwiftShader is slow) is shot once it shows more than one flat colour, within `paint` ms.
    const area = await measure(bigCanvas);
    let canvas = null;
    if (area) {
      const scale = Math.min(1, 96 / area.width), end = Date.now() + budget(paint);
      for (;;) {
        const shot = await page.probe({ ...area, scale }, probe);
        canvas = shot?.data && drawn(decodePng(Buffer.from(shot.data, 'base64'))) ? 'drawn' : 'blank';
        if (canvas === 'drawn' || Date.now() + 500 >= end) break;
        await sleep(500);
      }
      if (canvas === 'drawn') await wait(Math.min(intro, 1500)); // let the first frames fade in
    }
    // An intro still running makes a first screen that says nothing about the site (SHIKI, #516: plain white, then a white bar across
    // its loader). The first screen is shot once two looks in a row show nearly the same picture and more than one flat colour,
    // or after `still` ms: a video hero never holds still, and a flat screen that stays flat is the design.
    let before = null;
    for (const end = Date.now() + budget(still); Date.now() < end; await sleep(Math.max(0, Math.min(700, end - Date.now())))) {
      const now = await look(Math.min(probe, end - Date.now()));
      if (!now) break;
      if (before && ink(now) >= SPARSE && changed(before, now) < 0.03) break;
      before = now;
    }
    // A loader can end on an entry gate (Unhued's quality chooser) or during the canvas wait; what the first screen shows decides.
    // An inconclusive look (null) keeps what was known.
    if (loader === 'stuck' && (await looksLoading()) === false) loader = 'cleared';
    const rest = async () => { await wait(settle); await page.quiet(400, budget(3000)); await within(page.evaluate(settled), budget(3500)); };
    // Whether the screen in view shows only the page's background (blankScreen); null when the page did not answer.
    const looksBlank = async () => {
      const dom = await measure(view);
      // A clip is in page coordinates, so it starts where the window has scrolled to.
      const metrics = await within(page.send('Page.getLayoutMetrics').catch(() => null), 3000), at = metrics?.cssVisualViewport;
      const shot = at && await page.probe({ x: at.pageX, y: at.pageY, ...viewport, scale: 0.25 }, probe);
      let screen = null;
      try { if (shot?.data) screen = field(decodePng(Buffer.from(shot.data, 'base64'))); } catch {}
      return dom && screen ? blankScreen(dom, screen) : null;
    };
    const shots = [], offsets = [], went = [], blank = [], further = [];
    let here = await where(), extended = loader !== null;
    for (let i = 0; i < screens; i++) {
      if (i) {
        // A page still busy loading (seen under memory pressure) can drop the first wheel pass, so a screen that did not move
        // gets one more pass and then the keyboard before it is taken as it is.
        // Only a measured standstill earns another try; an unknown result is recorded as unknown, without moving again.
        let now, step;
        for (const move of [wheel, wheel, pageDown]) {
          await clear(); // a pop-up on a timer or on scroll would hold the page and cover the screen
          await move(); await rest();
          now = await where(); step = moved(here, now);
          if (step !== false) break;
        }
        went.push(step); here = now;
        await clear();
        // A blank screen is retried once: the network goes idle and the page gets `linger` ms (lazy content), then, if still
        // blank, the page is scrolled on, up to `onward` screens, for content revealed further down (a scroll-pinned timeline
        // that fades one section out long before the next fades in). A screen still blank is shot as it is and reported.
        if (await looksBlank()) {
          if (!extended) { extended = true; deadline = Math.max(deadline, Date.now()) + retry; }
          await input('Input.dispatchMouseEvent', { type: 'mouseMoved', x: center.x, y: center.y + 40 });
          await page.quiet(1500, budget(idle)); await within(page.evaluate(settled), budget(4000)); await wait(linger);
          let empty = await looksBlank();
          for (let n = 0; empty && n < onward && left() > 0; n++) {
            await wheel(); await rest();
            const next = await where(), step = moved(here, next);
            // A page at its end does not move, but something on it may have faded in during the wait: look again before giving up.
            if (step === false) { empty = await looksBlank(); break; }
            // Only a measured move makes this a screen reached by scrolling on; an unmeasured one leaves its movement unknown.
            if (step) { went[i] = true; if (!further.includes(i + 1)) further.push(i + 1); } else if (went[i] === false) went[i] = null;
            here = next; empty = await looksBlank();
          }
          if (empty !== false) blank.push(i + 1);
        }
      } else went.push(null);
      offsets.push(here?.offset ?? null);
      shots.push((await page.shot()).data);
    }
    // The site is done: a heavy scene left drawing would slow the stacking down, or stall it with all screens already taken (Pierre).
    await within(client.send('Target.closeTarget', { targetId: page.targetId }).catch(() => {}), 3000);
    const sheet = await openPage(client, { width: viewport.width, height: sheetHeight(screens, viewport) });
    const { frameTree } = await sheet.send('Page.getFrameTree');
    await sheet.send('Page.setDocumentContent', { frameId: frameTree.frame.id, html: sheetHtml(shots, viewport) });
    await sheet.evaluate(`Promise.all([...document.images].map(i => i.decode()))`);
    const { data } = await sheet.shot({ captureBeyondViewport: false });
    return { image: Buffer.from(data, 'base64'), offsets, moved: went, late, gate: door?.text ?? null, consent: accepted, unlocked, closed, canvas, loader, blank, further };
  })();
  try {
    return await Promise.race([work, client.stalled, new Promise((_, reject) => { timer = setTimeout(() => reject(stall(`Chrome stopped answering (capture ran past ${(timeout + retry + hang) / 1000}s)`)), timeout + retry + hang); })]);
  } finally {
    clearTimeout(timer); work.catch(() => {}); client.close();
    await browser.close();
  }
}
