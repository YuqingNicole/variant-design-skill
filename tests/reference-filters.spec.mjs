import { test, expect } from '@playwright/test';
// The feed's filter panel (website/src/FilterPanel.tsx, matching in website/src/filter-match.ts) and its values in ⌘K.
const pixel=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=','base64');
const hydrated=page=>page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));
test.beforeEach(async({page})=>{
 await page.route(/https:\/\//,r=>r.request().resourceType()==='image'?r.fulfill({contentType:'image/png',body:pixel}):r.abort());
 await page.route(/\/covers\/[\w.-]+\.webp$/,r=>r.fulfill({contentType:'image/png',body:pixel}));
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

test('a link with an unknown or malformed filter is ignored',async({page})=>{
 await page.goto('/zh?f=tone:constructor,nonsense,format:image');await hydrated(page);
 await expect(page.locator('.filter-chips button')).toHaveCount(1);
 await expect(page.getByRole('button',{name:'去掉筛选：形式 · 图片'})).toBeVisible();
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

// The panel used to push the works off a desktop's first screen (docs/design-system.md 12.41): it is a column beside them now.
test('on a desktop the panel stands beside the works, keeps its place while they scroll, and closing it gives the width back',async({page})=>{
 const look=()=>page.evaluate(()=>{const b=e=>e.getBoundingClientRect(),p=document.querySelector('#filter-panel'),cards=[...document.querySelectorAll('.insp-feed>li')].slice(0,6).map(b);
  return {panel:p&&{right:b(p).right,top:b(p).top,bottom:b(p).bottom,width:b(p).width},bar:b(document.querySelector('.insp-bar')).bottom,first:{left:cards[0].left,top:cards[0].top},widths:new Set(cards.map(c=>Math.round(c.width))).size,columns:new Set(cards.map(c=>Math.round(c.left))).size,wide:document.documentElement.scrollWidth-document.documentElement.clientWidth}});
 for(const [width,route,columns] of [[1440,'/zh/browse/web',3],[1024,'/browse/design-motion',2]]){
  await page.setViewportSize({width,height:900});await page.goto(route);await hydrated(page);const before=await look(),open=page.locator('.insp-filter-open');
  await open.click();await expect(page.locator('#filter-panel')).toBeVisible();const s=await look();
  expect(s.first.left,`${width}: beside`).toBeGreaterThan(s.panel.right);expect(Math.abs(s.first.top-before.first.top),`${width}: the works stay where they were`).toBeLessThanOrEqual(1);
  expect([s.widths,s.columns,s.wide],`${width}`).toEqual([1,columns,0]);
  await page.evaluate(()=>scrollTo({top:1200,behavior:'instant'}));await expect.poll(async()=>(await look()).panel.top,`${width}: under the bar`).toBeGreaterThanOrEqual((await look()).bar);expect((await look()).panel.bottom).toBeLessThanOrEqual(900);
  // The last group is reached by scrolling the column, not the page.
  const y=await page.evaluate(()=>scrollY);await page.locator('.filter-values').last().scrollIntoViewIfNeeded();await expect(page.locator('.filter-values').last()).toBeInViewport();expect(await page.evaluate(()=>scrollY)).toBe(y);
  await page.keyboard.press('Escape');await expect(page.locator('#filter-panel')).toHaveCount(0);expect((await look()).first.left).toBe(before.first.left);
 }
 // Few results: nothing beside the long column is spread out.
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh/browse/web?f=industry:fintech');await hydrated(page);await page.locator('.insp-filter-open').click();await expect(page.locator('#filter-panel')).toBeVisible();
 expect(await page.evaluate(()=>document.querySelector('.insp-feed').getBoundingClientRect().top-document.querySelector('.filter-chips').getBoundingClientRect().bottom)).toBeLessThanOrEqual(24);
});
