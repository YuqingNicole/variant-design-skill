// What a reader on a slow phone gets: LCP, when the page answers a tap (the first render's tab bar is there), CLS and the bytes a page transfers, in Chrome with a phone viewport, slow 4G and a CPU
// slowed four times. The network figures are Lighthouse's for applied throttling ("slow 4G": 150 ms round trip, 1.6 Mbps).
// Lab data on one machine, not what readers experience; the site is served locally, compressed as in production.
// `node slow-phone.mjs [--runs 3] [--out file.json] [--strict]`, after `npm run build --prefix website`. It only reports: a figure
// over its line is marked in the table and as a CI warning, and the exit status stays 0 unless --strict is given.
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { appendFileSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import zlib from 'node:zlib';
import { median } from './perf-lab.mjs';

const network = { offline: false, latency: 562.5, downloadThroughput: 1474.56 * 1024 / 8, uploadThroughput: 675 * 1024 / 8 };
// Generous on purpose: they catch a page that got much worse, not one slow run. Script bytes have their own exact lines in
// landing.spec.mjs ("script budget"); here they are only recorded.
const limits = { lcp: 8000, cls: 0.1 };
const pages = ['/', '/browse/web', '/browse/design-motion', '/inspiration/linear', '/collections', '/docs'];

// website/server.mjs sends files as they are; Vercel compresses text. Without this the scripts would take about four times as long.
function compressing(port) {
  const cache = new Map(), text = /^(text\/|application\/(json|xml)|image\/svg)/;
  return http.createServer((req, res) => {
    http.get({ host: '127.0.0.1', port, path: req.url }, from => {
      const type = from.headers['content-type'] ?? '';
      if (!text.test(type)) { res.writeHead(from.statusCode, from.headers); return from.pipe(res); }
      const parts = [];
      from.on('data', part => parts.push(part)).on('end', () => {
        if (!cache.has(req.url)) cache.set(req.url, zlib.brotliCompressSync(Buffer.concat(parts), { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }));
        res.writeHead(from.statusCode, { ...from.headers, 'content-encoding': 'br' }); res.end(cache.get(req.url));
      });
    }).on('error', () => { res.writeHead(502); res.end(); });
  });
}

async function measure(browser, base, path) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  try {
    const page = await context.newPage(), cdp = await context.newCDPSession(page), kinds = new Map(), bytes = { all: 0, script: 0 };
    // Only our own files: another site's speed on the day would be noise.
    await page.route(url => url.origin !== base, r => r.abort());
    cdp.on('Network.responseReceived', e => kinds.set(e.requestId, e.type));
    cdp.on('Network.loadingFinished', e => { bytes.all += e.encodedDataLength; if (kinds.get(e.requestId) === 'Script') bytes.script += e.encodedDataLength; });
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', network);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.addInitScript(() => {
      const m = window.__slow = { lcp: 0, element: '', cls: 0, ready: 0 };
      new MutationObserver((_, seen) => { if (document.querySelector('nav.site-tabbar')) { m.ready = performance.now(); seen.disconnect(); } }).observe(document, { childList: true, subtree: true });
      new PerformanceObserver(list => list.getEntries().forEach(e => { m.lcp = e.startTime; m.element = `${e.element?.tagName.toLowerCase() ?? '(gone)'} ${e.url ? new URL(e.url).pathname.split('/').pop() : (e.element?.textContent ?? '').trim().slice(0, 40)}`; })).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver(list => list.getEntries().forEach(e => { if (!e.hadRecentInput) m.cls += e.value; })).observe({ type: 'layout-shift', buffered: true });
    });
    const response = await page.goto(base + path, { waitUntil: 'load', timeout: 60000 });
    if (response.status() !== 200) throw new Error(`${path} answered ${response.status()}`);
    await page.waitForFunction(() => Object.keys(document.getElementById('root')).some(k => k.startsWith('__reactContainer')), null, { timeout: 30000 });
    // A looping video can keep the network busy: the reading stands, but its byte totals are marked as incomplete.
    const settled = await page.waitForLoadState('networkidle', { timeout: 30000 }).then(() => true, () => false);
    const { lcp, element, cls, ready } = await page.evaluate(() => window.__slow);
    return { lcp: Math.round(lcp), ready: Math.round(ready), element, cls: +cls.toFixed(4), scriptKB: Math.round(bytes.script / 1024), allKB: Math.round(bytes.all / 1024), settled };
  } finally { await context.close(); }
}

const arg = name => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? '' : process.argv[i + 1]; };
const runs = Number(arg('runs') || 3), site = spawn('node', ['../website/server.mjs'], { cwd: import.meta.dirname, env: { ...process.env, PORT: '4231' }, stdio: 'ignore' }), front = compressing(4231);
let browser;
try {
  await new Promise((ok, fail) => front.on('error', fail).listen(0, '127.0.0.1', ok));
  const base = `http://127.0.0.1:${front.address().port}`;
  for (let tries = 0; !(await fetch(base).catch(() => null))?.ok;) { if (++tries > 40) throw new Error('website/server.mjs did not serve the built site; run its build first'); await new Promise(r => setTimeout(r, 250)); }
  browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || undefined });
  const rows = [];
  for (const path of pages) {
    const samples = [];
    for (let i = 0; i < runs; i++) samples.push(await measure(browser, base, path));
    const mid = [...samples].sort((a, b) => a.lcp - b.lcp)[Math.floor(runs / 2)], cls = median(samples.map(s => s.cls));
    rows.push({ path, lcp: mid.lcp, lcpRuns: samples.map(s => s.lcp), element: mid.element, ready: median(samples.map(s => s.ready)), cls, scriptKB: mid.scriptKB, allKB: mid.allKB, settled: samples.every(s => s.settled), over: [mid.lcp > limits.lcp && 'LCP', cls > limits.cls && 'CLS'].filter(Boolean) });
  }
  const table = [`### Slow phone (slow 4G, 4x CPU slowdown; median of ${runs})`, '', '| Page | LCP | LCP runs | LCP element | Ready | CLS | Scripts | All transferred | |', '|---|---|---|---|---|---|---|---|---|',
    ...rows.map(r => `| ${r.path} | ${(r.lcp / 1000).toFixed(2)} s | ${r.lcpRuns.map(ms => (ms / 1000).toFixed(2)).join(', ')} | ${r.element.replaceAll('|', '\\|')} | ${(r.ready / 1000).toFixed(2)} s | ${r.cls} | ${r.scriptKB} KB | ${r.allKB} KB | ${r.over.length ? `over: ${r.over.join(', ')}` : 'ok'}${r.settled ? '' : '; bytes incomplete (network still busy after 30 s)'} |`),
    '', `Report only. Lines: LCP ${limits.lcp / 1000} s, CLS ${limits.cls}. Transferred bytes are brotli-compressed, our own files only.`].join('\n');
  console.log(table);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, table + '\n');
  if (process.env.GITHUB_ACTIONS) for (const r of rows.filter(r => r.over.length)) console.log(`::warning title=Slow phone::${r.path} is over its ${r.over.join(' and ')} line (LCP ${r.lcp} ms, CLS ${r.cls})`);
  if (arg('out')) writeFileSync(arg('out'), JSON.stringify({ date: new Date().toISOString(), runs, limits, rows }, null, 2) + '\n');
  if (process.argv.includes('--strict') && rows.some(r => r.over.length)) process.exitCode = 1;
} finally { await browser?.close(); front.closeAllConnections(); front.close(); site.kill(); }
