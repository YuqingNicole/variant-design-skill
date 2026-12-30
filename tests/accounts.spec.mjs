import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'vite';
import {articlesPlugin} from '../website/scripts/articles-split.mjs';
import {inspirationPlugin} from '../website/scripts/inspiration-split.mjs';
// Accounts on (src/account.ts): the inspiration page built with a Supabase project configured, against a stand-in for
// @supabase/supabase-js that keeps its session and its tables in localStorage (reference_packs in 'fake-db', any other table in
// 'fake-db-<table>'). Google sign-in returns with ?code=, as
// the real redirect does. Nothing here reaches Supabase or Google.
const fixtureDir=path.resolve('.accounts-site');
const fake=`
const dbKey=t=>t==='reference_packs'?'fake-db':'fake-db-'+t;
const db=(t='reference_packs')=>JSON.parse(localStorage.getItem(dbKey(t))||'{}'),saveDb=(d,t='reference_packs')=>localStorage.setItem(dbKey(t),JSON.stringify(d));
const token='sb-fake-auth-token',user={id:'user-1',email:'reader@example.test',user_metadata:{full_name:'Reader'}};
const session=()=>localStorage.getItem(token)?{user}:null;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// Test controls: 'fake-read-delay' (ms), 'fake-write-delays' (ms per write, in order), 'fake-fail-writes' (how many pack writes
// fail; 'fake-fail-writes-<table>' for another table), 'fake-missing-tables' (tables answered as PostgREST does before a migration).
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
    from:t=>{
      const missing=()=>JSON.parse(localStorage.getItem('fake-missing-tables')||'[]').includes(t)?{code:'PGRST205',message:"Could not find the table 'public."+t+"' in the schema cache"}:null;
      const failKey=t==='reference_packs'?'fake-fail-writes':'fake-fail-writes-'+t;
      return {
      select:col=>({eq:(_c,id)=>({maybeSingle:async()=>{await sleep(+(localStorage.getItem('fake-read-delay')||0));if(missing())return {data:null,error:missing()};return {data:db(t)[id]?{[col]:db(t)[id]}:null,error:null}}})}),
      upsert:async row=>{if(missing())return {error:missing()};const wait=take('fake-write-delays');const fails=+(localStorage.getItem(failKey)||0);if(fails>0){localStorage.setItem(failKey,String(fails-1));return {error:{message:'offline'}}}await sleep(wait);const d=db(t);d[row.user_id]=row.selection??row.terms;saveDb(d,t);localStorage.setItem('fake-writes',String(+(localStorage.getItem('fake-writes')||0)+1));return {error:null}},
    }},
    rpc:async name=>{localStorage.setItem('fake-rpc',name);const d=db();delete d[user.id];saveDb(d);return {error:null}},
  };
}`;
let server,base;
test.beforeAll(async()=>{const dir=fixtureDir;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(path.join(dir,'src'),{recursive:true});fs.cpSync('../website/src',path.join(dir,'src'),{recursive:true});const modules=path.join(dir,'node_modules');if(!fs.existsSync(modules))fs.symlinkSync(path.resolve('../website/node_modules'),modules,'dir');
 fs.writeFileSync(path.join(dir,'fake-supabase.js'),fake);
 fs.writeFileSync(path.join(dir,'index.html'),'<html><head><meta name="description" content="Fixture"><style>@layer base, site, lab, page;</style></head><body style="margin:0"><div id="root"></div><script type="module" src="/main.tsx"></script></body></html>');
 fs.writeFileSync(path.join(dir,'main.tsx'),`import {createRoot} from 'react-dom/client';import './src/site-styles';import {InspirationPage} from './src/InspirationPage';import {SponsorPage} from './src/SponsorPage';import {SkillsPage} from './src/SkillsPage';import {PrivacyPage} from './src/PrivacyPage';import {SubmitPage} from './src/SubmitPage';import {LibraryPage} from './src/LibraryPage';import {FeedbackButton} from './src/FeedbackButton';import {LocaleProvider} from './src/i18n/LocaleProvider';import {parseLocale} from './src/i18n/locale-route';const p=parseLocale(location.pathname);
// Pages with header rules in their own sheets load only on their route, as in src/main.tsx.
const own=p.route==='/about'?await import('./src/PaperLanding').then(m=><m.PaperLanding/>):p.route==='/pricing'?await import('./src/pricing').then(m=><m.PricingPage repositoryUrl="https://github.com/YuqingNicole/variant-design-skill"/>):p.route==='/docs'?await import('./src/GuidesPage').then(m=>m.guidesPage('/docs')):p.route==='/browse/design-motion'?<InspirationPage section="design-motion"/>:null;
createRoot(document.getElementById('root')!).render(<LocaleProvider locale={p.locale} route={p.route}>{own??(p.route==='/sponsor'?<SponsorPage/>:p.route==='/skills'?<SkillsPage/>:p.route==='/privacy'?<PrivacyPage/>:p.route==='/submit'?<SubmitPage/>:p.route==='/nope-xyz'?<LibraryPage view={{kind:'entry',slug:''}}/>:<InspirationPage detail={p.route==='/'?undefined:p.route.split('/')[2]}/>)}<FeedbackButton/></LocaleProvider>);`);
 server=await createServer({root:dir,configFile:false,plugins:[inspirationPlugin(),articlesPlugin()],esbuild:{jsx:'automatic'},resolve:{alias:{'@supabase/supabase-js':path.join(dir,'fake-supabase.js')}},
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
 // The dialog sits inside a .content-page: the pages' heading and link rules (content-pages.css) must not override its own.
 expect(await dialog.locator('h2').evaluate(h=>getComputedStyle(h).fontWeight)).toBe('500');
 expect(await dialog.getByRole('link',{name:'隐私说明'}).evaluate(a=>getComputedStyle(a).color)).toBe('rgb(29, 31, 35)');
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

// The pack's rows come from the index, which has stored names only (M7, 2026-12-30).
test('a pack on a Chinese page has the Chinese titles, also of works that are not on screen',async({page})=>{
 await page.goto(base+'/zh');await page.evaluate(()=>{localStorage.setItem('sb-fake-auth-token','1');localStorage.setItem('fake-db',JSON.stringify({'user-1':{'linear-pricing':{use:'',avoid:''}}}))});await page.reload();
 await expect(page.locator('.inspiration-pack legend')).toHaveText('Linear 定价页');
 await page.goto(base+'/');await expect(page.locator('.inspiration-pack legend')).not.toHaveText(/定价/);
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

// Videos are the owner's only since 2026-12-28 (src/videos-access.ts), and an account may have saved one before.
test('a saved video is not shown to other accounts, and its notes survive the next save', async ({page})=>{
 const video='x-agonyframe-619743',note={use:'The timing',avoid:''};
 await page.goto(base+'/zh');await page.evaluate(([video,note])=>{localStorage.setItem('fake-db',JSON.stringify({'user-1':{[video]:note}}));localStorage.setItem('sb-fake-auth-token','1')},[video,note]);await page.reload();
 const id=await cardId(page);await card(page,id).locator('.insp-card-save').click();
 await expect.poll(async()=>JSON.parse(await store(page,'fake-db'))['user-1']).toEqual({[video]:note,[id]:{use:'',avoid:''}});
 await expect(page.locator('.inspiration-pack fieldset')).toHaveCount(1);
});

test('a browser pack that holds a video is still imported, the hidden entry included', async ({page})=>{
 const video='x-agonyframe-619743',note={use:'The timing',avoid:''};
 await page.goto(base+'/zh');const id=await cardId(page),pack={[video]:note,[id]:{use:'Study the rhythm',avoid:''}};
 await page.evaluate(pack=>{localStorage.setItem('variant-inspiration-pack-v1',JSON.stringify(pack));localStorage.setItem('sb-fake-auth-token','1')},pack);await page.reload();
 await expect.poll(async()=>JSON.parse(await store(page,'fake-db')||'{}')['user-1']).toEqual(pack);
 await expect.poll(()=>store(page,'variant-inspiration-pack-v1')).toBeNull();await expect(page.locator('.inspiration-pack fieldset')).toHaveCount(1);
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

// Search history (src/search-history.ts, owner request 2026-12-12): signed in, a search used from the site-wide search or the
// phone sheet is saved to the account's search_history row; signed out, the account gets nothing and the site-wide search keeps no history.
const history=async page=>JSON.parse(await store(page,'fake-db-search_history')||'{}')['user-1'];
const signedIn=async(page,setup=()=>{})=>{await page.goto(base+'/zh');await page.evaluate(setup);await page.evaluate(()=>localStorage.setItem('sb-fake-auth-token','1'));await page.reload();await expect(page.locator('.site-nav .site-account')).toHaveAttribute('aria-label',/reader@example\.test/)};
const openGlobal=async page=>{await page.getByRole('button',{name:'搜索全站'}).click();const dialog=page.getByRole('dialog',{name:'搜索全站'});await expect(dialog).toBeVisible();return dialog};
// A result may be a filter value on the same page (`/zh?f=tone:dark`), so wait for any new address, not a new path.
const useResult=async(page,q)=>{const before=page.url(),dialog=await openGlobal(page);await dialog.getByRole('combobox').fill(q);await expect(dialog.getByRole('option').first()).toBeVisible();await page.keyboard.press('Enter');await page.waitForURL(u=>u.href!==before)};

test('signed out, the site-wide search saves nothing and shows no recent searches', async ({page})=>{
 await page.goto(base+'/zh');await useResult(page,'linear');
 await page.goto(base+'/zh');const dialog=await openGlobal(page);
 await expect(dialog.getByText('最近搜索')).toHaveCount(0);
 expect(await store(page,'fake-db-search_history')).toBeNull();expect(await store(page,'variant-design:search-history')).toBeNull();
});

test('signed in, opening a result saves the search, newest first without repeats; one search or all can be removed', async ({page})=>{
 await signedIn(page);
 await useResult(page,'  Linear ');await expect.poll(()=>history(page)).toEqual(['Linear']);
 await page.goto(base+'/zh');await useResult(page,'dark');await expect.poll(()=>history(page)).toEqual(['dark','Linear']);
 await page.goto(base+'/zh');await useResult(page,'linear');await expect.poll(()=>history(page),'a repeat in another case moves up').toEqual(['linear','dark']);
 await page.goto(base+'/zh');let dialog=await openGlobal(page);
 const recent=dialog.getByRole('region',{name:'最近搜索'});await expect(recent.getByRole('listitem')).toHaveText(['linear','dark']);
 await recent.getByRole('button',{name:'dark',exact:true}).click();await expect(dialog.getByRole('combobox')).toHaveValue('dark');await expect(dialog.getByRole('option').first()).toBeVisible();
 await dialog.getByRole('combobox').fill('');
 await recent.getByRole('button',{name:'删除“linear”'}).click();await expect(recent.getByRole('listitem')).toHaveText(['dark']);
 await expect.poll(()=>history(page)).toEqual(['dark']);
 await recent.getByRole('button',{name:'清空最近搜索'}).click();await expect(recent).toHaveCount(0);
 await expect.poll(()=>history(page)).toEqual([]);
 // English labels.
 await page.evaluate(()=>localStorage.setItem('fake-db-search_history',JSON.stringify({'user-1':['pricing']})));
 await page.goto(base+'/en');dialog=await page.getByRole('button',{name:'Search the site'}).click().then(()=>page.getByRole('dialog',{name:'Search the site'}));
 await expect(dialog.getByRole('region',{name:'Recent searches'}).getByRole('listitem')).toHaveText(['pricing']);
 await expect(dialog.getByRole('button',{name:'Remove “pricing”'})).toBeVisible();
});

test('the account keeps the newest twenty searches, read again each time the search opens', async ({page})=>{
 await signedIn(page,()=>localStorage.setItem('fake-db-search_history',JSON.stringify({'user-1':Array.from({length:20},(_,i)=>'term '+i)})));
 await useResult(page,'linear');
 await expect.poll(async()=>(await history(page))?.[0]).toBe('linear');
 const list=await history(page);expect(list).toHaveLength(20);expect(list.at(-1)).toBe('term 18');
 // Another device adds a search: the next open shows it.
 await page.goto(base+'/zh');await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem('fake-db-search_history'));d['user-1']=['from phone',...d['user-1']].slice(0,20);localStorage.setItem('fake-db-search_history',JSON.stringify(d))});
 const dialog=await openGlobal(page);await expect(dialog.getByRole('region',{name:'最近搜索'}).getByRole('listitem').first()).toHaveText('from phone');
});

test('a failed history write says so and is sent again with the next change; a missing table shows nothing', async ({page})=>{
 await signedIn(page,()=>{localStorage.setItem('fake-db-search_history',JSON.stringify({'user-1':['dark','linear']}));localStorage.setItem('fake-fail-writes-search_history','1')});
 let dialog=await openGlobal(page);const recent=dialog.getByRole('region',{name:'最近搜索'});
 await recent.getByRole('button',{name:'删除“dark”'}).click();
 await expect(dialog.getByRole('alert')).toHaveText('没能把搜索历史保存到账号，下次搜索时会再试。');
 expect(await history(page)).toEqual(['dark','linear']);
 await recent.getByRole('button',{name:'删除“linear”'}).click();
 await expect.poll(()=>history(page)).toEqual([]);await expect(dialog.getByRole('alert')).toHaveCount(0);
 // Before the migration runs: no list, no alert, nothing written, and the search still works.
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.evaluate(()=>{localStorage.setItem('fake-missing-tables',JSON.stringify(['search_history']));localStorage.removeItem('fake-db-search_history')});
 await page.goto(base+'/zh');await useResult(page,'linear');await page.goto(base+'/zh');dialog=await openGlobal(page);
 await expect(dialog.getByText('试试搜索')).toBeVisible();await expect(dialog.getByRole('region',{name:'最近搜索'})).toHaveCount(0);await expect(dialog.getByRole('alert')).toHaveCount(0);
 expect(await store(page,'fake-db-search_history')).toBeNull();expect(errors).toEqual([]);
});

test.describe('phone search sheet',()=>{
 test.use({viewport:{width:390,height:844}});
 const openSheet=async page=>{await page.locator('.search-dock .insp-search-open').click();const sheet=page.getByRole('dialog',{name:'搜索参考'});await expect(sheet).toBeVisible();return sheet};
 test('signed out it keeps its browser history; signed in that history moves into the account and new searches follow', async ({page})=>{
  await page.goto(base+'/zh');let sheet=await openSheet(page);
  await sheet.getByRole('searchbox').fill('pricing');await sheet.getByRole('button',{name:'搜索',exact:true}).click();
  await expect.poll(()=>store(page,'variant-design:search-history')).toBe('["pricing"]');expect(await store(page,'fake-db-search_history')).toBeNull();
  sheet=await openSheet(page);await sheet.getByRole('button',{name:'删除“pricing”'}).click();await expect.poll(()=>store(page,'variant-design:search-history')).toBeNull();
  await page.evaluate(()=>{localStorage.setItem('variant-design:search-history',JSON.stringify(['pricing','x']));localStorage.setItem('fake-db-search_history',JSON.stringify({'user-1':['dark']}));localStorage.setItem('sb-fake-auth-token','1')});
  await page.reload();await expect(page.locator('.site-nav .site-account')).toHaveAttribute('aria-label',/reader@example\.test/);
  sheet=await openSheet(page);
  await expect(sheet.locator('.search-chip-term>button:first-child')).toHaveText(['dark','pricing']);
  await expect.poll(()=>history(page)).toEqual(['dark','pricing']);await expect.poll(()=>store(page,'variant-design:search-history')).toBeNull();
  await sheet.getByRole('searchbox').fill('Linear');await sheet.getByRole('button',{name:'搜索',exact:true}).click();
  await expect.poll(()=>history(page)).toEqual(['Linear','dark','pricing']);expect(await store(page,'variant-design:search-history')).toBeNull();
  sheet=await openSheet(page);await sheet.getByRole('button',{name:'清空历史记录'}).click();
  await expect.poll(()=>history(page)).toEqual([]);
 });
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
 await expect(page.locator('.site-footer-pitch')).toHaveText('为用 AI 和 Claude Code 做设计的人，挑选网站和设计灵感。');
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

// The feedback dialog (src/FeedbackDialog.tsx) posts to its own function, and copes with a project that does not have it yet.
test('feedback is sent with the page path and language only; a missing table shows the error, and the hidden field sends nothing', async ({page})=>{
 const sent=[];let reply={status:404,json:{code:'PGRST202',message:'Could not find the function public.submit_feedback'}};
 await page.route(/fake\.supabase\.test\/rest\/v1\/rpc\/submit_feedback$/,async r=>{const q=r.request();if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'}});sent.push({body:q.postDataJSON(),headers:await q.allHeaders()});if(reply.status===204){await expect(message).not.toBeEditable();await expect(dialog.getByLabel(/^邮箱/)).not.toBeEditable()}return r.fulfill({headers:{'access-control-allow-origin':'*'},...reply})});
 await page.goto(base+'/zh/docs?from=mail#top');const button=page.getByRole('button',{name:'反馈',exact:true}),dialog=page.getByRole('dialog',{name:'反馈',exact:true}),message=dialog.locator('textarea'),send=dialog.locator('button[type=submit]');
 await button.click();await message.fill('  目录点不开\n第二行 ');await send.click();
 await expect(dialog.getByRole('alert')).toContainText('没有发送成功');await expect(dialog.getByRole('link',{name:'打开 GitHub Issue'})).toHaveAttribute('href',/issues\/new$/);await expect(message).toHaveValue('  目录点不开\n第二行 ');
 reply={status:204,body:''};await dialog.getByLabel(/^邮箱/).fill('reader@example.test');await send.click();
 await expect(dialog.getByRole('status')).toHaveText('已收到，谢谢。');await expect(dialog.getByRole('button',{name:'关闭'}).last()).toBeFocused();
 expect(sent.map(s=>s.body)).toEqual([null,'reader@example.test'].map(p_email=>({p_message:'目录点不开\n第二行',p_email,p_path:'/docs',p_language:'zh'})));
 for(const {headers} of sent){expect(headers.apikey).toBe('public-anon-key');for(const name of ['cookie','authorization','referer'])expect(headers[name],name).toBeUndefined()}
 // The next message starts empty; a script that fills the hidden field gets the same answer and nothing is sent.
 await page.keyboard.press('Escape');await expect(dialog).toBeHidden();await button.click();await expect(message).toHaveValue('');
 await message.fill('buy now');await dialog.locator('input[name=website]').evaluate(e=>{e.value='spam'});await send.click();await expect(dialog.getByRole('status')).toHaveText('已收到，谢谢。');expect(sent).toHaveLength(2);
});

// Review H1 (2026-12-14): the phone header with Sign in, and with the signed-in avatar, fits every common phone width in both
// languages: no sideways panning, and the language link and the account button stay on screen.
// Between the phone's tab bar and a full desktop (docs/design-system.md 12.25): the English row used to run up to 360px past the page.
test('the header stays inside the page from 651 to 1280px, in both languages',async({page})=>{
 for(const [url,own] of [['/','.insp-card'],['/zh','.insp-card'],['/about','main.paper-home'],['/docs','.manual'],['/browse/design-motion','.insp-card'],['/pricing','main.pricing-page']]){
  await page.setViewportSize({width:1280,height:844});await page.goto(base+url);await expect(page.locator(own).first()).toBeVisible();await expect(page.locator('.site-nav .site-account')).toBeVisible();await page.evaluate(()=>document.fonts.ready);
  // The dev server and previews show the Cases link, which production leaves out (case-visibility.ts): measure the row with it, then without.
  const cases=page.locator('.site-nav-links a[href$="/cases"]');await expect(cases).toHaveCount(1);
  for(const row of ['with Cases','as in production']){
   if(row==='as in production')await cases.evaluate(a=>a.remove());
   for(const width of [651,700,800,801,900,1000,1023,1024,1100,1160,1161,1200,1240,1241,1280]){
    await page.setViewportSize({width,height:844});
    const over=await page.evaluate(()=>{const n=document.querySelector('.site-nav').getBoundingClientRect();return [document.documentElement.scrollWidth-innerWidth,Math.max(...[...document.querySelectorAll('.site-nav-links a,.site-nav-end>*')].map(e=>Math.round(e.getBoundingClientRect().right-n.right)))]});
    expect(over[0],`${url} ${width}px ${row}`).toBeLessThanOrEqual(0);expect(over[1],`${url} ${width}px ${row}`).toBeLessThanOrEqual(0);
   }
  }
 }
});
test('the phone header fits signed out and signed in, from 360 to 430px, in both languages',async({page})=>{
 test.setTimeout(240000);
 for(const state of ['signed out','signed in'])for(const url of ['/zh','/','/zh/sponsor','/skills','/zh/privacy','/submit','/zh/nope-xyz','/nope-xyz']){
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+url);await page.evaluate(on=>on?localStorage.setItem('sb-fake-auth-token','1'):localStorage.removeItem('sb-fake-auth-token'),state==='signed in');await page.reload();
  const account=page.locator('.site-nav .site-account');
  if(state==='signed in')await expect(account).toHaveAttribute('aria-label',/reader@example\.test/);else await expect(account).toHaveText(url.startsWith('/zh')?'登录':'Sign in');
  for(const width of [360,375,390,393,414,430]){
   await page.setViewportSize({width,height:844});const where=`${state} ${url} ${width}px`;
   await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth),where).toBe(width);
   await expect(account,where).toBeInViewport({ratio:1});await expect(page.locator('.site-nav-end>.site-language:not(.site-account)'),where).toBeInViewport({ratio:1});
  }
 }
});
