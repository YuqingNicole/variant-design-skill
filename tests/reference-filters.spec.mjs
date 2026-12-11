import { test, expect } from '@playwright/test';
// The feed's filter panel (website/src/FilterPanel.tsx, matching in website/src/filter-match.ts) and its values in ⌘K.
const pixel=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=','base64');
const hydrated=page=>page.waitForFunction(()=>Object.keys(document.getElementById('root')).some(k=>k.startsWith('__reactContainer')));
test.beforeEach(async({page})=>{
 await page.route(/https:\/\//,r=>r.request().resourceType()==='image'?r.fulfill({contentType:'image/png',body:pixel}):r.abort());
 await page.route(/\/_vercel\/image\?/,r=>r.fulfill({contentType:'image/png',body:pixel}));
});
const panelChunk=path=>/\/assets\/FilterPanel-[\w-]{8}\.js$/.test(path);
const number=async locator=>Number((await locator.textContent()).match(/\d+/)[0]);

test('the panel loads on first open, counts each value, narrows across groups and widens within one, and keeps the choice in the address',async({page})=>{
 const fetched=[];page.on('request',r=>{if(panelChunk(new URL(r.url()).pathname))fetched.push(r.url())});
 await page.setViewportSize({width:1280,height:900});await page.goto('/zh');await hydrated(page);
 await page.waitForTimeout(300);expect(fetched,'the panel waits for the button').toEqual([]);
 const open=page.locator('.insp-filter-open');await expect(open).toHaveAccessibleName('筛选');await expect(open).toHaveAttribute('aria-expanded','false');
 await open.click();
 const panel=page.locator('#filter-panel').getByRole('region',{name:'筛选'});await expect(panel).toBeVisible();
 await expect(open).toHaveAttribute('aria-expanded','true');expect(fetched).toHaveLength(1);
 await expect(panel.getByRole('heading',{name:'筛选'})).toBeFocused();
 for(const name of ['形式','行业','风格','色调','画面','来源'])await expect(panel.getByRole('group',{name,exact:true})).toBeVisible();
 // Choosing a value: its count is what the feed then shows, the URL carries it, and the chip names group and value.
 const tone=panel.getByRole('group',{name:'色调',exact:true}),light=tone.getByRole('button',{name:/^浅色/});
 const lightCount=await number(light.locator('small'));expect(lightCount).toBeGreaterThan(20);
 await light.click();await expect(light).toHaveAttribute('aria-pressed','true');
 await expect(page).toHaveURL(/[?&]f=tone%3Alight(&|$)|[?&]f=tone:light(&|$)/);
 await expect(page.getByRole('button',{name:'去掉筛选：色调 · 浅色'})).toBeVisible();
 await expect(panel.locator('.filter-panel-foot button')).toHaveText(`查看 ${lightCount} 条`);
 // A second value in the same group widens; a value in another group narrows.
 const dark=tone.getByRole('button',{name:/^深色/}),darkCount=await number(dark.locator('small'));
 await dark.click();await expect(panel.locator('.filter-panel-foot button')).toHaveText(`查看 ${lightCount+darkCount} 条`);
 const image=panel.getByRole('group',{name:'形式',exact:true}).getByRole('button',{name:/^图片/}),imageCount=await number(image.locator('small'));
 expect(imageCount).toBeLessThan(lightCount+darkCount);
 await image.click();await expect(panel.locator('.filter-panel-foot button')).toHaveText(`查看 ${imageCount} 条`);
 // A shared link restores the panel's choice without opening it; Escape closes the panel and gives focus back.
 await page.keyboard.press('Escape');await expect(panel).toHaveCount(0);await expect(open).toBeFocused();
 await expect(open).toHaveAccessibleName('筛选 已选 3 个');
 await page.reload();await hydrated(page);
 await expect(page.locator('.filter-chips button')).toHaveCount(4);// three chips and "clear"
 await page.getByRole('button',{name:'清除筛选'}).click();await expect(page.locator('.filter-chips button')).toHaveCount(0);
 await expect(page).not.toHaveURL(/[?&]f=/);
});

test('a link with an unknown or malformed filter is ignored, and Videos has no filter button',async({page})=>{
 await page.goto('/zh?f=tone:constructor,nonsense,format:image');await hydrated(page);
 await expect(page.locator('.filter-chips button')).toHaveCount(1);
 await expect(page.getByRole('button',{name:'去掉筛选：形式 · 图片'})).toBeVisible();
 await page.goto('/zh/browse/videos');await hydrated(page);
 await expect(page.getByRole('button',{name:'筛选',exact:true})).toHaveCount(0);
});

test('on a phone the panel is a full-screen sheet with 44px targets and a results button that closes it',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/zh');await hydrated(page);
 const open=page.getByRole('button',{name:'筛选',exact:true});await expect(open).toBeVisible();
 const bar=await open.boundingBox();expect(bar.height).toBeGreaterThanOrEqual(44);
 await open.click();
 const panel=page.locator('#filter-panel .filter-panel');await expect(panel).toBeVisible();
 const box=await panel.boundingBox();expect(box.x).toBe(0);expect(box.width).toBe(390);
 const value=panel.getByRole('group',{name:'色调',exact:true}).getByRole('button').first();
 expect((await value.boundingBox()).height).toBeGreaterThanOrEqual(44);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
 await value.click();
 const results=panel.locator('.filter-panel-foot button');await expect(results).toBeVisible();await expect(results).toHaveText(/^查看 \d+ 条$/);
 await results.click();await expect(panel).toHaveCount(0);await expect(page.locator('.filter-chips button')).toHaveCount(1);
});

test('⌘K finds a filter value by name and opens the filtered feed',async({page})=>{
 await page.goto('/zh');await hydrated(page);await page.keyboard.press('ControlOrMeta+k');
 const dialog=page.getByRole('dialog',{name:'搜索全站'});await dialog.getByRole('combobox').fill('浅色');
 const group=dialog.getByRole('group',{name:'筛选标签'});await expect(group).toBeVisible();
 const option=group.getByRole('option',{name:/浅色/}).first();await expect(option).toHaveAttribute('href',/^\/zh\?f=tone(%3A|:)light$/);
 await expect(option).toContainText(/色调 · \d+ 条素材/);
 await option.click();await expect(page).toHaveURL(/\/zh\?f=tone(%3A|:)light$/);
 await expect(page.getByRole('button',{name:'去掉筛选：色调 · 浅色'})).toBeVisible();
 // English finds the English label.
 await page.goto('/');await hydrated(page);await page.keyboard.press('ControlOrMeta+k');
 await page.getByRole('dialog').getByRole('combobox').fill('pricing table');
 await expect(page.getByRole('group',{name:'Filters'}).getByRole('option',{name:/Pricing table/})).toHaveAttribute('href',/^\/\?f=patterns(%3A|:)pricing-table$/);
});
