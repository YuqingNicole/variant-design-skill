import { expect } from '@playwright/test';
import { session, signIn, supabase, test, tokenKey } from './owner-site.mjs';
import { importTs } from '../website/scripts/ts-module.mjs';
import { readLibrary } from '../website/scripts/inspiration-split.mjs';
// Videos are shown to the signed-in owner only (owner, 2026-12-28; website/src/videos-access.ts). Visitors are checked on the build as
// it ships, the owner and other accounts on a second build with accounts on (owner-site.mjs).
const { isOwnerOnly } = await importTs(new URL('../website/src/inspiration-sections.ts', import.meta.url).pathname);
const items = readLibrary().items, videos = items.filter(isOwnerOnly), video = videos.find(v => v.kind === 'social-post'), open = items.length - videos.length;
const ready = page => page.waitForFunction(() => document.querySelector('nav.site-tabbar')), // The language switch on the not-found page points at the same address in the other language, as on any page.
  videoLinks = page => page.locator('a[href*="/browse/videos"]:not(.site-language)');
const ownFiles = page => { const seen = []; page.on('request', r => { if (/\/assets\/videos-(?!access)[^/]*\.js/.test(r.url())) seen.push(r.url()); }); return seen; };
const gone = async (page, lang) => { await expect(page.locator('h1')).toHaveText(lang === 'zh' ? '页面不存在' : 'Not found'); await expect(page.locator('.insp-card,.insp-page-detail,.insp-stage')).toHaveCount(0); await expect(videoLinks(page)).toHaveCount(0); };
const quiet = target => target.route(url => !['127.0.0.1', 'localhost'].includes(url.hostname) && url.hostname !== new URL(supabase).hostname, r => r.abort());
test.beforeEach(async ({ context }) => { await quiet(context); });
const nav = page => page.locator('.site-nav-links a', { hasText: /^(Videos|视频)$/ });

for (const [lang, prefix] of [['en', ''], ['zh', '/zh']]) test(`a visitor finds no Videos anywhere, ${lang}`, async ({ page }) => {
  const files = ownFiles(page);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    for (const route of ['/', '/browse/design-motion', '/collections/playful-design', '/docs', '/changelog', '/inspiration/linear']) {
      await page.goto(prefix + route); await ready(page);
      await expect(videoLinks(page), route).toHaveCount(0); await expect(nav(page), route).toHaveCount(0); await expect(page.locator('.site-tabbar a'), route).toHaveCount(4);
      for (const v of videos) await expect(page.locator(`a[href$="/inspiration/${v.id}"]`), `${route} ${v.id}`).toHaveCount(0);
    }
    await page.locator('.site-jump').click(); await expect(page.locator('.jump-ring a')).toHaveCount(5); await expect(page.locator('.jump-ring a[href*=videos]')).toHaveCount(0); await page.keyboard.press('Escape');
    await page.keyboard.press('ControlOrMeta+k'); await page.locator('.gs-field input').fill(video.name); await expect(page.locator('.gs-empty,.gs-option').first()).toBeVisible();
    await expect(page.locator(`.gs-option[href*="${video.id}"],.gs-option[href*="/browse/videos"]`)).toHaveCount(0); await page.keyboard.press('Escape');
  }
  expect(files, 'the videos file is not asked for').toEqual([]);
});

test('video addresses answer 404 with noindex and the not-found page, and are in no list for search engines', async ({ page, request }) => {
  const map = await (await request.get('/sitemap.xml')).text(), feed = await (await request.get('/feed.xml')).text(), text = await (await request.get('/llms-full.txt')).text();
  for (const list of [map, feed, text]) { expect(list).not.toContain('/browse/videos'); for (const v of videos) expect(list).not.toMatch(new RegExp(`/inspiration/${v.id}(?![\\w-])`)); }
  for (const [lang, prefix] of [['en', ''], ['zh', '/zh']]) for (const route of ['/browse/videos', '/browse/videos?type=animation', `/inspiration/${video.id}`]) {
    const response = await request.get(prefix + route), html = await response.text(); expect(response.status(), route).toBe(404); expect(html).toContain('content="noindex"'); expect(html).not.toContain(video.url);
    await page.goto(prefix + route); await ready(page); await gone(page, lang); await expect(page.locator('.site-nav')).toBeVisible();
  }
});

test('another account, and the owner’s address before it is verified, see what a visitor sees', async ({ browser, ownerSite }) => {
  const { url } = await ownerSite();
  for (const who of [{ email: 'reader@example.test' }, { verified: false }, { email: 'reader@example.test', provider: 'google' }]) {
    const context = await browser.newContext({ baseURL: url }); await quiet(context); await context.route(supabase + '/**', r => r.fulfill({ contentType: 'application/json', body: '[]' })); await signIn(context, who);
    const page = await context.newPage(), files = ownFiles(page);
    await page.goto('/zh'); await expect(page.locator('.site-account-menu')).toBeVisible(); await expect(nav(page)).toHaveCount(0); await expect(videoLinks(page)).toHaveCount(0);
    await page.goto('/zh/browse/videos'); await gone(page, 'zh'); await page.goto(`/inspiration/${video.id}`); await gone(page, 'en');
    expect(files, JSON.stringify(who)).toEqual([]); await context.close();
  }
});

test('the tab appears as the owner signs in and leaves as they sign out, without a reload', async ({ browser, ownerSite }) => {
  const { url } = await ownerSite(), context = await browser.newContext({ baseURL: url, viewport: { width: 1440, height: 900 } }), page = await context.newPage(); await quiet(context);
  // Back from Google: the library exchanges ?code= for a session; the answer is held until the signed-out page has been read.
  let answer; const held = new Promise(done => { answer = done; });
  await context.route(supabase + '/**', async r => { if (r.request().url().includes('/token')) { await held; return r.fulfill({ contentType: 'application/json', body: JSON.stringify(session({ provider: 'google' })) }); } return r.request().url().includes('/logout') ? r.fulfill({ status: 204 }) : r.fulfill({ contentType: 'application/json', body: '[]' }); });
  await page.addInitScript(key => localStorage.setItem(key + '-code-verifier', JSON.stringify('verifier')), tokenKey);
  const files = ownFiles(page); let loads = 0; page.on('load', () => loads++);
  await page.goto('/zh?code=fake'); await ready(page); await expect(nav(page)).toHaveCount(0); expect(files).toEqual([]);
  // A wheel that is open meanwhile gets the section too.
  await page.locator('.site-jump').click(); await expect(page.locator('.jump-ring a')).toHaveCount(5);
  answer(); await expect(page.locator('.jump-ring a')).toHaveCount(6); await page.keyboard.press('Escape'); await expect(page.locator('.jump-ring')).toHaveCount(0); await expect(nav(page)).toHaveCount(1); await expect(page.locator('.site-tabbar a')).toHaveCount(5); await expect(page.locator('.site-footer a[href="/zh/browse/videos"]')).toHaveCount(1); expect(files).toHaveLength(1);
  await expect(page.locator('.inspiration-count').first()).toContainText(String(open));
  await page.locator('.site-account-menu button').first().click(); await page.getByRole('button', { name: '退出登录' }).click();
  await expect(nav(page)).toHaveCount(0); await expect(videoLinks(page)).toHaveCount(0); expect(loads).toBe(1);
  await context.close();
});

test('the owner has Videos everywhere it was: pages, wheel, search, collections, and a sign-out closes the open page', { tag: '@owner' }, async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto('/zh/browse/videos'); await ready(page);
  await expect(page.locator('h1')).toHaveText('创意视频'); await expect(page).toHaveTitle(/^创意视频/); await expect(page.locator('.inspiration-count[role=status]')).toHaveText(`${videos.length} 个参考`); await expect(nav(page)).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('button', { name: '筛选', exact: true })).toHaveCount(0);
  await page.locator('.site-jump').click(); await expect(page.locator('.jump-ring a')).toHaveCount(6); await expect(page.locator('.jump-ring a[href="/zh/browse/videos"]')).toHaveAttribute('aria-label', new RegExp(`${videos.length} 条参考`)); await page.keyboard.press('Escape');
  await page.keyboard.press('ControlOrMeta+k'); await page.locator('.gs-field input').fill(video.name); await expect(page.locator(`.gs-option[href="/zh/inspiration/${video.id}"]`)).toHaveCount(1); await page.keyboard.press('Escape');
  const member = videos.find(v => v.id === 'x-agonyframe-619743') ?? video; await page.goto('/zh/collections/playful-design'); await ready(page); await expect(page.locator(`.collection-card[href="/zh/inspiration/${member.id}"]`)).toHaveCount(1);
  // The index counts them too (its numbers are worked out at build time, one set for visitors and one for the owner).
  const total = await page.locator('.collection-works .collection-card').count(), card = page.locator('.collection-card[href="/zh/collections/playful-design"] small');
  await page.goto('/zh/collections'); await ready(page); await expect(card).toHaveText(new RegExp(`^${total} 条参考`));
  await page.goto(`/inspiration/${video.id}`); await ready(page); await expect(page.locator('.insp-page-detail h1')).toBeVisible();
  await page.goto('/inspiration/no-such-reference'); await expect(page.locator('h1')).toHaveText('Not found');
  await page.goto('/browse/videos'); await expect(page.locator('.insp-own .insp-card').first()).toBeVisible();
  await page.locator('.site-account-menu button').first().click(); await page.getByRole('button', { name: 'Sign out' }).click(); await gone(page, 'en'); await expect(page).toHaveTitle(/^Not found/);
});

test('beside a video the related works fill both rows of two, and a length badge never covers its picture', { tag: '@owner' }, async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto(`/zh/inspiration/${video.id}`); await ready(page);
  await expect(page.locator('.insp-screen .insp-more-like li:visible')).toHaveCount(4);
  await page.goto('/zh/browse/videos'); await ready(page); await expect(page.locator('.insp-play').first()).toBeAttached();
  expect(await page.locator('.insp-yt-frame>.insp-play').evaluateAll(bs => bs.filter(b => b.offsetWidth > b.parentElement.offsetWidth / 2 || b.offsetHeight > 40).length)).toBe(0);
});

test('a sponsored video says so in its spoken name too', { tag: '@owner' }, async ({ page }) => {
  // The videos come in their own script (not minified on this site), so the flag is set there.
  let set = 0; await page.route(/\/assets\/videos-(?!access)[^/]*\.js/, async route => { const response = await route.fetch(), body = await response.text();
    await route.fulfill({ response, body: body.replaceAll(new RegExp(`(\\{\\s*["\`]?id["\`]?:\\s*["\`]${video.id}["\`],)`, 'g'), (_, m) => { set++; return `${m}"sponsored":{"until":"2999-01-01"},`; }) }); });
  await page.goto('/zh/browse/videos'); await ready(page); await expect(page.locator('.insp-own .insp-card').first()).toBeVisible(); expect(set).toBeGreaterThan(0);
  const card = page.locator(`.insp-card-open[data-id="${video.id}"]`), more = page.getByRole('button', { name: /加载更多/ });
  await expect(async () => { if (!await card.count()) await more.click({ timeout: 1000 }); expect(await card.count()).toBe(1); }).toPass({ timeout: 15000 });
  await expect(card).toHaveAttribute('aria-label', /赞助/); await expect(card.locator('.insp-card-ai')).toContainText('赞助');
});

test('signing out in another tab while search is open leaves the chosen result on one that exists', { tag: '@owner' }, async ({ page }) => {
  await page.goto('/zh'); await expect(nav(page)).toHaveCount(1); await page.keyboard.press('ControlOrMeta+k'); const field = page.locator('.gs-field input'), options = page.locator('.gs-option');
  await field.fill(video.name); await expect(page.locator(`.gs-option[href$="/inspiration/${video.id}"]`)).toHaveCount(1); await field.press('ArrowUp'); const before = await options.count();
  await page.evaluate(key => new BroadcastChannel(key).postMessage({ event: 'SIGNED_OUT', session: null }), tokenKey);
  await expect(page.locator(`.gs-option[href$="/inspiration/${video.id}"]`)).toHaveCount(0); const after = await options.count(); expect(after).toBeLessThan(before);
  if (after) await expect(page.locator('.gs-option[aria-selected=true]')).toHaveCount(1); else await expect(field).not.toHaveAttribute('aria-activedescendant');
});

test('with the Videos tab the owner’s header still fits from 651 to 1280px', { tag: '@owner' }, async ({ page }) => {
  for (const url of ['/', '/zh', '/browse/videos']) { await page.setViewportSize({ width: 1280, height: 844 }); await page.goto(url); await expect(nav(page)).toHaveCount(1); await expect(page.locator('.site-account-menu')).toBeVisible(); await page.evaluate(() => document.fonts.ready);
    // Production leaves the Cases link out (case-visibility.ts).
    await page.locator('.site-nav-links a[href$="/cases"]').evaluate(a => a.remove());
    for (const width of [651, 800, 900, 1023, 1024, 1160, 1161, 1240, 1280]) { await page.setViewportSize({ width, height: 844 });
      expect(await page.evaluate(() => { const n = document.querySelector('.site-nav').getBoundingClientRect(); return Math.max(document.documentElement.scrollWidth - innerWidth, ...[...document.querySelectorAll('.site-nav-links a,.site-nav-end>*')].map(e => Math.round(e.getBoundingClientRect().right - n.right))); }), `${url} ${width}px`).toBeLessThanOrEqual(0); } }
});

// Five tabs share the phone's bar with Jump and Feedback (docs/design-system.md 12.41).
test('with the Videos tab the phone’s tab bar still fits beside Jump and Feedback', { tag: '@owner' }, async ({ page }) => {
  for (const url of ['/', '/zh']) for (const width of [320, 360, 390]) { await page.setViewportSize({ width, height: 844 }); await page.goto(url); await expect(page.locator('.site-tabbar a')).toHaveCount(5); await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => { const r = e => { const t = document.createRange(); t.selectNodeContents(e); return t.getBoundingClientRect(); }, tabs = [...document.querySelectorAll('.site-tabbar a')].map(r), jump = document.querySelector('.site-jump').getBoundingClientRect().left; return Math.min(...tabs.slice(1).map((t, i) => t.left - tabs[i].right), jump - tabs.at(-1).right, tabs[0].left); }), `${url} ${width}px: room between the words`).toBeGreaterThanOrEqual(3); }
});

test('when the videos file does not load, the owner is told and can reload', { tag: '@owner' }, async ({ page }) => {
  let blocked = true; await page.route(/\/assets\/videos-(?!access)[^/]*\.js/, r => blocked ? r.abort() : r.continue());
  await page.goto('/browse/videos'); const alert = page.getByRole('alert'); await expect(alert).toContainText('did not load');
  blocked = false; await alert.getByRole('button', { name: 'Reload' }).click(); await expect(page.locator('.insp-own .insp-card').first()).toBeVisible();
});
