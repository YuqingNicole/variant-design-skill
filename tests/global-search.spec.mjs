import { test, expect } from '@playwright/test';
import fs from 'node:fs';
// Site-wide search (website/src/GlobalSearch.tsx, SiteChrome.tsx SearchButton, matching in website/src/global-search.ts).
const source=fs.readFileSync(new URL('../website/src/inspiration-data.ts',import.meta.url),'utf8'),from=source.indexOf('[',source.indexOf('export const inspirationItems = '));
const items=JSON.parse(source.slice(from,source.indexOf('\n];',from)+2));
const post=items.find(i=>i.post?.handle&&!i.translations?.en);
const {titleZh}=await (await import('../website/scripts/ts-module.mjs')).importTs(new URL('../website/src/title-zh.ts',import.meta.url).pathname);
const pixel=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=','base64');
const hydrated=page=>page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));
test.beforeEach(async({page})=>{
 await page.route(/https:\/\//,r=>r.request().resourceType()==='image'?r.fulfill({contentType:'image/png',body:pixel}):r.abort());
 await page.route(/\/covers\/[\w.-]+\.webp$/,r=>r.fulfill({contentType:'image/png',body:pixel}));
});
// The files of a language's search index, in the order they are asked for: the names, then the notes and articles.
const searchFile=url=>/\/assets\/library-[\w-]+\/(\w+\/search\/[\w-]+)\.json$/.exec(new URL(url).pathname)?.[1];
const watchIndex=page=>{const asked=[];page.on('request',r=>{const name=searchFile(r.url());if(name)asked.push(name)});return asked};
// Holds the notes back until told, as a slow network does.
const holdNotes=async page=>{let go;const held=new Promise(done=>{go=done});await page.route(/\/search\/(notes-[\w-]+|articles)\.json$/,async r=>{await held;await r.continue()});return go};
const inOrder=(asked,lang)=>{expect(asked[0],'the small file first').toBe(lang+'/search/names');expect(asked.slice(1)).toContain(lang+'/search/notes-web');expect(asked.slice(1)).toContain(lang+'/search/articles');
 expect(asked.filter(a=>!a.startsWith(lang+'/')),'the other language is never asked for').toEqual([]);expect(new Set(asked).size,'nothing is fetched twice').toBe(asked.length)};
const settled=dialog=>expect(dialog.locator('.gs-body')).toHaveAttribute('aria-busy','false');

test('the header search opens with ⌘K / Ctrl+K, finds references by name and maker, moves with the arrows and opens with Enter',async({page})=>{
 const fetched=watchIndex(page);
 await page.goto('/zh');await hydrated(page);
 await page.waitForTimeout(300);expect(fetched,'the index waits for the search to open').toEqual([]);
 const button=page.getByRole('button',{name:'搜索全站'});await expect(button).toBeVisible();await expect(button).toHaveAttribute('aria-haspopup','dialog');
 await page.keyboard.press('ControlOrMeta+k');
 const dialog=page.getByRole('dialog',{name:'搜索全站'}),field=dialog.getByRole('combobox');
 await expect(dialog).toBeVisible();await expect(field).toBeFocused();await settled(dialog);inOrder(fetched,'zh');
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
 await settled(dialog);await dialog.getByRole('combobox').fill('@'+post.post.handle);
 await expect(dialog.getByRole('option').filter({hasText:titleZh[post.id]??post.name}).first()).toBeVisible();
});

test('guides and articles come back as their own group, and a result is a link to the page',async({page})=>{
 await page.goto('/zh/docs');await hydrated(page);
 await page.keyboard.press('/');// a page without its own search field gives / to the site search
 const dialog=page.getByRole('dialog',{name:'搜索全站'});await expect(dialog).toBeVisible();
 await settled(dialog);await dialog.getByRole('combobox').fill('撤回');
 const group=dialog.getByRole('group',{name:'指南与文章'});await expect(group).toBeVisible();
 const link=group.getByRole('option',{name:/怎么撤回 AI 对设计的修改/});await expect(link).toHaveAttribute('href',/^\/zh\/guides\/undo-ai-design-changes/);
 await link.click();await expect(page).toHaveURL(/\/zh\/guides\/undo-ai-design-changes/);
 // English page, English query, the same guide.
 await page.goto('/docs');await hydrated(page);await page.keyboard.press('ControlOrMeta+k');
 await settled(page.getByRole('dialog'));await page.getByRole('dialog').getByRole('combobox').fill('undo snapshot');
 await expect(page.getByRole('group',{name:'Guides and articles'}).getByRole('option',{name:/undo/i}).first()).toBeVisible();
});

test('no match says so, Escape closes and gives focus back, and the home keeps / for its own feed field',async({page})=>{
 await page.goto('/zh');await hydrated(page);
 const button=page.getByRole('button',{name:'搜索全站'});await button.click();
 const dialog=page.getByRole('dialog',{name:'搜索全站'});
 await settled(dialog);await dialog.getByRole('combobox').fill('zzqxv 不存在');
 await expect(dialog.getByRole('status')).toHaveText('没有找到相关的素材或文章');
 await expect(dialog).toContainText('换个更短的词');await expect(dialog.getByRole('option')).toHaveCount(0);
 await expect(dialog.getByRole('combobox')).toHaveAttribute('aria-expanded','false');
 await page.keyboard.press('Escape');await expect(dialog).toHaveCount(0);await expect(button).toBeFocused();
 await page.locator('h1').click();
 await expect(async()=>{await page.keyboard.press('/');await expect(page.locator('.insp-search input')).toBeFocused({timeout:500})}).toPass();
 await expect(dialog).toHaveCount(0);
});

test('on a desktop the search dims the page behind it, and its field keeps its own type size',async({page})=>{
 // The layer is itself a .content-page; the pages' paper background and 16px inputs (content-pages.css) must not reach it.
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh/guides');await hydrated(page);
 await page.getByRole('button',{name:'搜索全站'}).click();const layer=page.locator('.gs-layer');await expect(layer).toBeVisible();
 expect(await layer.evaluate(e=>getComputedStyle(e).backgroundColor)).toBe('rgba(29, 31, 35, 0.4)');
 expect(await page.locator('.gs-field input').evaluate(e=>getComputedStyle(e).fontSize)).toBe('20px');
});

test('on a phone the search is a 44px icon in the header and opens over the whole screen',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/zh');await hydrated(page);
 const button=page.getByRole('button',{name:'搜索全站'}),box=await button.boundingBox();
 expect(box.width).toBeGreaterThanOrEqual(44);expect(box.height).toBeGreaterThanOrEqual(44);
 await button.click();
 const panel=page.locator('.gs-panel');await expect(panel).toBeVisible();await panel.evaluate(e=>Promise.all(e.getAnimations().map(a=>a.finished)));
 const size=await panel.boundingBox();expect(Math.round(size.width)).toBe(390);expect(Math.round(size.height)).toBe(844);
 expect(await page.locator('.gs-field input').evaluate(e=>getComputedStyle(e).fontSize)).toBe('17px');
 await panel.getByRole('combobox').fill('深色');await expect(panel.getByRole('option').first()).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
 await page.getByRole('button',{name:'关闭'}).click();await expect(panel).toHaveCount(0);
});

test('show all uses the same match set in the section, even after reload',async({page})=>{
 const {importTs}=await import('../website/scripts/ts-module.mjs');
 const {readLibrary,searchIndex}=await import('../website/scripts/inspiration-split.mjs');
 const src=new URL('../website/src/',import.meta.url).pathname;
 const [{searchReferences},{sectionOf}]=await Promise.all([importTs(src+'global-search.ts'),importTs(src+'inspiration-sections.ts')]);
 const query='深色web',docs=await searchIndex(readLibrary().items,sectionOf,'zh');
 const expected=searchReferences(docs,query).filter(h=>h.item.s==='interface').map(h=>'/zh/inspiration/'+h.item.id).sort();
 expect(expected.length).toBeGreaterThan(5);
 expect(expected.length).toBeLessThanOrEqual(30);
 await page.goto('/zh');await hydrated(page);await page.getByRole('button',{name:'搜索全站'}).click();await settled(page.getByRole('dialog',{name:'搜索全站'}));
 await page.getByRole('combobox',{name:'搜索全站'}).fill(query);
 const more=page.locator('a.gs-more[href^="/zh/browse/interface?"]');
 await expect(more).toHaveText('在该分区查看全部 '+expected.length+' 条');
 await more.click();
 await expect(page).toHaveURL(/\/zh\/browse\/interface\?.*search=global/);
 const links=page.locator('.insp-card-open');
 const sameIds=async()=>expect.poll(async()=>links.evaluateAll(a=>a.map(x=>x.getAttribute('href')).sort())).toEqual(expected);
 await sameIds();await page.reload();await sameIds();
 await page.locator('.insp-search input').fill('');
 await expect(page).not.toHaveURL(/search=global/);
});

// Review M6 (2026-12-14): React marks #root the moment createRoot runs, before the first render commits and before the header's
// key listeners are attached, so a test that pressed / or ⌘K right after that could lose the key. hydrated() now waits for the tab
// bar, which the header mounts only after its first commit's effects have run (SiteChrome.tsx SiteHeader).
test('the page counts as ready only after its first commit, and the shortcuts answer at once',async({page,request})=>{
 expect(await (await request.get('/zh/docs')).text()).not.toContain('site-tabbar');
 for(const key of ['/','ControlOrMeta+k']){
  await page.goto('/zh/docs');await hydrated(page);
  await page.keyboard.press(key);
  await expect(page.getByRole('dialog',{name:'搜索全站'}),key).toBeVisible();
 }
});

// Review M5 (2026-12-14): the collection pages were missing from ⌘K, so "定价" found references and guides but not the collection
// written for it. They come back as their own group, linking to the page.
test('collections come back as their own group, linking to the collection page',async({page,request})=>{
 await page.goto('/zh');await hydrated(page);await page.keyboard.press('ControlOrMeta+k');
 const dialog=page.getByRole('dialog',{name:'搜索全站'});await settled(dialog);await dialog.getByRole('combobox').fill('定价');
 const group=dialog.getByRole('group',{name:'设计合集'}),link=group.getByRole('option').first();
 await expect(link).toHaveAttribute('href','/zh/collections/pricing-pages');await expect(link).toContainText('定价');
 expect((await request.get('/zh/collections/pricing-pages')).status()).toBe(200);
 await link.click();await expect(page).toHaveURL(/\/zh\/collections\/pricing-pages$/);
});

test('a section title gets its count once a failed reference index loads on a retry, and never says 0',async({page})=>{
 let blocked=true;await page.route(/\/assets\/rows-[^/]*\.js/,r=>blocked?r.abort():r.continue());
 await page.goto('/browse/interface?search=global&q=Linear');await hydrated(page);
 const alert=page.locator('.insp-state[role=alert]');await expect(alert).toBeVisible();
 await expect(page).not.toHaveTitle(/\(0\)/);
 await page.evaluate(()=>{document.title='stale'});
 blocked=false;await alert.getByRole('button').click();
 await expect(page).toHaveTitle(/\([1-9]\d*\)/);
});

// Audit item M3 (2026-12-30): the names of works, a small file, answer first; the notes come after them and only add below.
for(const [lang,prefix,query] of [['zh','/zh','深色'],['en','','dark']])test(`the first results are there before the notes, and stay in place when the notes come, ${lang}`,async({page})=>{
 const go=await holdNotes(page),asked=watchIndex(page);await page.goto(prefix+'/docs');await hydrated(page);await page.keyboard.press('ControlOrMeta+k');
 const dialog=page.getByRole('dialog'),options=dialog.locator('.gs-option'),works=dialog.locator('.gs-reference'),rows=()=>options.evaluateAll(list=>list.map(o=>o.getAttribute('href')));
 await dialog.getByRole('combobox').fill(query);await expect(works.first()).toBeVisible();await expect(dialog.locator('.gs-body')).toHaveAttribute('aria-busy','true');
 await dialog.evaluate(e=>Promise.all(e.getAnimations({subtree:true}).map(x=>x.finished)));// it opens at a slightly smaller scale
 await page.keyboard.press('ArrowDown');await page.keyboard.press('ArrowDown');
 const before=await rows(),tops=()=>options.evaluateAll((list,n)=>list.slice(0,n).map(o=>Math.round(o.getBoundingClientRect().top-document.getElementById('gs-results').getBoundingClientRect().top)),before.length),at=await tops();expect(before.length).toBeGreaterThan(2);
 go();await settled(dialog);await expect.poll(async()=>(await rows()).length).toBeGreaterThan(before.length);
 expect((await rows()).slice(0,before.length),'the rows that were there').toEqual(before);expect(await tops(),'and where they were').toEqual(at);
 await expect(options.nth(2),'the chosen row is still chosen').toHaveAttribute('aria-selected','true');
 // The next query is ranked over everything, with the note it was found in.
 await dialog.getByRole('combobox').fill('linear');await expect(works.first()).toContainText('Linear');await expect(works.first().locator('.gs-text')).toBeVisible();
 inOrder(asked,lang);
});

test('before the notes are here an empty search says it is still looking; if they fail, the names stay and Retry fetches them',async({page})=>{
 let blocked=true;await page.route(/\/search\/(notes-[\w-]+|articles)\.json$/,r=>blocked?r.abort():r.continue());
 await page.goto('/docs');await hydrated(page);await page.keyboard.press('ControlOrMeta+k');
 const dialog=page.getByRole('dialog'),alert=dialog.getByRole('alert');await dialog.getByRole('combobox').fill('linear');
 await expect(dialog.locator('.gs-reference').first()).toContainText('Linear');await expect(alert).toContainText('only names, makers and tags');
 blocked=false;const go=await holdNotes(page);await dialog.getByRole('combobox').fill('undo snapshot');await alert.getByRole('button').click();
 await expect(dialog.locator('.gs-body')).toContainText('Searching notes and articles');await expect(dialog.getByRole('status')).not.toHaveText('Nothing matches');
 go();await expect(dialog.getByRole('group',{name:'Guides and articles'}).getByRole('option').first()).toBeVisible();await expect(alert).toHaveCount(0);
});

for(const width of [1440,390])test(`a search in a section shows what the names find first and puts the rest after it, ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:844});const go=await holdNotes(page),asked=watchIndex(page);
 await page.goto('/browse/web?q=dark');await hydrated(page);
 const cards=page.locator('.inspiration-grid .insp-card-open'),ids=()=>cards.evaluateAll(a=>a.map(x=>x.dataset.id)),busy=page.locator('.insp-state');
 await expect(busy).toHaveText('Searching the notes…');await expect(cards.first()).toBeVisible();await expect(page.locator('.insp-card[aria-busy]')).toHaveCount(0);
 const before=await ids(),box=()=>cards.evaluateAll((a,n)=>a.slice(0,n).map(x=>Math.round(x.getBoundingClientRect().top+scrollY)),before.length),at=await box();expect(before.length).toBeGreaterThan(1);
 const count=page.locator('.inspiration-count[role=status]'),found=parseInt(await count.textContent());
 go();await expect(busy).toHaveCount(0);await expect.poll(async()=>parseInt(await count.textContent())).toBeGreaterThan(found);
 expect((await ids()).slice(0,before.length)).toEqual(before);expect(await box()).toEqual(at);
 expect(asked,'this section only').toEqual(['en/search/names','en/search/notes-web']);
});

test('a search in the page fetches no whole section and no other language; a result without its picture keeps its place',async({page})=>{
 const asked=[];page.on('request',r=>{const path=new URL(r.url()).pathname;if(/\/assets\/(section-|library-[\w-]+\/en\/)/.test(path))asked.push(path)});
 let go;const held=new Promise(done=>{go=done});await page.route(/\/assets\/library-[\w-]+\/zh\/cards\//,async r=>{await held;await r.continue()});
 await page.goto('/zh/browse/design-motion');await hydrated(page);await page.getByRole('searchbox').fill('滚动');
 const cards=page.locator('.inspiration-grid .insp-card'),waits=page.locator('.insp-card[aria-busy]'),ids=()=>cards.locator('.insp-card-open').evaluateAll(a=>a.map(x=>x.dataset.id));
 await expect(page.locator('.insp-state')).toHaveCount(0);await expect(waits.first()).toBeVisible();await expect(waits.first().locator('b')).not.toBeEmpty();
 const before=await ids();go();await expect(waits).toHaveCount(0);expect(await ids()).toEqual(before);expect(asked).toEqual([]);
});

test('after the language is switched in place, the shortcut asks for the new language only',async({page})=>{
 const asked=watchIndex(page);
 await page.goto('/lab/workbench');await expect(page.locator('#generator')).toBeVisible();await hydrated(page);
 const lang=()=>page.evaluate(()=>document.documentElement.lang.slice(0,2)),before=await lang();
 await page.locator('.site-language').click();await expect.poll(lang).not.toBe(before);
 await page.keyboard.press('ControlOrMeta+k');
 const dialog=page.getByRole('dialog');await expect(dialog).toBeVisible();await settled(dialog);inOrder(asked,await lang());
});
