import { expect } from '@playwright/test';
import { test } from './owner-site.mjs';
import fs from 'node:fs';
import { probe, grade } from '../scripts/style-budget.mjs';
import { importTs } from '../website/scripts/ts-module.mjs';
import { downloaded, own, widths } from './covers.mjs';
const source=fs.readFileSync(new URL('../website/src/inspiration-data.ts',import.meta.url),'utf8'),from=source.indexOf('[',source.indexOf('export const inspirationItems = '));
const items=JSON.parse(source.slice(from,source.indexOf('\n];',from)+2));
// The default order is Curated, computed from the real helpers (scripts/library-rank.mjs, src/curated-order.ts).
const {sectionOf:sectionOfItem,pageOf:pageOfItem}=await importTs(new URL('../website/src/inspiration-sections.ts',import.meta.url).pathname);
const {curatedOrder}=await importTs(new URL('../website/src/curated-order.ts',import.meta.url).pathname);
const {rankLibrary,readScores}=await import('../website/scripts/library-rank.mjs');
const ranks=rankLibrary(items,sectionOfItem,readScores()),curated=list=>curatedOrder(list.map(i=>({...i,...ranks[i.id]})),sectionOfItem);
const {pageSize,perPage,readLibrary,withSponsor,homeOrder,homeFirsts,libraryOptions,publicSplit}=await import('../website/scripts/inspiration-split.mjs');
const {withCrops}=await import('../website/scripts/cover-crop.mjs'),{localise}=await import('../website/scripts/covers.mjs');
const library=readLibrary();
// The default home as it is drawn, one id per place: the 27th is the sponsor card, booked or not.
// The issue's picks stand above this grid and are not in it (scripts/home-front.mjs), so the build's own choice comes from its helpers.
const homeLibrary=await withCrops(localise(library)),homeOptions=libraryOptions(pageOfItem,true),{fronts}=homeFirsts(publicSplit(homeLibrary,sectionOfItem,homeOptions),homeLibrary,sectionOfItem,homeOptions);
const homeIds=(list,locale='en')=>withSponsor(homeOrder(list,fronts[locale]).filter(i=>!fronts[locale].ids.includes(i.id))).map(i=>i?i.id:'sponsor');
const pixel=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=','base64');
test.beforeEach(async({page})=>{
 await page.route(/https:\/\//,r=>r.request().resourceType()==='image'?r.fulfill({contentType:'image/png',body:pixel}):r.request().resourceType()==='media'?r.fulfill({contentType:'video/webm',path:new URL('./fixtures/inspiration-motion.webm',import.meta.url).pathname}):r.abort());
 await page.route(/\/covers\/[\w.-]+\.webp$/,r=>r.fulfill({contentType:'image/png',body:pixel}));
});

test('the curated stream includes every kind on the home (Videos is its own page), pages and preserves shareable filters',async({page})=>{
 await page.setViewportSize({width:1280,height:360});await page.goto('/zh?utm_source=regression');
 const cards=page.locator('.insp-feed:not(.home-picks)>.insp-card');await expect(cards).toHaveCount(pageSize);
 const expected=homeIds(curated(items.filter(i=>!pageOfItem(i))));
 expect(await cards.locator('.insp-card-open').evaluateAll(as=>as.map(a=>a.closest('.insp-sponsor')?'sponsor':a.pathname.split('/').pop()))).toEqual(expected.slice(0,pageSize));
 // Scrolling fills a page up to 96 cards (24 at a time); the rest are on numbered pages, so every reference is reachable and website
 // previews and X videos share the stream. A page's cards arrive as their section chunks land (reference-library.ts), so each round
 // reads the count once and waits for it to grow past that reading. Scroll to
 // the load-more marker as a reader does (a jump to the page's end can pass it between two frames).
 const ids=()=>cards.locator('.insp-card-open').evaluateAll(as=>as.map(a=>a.closest('.insp-sponsor')?'sponsor':a.pathname.split('/').pop()));
 const fill=async size=>{for(let count=await cards.count();count<size;count=await cards.count()){await page.evaluate(()=>document.querySelector('.insp-more')?.scrollIntoView({block:'end'}));await expect.poll(()=>cards.count()).toBeGreaterThan(count);}await expect(cards).toHaveCount(size)};
 const pages=Math.ceil(expected.length/perPage),seen=[];let videos=0;
 await expect(page.locator('.insp-pages [aria-label]')).toHaveCount(pages);
 for(let n=1;n<=pages;n++){
  if(n>1){await page.locator('.insp-pages').getByRole('button',{name:'下一页'}).click();await expect(page).toHaveURL(new RegExp(`[?&]page=${n}(&|$)`));await expect(page.locator('.insp-pages [aria-current=page]')).toHaveText(String(n));}
  await fill(Math.min(perPage,expected.length-(n-1)*perPage));seen.push(...await ids());videos+=await cards.locator('video').count();
 }
 // Videos are counted on every page: the last page can be a short one with only site cards.
 expect(seen).toEqual(expected);expect(videos).toBeGreaterThan(0);
 await page.locator('.insp-pages').getByRole('button',{name:'第 1 页'}).click();await expect(page).not.toHaveURL(/[?&]page=/);await expect(cards.locator('.insp-thumb-media, video').first()).toBeAttached();
 await page.getByRole('link',{name:'网站',exact:true}).click();await expect(page).toHaveURL(/\/browse\/web$/);
 // A tab is a full page load: act only after React has taken over the prerendered page, or its state replaces the filters.
 await page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));
 await page.goto('/zh/browse/web?topic=saas-home');await page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));await page.getByRole('searchbox').fill('Raycast');await page.getByRole('combobox',{name:'排序',exact:true}).selectOption('name');
 await expect(cards).toHaveCount(1);await expect(cards.locator('.insp-card-open')).toHaveAttribute('href',/\/raycast$/);
 await expect(page).toHaveURL(/sort=name/);const params=new URL(page.url()).searchParams;expect(Object.fromEntries(params)).toEqual({topic:'saas-home',q:'Raycast',sort:'name'});
 await page.reload();await expect(cards).toHaveCount(1);await expect(page.getByRole('searchbox')).toHaveValue('Raycast');await expect(page).toHaveURL(/topic=saas-home/);
});

// A busy browser reports "not in view" and "in view" in one go. Reading only the first of them left the feed at the batch it had.
test('the feed loads more when the browser reports the marker leaving and entering together',async({page})=>{
 await page.addInitScript(()=>{const Native=IntersectionObserver;window.IntersectionObserver=class extends Native{constructor(cb,o){super((es,io)=>{const e=es[0];cb(e.target.matches('.insp-more')?[{target:e.target,isIntersecting:false},...es]:es,io)},o)}}});
 await page.goto('/zh/browse/web');const cards=page.locator('.insp-feed>.insp-card');await expect(cards).toHaveCount(pageSize);await page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));
 await page.locator('.insp-more').evaluate(m=>m.scrollIntoView({block:'end'}));await expect.poll(()=>cards.count()).toBeGreaterThan(pageSize);
});

// The library decides how many pages the feed has, so a longer feed is made from the built row list: copies of a home reference are
// added until it has the wanted number of pages. Everything else is the real page.
for(const locale of ['zh','en'])test(`with six pages and more, the page bar stays on one line on phones, ${locale}`,async({page})=>{
 const home=items.filter(i=>!pageOfItem(i)),picked=fronts[locale].ids.length,least=Math.max(6,Math.ceil((home.length-picked+1)/perPage));let pages=least;
 await page.route(/\/assets\/rows-[^/]+\.js$/,async route=>{const response=await route.fetch(),source=await response.text(),name=source.match(/export\{(\w+) as index\};?\s*$/)?.[1];expect(name).toBeTruthy();
  const extra=Math.max(0,(pages-1)*perPage-home.length+picked);
  await route.fulfill({response,body:source.replace(/export\{\w+ as index\};?\s*$/,`const copied=${name}.find(r=>r.id===${JSON.stringify(home[0].id)});for(let i=0;i<${extra};i++)${name}.push({...copied,id:copied.id+'-copy-'+i});export{${name} as index};`)})});
 const nav=page.locator('.insp-pages'),numbers=nav.locator('button[aria-label]:visible');
 const cases=[least,least+6].flatMap(n=>{const middle=Math.ceil(n/2)+1;return[[n,2,`1 2 ${n}`],[n,middle,`1 ${middle} ${n}`],[n,n,`1 ${n-1} ${n}`]]});
 for(const [count,at,shown] of cases){
  pages=count;await page.goto(`${locale==='zh'?'/zh/':'/'}?page=${at}`);await expect(nav.locator('[aria-current=page]')).toHaveText(String(at));
  for(const width of [390,360]){await page.setViewportSize({width,height:844});const where=`page ${at} of ${count} at ${width}`;
   expect((await numbers.allTextContents()).join(' '),where).toBe(shown);
   const boxes=await nav.locator('button:visible').evaluateAll(bs=>bs.map(b=>{const r=b.getBoundingClientRect();return{top:Math.round(r.top),left:r.left,right:r.right,width:r.width,height:r.height}}));
   expect(boxes.length,where).toBe(shown.split(' ').length+2);expect(new Set(boxes.map(b=>b.top)).size,where).toBe(1);
   for(const b of boxes){expect(b.left,where).toBeGreaterThanOrEqual(0);expect(b.right,where).toBeLessThanOrEqual(width);expect(Math.min(b.width,b.height),where).toBeGreaterThanOrEqual(44)}}
 }
 await page.setViewportSize({width:1440,height:900});expect((await numbers.allTextContents()).join(' ')).toBe(cases.at(-1)[2]);
});

// From six pages on some numbers are hidden on phones (feed-groups.ts pageSlots), so only the buttons shown are measured.
test('a page opened by address shows its own cards, and on phones the page bar keeps to one line with arrows',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/zh/?page=2');
 const nav=page.locator('.insp-pages');await expect(nav.locator('[aria-current=page]')).toHaveText('2');
 await expect(nav.getByRole('button',{name:'上一页'})).toBeEnabled();await expect(nav.getByRole('button',{name:'下一页'})).toBeVisible();
 const tops=await nav.locator('button:visible').evaluateAll(bs=>bs.map(b=>Math.round(b.getBoundingClientRect().top)));expect(new Set(tops).size).toBe(1);
 for(const b of await nav.locator('button:visible').all())expect((await b.boundingBox()).height).toBeGreaterThanOrEqual(44);
 await nav.getByRole('button',{name:'上一页'}).click();await expect(page).not.toHaveURL(/[?&]page=/);await page.goBack();await expect(page).toHaveURL(/[?&]page=2/);await expect(nav.locator('[aria-current=page]')).toHaveText('2');
});
test('the slash key focuses the search, except while typing',async({page})=>{
 await page.goto('/zh');await expect(page.locator('.insp-search input')).toBeVisible();
 await expect(async()=>{await page.keyboard.press('/');await expect(page.locator('.insp-search input')).toBeFocused({timeout:500})}).toPass();
 await page.keyboard.type('a/b');await expect(page.locator('.insp-search input')).toHaveValue('a/b');
});

test('phones get a tab bar fixed to the bottom that marks the current page, and the vertical feed loads the next page by scrolling; wide screens and no-JavaScript visitors keep the header links',async({page,browser,baseURL})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/zh/browse/design-motion');
 // Design videos belong to 灵感; the 视频 tab is the signed-in owner's only (videos-owner.spec.mjs).
 const bar=page.locator('.site-tabbar');await expect(bar.locator('a')).toHaveCount(4);await expect(bar.locator('a[aria-current=page]')).toHaveText('灵感');
 await page.evaluate(()=>scrollTo(0,document.body.scrollHeight/2));
 const box=await bar.boundingBox();expect(Math.round(box.y+box.height),'fixed to the viewport bottom').toBe(844);
 await expect(page.locator('.site-nav-links')).toBeHidden();
 await page.goto('/zh');await page.evaluate(()=>document.fonts.ready);
 const count=()=>page.locator('.insp-feed>.insp-card').count();
 // The prerendered page lists every card; hydration trims it to the first batch.
 await expect.poll(count).toBeLessThanOrEqual(60);const before=await count();
 // Scroll to the marker, not the page's end: on a slow machine a jump to the end can pass the marker between two frames.
 await expect(async()=>{await page.evaluate(()=>document.querySelector('.insp-more')?.scrollIntoView({block:'end'}));expect(await count()).toBeGreaterThan(before)}).toPass();
 await page.setViewportSize({width:1440,height:900});await expect(bar).toBeHidden();await expect(page.locator('.site-nav-links')).toBeVisible();
 const bare=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844},baseURL}),q=await bare.newPage();await q.goto('/zh/docs');await expect(q.locator('.site-nav-links')).toBeVisible();await bare.close();
});

// Owner, 2026-12-04: the default is Curated (score, freshness, no long runs of one section, tag, author or gallery); the old
// default is Recently added (?sort=added) and ?sort=curated stays the editorial order, so old links keep their meaning.
test('Curated mixes the first page and every sort is one switch away, kept in the address',async({page})=>{
 const cards=page.locator('.insp-feed:not(.home-picks)>.insp-card'),ids=()=>cards.locator('.insp-card-open').evaluateAll(as=>as.map(a=>a.closest('.insp-sponsor')?'sponsor':a.pathname.split('/').pop()));
 const home=items.filter(i=>!pageOfItem(i)),byId=new Map(items.map(i=>[i.id,i]));
 const added=[...home].sort((a,b)=>Date.parse(b.addedAt)-Date.parse(a.addedAt)).slice(0,pageSize).map(i=>i.id),editorial=home.slice(0,pageSize).map(i=>i.id),best=homeIds(curated(home)).slice(0,pageSize);
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh');await expect(cards).toHaveCount(pageSize);
 await page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));
 const sort=page.getByRole('combobox',{name:'排序',exact:true});await expect(sort).toHaveValue('default');await expect(sort.locator('option:checked')).toHaveText('精选');
 await expect(sort.locator('option')).toHaveText(['精选','最近收录','编辑顺序','最近核对','按名称']);
 const first=await ids();expect(first).toEqual(best);
 // Page 1 mixes the sections, and no section runs longer than two cards in a row. Official products are few (25 of 514), so the
 // first 24 cards may hold none (#581 cut them from 28; the first product ranks 26th): they only have to be on the page.
 const sections=curated(home).slice(0,perPage).map(i=>i.id).map(id=>sectionOfItem(byId.get(id)));
 for(const s of ['web','design-motion'])expect(sections.slice(0,pageSize),s).toContain(s);expect(sections).toContain('interface');
 expect(sections.some((s,i)=>i>1&&s===sections[i-1]&&s===sections[i-2])).toBe(false);
 for(const [value,url,list] of [['added',/\/zh\?sort=added$/,added],['curated',/\/zh\?sort=curated$/,editorial],['default',/\/zh$/,best]]){
  await sort.selectOption(value);await expect(page).toHaveURL(url);await expect.poll(ids).toEqual(list);
 }
 await page.goto('/zh?sort=added');await expect.poll(ids).toEqual(added);await expect(sort).toHaveValue('added');
 // A section page ranks its own references the same way.
 await page.goto('/zh/browse/design-motion');await expect.poll(ids).toEqual(curated(items.filter(i=>sectionOfItem(i)==='design-motion')).slice(0,pageSize).map(i=>i.id));
 // Phones: a topic's results carry the sorts as text tabs.
 await page.setViewportSize({width:390,height:844});await page.goto('/zh?topic=saas-home');
 await page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));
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
 expect(await page.evaluate(()=>{return [...document.querySelectorAll('body *')].map(e=>[getComputedStyle(e).viewTransitionName,Boolean(e.closest('dialog'))]).filter(([n])=>n!=='none')}),'only the opened picture travels; the other cards stay in the page').toEqual([['cover',true]]);
 await page.keyboard.press('ArrowRight');await expect(page).not.toHaveURL(new RegExp(href+'\\?'));await page.keyboard.press('ArrowLeft');await expect(page).toHaveURL(new RegExp(href+'\\?'));
 await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();await expect(page).toHaveURL(/\/browse\/web\?sort=curated$/);await expect(opener).toBeFocused();await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(before);
 // Native forward/back restores the dialog rather than leaving the detail URL over a closed list.
 await page.goForward();await expect(dialog).toBeVisible();await page.goBack();await expect(dialog).not.toBeVisible();await expect.poll(()=>page.evaluate(()=>scrollY)).toBe(before);
 expect(await page.evaluate(()=>window.transitions.filter(r=>r.error))).toEqual([]);
});

test('motion preference changes stop video downloads and playback; offscreen videos pause',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.addInitScript(()=>{window.transitionCalls=0;const start=document.startViewTransition?.bind(document);if(start)document.startViewTransition=update=>{window.transitionCalls++;return start(update)}});
 // The first batch of cards can all be sites or pictures (a week of gallery additions), so load more until a video card arrives.
 // Once every section has loaded, the feed also loads more by itself near the button, so wait for growth instead of an exact count.
 await page.goto('/zh');const first=page.locator('.insp-feed video').first(),cards=page.locator('.insp-feed:not(.home-picks)>.insp-card'),more=page.getByRole('button',{name:/^加载更多/});await expect(cards).toHaveCount(pageSize);
 for(let count=pageSize;!await first.count();count=await cards.count()){await more.click({timeout:2000}).catch(()=>{});await expect.poll(async()=>await first.count()>0||await cards.count()>count).toBe(true)}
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
 const grid=()=>page.locator('.insp-feed:not(.home-picks)').evaluate(g=>{const rs=[...g.querySelectorAll(':scope>.insp-card')].map(c=>c.getBoundingClientRect()),top=Math.round(rs[0].top);return {perRow:rs.filter(r=>Math.round(r.top)===top).length,width:Math.round(rs[0].width),sideways:g.scrollWidth>g.clientWidth+1}});
 for(const language of ['zh','en'])for(const width of [320,390,1440]){
  await page.setViewportSize({width,height:900});await page.goto(language==='en'?'/':'/zh');await expect(page.locator('nav[aria-label="全部参考"]')).toHaveCount(0);await expect(page.locator('.insp-card').first()).toBeVisible();await page.evaluate(()=>document.fonts.ready);
  const sample=await page.evaluate(probe);expect(grade(sample).over,`${language} ${width}`).toEqual([]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const meta=page.locator('.work-text').first();await expect(meta).toHaveCSS('opacity','1');await expect(meta.locator('small')).toBeVisible();// a YouTube card has no avatar, so the credit text is what every card shows
  if(width<=390){
   // Phones: two equal columns from the first card on.
   const [a,b,c]=await page.locator('.insp-feed>.insp-card').evaluateAll(cs=>cs.slice(0,3).map(c=>{const r=c.getBoundingClientRect();return {top:Math.round(r.top),width:Math.round(r.width),bottom:r.bottom}}));
   expect(a.top,`${language} ${width} first row`).toBe(b.top);expect(c.top).toBeGreaterThanOrEqual(Math.floor(a.bottom));
   expect(Math.abs(a.width-b.width),`${language} ${width} equal columns`).toBeLessThanOrEqual(1);expect(a.width*2,`${language} ${width} fills the width`).toBeGreaterThan(width*.8);
   // A post card's avatar stays visible on phones. The home's first page can be all sites after a site batch, so check it where post cards always are.
   await page.goto(language==='en'?'/en/browse/design-motion':'/zh/browse/design-motion');await expect(page.locator('.work-text:has(.insp-vcard-avatar)').first().locator('.insp-vcard-avatar')).toBeVisible();
  }else{
   // Desktop: three to a row under a full-width lead (2026-12-25), nothing sideways, no strip arrows.
   const w=await grid();expect(w.sideways,`${language} ${width} sideways`).toBe(false);expect(w.perRow,`${language} ${width} per row`).toBe(3);expect(w.width).toBe(400);
   await expect(page.locator('.insp-controls')).toHaveCount(0);
  }
 }
 // A wide screen keeps the page width (the shell stops at 1280px), so the row stays three cards and nothing scrolls sideways.
 await page.setViewportSize({width:1920,height:1080});await page.goto('/zh');await expect(page.locator('.insp-card').first()).toBeVisible();await page.evaluate(()=>document.fonts.ready);
 const w=await grid();expect(w.sideways).toBe(false);expect(w.perRow).toBe(3);
});


test('direct details support keyboard navigation without the transitions API',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(document,'startViewTransition',{value:undefined}));
 await page.goto('/zh/inspiration/raycast?sort=curated');await hydrated(page);await page.getByRole('button',{name:'下一个',exact:true}).focus();await expect(page.locator('h1')).toHaveText('Raycast');
 await page.keyboard.press('ArrowRight');await expect(page.locator('h1')).toHaveText('Resend');await expect(page).toHaveURL(/\/inspiration\/resend\?sort=curated$/);
 await page.keyboard.press('ArrowLeft');await expect(page.locator('h1')).toHaveText('Raycast');
 await page.keyboard.press('Escape');await expect(page).toHaveURL(/\/zh\?sort=curated$/);await expect(page.locator('.insp-feed')).toBeVisible();
});

// Delay the real update callback so several key events arrive before a transition commits.
for(const mode of ['modal','page'])test(`rapid detail arrows preserve every navigation intent in ${mode} mode`,async({page})=>{
 await page.addInitScript(()=>{const start=document.startViewTransition?.bind(document);if(start)document.startViewTransition=update=>start(async()=>{await new Promise(resolve=>setTimeout(resolve,100));return update()})});
 const list=items.filter(i=>i.category==='landing'||(i.category==='practice'&&!['motion','interaction','branding','brand'].includes(i.tag.toLowerCase())));
 if(mode==='modal'){await page.goto('/zh/browse/web?sort=curated');await page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));await page.locator('.insp-card-open').first().click();await expect(page.getByRole('dialog')).toBeVisible();}
 else {await page.goto(`/zh/inspiration/${list[0].id}?sort=curated&in=web`);await hydrated(page)}
 await page.getByRole('button',{name:'下一个',exact:true}).focus();
 const arrows=async(key,count)=>page.evaluate(({key,count,mode})=>{const target=mode==='modal'?document.querySelector('dialog'):window;for(let i=0;i<count;i++)target.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}))},{key,count,mode});
 await arrows('ArrowRight',5);await expect(page).toHaveURL(new RegExp(`/inspiration/${list[5].id}\\?`));
 await arrows('ArrowLeft',2);await expect(page).toHaveURL(new RegExp(`/inspiration/${list[3].id}\\?`));
 await page.keyboard.press('Escape');await expect(page).toHaveURL(/\/browse\/web\?sort=curated$/);await expect(page.locator('.insp-feed')).toBeVisible();
});

// The prerendered page ignores input until React has taken it over.
const hydrated=page=>page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));
// Videos (2026-12-08): the compact masthead, the wider gallery, the screening room, its copy and keyboard rules, and the phone search.
// Only the signed-in owner sees them (2026-12-28): `@owner` runs a test on the owner's site (owner-site.mjs).
const videoItems=items.filter(i=>pageOfItem(i)==='videos');
const noteIds=videoItems.filter(i=>['想法：','素材：','手法：'].every(l=>i.focus.zh.includes(l))).map(i=>i.id);
const mediaIds=new Set(Object.keys(JSON.parse(fs.readFileSync(new URL('../website/src/x-media.json',import.meta.url),'utf8'))));
test('Videos: the first row of videos is on the first 1440x900 screen, and the rights line closes the page',{tag:'@owner'},async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh/browse/videos');await hydrated(page);
 const first=page.locator('.insp-own .insp-card').first();await expect(first.locator('.work-text b')).toBeVisible();
 // Polled: the card is redrawn when its full record lands, and a box read in between is null.
 await expect.poll(async()=>{const box=await first.locator('.work-text b').boundingBox();return box?box.y+box.height:Infinity}).toBeLessThanOrEqual(900);
 await expect(page.locator('.insp-head .insp-rights')).toHaveCount(0);await expect(page.locator('.insp-head p')).toHaveCount(0);await expect(page.locator('.insp-end .insp-end-links a[href="/zh/submit"]')).toBeVisible();await expect(page.locator('.insp-end .insp-end-rights')).toBeVisible();
 // the title row, the bar and the gallery share one left and right edge (the 1680px shell)
 const edges=await page.evaluate(()=>['.insp-head .insp-title','.insp-bar>.site-shell','.insp-own'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.right]}));
 for(const [left,right] of edges){expect(Math.abs(left-edges[0][0])).toBeLessThan(1);expect(Math.abs(right-edges[0][1])).toBeLessThan(1)}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
});
test('Videos: the gallery has four columns at 1440, five at 1920, two on phones and one at 320',{tag:'@owner'},async({page})=>{
 // Columns are the distinct left edges of the cards on the first row.
 const columns=async(width)=>{await page.setViewportSize({width,height:900});await page.goto('/zh/browse/videos');await hydrated(page);await expect(page.locator('.insp-own .insp-card').first()).toBeVisible();return page.locator('.insp-own .insp-card').evaluateAll(lis=>new Set(lis.map(li=>Math.round(li.getBoundingClientRect().left))).size)};
 expect(await columns(1440)).toBe(4);expect(await columns(1920)).toBe(5);expect(await columns(390)).toBe(2);expect(await columns(320)).toBe(1);
});
test('Videos on phones: search and sort are reachable from the page',{tag:'@owner'},async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/zh/browse/videos');await hydrated(page);
 await expect(page.locator('.search-dock .insp-search-open')).toBeVisible();await expect(page.locator('.insp-result-select')).toBeVisible();
});
test('Videos: an empty search says so and offers a way out',{tag:'@owner'},async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh/browse/videos?q=zzzzqqqq');await hydrated(page);
 const empty=page.locator('.inspiration-empty');await expect(empty).toBeVisible();await expect(empty.locator('.insp-empty-title')).toContainText('zzzzqqqq');await expect(empty.getByRole('button',{name:'清除筛选'})).toBeVisible();await expect(empty.locator('.insp-empty-types button')).not.toHaveCount(0);
});
test('Videos: the screening room puts the stage beside the notes on desktop and above them on phones, with the three labelled notes',{tag:'@owner'},async({page})=>{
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
test('Videos on phones: the notes can be scrolled to, in the dialog and on the page of its own',{tag:'@owner'},async({page})=>{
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
test('Videos: copy link confirms once per click and, when the clipboard refuses, offers the address to copy by hand',{tag:'@owner'},async({page,context})=>{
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
 // The line that offers the address wraps inside the toolbar, in both languages and at both widths.
 for(const [prefix,name] of [['/zh','复制链接'],['','Copy link']])for(const width of [1440,390]){await refused.setViewportSize({width,height:900});await refused.goto(`${prefix}/inspiration/${id}`);await hydrated(refused);
  await refused.getByRole('button',{name}).click();await expect(refused.getByRole('alert')).toBeVisible();
  expect(await refused.evaluate(()=>document.documentElement.scrollWidth-innerWidth),`${prefix||'/en'} at ${width}`).toBeLessThanOrEqual(0)}
});
test('Videos: arrow keys belong to a focused video and do not step to the next work',{tag:'@owner'},async({page})=>{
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
test('Videos: the English screening room labels its notes Idea, Elements and Technique, at 16px',{tag:'@owner'},async({page})=>{
 const id=enNoteIds[0];test.skip(!id,'no video carries the three English note labels');
 await page.setViewportSize({width:1440,height:900});await page.goto(`/inspiration/${id}`);await hydrated(page);
 await expect(page.locator('.insp-detail-notes .insp-note-label')).toHaveText(['Idea','Elements','Technique']);
 // The labels are one kind of heading: the first two are hidden visually but stay in the tree for screen readers.
 await expect(page.locator('.insp-detail-notes dt').first()).toHaveClass(/insp-visually-hidden/);
 await expect(page.locator('.insp-note p').first()).toHaveCSS('font-size','16px');
});
test('Videos: dark mode keeps the screening room on an ink stage and the page without overflow',{tag:'@owner'},async({page})=>{
 const id=noteIds[0];test.skip(!id,'no video carries the three note labels');
 await page.emulateMedia({colorScheme:'dark'});await page.setViewportSize({width:1440,height:900});await page.goto(`/zh/inspiration/${id}`);await hydrated(page);
 await expect(page.locator('.insp-stage')).toBeVisible();
 expect(await page.locator('.insp-stage').evaluate(e=>getComputedStyle(e).backgroundColor)).toBe('rgb(29, 31, 35)');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
});
test('Videos: reduced motion shows the play glyph in place of autoplay and attaches no video file',{tag:'@owner'},async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:1440,height:900});await page.goto('/zh/browse/videos');await hydrated(page);
 const cards=page.locator('.insp-own .insp-vcard');await expect(cards.first()).toBeVisible();
 await expect(cards.locator('.insp-vcard-play').first()).toBeVisible();
 expect(await cards.locator('video').evaluateAll(vs=>vs.filter(v=>v.getAttribute('src')||v.currentSrc).length)).toBe(0);
});
test('a section whose cards fail to load says so and the retry loads them',async({page})=>{
 let blocked=true;await page.route(/\/cards-zh-design-motion-[^/]*\.js|\/zh\/cards\/design-motion-\d+\.json/,r=>blocked?r.abort():r.continue());
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh/browse/design-motion');await hydrated(page);
 const alert=page.locator('.insp-state[role=alert]');await expect(alert).toBeVisible();
 blocked=false;await alert.getByRole('button',{name:'重试'}).click();
 await expect(page.locator('.insp-feed>.insp-card').first()).toBeVisible();
});
test('offline, a visited page opens from the service worker cache, with its query',async({browser})=>{
 const context=await browser.newContext({serviceWorkers:'allow',baseURL:'http://127.0.0.1:4197'});
 try{
  const page=await context.newPage();await page.setViewportSize({width:1440,height:900});
  await page.goto('/zh/browse/design-motion');await hydrated(page);
  await page.waitForFunction(()=>navigator.serviceWorker.ready.then(()=>true));await page.reload();
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await context.setOffline(true);
  await page.goto('/zh/browse/design-motion?q=offline-check');
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
 }finally{await context.close()}
});
test('Videos: keyboard alone goes from filter to card, dialog, copy and back to the card',{tag:'@owner'},async({page,context})=>{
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

// One size for every card (owner, 2026-12-31; docs/design-system.md 12.36). Whatever a list holds: one column wide, one frame, one height
// of words, and pictures, names and source lines each on one line across a row.
const even=(page,list='.work-grid')=>page.locator(list).first().evaluate(g=>{const box=e=>e.getBoundingClientRect(),r=v=>Math.round(v),bad=[],rows=new Map();
 const cards=[...g.children].filter(c=>box(c).width),cover=c=>box(c.querySelector('a>:first-child')),base=cards[0],size=c=>[r(box(c).width),r(box(c).height),r(cover(c).width),r(cover(c).height)];
 const same=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<=1);
 for(const c of cards){const name=c.querySelector('.work-text b').textContent;if(!same(size(c),size(base)))bad.push(`${name}: ${size(c)} beside ${size(base)}`);
  const ratio=cover(c).width/cover(c).height;if(Math.abs(ratio-16/9)>.03)bad.push(`${name}: frame ${ratio}`);
  for(const e of c.querySelectorAll('.work-text>*')){const b=box(e);if(b.left<box(c).left-1||b.right>box(c).right+1||b.bottom>box(c.querySelector('.work-text')).bottom+1)bad.push(`${name}: ${e.className||e.tagName} leaves its card`)}
  for(const mark of c.querySelectorAll('.insp-play,.insp-vcard-play'))if(box(mark).width>cover(c).width/2)bad.push(`${name}: a mark covers the picture`);
  const top=r(box(c).top);rows.set(top,[...rows.get(top)??[],c])}
 for(const row of rows.values())for(const s of ['a>:first-child','.work-text b','.work-note','.work-text small']){const t=row.flatMap(c=>c.querySelector(s)??[]).map(e=>box(e).top);if(!t.length)continue;if(Math.max(...t)-Math.min(...t)>1)bad.push(`${s} off its line: ${row.map(c=>c.textContent.slice(0,12))}`)}
 const tops=[...rows.keys()].sort((a,b)=>a-b),steps=tops.slice(1).map((t,i)=>t-tops[i]);if(steps.length&&Math.max(...steps)-Math.min(...steps)>1)bad.push(`row steps ${steps}`);
 const widths=[...rows.values()].map(x=>x.length);if(widths.slice(0,-1).some(n=>n!==widths[0]))bad.push(`cards in a row ${widths}`);
 return {bad,columns:widths[0]}});
test('every card in every list of works takes the same space, in both languages and at every width',async({page})=>{
 test.setTimeout(150000);
 for(const prefix of ['/zh',''])for(const path of ['','/browse/web','/browse/interface','/browse/design-motion','/collections','/collections/ai-product-websites','/collections/still-life','/collections/pricing-pages','/collections/big-type-layouts','/inspiration/linear']){
  await page.setViewportSize({width:1440,height:900});await page.goto(prefix+path||'/');await hydrated(page);await page.evaluate(()=>document.fonts.ready);
  for(const [width,columns] of [[1440,3],[820,2],[390,2],[320,2]]){await page.setViewportSize({width,height:900});
   await expect.poll(()=>even(page),`${prefix}${path} at ${width}`).toEqual({bad:[],columns})}
 }
});
// Drumtype, for one, is 4:5: its drum grid is at the bottom and its letters appear above it as it plays, so no 16:9 window shows the work.
test('a tall cover stands whole in its frame, still and moving, in the feed and in a related card',async({page})=>{
 test.skip(!downloaded,'crops are worked out from our own files');
 // Whatever leads the home now: its first loop that stands whole and its first site that fills the frame.
 const front=[...fronts.zh.ids,...fronts.zh.lead].map(id=>homeLibrary.items.find(i=>i.id===id)),whole=front.find(i=>i.crop==='whole'&&homeLibrary.media[i.id]?.video).id,filled=front.find(i=>i.crop!=='whole'&&i.kind==='official-site').id;
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:900});await page.goto('/zh');await hydrated(page);const card=page.locator(`.insp-card-open[data-id="${whole}"]`);await card.scrollIntoViewIfNeeded();
  for(const part of ['.insp-loop>img','.insp-loop>video'])await expect(card.locator(part)).toHaveCSS('object-fit','contain');
  await expect(page.locator(`.insp-card-open[data-id="${filled}"] img`).first()).toHaveCSS('object-fit','cover');
 }
 // Drumtype's related works (x-tonasy99-825399) and a collection: the related works of a detail and a collection read the same place.
 for(const [path,holder] of [['/zh/inspiration/x-tonasy99-825399','.insp-still'],['/zh/collections/micro-interactions','.collection-cover']]){
  await page.goto(path);await hydrated(page);const held=page.locator(`${holder}[style*="contain"]`).first();await held.scrollIntoViewIfNeeded();await expect(held.locator('img').first()).toHaveCSS('object-fit','contain');
 }
});
test('a card reads name, note and source, asks for its picture at its own width, and the rights notice closes the page',async({page})=>{
 const byId=new Map(library.items.map(i=>[i.id,i]));
 for(const [path,locale] of [['/zh','zh'],['/','en']]){
  await page.setViewportSize({width:1440,height:900});await page.goto(path);await hydrated(page);
  // Every picture of ours offers the browser each size we keep, and says how wide it is drawn.
  const pictures=await page.locator('.insp-feed .insp-card-open img:not(.insp-vcard-avatar)').evaluateAll(els=>els.map(e=>({src:e.getAttribute('src'),srcset:e.getAttribute('srcset')??'',sizes:e.getAttribute('sizes')??''}))),ours=pictures.filter(p=>own(p.src));
  if(downloaded)expect(ours.length).toBeGreaterThan(10);
  for(const p of ours){expect(p.src).toMatch(/-640\.webp$/);expect(p.srcset).toBe(widths.map(w=>`${p.src.replace('-640.webp',`-${w}.webp`)} ${w}w`).join(', '));expect(p.sizes).toMatch(/400px$/)}
  await expect(page.locator('.insp-feed video[poster]')).toHaveCount(0);
  const card=page.locator('.insp-card').first(),id=await card.locator('.insp-card-open').getAttribute('data-id'),note=(await card.locator('.work-note').textContent()).replace(/^(为什么选它：|Why: )/,'');
  expect(note).not.toMatch(/^(想法|Idea)\s*[：:]/);expect(byId.get(id).focus[locale].toLowerCase()).toContain(note.slice(0,20).toLowerCase());
  await expect(card.locator('.work-note')).toHaveCSS('font-size','16px');await expect(card.locator('.work-text small')).toHaveCSS('font-size','13px');await expect(card.locator('.insp-card-open')).not.toHaveAttribute('aria-label');
  for(const part of ['.work-text b','.work-note','.work-text small'])expect(await page.locator(`.insp-feed ${part}`).evaluateAll(es=>es.filter(e=>!e.textContent.trim()).length),part).toBe(0);
  await expect(page.locator('.insp-head .insp-rights')).toHaveCount(0);await expect(page.locator('.insp-end-rights')).toBeVisible();
  const feed=await page.locator('.insp-feed:not(.home-picks)').boundingBox();expect((await page.locator('.insp-end-rights').boundingBox()).y).toBeGreaterThanOrEqual(feed.y+feed.height-1);
 }
});
test('Next follows the order the feed shows',async({page})=>{
 const home=homeOrder(curated(items.filter(i=>!pageOfItem(i))),fronts.zh),last=fronts.zh.ids.length-1;await page.goto('/zh');await hydrated(page);
 await page.locator(`.insp-card-open[href="/zh/inspiration/${home[last].id}"]`).click();
 // After the issue's last pick comes the first of All works.
 const dialog=page.getByRole('dialog');await expect(page).toHaveURL(new RegExp(`/${home[last].id}(\\?|$)`));await dialog.getByRole('button',{name:'下一个'}).click();await expect(page).toHaveURL(new RegExp(`/${home[last+1].id}(\\?|$)`));
});
test('a sponsored entry is labelled and two columns wide, its row stays even, and no entry has the flag now',async({page})=>{
 await page.goto('/zh?sort=name');await hydrated(page);await expect(page.locator('.insp-feed>.insp-card')).toHaveCount(pageSize);await expect(page.locator('.is-sponsored')).toHaveCount(0);
 const ids=await page.locator('.insp-card-open').evaluateAll(as=>as.map(a=>a.dataset.id)),paid=[ids[2],ids[5]],flag=until=>page.route(/\/(?:zh|en)\/cards\/[^/]+\.json$/,async route=>{const response=await route.fetch(),file=await response.json();for(const i of file.items)if(paid.includes(i.id))i.sponsored={until};await route.fulfill({response,json:file})});
 // The first page's own cards come with the page's script; the flag is set there too.
 const script=until=>page.route(/\/assets\/cards-[^/]+\.js$/,async route=>{const response=await route.fetch(),body=await response.text();await route.fulfill({response,body:body.replaceAll(new RegExp(`(\\{["\`]?id["\`]?:["\`](?:${paid.join('|')})["\`],)`,'g'),`$1"sponsored":{"until":"${until}"},`)})});
 await flag('2999-01-01');await script('2999-01-01');
 for(const [width,span] of [[1440,2],[820,2],[390,2]]){
  await page.setViewportSize({width,height:900});await page.goto('/zh?sort=name');await hydrated(page);const wide=page.locator('.is-sponsored');await expect(wide).toHaveCount(1);
  await expect(wide.locator('.insp-card-ai')).toContainText('赞助');await expect(wide.locator('.insp-card-out')).toHaveAttribute('rel','sponsored noreferrer');
  // Only the first is wide; a second one is still labelled.
  const second=page.locator('.insp-card',{has:page.locator(`[data-id="${paid[1]}"]`)});await expect(second.locator('.insp-card-ai')).toContainText('赞助');await expect(second.locator('.insp-card-out')).toHaveAttribute('rel','sponsored noreferrer');
  const look=await page.locator('.insp-feed').evaluate(g=>{const w=g.querySelector('.is-sponsored'),box=e=>e.getBoundingClientRect(),one=g.querySelector('.insp-card:not(.is-sponsored)'),gap=parseFloat(getComputedStyle(g).columnGap),row=[...g.children].filter(c=>Math.abs(box(c).top-box(w).top)<1),pic=c=>box(c.querySelector('a>:first-child')).height;
   return {span:(box(w).width+gap)/(box(one).width+gap),heights:row.map(pic),tall:row.map(c=>box(c).height),full:row.reduce((n,c)=>n+box(c).width+gap,-gap)-box(g).width}});
  expect(look.span).toBeCloseTo(span,1);expect(Math.max(...look.heights)-Math.min(...look.heights)).toBeLessThanOrEqual(1);expect(Math.max(...look.tall)-Math.min(...look.tall)).toBeLessThanOrEqual(1);expect(Math.abs(look.full),'no gap in its row').toBeLessThanOrEqual(1);
 }
 await page.unrouteAll();await flag('2020-01-01');await script('2020-01-01');await page.goto('/zh?sort=name');await hydrated(page);await expect(page.locator('.insp-feed>.insp-card')).toHaveCount(pageSize);await expect(page.locator('.is-sponsored')).toHaveCount(0);
});

// Audit item M7 (2026-12-30): the title area was 549 to 729px tall at 1440. The whole first row stands on the first screen.
test('the first row of work stands high on the first screen, on a desktop and on a phone',async({page})=>{
 for(const [width,height,most] of [[1440,900,{'':360,'/browse/web':400,'/browse/interface':400,'/browse/design-motion':480}],[390,844,{'':400,'/browse/web':440}]]){
  await page.setViewportSize({width,height});
  for(const prefix of ['/zh',''])for(const [route,top] of Object.entries(most)){
   await page.goto(prefix+route||'/');await hydrated(page);await page.evaluate(()=>document.fonts.ready);const at=`${prefix}${route} ${width}`;
   const box=await page.locator('.insp-card').first().boundingBox();expect(box.y,`${at}: first work`).toBeLessThanOrEqual(top);expect(box.y+box.height,`${at}: its words`).toBeLessThanOrEqual(height);
   if(width===1440)expect(Math.round(await page.locator('.insp-title h1').evaluate(h=>h.getBoundingClientRect().height/parseFloat(getComputedStyle(h).lineHeight))),`${at}: one line`).toBe(1);
  }
 }
});

// M7: the home's search field on phones, and the Jump and Feedback buttons on small tablets, stood on the text whichever way the reader went.
// On phones the two buttons are part of the tab bar and stay (docs/design-system.md 12.41).
for(const reducedMotion of ['no-preference','reduce'])test(`narrow screens: what floats over the text leaves on the way down and is back on the way up, ${reducedMotion}`,async({page})=>{
 await page.emulateMedia({reducedMotion});
 for(const [route,width] of [['/zh',390],['/docs/install',700]]){
  await page.setViewportSize({width,height:844});await page.goto(route);await hydrated(page);const round=page.locator('.site-feedback>button'),search=page.locator('.search-dock .insp-search-open'),bar=page.locator('nav.site-tabbar');
  const float=width<651?search:round,shown=()=>float.evaluateAll(bs=>bs.map(b=>getComputedStyle(b).opacity)),all=v=>Array(width<651?1:2).fill(v);
  await expect.poll(shown,`${route} top`).toEqual(all('1'));
  await page.mouse.move(195,400);await page.mouse.wheel(0,900);await expect.poll(shown,`${route} down`).toEqual(all('0'));if(width<651)await expect(bar).toBeVisible();
  // Out of the way for the finger too, and never out of reach of a keyboard.
  expect(await float.first().evaluate(b=>{const r=b.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.site-feedback,.search-dock')}),route).toBeNull();
  if(reducedMotion==='reduce')expect(await float.first().evaluate(b=>getComputedStyle(b).translate)).toBe('none');
  await page.keyboard.press('Tab');await float.first().focus();await expect.poll(()=>float.first().evaluate(b=>getComputedStyle(b).opacity),`${route} focused`).toBe('1');await float.first().evaluate(b=>b.blur());
  await page.mouse.wheel(0,-200);await expect.poll(shown,`${route} up`).toEqual(all('1'));
 }
 for(const route of ['/zh','/docs/install','/zh/inspiration/linear']){
 await page.setViewportSize({width:390,height:844});await page.goto(route);await hydrated(page);await page.mouse.move(195,400);await page.mouse.wheel(0,900);await expect(page.locator('html[data-away]')).toHaveCount(1);
 const bar=await page.locator('nav.site-tabbar').boundingBox();for(const b of await page.locator('.site-feedback>button').all()){const box=await b.boundingBox();expect(box.y).toBeGreaterThanOrEqual(bar.y-1);await expect.poll(()=>b.evaluate(e=>getComputedStyle(e).opacity)).toBe('1')}
 }
});

// M7: on phones the way into the reference pack was a bare bookmark.
test('a reference says "add to reference pack" in words at every width, once',async({page})=>{
 for(const [prefix,add] of [['/zh','加入参考包'],['','Add to reference pack']])for(const width of [320,390,768,1440]){
  await page.setViewportSize({width,height:844});await page.goto(prefix+'/inspiration/linear');await hydrated(page);const button=page.getByRole('button',{name:add,exact:true}),at=`${prefix||'en'} ${width}`;
  await expect(button,at).toHaveCount(1);await expect(button.locator('span')).toBeVisible();
  const [box,words]=await button.evaluate(b=>[b,b.querySelector('span')].map(e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width,height:r.height}}));
  expect(box.height,at).toBeGreaterThanOrEqual(44);expect(words.width,at).toBeGreaterThan(40);expect(words.left,at).toBeGreaterThanOrEqual(box.left);expect(words.right,at).toBeLessThanOrEqual(box.right);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),at).toBeLessThanOrEqual(0);
 }
});

// M7: a Chinese list showed the English name of a work whose own page has a Chinese title.
test('a card has the title its page has, in both languages, and the search finds a work by its Chinese title',async({page})=>{
 await page.setViewportSize({width:1440,height:900});
 const names=async route=>{await page.goto(route);await hydrated(page);return Object.fromEntries(await page.locator('.insp-feed .insp-card:not(.insp-sponsor)').evaluateAll(cs=>cs.map(c=>[c.querySelector('.insp-card-open').dataset.id,c.querySelector('.work-text b').textContent])))};
 for(const [route,locale] of [['/zh/browse/design-motion','zh'],['/browse/design-motion','en']]){
  const shown=Object.entries(await names(route));expect(shown.length).toBeGreaterThan(0);
  for(const [id,name] of shown){const r=library.items.find(r=>r.id===id);expect(name,`${route} ${id}`).toBe(locale==='zh'?r.titleZh??r.name:r.name)}
  if(locale==='zh')expect(shown.filter(([id])=>library.items.find(r=>r.id===id).titleZh).length).toBeGreaterThan(0);
 }
 await page.goto('/zh');await hydrated(page);await page.keyboard.press('ControlOrMeta+k');await page.locator('.gs-panel input').fill('万圣节幽灵');await expect(page.locator('.gs-panel [role=option]').filter({hasText:'万圣节幽灵'}).first()).toBeVisible();
});

// M7: the header said 接入 / Connect. The words are those of the install page; phones show the first word and keep the whole name.
test('the header offers to install the skill, and fits, at every width',async({page})=>{
 // An English header over a page whose text is Chinese only: the short label follows the button's language.
 await page.setViewportSize({width:800,height:844});await page.goto('/');await hydrated(page);await page.evaluate(()=>{document.documentElement.lang='zh-CN'});expect(await page.locator('.site-connect>span').evaluate(s=>s.getBoundingClientRect().width)).toBe(0);
 for(const [route,name,short] of [['/zh','安装技能','安装'],['/','Install the skill','Install']])for(const width of [320,360,390,430,651,768,1024,1241,1440]){
  await page.setViewportSize({width,height:844});await page.goto(route);await hydrated(page);const button=page.locator('.site-connect'),at=`${route} ${width}`;
  await expect(page.locator('.site-nav').getByRole('button',{name,exact:true}),at).toHaveCount(1);await expect(button,at).toBeVisible();
  const rest=await button.locator('span').evaluate(s=>s.getBoundingClientRect().width);if(width<=(route==='/'?1240:650))expect(rest,at).toBe(0);else expect(rest,at).toBeGreaterThan(20);
  expect(await button.evaluate(b=>b.firstChild.textContent),at).toBe(short);
  const parts=await page.locator('.site-wordmark,.site-nav-links,.site-nav-end>*').evaluateAll(es=>es.map(e=>e.getBoundingClientRect()).filter(r=>r.width).map(r=>({left:r.left,right:r.right,top:r.top,bottom:r.bottom})));
  for(const [i,a] of parts.entries()){expect(a.right,at).toBeLessThanOrEqual(width);for(const b of parts.slice(i+1))expect(a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1,`${at}: overlap`).toBe(false)}
 }
});

// Front-end round, 2027-01-01 (docs/design-system.md 12.39).
// Playwright turns the browser's back/forward cache off, so going back loads the page again: the case where the place used to be lost.
test('going back, or reloading, far down a feed returns to the same place with the same works',async({page})=>{
 // The place is the first card in view and where it stands, not the scroll offset: a heading that wraps when its font arrives moves that.
 const at=()=>page.evaluate(()=>{const all=[...document.querySelectorAll('.insp-card-open')],top=all.find(c=>c.getBoundingClientRect().top>100);return [top?.dataset.id,Math.round(top?.getBoundingClientRect().top/4),all.length]});
 for(const [width,height] of [[1440,900],[390,844]]){
  await page.setViewportSize({width,height});await page.goto('/zh/browse/design-motion');await page.locator('nav.site-tabbar').waitFor({state:'attached'});
  const cards=page.locator('.insp-card-open');
  await expect.poll(async()=>{await cards.last().evaluate(c=>c.scrollIntoView({behavior:'instant',block:'end'}));return cards.count()}).toBeGreaterThanOrEqual(pageSize*3);
  // Somewhere in the third batch, and settled: the end of the list has asked for its last batch by then.
  await page.waitForTimeout(800);await page.evaluate(n=>document.querySelectorAll('.insp-card-open')[n].scrollIntoView({behavior:'instant',block:'center'}),pageSize*2+8);
  await page.waitForTimeout(600);const left=await at();expect(left[2]).toBeGreaterThanOrEqual(pageSize*3);
  await page.evaluate(()=>location.assign('/zh/privacy'));await page.waitForURL('**/zh/privacy');await page.goBack();
  await expect.poll(at,`back at ${width}`).toEqual(left);
  await page.reload();await expect.poll(at,`reload at ${width}`).toEqual(left);
  // A new visit to the same address starts at the top with one batch.
  await page.goto('/zh/privacy');await page.goto('/zh/browse/design-motion');await page.locator('nav.site-tabbar').waitFor({state:'attached'});expect([await page.evaluate(()=>scrollY),(await at())[2]]).toEqual([0,pageSize]);
 }
});
test('a section with no match offers the whole library only when that has one, and English copy uses an English colon',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 const empty=page.locator('.inspiration-empty'),only=library.items.find(i=>i.id==='x-glamgraph_d-'||/sakujirin/i.test(i.name));expect(only).toBeTruthy();
 await page.goto('/browse/web?q=sakujirin');await expect(empty).toBeVisible();
 await expect(page.locator('.insp-query-chip')).toHaveText('Search: sakujirin');
 await expect(empty.locator('a')).toHaveAttribute('href','/?q=sakujirin');
 for(const el of [empty.locator('a'),empty.getByRole('button')])expect((await el.boundingBox()).height).toBeGreaterThanOrEqual(44);
 await empty.locator('a').click();await expect(page.locator('.insp-card-open').first()).toBeVisible();
 await page.goto('/browse/web?q=zzzqqq');await expect(empty).toBeVisible();await expect(empty.locator('a')).toHaveCount(0);
});
test('the first Tab skips the header, the header stays one row on a 360px phone, and search says Close where there is no Esc key',async({page})=>{
 for(const address of ['/','/docs','/collections','/submit','/inspiration/linear','/nope']){
  await page.goto(address);await page.locator('nav.site-tabbar').waitFor({state:'attached'});
  await page.keyboard.press('Tab');const skip=page.locator('.site-skip');await expect(skip,address).toBeFocused();await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');await page.keyboard.press('Tab');
  expect(await page.evaluate(()=>!document.activeElement.closest('.site-nav')&&document.activeElement!==document.body),address).toBe(true);
 }
 await page.setViewportSize({width:360,height:740});
 for(const address of ['/','/zh']){await page.goto(address);await page.locator('nav.site-tabbar').waitFor({state:'attached'});expect((await page.locator('.site-nav').boundingBox()).height,address).toBeLessThan(64);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(360)}
 // From the not-found page: the button opens the same search, whose empty answer suggests words that work.
 await page.goto('/nope');await page.locator('nav.site-tabbar').waitFor({state:'attached'});await page.locator('.not-found-links button').click();
 await expect(page.locator('.gs-word')).toBeVisible();await expect(page.locator('.gs-key')).toBeHidden();
 await page.locator('.gs-field input').fill('zzzqqq');await page.locator('.gs-empty .gs-chips button').first().click();await expect(page.locator('.gs-option').first()).toBeVisible();
 await page.locator('.gs-close').click();await expect(page.locator('.gs-panel')).toHaveCount(0);await expect(page.locator('.not-found-links button')).toBeFocused();
});
test('only a link within the page glides: no scroll does by itself, and none with reduced motion',async({page})=>{
 const how=()=>page.evaluate(()=>getComputedStyle(document.documentElement).scrollBehavior);
 await page.setViewportSize({width:1440,height:900});await page.goto('/collections/pricing-pages');await page.locator('nav.site-tabbar').waitFor({state:'attached'});expect(await how()).toBe('auto');
 const clicked=()=>page.evaluate(()=>{document.querySelector('.collection-see-all').click();return getComputedStyle(document.documentElement).scrollBehavior});
 expect(await clicked()).toBe('smooth');await expect(page.locator('#all-collections')).toBeInViewport();await expect.poll(how).toBe('auto');
 await page.emulateMedia({reducedMotion:'reduce'});expect(await clicked()).toBe('auto');
});
