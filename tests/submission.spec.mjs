import {test,expect} from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'vite';
import {model} from '../website/scripts/reference-records.mjs';
import {articlesPlugin} from '../website/scripts/articles-split.mjs';
import {inspirationPlugin} from '../website/scripts/inspiration-split.mjs';
import {draft,editorial} from '../website/scripts/submission-fixtures.mjs';
const pixel=fs.readFileSync(new URL('./fixtures/inspiration-image.png',import.meta.url));
const fixtureDir=path.resolve('.submission-site');
let server,base;
test.beforeAll(async()=>{const dir=fixtureDir;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(path.join(dir,'src'),{recursive:true});fs.cpSync('../website/src',path.join(dir,'src'),{recursive:true});const modules=path.join(dir,'node_modules');if(!fs.existsSync(modules))fs.symlinkSync(path.resolve('../website/node_modules'),modules,'dir');
 const reviewed=(kind,id,complete=true)=>model.reviewSubmission(draft(kind),editorial(id,complete),'2099-01-01T00:00:00Z');const removed=model.withdrawReference(reviewed('image','removed-author-work'),{date:'2026-11-04',reason:{zh:'测试作者撤回',en:'Test author withdrew permission'}});fs.writeFileSync(path.join(dir,'src/authorized-references.json'),JSON.stringify([reviewed('image','authorized-image'),reviewed('video','authorized-video'),reviewed('image','draft-english',false),removed]));
 fs.writeFileSync(path.join(dir,'index.html'),'<html><head><meta name="description" content="Fixture"></head><body style="margin:0"><div id="root"></div><script type="module" src="/main.tsx"></script></body></html>');fs.writeFileSync(path.join(dir,'main.tsx'),`import {createRoot} from 'react-dom/client';import './src/site-styles';import {InspirationPage} from './src/InspirationPage';import {guidesPage} from './src/GuidesPage';import {LocaleProvider} from './src/i18n/LocaleProvider';import {parseLocale} from './src/i18n/locale-route';const p=parseLocale(location.pathname),guide=p.route.startsWith('/guides')?await guidesPage('/guides',p.route.slice(8)):null;createRoot(document.getElementById('root')!).render(<LocaleProvider locale={p.locale} route={p.route}>{guide??<InspirationPage detail={p.route==='/'?undefined:p.route.split('/')[2]}/>}</LocaleProvider>);`);
 // The reference library reaches the page through the split plugin (links from the real data file, the registry from this copy).
 server=await createServer({root:dir,configFile:false,plugins:[inspirationPlugin(),articlesPlugin({showDrafts:false})],esbuild:{jsx:'automatic'},define:{__SHOW_TRANSLATION_DRAFTS__:'false',__SHOW_CASES__:'false'},server:{host:'127.0.0.1',port:0,fs:{allow:[dir,path.resolve('../website/node_modules')]}}});await server.listen();const address=server.httpServer.address();base=`http://127.0.0.1:${address.port}`;
});
test.afterAll(async()=>{await server?.close();fs.rmSync(fixtureDir,{recursive:true,force:true})});
test.beforeEach(async({page})=>{await page.route(/^https:\/\//,r=>r.request().resourceType()==='image'?r.fulfill({contentType:'image/png',body:pixel}):r.request().resourceType()==='media'?r.fulfill({contentType:'video/webm',path:new URL('./fixtures/inspiration-motion.webm',import.meta.url).pathname}):r.abort());});
// The form on /submit asks one question at a time. The question that is leaving is a copy outside the form, so everything here is scoped to the form.
const values=kind=>({url:'https://work.example/project',title:'My own artwork',category:kind==='video'?'practice':'landing','media.url':'https://media.example/'+kind,'media.kind':kind,...(kind==='video'?{'media.poster':'https://media.example/poster.png'}:{}),'media.alt':'A self-generated test composition',notes:'','credit.name':'Test artist','credit.url':'https://artist.example/','permission.grantor':'Test artist','permission.authority':'I created this regression fixture.','permission.date':'2026-11-04','permission.withdrawal':null,'permission.display':true});
const at=(page,step)=>expect(page.locator('.sf')).toHaveAttribute('data-step',step);
const go=page=>page.locator('.sf form .sf-actions .sf-go').click();
const field=(page,name)=>page.locator(`.sf form [name="${name}"]`);
async function open(page,language='zh'){await page.goto(language==='en'?'/submit':'/zh/submit');await expect(page.locator('.sf-go')).toBeEnabled()}
async function reply(page,name,value){await at(page,name);if(value===true)await field(page,name).check();else if(name==='category'||name==='media.kind'){await page.locator(`.sf form .sf-choice:has([value="${value}"])`).click();return}else if(value!==null)await field(page,name).fill(value);await go(page)}
async function fill(page,language='zh',kind='image',until='review'){await open(page,language);await go(page);for(const [name,value] of Object.entries(values(kind))){if(name===until)return;await reply(page,name,value)}await at(page,'review')}
const stored=page=>page.evaluate(()=>localStorage.getItem('variant-submission-draft'));

test('authors answer one question at a time in both languages, recover from a clipboard failure and download the JSON; nothing is sent',async({page,context})=>{
 test.setTimeout(90000);
 const writes=[];page.on('request',r=>{if(!['GET','HEAD'].includes(r.method()))writes.push(r.url())});await context.route(/^https:\/\/github\.com\//,r=>r.fulfill({contentType:'text/html',body:'stub'}));await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new Error('denied'))}}));
 for(const [language,kind] of [['zh','image'],['zh','video'],['en','image'],['en','video']]){await fill(page,language,kind);await expect(page.locator('.sf form h2')).toBeFocused();
  await expect(page.locator('.sf dl>div')).toHaveCount(kind==='video'?15:14);await expect(page.locator('.sf')).toContainText(language==='zh'?'我有权授权以上媒体在本站作品流和详情页展示，并可以随时撤回。':'I have the right to permit these media on this site’s feed and detail pages, and can withdraw permission at any time.');
  await page.getByRole('button',{name:language==='zh'?'预览媒体':'Preview media'}).click();await expect(page.locator('.sf-media')).toBeVisible();
  const saved=page.waitForEvent('download');await page.getByRole('button',{name:language==='zh'?'下载草稿文件':'Download draft file'}).click();const file=await saved;expect(file.suggestedFilename()).toBe('variant-submission.json');const json=JSON.parse(fs.readFileSync(await file.path(),'utf8'));expect(model.submissionErrors(json)).toEqual([]);expect(json.permission.display).toBe(true);expect(json.media.kind).toBe(kind);expect(json.language).toBe(language);expect(json.permission.withdrawal).toContain(language==='zh'?'撤下请求':'takedown request');
  await go(page);const body=page.locator('#sf-body');await expect(body).toBeFocused();await expect(page.getByRole('alert')).toContainText(language==='zh'?'没让我们复制':'did not let us copy');await expect(body).toHaveValue(/- \[x\] I can permit/);await expect(body).toHaveValue(/regression fixture/);await expect(body).toHaveValue(new RegExp(kind==='video'?'Video / 视频':'Image / 图片'));
  // Nothing is forgotten until the author goes to GitHub.
  expect(await stored(page)).toContain('My own artwork');const link=page.locator('.sf form a.sf-go');await expect(link).toHaveAttribute('href',/github\.com\/YuqingNicole\/variant-design-skill\/issues\/new\?template=submission.md&title=/);const tab=context.waitForEvent('page');await link.click();await (await tab).close();
  await at(page,'done');await expect(page.locator('.sf form h2')).toContainText(language==='zh'?'谢谢你的作品':'Thank you');expect(await stored(page)).toBeNull();
 }
 expect(writes).toEqual([]);
});

test('sending copies the text, opens the GitHub editor and ends on what happens next; the answers are gone after a reload',async({page,context})=>{
 await context.route(/^https:\/\/github\.com\//,r=>r.fulfill({contentType:'text/html',body:'stub'}));await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.copied=t}}}));
 await fill(page,'en');const tab=context.waitForEvent('page');await page.keyboard.press('ControlOrMeta+Enter');const github=await tab;await github.waitForURL(/^https:/);expect(github.url()).toContain('/YuqingNicole/variant-design-skill/issues/new?template=submission.md');await github.close();
 await at(page,'done');await expect(page.locator('.sf-then li')).toHaveCount(3);await expect(page.locator('.sf form h2')).toBeFocused();expect(await page.evaluate(()=>window.copied)).toContain('My own artwork');
 await page.reload();await expect(page.locator('.sf-go')).toBeEnabled();await at(page,'welcome');await expect(page.locator('.sf-go')).toHaveText('Start');
});

test('the whole form works by keyboard: Enter goes on, letters and numbers choose, ↑ and Shift+Tab go back, ⌘Enter leaves a text area',async({page})=>{
 await open(page,'en');const key=k=>page.keyboard.press(k),type=t=>page.keyboard.type(t);
 await key('Enter');await at(page,'url');await expect(field(page,'url')).toBeFocused();await expect(page.getByLabel('First, paste the link to your work')).toBeFocused();
 await type('x.com/someone/status/1');await key('Enter');await at(page,'title');await key('ArrowUp');await at(page,'url');await expect(field(page,'url')).toHaveValue('https://x.com/someone/status/1');await key('Enter');
 await type('Lantern');await key('Enter');await at(page,'category');await expect(page.locator('.sf form input[value=landing]')).toBeFocused();
 // Arrows move between the options without leaving; the first one's ↑ goes back.
 await key('ArrowDown');await expect(page.locator('.sf form input[value=product]')).toBeChecked();await at(page,'category');await key('d');await at(page,'media.url');await key('Shift+Tab');await at(page,'category');await expect(page.locator('.sf form input[value=practice]')).toBeChecked();await key('2');await at(page,'media.url');
 await type('https://media.example/clip');await key('Enter');await at(page,'media.kind');await key('ArrowUp');await at(page,'media.url');await type('.mp4');await key('Enter');await at(page,'media.poster');await type('https://media.example/p.png');await key('Enter');
 await at(page,'media.alt');await type('One');await key('Enter');await type('Two');await expect(field(page,'media.alt')).toHaveValue('One\nTwo');await key('ControlOrMeta+Enter');await at(page,'notes');await expect(page.locator('.sf form .sf-go')).toHaveText('Skip');await key('ControlOrMeta+Enter');
 // The pasted post names its author, so the credit and the grantor are suggestions to confirm.
 await expect(field(page,'credit.name')).toHaveValue('@someone');await expect(page.locator('.sf form')).toContainText('Filled in from an earlier answer');await key('Enter');await expect(field(page,'credit.url')).toHaveValue('https://x.com/someone');await key('Enter');await expect(field(page,'permission.grantor')).toHaveValue('@someone');await key('Enter');
 await type('I made it.');await key('ControlOrMeta+Enter');await at(page,'permission.date');await page.locator('.sf-today').focus();await key('Enter');await expect(field(page,'permission.date')).toHaveValue(/^\d{4}-\d{2}-\d{2}$/);await expect(field(page,'permission.date')).toBeFocused();await key('Enter');
 await at(page,'permission.withdrawal');await key('ControlOrMeta+Enter');await at(page,'permission.display');await key('Enter');await expect(page.getByRole('alert')).toBeVisible();await at(page,'permission.display');await key('Space');await key('Enter');await at(page,'review');
 // Plain Enter does not send from the review.
 await key('Enter');await at(page,'review');
});

test('an answer that will not do is explained beside its field, and never passes; consent stays off by itself',async({page})=>{
 await open(page,'zh');await go(page);await go(page);await at(page,'url');const url=field(page,'url');await expect(page.getByRole('alert')).toContainText('https://');await expect(url).toBeFocused();await expect(url).toHaveAttribute('aria-invalid','true');await expect(url).toHaveAttribute('aria-describedby',/sf-error/);
 for(const bad of ['http://work.example/a','https://name:password@work.example/','not a link']){await url.fill(bad);await expect(page.getByRole('alert')).toBeVisible();await go(page);await expect(page.getByRole('alert')).toBeVisible();await at(page,'url')}
 // It goes as soon as the answer will do, before Continue; no message shows a field's internal name.
 await url.fill('https://work.example/a');await expect(page.getByRole('alert')).toHaveCount(0);await expect(url).not.toHaveAttribute('aria-invalid','true');await go(page);await at(page,'title');await page.evaluate(()=>localStorage.clear());
 await fill(page,'zh','video','permission.display');await at(page,'permission.display');await expect(field(page,'permission.display')).not.toBeChecked();await go(page);await expect(page.getByRole('alert')).toBeVisible();await expect(page.locator('.sf')).not.toContainText(/permission\.|credit\.|media\./);await field(page,'permission.display').check();await expect(page.getByRole('alert')).toHaveCount(0);
});

test('a change from the review comes straight back, asks only what it opened, and a reload or a language switch keeps the answers',async({page})=>{
 await fill(page,'zh');const change=name=>page.getByRole('button',{name:'修改：'+name}).click();
 await change('作品名称');await expect(field(page,'title')).toBeFocused();await field(page,'title').fill('Changed');await go(page);await at(page,'review');await expect(page.locator('.sf dl')).toContainText(['Changed',/./]);
 await change('媒体类型');await page.locator('.sf form .sf-choice').nth(1).click();await at(page,'media.poster');await page.reload();await at(page,'media.poster');await field(page,'media.poster').fill('https://media.example/p.png');
 await page.locator('.site-language').click();await expect(page).toHaveURL(/\/submit$/);await at(page,'media.poster');await expect(field(page,'media.poster')).toHaveValue('https://media.example/p.png');
 await go(page);await at(page,'review');await expect(page.locator('.sf dl').last()).toContainText('I have the right to permit');
 await page.getByRole('button',{name:'Clear and start over'}).click();await at(page,'welcome');expect(await stored(page)).toBeNull();
});

test('on a phone every question and its button fit above the keyboard, with targets a thumb can hit',async({browser})=>{
 test.setTimeout(60000);const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),page=await context.newPage();await page.route(/^https:\/\//,r=>r.abort());
 await open(page,'en');await page.locator('.sf-go').tap();
 for(const [name,value] of Object.entries(values('video'))){await at(page,name);
  // What is left of a 390×844 phone once its keyboard is up.
  await page.setViewportSize({width:390,height:470});const typed=!['category','media.kind','permission.display'].includes(name);
  if(typed){await expect(field(page,name)).toBeFocused();await expect.poll(()=>page.evaluate(n=>{const low=Math.min(innerHeight,document.querySelector('.site-tabbar').getBoundingClientRect().top),box=s=>document.querySelector(s).getBoundingClientRect(),f=box(`.sf form [name="${n}"]`),b=box('.sf form .sf-go');return f.top>=0&&f.bottom<=low&&b.bottom<=low},name),name).toBe(true)}
  const small=await page.locator('.sf form :is(button,.sf-choice,.sf-input)').evaluateAll(a=>a.map(e=>e.getBoundingClientRect().height).filter(h=>h<44));expect(small,name).toEqual([]);
  await page.setViewportSize({width:390,height:844});
  if(name==='category'||name==='media.kind')await page.locator(`.sf form .sf-choice:has([value="${value}"])`).tap();else{if(value===true)await field(page,name).tap();else if(value!==null)await field(page,name).fill(value);await page.locator('.sf form .sf-actions .sf-go').tap()}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name).toBe(true);
 }
 await at(page,'review');await context.close();
});

test('what is filled in for the author shows whole on a phone, with and without field-sizing',async({browser})=>{
 test.setTimeout(90000);
 for(const sized of [true,false])for(const language of ['zh','en']){const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),page=await context.newPage();await page.route(/^https:\/\//,r=>r.abort());
  if(!sized)await page.addInitScript(()=>{const real=CSS.supports.bind(CSS);CSS.supports=(...a)=>a[0]!=='field-sizing'&&real(...a);addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='textarea{field-sizing:fixed!important}';document.head.append(s)})});
  const whole=async name=>{await at(page,name);expect(await field(page,name).evaluate(e=>[e.scrollHeight-e.clientHeight,e.scrollWidth-e.clientWidth].map(n=>n<=1)),`${name} ${language} ${sized}`).toEqual([true,true])};
  await open(page,language);await go(page);for(const [name,value] of Object.entries({...values('image'),url:'https://www.threads.net/@a_rather_long_account_name_30/post/1'})){
   if(['credit.name','credit.url','permission.grantor','permission.withdrawal'].includes(name)){await whole(name);await go(page)}else await reply(page,name,value)}
  await at(page,'review');await context.close()}
});

test('with reduced motion a question is simply replaced, and the submission script loads on no other page',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await open(page,'en');await go(page);await at(page,'url');await expect(page.locator('.sf-screen')).toHaveCount(1);expect(await page.locator('.sf-screen').evaluate(e=>e.getAnimations().length)).toBe(0);
 for(const url of ['/','/zh','/skills']){const files=[],seen=r=>files.push(new URL(r.url()).pathname);page.on('request',seen);await page.goto(url);await expect(page.locator('nav.site-tabbar')).toBeAttached();page.off('request',seen);expect(files.filter(f=>/Submi|submi/.test(f)),url).toEqual([])}
});

test('reviewed image/video media render with distinct permission, credit, scoped briefs and draft-language filtering',async({page})=>{
 // The fixtures are the newest references; an authorized submission has no library score, so Curated (the default) puts it
 // mid-list (src/curated-order.ts) and Recently added is the order that shows them first.
 await page.goto(base+'/zh?sort=added');await expect(page.locator('.insp-end-rights')).toContainText('作者授权');await page.evaluate(()=>document.fonts.ready);const image=page.locator('.insp-card').filter({has:page.locator('a[href="/zh/inspiration/authorized-image"]')});await expect(image.locator('.work-text')).toContainText('作者授权');await expect(image.locator('.work-text')).toContainText('Test artist');await expect(image.locator('img')).toHaveAttribute('src','https://media.example/image');await image.locator('.insp-card-open').click();const dialog=page.getByRole('dialog');await expect(dialog.locator('.reference-permission')).toContainText('仅限本站');await expect(dialog.locator('a[href="https://artist.example/"]')).toBeVisible();await expect(dialog.locator('a[href="https://github.com/example/art/issues/1"]')).toBeVisible();await expect(dialog.locator('.insp-detail-media img')).toHaveAttribute('alt','自有纯色色块测试图');await dialog.getByRole('button',{name:'加入参考包'}).click();await page.keyboard.press('Escape');await page.getByRole('button',{name:'生成参考包指令'}).click();await expect(page.getByRole('textbox',{name:'参考设计指令'})).toHaveValue(/权限：仅限本站展示/);
 await page.goto(base+'/zh/inspiration/authorized-video');await expect.poll(()=>page.locator('.insp-detail-media video').evaluate(v=>!v.paused&&v.currentTime>0)).toBe(true);await page.emulateMedia({reducedMotion:'reduce'});await expect(page.locator('.insp-detail-media video')).not.toHaveAttribute('src');
 await page.goto(base+'/?sort=added');await expect(page.locator('.insp-card-open[href="/inspiration/draft-english"]')).toHaveCount(0);await expect(page.locator('.insp-card-open[href="/inspiration/authorized-image"]')).toContainText('Author permission');
});

test('withdrawn details retain a notice, never request media, and stay out of the stream',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('variant-inspiration-pack-v1',JSON.stringify({'removed-author-work':{use:'Keep my personal note',avoid:'Keep this note too'}})));
 const requests=[];page.on('request',r=>{if(new URL(r.url()).hostname==='media.example')requests.push(r.url())});for(const language of ['zh','en']){await page.goto(base+(language==='en'?'':'/zh')+'/inspiration/removed-author-work');await expect(page.locator('h1')).toHaveText(language==='zh'?'这条作品已撤下':'This work has been removed');await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content','noindex');await expect(page.locator('video,.insp-thumb-media')).toHaveCount(0)}expect(requests).toEqual([]);await page.goto(base+'/zh');await expect(page.locator('.insp-card-open[href="/zh/inspiration/removed-author-work"]')).toHaveCount(0);await expect(page.locator('.reference-removed-pack')).toContainText('Keep my personal note');expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('variant-inspiration-pack-v1'))['removed-author-work'].avoid)).toBe('Keep this note too');
});

test('production guide lists and direct client routes respect draft English while keeping Chinese',async({page})=>{
 const draftSlugs=['undo-ai-design-changes','git-or-snapshot-undo','design-references-with-sources','write-a-design-brief-for-ai','edit-one-part-of-a-ui-with-ai','choose-a-tool-for-ai-animation'];
 await page.goto(base+'/guides');await expect(page.locator('.manual-list a[href*="/guides/"]')).toHaveCount(2);await expect(page.locator('.manual-list a[href="/guides/compare-design-directions"]')).toBeVisible();
 for(const slug of draftSlugs){await expect(page.locator(`.manual-list a[href="/guides/${slug}"]`)).toHaveCount(0);await page.goto(base+'/guides/'+slug);await expect(page.locator('h1')).toHaveText('Not found');await expect(page.locator('.manual-text section')).toHaveCount(0)}
 await page.goto(base+'/zh/guides');await expect(page.locator('.manual-list a[href*="/guides/"]')).toHaveCount(8);
 for(const slug of draftSlugs){await page.goto(base+'/zh/guides/'+slug);await expect(page.locator('.manual-text section').first()).toBeVisible();await expect(page.locator('h1')).not.toHaveText('页面不存在')}
});

test('production keeps the A/B/C library out of navigation and links only to the exact Pulse case from guides',async({page})=>{
 const caseLinks='a[href$="/cases"],a[href*="/d/"],a[href*="/c/"]';
 for(const locale of ['','/zh'])for(const route of ['/','/guides/avoid-generic-ai-ui','/guides/compare-design-directions']){
  const url=locale && route==='/'?locale:locale+route;
  await page.goto(base+url);await expect(page.locator('h1').first()).toBeVisible();await expect(page.locator('.site-nav-links a').first()).toBeVisible();
  // The comparison guide's new example ships independently; if present, its link is subject to the same exact allowlist.
  const pulseExpected=route==='/guides/avoid-generic-ai-ui'||(route==='/guides/compare-design-directions'&&await page.locator('#pulse-example').count()>0);
  const links=page.locator(caseLinks);
  await expect(links,url).toHaveCount(pulseExpected?1:0);
  if(pulseExpected)await expect(links,url).toHaveAttribute('href',locale+'/d/pulse');
  await expect(page.locator('.site-nav-links').locator(caseLinks),url).toHaveCount(0);
 }
});

