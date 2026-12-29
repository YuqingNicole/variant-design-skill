import { test, expect } from '@playwright/test';
import fs from 'node:fs';
// The version pill (website/src/VersionPill.tsx). Its rules for which visitor has an update are unit-tested in website/scripts/release-notice.test.mjs.
const version = fs.readFileSync(new URL('../VERSION', import.meta.url), 'utf8').trim(), id = `v${version.replaceAll('.', '-')}`, key = 'variant-seen-version';
const ready = page => page.waitForFunction(() => document.querySelector('nav.site-tabbar'));
const seen = page => page.evaluate(k => localStorage.getItem(k), key);
// Seeds once: later pages of the same test keep what the site wrote.
const cameWith = (page, value) => page.addInitScript(([k, v]) => { if (!localStorage.getItem(k)) localStorage.setItem(k, v); }, [key, value]);
test.beforeEach(async ({ page }) => {
  await page.route(url => !['127.0.0.1', 'localhost'].includes(url.hostname) || url.pathname.startsWith('/covers/'), r => r.abort());
});

for (const [route, text, close, target] of [['/', `v${version} · What’s new`, 'Dismiss', '/changelog'], ['/zh', `v${version} · 新版本`, '关闭', '/zh/changelog']]) {
  test(`${route}: a visitor with an older version sees the pill, and its link opens that release`, async ({ page }) => {
    await cameWith(page, '1.2.0'); await page.goto(route); await ready(page);
    const pill = page.locator('.version-pill'), link = pill.locator('a');
    await expect(link).toHaveText(`${text} →`); await expect(link).toHaveAttribute('href', `${target}#${id}`);
    await expect(pill.getByRole('status')).toHaveText(text); await expect(pill.getByRole('button', { name: close })).toBeVisible();
    await link.click(); await expect(page).toHaveURL(new RegExp(`${target}#${id}$`)); await ready(page);
    await expect(page.locator(`#${id} h2`)).toBeInViewport(); await expect(page.locator(`#${id} .changelog-item`).first()).toBeVisible();
    expect(await seen(page)).toBe(version); await expect(pill).toHaveCount(0);
    await page.goto(route); await ready(page); await expect(pill).toHaveCount(0);
  });
}

test('a first visit records the version and shows nothing, on that page and the next', async ({ page }) => {
  for (const route of ['/', '/zh/skills']) { await page.goto(route); await ready(page); await expect(page.locator('.version-pill')).toHaveCount(0); expect(await seen(page)).toBe(version); }
});

test('someone who came before the pill existed is told apart by the service worker', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'serviceWorker', { value: { controller: {}, register: () => Promise.resolve() } }));
  await page.goto('/skills'); await expect(page.locator('.version-pill a')).toBeVisible();
  await page.goto('/docs'); await expect(page.locator('.version-pill a')).toBeVisible();
});

test('the close button and Escape dismiss it for good; Escape in a dialog closes only the dialog', async ({ page }) => {
  await cameWith(page, '1.2.0'); const pill = page.locator('.version-pill');
  await page.goto('/skills'); await ready(page); await expect(pill).toBeVisible();
  await page.locator('.site-search').click(); await expect(page.getByRole('dialog')).toBeVisible();
  // It listens for Escape from the moment it focuses its field, which can be just after it is drawn.
  await expect(page.getByRole('dialog').locator('input')).toBeFocused(); await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0); await expect(pill).toBeVisible();
  // The keyboard reaches both controls.
  const close = pill.getByRole('button', { name: 'Dismiss' });
  await pill.locator('a').focus(); await page.keyboard.press('Tab'); await expect(close).toBeFocused(); await page.keyboard.press('Enter');
  await expect(pill).toHaveCount(0); expect(await seen(page)).toBe(version);
  await page.reload(); await ready(page); await expect(pill).toHaveCount(0);
  await page.evaluate(k => localStorage.setItem(k, '1.2.0'), key); await page.reload(); await ready(page); await expect(pill).toBeVisible();
  await page.keyboard.press('Escape'); await expect(pill).toHaveCount(0); expect(await seen(page)).toBe(version);
});

test('it stays clear of the header, the filter bar, the search dock and the tab bar, and of the last footer row', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await cameWith(page, '1.2.0');
  for (const route of ['/', '/zh']) for (const width of [360, 390, 430, 1440]) {
    await page.setViewportSize({ width, height: 844 }); await page.goto(route); await ready(page);
    const pill = page.locator('.version-pill'); await expect(pill).toBeVisible(); expect(await pill.evaluate(el => getComputedStyle(el).animationName)).toBe('none');
    const overlaps = selectors => page.evaluate(list => { const a = document.querySelector('.version-pill').getBoundingClientRect();
      return [a.left < 0 || a.right > innerWidth ? 'edge' : '', ...list.filter(s => [...document.querySelectorAll(s)].some(el => { const b = el.getBoundingClientRect(); return b.width && b.height && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top; }))].filter(Boolean); }, selectors);
    const bars = ['.site-nav', '.insp-bar', '.search-dock button', '.site-tabbar', 'h1'];
    await expect.poll(() => overlaps(bars), `${route} ${width} top`).toEqual([]);
    await page.mouse.wheel(0, 1500); if (width < 651) await expect(page.locator('.search-dock')).toBeVisible();
    await expect.poll(() => overlaps(bars), `${route} ${width} scrolled`).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} ${width} overflow`).toBe(true);
  }
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 }); await page.goto('/skills'); await ready(page); await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    const gap = await page.evaluate(() => document.querySelector('.version-pill').getBoundingClientRect().top - Math.max(...[...document.querySelectorAll('.site-footer a, .site-footer span')].map(el => el.getBoundingClientRect().bottom)));
    expect(gap, `/skills ${width} footer`).toBeGreaterThanOrEqual(0);
  }
});

test('a tab left open is offered a refresh once a newer build is live, asked at most every ten minutes', async ({ page }) => {
  await page.clock.install(); let asked = 0, build;
  await page.route('**/version.json', async r => { asked++; const served = build, body = await (await r.fetch()).json(); expect(body.version).toBe(version); await r.fulfill({ json: { ...body, build: served ?? body.build } }); });
  await page.goto('/zh/skills'); await ready(page);
  const pill = page.locator('.version-pill'), back = () => page.evaluate(() => { dispatchEvent(new Event('focus')); });
  // Counts every pill the page draws and every answer it has read. `later` returns once this answer is read and React has had time
  // to draw what follows, so a pill that should not have come is counted against the answer that brought it.
  await page.evaluate(() => { window.drawn = window.read = 0; const json = Response.prototype.json; Response.prototype.json = async function () { const body = await json.call(this); window.read++; return body; }; new MutationObserver(list => { for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1 && (n.matches('.version-pill') || n.querySelector('.version-pill'))) window.drawn++; }).observe(document.body, { childList: true, subtree: true }); });
  const drawn = () => page.evaluate(() => window.drawn), later = async () => { await page.clock.fastForward(601_000); const before = await page.evaluate(() => window.read); await back(); await page.waitForFunction(n => window.read > n, before); await page.waitForTimeout(300); };
  await back(); expect(asked).toBe(0);
  await later(); expect(asked).toBe(1); expect(await drawn()).toBe(0);
  build = '/assets/main-newer.js'; await back(); expect(asked).toBe(1);
  await later(); await expect(pill.locator('button').first()).toHaveText('有新版本 · 刷新 ↻'); expect(asked).toBe(2); expect(await drawn()).toBe(1);
  // Dismissing it holds for that build.
  await pill.getByRole('button', { name: '关闭' }).click(); await expect(pill).toHaveCount(0); await later(); expect(asked).toBe(3); expect(await drawn()).toBe(1);
  build = '/assets/main-newest.js'; await later(); await expect(pill).toBeVisible(); expect(await drawn()).toBe(2);
  await page.evaluate(() => { window.stale = true; }); await pill.locator('button').first().click(); await page.waitForFunction(() => !window.stale); await ready(page); await expect(pill).toHaveCount(0);
});

test('declining a refresh brings back a release that is still unread', async ({ page }) => {
  await page.clock.install(); await cameWith(page, '1.2.0');
  await page.route('**/version.json', r => r.fulfill({ json: { version, build: '/assets/main-newer.js' } }));
  await page.goto('/skills'); await ready(page); const pill = page.locator('.version-pill'), close = pill.getByRole('button', { name: 'Dismiss' });
  await expect(pill.locator('a')).toBeVisible();
  await page.clock.fastForward(601_000); await page.evaluate(() => { dispatchEvent(new Event('focus')); });
  await expect(pill.getByRole('button', { name: 'New version · refresh' })).toBeVisible();
  await close.click(); await expect(pill.locator('a')).toBeVisible(); expect(await seen(page)).toBe('1.2.0');
  await close.click(); await expect(pill).toHaveCount(0); expect(await seen(page)).toBe(version);
});
