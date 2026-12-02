import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'vite';
import {inspirationPlugin} from '../website/scripts/inspiration-split.mjs';
// Accounts on (src/account.ts): the inspiration page built with a Supabase project configured, against a stand-in for
// @supabase/supabase-js that keeps its session and its one table in localStorage. Google sign-in returns with ?code=, as
// the real redirect does. Nothing here reaches Supabase or Google.
const fixtureDir=path.resolve('.accounts-site');
const fake=`
const db=()=>JSON.parse(localStorage.getItem('fake-db')||'{}'),saveDb=d=>localStorage.setItem('fake-db',JSON.stringify(d));
const token='sb-fake-auth-token',user={id:'user-1',email:'reader@example.test',user_metadata:{full_name:'Reader'}};
const session=()=>localStorage.getItem(token)?{user}:null;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// Test controls: 'fake-read-delay' (ms), 'fake-write-delays' (ms per write, in order), 'fake-fail-writes' (how many writes fail).
const take=key=>{const list=JSON.parse(localStorage.getItem(key)||'[]');const v=list.shift();localStorage.setItem(key,JSON.stringify(list));return v||0};
export function createClient(url,key){
  if(!url||!key)throw new Error('not configured');
  const listeners=[];const emit=()=>listeners.forEach(fn=>fn('SIGNED_IN',session()));
  return {
    auth:{
      getSession:async()=>({data:{session:session()}}),
      onAuthStateChange:fn=>{listeners.push(fn);return {data:{subscription:{unsubscribe(){}}}}},
      signInWithOAuth:async({provider,options})=>{localStorage.setItem('fake-last-provider',provider);localStorage.setItem(token,'1');const u=new URL(options.redirectTo);u.searchParams.set('code','fake');location.assign(u.href);return {error:null}},
      signInWithOtp:async({email,options})=>{localStorage.setItem('fake-last-otp',JSON.stringify({email,redirect:options.emailRedirectTo}));return {error:null}},
      signOut:async()=>{localStorage.removeItem(token);listeners.forEach(fn=>fn('SIGNED_OUT',null));return {error:null}},
    },
    from:()=>({
      select:()=>({eq:(_c,id)=>({maybeSingle:async()=>{await sleep(+(localStorage.getItem('fake-read-delay')||0));return {data:db()[id]?{selection:db()[id]}:null,error:null}}})}),
      upsert:async row=>{const wait=take('fake-write-delays');const fails=+(localStorage.getItem('fake-fail-writes')||0);if(fails>0){localStorage.setItem('fake-fail-writes',String(fails-1));return {error:{message:'offline'}}}await sleep(wait);const d=db();d[row.user_id]=row.selection;saveDb(d);localStorage.setItem('fake-writes',String(+(localStorage.getItem('fake-writes')||0)+1));return {error:null}},
    }),
    rpc:async name=>{localStorage.setItem('fake-rpc',name);const d=db();delete d[user.id];saveDb(d);return {error:null}},
  };
}`;
let server,base;
test.beforeAll(async()=>{const dir=fixtureDir;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(path.join(dir,'src'),{recursive:true});fs.cpSync('../website/src',path.join(dir,'src'),{recursive:true});const modules=path.join(dir,'node_modules');if(!fs.existsSync(modules))fs.symlinkSync(path.resolve('../website/node_modules'),modules,'dir');
 fs.writeFileSync(path.join(dir,'fake-supabase.js'),fake);
 fs.writeFileSync(path.join(dir,'index.html'),'<html><head><meta name="description" content="Fixture"></head><body style="margin:0"><div id="root"></div><script type="module" src="/main.tsx"></script></body></html>');
 fs.writeFileSync(path.join(dir,'main.tsx'),`import {createRoot} from 'react-dom/client';import './src/site-styles';import {InspirationPage} from './src/InspirationPage';import {SponsorPage} from './src/SponsorPage';import {LocaleProvider} from './src/i18n/LocaleProvider';import {parseLocale} from './src/i18n/locale-route';const p=parseLocale(location.pathname);createRoot(document.getElementById('root')!).render(<LocaleProvider locale={p.locale} route={p.route}>{p.route==='/sponsor'?<SponsorPage/>:<InspirationPage detail={p.route==='/'?undefined:p.route.split('/')[2]}/>}</LocaleProvider>);`);
 server=await createServer({root:dir,configFile:false,plugins:[inspirationPlugin()],esbuild:{jsx:'automatic'},resolve:{alias:{'@supabase/supabase-js':path.join(dir,'fake-supabase.js')}},
  define:{__SHOW_TRANSLATION_DRAFTS__:'true',__SHOW_CASES__:'true',__BUILD_YEAR__:String(new Date().getUTCFullYear()),__SUPABASE__:JSON.stringify({url:'https://fake.supabase.test',key:'public-anon-key'})},server:{host:'127.0.0.1',port:0,fs:{allow:[dir,path.resolve('../website/node_modules')]}}});
 await server.listen();base=`http://127.0.0.1:${server.httpServer.address().port}`;
});
test.afterAll(async()=>{await server?.close();fs.rmSync(fixtureDir,{recursive:true,force:true})});
test.beforeEach(async({page})=>{await page.route(/^https:\/\//,r=>r.abort())});
const firstCard=page=>page.locator('.insp-feed>.insp-card').first();
// The fixture has no first-page cards, so the feed fills in as each section's records arrive and its first card can change
// while it loads (a page that mixes sections, 2026-12-02). Read the id once loading settles, then address that card by its id.
const cardId=async page=>{await page.waitForLoadState('networkidle');return (await firstCard(page).locator('.insp-card-open').getAttribute('href')).split('/').pop()};
const card=(page,id)=>page.locator('.insp-feed>.insp-card').filter({has:page.locator(`.insp-card-open[href$="/${id}"]`)});
const store=(page,key)=>page.evaluate(k=>localStorage.getItem(k),key);

test('signed out, saving a reference asks for sign-in and nothing is saved', async ({page})=>{
 await page.goto(base+'/zh');const header=page.locator('.site-nav .site-account');await expect(header).toHaveText('登录');
 await firstCard(page).locator('.insp-card-save').click();
 const dialog=page.getByRole('dialog',{name:'登录 Variant Design'});await expect(dialog).toBeVisible();
 await expect(dialog).toContainText('登录后就能收藏这条参考');await expect(dialog.getByRole('button',{name:'使用 Google 登录'})).toBeVisible();
 await expect(dialog).toContainText('只保存你的邮箱');await expect(dialog.getByRole('link',{name:'隐私说明'})).toHaveAttribute('href','/zh/privacy');
 await page.keyboard.press('Escape');await expect(dialog).toBeHidden();
 expect(await store(page,'variant-account-pending'),'a dismissed dialog does not resume the save later').toBeNull();
 await expect(page.locator('.inspiration-pack')).toHaveCount(0);expect(await store(page,'variant-inspiration-pack-v1')).toBeNull();
});

test('signing in with Google saves the reference that asked for it and cleans the address', async ({page})=>{
 await page.goto(base+'/zh');const id=await cardId(page);
 await card(page,id).locator('.insp-card-save').click();
 await page.getByRole('button',{name:'使用 Google 登录'}).click();
 await expect(page.locator('.site-nav .site-account')).toHaveAttribute('aria-label','账号: reader@example.test');
 await expect(page).toHaveURL(base+'/zh');expect(await store(page,'fake-last-provider')).toBe('google');
 await expect(card(page,id).locator('.insp-card-save')).toHaveAttribute('aria-pressed','true');
 await expect(page.locator('.inspiration-pack')).toContainText('保存在你的账号里');
 expect(JSON.parse(await store(page,'fake-db'))['user-1']).toEqual({[id]:{use:'',avoid:''}});
});

test('the first sign-in imports the pack this browser saved before, notes included, then clears it', async ({page})=>{
 await page.goto(base+'/zh');const id=await cardId(page);
 await page.evaluate(id=>localStorage.setItem('variant-inspiration-pack-v1',JSON.stringify({[id]:{use:'Study the rhythm',avoid:''}})),id);
 await page.reload();await expect(page.locator('.inspiration-pack')).toHaveCount(0);
 await page.locator('.site-nav .site-account').click();await page.getByRole('button',{name:'使用 Google 登录'}).click();
 await expect(page.locator('.inspiration-pack textarea').first()).toHaveValue('Study the rhythm');
 await expect.poll(()=>store(page,'variant-inspiration-pack-v1')).toBeNull();
 expect(JSON.parse(await store(page,'fake-db'))['user-1']).toEqual({[id]:{use:'Study the rhythm',avoid:''}});
});

test('signed in, changes are written to the account and a failed write says so', async ({page})=>{
 await page.goto(base+'/zh');await page.evaluate(()=>localStorage.setItem('sb-fake-auth-token','1'));await page.reload();
 const id=await cardId(page);await card(page,id).locator('.insp-card-save').click();
 await expect.poll(async()=>JSON.parse(await store(page,'fake-db')||'{}')['user-1']).toEqual({[id]:{use:'',avoid:''}});
 await page.evaluate(()=>localStorage.setItem('fake-fail-writes','99'));
 await page.locator('.inspiration-pack textarea').first().fill('A note');
 await expect(page.getByRole('alert').filter({hasText:'没能把收藏保存到账号'})).toBeVisible();
});

test('the email link is sent to the address given, and briefs ask for sign-in too', async ({page})=>{
 await page.goto(base+'/zh');await page.locator('.site-nav .site-account').click();
 const dialog=page.getByRole('dialog');await dialog.getByLabel('邮箱').fill('reader@example.test');await dialog.getByRole('button',{name:'发送登录链接'}).click();
 await expect(dialog.getByRole('status')).toContainText('登录链接已发到 reader@example.test');
 expect(JSON.parse(await store(page,'fake-last-otp'))).toEqual({email:'reader@example.test',redirect:base+'/zh'});
 await dialog.getByRole('button',{name:'关闭'}).click();
 await firstCard(page).locator('.insp-card-open').click();
 await page.getByRole('button',{name:'生成参考指令'}).click();
 await expect(page.getByRole('dialog',{name:'登录 Variant Design'})).toContainText('登录后就能生成参考指令');
});

test('the account menu signs out and deletes the account', async ({page})=>{
 await page.goto(base+'/zh');await page.evaluate(()=>localStorage.setItem('sb-fake-auth-token','1'));await page.reload();
 const menu=page.locator('.site-nav .site-account');await menu.click();
 await expect(page.locator('.site-account-panel')).toContainText('reader@example.test');
 await page.getByRole('button',{name:'退出登录'}).click();await expect(menu).toHaveText('登录');
 await page.evaluate(()=>localStorage.setItem('sb-fake-auth-token','1'));await page.reload();
 await page.locator('.site-nav .site-account').click();await page.getByRole('button',{name:'删除账号'}).click();
 await expect(page.locator('.site-account-panel')).toContainText('不能恢复');
 await page.getByRole('button',{name:'确认删除账号和全部收藏'}).click();
 await expect(page.locator('.site-nav .site-account')).toHaveText('登录');expect(await store(page,'fake-rpc')).toBe('delete_my_account');
});

test('a save made while the account pack is still loading is kept and written', async ({page})=>{
 await page.goto(base+'/zh');const id=await cardId(page);
 await page.evaluate(id=>{localStorage.setItem('fake-db',JSON.stringify({'user-1':{}}));localStorage.setItem('fake-read-delay','1500');localStorage.setItem('sb-fake-auth-token','1')},id);
 await page.reload();await expect(page.locator('.site-nav .site-account')).toHaveAttribute('aria-label',/reader@example\.test/);
 await card(page,id).locator('.insp-card-save').click();
 await expect(card(page,id).locator('.insp-card-save')).toHaveAttribute('aria-pressed','true');
 await expect.poll(async()=>JSON.parse(await store(page,'fake-db'))['user-1'],{timeout:6000}).toEqual({[id]:{use:'',avoid:''}});
 await expect(card(page,id).locator('.insp-card-save')).toHaveAttribute('aria-pressed','true');
});

test('a slow earlier write never overwrites a newer note', async ({page})=>{
 await page.goto(base+'/zh');await page.evaluate(()=>localStorage.setItem('sb-fake-auth-token','1'));await page.reload();
 const id=await cardId(page);await page.evaluate(()=>localStorage.setItem('fake-write-delays',JSON.stringify([1200,0])));
 await card(page,id).locator('.insp-card-save').click();
 const note=page.locator('.inspiration-pack textarea').first();await page.waitForTimeout(600);await note.fill('Newest note');
 await expect.poll(async()=>JSON.parse(await store(page,'fake-db')||'{}')['user-1']?.[id]?.use,{timeout:6000}).toBe('Newest note');
 await page.waitForTimeout(1500);expect(JSON.parse(await store(page,'fake-db'))['user-1'][id].use).toBe('Newest note');
});

test('an import whose first write failed is cleared after the next write succeeds, so a removed reference stays removed', async ({page})=>{
 await page.goto(base+'/zh');const id=await cardId(page);
 await page.evaluate(id=>{localStorage.setItem('variant-inspiration-pack-v1',JSON.stringify({[id]:{use:'',avoid:''}}));localStorage.setItem('fake-fail-writes','1');localStorage.setItem('sb-fake-auth-token','1')},id);
 await page.reload();await expect(page.getByRole('alert').filter({hasText:'没能把收藏保存到账号'})).toBeVisible();
 expect(await store(page,'variant-inspiration-pack-v1'),'a failed import keeps the browser copy').not.toBeNull();
 await card(page,id).locator('.insp-card-save').click();await expect(card(page,id).locator('.insp-card-save')).toHaveAttribute('aria-pressed','false');
 await expect.poll(()=>store(page,'variant-inspiration-pack-v1')).toBeNull();
 await page.reload();await expect(page.locator('.site-nav .site-account')).toHaveAttribute('aria-label',/reader@example\.test/);await page.waitForTimeout(500);
 await expect(card(page,id).locator('.insp-card-save')).toHaveAttribute('aria-pressed','false');
});


// The sponsor form (src/SponsorInquiry.tsx) posts to the project's RPC with the public key; no account needed.
const rpc=/fake\.supabase\.test\/rest\/v1\/rpc\/submit_sponsor_inquiry$/;
const fillInquiry=async page=>{await page.getByLabel('品牌').fill('Acme');await page.getByLabel('回复邮箱').fill('team@acme.test');await page.getByLabel('想介绍的产品网址').fill('https://acme.test');await page.getByLabel('想怎么合作、希望的时间').fill('下个月，案例页');};
// The footer's join block (owner request 2026-11-29): a sign-up pill that opens the lazy sign-in dialog, and a member line
// that shows only what member_stats() returns (supabase/migrations/20261129000000_member_stats.sql), cached for 12 hours.
test('the footer join block signs up through the same dialog and shows only real member totals', async ({page})=>{
 let calls=0,reply=[{members:null,yesterday:null}];
 await page.route('https://fake.supabase.test/rest/v1/rpc/member_stats',r=>{calls++;return r.fulfill({json:reply})});
 await page.goto(base+'/zh');const join=page.locator('.site-footer-join');
 await join.scrollIntoViewIfNeeded();await expect.poll(()=>calls,'asked once the footer is near').toBe(1);
 // Below the database's threshold: no number, the line says what an account is for, and no member pictures anywhere.
 await expect(join.locator('.site-footer-note')).toHaveText('收藏的参考换设备也在，还能一键生成参考指令。');
 await expect(page.locator('.site-footer-about img:not(.site-brandmark)')).toHaveCount(0);
 await expect(page.locator('.site-footer-pitch')).toHaveText('为用 AI 和 Claude Code 做设计的人，挑选网站、设计和创意视频灵感。');
 await expect(page.locator('.site-footer-legal')).toContainText(`© ${new Date().getUTCFullYear()}`);
 await join.getByRole('button',{name:'注册'}).click();
 const dialog=page.getByRole('dialog',{name:'登录 Variant Design'});await expect(dialog).toContainText('注册和登录是同一步');
 await page.keyboard.press('Escape');await expect(dialog).toBeHidden();
 // The empty answer is kept for 12 hours: a reload does not ask again.
 await page.reload();await page.locator('.site-footer-join').scrollIntoViewIfNeeded();await page.waitForTimeout(300);expect(calls).toBe(1);
 // A real total (and yesterday's sign-ups) replaces the line once the cache is gone.
 reply=[{members:1234,yesterday:12}];await page.evaluate(()=>localStorage.removeItem('variant-member-stats'));await page.reload();
 await page.locator('.site-footer-join').scrollIntoViewIfNeeded();
 await expect(page.locator('.site-footer-note')).toHaveText('加入 1,234 位成员，其中 12 位昨天刚注册。');
 reply=[{members:1234,yesterday:null}];await page.evaluate(()=>localStorage.removeItem('variant-member-stats'));await page.goto(base+'/en');
 await page.locator('.site-footer-join').scrollIntoViewIfNeeded();await expect(page.locator('.site-footer-note')).toHaveText('Join 1,234 members.');
 // Signed in, the block goes.
 await page.evaluate(()=>localStorage.setItem('sb-fake-auth-token','1'));await page.reload();
 await expect(page.locator('.site-footer-join')).toHaveCount(0);
});

test('the sponsor page sends an inquiry from its own form, without an account', async ({page})=>{
 const bodies=[];await page.route(rpc,async r=>{bodies.push({body:r.request().postDataJSON(),key:r.request().headers().apikey});await r.fulfill({status:204,body:''})});
 await page.goto(base+'/zh/sponsor');await page.locator('.home-action-primary[href="#inquiry"]').first().click();await expect(page.locator('#inquiry')).toBeInViewport();
 await fillInquiry(page);await page.getByRole('button',{name:'发送咨询'}).click();
 await expect(page.getByRole('status')).toHaveText('已收到。我们会用你留的邮箱回复。');
 expect(bodies).toEqual([{key:'public-anon-key',body:{brand:'Acme',contact_name:'',email:'team@acme.test',product_url:'https://acme.test',message:'下个月，案例页',language:'zh'}}]);
});
test('a failed inquiry keeps the form and offers GitHub; the hidden field stops scripts without sending', async ({page})=>{
 let calls=0;await page.route(rpc,async r=>{calls++;await r.fulfill({status:400,body:'{"message":"too_many_inquiries"}'})});
 await page.goto(base+'/zh/sponsor');await fillInquiry(page);await page.getByRole('button',{name:'发送咨询'}).click();
 const alert=page.getByRole('alert');await expect(alert).toContainText('没有发送成功');await expect(alert.getByRole('link',{name:'在 GitHub 上咨询'})).toHaveAttribute('href',/template=sponsorship\.md/);
 await expect(page.getByLabel('品牌')).toHaveValue('Acme');expect(calls).toBe(1);
 await page.locator('input[name="website"]').fill('spam',{force:true});await page.getByRole('button',{name:'发送咨询'}).click();
 await expect(page.getByRole('status')).toContainText('已收到');expect(calls).toBe(1);
});
