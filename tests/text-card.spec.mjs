// The text card (RFC-008 §8, 2026-12-04): a site that publishes no share image shows its name, focus, domain and the colours our
// screening measured, never an image of the site, on a collection page and its detail page. The feed sets its note
// large instead, so the name appears once (2026-12-25).
import { test, expect } from '@playwright/test';
import { readLibrary } from '../website/scripts/inspiration-split.mjs';

const { items, previews } = readLibrary();
const painted = items.filter(i => Array.isArray(i.palette) && !previews[i.id]).sort((a, b) => b.addedAt.localeCompare(a.addedAt));
const site = painted[0];
const host = url => new URL(url).hostname.replace(/^www\./, '');
const views = [{ width: 1440, height: 900 }, { width: 390, height: 844 }].flatMap(viewport => ['light', 'dark'].map(colorScheme => ({ viewport, colorScheme })));

// What a text card shows, as the page draws it.
const read = card => card.evaluate(el => {
  const name = el.querySelector('b'), cs = getComputedStyle(name), box = el.getBoundingClientRect();
  return { name: name.textContent, font: cs.fontFamily, ink: cs.color, ground: getComputedStyle(el).backgroundColor, tag: el.querySelector('.insp-thumb-tag').textContent,
    swatches: [...el.querySelectorAll('.insp-swatches li')].map(li => getComputedStyle(li).backgroundColor), images: el.querySelectorAll('img,picture,video,canvas').length,
    inside: [...el.querySelectorAll('.insp-text-body > *, .insp-swatches')].every(c => { const r = c.getBoundingClientRect(); return r.height === 0 || (r.left >= box.left - 1 && r.right <= box.right + 1 && r.bottom <= box.bottom + 1); }) };
});
const rgb = h => `rgb(${[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(', ')})`;

// The prerendered card is replaced when React takes over the page; a style read on the old node comes back empty.
const hydrated = page => page.waitForFunction(() => document.querySelector('nav.site-tabbar'));
test.describe('text card', () => {
  test.skip(!site, 'no site with measured colours in the library yet');
  for (const { viewport, colorScheme } of views) {
    test(`home, section and detail at ${viewport.width} ${colorScheme}`, async ({ browser }, info) => {
      const context = await browser.newContext({ viewport, colorScheme, serviceWorkers: 'block' }), page = await context.newPage();
      const thirdParty = [];
      page.on('request', r => { if (r.resourceType() === 'image' && !new URL(r.url()).host.startsWith('127.0.0.1')) thirdParty.push(r.url()); });
      for (const path of ['/zh?sort=added', '/zh/browse/web?sort=added']) {
        await page.goto(path);
        const card = page.locator(`.insp-card:has(a[href="/zh/inspiration/${site.id}"])`);
        // The feed hydrates and may redraw its cards once, so the scroll is retried until the card holds still in view. Newer
        // entries can push the site past the first batch of cards, so "load more" is pressed until its card is in the feed, and past the
        // cards of a page (2026-12-12), so once a page is fully loaded the next page is opened.
        await expect(async () => {
          if (!await card.count()) {
            if (await page.locator('.insp-more button').count()) await page.locator('.insp-more button').click({ timeout: 1000 }).catch(() => {});
            else await page.getByRole('button', { name: '下一页' }).click({ timeout: 1000 }).catch(() => {});
          }
          await card.scrollIntoViewIfNeeded({ timeout: 2000 }); await expect(card).toBeInViewport({ timeout: 1000 });
        }).toPass();
        const say = card.locator('.insp-say');
        await expect(say).not.toBeEmpty(); expect(await say.evaluate(e => getComputedStyle(e).fontFamily), 'the display serif').toMatch(/Newsreader/);
        await expect(card.locator('b')).toHaveText([site.name]); await expect(card.locator('.insp-line, .insp-thumb, img, video')).toHaveCount(0);
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        await info.attach(`${path.replace(/\W+/g, '-')}-${viewport.width}-${colorScheme}`, { body: await card.screenshot(), contentType: 'image/png' });
      }
      await page.goto(`/zh/inspiration/${site.id}`); await hydrated(page);
      const shot = page.locator('.insp-detail-media figure.insp-text-shot');
      await expect(shot.locator('div.insp-thumb-text b')).toHaveText(site.name);
      await expect(shot.locator('.insp-swatches')).toHaveAttribute('aria-label', '主要颜色');
      await expect(shot.locator('.insp-swatches code')).toHaveText(site.palette);
      await expect(page.locator('.insp-caption')).toContainText('不展示原站的任何图片');
      await expect(page.locator('.insp-detail-media img')).toHaveCount(0);
      const seen = await read(shot.locator('div.insp-thumb-text'));
      expect(seen.name).toBe(site.name); expect(seen.font, 'the display serif').toMatch(/Newsreader/); expect(seen.tag).toContain(host(site.url)); expect(seen.swatches).toEqual(site.palette.map(rgb)); expect(seen.images).toBe(0); expect(seen.ink).not.toBe(seen.ground); expect(seen.inside).toBe(true);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await info.attach(`detail-${viewport.width}-${colorScheme}`, { body: await shot.screenshot(), contentType: 'image/png' });
      await page.goto(`/inspiration/${site.id}`);
      await expect(page.locator('.insp-caption')).toContainText('no image from the site is shown');
      expect(thirdParty.filter(u => u.includes(host(site.url))), 'nothing is loaded from the site itself').toEqual([]);
      await context.close();
    });
  }
});

// On a collection page the note itself stands where the picture would be, once. Lovable publishes no share image.
test('a collection page shows the note of a site without a share image in place of its picture', async ({ page }) => {
  test.skip(previews.lovable, 'lovable has a share image again');
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/zh/collections/ai-product-websites');
    const card = page.locator('a.collection-card[href="/zh/inspiration/lovable"]');
    await expect(async () => { await card.scrollIntoViewIfNeeded({ timeout: 2000 }); await expect(card).toBeInViewport({ timeout: 1000 }); }).toPass();
    await expect(card.locator('b')).toHaveText('Lovable');
    await expect(card.locator('.collection-say')).toHaveText(/\S{4}/); await expect(card.locator('.collection-note,.collection-cover,img')).toHaveCount(0);
  }
  await page.goto('/zh/inspiration/aesop'); await hydrated(page);
  await expect(page.locator('.insp-text-shot div.insp-thumb-text b')).toHaveText('Aesop');
  await expect(page.locator('.insp-caption')).toContainText('这里只用文字代替');
});
