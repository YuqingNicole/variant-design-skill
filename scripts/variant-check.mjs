#!/usr/bin/env node
// Checks for A/B/C in two depths, recorded per direction so the comparison page can say what has not run.
//   light  <output> [A|B|C] [project-root]  after generating or editing: the record is valid, each page opens, the brand is kept, nothing overflows at phone width
//   full   <output> A|B|C [project-root]    once a direction is picked or about to be integrated: the light checks plus the strict quality gate
//   record <output> A|B|C interactions|keyboard|reduced-motion passed|failed "<what was observed>" [project-root]
// The browser is an installed Chrome, Chromium or Edge driven over a pipe: no port, no dependency. Without one, rendered checks are "not-run", never passed.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { localFile, readContext } from './variant-history.mjs';
import { checkDelivery } from './delivery-check.mjs';
import { buildPreview } from './build-preview.mjs';
import { citations } from './reference-library.mjs';
import { publishPreview } from './preview-files.mjs';
import { taskChecks, readChecks, writeChecks } from './check-record.mjs';
import { command } from './next-step.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), ids = ['A', 'B', 'C'];

export function findBrowser() {
  if (process.env.VARIANT_BROWSER) return process.env.VARIANT_BROWSER === 'none' ? null : process.env.VARIANT_BROWSER;
  const mac = ['Google Chrome', 'Chromium', 'Microsoft Edge', 'Google Chrome for Testing'].flatMap(n => ['/Applications', path.join(os.homedir(), 'Applications')].map(d => `${d}/${n}.app/Contents/MacOS/${n}`));
  const win = [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean).flatMap(d => ['Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe'].map(f => path.join(d, f)));
  const linux = (process.env.PATH ?? '').split(path.delimiter).flatMap(d => ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge'].map(f => path.join(d, f)));
  return (process.platform === 'darwin' ? mac : process.platform === 'win32' ? win : linux).find(f => fs.existsSync(f)) ?? null;
}

// Chrome DevTools Protocol over file descriptors 3 and 4, messages separated by NUL.
async function withBrowser(bin, run) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'variant-check-'));
  const child = spawn(bin, ['--headless=new', '--remote-debugging-pipe', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars', '--window-size=1600,1100', '--allow-file-access-from-files', ...(process.env.CI ? ['--no-sandbox'] : []), 'about:blank'], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
  const waiting = new Map(), listeners = new Set(); let next = 1, buffer = Buffer.alloc(0), dead = null;
  const fail = error => { dead ??= error; for (const w of waiting.values()) w.reject(dead); waiting.clear(); };
  child.on('error', fail); child.on('exit', code => fail(new Error(`browser exited (${code})`)));
  // A dying browser breaks either pipe before or after it exits, with a system error that means nothing to the reader.
  for (const pipe of [child.stdio[3], child.stdio[4]]) pipe.on('error', () => fail(new Error('browser closed the connection')));
  child.stdio[4].on('data', data => {
    buffer = Buffer.concat([buffer, data]);
    for (let end; (end = buffer.indexOf(0)) >= 0; buffer = buffer.subarray(end + 1)) {
      const message = JSON.parse(buffer.subarray(0, end).toString());
      if (message.id) { const w = waiting.get(message.id); waiting.delete(message.id); message.error ? w?.reject(new Error(message.error.message)) : w?.resolve(message.result); }
      else for (const listen of listeners) listen(message);
    }
  });
  const send = (method, params = {}, sessionId) => dead ? Promise.reject(dead) : new Promise((resolve, reject) => { const id = next++; waiting.set(id, { resolve, reject }); child.stdio[3].write(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }) + '\0'); });
  const timer = setTimeout(() => { fail(new Error('browser did not answer within 45s')); child.kill('SIGKILL'); }, 45_000);
  try { return await run(send, listeners); }
  finally {
    clearTimeout(timer);
    const gone = child.exitCode != null || child.signalCode != null || child.pid == null ? null : new Promise(r => child.once('exit', r));
    // Asked to close, the browser ends its helper processes too; killed, they can go on writing to the profile.
    if (gone) { send('Browser.close').catch(() => {}); await within(gone, 2000); child.kill('SIGKILL'); await gone; }
    // A profile that cannot be removed yet stays in the system's temporary folder: cleaning up must not cost a finished result.
    for (let tries = 5; tries; tries--) try { fs.rmSync(profile, { recursive: true, force: true }); break; } catch { await sleep(100); }
  }
}

const sleep = ms => new Promise(r => setTimeout(r, ms));
// A cleared timer, so a finished check does not keep the process alive.
const within = (promise, ms) => { let timer; return Promise.race([promise, new Promise(r => { timer = setTimeout(r, ms); })]).finally(() => clearTimeout(timer)); };
// Runs in the page. Elements past the right edge count only when the page itself scrolls sideways.
// The width is the one asked for: a phone zooms out to fit wide content, so innerWidth would hide the overflow.
const measure = width => `(() => { const width = ${width}, root = document.documentElement, over = Math.max(root.scrollWidth, document.body?.scrollWidth ?? 0) - width;
  const name = el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\\s+/)[0] : '');
  const wide = over > 1 ? [...document.querySelectorAll('body *')].filter(el => { const r = el.getBoundingClientRect(); return r.width && r.right > width + 1; }).slice(0, 4).map(el => name(el) + ' ends at ' + Math.round(el.getBoundingClientRect().right) + 'px') : [];
  if (root.clientWidth > width) wide.unshift('laid out ' + root.clientWidth + 'px wide: no viewport meta tag');
  return { over, wide, text: (document.body?.innerText ?? '').trim().length, media: document.querySelectorAll('img,svg,canvas,video').length }; })()`;

async function render(bin, pages, shots) {
  fs.mkdirSync(shots, { recursive: true });
  // Pages load side by side but are pictured one at a time: captures that overlap repeated parts of another frame.
  let queue = Promise.resolve();
  const turn = run => { const mine = queue.then(run); queue = mine.catch(() => {}); return mine; };
  return withBrowser(bin, async (send, listeners) => {
    const open = async (url, width, height, mobile) => {
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      const problems = []; let loaded; const load = new Promise(r => { loaded = r; }), requests = new Map();
      const listen = m => {
        if (m.sessionId !== sessionId) return;
        if (m.method === 'Page.loadEventFired') loaded();
        if (m.method === 'Runtime.exceptionThrown') { const d = m.params.exceptionDetails; problems.push(`script error: ${(d.exception?.description ?? d.text).split('\n')[0]}`); }
        if (m.method === 'Network.requestWillBeSent') requests.set(m.params.requestId, m.params.request.url);
        // A remote font or image can fail offline; a missing local file is a broken page.
        if (m.method === 'Network.loadingFailed' && !m.params.canceled && /^file:/.test(requests.get(m.params.requestId) ?? '')) problems.push(`missing file: ${decodeURIComponent(requests.get(m.params.requestId)).split('/').slice(-2).join('/')}`);
      };
      listeners.add(listen);
      const on = (method, params) => send(method, params, sessionId);
      await Promise.all([on('Page.enable'), on('Runtime.enable'), on('Network.enable'), on('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile })]);
      const { errorText } = await on('Page.navigate', { url });
      if (errorText) problems.push(`did not open: ${errorText}`);
      await within(load, 8000); await sleep(400);
      const { result } = await on('Runtime.evaluate', { expression: measure(width), returnByValue: true });
      const shoot = file => turn(async () => {
        await send('Target.activateTarget', { targetId });
        // A background tab may get no animation frames, so this wait is bounded.
        await within(on('Runtime.evaluate', { expression: 'new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))', awaitPromise: true }).catch(() => {}), 1000);
        const { data } = await on('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(file, Buffer.from(data, 'base64'));
      });
      return { ...(result.value ?? { over: 0, wide: [], text: 0, media: 0 }), problems, shoot, close: async () => { listeners.delete(listen); await send('Target.closeTarget', { targetId }); } };
    };
    // All pages load side by side; each has its own target, viewport and listeners.
    const seen = Object.fromEntries(await Promise.all(Object.entries(pages).map(async ([id, file]) => {
      const view = async (width, height, mobile) => { const page = await open(pathToFileURL(file).href, width, height, mobile); await page.shoot(path.join(shots, `${id}-${width}.png`)); await page.close(); return page; };
      const [desktop, phone] = await Promise.all([view(1200, 900, false), view(390, 844, true)]);
      return [id, { desktop, phone }];
    })));
    // One picture of every direction, desktop above phone: a single look instead of one per screenshot.
    const columns = Object.keys(pages).map(id => `<figure><figcaption>${id}</figcaption><img src="${id}-1200.png" width="520"><div><img src="${id}-390.png" width="260"><span><img src="${id}-1200.png" width="236"></span></div></figure>`).join('');
    fs.writeFileSync(path.join(shots, 'sheet.html'), `<!doctype html><meta charset="utf-8"><style>body{margin:0;display:flex;gap:16px;background:#888;font:600 20px sans-serif}figure{margin:0;width:520px}img{display:block;margin-top:8px}figure div{display:flex;gap:16px}span{overflow:hidden;height:185px}span img{filter:grayscale(1) blur(4px)}</style>${columns}`);
    const sheet = await open(pathToFileURL(path.join(shots, 'sheet.html')).href, 536 * Object.keys(pages).length - 16, 1010, false);
    await sheet.shoot(path.join(shots, 'sheet.png')); await sheet.close();
    return seen;
  });
}

const pageOf = (root, state, id) => {
  const entry = state.variants[id].entry;
  if (/\.html$/.test(entry)) return localFile(root, entry);
  const built = path.join(root, '_static/_preview', `${id}.html`);
  // A static page older than its sources shows an earlier revision; do not check that one.
  return fs.existsSync(built) && state.variants[id].files.every(f => fs.statSync(localFile(root, f)).mtimeMs <= fs.statSync(built).mtimeMs) ? built : null;
};

// Rewrites the comparison, and its copy in a React static snapshot, so both show the recorded checks.
function refresh(root, project) {
  const built = buildPreview(root, project), copy = path.join(root, '_static/_compare.html');
  if (!built.react || !fs.existsSync(copy)) return path.join(root, built.comparison);
  const prefix = path.relative(fs.realpathSync(project), path.join(root, '_static')).split(path.sep).join('/');
  const files = Object.fromEntries(ids.map(id => [`${prefix}/_preview/${id}.html`, fs.readFileSync(path.join(root, `_static/_preview/${id}.html`))]));
  files[`${prefix}/_compare.html`] = fs.readFileSync(path.join(root, '_compare.html'));
  publishPreview(project, 'static-' + createHash('sha256').update(root).digest('hex').slice(0, 24), files);
  return copy;
}

const brief = checks => Object.fromEntries(Object.entries(checks).map(([id, c]) => [id, Object.fromEntries(Object.entries(c).map(([check, r]) => [check, r.status]))]));

export async function checkVariants(output, depth, only = null, project = path.dirname(path.resolve(output))) {
  const root = fs.realpathSync(output), state = readContext(root), base = fs.realpathSync(project);
  if (depth === 'full' && !state.variants?.[only]) throw new Error('Name the picked direction: full <output> A|B|C.');
  const delivery = checkDelivery(root, { project: base }), results = {}, present = (only ? [only] : ids).filter(id => state.variants?.[id]);
  const set = (id, check, status, details = []) => { (results[id] ??= {})[check] = { status, details }; };
  const errors = only ? delivery.errors.filter(e => !/^Variant [ABC] /.test(e) || e.startsWith(`Variant ${only} `)) : delivery.errors;
  for (const id of present) {
    const broken = errors.filter(e => e.startsWith(`Variant ${id} `) && /font|color|system/i.test(e));
    set(id, 'brand-kept', broken.length ? 'failed' : state.designSystem?.confirmed ? 'passed' : 'not-applicable', broken);
  }
  const shots = path.join(base, '.variant-work/checks'), pages = {};
  for (const id of present) {
    let page = null; try { page = pageOf(root, state, id); } catch {}
    if (page) pages[id] = page; else for (const c of ['opens', 'phone-width']) set(id, c, 'not-run', ['no current page that opens from a file']);
  }
  const bin = findBrowser(); let seen = null, reason = 'no installed Chrome, Chromium or Edge was found';
  // A browser that crashes or refuses one picture gets one fresh start; one that did not answer in time does not.
  if (bin && Object.keys(pages).length) for (let tries = 2; tries && !seen; tries--) try { seen = await render(bin, pages, shots); } catch (error) { reason = error.message; if (/did not answer/.test(reason)) break; }
  for (const id of Object.keys(pages)) {
    if (!seen) { for (const c of ['opens', 'phone-width']) set(id, c, 'not-run', [reason]); continue; }
    const { desktop, phone } = seen[id], problems = [...new Set([...desktop.problems, ...phone.problems])];
    if (!desktop.text && !desktop.media) problems.push('the page is empty');
    set(id, 'opens', problems.length ? 'failed' : 'passed', problems);
    set(id, 'phone-width', phone.over > 1 ? 'failed' : 'passed', phone.over > 1 ? [`scrolls ${phone.over}px sideways at 390px`, ...phone.wide] : []);
  }
  if (depth === 'full') {
    let report;
    const files = state.variants[only].files.map(f => localFile(root, f));
    try { report = JSON.parse(execFileSync(process.execPath, [path.join(here, 'quality-gate.mjs'), ...files, '--strict', '--json'], { encoding: 'utf8' })); } catch (error) { report = JSON.parse(error.stdout); }
    set(only, 'strict-quality-gate', report.passed ? 'passed' : 'failed', report.findings.map(f => `${f.severity} ${f.rule} ${path.basename(f.file)}:${f.line}`));
  }
  const readable = Object.fromEntries(Object.entries(results).filter(([id]) => state.variants[id].files?.every?.(f => { try { return fs.existsSync(localFile(root, f)); } catch { return false; } })));
  writeChecks(root, state, readable);
  let comparison = null;
  try { comparison = refresh(root, base); } catch (error) { errors.push(`Comparison not built: ${error.message}`); }
  const failed = [...new Set([...errors, ...Object.entries(results).flatMap(([id, r]) => Object.entries(r).filter(([check, c]) => c.status === 'failed' && check !== 'brand-kept').flatMap(([check, c]) => c.details.map(d => `${id} ${check}: ${d}`)))])];
  const references = citations(state), cited = Object.keys(references).length > 0;
  const checks = readChecks(root, state), args = [depth, output, ...(only ? [only] : []), ...(path.resolve(project) === path.dirname(path.resolve(output)) ? [] : [project])];
  return { depth, passed: !failed.length, failed, warnings: delivery.warnings, checks: brief(checks), comparison, ...(cited ? { references } : {}), ...(seen ? { sheet: path.join(shots, 'sheet.png'), screenshots: path.join(shots, '<A|B|C>-<1200|390>.png') } : {}),
    next: nextStep({ depth, only, failed, results, checks, comparison, cited, root, base, output, again: command('variant-check.mjs', ...args), project, react: present.some(id => !/\.html$/.test(state.variants[id].entry ?? '')) }) };
}

function nextStep({ depth, only, failed, results, checks, comparison, cited, base, output, again, react, root }) {
  if (failed.length) return { do: 'Fix every line in `failed`, then run the same check again.', run: again };
  const unseen = Object.entries(results).filter(([, r]) => r.opens?.status === 'not-run').map(([id]) => id);
  if (unseen.length && react && !fs.existsSync(path.join(root, '_static'))) return { do: 'Build pages that open from a file, then run the check again. If this project needs its own framework preview (references/workflow/preview.md), open that instead and report these checks as not run here.', run: command('react-preview.mjs', base, output, '--static'), then: again };
  if (depth === 'full') {
    const left = taskChecks.filter(c => checks[only][c].status === 'not-run');
    return left.length ? { do: `Exercise ${only} in a browser for: ${left.join(', ')} (references/workflow/quality-baseline.md → Behavioral evidence). Record each one you ran; leave the others not run and say so.`, record: left.map(c => `${command('variant-check.mjs', 'record', output, only, c)} passed|failed "<what you observed>"`) } : { do: `Every check of ${only} has a result. Report them and continue with the pick or integration.` };
  }
  const why = [...new Set(unseen.flatMap(id => results[id].opens.details))].join('; ');
  return { do: `${unseen.length ? `Not opened in a browser: ${unseen.join(', ')} (${why}). Say so. ` : ''}${unseen.length === Object.keys(results).length ? '' : 'Look at `sheet` once: every direction at desktop and phone width in one picture, with a small blurred gray copy for the squint test. Redo a direction whose blurred copy looks like another one or whose page no longer looks like the brand; otherwise fix only what is visibly broken (overlap, cut-off text, an unreadable line). Run this again if you changed something. Then '}${unseen.length === Object.keys(results).length ? 'Present' : 'present'} the result${cited ? ', with each line in `references` copied whole,' : ''} and stop: no more checks now. The comparison page lists what has not run; the strict gate and browser behavior are checked for the direction the user picks.`, open: comparison };
}

export function recordCheck(output, id, check, status, note, project = path.dirname(path.resolve(output))) {
  const root = fs.realpathSync(output), state = readContext(root);
  if (!state.variants?.[id] || !taskChecks.includes(check) || !['passed', 'failed'].includes(status) || !note?.trim()) throw new Error(`Usage: record <output> A|B|C ${taskChecks.join('|')} passed|failed "<what was observed>"`);
  writeChecks(root, state, { [id]: { [check]: { status, details: [note.trim()] } } });
  const comparison = refresh(root, fs.realpathSync(project)), checks = readChecks(root, state), left = taskChecks.filter(c => checks[id][c].status === 'not-run');
  return { recorded: `${id} ${check}: ${status}`, checks: brief({ [id]: checks[id] }), comparison, next: { do: status === 'failed' ? `Fix ${check} in ${id} through the history helper, then run the full check again.` : left.length ? `Still not run for ${id}: ${left.join(', ')}.` : `Every check of ${id} has a result. Report them.` } };
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const [action, output = 'variant-output', ...rest] = process.argv.slice(2);
  try {
    if (action === 'record') console.log(JSON.stringify(recordCheck(output, ...rest), null, 2));
    else if (['light', 'full'].includes(action)) {
      const only = ids.includes(rest[0]) ? rest.shift() : null, result = await checkVariants(output, action, only, rest[0]);
      console.log(JSON.stringify(result, null, 2)); process.exitCode = result.passed ? 0 : 1;
    } else throw new Error('Usage: variant-check.mjs light <output> [A|B|C] [project-root] | full <output> A|B|C [project-root] | record <output> A|B|C <check> passed|failed "<what was observed>"');
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
