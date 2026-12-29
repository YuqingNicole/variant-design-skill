#!/usr/bin/env node
// Tells IndexNow (Bing, Yandex, Naver, Seznam and others; not Google) which pages changed, after a production deploy
// (.github/workflows/indexnow.yml). It compares the live sitemap with the last one that was submitted: new pages, pages whose
// lastmod changed and pages that left the sitemap are sent. With no saved sitemap, or with --all, every URL is sent.
// A failure is a warning, never a failed job: the saved sitemap stays as it was, so the next deploy sends the same changes again.
// Usage: indexnow.mjs --state <file> [--all] [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const SITE = 'https://variantdesign.xyz';
// Public by design: IndexNow proves ownership by reading this same key from website/public/<key>.txt. It grants nothing else.
export const KEY = 'e03c053b37be83072392d6225b47c642';
export const ENDPOINT = 'https://api.indexnow.org/indexnow';
export const MAX_URLS = 10_000;
const PAUSE_MS = 2000;

const unescape = s => s.replace(/&(amp|lt|gt|quot|#39|apos);/g, (_, n) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", apos: "'" })[n]);
// { url: lastmod }, with '' for a page that records no date. URLs on another host are left out: IndexNow rejects the whole call for one.
export function parseSitemap(xml, site = SITE) {
  const host = new URL(site).host;
  return Object.fromEntries([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
    .map(([, block]) => [unescape(/<loc>\s*([^<]*?)\s*<\/loc>/.exec(block)?.[1] ?? ''), /<lastmod>\s*([^<]*?)\s*<\/lastmod>/.exec(block)?.[1] ?? ''])
    .filter(([url]) => URL.canParse(url) && new URL(url).host === host));
}
// `all` sends every current page, and still the ones that left: the state saved afterwards no longer lists them.
export function changedUrls(previous, current, all = false) {
  if (!previous) return Object.keys(current);
  return [...Object.keys(current).filter(url => all || previous[url] !== current[url]), ...Object.keys(previous).filter(url => !(url in current))];
}
export const batches = (urls, size = MAX_URLS) => Array.from({ length: Math.ceil(urls.length / size) }, (_, i) => urls.slice(i * size, (i + 1) * size));

async function get(url, fetcher) {
  const response = await fetcher(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
}
// Returns { urls, statuses, current }. Throws when a page cannot be read or IndexNow refuses; the caller then keeps the old state.
export async function run({ previous = null, all = false, dryRun = false, site = SITE, fetcher = fetch, pause = PAUSE_MS } = {}) {
  const current = parseSitemap(await get(`${site}/sitemap.xml`, fetcher), site);
  if (!Object.keys(current).length) throw new Error('the live sitemap lists no pages');
  const urls = changedUrls(previous, current, all), statuses = [];
  if (!urls.length || dryRun) return { urls, statuses, current };
  const keyLocation = `${site}/${KEY}.txt`;
  if ((await get(keyLocation, fetcher)).trim() !== KEY) throw new Error(`${keyLocation} does not hold the key`);
  for (const [i, urlList] of batches(urls).entries()) {
    if (i) await new Promise(resolve => setTimeout(resolve, pause));
    const response = await fetcher(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, signal: AbortSignal.timeout(30_000),
      body: JSON.stringify({ host: new URL(site).host, key: KEY, keyLocation, urlList }) });
    // 200: accepted. 202: received, the key file is still to be checked. No retry on 429: the next deploy sends the same changes.
    if (response.status !== 200 && response.status !== 202) throw new Error(`IndexNow answered ${response.status}: ${(await response.text()).slice(0, 300)}`);
    statuses.push(response.status);
  }
  return { urls, statuses, current };
}
export function readState(file) {
  try { const state = JSON.parse(fs.readFileSync(file, 'utf8')); return state && typeof state === 'object' && !Array.isArray(state) ? state : null; } catch { return null; }
}

// Prints the report and returns true when the state file was written. Never throws for a network or IndexNow failure.
export async function main(argv = process.argv.slice(2), options = {}) {
  const at = argv.indexOf('--state'), file = at < 0 ? undefined : argv[at + 1];
  if (!file || file.startsWith('--')) throw new Error('Usage: indexnow.mjs --state <file> [--all] [--dry-run]');
  const dryRun = argv.includes('--dry-run'), all = argv.includes('--all'), previous = readState(file);
  let report, saved = false;
  try {
    const { urls, statuses, current } = await run({ previous, all, dryRun, ...options });
    report = !urls.length ? 'IndexNow: no page changed since the last submission; nothing sent.'
      : dryRun ? `IndexNow dry run: ${urls.length} URLs would be sent.`
      : `IndexNow: sent ${urls.length} URLs${previous && !all ? '' : ' (the whole sitemap)'}; answered HTTP ${statuses.join(', ')}.`;
    if (urls.length) report += `\n\n${urls.slice(0, 20).map(u => `- ${u}`).join('\n')}${urls.length > 20 ? `\n- and ${urls.length - 20} more` : ''}`;
    if (statuses.length) { fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true }); fs.writeFileSync(file, JSON.stringify(current)); saved = true; }
  } catch (error) {
    report = `IndexNow: not submitted. ${error.message}`.replace(/\s+/g, ' ');
    console.log(`::warning title=IndexNow::${report}`);
  }
  console.log(report);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${report}\n`);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `saved=${saved}\n`);
  return saved;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
