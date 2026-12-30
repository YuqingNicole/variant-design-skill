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
async function fill(page,language='zh',kind='image'){const values={title:'My own artwork',url:'https://work.example/project','media.url':'https://media.example/'+kind,'media.alt':'A self-generated test composition','credit.name':'Test artist','credit.url':'https://artist.example/','permission.grantor':'Test artist','permission.date':'2026-11-04','permission.authority':'I created this regression fixture.'};await page.goto(language==='en'?'/submit':'/zh/submit');await expect(page.locator('button[type=submit]')).toBeEnabled();if(kind==='video')await page.locator('[name="media.kind"]').selectOption('video');for(const [name,value] of Object.entries(values))await page.locator(`[name="${name}"]`).fill(value);if(kind==='video')await page.locator('[name="media.poster"]').fill('https://media.example/poster.png');await page.locator('[name="permission.display"]').check();}

test('authors prepare bilingual image/video drafts locally, recover clipboard failure and download the JSON',async({page})=>{
 const writes=[];page.on('request',r=>{if(!['GET','HEAD'].includes(r.method()))writes.push(r.url())});await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:()=>Promise.reject(new Error('denied'))}}));
 for(const language of ['zh','en'])for(const kind of ['image','video']){await fill(page,language,kind);await page.locator('button[type=submit]').click();const body=page.locator('#submission-body');await expect(body).toHaveValue(/- \[x\] I can permit/);await expect(body).toHaveValue(/not a real grant|regression fixture/);await expect(body).toHaveValue(new RegExp(kind==='video'?'Video / 视频':'Image / 图片'));await expect(page.locator('.submission-draft')).toBeFocused();
  const buttons=page.locator('.submission-draft button');await buttons.nth(0).click();await expect(page.locator('.submission-draft [role=status]')).toContainText(language==='zh'?'手动':'manually');
  const saved=page.waitForEvent('download');await buttons.nth(1).click();const file=await saved;expect(file.suggestedFilename()).toBe('variant-submission.json');const json=JSON.parse(fs.readFileSync(await file.path(),'utf8'));expect(json.permission.display).toBe(true);expect(json.media.kind).toBe(kind);expect(json.credit.name).toBe('Test artist');
  await expect(page.locator('.submission-draft a')).toHaveAttribute('href',/github\.com\/YuqingNicole\/variant-design-skill\/issues\/new\?template=submission.md/);await buttons.nth(2).click();await expect(page.locator('.submission-media')).toBeVisible();
 }
 expect(writes).toEqual([]);
});

test('invalid consent, insecure URLs and missing video posters cannot become a draft; edits invalidate old drafts',async({page})=>{
 await fill(page,'zh','video');await page.locator('[name="permission.display"]').uncheck();await page.locator('[name="media.url"]').fill('http://media.example/video');await page.locator('[name="media.poster"]').fill('');await page.locator('button[type=submit]').click();await expect(page.getByRole('alert')).toContainText('展示授权');await expect(page.getByRole('alert')).toContainText('HTTPS');await expect(page.locator('#submission-errors')).toBeFocused();await expect(page.locator('.submission-draft')).toHaveCount(0);
 await page.locator('[name="permission.display"]').check();await page.locator('[name="media.url"]').fill('https://media.example/video');await page.locator('[name="media.poster"]').fill('https://media.example/poster.png');await page.locator('button[type=submit]').click();await expect(page.locator('.submission-draft')).toBeVisible();await page.locator('[name="title"]').fill('Changed');await expect(page.locator('.submission-draft')).toHaveCount(0);
 for(const width of [320,390,1440]){await page.setViewportSize({width,height:900});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)}
});

test('reviewed image/video media render with distinct permission, credit, scoped briefs and draft-language filtering',async({page})=>{
 // The fixtures are the newest references; an authorized submission has no library score, so Curated (the default) puts it
 // mid-list (src/curated-order.ts) and Recently added is the order that shows them first.
 await page.goto(base+'/zh?sort=added');await expect(page.locator('.insp-end-rights')).toContainText('作者授权');await page.evaluate(()=>document.fonts.ready);const image=page.locator('.insp-card').filter({has:page.locator('a[href="/zh/inspiration/authorized-image"]')});await expect(image.locator('.insp-card-meta')).toContainText('作者授权');await expect(image.locator('.insp-card-meta')).toContainText('Test artist');await expect(image.locator('img')).toHaveAttribute('src','https://media.example/image');await image.locator('.insp-card-open').click();const dialog=page.getByRole('dialog');await expect(dialog.locator('.reference-permission')).toContainText('仅限本站');await expect(dialog.locator('a[href="https://artist.example/"]')).toBeVisible();await expect(dialog.locator('a[href="https://github.com/example/art/issues/1"]')).toBeVisible();await expect(dialog.locator('.insp-detail-media img')).toHaveAttribute('alt','自有纯色色块测试图');await dialog.getByRole('button',{name:'加入参考包'}).click();await page.keyboard.press('Escape');await page.getByRole('button',{name:'生成参考包指令'}).click();await expect(page.getByRole('textbox',{name:'参考设计指令'})).toHaveValue(/权限：仅限本站展示/);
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

