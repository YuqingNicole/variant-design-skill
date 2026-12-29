import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
// Anonymous event counts (website/src/tally.ts): the real site served by Vite with a stand-in Supabase address, once with
// counting on as in the production build and once as development leaves it. Nothing here reaches Supabase or GitHub.
const serve=async counting=>{
 const script=`import {createServer} from 'vite';const s=await createServer({cacheDir:'node_modules/.vite-events',logLevel:'error',server:{host:'127.0.0.1',port:0,hmr:false}${counting?",define:{__COUNT_EVENTS__:'true'}":''}});await s.listen();console.log('ready '+s.httpServer.address().port);`;
 // VERCEL_ENV=production on both: the development server must stay silent even then.
 const child=spawn(process.execPath,['--input-type=module','-e',script],{cwd:'../website',env:{...process.env,VERCEL_ENV:'production',VITE_SUPABASE_URL:'https://fake.supabase.test',VITE_SUPABASE_ANON_KEY:'public-anon-key'},stdio:['ignore','pipe','inherit']});
 const port=await new Promise((resolve,reject)=>{let out='';child.stdout.on('data',d=>{out+=d;const m=out.match(/ready (\d+)/);if(m)resolve(m[1])});child.on('exit',c=>reject(new Error('vite exited '+c)))});
 return {base:`http://127.0.0.1:${port}`,stop:()=>child.kill()};
};
let live,dev;
test.beforeAll(async()=>{test.setTimeout(90000);live=await serve(true);dev=await serve(false)});
test.afterAll(()=>{live?.stop();dev?.stop()});
test.describe.configure({timeout:90000});
const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*'};
// Every request to the counter, as sent. Links are stopped after the page's own listeners ran, so no test leaves the site.
// `choice` is the visitor's stored answer (website/src/choices.ts); null leaves the question open.
async function record(context,page,{status=204,choice={usage:true,marketing:true}}={}){
 const sent=[];
 if(choice)await context.addInitScript(c=>{localStorage.getItem('variant-choices')||localStorage.setItem('variant-choices',JSON.stringify({policy:1,...c}))},choice);
 await context.route(/^https:\/\//,r=>r.abort());
 await context.route(/\/rpc\/count_event$/,async r=>{const q=r.request();if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:cors});sent.push({url:q.url(),body:q.postDataJSON(),headers:await q.allHeaders()});return status?r.fulfill({status,headers:cors,body:''}):r.abort()});
 await context.route(/\/rpc\/submit_sponsor_inquiry$/,r=>r.fulfill({status:204,headers:cors,body:''}));
 await page.addInitScript(()=>addEventListener('click',e=>{if(e.target.closest?.('a[href]:not([href^="#"])'))e.preventDefault()}));
 return sent;
}
const open=async(page,url)=>{await page.goto(url);await expect(page.locator('nav.site-tabbar')).toBeAttached({timeout:60000})};
const events=sent=>sent.map(s=>[s.body.p_event,s.body.p_language,s.body.p_path]);
const github='.site-footer a[href="https://github.com/YuqingNicole/variant-design-skill"]';

test('each action sends one count that carries only the event, the language and the path',async({page,context})=>{
 await context.grantPermissions(['clipboard-read','clipboard-write']);await context.addCookies([{name:'probe',value:'1',url:'https://fake.supabase.test'}]);
 const sent=await record(context,page),expected=[];
 const step=async(name,act,...rows)=>{await act();expected.push(...rows);await expect.poll(()=>events(sent),name).toEqual(expected)};
 // Signed in: the count must still go out without the session.
 await page.addInitScript(()=>localStorage.setItem('sb-fake-auth-token',JSON.stringify({access_token:'secret-session',refresh_token:'secret-refresh',token_type:'bearer',expires_in:86400,expires_at:Math.floor(Date.now()/1000)+86400,user:{id:'user-1',email:'reader@example.test'}})));
 await open(page,live.base+'/?q=secret#private');
 await expect(page.locator('.site-nav .site-account')).toHaveAttribute('aria-label',/reader@example\.test/);
 await step('home: install command',async()=>{await page.locator('.site-connect').click();await page.locator('.connect-copy').first().click()},['copy_install_command','en','/']);
 await page.locator('.connect-copy').nth(1).click();await expect(page.locator('.connect-status')).toContainText('prompt');await page.keyboard.press('Escape');
 await step('home: GitHub',()=>page.locator(github).click(),['github_click','en','/']);
 await step('home: submit',()=>page.locator('.site-nav-links a[href="/submit"]').click(),['submit_cta','en','/']);
 await step('home: sponsor',()=>page.locator('.site-footer a[href="/sponsor"]').click(),['sponsor_cta','en','/']);
 await open(page,live.base+'/zh/docs/install');
 await step('docs: install command',()=>page.getByRole('button',{name:'复制安装命令'}).click(),['copy_install_command','zh','/docs/install']);
 await open(page,live.base+'/zh/skills');
 const code=page.locator('.skills-aside code');
 // Another skill's command is not ours to count; our own, selected and copied by hand, is.
 await code.nth(1).selectText();await page.keyboard.press('ControlOrMeta+c');
 await step('skills: install command by hand',async()=>{await code.first().selectText();await page.keyboard.press('ControlOrMeta+c')},['copy_install_command','zh','/skills']);
 await open(page,live.base+'/zh/submit');
 await page.locator('.site-nav-links a[href="/zh/submit"]').click();
 await step('submit: GitHub form',()=>page.locator('a[href$="/issues/new/choose"]').click(),['submit_cta','zh','/submit']);
 await open(page,live.base+'/zh/privacy');await page.locator('.privacy-page a[href$="/issues/new"]').click();
 await open(page,live.base+'/zh/sponsor');
 await step('sponsor: call to action',()=>page.locator('.home-action-primary[href="#inquiry"]').first().click(),['sponsor_cta','zh','/sponsor']);
 await page.getByLabel('品牌').fill('Acme');await page.getByLabel('回复邮箱').fill('team@acme.test');await page.getByLabel('想介绍的产品网址').fill('https://acme.test');await page.getByLabel('想怎么合作、希望的时间').fill('下个月');
 await step('sponsor: inquiry sent',()=>page.getByRole('button',{name:'发送咨询'}).click(),['sponsor_cta','zh','/sponsor']);
 await page.waitForTimeout(300);expect(events(sent),'nothing else was counted').toEqual(expected);
 for(const {url,body,headers} of sent){
  expect(url).toBe('https://fake.supabase.test/rest/v1/rpc/count_event');
  expect(Object.keys(body).sort()).toEqual(['p_event','p_language','p_path']);
  expect(headers.apikey).toBe('public-anon-key');
  for(const name of ['cookie','authorization','referer','x-client-info'])expect(headers[name],name).toBeUndefined();
  expect(JSON.stringify([body,headers])).not.toMatch(/secret|private|user-1|reader@|acme/i);
 }
});

test('an address with no page behind it is counted as /other, never sent',async({page,context})=>{
 const sent=await record(context,page),expected=[],uuid='550e8400-e29b-41d4-a716-446655440000';
 // The last one is a detail address nothing matches; the server marks it, as every 404 page, with noindex and no canonical link.
 await page.route('**/inspiration/'+uuid,async r=>{const res=await r.fetch();await r.fulfill({response:res,body:(await res.text()).replace('</head>','<meta name="robots" content="noindex"></head>')})});
 for(const path of ['/reader@example.test','/reader/'+uuid,'/inspiration/'+uuid]){
  await open(page,live.base+path);await page.locator(github).click();expected.push(['github_click','en','/other']);await expect.poll(()=>events(sent),path).toEqual(expected);
 }
});

test('a failing counter changes nothing on the page',async({page,context})=>{
 await context.grantPermissions(['clipboard-read','clipboard-write']);const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const status of [500,0]){
  const sent=await record(context,page,{status});await open(page,live.base+'/docs/install');
  await page.getByRole('button',{name:'Copy install command'}).click();await expect(page.locator('.docs-notice')).toContainText('Copied');
  await expect.poll(()=>sent.length).toBe(1);await context.unrouteAll();
 }
 expect(errors).toEqual([]);
});

// The one search term count goes through the same gate; it is sent from the phone's search page.
test('nothing is counted before the visitor accepts, after a decline or in a category left off',async({page,context})=>{
 await context.grantPermissions(['clipboard-read','clipboard-write']);await page.setViewportSize({width:390,height:844});
 const sent=await record(context,page,{choice:null}),terms=[];await context.route(/\/rpc\/log_search$/,r=>{if(r.request().method()!=='OPTIONS')terms.push(r.request().postDataJSON().p_term);return r.fulfill({status:204,headers:cors,body:''})});
 const search=async term=>{await page.locator('.insp-search-open').last().click();await page.locator('.search-sheet input').fill(term);await page.keyboard.press('Enter');await expect(page.locator('.search-sheet:not(.is-leaving)')).toHaveCount(0)};
 const act=async term=>{for(const link of [github,'.site-footer a[href="/submit"]','.site-footer a[href="/sponsor"]'])await page.locator(link).click();await search(term);await page.waitForTimeout(400)};
 const settings=async(...on)=>{await page.locator('.site-footer').getByRole('button',{name:'Cookie settings'}).click();for(const name of ['Usage counts','Marketing'])await page.getByRole('switch',{name}).setChecked(on.includes(name));await page.getByRole('button',{name:'Save'}).click();await expect(page.locator('.choice-card')).toHaveCount(0)};
 await open(page,live.base+'/');await expect(page.locator('.choice-card')).toBeVisible();
 await act('open question');expect([sent,terms],'no answer yet').toEqual([[],[]]);
 await page.getByRole('button',{name:'Decline'}).click();await act('declined');expect([sent,terms],'declined').toEqual([[],[]]);
 await settings('Usage counts');await act('usage');expect([events(sent).map(e=>e[0]),terms],'usage only').toEqual([['github_click','submit_cta'],['usage']]);
 await settings('Marketing');sent.length=terms.length=0;await act('marketing');expect([events(sent).map(e=>e[0]),terms],'marketing only').toEqual([['sponsor_cta'],[]]);
 await settings();sent.length=terms.length=0;await act('off again');expect([sent,terms],'turned off again').toEqual([[],[]]);
 await page.evaluate(()=>localStorage.clear());await page.reload();await page.getByRole('button',{name:'Accept'}).click();await act('accepted');expect([events(sent).map(e=>e[0]),terms],'accepted').toEqual([['github_click','submit_cta','sponsor_cta'],['accepted']]);
});

test('development sends no counts',async({page,context})=>{
 await context.grantPermissions(['clipboard-read','clipboard-write']);const sent=await record(context,page);
 await open(page,dev.base+'/docs/install');await page.getByRole('button',{name:'Copy install command'}).click();await expect(page.locator('.docs-notice')).toContainText('Copied');
 for(const link of [github,'.site-nav-links a[href="/submit"]','.site-footer a[href="/sponsor"]'])await page.locator(link).click();
 await page.waitForTimeout(500);expect(sent).toEqual([]);
});
