import { test, expect } from '@playwright/test';
// How the site answers and moves (docs/design-system.md §6, website/src/motion.css).
const ready = page => page.waitForFunction(() => document.querySelector('nav.site-tabbar'));

test('one line under the filter tabs travels to the chosen tab', async ({ page }) => {
  await page.goto('/browse/design-motion'); await ready(page);
  const at = () => page.locator('.insp-types').evaluate(row => { const chosen = row.querySelector('[aria-pressed=true]'); return [parseFloat(getComputedStyle(row, '::after').left), chosen.offsetLeft]; });
  const [from] = await at(), tab = page.locator('.insp-types button').nth(2);
  // Hold the transition half way: the line is then between the two tabs, not on either.
  // Click and hold in one step inside the page: on a slow machine the transition can end before a second call arrives.
  const middle = await tab.evaluate(async button => { button.click(); let move; for (let frame = 0; frame < 30 && !move; frame++) { move = document.getAnimations().find(a => a.transitionProperty === 'left' && a.effect.pseudoElement === '::after'); if (!move) await new Promise(requestAnimationFrame); } if (!move) return null; move.pause(); move.currentTime = 60; const left = parseFloat(getComputedStyle(document.querySelector('.insp-types'), '::after').left); move.finish(); return left; });
  await expect(tab).toHaveAttribute('aria-pressed', 'true');
  const [to, chosen] = await at(); expect(Math.abs(to - chosen)).toBeLessThan(1.5); expect(to).toBeGreaterThan(from);
  expect(middle).toBeGreaterThan(from); expect(middle).toBeLessThan(to);
});

test('a closed overlay leaves as an inert copy, focus is back at once, and reduced motion skips the copy', async ({ page, browser }) => {
  // Collect what React's own overlays leave behind; the copy lives 200ms, too short to look for it from here.
  const watch = () => { window.left = []; new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => { if (n.classList?.contains('is-leaving')) window.left.push([n.inert, n.getAttribute('aria-hidden'), n.querySelectorAll('[id],[role=dialog]').length + (n.id || n.getAttribute('role') ? 1 : 0)]); }))).observe(document, { childList: true, subtree: true }); };
  await page.addInitScript(watch); await page.goto('/zh'); await ready(page);
  const button = page.getByRole('button', { name: '搜索全站' }); await button.click(); await expect(page.getByRole('dialog')).toBeVisible(); await expect(page.getByRole('combobox', { name: '搜索全站' })).toBeFocused();
  await page.keyboard.press('Escape'); await expect(button).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.left)).toEqual([[true, 'true', 0]]);
  await expect(page.locator('.gs-layer')).toHaveCount(0);
  const calm = await browser.newContext({ reducedMotion: 'reduce' }), q = await calm.newPage(); await q.addInitScript(watch); await q.goto('/zh'); await ready(q);
  await q.getByRole('button', { name: '搜索全站' }).click(); await expect(q.getByRole('combobox', { name: '搜索全站' })).toBeFocused(); await q.keyboard.press('Escape');
  await expect(q.locator('.gs-layer')).toHaveCount(0); expect(await q.evaluate(() => window.left)).toEqual([]); await calm.close();
});

test('a picture shown before the scripts arrive does not fade a second time when React takes the page over', async ({ page }) => {
  // The covers may be missing here (docs/covers.md), so the pictures are our own fixture.
  await page.route(u => u.pathname.startsWith('/covers/') || u.hostname !== '127.0.0.1', route => route.request().resourceType() === 'image' ? route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400"><rect width="640" height="400"/></svg>' }) : route.abort());
  let release; const held = new Promise(r => { release = r; });
  await page.route('**/assets/*.js', async route => { await held; await route.continue(); });
  await page.goto('/zh/collections/pricing-pages', { waitUntil: 'commit' });
  const first = page.locator('.collection-cover img').first(); await expect(first).toHaveAttribute('data-in', ''); await first.evaluate(i => { window.old = i; });
  release(); await ready(page); await page.waitForFunction(() => !window.old.isConnected);
  await expect(first).toHaveAttribute('data-in', '0'); expect(await first.evaluate(i => i.getAnimations().length)).toBe(0);
});

test('on a phone everything answers a press, nothing flashes grey, and small links answer in 44px', async ({ browser }) => {
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), page = await phone.newPage();
  await page.goto('/zh/docs/install'); await ready(page);
  const cdp = await phone.newCDPSession(page); await cdp.send('DOM.enable'); await cdp.send('CSS.enable'); const { root } = await cdp.send('DOM.getDocument');
  for (const selector of ['.site-wordmark', '.site-connect', '.site-tabbar a', 'summary', '.site-footer-groups a']) {
    const look = () => page.locator(selector).first().evaluate(e => { const s = getComputedStyle(e); return { opacity: s.opacity, scale: s.scale, tap: s.webkitTapHighlightColor }; });
    const rest = await look(), { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector });
    await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['active'] });
    await expect.poll(async () => { const s = await look(); return s.opacity !== rest.opacity || s.scale !== rest.scale; }, selector).toBe(true);
    await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] }); expect(rest.tap, selector).toBe('rgba(0, 0, 0, 0)');
  }
  // 21px above and below the wordmark's middle is still the wordmark.
  expect(await page.locator('.site-wordmark').first().evaluate(e => { const b = e.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2; return [-21, 21].map(d => e.contains(document.elementFromPoint(x, y + d))); })).toEqual([true, true]);
  // Footer links are 44px tall and touch each other: the last pixels of one must not belong to the next.
  expect(await page.locator('.site-footer-groups nav').first().evaluate(nav => { const [a, b] = nav.querySelectorAll('a'); a.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = a.getBoundingClientRect(); return a.contains(document.elementFromPoint(r.left + 8, r.bottom - 3)) && b.getBoundingClientRect().top >= r.bottom - 1; })).toBe(true);
  await phone.close();
});

test('text tabs dim without shrinking, and reduced motion presses without scale', async ({ browser }) => {
  for (const reducedMotion of ['no-preference', 'reduce']) {
    const context = await browser.newContext({ reducedMotion }), page = await context.newPage(); await page.goto('/browse/design-motion'); await ready(page);
    const cdp = await context.newCDPSession(page); await cdp.send('DOM.enable'); await cdp.send('CSS.enable'); const { root } = await cdp.send('DOM.getDocument');
    const pressed = async selector => { const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector }); await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: ['active'] }); return () => page.locator(selector).first().evaluate(e => [getComputedStyle(e).scale, getComputedStyle(e).opacity]); };
    await expect.poll(await pressed('.insp-types button')).toEqual(['none', reducedMotion === 'reduce' ? '0.6' : '0.5']);
    await expect.poll(await pressed('.site-connect')).toEqual(reducedMotion === 'reduce' ? ['none', '0.6'] : ['0.97', '1']);
    await context.close();
  }
});

test('while a closed filter panel fades out, J already opens Quick jump', async ({ page }) => {
  await page.goto('/zh'); await ready(page);
  await page.locator('.insp-filter-open').click(); await expect(page.locator('.filter-panel')).toBeVisible();
  // A copy that stays, so the check does not depend on the 200ms.
  await page.locator('.filter-panel-close').click();
  await page.evaluate(() => { const copy = document.createElement('section'); copy.className = 'filter-panel is-leaving'; document.body.append(copy); });
  await page.keyboard.press('j'); await expect(page.getByRole('dialog')).toBeVisible();
});
