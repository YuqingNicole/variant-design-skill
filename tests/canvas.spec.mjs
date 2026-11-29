import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {createLanding} from '../website/shared/landing-document.mjs';
const frame=page=>page.frameLocator('iframe[title="可编辑 Landing 画布"]');
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jN1sAAAAASUVORK5CYII=','base64');
async function start(page,web=false){await page.goto('/lab/canvas?new=1'+(web?'&storage=browser':''));await page.getByRole('button',{name:'创建三个可编辑起点'}).click();await expect(page.locator('.lc-live-dock')).toBeVisible();}
async function direction(page,id){await page.getByRole('button',{name:'比较方案',exact:true}).click();await page.getByRole('button',{name:'编辑 '+id}).click();await expect(frame(page).locator('#headline')).toBeVisible();}
async function panel(page,name){if(!await page.locator(name==='图层'?'.lc-layers':'.lc-properties').isVisible())await page.getByRole('button',{name,exact:true}).click();}
async function select(page,id){await panel(page,'图层');await page.locator(`[data-layer-id="${id}"]`).click();await panel(page,'属性');}
async function readProject(page){return page.evaluate(()=>new Promise((resolve,reject)=>{const open=indexedDB.open('variant-canvas');open.onerror=()=>reject(open.error);open.onsuccess=()=>{const db=open.result,r=db.transaction('projects').objectStore('projects').get(new URL(location.href).searchParams.get('project'));r.onsuccess=()=>{resolve(r.result);db.close();};};}));}
const watchErrors=page=>{const errors=[];page.on('pageerror',e=>errors.push(e.message));return errors;};

test('live canvas opens on the page, picks in context, edits text and keeps source integration and delivery checks',async({page,request})=>{
 const errors=watchErrors(page);await start(page);await expect(page.locator('.lc-comparison')).toHaveCount(0);await expect(page.locator('.lc-layers')).toBeHidden();await expect(page.locator('.lc-properties')).toBeHidden();
 await frame(page).locator('#headline').click();await expect(page.locator('.lc-live-prompt')).toBeVisible();await expect(page.locator('.lc-breadcrumb')).toContainText('主标题');
 await frame(page).locator('#headline').dblclick();await frame(page).locator('#headline').fill('浏览器亲手修改的标题');await frame(page).locator('#headline').press('Enter');await expect(page.locator('.lc-project-title')).toContainText('版本 2');
 const id=new URL(page.url()).searchParams.get('project'),base='/api/canvas/projects/'+id,initial=await(await request.get(base)).json();
 await request.post(base+'/edit',{data:{expectedRevision:initial.revision,direction:'B',commands:[{type:'text',nodeId:'intro',text:'外部 Agent 修改已经同步。'}]}});
 await expect(frame(page).locator('#intro')).toHaveText('外部 Agent 修改已经同步。');
 expect((await request.post(base+'/edit',{data:{expectedRevision:initial.revision,direction:'B',commands:[{type:'delete',nodeId:'hero'}]}})).status()).toBe(409);
 await panel(page,'图层');await page.locator('[data-drag-id="process"]').scrollIntoViewIfNeeded();await page.locator('[data-drag-id="features"]').dragTo(page.locator('[data-drag-id="process"]'));
 await expect.poll(()=>frame(page).locator('main > *').evaluateAll(ns=>ns.map(n=>n.id)).catch(()=>[])).toEqual(['navigation','hero','process','features','faq','footer']);
 await expect(page.locator('[data-drag-id="navigation"]')).toBeDisabled();await expect(page.locator('[data-drag-id="footer"]')).toBeDisabled();
 const latest=await(await request.get(base)).json();expect((await request.post(base+'/edit',{data:{expectedRevision:latest.revision,direction:'B',commands:[{type:'move',nodeId:'footer',parentId:'page',index:0}]}})).status()).toBe(400);
 await page.getByRole('button',{name:'手机 390'}).click();expect(await frame(page).locator('html').evaluate(n=>({width:innerWidth,overflow:n.scrollWidth>innerWidth}))).toEqual({width:390,overflow:false});
 await select(page,'hero');await page.getByRole('button',{name:'＋ 添加图片'}).click();await page.locator('.lc-upload input').setInputFiles({name:'pixel.png',mimeType:'image/png',buffer:png});await expect(frame(page).locator('img')).toHaveAttribute('src',/^data:image\/png;base64,/);
 await panel(page,'图层');await page.getByRole('button',{name:'选择 B 为交付方向'}).click();await page.getByRole('button',{name:'预览与交付'}).click();await expect(page.getByRole('dialog')).toContainText('检查通过');
 const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'下载 Landing HTML'}).click();const download=await downloadPromise,html=await readFile(await download.path(),'utf8');expect(html).toContain('浏览器亲手修改的标题');expect(html).toContain('data:image/png;base64,');expect(html).not.toContain('postMessage');
 await page.keyboard.press('Escape');await page.reload();await expect(frame(page).locator('#headline')).toHaveText('浏览器亲手修改的标题');
 await page.goto(base+'/preview?direction=B');await page.locator('summary').click();await expect(page.locator('details')).toHaveAttribute('open','');await page.locator('#nav-link').click();await expect(page).toHaveURL(/#process$/);expect(errors).toEqual([]);
});

test('optional properties accept everyday style values, reject invalid input and support undo shortcuts',async({page})=>{
 await start(page);await direction(page,'A');await select(page,'headline');await expect(page.locator('.lc-live-prompt')).toHaveCount(0);
 const color=page.getByRole('textbox',{name:'文字颜色',exact:true});await color.fill('red');await color.press('Tab');await expect(frame(page).locator('#headline')).toHaveCSS('color','rgb(255, 0, 0)');
 const size=page.getByLabel(/字号/);await size.fill('48');await size.press('Tab');await expect(frame(page).locator('#headline')).toHaveCSS('font-size','48px');await size.fill('huge');await size.press('Tab');await expect(page.getByRole('alert')).toContainText('请输入数字');await expect(page.getByLabel(/字号/)).toHaveValue('48px');
 await page.locator('.lc-canvas-scroll').click({position:{x:10,y:10}});await page.keyboard.press('ControlOrMeta+z');await expect(frame(page).locator('#headline')).not.toHaveCSS('font-size','48px');await page.keyboard.press('ControlOrMeta+Shift+z');await expect(frame(page).locator('#headline')).toHaveCSS('font-size','48px');
 await page.getByRole('button',{name:'属性',exact:true}).click();await frame(page).locator('#intro').dblclick();await page.keyboard.press('End');await page.keyboard.press('Shift+Enter');await page.keyboard.type('第二行');await page.keyboard.press('Enter');await expect(frame(page).locator('#intro')).toContainText('第二行');
});

test('browser autosave, stale-tab protection, portable backups and project library work without server project storage',async({page,context,browser})=>{
 const errors=watchErrors(page),calls=[];context.on('request',r=>{if(new URL(r.url()).pathname.startsWith('/api/canvas'))calls.push(r.url());});await start(page,true);await direction(page,'A');
 await frame(page).locator('#headline').dblclick();await frame(page).locator('#headline').fill('网页版保存的标题');await frame(page).locator('#headline').press('Enter');await expect(page.locator('.lc-project-title')).toContainText('版本 2');
 await page.getByRole('button',{name:'↺ 撤销'}).click();await expect(frame(page).locator('#headline')).not.toHaveText('网页版保存的标题');await page.getByRole('button',{name:'↻ 重做'}).click();await expect(frame(page).locator('#headline')).toHaveText('网页版保存的标题');
 await select(page,'hero');await page.getByRole('button',{name:'＋ 添加图片'}).click();await page.locator('.lc-upload input').setInputFiles({name:'pixel.png',mimeType:'image/png',buffer:png});await expect(frame(page).locator('img')).toHaveAttribute('src',/^data:image\/png;base64,/);await page.getByLabel('图片描述').fill('网页版图片');await page.getByLabel('图片描述').press('Tab');
 const stored=await readProject(page);expect(Object.keys(stored.assets)).toHaveLength(1);expect(JSON.stringify({d:stored.documents,u:stored.undo})).not.toContain('data:image');
 const other=await context.newPage();await other.goto(page.url());await expect(frame(other).locator('#headline')).toHaveText('网页版保存的标题');
 await page.getByRole('button',{name:'属性',exact:true}).click();await expect(page.locator('.lc-live-prompt')).toHaveCount(0);await frame(page).locator('#headline').dblclick();await frame(page).locator('#headline').fill('第一个标签页');await frame(page).locator('#headline').press('Enter');await expect(frame(page).locator('#headline')).toHaveText('第一个标签页');
 await other.getByRole('button',{name:'↺ 撤销'}).click();await expect(other.getByRole('alert')).toContainText('页面已有新修改');await expect(frame(other).locator('#headline')).toHaveText('第一个标签页');await other.close();
 await page.reload();await expect(frame(page).locator('#headline')).toHaveText('第一个标签页');
 const backupPromise=page.waitForEvent('download');await page.getByRole('button',{name:'下载备份',exact:true}).click();const backup=await backupPromise;
 await page.getByRole('button',{name:'我的项目'}).click();await expect(page.locator('.lc-project-list button')).toHaveCount(1);await page.keyboard.press('Escape');expect(calls).toEqual([]);expect(errors).toEqual([]);
 const local=await(await browser.newContext()).newPage();await local.goto('/lab/canvas?new=1');await local.getByLabel('导入项目备份').setInputFiles(await backup.path());await expect(frame(local).locator('#headline')).toHaveText('第一个标签页');await expect(frame(local).locator('img')).toHaveAttribute('src',/^data:image\/png;base64,/);await local.context().close();
});

// Fixed responses verify UI/state contracts. Real-provider evidence is recorded separately.
test('live variants swap in place, tune without regeneration, survive refresh and accept as one undo',async({page,context})=>{
 const errors=watchErrors(page),calls=[];await context.route('**/api/status**',route=>route.fulfill({json:{configured:true}}));
 await context.route('**/api/canvas/**',async route=>{const url=new URL(route.request().url()),body=route.request().postDataJSON();calls.push(url.pathname);
  if(url.pathname==='/api/canvas/documents')return route.fulfill({json:{documents:Object.fromEntries(['A','B','C'].map(d=>[d,createLanding(d,body.brief)]))}});
  if(url.pathname==='/api/canvas/variations'){expect(body.node.id).toBe('hero');expect(body.action).toBe('layout');expect(body.context.tokens).toBeTruthy();return route.fulfill({json:{alternatives:['typography','layout','emphasis'].map((axis,i)=>{const node=structuredClone(body.node);node.styles.padding=`${40+i*10}px`;node.children.find(n=>n.id==='headline').text='变体 '+i;if(i===1){const [first,...rest]=node.children;node.children=[first,{id:'live-group',type:'div',name:'Group',text:'',children:rest,styles:{display:'grid',gap:'24px'},props:{}}];}return {axis,summary:'备选说明 '+i,commands:[{type:'replace-node',nodeId:'hero',node}]};})}});}
  return route.fulfill({status:500,json:{error:'Unexpected '+url.pathname}});
 });
 await page.goto('/lab/canvas?new=1&storage=browser');await page.getByRole('button',{name:'用 AI 生成三个定制方向'}).click();await expect(page.locator('.lc-live-dock')).toBeVisible();await panel(page,'图层');await page.getByRole('button',{name:'选择 B 为交付方向'}).click();await page.getByRole('button',{name:'图层',exact:true}).click();
 const before=await readProject(page);await frame(page).locator('#hero').click({position:{x:12,y:12}});await page.getByLabel('设计动作').selectOption('layout');await page.getByLabel('选区修改要求').fill('让信息更容易浏览');await page.getByRole('button',{name:'生成变体',exact:true}).click();
 await expect(page.locator('.lc-live-review')).toBeVisible();await expect(page.getByRole('dialog')).toHaveCount(0);await expect(frame(page).locator('#headline')).toHaveText('变体 0');expect((await readProject(page)).documents).toEqual(before.documents);expect((await readProject(page)).revision).toBe(before.revision);
 await page.getByRole('button',{name:'下一个变体'}).click();await expect(frame(page).locator('#live-group')).toBeVisible();await expect(frame(page).locator('#headline')).toHaveText('变体 1');
 await page.getByRole('button',{name:'原版',exact:true}).click();await expect(frame(page).locator('#headline')).not.toHaveText('变体 1');await page.getByRole('button',{name:'原版',exact:true}).click();await page.keyboard.press('ArrowRight');await expect(frame(page).locator('#headline')).toHaveText('变体 1');
 await page.getByText('微调',{exact:true}).click();const slider=page.getByRole('slider',{name:'标题大小'});await slider.focus();await slider.press('Home');await slider.press('ArrowRight');await expect(frame(page).locator('#headline')).toHaveCSS('font-size','22px');
 await expect.poll(async()=>{const s=await readProject(page);return s.variations.version;}).toBeGreaterThan(0);expect((await readProject(page)).revision).toBe(before.revision);expect(calls).toEqual(['/api/canvas/documents','/api/canvas/variations']);
 await page.reload();await expect(frame(page).locator('#headline')).toHaveText('变体 0');await page.getByRole('button',{name:'下一个变体'}).click();await expect(frame(page).locator('#headline')).toHaveCSS('font-size','22px');await page.getByRole('button',{name:'手机 390'}).click();await expect(frame(page).locator('#headline')).toHaveCSS('font-size','22px');await page.getByRole('button',{name:'桌面 1120'}).click();
 const backupPromise=page.waitForEvent('download');await page.getByRole('button',{name:'下载备份',exact:true}).click();const backup=await backupPromise;expect(JSON.parse(await readFile(await backup.path(),'utf8')).variations.alternatives).toHaveLength(3);
 await page.getByRole('button',{name:'接受此版',exact:true}).click();await expect(page.locator('.lc-live-review')).toHaveCount(0);await expect(frame(page).locator('#headline')).toHaveText('变体 1');const accepted=await readProject(page);expect(accepted.revision).toBe(before.revision+1);expect(accepted.undo).toHaveLength(1);expect(accepted.selected).toBe('B');expect(accepted.documents.A).toEqual(before.documents.A);expect(accepted.documents.C).toEqual(before.documents.C);
 await page.getByRole('button',{name:'↺ 撤销'}).click();expect((await readProject(page)).documents).toEqual(before.documents);expect((await readProject(page)).selected).toBe('B');await page.getByRole('button',{name:'↻ 重做'}).click();await expect(frame(page).locator('#headline')).toHaveText('变体 1');
 await page.getByRole('button',{name:'我的项目'}).click();await page.getByLabel('导入项目备份').setInputFiles(await backup.path());await expect(page.locator('.lc-live-review')).toBeVisible();await page.getByRole('button',{name:'放弃这组变体'}).click();await expect(frame(page).locator('#headline')).not.toHaveText('变体 0');await page.reload();await expect(page.locator('.lc-live-review')).toHaveCount(0);expect(errors).toEqual([]);
});

test('a late model response cannot overwrite another tab, and out-of-scope models leave the page untouched',async({page,context})=>{
 await context.route('**/api/status**',route=>route.fulfill({json:{configured:true}}));let release,requested;const pending=new Promise(resolve=>requested=resolve);
 await context.route('**/api/canvas/variations',async route=>{requested();await new Promise(resolve=>release=resolve);await route.fulfill({json:{alternatives:['typography','layout','emphasis'].map((axis,i)=>({axis,summary:axis,commands:[{type:'text',nodeId:'headline',text:'Late '+i}]}))}});});
 await start(page,true);const other=await context.newPage();await other.goto(page.url());await expect(other.locator('.lc-live-dock')).toBeVisible();
 await frame(page).locator('#headline').click();await page.getByLabel('选区修改要求').fill('Make alternatives');await page.getByRole('button',{name:'生成变体',exact:true}).click();await pending;
 await select(other,'headline');await other.getByLabel('文字内容').fill('另一标签页的人工修改');await other.getByLabel('文字内容').press('Tab');await expect(other.locator('.lc-project-title')).toContainText('版本 2');release();
 await expect(page.getByRole('alert')).toContainText('页面已有新修改');await expect(frame(page).locator('#headline')).toHaveText('另一标签页的人工修改');await expect(page.locator('.lc-live-review')).toHaveCount(0);await other.close();
 await context.unroute('**/api/canvas/variations');await context.route('**/api/canvas/variations',async route=>{const raw=route.request().postData(),body=JSON.parse(raw);expect(raw.length).toBeLessThan(300_000);expect(body.node.children.find(n=>n.type==='img').props.src).toBe('(embedded image)');return route.fulfill({json:{alternatives:['typography','layout','emphasis'].map(axis=>({axis,summary:axis,commands:[{type:'text',nodeId:'footer',text:'Outside'}]}))}});});
 await select(page,'hero');await page.getByRole('button',{name:'＋ 添加图片'}).click();await page.locator('.lc-upload input').setInputFiles({name:'large.png',mimeType:'image/png',buffer:Buffer.concat([png,Buffer.alloc(400_000)])});await expect(frame(page).locator('img')).toHaveAttribute('src',/^data:image/);
 await page.getByRole('button',{name:'属性',exact:true}).click();await frame(page).locator('#hero').click({position:{x:12,y:12}});await page.getByLabel('选区修改要求').fill('Change spacing');await page.getByRole('button',{name:'生成变体',exact:true}).click();await expect(page.getByRole('alert')).toContainText('模型修改超出选区');await expect(page.locator('.lc-live-review')).toHaveCount(0);await expect(page.locator('.lc-project-title')).toContainText('版本 4');
});

test('Steer targets the page and browse mode disables picking and text edits',async({page})=>{
 await start(page,true);await page.getByRole('button',{name:'整页修改',exact:true}).click();await expect(page.locator('.lc-live-prompt')).toHaveAttribute('aria-label','整页修改');await expect(page.locator('.lc-breadcrumb')).toContainText('页面');
 await page.getByRole('button',{name:'取消选择'}).click();await page.getByRole('button',{name:'浏览',exact:true}).click();await frame(page).locator('#headline').dblclick();await expect(page.locator('.lc-live-prompt')).toHaveCount(0);await expect(frame(page).locator('#headline')).not.toHaveAttribute('contenteditable','plaintext-only');
 await page.getByRole('button',{name:'⌖ 点选',exact:true}).click();await frame(page).locator('#headline').click();await expect(page.locator('.lc-live-prompt')).toBeVisible();await page.getByRole('button',{name:'首屏',exact:true}).click();await expect(page.locator('.lc-breadcrumb button').last()).toHaveText('首屏');
});

test('live canvas retains site typography and palette, with optional drawers and bounded controls on phones',async({page})=>{
 for(const scheme of ['light','dark']){
  await page.emulateMedia({colorScheme:scheme});await page.setViewportSize({width:1440,height:900});await page.goto('/docs');
  const styles=el=>{const s=getComputedStyle(el);return {paper:s.getPropertyValue('--site-paper').trim(),ink:s.getPropertyValue('--site-ink').trim(),font:s.fontFamily,background:s.backgroundColor,color:s.color};};
  const site=await page.locator('.content-page').first().evaluate(styles),display=await page.locator('.content-page h1').first().evaluate(el=>getComputedStyle(el).fontFamily),brand=await page.locator('.site-wordmark').boundingBox();
  await page.goto('/lab/canvas?new=1&storage=browser');expect(await page.locator('.lc-app').evaluate(styles)).toEqual(site);expect((await page.locator('.lc-brand').boundingBox()).x).toBe(brand.x);await expect(page.locator('.lc-onboarding h1')).toHaveCSS('font-family',display);
  await page.getByRole('button',{name:'创建三个可编辑起点'}).click();await panel(page,'图层');await expect(page.locator('.lc-layers')).toHaveCSS('background-color',site.background);await panel(page,'属性');await expect(page.locator('.lc-properties')).toHaveCSS('background-color',site.background);await expect(page.locator('.lc-live-dock')).toHaveCSS('background-color',site.background);
  await page.getByRole('button',{name:'属性',exact:true}).click();await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'手机 390'}).click();await frame(page).locator('#headline').click();await expect(page.locator('.lc-live-prompt')).toHaveCSS('background-color',site.background);
  for(const selector of ['.lc-live-anchor','.lc-live-dock']){const box=await page.locator(selector).boundingBox();expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(390);expect(box.y+box.height).toBeLessThanOrEqual(844);}
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.getByRole('button',{name:'我的项目'}).click();await expect(page.getByRole('dialog')).toHaveCSS('background-color',site.background);const box=await page.getByRole('dialog').boundingBox();expect(box.x+box.width).toBeLessThanOrEqual(390);await page.keyboard.press('Escape');
 }
});
