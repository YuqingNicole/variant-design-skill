import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import { probe, grade } from '../scripts/style-budget.mjs';
import { importTs } from '../website/scripts/ts-module.mjs';
const source=fs.readFileSync(new URL('../website/src/inspiration-data.ts',import.meta.url),'utf8'),from=source.indexOf('[',source.indexOf('export const inspirationItems = '));
const items=JSON.parse(source.slice(from,source.indexOf('\n];',from)+2));
// The default order is Curated, computed from the real helpers (scripts/library-rank.mjs, src/curated-order.ts).
const {sectionOf:sectionOfItem,pageOf:pageOfItem}=await importTs(new URL('../website/src/inspiration-sections.ts',import.meta.url).pathname);
const {curatedOrder}=await importTs(new URL('../website/src/curated-order.ts',import.meta.url).pathname);
const {rankLibrary,readScores}=await import('../website/scripts/library-rank.mjs');
const ranks=rankLibrary(items,sectionOfItem,readScores()),curated=list=>curatedOrder(list.map(i=>({...i,...ranks[i.id]})),sectionOfItem);
const pixel=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=','base64');
test.beforeEach(async({page})=>{
 await page.route(/https:\/\//,r=>r.request().resourceType()==='image'?r.fulfill({contentType:'image/png',body:pixel}):r.request().resourceType()==='media'?r.fulfill({contentType:'video/webm',path:new URL('./fixtures/inspiration-motion.webm',import.meta.url).pathname}):r.abort());
 await page.route(/\/_vercel\/image\?/,r=>r.fulfill({contentType:'image/png',body:pixel}));
});

test('the curated stream includes every kind on the home (Videos is its own page), pages and preserves shareable filters',async({page})=>{
 await page.setViewportSize({width:1280,height:360});await page.goto('/zh?utm_source=regression');
 const cards=page.locator('.insp-feed>.insp-card');await expect(cards).toHaveCount(30);
 const expected=curated(items.filter(i=>!pageOfItem(i)));
 expect(await cards.locator('.insp-card-open').evaluateAll(as=>as.map(a=>a.pathname.split('/').pop()))).toEqual(expected.slice(0,30).map(i=>i.id));
 // Scrolling fills a page up to 100 cards (30 at a time); the rest are on numbered pages, so every reference is reachable and website
 // previews and X videos share the stream. A page's cards arrive as their section chunks land (reference-library.ts), so each round
 // reads the count once and waits for it to grow past that reading. Masonry puts the last card in the shortest column, so scroll to
 // the end of the page as a reader does.
 const ids=()=>cards.locator('.insp-card-open').evaluateAll(as=>as.map(a=>a.pathname.split('/').pop()));
 const fill=async size=>{for(let count=await cards.count();count<size;count=await cards.count()){await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await expect.poll(()=>cards.count()).toBeGreaterThan(count);}await expect(cards).toHaveCount(size)};
 const pages=Math.ceil(expected.length/100),seen=[];let videos=0;
 await expect(page.locator('.insp-pages [aria-label]')).toHaveCount(pages);
 for(let n=1;n<=pages;n++){
  if(n>1){await page.locator('.insp-pages').getByRole('button',{name:'下一页'}).click();await expect(page).toHaveURL(new RegExp(`[?&]page=${n}(&|$)`));await expect(page.locator('.insp-pages [aria-current=page]')).toHaveText(String(n));}
  await fill(Math.min(100,expected.length-(n-1)*100));seen.push(...await ids());videos+=await cards.locator('video').count();
 }
 // Videos are counted on every page: the last page can be a short one with only site cards.
 expect(seen).toEqual(expected.map(i=>i.id));expect(videos).toBeGreaterThan(0);
 await page.locator('.insp-pages').getByRole('button',{name:'第 1 页'}).click();await expect(page).not.toHaveURL(/[?&]page=/);await expect(cards.locator('.insp-thumb-media, video').first()).toBeAttached();
 await page.getByRole('link',{name:'网站',exact:true}).click();await expect(page).toHaveURL(/\/browse\/web$/);
 // A tab is a full page load: act only after React has taken over the prerendered page, or its state replaces the filters.
 await page.waitForFunction(()=>Object.keys(document.getElementById('root')).some(k=>k.startsWith('__reactContainer')));
 await page.goto('/zh/browse/web?topic=saas-home');await page.waitForFunction(()=>Object.keys(document.getElementById('root')).some(k=>k.startsWith('__reactContainer')));await page.getByRole('searchbox').fill('Raycast');await page.getByRole('combobox',{name:'排序',exact:true}).selectOption('name');
 await expect(cards).toHaveCount(1);await expect(cards.locator('.insp-card-open')).toHaveAttribute('href',/\/raycast$/);
 await expect(page).toHaveURL(/sort=name/);const params=new URL(page.url()).searchParams;expect(Object.fromEntries(params)).toEqual({topic:'saas-home',q:'Raycast',sort:'name'});
 await page.reload();await expect(cards).toHaveCount(1);await expect(page.getByRole('searchbox')).toHaveValue('Raycast');await expect(page).toHaveURL(/topic=saas-home/);
});

test('a page opened by address shows its own cards, and on phones the page bar keeps to one line with arrows',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/zh/?page=2');
 const nav=page.locator('.insp-pages');await expect(nav.locator('[aria-current=page]')).toHaveText('2');
 await expect(nav.getByRole('button',{name:'上一页'})).toBeEnabled();await expect(nav.getByRole('button',{name:'下一页'})).toBeVisible();
 const tops=await nav.locator('button').evaluateAll(bs=>bs.map(b=>Math.round(b.getBoundingClientRect().top)));expect(new Set(tops).size).toBe(1);
 for(const b of await nav.locator('button').all())expect((await b.boundingBox()).height).toBeGreaterThanOrEqual(44);
 await nav.getByRole('button',{name:'上一页'}).click();await expect(page).not.toHaveURL(/[?&]page=/);await page.goBack();await expect(page).toHaveURL(/[?&]page=2/);await expect(nav.locator('[aria-current=page]')).toHaveText('2');
});
test('the slash key focuses the search, except while typing',async({page})=>{
 await page.goto('/zh');await expect(page.locator('.insp-search input')).toBeVisible();
 await expect(async()=>{await page.keyboard.press('/');await expect(page.locator('.insp-search input')).toBeFocused({timeout:500})}).toPass();
 await page.keyboard.type('a/b');await expect(page.locator('.insp-search input')).toHaveValue('a/b');
});

test('phones get a tab bar fixed to the bottom that marks the current page, and the vertical feed loads the next page by scrolling; wide screens and no-JavaScript visitors keep the header links',async({page,browser,baseURL})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/zh/browse/design-motion');
 // Design videos belong to 灵感; the 视频 tab appears once the first creative video has a page (2026-11-20).
 const hasVideos=fs.existsSync(new URL('../website/dist/zh/browse/videos/index.html',import.meta.url));
 const bar=page.locator('.site-tabbar');await expect(bar.locator('a')).toHaveCount(hasVideos?5:4);await expect(bar.locator('a[aria-current=page]')).toHaveText('灵感');
 await page.evaluate(()=>scrollTo(0,document.body.scrollHeight/2));
 const box=await bar.boundingBox();expect(Math.round(box.y+box.height),'fixed to the viewport bottom').toBe(844);
 await expect(page.locator('.site-nav-links')).toBeHidden();
 await page.goto('/zh');await page.evaluate(()=>document.fonts.ready);
 const count=()=>page.locator('.insp-feed>.insp-card').count();
 // The prerendered page lists every card; hydration trims it to the first page of 30.
 await expect.poll(count).toBeLessThanOrEqual(60);const before=await count();
 await expect(async()=>{await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));expect(await count()).toBeGreaterThan(before)}).toPass();
 await page.setViewportSize({width:1440,height:900});await expect(bar).toBeHidden();await expect(page.locator('.site-nav-links')).toBeVisible();
 const bare=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844},baseURL}),q=await bare.newPage();await q.goto('/zh/docs');await expect(q.locator('.site-nav-links')).toBeVisible();await bare.close();
});

// Owner, 2026-12-04: the default is Curated (score, freshness, no long runs of one section, tag, author or gallery); the old
// default is Recently added (?sort=added) and ?sort=curated stays the editorial order, so old links keep their meaning.
test('Curated mixes the first page and every sort is one switch away, kept in the address',async({page})=>{
 const cards=page.locator('.insp-feed>.insp-card'),ids=()=>cards.locator('.insp-card-open').evaluateAll(as=>as.map(a=>a.pathname.split('/').pop()));
 const home=items.filter(i=>!pageOfItem(i)),byId=new Map(items.map(i=>[i.id,i]));
 const added=[...home].sort((a,b)=>Date.parse(b.addedAt)-Date.parse(a.addedAt)).slice(0,30).map(i=>i.id),editorial=home.slice(0,30).map(i=>i.id),best=curated(home).slice(0,30).map(i=>i.id);
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh');await expect(cards).toHaveCount(30);
 await page.waitForFunction(()=>Object.keys(document.getElementById('root')).some(k=>k.startsWith('__reactContainer')));
 const sort=page.getByRole('combobox',{name:'排序',exact:true});await expect(sort).toHaveValue('default');await expect(sort.locator('option:checked')).toHaveText('精选');
 await expect(sort.locator('option')).toHaveText(['精选','最近收录','编辑顺序','最近核对','按名称']);
 const first=await ids();expect(first).toEqual(best);
 // Page 1 mixes the sections, and no section runs longer than two cards in a row.
 const sections=first.map(id=>sectionOfItem(byId.get(id)));
 for(const s of ['web','interface','design-motion'])expect(sections,s).toContain(s);
 expect(sections.some((s,i)=>i>1&&s===sections[i-1]&&s===sections[i-2])).toBe(false);
 for(const [value,url,list] of [['added',/\/zh\?sort=added$/,added],['curated',/\/zh\?sort=curated$/,editorial],['default',/\/zh$/,best]]){
  await sort.selectOption(value);await expect(page).toHaveURL(url);await expect.poll(ids).toEqual(list);
 }
 await page.goto('/zh?sort=added');await expect.poll(ids).toEqual(added);await expect(sort).toHaveValue('added');
 // A section page ranks its own references the same way.
 await page.goto('/zh/browse/design-motion');await expect.poll(ids).toEqual(curated(items.filter(i=>sectionOfItem(i)==='design-motion')).slice(0,30).map(i=>i.id));
 // Phones: a topic's results carry the sorts as text tabs.
 await page.setViewportSize({width:390,height:844});await page.goto('/zh?topic=saas-home');
 await page.waitForFunction(()=>Object.keys(document.getElementById('root')).some(k=>k.startsWith('__reactContainer')));
 const tabs=page.locator('.insp-result-sort');await expect(tabs.getByRole('radio')).toHaveText(['精选','最近收录','编辑顺序','最近核对','按名称']);
 await expect(tabs.getByRole('radio',{name:'精选'})).toHaveAttribute('aria-checked','true');
 await tabs.getByRole('radio',{name:'最近收录'}).click();await expect(page).toHaveURL(/topic=saas-home&sort=added$/);await expect(tabs.getByRole('radio',{name:'最近收录'})).toHaveAttribute('aria-checked','true');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('details share an element transition and restore focus, history and the scrolled feed',async({page})=>{
 await page.addInitScript(()=>{window.transitions=[];const start=document.startViewTransition?.bind(document);if(start)document.startViewTransition=update=>{const r={ready:false,error:null};window.transitions.push(r);const vt=start(update);vt.ready.then(()=>r.ready=true,e=>r.error=String(e));return vt};});
 await page.goto('/zh/browse/web?sort=curated');
 // The prerendered feed has default filters; wait for the requested client state before scrolling it.
 await expect(page.getByRole('combobox',{name:'排序',exact:true})).toHaveValue('curated');
 const opener=page.locator('.insp-feed .insp-card-open').nth(12);await opener.scrollIntoViewIfNeeded();const before=await page.evaluate(()=>scrollY),href=await opener.getAttribute('href');await opener.click();
 const dialog=page.getByRole('dialog');await expect(dialog).toBeVisible();await expect(page).toHaveURL(new RegExp(href+'\\?sort=curated&in=web$'));
 await expect.poll(()=>page.evaluate(()=>window.transitions.some(r=>r.ready))).toBe(true);
 expect(await page.evaluate(()=>{const names=[...document.querySelectorAll('[style*="view-transition-name"]')].map(e=>getComputedStyle(e).viewTransitionName).filter(n=>n!=='none');return names.length===new Set(names).size})).toBe(true);
 await page.keyboard.press('ArrowRight');await expect(page).not.toHaveURL(new RegExp(href+'\\?'));await page.keyboard.press('ArrowLeft');await expect(page).toHaveURL(new RegExp(href+'\\?'));
 await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();await expect(page).toHaveURL(/\/browse\/web\?sort=curated$/);await expect(opener).toBeFocused();await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(before);
 // Native forward/back restores the dialog rather than leaving the detail URL over a closed list.
 await page.goForward();await expect(dialog).toBeVisible();await page.goBack();await expect(dialog).not.toBeVisible();await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(before);
 expect(await page.evaluate(()=>window.transitions.filter(r=>r.error))).toEqual([]);
});

test('motion preference changes stop video downloads and playback; offscreen videos pause',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.addInitScript(()=>{window.transitionCalls=0;const start=document.startViewTransition?.bind(document);if(start)document.startViewTransition=update=>{window.transitionCalls++;return start(update)}});
 // The newest 30 cards can all be sites or pictures (a week of gallery additions), so load more until a video card arrives.
 // Once every section has loaded, the feed also loads more by itself near the button, so wait for growth instead of an exact count.
 await page.goto('/zh');const first=page.locator('.insp-feed video').first(),cards=page.locator('.insp-feed>.insp-card'),more=page.getByRole('button',{name:/^加载更多/});await expect(cards).toHaveCount(30);
 for(let count=30;!await first.count();count=await cards.count()){await more.click({timeout:2000}).catch(()=>{});await expect.poll(async()=>await first.count()>0||await cards.count()>count).toBe(true)}
 await expect(first).not.toHaveAttribute('src');await page.evaluate(()=>scrollTo(0,0));
 await page.locator('.insp-card-open').first().click();await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).not.toBeVisible();expect(await page.evaluate(()=>window.transitionCalls)).toBe(0);
 // The newest cards may be pictures (photo posts), so the first video is not always on the first screen: bring it in, then scroll past it.
 await page.emulateMedia({reducedMotion:'no-preference'});await first.scrollIntoViewIfNeeded();await expect.poll(()=>first.evaluate(v=>!v.paused&&v.currentTime>0)).toBe(true);
 await first.evaluate(v=>scrollBy(0,v.getBoundingClientRect().bottom+200));await expect.poll(()=>first.evaluate(v=>v.paused)).toBe(true);
 await first.scrollIntoViewIfNeeded();await expect.poll(()=>first.evaluate(v=>!v.paused)).toBe(true);
 await page.emulateMedia({reducedMotion:'reduce'});await expect(first).not.toHaveAttribute('src');await expect.poll(()=>first.evaluate(v=>v.paused)).toBe(true);
});

test('both languages meet the visual budget, show a vertical grid that fills the first desktop row and keep credits visible',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 // Cards on the first row, the first card's width, and whether anything inside the feed scrolls sideways (the feed is a vertical
 // grid since 2026-11-22; the three-row sideways wall and its arrows are gone).
 const grid=()=>page.locator('.insp-feed').evaluate(g=>{const rs=[...g.querySelectorAll(':scope>.insp-card')].map(c=>c.getBoundingClientRect()),top=Math.round(rs[0].top);return {perRow:rs.filter(r=>Math.round(r.top)===top).length,width:Math.round(rs[0].width),sideways:g.scrollWidth>g.clientWidth+1}});
 for(const language of ['zh','en'])for(const width of [320,390,1440]){
  await page.setViewportSize({width,height:900});await page.goto(language==='en'?'/en':'/');await expect(page.locator('nav[aria-label="全部参考"]')).toHaveCount(0);await expect(page.locator('.insp-card').first()).toBeVisible();await page.evaluate(()=>document.fonts.ready);
  const sample=await page.evaluate(probe);expect(grade(sample).over,`${language} ${width}`).toEqual([]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const meta=page.locator('.insp-card-meta').first();await expect(meta).toHaveCSS('opacity','1');await expect(meta.locator('small')).toBeVisible();// a YouTube card has no avatar, so the credit text is what every card shows
  if(width<=390){
   // Phones: a vertical two-column feed. The first two cards share a row and split the width; the third starts a new row below.
   const tops=await page.locator('.insp-feed>.insp-card').evaluateAll(cs=>cs.slice(0,4).map(c=>{const r=c.getBoundingClientRect();return {top:Math.round(r.top),left:Math.round(r.left),width:Math.round(r.width)}}));
   expect(tops[0].top,`${language} ${width} first row`).toBe(tops[1].top);expect(tops[2].top,`${language} ${width} second row`).toBeGreaterThan(tops[0].top);
   expect(Math.abs(tops[0].width-tops[1].width),`${language} ${width} equal columns`).toBeLessThanOrEqual(1);expect(tops[0].width*2,`${language} ${width} fills the width`).toBeGreaterThan(width*.8);
   // A post card's avatar stays visible on phones. The home's first page can be all sites after a site batch, so check it where post cards always are.
   await page.goto(language==='en'?'/en/browse/design-motion':'/zh/browse/design-motion');await expect(page.locator('.insp-card-meta:has(.insp-vcard-avatar)').first().locator('.insp-vcard-avatar')).toBeVisible();
  }else{
   // Desktop: an unframed grid of cards at least 280px wide, four to a row at 1440px (the paper pass, 2026-11-25), nothing sideways, no strip arrows.
   const w=await grid();expect(w.sideways,`${language} ${width} sideways`).toBe(false);expect(w.perRow,`${language} ${width} per row`).toBe(4);expect(w.width).toBeGreaterThanOrEqual(280);
   await expect(page.locator('.insp-controls')).toHaveCount(0);
  }
 }
 // A wide screen keeps the page width (the shell stops at 1280px), so the row stays four cards and nothing scrolls sideways.
 await page.setViewportSize({width:1920,height:1080});await page.goto('/zh');await expect(page.locator('.insp-card').first()).toBeVisible();await page.evaluate(()=>document.fonts.ready);
 const w=await grid();expect(w.sideways).toBe(false);expect(w.perRow).toBe(4);
});


test('direct details support keyboard navigation without the transitions API',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(document,'startViewTransition',{value:undefined}));
 await page.goto('/zh/inspiration/raycast?sort=curated');await page.getByRole('button',{name:'下一个',exact:true}).focus();await expect(page.locator('h1')).toHaveText('Raycast');
 await page.keyboard.press('ArrowRight');await expect(page.locator('h1')).toHaveText('Resend');await expect(page).toHaveURL(/\/inspiration\/resend\?sort=curated$/);
 await page.keyboard.press('ArrowLeft');await expect(page.locator('h1')).toHaveText('Raycast');
 await page.keyboard.press('Escape');await expect(page).toHaveURL(/\/zh\?sort=curated$/);await expect(page.locator('.insp-feed')).toBeVisible();
});

// Delay the real update callback so several key events arrive before a transition commits.
for(const mode of ['modal','page'])test(`rapid detail arrows preserve every navigation intent in ${mode} mode`,async({page})=>{
 await page.addInitScript(()=>{const start=document.startViewTransition?.bind(document);if(start)document.startViewTransition=update=>start(async()=>{await new Promise(resolve=>setTimeout(resolve,100));return update()})});
 const list=items.filter(i=>i.category==='landing'||(i.category==='practice'&&!['motion','interaction','branding','brand'].includes(i.tag.toLowerCase())));
 if(mode==='modal'){await page.goto('/zh/browse/web?sort=curated');await page.locator('.insp-card-open').first().click();await expect(page.getByRole('dialog')).toBeVisible();}
 else await page.goto(`/zh/inspiration/${list[0].id}?sort=curated&in=web`);
 await page.getByRole('button',{name:'下一个',exact:true}).focus();
 const arrows=async(key,count)=>page.evaluate(({key,count,mode})=>{const target=mode==='modal'?document.querySelector('dialog'):window;for(let i=0;i<count;i++)target.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}))},{key,count,mode});
 await arrows('ArrowRight',5);await expect(page).toHaveURL(new RegExp(`/inspiration/${list[5].id}\\?`));
 await arrows('ArrowLeft',2);await expect(page).toHaveURL(new RegExp(`/inspiration/${list[3].id}\\?`));
 await page.keyboard.press('Escape');await expect(page).toHaveURL(/\/browse\/web\?sort=curated$/);await expect(page.locator('.insp-feed')).toBeVisible();
});

// The prerendered page ignores input until React has taken it over.
const hydrated=page=>page.waitForFunction(()=>Object.keys(document.getElementById('root')).some(k=>k.startsWith('__reactContainer')));
// Videos (2026-12-08): the compact masthead, the wider gallery, the screening room, its copy and keyboard rules, and the phone search.
const videoItems=items.filter(i=>pageOfItem(i)==='videos');
const noteIds=videoItems.filter(i=>['想法：','素材：','手法：'].every(l=>i.focus.zh.includes(l))).map(i=>i.id);
const mediaIds=new Set(Object.keys(JSON.parse(fs.readFileSync(new URL('../website/src/x-media.json',import.meta.url),'utf8'))));
test('Videos: the first row of videos is on the first 1440x900 screen, and the rights line closes the page',async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh/browse/videos');await hydrated(page);
 const first=page.locator('.insp-own .insp-card').first();await expect(first.locator('.insp-card-meta b')).toBeVisible();
 // Polled: the card is redrawn when its full record lands, and a box read in between is null.
 await expect.poll(async()=>{const box=await first.locator('.insp-card-meta b').boundingBox();return box?box.y+box.height:Infinity}).toBeLessThanOrEqual(900);
 await expect(page.locator('.insp-head .insp-rights')).toHaveCount(0);await expect(page.locator('.insp-head p')).toHaveCount(0);await expect(page.locator('.insp-end .insp-end-links a[href="/zh/submit"]')).toBeVisible();await expect(page.locator('.insp-end .insp-end-rights')).toBeVisible();
 // the title row, the bar and the gallery share one left and right edge (the 1680px shell)
 const edges=await page.evaluate(()=>['.insp-head .insp-title','.insp-bar>.site-shell','.insp-own'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.right]}));
 for(const [left,right] of edges){expect(Math.abs(left-edges[0][0])).toBeLessThan(1);expect(Math.abs(right-edges[0][1])).toBeLessThan(1)}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
});
test('Videos: the gallery has four columns at 1440, five at 1920, two on phones and one at 320',async({page})=>{
 // Columns are the distinct left edges of the cards on the first row (masonry keeps each card in its column).
 const columns=async(width)=>{await page.setViewportSize({width,height:900});await page.goto('/zh/browse/videos');await hydrated(page);await expect(page.locator('.insp-own .insp-card').first()).toBeVisible();return page.locator('.insp-own .insp-card').evaluateAll(lis=>new Set(lis.map(li=>Math.round(li.getBoundingClientRect().left))).size)};
 expect(await columns(1440)).toBe(4);expect(await columns(1920)).toBe(5);expect(await columns(390)).toBe(2);expect(await columns(320)).toBe(1);
});
test('Videos on phones: search and sort are reachable from the page',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/zh/browse/videos');await hydrated(page);
 await expect(page.locator('.search-dock .insp-search-open')).toBeVisible();await expect(page.locator('.insp-result-select')).toBeVisible();
});
test('Videos: an empty search says so and offers a way out',async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh/browse/videos?q=zzzzqqqq');await hydrated(page);
 const empty=page.locator('.inspiration-empty');await expect(empty).toBeVisible();await expect(empty.locator('.insp-empty-title')).toContainText('zzzzqqqq');await expect(empty.getByRole('button',{name:'清除筛选'})).toBeVisible();await expect(empty.locator('.insp-empty-types button')).not.toHaveCount(0);
});
test('Videos: the screening room puts the stage beside the notes on desktop and above them on phones, with the three labelled notes',async({page})=>{
 const id=noteIds[0];test.skip(!id,'no video carries the three note labels');
 await page.setViewportSize({width:1440,height:900});await page.goto(`/zh/inspiration/${id}`);await hydrated(page);
 await expect(page.locator('.insp-detail-notes .insp-note-label')).toHaveCount(3);
 const stage=await page.locator('.insp-stage').boundingBox(),notes=await page.locator('.insp-detail-notes').boundingBox();
 expect(stage.x+stage.width).toBeLessThanOrEqual(notes.x);expect(notes.width).toBeGreaterThanOrEqual(340);expect(notes.width).toBeLessThanOrEqual(420);
 await expect(page.locator('.insp-detail-notes .insp-note-label')).toHaveText(['想法','素材','手法']);
 await page.setViewportSize({width:390,height:844});await page.goto(`/zh/inspiration/${id}`);await hydrated(page);
 await expect(page.locator('.insp-detail-notes .insp-note-label')).toHaveCount(3);
 const phoneStage=await page.locator('.insp-stage').boundingBox(),phoneNotes=await page.locator('.insp-detail-notes').boundingBox();
 expect(phoneStage.y).toBeLessThan(phoneNotes.y);expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
});
test('Videos on phones: the notes can be scrolled to, in the dialog and on the page of its own',async({page})=>{
 const id=noteIds[0];test.skip(!id,'no video carries the three note labels');
 await page.setViewportSize({width:390,height:844});
 // The dialog: the last note starts below the first screen and a reader's scroll brings it in.
 await page.goto('/zh/browse/videos?type=code-to-video');await hydrated(page);await page.locator('.insp-own .insp-card-open').first().click();
 const dialog=page.locator('dialog.insp-dialog[open]');await expect(dialog.locator('.insp-detail-notes dd').last()).toBeAttached();
 await expect(dialog).toHaveCSS('overflow-y','auto');await dialog.locator('.insp-screen').hover();
 await expect.poll(async()=>{await page.mouse.wheel(0,1200);return dialog.locator('.insp-detail-notes dd').last().evaluate(e=>e.getBoundingClientRect().bottom<=innerHeight)}).toBe(true);
 // The page: the screening room grows with its content instead of keeping the desktop height and spilling over the footer.
 await page.goto(`/zh/inspiration/${id}`);await hydrated(page);await expect(page.locator('.insp-screen .insp-detail-notes')).toBeVisible();
 expect(await page.locator('.insp-screen').evaluate(e=>e.scrollHeight-e.clientHeight)).toBeLessThanOrEqual(1);
});
test('Videos: copy link confirms once per click and, when the clipboard refuses, offers the address to copy by hand',async({page,context})=>{
 const id=noteIds[0];test.skip(!id,'no video carries the three note labels');
 await context.grantPermissions(['clipboard-read','clipboard-write']);await page.setViewportSize({width:1440,height:900});await page.goto(`/zh/inspiration/${id}`);await hydrated(page);
 await page.getByRole('button',{name:'复制链接'}).click();await page.getByRole('button',{name:'链接已复制'}).click();
 await expect(page.getByRole('button',{name:'链接已复制'})).toBeVisible();
 expect(await page.evaluate(()=>navigator.clipboard.readText())).toContain(`/zh/inspiration/${id}`);
 const refused=await context.newPage();
 await refused.addInitScript(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('denied'))}})});
 await refused.setViewportSize({width:1440,height:900});await refused.goto(`/zh/inspiration/${id}`);await hydrated(refused);
 await refused.getByRole('button',{name:'复制链接'}).click();await expect(refused.getByRole('alert')).toContainText('没能自动复制');
 await expect(refused.locator('.insp-copy-fallback input')).toHaveValue(new RegExp(`/zh/inspiration/${id}$`));
});
test('Videos: arrow keys belong to a focused video and do not step to the next work',async({page})=>{
 const id=noteIds.find(n=>mediaIds.has(n));test.skip(!id,'no video with a file carries the note labels');
 await page.setViewportSize({width:1440,height:900});await page.goto(`/zh/inspiration/${id}`);await hydrated(page);
 const video=page.locator('.insp-stage video');await expect(video).toHaveCount(1);await video.focus();
 await page.keyboard.press('ArrowRight');expect(new URL(page.url()).pathname).toBe(`/zh/inspiration/${id}`);
});
test('paging moves keyboard focus to the new page',async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh');await hydrated(page);
 const next=page.getByRole('button',{name:'第 2 页'});test.skip(await next.count()===0,'the home has one page');
 await next.click();await expect(page.locator('.inspiration-count[tabindex="-1"]')).toBeFocused();
});
const enNoteIds=videoItems.filter(i=>['Idea','Elements','Technique'].every(l=>i.focus.en.includes(l))).map(i=>i.id);
test('Videos: the English screening room labels its notes Idea, Elements and Technique, at 16px',async({page})=>{
 const id=enNoteIds[0];test.skip(!id,'no video carries the three English note labels');
 await page.setViewportSize({width:1440,height:900});await page.goto(`/en/inspiration/${id}`);await hydrated(page);
 await expect(page.locator('.insp-detail-notes .insp-note-label')).toHaveText(['Idea','Elements','Technique']);
 // The labels are one kind of heading: the first two are hidden visually but stay in the tree for screen readers.
 await expect(page.locator('.insp-detail-notes dt').first()).toHaveClass(/insp-visually-hidden/);
 await expect(page.locator('.insp-note p').first()).toHaveCSS('font-size','16px');
});
test('Videos: dark mode keeps the screening room on an ink stage and the page without overflow',async({page})=>{
 const id=noteIds[0];test.skip(!id,'no video carries the three note labels');
 await page.emulateMedia({colorScheme:'dark'});await page.setViewportSize({width:1440,height:900});await page.goto(`/zh/inspiration/${id}`);await hydrated(page);
 await expect(page.locator('.insp-stage')).toBeVisible();
 expect(await page.locator('.insp-stage').evaluate(e=>getComputedStyle(e).backgroundColor)).toBe('rgb(29, 31, 35)');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
});
test('Videos: reduced motion shows the play glyph in place of autoplay and attaches no video file',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:1440,height:900});await page.goto('/zh/browse/videos');await hydrated(page);
 const cards=page.locator('.insp-own .insp-vcard');await expect(cards.first()).toBeVisible();
 await expect(cards.locator('.insp-vcard-play').first()).toBeVisible();
 expect(await cards.locator('video').evaluateAll(vs=>vs.filter(v=>v.getAttribute('src')||v.currentSrc).length)).toBe(0);
});
test('Videos: a failed section chunk says so and the retry loads the cards',async({page})=>{
 let blocked=true;await page.route(/section-videos-[^/]*\.js/,r=>blocked?r.abort():r.continue());
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh/browse/videos');await hydrated(page);
 const alert=page.locator('.insp-state[role=alert]');await expect(alert).toBeVisible();
 blocked=false;await alert.getByRole('button',{name:'重试'}).click();
 await expect(page.locator('.insp-own .insp-card').first()).toBeVisible();
});
test('Videos: offline, a visited page opens from the service worker cache, with its query',async({browser})=>{
 const context=await browser.newContext({serviceWorkers:'allow',baseURL:'http://127.0.0.1:4197'});
 try{
  const page=await context.newPage();await page.setViewportSize({width:1440,height:900});
  await page.goto('/zh/browse/videos');await hydrated(page);
  await page.waitForFunction(()=>navigator.serviceWorker.ready.then(()=>true));await page.reload();
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.goto('/zh/browse/videos?q=offline-check');
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
 }finally{await context.close()}
});
test('Videos: keyboard alone goes from filter to card, dialog, copy and back to the card',async({page,context})=>{
 await context.grantPermissions(['clipboard-read','clipboard-write']);
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh/browse/videos');await hydrated(page);
 const filter=page.locator('.insp-types button').nth(1);await filter.focus();await page.keyboard.press('Enter');
 await expect(filter).toHaveAttribute('aria-pressed','true');
 const card=page.locator('.insp-own .insp-card-open').first();await card.focus();await page.keyboard.press('Enter');
 const dialog=page.locator('dialog.insp-dialog[open]');await expect(dialog).toBeVisible();
 const copy=dialog.getByRole('button',{name:'复制链接'});await copy.focus();await page.keyboard.press('Enter');
 await expect(dialog.getByRole('button',{name:'链接已复制'})).toBeVisible();
 await page.keyboard.press('Escape');await expect(dialog).toBeHidden();
 await expect(card).toBeFocused();
});
