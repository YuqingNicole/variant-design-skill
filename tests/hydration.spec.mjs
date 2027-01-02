import { test, expect } from '@playwright/test';
import { signIn, supabase } from './owner-site.mjs';
import { start } from './hydration-site.mjs';
import { loadReferences, sectionPages } from '../website/scripts/prerender.mjs';
// The home, section and reference pages are taken over as the server sent them (website/src/hydration.ts, 2026-12-29).
const references = loadReferences(), sections = sectionPages(references).map(s => `/browse/${s.id}`);
// One reference of each kind a page can draw, so every branch of the detail is compared.
const has = key => r => r[key], plain = r => !r.post && !r.video && !r.thread && !r.portfolio && r.source !== 'permission';
const kinds = { site: r => r.id === 'linear', post: has('post'), thread: has('thread'), portfolio: has('portfolio'), video: has('video'), ai: has('ai'), permission: r => r.source === 'permission', motion: r => plain(r) && r.category === 'motion', product: r => plain(r) && r.category === 'product' };
const details = [...new Set(Object.values(kinds).flatMap(is => references.find(is)?.id ?? []))].map(id => `/inspiration/${id}`);
const ready = page => page.locator('nav.site-tabbar').waitFor({ state: 'attached' });
const elsewhere = url => url.hostname !== '127.0.0.1';
// Everything React or the page reports; blocked requests to other sites are not the page's fault.
const problems = page => { const list = []; page.on('pageerror', e => list.push(String(e))); page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) list.push(m.text()); }); return list; };

test.describe('with React’s development build', () => {
  let site;
  test.beforeAll(async () => { test.setTimeout(180_000); site = await start(['/', ...sections, ...details]); });
  test.afterAll(() => site?.close());
  for (const who of ['signed out', 'the signed-in owner']) test(`the first render is the prerendered page: ${who}`, async ({ browser }) => {
    test.setTimeout(120_000);
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    try {
      await context.route(elsewhere, r => r.request().url().startsWith(supabase) ? r.fulfill({ contentType: 'application/json', body: '[]' }) : r.abort());
      if (who !== 'signed out') await signIn(context);
      // `interactive` comes before the page's script, so the heading marked here is the server's.
      await context.addInitScript(() => document.addEventListener('readystatechange', () => { const h = document.querySelector('#root h1'); if (document.readyState === 'interactive' && h) h.kept = true; }));
      // A campaign tag or a fragment is taken over too, and the HTML knows neither.
      for (const address of [...site.addresses, '/?utm_source=x#top', '/zh/browse/web?utm_source=x', '/inspiration/linear#top']) {
        const page = await context.newPage(), found = problems(page);
        await page.goto(site.url + address, { waitUntil: 'domcontentloaded' }); await ready(page);
        // The owner's Videos link comes after the page, never with it.
        if (who !== 'signed out') await expect(page.locator('.site-nav-links a[href$="/browse/videos"]'), address).toHaveCount(1);
        expect(found, address).toEqual([]);
        expect(await page.evaluate(() => !!document.querySelector('#root h1').kept), `${address} was drawn again`).toBe(true);
        const { search, hash } = new URL(address, site.url); if (search || hash) await expect(page.locator('.site-nav a.site-language'), address).toHaveAttribute('href', new RegExp(`${search.replace('?', '\\?')}${hash}$`));
        await page.close();
      }
    } finally { await context.close(); }
  });
  for (const broken of ['text', 'attribute']) test(`a difference in ${broken === 'text' ? 'a text' : 'an attribute'} is reported`, async ({ page }) => {
    await page.route(elsewhere, r => r.abort());
    const found = problems(page); await page.goto(`${site.url}/?broken=${broken}`); await ready(page);
    await expect.poll(() => found.join('\n')).toMatch(/hydrat/i);
  });
});

test.describe('the built site', () => {
  // Holds the page's script, notes the heading and the first picture the server sent, and lets the script go: a page drawn again has new ones.
  // A looping card's poster is not the one: with other hosts blocked its video fails, and the card then draws a still on purpose (XVideo.tsx).
  const things = () => [document.querySelector('#root h1'), document.querySelector('#root .insp-card img:not(.insp-loop *, .insp-vcard-avatar), #root .insp-detail img')];
  const takeOver = async (page, address) => {
    const go = await hold(page);
    await page.goto(address, { waitUntil: 'commit' }); await page.locator('#root footer').waitFor({ state: 'attached' });
    await page.evaluate(`window.sent = (${things})()`); go(); await ready(page);
    return page.evaluate(`window.sent.map(e => !!e?.isConnected)`);
  };
  const hold = async page => { let go; const held = new Promise(r => { go = r; }); await page.route(/\/assets\/main-.*\.js$/, async r => { await held; await r.continue(); }); return go; };
  test.beforeEach(({ page }) => page.route(elsewhere, r => r.abort()));

  for (const address of ['/', '/zh', '/browse/web', '/zh/browse/design-motion', '/zh/inspiration/linear']) test(`keeps the prerendered elements: ${address}`, async ({ page }) => {
    const found = problems(page);
    expect(await takeOver(page, address)).toEqual([true, true]); expect(found).toEqual([]);
    await expect(page.locator('.site-feedback')).toHaveCount(1); await expect(page.locator('#all-references')).toHaveCount(0);
  });
  test('an address with a filter, sort or search is drawn for that view, and a campaign tag is not one', async ({ page }) => {
    const found = problems(page);
    await page.goto('/browse/web?sort=name'); await ready(page);
    await expect(page.locator('.insp-bar select')).toHaveValue('name');
    const names = await page.locator('.work-text b').allTextContents(); expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
    expect(await takeOver(page, '/browse/web?sort=name')).toEqual([false, false]);
    expect(await takeOver(page, '/?utm_source=x')).toEqual([true, true]); expect(found).toEqual([]);
  });
  test('a picture that failed before the script ran still gives way to its stand-in', async ({ page }) => {
    const go = await hold(page);
    await page.route('**/covers/**', r => r.abort());
    await page.goto('/browse/web', { waitUntil: 'commit' });
    const first = page.locator('.insp-card').first();
    await expect.poll(() => first.locator('img').first().evaluate(i => i.settled)).toBe('error');
    go(); await ready(page);
    await expect(first.locator('.insp-thumb-media img, img.insp-vcard-media')).toHaveCount(0);
    await expect(first.locator('.insp-thumb')).toBeVisible();
  });
  // Taken over as it stands, and drawn again for a sort.
  for (const address of ['/browse/web', '/browse/web?sort=name']) test(`words typed into the feed’s field before the script ran are searched: ${address}`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const found = problems(page), go = await hold(page);
    await page.goto(address, { waitUntil: 'commit' });
    await page.locator('.insp-search input').fill('linear'); go(); await ready(page);
    await expect(page.locator('.insp-search input')).toHaveValue('linear');
    await expect.poll(() => new URL(page.url()).searchParams.get('q')).toBe('linear');
    expect(found).toEqual([]);
  });
  test('the feed’s first picture loads at once and the rest wait', async ({ page }) => {
    for (const address of ['/', '/zh', '/browse/web']) {
      const html = await (await page.request.get(address)).text(), pictures = html.match(/<li class="insp-card[\s\S]*?<\/li>/g).map(li => li.match(/<img\b(?![^>]*insp-vcard-avatar)[^>]*>/)?.[0]).filter(Boolean);
      expect(pictures.length).toBeGreaterThan(5);
      expect(pictures[0], address).toMatch(/loading="eager"/); expect(pictures[0], address).toMatch(/fetchPriority="high"/i);
      for (const p of pictures.slice(1)) expect(p, address).toMatch(/loading="lazy"/);
    }
  });
});
