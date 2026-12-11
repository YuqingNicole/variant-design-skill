import { test, expect } from '@playwright/test';
import fs from 'node:fs';
// Site-wide search (website/src/GlobalSearch.tsx, SiteChrome.tsx SearchButton, matching in website/src/global-search.ts).
const source=fs.readFileSync(new URL('../website/src/inspiration-data.ts',import.meta.url),'utf8'),from=source.indexOf('[',source.indexOf('export const inspirationItems = '));
const items=JSON.parse(source.slice(from,source.indexOf('\n];',from)+2));
const post=items.find(i=>i.post?.handle&&!i.translations?.en);
const pixel=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=','base64');
const hydrated=page=>page.waitForFunction(()=>Object.keys(document.getElementById('root')).some(k=>k.startsWith('__reactContainer')));
test.beforeEach(async({page})=>{
 await page.route(/https:\/\//,r=>r.request().resourceType()==='image'?r.fulfill({contentType:'image/png',body:pixel}):r.abort());
 await page.route(/\/_vercel\/image\?/,r=>r.fulfill({contentType:'image/png',body:pixel}));
});
const searchChunk=path=>/\/assets\/search-[\w-]{8}\.js$/.test(path);

test('the header search opens with ⌘K / Ctrl+K, finds references by name and maker, moves with the arrows and opens with Enter',async({page})=>{
 const fetched=[];page.on('request',r=>{if(searchChunk(new URL(r.url()).pathname))fetched.push(r.url())});
 await page.goto('/zh');await hydrated(page);
 await page.waitForTimeout(300);expect(fetched,'the index waits for the search to open').toEqual([]);
 const button=page.getByRole('button',{name:'搜索全站'});await expect(button).toBeVisible();await expect(button).toHaveAttribute('aria-haspopup','dialog');
 await page.keyboard.press('ControlOrMeta+k');
 const dialog=page.getByRole('dialog',{name:'搜索全站'}),field=dialog.getByRole('combobox');
 await expect(dialog).toBeVisible();await expect(field).toBeFocused();expect(fetched).toHaveLength(1);
 await expect(dialog).toContainText('试试搜索');
 await field.fill('linear');
 const options=dialog.getByRole('option');
 await expect(options.first()).toContainText('Linear');await expect(options.first()).toHaveAttribute('aria-selected','true');
 await expect(dialog.getByRole('group',{name:'网站'})).toBeVisible();
 await expect(field).toHaveAttribute('aria-activedescendant',await options.first().getAttribute('id'));
 await page.keyboard.press('ArrowDown');await expect(options.nth(1)).toHaveAttribute('aria-selected','true');
 await page.keyboard.press('ArrowUp');await page.keyboard.press('Enter');
 await expect(page).toHaveURL(/\/zh\/inspiration\/linear$/);
 // A maker's handle finds their post.
 await page.goto('/zh');await hydrated(page);await page.getByRole('button',{name:'搜索全站'}).click();
 await dialog.getByRole('combobox').fill('@'+post.post.handle);
 await expect(dialog.getByRole('option').filter({hasText:post.name}).first()).toBeVisible();
});

test('guides and articles come back as their own group, and a result is a link to the page',async({page})=>{
 await page.goto('/zh/docs');await hydrated(page);
 await page.keyboard.press('/');// a page without its own search field gives / to the site search
 const dialog=page.getByRole('dialog',{name:'搜索全站'});await expect(dialog).toBeVisible();
 await dialog.getByRole('combobox').fill('撤回');
 const group=dialog.getByRole('group',{name:'指南与文章'});await expect(group).toBeVisible();
 const link=group.getByRole('option',{name:/怎么撤回 AI 对设计的修改/});await expect(link).toHaveAttribute('href',/^\/zh\/guides\/undo-ai-design-changes/);
 await link.click();await expect(page).toHaveURL(/\/zh\/guides\/undo-ai-design-changes/);
 // English page, English query, the same guide.
 await page.goto('/docs');await hydrated(page);await page.keyboard.press('ControlOrMeta+k');
 await page.getByRole('dialog').getByRole('combobox').fill('undo snapshot');
 await expect(page.getByRole('group',{name:'Guides and articles'}).getByRole('option',{name:/undo/i}).first()).toBeVisible();
});

test('no match says so, Escape closes and gives focus back, and the home keeps / for its own feed field',async({page})=>{
 await page.goto('/zh');await hydrated(page);
 const button=page.getByRole('button',{name:'搜索全站'});await button.click();
 const dialog=page.getByRole('dialog',{name:'搜索全站'});
 await dialog.getByRole('combobox').fill('zzqxv 不存在');
 await expect(dialog.getByRole('status')).toHaveText('没有找到相关的素材或文章');
 await expect(dialog).toContainText('换个更短的词');await expect(dialog.getByRole('option')).toHaveCount(0);
 await expect(dialog.getByRole('combobox')).toHaveAttribute('aria-expanded','false');
 await page.keyboard.press('Escape');await expect(dialog).toHaveCount(0);await expect(button).toBeFocused();
 await page.locator('h1').click();
 await expect(async()=>{await page.keyboard.press('/');await expect(page.locator('.insp-search input')).toBeFocused({timeout:500})}).toPass();
 await expect(dialog).toHaveCount(0);
});

test('on a phone the search is a 44px icon in the header and opens over the whole screen',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/zh');await hydrated(page);
 const button=page.getByRole('button',{name:'搜索全站'}),box=await button.boundingBox();
 expect(box.width).toBeGreaterThanOrEqual(44);expect(box.height).toBeGreaterThanOrEqual(44);
 await button.click();
 const panel=page.locator('.gs-panel');await expect(panel).toBeVisible();await panel.evaluate(e=>Promise.all(e.getAnimations().map(a=>a.finished)));
 const size=await panel.boundingBox();expect(Math.round(size.width)).toBe(390);expect(Math.round(size.height)).toBe(844);
 await panel.getByRole('combobox').fill('深色');await expect(panel.getByRole('option').first()).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
 await page.getByRole('button',{name:'关闭'}).click();await expect(panel).toHaveCount(0);
});
