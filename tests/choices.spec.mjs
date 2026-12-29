import { test, expect } from '@playwright/test';
// The card that asks about the optional counts (website/src/ChoiceSlot.tsx, ChoiceCard.tsx). The other specs start with the
// question answered (landing.config.mjs); these start as a first visit. What is sent after each answer: event-count.spec.mjs.
test.use({ storageState: { cookies: [], origins: [] } });
const ready = page => expect(page.locator('nav.site-tabbar')).toBeAttached();
const answer = page => page.evaluate(() => JSON.parse(localStorage.getItem('variant-choices')));
const card = page => page.locator('.choice-card:not(.is-leaving)');
const hits = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

for (const [route, title, text, decline, accept, settings, privacy] of [
  ['/', 'Cookies on variant design', 'set no cookies', 'Decline', 'Accept', 'Cookie settings', '/privacy#choices'],
  ['/zh', 'variant design 的 Cookie', '不设置 Cookie', '拒绝', '接受', 'Cookie 设置', '/zh/privacy#choices'],
]) test(`the first visit to ${route} asks once, with two equal answers that both last`, async ({ page }) => {
  for (const [name, on] of [[decline, false], [accept, true]]) {
    await page.goto(route); await page.evaluate(() => localStorage.clear()); await page.reload(); await ready(page);
    const region = page.getByRole('region', { name: title }); await expect(region).toBeVisible();
    await expect(region).toContainText(text); await expect(region.getByRole('link')).toHaveAttribute('href', privacy);
    // Appearing takes no focus, and nothing is stored before an answer.
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true); expect(await answer(page)).toBeNull();
    const look = b => b.evaluate(e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return [Math.round(r.width), r.height, s.color, s.backgroundColor, s.borderTopColor, s.fontSize, s.fontWeight]; });
    await page.mouse.move(700, 5); await page.waitForTimeout(400); // past the hover's fade
    expect(await look(region.getByRole('button', { name: decline }))).toEqual(await look(region.getByRole('button', { name: accept })));
    await expect(region.getByRole('button', { name: settings })).toBeVisible();
    await region.getByRole('button', { name }).click(); await expect(page.locator('.choice-card')).toHaveCount(0);
    expect(await answer(page)).toEqual({ policy: 1, usage: on, marketing: on });
    await page.reload(); await ready(page); await page.waitForTimeout(2500); await expect(page.locator('.choice-card')).toHaveCount(0);
  }
  // An answer to an older policy is asked again.
  await page.evaluate(() => localStorage.setItem('variant-choices', JSON.stringify({ policy: 0, usage: true, marketing: true }))); await page.reload(); await expect(card(page)).toBeVisible();
});

test('settings work from the keyboard: a switch per category, Escape goes back, Save keeps it, the footer reopens it', async ({ page }) => {
  await page.goto('/privacy'); await ready(page); await expect(card(page)).toBeVisible();
  const sliders = card(page).getByRole('button', { name: 'Cookie settings' }), panel = page.getByRole('region', { name: 'Cookie settings' });
  const toggle = name => panel.getByRole('switch', { name });
  await sliders.focus(); await page.keyboard.press('Enter'); await expect(panel.getByRole('heading')).toBeFocused();
  await expect(toggle('Necessary')).toBeChecked(); await expect(toggle('Necessary')).toBeDisabled();
  await expect(toggle('Usage counts')).not.toBeChecked(); await expect(toggle('Marketing')).not.toBeChecked();
  await page.keyboard.press('Escape'); await expect(page.getByRole('region', { name: 'Cookies on variant design' })).toBeVisible(); await expect(sliders).toBeFocused(); expect(await answer(page)).toBeNull();
  await page.keyboard.press('Enter'); await expect(panel.getByRole('heading')).toBeFocused();
  await page.keyboard.press('Tab'); await expect(panel.getByRole('button', { name: 'Close settings' })).toBeFocused();
  await page.keyboard.press('Tab'); await expect(toggle('Usage counts')).toBeFocused(); await page.keyboard.press('Space'); await expect(toggle('Usage counts')).toBeChecked();
  await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await expect(panel.getByRole('button', { name: 'Save' })).toBeFocused(); await page.keyboard.press('Enter');
  await expect(page.locator('.choice-card')).toHaveCount(0); expect(await answer(page)).toEqual({ policy: 1, usage: true, marketing: false });
  // The footer opens it as it was saved; Escape changes nothing and gives the focus back.
  const footer = page.locator('.site-footer').getByRole('button', { name: 'Cookie settings' });
  await footer.click(); await expect(toggle('Usage counts')).toBeChecked(); await expect(toggle('Marketing')).not.toBeChecked();
  // The words of a row answer as the switch does.
  const words = await panel.getByText('How often our sponsorship links').boundingBox(); await page.mouse.click(words.x + 20, words.y + 8); await expect(toggle('Marketing')).toBeChecked();
  await page.keyboard.press('Escape'); await expect(page.locator('.choice-card')).toHaveCount(0); await expect(footer).toBeFocused();
  expect(await answer(page)).toEqual({ policy: 1, usage: true, marketing: false });
});

for (const signal of ['globalPrivacyControl', 'doNotTrack']) test(`${signal} is a decline: no card, and the optional switches stay off`, async ({ page }) => {
  await page.addInitScript(name => Object.defineProperty(Navigator.prototype, name, { get: () => name === 'doNotTrack' ? '1' : true, configurable: true }), signal);
  await page.goto('/zh/privacy'); await ready(page); await page.waitForTimeout(2500); await expect(page.locator('.choice-card')).toHaveCount(0);
  await page.locator('.site-footer').getByRole('button', { name: 'Cookie 设置' }).click(); const panel = page.getByRole('region', { name: 'Cookie 设置' });
  await expect(panel).toContainText('Do Not Track'); for (const s of await panel.getByRole('switch').all()) await expect(s).toBeDisabled();
  await expect(panel.getByRole('switch', { checked: true })).toHaveCount(1);
  await panel.getByRole('button', { name: '保存' }).click(); await expect(page.locator('.choice-card')).toHaveCount(0); expect(await answer(page)).toBeNull();
});

for (const [width, height] of [[1440, 900], [801, 700], [651, 700], [390, 844], [320, 568], [844, 390]]) test(`at ${width}x${height} the card clears the Jump and Feedback buttons, the tab bar and the search field, stays in the window and shifts nothing`, async ({ page }) => {
  await page.addInitScript(() => { window.shift = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.shift += e.value; })).observe({ type: 'layout-shift', buffered: true }); });
  for (const route of ['/zh', '/privacy']) {
    const at = `${route} ${width}x${height}`; await page.setViewportSize({ width, height }); await page.goto(route); await ready(page); await expect(card(page), at).toBeVisible(); await page.waitForTimeout(500);
    expect(await page.evaluate(() => window.shift), `${at}: layout shift`).toBeLessThan(.01);
    const clear = async face => {
      const box = await card(page).boundingBox();
      expect(box.x >= 0 && box.y >= 0 && box.x + box.width <= width && box.y + box.height <= height, `${at} ${face}: inside the window ${JSON.stringify(box)}`).toBe(true);
      for (const other of ['.site-jump', '.site-feedback-button', '.site-tabbar', '.insp-search-open']) {
        const b = await page.locator(other).first().boundingBox({ timeout: 500 }).catch(() => null); if (!b || b.y > height) continue;
        if (other === '.insp-search-open' && !await page.locator('.search-dock').count()) continue;
        expect(hits(box, b), `${at} ${face}: over ${other}`).toBe(false); expect(b.y, `${at} ${face}: ${other} on screen`).toBeGreaterThanOrEqual(0);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), at).toBe(true);
    };
    if (width === 1440) expect(await card(page).boundingBox(), 'bottom left').toMatchObject({ x: 24, width: 400 });
    await clear('question'); await card(page).locator('.choice-sliders').click(); await expect(page.locator('.choice-card ul')).toBeVisible(); await page.waitForTimeout(100); await clear('settings');
  }
});

test('reduced motion shows the card in place, and the full-screen tools do not ask', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' }), page = await context.newPage(); await page.goto('/privacy'); await expect(card(page)).toBeVisible();
  expect(await card(page).evaluate(e => getComputedStyle(e).animationName)).toBe('none');
  await page.goto('/lab/canvas'); await page.waitForTimeout(3000); await expect(page.locator('.choice-card')).toHaveCount(0); await context.close();
});
