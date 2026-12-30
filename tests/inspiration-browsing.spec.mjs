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
// In the default order one reference of each seven leads its group (src/feed-groups.ts), so the feed shows the lead first.
const {canLead,groupLeads,homeWorks,pageSize,perPage,readLibrary,withSponsor}=await import('../website/scripts/inspiration-split.mjs');
const library=readLibrary(),asShown=(list,locale='zh')=>groupLeads(list,canLead(library,locale)).list;
// The default home as it is drawn, one id per place: the sixth is the sponsor card, booked or not.
const homeIds=(list,locale='zh')=>asShown(withSponsor(list),locale).map(i=>i?i.id:'sponsor');
const pixel=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=','base64');
test.beforeEach(async({page})=>{
 await page.route(/https:\/\//,r=>r.request().resourceType()==='image'?r.fulfill({contentType:'image/png',body:pixel}):r.request().resourceType()==='media'?r.fulfill({contentType:'video/webm',path:new URL('./fixtures/inspiration-motion.webm',import.meta.url).pathname}):r.abort());
 await page.route(/\/covers\/[\w.-]+\.webp$/,r=>r.fulfill({contentType:'image/png',body:pixel}));
});

test('the curated stream includes every kind on the home (Videos is its own page), pages and preserves shareable filters',async({page})=>{
 await page.setViewportSize({width:1280,height:360});await page.goto('/zh?utm_source=regression');
 const cards=page.locator('.insp-feed>.insp-card');await expect(cards).toHaveCount(pageSize);
 const expected=homeIds(curated(items.filter(i=>!pageOfItem(i))));
 expect(await cards.locator('.insp-card-open').evaluateAll(as=>as.map(a=>a.closest('.insp-sponsor')?'sponsor':a.pathname.split('/').pop()))).toEqual(expected.slice(0,pageSize));
 // Scrolling fills a page up to 98 cards (28 at a time); the rest are on numbered pages, so every reference is reachable and website
 // previews and X videos share the stream. A page's cards arrive as their section chunks land (reference-library.ts), so each round
 // reads the count once and waits for it to grow past that reading. Masonry puts the last card in the shortest column, so scroll to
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

// The library decides how many pages the feed has, so a longer feed is made from the built row list: copies of a home reference are
// added until it has the wanted number of pages. Everything else is the real page.
for(const locale of ['zh','en'])test(`with six pages and more, the page bar stays on one line on phones, ${locale}`,async({page})=>{
 const home=items.filter(i=>!pageOfItem(i)),least=Math.max(6,Math.ceil((home.length+1)/perPage));let pages=least;
 await page.route(/\/assets\/rows-[^/]+\.js$/,async route=>{const response=await route.fetch(),source=await response.text(),name=source.match(/export\{(\w+) as index\};?\s*$/)?.[1];expect(name).toBeTruthy();
  const extra=Math.max(0,(pages-1)*perPage-home.length);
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
 const cards=page.locator('.insp-feed>.insp-card'),ids=()=>cards.locator('.insp-card-open').evaluateAll(as=>as.map(a=>a.closest('.insp-sponsor')?'sponsor':a.pathname.split('/').pop()));
 const home=items.filter(i=>!pageOfItem(i)),byId=new Map(items.map(i=>[i.id,i]));
 const added=[...home].sort((a,b)=>Date.parse(b.addedAt)-Date.parse(a.addedAt)).slice(0,pageSize).map(i=>i.id),editorial=home.slice(0,pageSize).map(i=>i.id),best=homeIds(curated(home)).slice(0,pageSize);
 await page.setViewportSize({width:1440,height:900});await page.goto('/zh');await expect(cards).toHaveCount(pageSize);
 await page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));
 const sort=page.getByRole('combobox',{name:'排序',exact:true});await expect(sort).toHaveValue('default');await expect(sort.locator('option:checked')).toHaveText('精选');
 await expect(sort.locator('option')).toHaveText(['精选','最近收录','编辑顺序','最近核对','按名称']);
 const first=await ids();expect(first).toEqual(best);
 // Page 1 mixes the sections, and no section runs longer than two cards in a row.
 const sections=curated(home).slice(0,pageSize).map(i=>i.id).map(id=>sectionOfItem(byId.get(id)));
 for(const s of ['web','interface','design-motion'])expect(sections,s).toContain(s);
 expect(sections.some((s,i)=>i>1&&s===sections[i-1]&&s===sections[i-2])).toBe(false);
 for(const [value,url,list] of [['added',/\/zh\?sort=added$/,added],['curated',/\/zh\?sort=curated$/,editorial],['default',/\/zh$/,best]]){
  await sort.selectOption(value);await expect(page).toHaveURL(url);await expect.poll(ids).toEqual(list);
 }
 await page.goto('/zh?sort=added');await expect.poll(ids).toEqual(added);await expect(sort).toHaveValue('added');
 // A section page ranks its own references the same way.
 await page.goto('/zh/browse/design-motion');await expect.poll(ids).toEqual(asShown(curated(items.filter(i=>sectionOfItem(i)==='design-motion'))).slice(0,pageSize).map(i=>i.id));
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
 await page.goto('/zh');const first=page.locator('.insp-feed video').first(),cards=page.locator('.insp-feed>.insp-card'),more=page.getByRole('button',{name:/^加载更多/});await expect(cards).toHaveCount(pageSize);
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
 const grid=()=>page.locator('.insp-feed').evaluate(g=>{const rs=[...g.querySelectorAll(':scope>.insp-card:not(.insp-lead)')].map(c=>c.getBoundingClientRect()),top=Math.round(rs[0].top);return {perRow:rs.filter(r=>Math.round(r.top)===top).length,width:Math.round(rs[0].width),sideways:g.scrollWidth>g.clientWidth+1}});
 for(const language of ['zh','en'])for(const width of [320,390,1440]){
  await page.setViewportSize({width,height:900});await page.goto(language==='en'?'/':'/zh');await expect(page.locator('nav[aria-label="全部参考"]')).toHaveCount(0);await expect(page.locator('.insp-card').first()).toBeVisible();await page.evaluate(()=>document.fonts.ready);
  const sample=await page.evaluate(probe);expect(grade(sample).over,`${language} ${width}`).toEqual([]);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const meta=page.locator('.insp-card-meta').first();await expect(meta).toHaveCSS('opacity','1');await expect(meta.locator('small')).toBeVisible();// a YouTube card has no avatar, so the credit text is what every card shows
  if(width<=390){
   // Phones: the lead takes the full width, then two equal columns; the first two cards after it share a row.
   const [lead,...rest]=await page.locator('.insp-feed>.insp-card').evaluateAll(cs=>cs.slice(0,4).map(c=>{const r=c.getBoundingClientRect();return {top:Math.round(r.top),width:Math.round(r.width),bottom:r.bottom}}));
   expect(lead.width,`${language} ${width} lead`).toBeGreaterThan(width*.85);expect(rest[0].top,`${language} ${width} first row`).toBe(rest[1].top);expect(rest[0].top).toBeGreaterThanOrEqual(Math.floor(lead.bottom));
   expect(Math.abs(rest[0].width-rest[1].width),`${language} ${width} equal columns`).toBeLessThanOrEqual(1);expect(rest[0].width*2,`${language} ${width} fills the width`).toBeGreaterThan(width*.8);
   // A post card's avatar stays visible on phones. The home's first page can be all sites after a site batch, so check it where post cards always are.
   await page.goto(language==='en'?'/en/browse/design-motion':'/zh/browse/design-motion');await expect(page.locator('.insp-card-meta:has(.insp-vcard-avatar)').first().locator('.insp-vcard-avatar')).toBeVisible();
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
 const first=page.locator('.insp-own .insp-card').first();await expect(first.locator('.insp-card-meta b')).toBeVisible();
 // Polled: the card is redrawn when its full record lands, and a box read in between is null.
 await expect.poll(async()=>{const box=await first.locator('.insp-card-meta b').boundingBox();return box?box.y+box.height:Infinity}).toBeLessThanOrEqual(900);
 await expect(page.locator('.insp-head .insp-rights')).toHaveCount(0);await expect(page.locator('.insp-head p')).toHaveCount(0);await expect(page.locator('.insp-end .insp-end-links a[href="/zh/submit"]')).toBeVisible();await expect(page.locator('.insp-end .insp-end-rights')).toBeVisible();
 // the title row, the bar and the gallery share one left and right edge (the 1680px shell)
 const edges=await page.evaluate(()=>['.insp-head .insp-title','.insp-bar>.site-shell','.insp-own'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.right]}));
 for(const [left,right] of edges){expect(Math.abs(left-edges[0][0])).toBeLessThan(1);expect(Math.abs(right-edges[0][1])).toBeLessThan(1)}
 expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(0);
});
test('Videos: the gallery has four columns at 1440, five at 1920, two on phones and one at 320',{tag:'@owner'},async({page})=>{
 // Columns are the distinct left edges of the cards on the first row (masonry keeps each card in its column).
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

// The note speaks (owner, 2026-12-25): each card reads name, note, source and section; one of every seven leads.
const layout=page=>page.locator('.insp-feed').evaluate(g=>{const box=e=>e.getBoundingClientRect(),G=box(g),cards=[...g.children],id=c=>c.querySelector('.insp-card-open').pathname.split('/').pop(),bad=[];
 const boxes=cards.map(c=>[id(c),box(c.querySelector('.insp-card-open'))]);
 for(const c of cards)for(const e of c.querySelectorAll('.insp-card-open,.insp-line,.insp-say,.insp-card-meta b,.insp-card-meta small,.insp-how')){const r=box(e);if(r.width&&(r.left<G.left-1||r.right>G.right+1))bad.push(`${id(c)} ${e.className||e.tagName} leaves the feed`);
  if(e.matches('.insp-lead .insp-line')&&e.scrollHeight>e.clientHeight+6)bad.push(`${id(c)} lead note is cut`)}
 boxes.forEach(([a,x],i)=>boxes.slice(i+1,i+9).forEach(([b,y])=>{if(x.left<y.right-1&&y.left<x.right-1&&x.top<y.bottom-1&&y.top<x.bottom-1)bad.push(`${a} overlaps ${b}`)}));
 const rows={};for(const c of cards)if(!c.matches('.insp-lead'))(rows[Math.round(box(c).top)]??=[]).push(Math.round(box(c.querySelector('.insp-card-meta b')).top));
 return {bad,uneven:Object.values(rows).filter(r=>new Set(r).size>1).length,leads:cards.flatMap((c,i)=>c.matches('.insp-lead')?[[i,c.matches('.insp-flip')]]:[])}});
test('one of every seven leads with a larger image and its technique, sides alternate, and captions in a row start on one line',async({page})=>{
 const byId=new Map(library.items.map(i=>[i.id,i]));
 for(const [path,locale] of [['/zh','zh'],['/','en']]){
  await page.setViewportSize({width:1440,height:900});await page.goto(path);await page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));await page.evaluate(()=>document.fonts.ready);
  const {bad,uneven,leads}=await layout(page);expect(bad,path).toEqual([]);expect(uneven,`${path} rows with uneven captions`).toBe(0);
  expect(leads.length,path).toBeGreaterThan(1);leads.forEach(([at,flip],i)=>{expect(at%7,`${path} lead ${i} opens its group`).toBe(0);expect(flip).toBe(i%2===1)});
  const lead=page.locator('.insp-lead').first(),media=lead.locator('.insp-thumb,.insp-vcard-media').first(),grid=await page.locator('.insp-feed').boundingBox();
  expect(Math.round((await media.boundingBox()).width),'seven of twelve columns, 40px gutters').toBe(Math.round((grid.width-440)/12*7+240));
  await expect(lead.locator('.insp-line')).toHaveCSS('font-size','40px');await expect(lead.locator('.insp-line')).toHaveCSS('font-weight','200');await expect(lead.locator('.insp-how')).toBeVisible();
  // Every picture of ours offers the browser each size we keep, and says how wide it is drawn.
  const pictures=await page.locator('.insp-feed .insp-card-open img:not(.insp-vcard-avatar)').evaluateAll(els=>els.map(e=>({src:e.getAttribute('src'),srcset:e.getAttribute('srcset')??'',sizes:e.getAttribute('sizes')??'',lead:!!e.closest('.insp-lead')}))),ours=pictures.filter(p=>own(p.src));
  if(downloaded)expect(ours.length).toBeGreaterThan(10);
  for(const p of ours){expect(p.src).toMatch(/-640\.webp$/);expect(p.srcset).toBe(widths.map(w=>`${p.src.replace('-640.webp',`-${w}.webp`)} ${w}w`).join(', '));expect(p.sizes).toMatch(p.lead?/730px$/:/400px$/)}
  await expect(page.locator('.insp-feed video[poster]')).toHaveCount(0);
  // A plain card: name, note at 16px in ink without its label, one grey 13px line that never repeats the name.
  const card=page.locator('.insp-card:not(.insp-lead):has(.insp-line)').first(),id=(await card.locator('.insp-card-open').getAttribute('href')).split('/').pop(),note=await card.locator('.insp-line').textContent();
  expect(note).not.toMatch(/^(想法|Idea)\s*[：:]/);expect(byId.get(id).focus[locale].toLowerCase()).toContain(note.slice(0,20).toLowerCase());
  await expect(card.locator('.insp-line')).toHaveCSS('font-size','16px');await expect(card.locator('.insp-card-meta small')).toHaveCSS('font-size','13px');await expect(card.locator('.insp-card-open')).not.toHaveAttribute('aria-label');
  const repeats=await page.locator('.insp-card').evaluateAll(cs=>cs.filter(c=>{const p=v=>v.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');return p(c.querySelector('small span')?.textContent??'-')===p(c.querySelector('.insp-card-meta b').textContent)}).length);expect(repeats).toBe(0);
  // The rights notice closes the page on a desktop too.
  await expect(page.locator('.insp-head .insp-rights')).toHaveCount(0);await expect(page.locator('.insp-end-rights')).toBeVisible();
  const feed=await page.locator('.insp-feed').boundingBox();expect((await page.locator('.insp-end-rights').boundingBox()).y).toBeGreaterThanOrEqual(feed.y+feed.height-1);
 }
 // A sort the reader chose keeps exactly the order it names: nothing leads.
 await page.goto('/zh?sort=name');await expect(page.locator('.insp-feed>.insp-card')).toHaveCount(pageSize);await expect(page.locator('.insp-lead')).toHaveCount(0);
});
test('the longest and shortest notes fit their cards in both languages, and a reference without a picture says its name once',async({page})=>{
 test.setTimeout(120000);
 const {cardNote}=await importTs(new URL('../website/src/card-text.ts',import.meta.url).pathname);
 for(const [prefix,locale] of [['/zh','zh'],['','en']]){
  const length=i=>cardNote(i.focus[locale]||i.focus.zh).length,places=asShown(withSponsor(curated(items.filter(i=>!pageOfItem(i)))),locale),home=places.filter(Boolean),sorted=[...home].sort((a,b)=>length(a)-length(b));
  // The extremes sit deep in the feed, so their pages are opened whole.
  const at=i=>Math.floor(places.indexOf(i)/perPage)+1,ends=[sorted[0],sorted.at(-1)],bare=home.find(i=>!library.previews[i.id]&&!library.media[i.id]&&!i.video&&!i.portfolio&&!i.post&&!i.thread);
  // A complete preview inventory has no text-only site. Exercise a pictured site in that case.
  const sample=bare??home.find(i=>library.previews[i.id]&&!i.video&&!i.portfolio&&!i.post&&!i.thread&&!library.media[i.id]);
  expect(sample).toBeTruthy();
  for(const n of new Set([...ends,sample].map(at))){
   await page.setViewportSize({width:1440,height:900});await page.goto(`${prefix||'/'}?page=${n}`);await page.waitForFunction(()=>document.querySelector('nav.site-tabbar'));
   const cards=page.locator('.insp-feed>.insp-card'),want=Math.min(perPage,places.length-(n-1)*perPage);
   await expect(async()=>{const more=page.locator('.insp-more button');if(await more.count())await more.dispatchEvent('click',undefined,{timeout:1000}).catch(()=>{});expect(await cards.count()).toBe(want)}).toPass();
   for(const width of [1440,820,390,320]){await page.setViewportSize({width,height:900});await expect.poll(async()=>(await layout(page)).bad,`${locale} page ${n} at ${width}`).toEqual([])}
   for(const i of ends.filter(i=>at(i)===n)){const line=page.locator(`.insp-card:has(a[href$="/inspiration/${i.id}"]) :is(.insp-line,.insp-say)`);await expect(line).not.toHaveText('');const lines=await line.evaluate(e=>Math.round(e.clientHeight/parseFloat(getComputedStyle(e).lineHeight)));expect(lines).toBeGreaterThan(0);expect(lines).toBeLessThanOrEqual(8)}
   if(!bare&&at(sample)===n)await expect(page.locator(`.insp-card:has(a[href$="/inspiration/${sample.id}"]) .insp-thumb img`)).toHaveCount(1);
   if(bare&&at(bare)===n){const card=page.locator(`.insp-card:has(a[href$="/inspiration/${bare.id}"])`);await expect(card.locator('.insp-say')).toBeVisible();await expect(card.locator('.insp-line,.insp-thumb,img')).toHaveCount(0);expect((await card.locator('.insp-card-open').innerText()).split(bare.name).length-1).toBe(1)}
  }
 }
});
test('a lead that a filter makes still shows its technique, and Next follows the order the feed shows',async({page})=>{
 const live=()=>page.waitForFunction(()=>document.querySelector('nav.site-tabbar')),home=curated(items.filter(i=>!pageOfItem(i))),first=home.slice(0,homeWorks),can=canLead(library,'zh');
 // The home's cards carry Technique for the unfiltered leads only, so pick two filters whose references are all among those cards and whose lead is not one of them.
 const {splitReferences}=await import('../website/scripts/inspiration-split.mjs'),fx=new Map(splitReferences(library.items,sectionOfItem,{...library}).index.map(r=>[r.id,r.fx]));
 const built=new Set(groupLeads(withSponsor(first),can).leads.map(i=>i.id)),has=pair=>home.filter(i=>pair.every(c=>fx.get(i.id).includes(c))),group=c=>c.split(':')[0];
 const codes=[...new Set(first.flatMap(i=>fx.get(i.id)))],pair=codes.flatMap(a=>codes.filter(b=>group(a)<group(b)).map(b=>[a,b])).find(p=>{const list=has(p);return list.length&&list.every(i=>first.includes(i))&&groupLeads(list,can).leads.some(i=>!built.has(i.id))});
 expect(pair,'a pair of filters that makes a new lead').toBeTruthy();
 await page.goto(`/zh?f=${pair.join(',')}`);await live();await expect(page.locator('.insp-feed>.insp-card')).toHaveCount(has(pair).length);
 const made=groupLeads(has(pair),can).leads.length;await expect(page.locator('.insp-lead')).toHaveCount(made);await expect(page.locator('.insp-lead .insp-how')).toHaveCount(made);
 // When that record cannot load, the card stays and the page offers a retry.
 const records=/\/assets\/library-[^/]+\/zh\/[^/]+\.json/;let blocked=0;await page.route(records,r=>{blocked++;return r.abort()});
 await page.reload();await live();await expect(page.locator('.insp-state[role=alert]').getByRole('button',{name:'重试'})).toBeVisible();expect(blocked).toBeGreaterThan(0);await expect(page.locator('.insp-lead')).toHaveCount(made);await page.unroute(records);
 // A group whose lead moved to the front: Next goes from the lead to the card beside it, not to the lead's neighbour in the ranking.
 const places=withSponsor(home),shown=asShown(places).slice(0,pageSize),at=shown.findIndex((r,i)=>i%7===0&&places[i]!==r);expect(at).toBeGreaterThanOrEqual(0);
 await page.goto('/zh');await live();await page.locator(`.insp-card-open[href="/zh/inspiration/${shown[at].id}"]`).click();
 const dialog=page.getByRole('dialog');await expect(page).toHaveURL(new RegExp(`/${shown[at].id}(\\?|$)`));await dialog.getByRole('button',{name:'下一个'}).click();await expect(page).toHaveURL(new RegExp(`/${shown[at+1].id}(\\?|$)`));
});

// Audit item M7 (2026-12-30): the title area was 549 to 729px tall at 1440, and Websites opened with the home's own lead.
test('at 1440x900 the first work stands on the first screen, and no section opens with the home\'s lead',async({page})=>{
 await page.setViewportSize({width:1440,height:900});
 for(const prefix of ['/zh','']){
  let home='';
  for(const [route,most] of [['',360],['/browse/web',400],['/browse/interface',400],['/browse/design-motion',480]]){
   await page.goto(prefix+route||'/');await hydrated(page);await page.evaluate(()=>document.fonts.ready);const at=`${prefix}${route}`,lead=page.locator('.insp-lead').first();
   const box=await lead.boundingBox(),picture=await lead.locator('.insp-thumb,.insp-vcard-media').first().boundingBox(),title=await page.locator('.insp-title h1').evaluate(h=>h.getBoundingClientRect().height/parseFloat(getComputedStyle(h).lineHeight));
   expect(box.y,`${at}: first work`).toBeLessThanOrEqual(most);expect(Math.min(picture.y+picture.height,900)-picture.y,`${at}: its picture`).toBeGreaterThanOrEqual(Math.min(picture.height,380));expect(Math.round(title),`${at}: one line`).toBe(1);
   const id=await lead.locator('.insp-card-open').getAttribute('data-id');if(!route)home=id;else expect(id,at).not.toBe(home);
  }
 }
});

// M7: on phones the Jump and Feedback buttons, and the home's search field, stood on the text whichever way the reader went.
for(const reducedMotion of ['no-preference','reduce'])test(`phones: what floats over the text leaves on the way down and is back on the way up, ${reducedMotion}`,async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion});
 for(const route of ['/zh','/docs/install']){
  await page.goto(route);await hydrated(page);const round=page.locator('.site-feedback>button'),search=page.locator('.search-dock .insp-search-open'),bar=page.locator('nav.site-tabbar');
  const shown=async()=>[...await round.evaluateAll(bs=>bs.map(b=>getComputedStyle(b).opacity)),...await search.evaluateAll(bs=>bs.map(b=>getComputedStyle(b).opacity))],all=v=>Array(route==='/zh'?3:2).fill(v);
  await expect.poll(shown,`${route} top`).toEqual(all('1'));
  await page.mouse.move(195,400);await page.mouse.wheel(0,900);await expect.poll(shown,`${route} down`).toEqual(all('0'));await expect(bar).toBeVisible();
  // Out of the way for the finger too, and never out of reach of a keyboard.
  expect(await round.first().evaluate(b=>{const r=b.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.site-feedback')}),route).toBeNull();
  if(reducedMotion==='reduce')expect(await round.first().evaluate(b=>getComputedStyle(b).translate)).toBe('none');
  await page.keyboard.press('Tab');await round.first().focus();await expect.poll(()=>round.first().evaluate(b=>getComputedStyle(b).opacity),`${route} focused`).toBe('1');await round.first().evaluate(b=>b.blur());
  await page.mouse.wheel(0,-200);await expect.poll(shown,`${route} up`).toEqual(all('1'));
 }
 // A reference's page keeps both inside the tab bar, over nothing, so they stay.
 await page.goto('/zh/inspiration/linear');await hydrated(page);await page.mouse.move(195,400);await page.mouse.wheel(0,900);await expect(page.locator('html[data-away]')).toHaveCount(1);
 const bar=await page.locator('nav.site-tabbar').boundingBox();for(const b of await page.locator('.site-feedback>button').all()){const box=await b.boundingBox();expect(box.y).toBeGreaterThanOrEqual(bar.y-1);await expect.poll(()=>b.evaluate(e=>getComputedStyle(e).opacity)).toBe('1')}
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
 const names=async route=>{await page.goto(route);await hydrated(page);return Object.fromEntries(await page.locator('.insp-feed .insp-card:not(.insp-sponsor)').evaluateAll(cs=>cs.map(c=>[c.querySelector('.insp-card-open').dataset.id,c.querySelector('.insp-card-meta b').textContent])))};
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
