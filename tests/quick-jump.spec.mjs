import { expect } from '@playwright/test';
import { test } from './owner-site.mjs';
// The quick-jump wheel (website/src/JumpButton.tsx, QuickJump.tsx). Its geometry, key rules and counts are unit-tested in
// website/scripts/quick-jump.test.mjs; this checks the real page: loading, each way of using it, and where the button sits.
const ready = page => page.waitForFunction(() => document.querySelector('nav.site-tabbar'));
const wheel = page => page.getByRole('dialog', { name: /Quick jump|快速跳转/ });
const count = page => page.locator('.jump-count');
// A point on the wheel: degrees clockwise from the top, and how far out from the centre (0 to 1).
const at = async (page, deg, out) => { const b = await page.locator('.jump-wheel').evaluate(e => { const r = e.style; return { x: parseFloat(r.left), y: parseFloat(r.top), w: e.width.baseVal.value }; }), r = b.w / 2;
  return [b.x + r + Math.sin(deg * Math.PI / 180) * r * out, b.y + r - Math.cos(deg * Math.PI / 180) * r * out]; };
test.beforeEach(async ({ page }) => { await page.route(url => !['127.0.0.1', 'localhost'].includes(url.hostname) || url.pathname.startsWith('/covers/'), r => r.abort()); });

test('the wheel’s files load on the first opening only', async ({ page }) => {
  const files = []; page.on('request', r => { if (/QuickJump/.test(r.url())) files.push(r.url()); });
  await page.goto('/'); await ready(page); await page.locator('.site-jump').hover(); await page.waitForTimeout(500);
  expect(files).toEqual([]);
  await page.locator('.site-jump').click(); await expect(wheel(page)).toBeVisible();
  expect(files.some(f => f.endsWith('.js')) && files.some(f => f.endsWith('.css'))).toBe(true);
});

test('press, drag to a tag and release goes there, and the page lists what the centre counted', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto('/zh'); await ready(page);
  const b = await page.locator('.site-jump').boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down();
  await expect(page.locator('.jump-ask')).toHaveText('去哪里？');
  await page.mouse.move(...await at(page, 120, .42), { steps: 4 }); await expect(page.locator('.jump-band')).toHaveCount(0);
  await page.mouse.move(...await at(page, 120, .6), { steps: 4 }); await expect(page.locator('.jump-band a')).toHaveCount(7);
  await page.mouse.move(...await at(page, 120, .9), { steps: 4 });
  const tag = page.locator('.jump-band [data-on=true]'); await expect(tag).toHaveCount(1); const href = await tag.getAttribute('href'), n = await count(page).textContent();
  expect(href).toMatch(/^\/zh\/browse\/design-motion\?type=/);
  await page.mouse.up(); await expect(page).toHaveURL(new RegExp(href.replace('?', '\\?') + '$')); await ready(page); await expect(wheel(page)).toHaveCount(0);
  await expect(page.locator('.inspiration-count').first()).toContainText(n);
});

test('a click opens it and a click chooses; a press outside closes it and gives focus back', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 }); await page.goto('/skills'); await ready(page);
  const button = page.locator('.site-jump'); await button.click(); await expect(wheel(page)).toBeVisible();
  await page.mouse.click(200, 300); await expect(wheel(page)).toHaveCount(0); await expect(button).toBeFocused(); await expect(page).toHaveURL(/\/skills$/);
  await button.click(); await expect(wheel(page)).toBeVisible(); await page.waitForTimeout(400);
  await page.mouse.click(...await at(page, 240, .5)); await expect(page).toHaveURL(/\/collections$/);
});

test('J opens it, arrows and Enter choose, Tab stays inside, Escape closes, and Space, fields and other dialogs keep their keys', async ({ page }) => {
  await page.goto('/zh/docs'); await ready(page);
  await page.keyboard.press('j'); await expect(wheel(page)).toBeVisible();
  const focused = () => page.evaluate(() => document.activeElement.getAttribute('aria-label') ?? document.activeElement.textContent);
  await expect.poll(focused, 'opens on the section this page is in').toMatch(/^文档，\d+ 篇文章$/);
  await page.keyboard.press('ArrowRight'); await expect.poll(focused).toMatch(/^网站，\d+ 条参考$/);
  await page.keyboard.press('ArrowDown'); await expect.poll(focused).toMatch(/^网站，.+，\d+ 条参考$/);
  await page.keyboard.press('ArrowUp'); await expect.poll(focused).toMatch(/^网站，\d+/);
  await page.keyboard.press('Tab'); await expect.poll(focused).toBe('关闭'); await page.keyboard.press('Tab'); await expect.poll(focused).toMatch(/^网站/);
  await page.keyboard.press('Escape'); await expect(wheel(page)).toHaveCount(0); expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
  const top = await page.evaluate(() => scrollY); await page.evaluate(() => document.activeElement.blur()); await page.keyboard.press('Space'); await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(top); await expect(wheel(page)).toHaveCount(0);
  await page.keyboard.press('ControlOrMeta+k'); const field = page.getByRole('combobox'); await expect(field).toBeFocused(); await page.keyboard.type('jj'); await expect(field).toHaveValue('jj'); await expect(wheel(page)).toHaveCount(0);
  await page.keyboard.press('Escape'); await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.locator('.site-jump').focus(); await page.keyboard.press('Enter'); await expect(wheel(page)).toBeVisible();
  await page.keyboard.press('Home'); await page.keyboard.press('Enter'); await expect(page).toHaveURL(/\/zh\/browse\/web$/);
});

test('on a phone a tap opens a section’s tags, a second tap goes there, and a drag works too', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), page = await c.newPage();
  await page.goto('/zh/skills'); await ready(page); await page.locator('.site-jump').tap(); await expect(wheel(page)).toBeVisible(); await page.waitForTimeout(400);
  const box = await page.locator('.jump-wheel').boundingBox(); expect(box.x >= 0 && box.x + box.width <= 390 && box.y + box.height <= 844).toBe(true);
  await page.touchscreen.tap(...await at(page, 144, .55)); await expect(page.locator('.jump-band a').first()).toBeVisible(); await expect(page).toHaveURL(/\/zh\/skills$/); await expect(page.locator('.jump-open')).toBeVisible();
  await page.touchscreen.tap(...await at(page, 144, 0)); await expect(page).toHaveURL(/\/zh\/browse\/design-motion$/); await ready(page);
  // One finger from the button to a section, on a page opened by address: a page transition would hold the first touch.
  await page.goto('/zh/skills'); await ready(page);
  const cdp = await c.newCDPSession(page), b = await page.locator('.site-jump').boundingBox(), touch = (type, ...p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p.length ? [{ x: p[0], y: p[1] }] : [] });
  await touch('touchStart', b.x + 22, b.y + 22); await expect(wheel(page)).toBeVisible();
  for (const out of [.62, .5]) await touch('touchMove', ...await at(page, 0, out));
  await expect(page.locator('.jump-ring [data-on=true]')).toHaveCount(1); await touch('touchEnd'); await expect(page).toHaveURL(/\/zh\/browse\/web$/);
  await c.close();
});

// The site turns every transition into 0.01ms under reduced motion (it still counts as an animation while it runs).
test('with reduced motion nothing in the wheel animates', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('/'); await ready(page); await page.keyboard.press('j'); await expect(wheel(page)).toBeVisible(); await page.keyboard.press('ArrowDown'); await expect(page.locator('.jump-band')).toBeVisible();
  expect(await page.evaluate(() => document.querySelector('.jump-layer').getAnimations({ subtree: true }).filter(a => a.effect.getTiming().duration > 1).length)).toBe(0);
});

test('the button keeps clear of the content, the search field, Feedback, the version pill and the last lines of a page', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('variant-seen-version', '1.2.0'));
  const over = list => page.evaluate(list => { const a = document.querySelector('.site-jump').getBoundingClientRect(), hit = [...document.querySelectorAll(list)].filter(e => { const b = e.getBoundingClientRect(); return b.width && b.height && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top; }); return [...hit.map(e => e.className || e.textContent), ...(a.right > innerWidth || a.width < 36 || a.height < 44 ? ['size'] : [])]; }, list);
  const chrome = '.site-feedback-button,.version-pill,.site-tabbar a,.search-dock button';
  for (const width of [801, 1024, 1440]) for (const route of ['/', '/zh']) { await page.setViewportSize({ width, height: 844 }); await page.goto(route); await ready(page); await expect(page.locator('.version-pill')).toBeVisible();
    expect(await over(`${chrome},.site-nav,main .site-shell`), `${route} ${width}`).toEqual([]); }
  for (const width of [360, 390, 700]) for (const route of ['/', '/zh/skills']) { await page.setViewportSize({ width, height: 844 }); await page.goto(route); await ready(page); await expect(page.locator('.version-pill')).toBeVisible(); await page.waitForTimeout(400);
    expect(await over(chrome), `${route} ${width}`).toEqual([]);
    if (route !== '/') { await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); expect(await over(`${chrome},.site-footer :is(a,p,b,h2,button)`), `${route} ${width} footer`).toEqual([]); } }
  await page.goto('/lab/canvas'); await expect(page.locator('.lc-app')).toBeVisible(); await expect(page.locator('.site-jump')).toHaveCount(0);
});

// Every label is level and inside its own segment with the real fonts, and the wheel keeps 16px clear with either ring open.
// Everyone's wheel has five sections; the owner's has Videos too (videos-owner.spec.mjs).
for (const [who, sections, tag] of [['a visitor', 5, []], ['the owner', 6, ['@owner']]]) test(`labels read level inside their segments, and the open wheel keeps 16px from every edge, for ${who}`, { tag }, async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });// so positions are final at once
  for (const [width, height] of [[320, 568], [360, 740], [390, 844], [844, 390], [1024, 768], [1440, 900]]) for (const route of ['/skills', '/zh/skills']) {
    await page.setViewportSize({ width, height }); await page.goto(route); await ready(page); await page.locator('.site-jump').click(); await expect(wheel(page)).toBeVisible();
    await expect(page.locator('.jump-ring a')).toHaveCount(sections);
    for (let i = 0; i < sections; i++) {
      await page.keyboard.press(i ? 'ArrowUp' : 'Home'); if (i) await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowDown'); await expect(page.locator(`[data-at="${i},0"]`)).toBeFocused();
      const bad = await page.evaluate(() => [...document.querySelectorAll('.jump-item')].flatMap(a => { const path = a.querySelector('path'), text = a.querySelector('text'), b = path.getBoundingClientRect(), out = [];
        if (b.left < 15.9 || b.top < 15.9 || b.right > innerWidth - 15.9 || b.bottom > innerHeight - 15.9) out.push(`${text.textContent}: edge`);
        if (text.querySelector('textPath') || text.getAttribute('transform')) out.push(`${text.textContent}: turned`);
        for (const line of text.querySelectorAll('tspan')) { const n = line.getNumberOfChars(), y = line.getStartPositionOfChar(0).y, size = parseFloat(getComputedStyle(line).fontSize);
          if (![line.getStartPositionOfChar(0).x, line.getEndPositionOfChar(n - 1).x].every(x => [y, y - size * .7].every(y => path.isPointInFill(new DOMPoint(x, y))))) out.push(`${line.textContent}: outside`); }
        return out; }));
      expect(bad, `${route} ${width}x${height} section ${i}`).toEqual([]);
    }
  }
});
