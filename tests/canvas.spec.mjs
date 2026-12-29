import {test,expect} from '@playwright/test';
import {createLanding} from '../website/shared/landing-document.mjs';
// The editor iframe is sandboxed without same-origin, so Chrome runs it out of process. Playwright
// mis-aims locator clicks inside it while the board is CSS-scaled; real pointer input is unaffected.
// Tests that click inside the canvas therefore work at 100% zoom.
test('canvas edits, revision history, live external changes and standalone delivery',async({page,request})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/canvas?new=1');await page.getByLabel('描述你的产品').fill('真实画布浏览器回归：比较、编辑与交付');await page.getByRole('button',{name:'创建三个可编辑起点'}).click();
 await expect(page.locator('.lc-directions article')).toHaveCount(3);
 await page.getByRole('button',{name:'编辑 B'}).click();
 const canvas=page.frameLocator('iframe[title="可编辑 Landing 画布"]');
 await page.getByLabel('画布缩放').selectOption('100');
 expect(await page.locator('iframe[title="可编辑 Landing 画布"]').getAttribute('sandbox')).toBe('allow-scripts');
 expect(await canvas.locator('body').evaluate(()=>{try{return parent.document?'reachable':'reachable';}catch{return 'blocked';}})).toBe('blocked');
 await canvas.locator('#headline').dblclick();await canvas.locator('#headline').fill('按 Esc 应当放弃');await canvas.locator('#headline').press('Escape');
 await expect(canvas.locator('#headline')).toHaveText('好设计，值得多一个方向。');await expect(page.locator('.lc-project-title')).toContainText('版本 1');
 await canvas.locator('#headline').dblclick();await canvas.locator('#headline').fill('浏览器亲手修改的标题');await canvas.locator('#headline').press('Enter');
 await expect(page.locator('.lc-project-title')).toContainText('版本 2');await expect(canvas.locator('#headline')).toHaveText('浏览器亲手修改的标题');
 await page.getByRole('button',{name:'↺ 撤销'}).click();await expect(canvas.locator('#headline')).toHaveText('好设计，值得多一个方向。');
 await page.getByRole('button',{name:'↻ 重做'}).click();await expect(canvas.locator('#headline')).toHaveText('浏览器亲手修改的标题');
 const id=new URL(page.url()).searchParams.get('project');const initial=await(await request.get('/api/canvas/projects/'+id)).json();
 const edit=await request.post('/api/canvas/projects/'+id+'/edit',{data:{expectedRevision:initial.revision,direction:'B',commands:[{type:'text',nodeId:'intro',text:'外部 Agent 修改已经同步。'}]}});expect(edit.ok()).toBe(true);
 await expect(canvas.locator('#intro')).toHaveText('外部 Agent 修改已经同步。');await expect(canvas.locator('#headline')).toHaveText('浏览器亲手修改的标题');
 const conflict=await request.post('/api/canvas/projects/'+id+'/edit',{data:{expectedRevision:initial.revision,direction:'B',commands:[{type:'delete',nodeId:'hero'}]}});expect(conflict.status()).toBe(409);
 await page.locator('[data-drag-id="features"]').dragTo(page.locator('[data-drag-id="process"]'));
 await expect.poll(()=>canvas.locator('main > *').evaluateAll(ns=>ns.map(n=>n.id)).catch(()=>[])).toEqual(['navigation','hero','process','features','faq','footer']);
 await expect(page.locator('[data-drag-id="navigation"]')).toBeDisabled();await expect(page.locator('[data-drag-id="footer"]')).toBeDisabled();
 await expect(page.locator('[data-section-id="hero"]').getByRole('button',{name:/^上移/})).toBeDisabled();await expect(page.locator('[data-section-id="faq"]').getByRole('button',{name:/^下移/})).toBeDisabled();
 const latest=await(await request.get('/api/canvas/projects/'+id)).json();const outOfFrame=await request.post('/api/canvas/projects/'+id+'/edit',{data:{expectedRevision:latest.revision,direction:'B',commands:[{type:'move',nodeId:'footer',parentId:'page',index:0}]}});
 expect(outOfFrame.status()).toBe(400);expect((await outOfFrame.json()).error).toContain('页脚');
 await page.getByRole('button',{name:'手机 390'}).click();expect(await canvas.locator('html').evaluate(n=>({width:innerWidth,overflow:n.scrollWidth>innerWidth}))).toEqual({width:390,overflow:false});
 await page.locator('[data-layer-id="hero"]').click();await page.getByRole('button',{name:'＋ 添加图片'}).click();
 await page.locator('input[type=file]').setInputFiles({name:'pixel.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jN1sAAAAASUVORK5CYII=','base64')});
 await expect(canvas.locator('img')).toHaveAttribute('src',/^data:image\/png;base64,/);
 await page.getByRole('button',{name:'选择 B 为交付方向'}).click();
 await page.getByRole('button',{name:'预览与交付'}).click();await expect(page.getByRole('dialog')).toContainText('检查通过');
 const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'下载 Landing HTML'}).click();const download=await downloadPromise;expect(download.suggestedFilename()).toBe('landing-B.html');
 const html=await(await request.get(`/api/canvas/projects/${id}/export?direction=B`)).text();expect(html).toContain('浏览器亲手修改的标题');expect(html).toContain('data:image/png;base64,');expect(html).not.toContain('postMessage');
 await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);
 await page.reload();await expect(canvas.locator('#headline')).toHaveText('浏览器亲手修改的标题');
 await page.goto(`/api/canvas/projects/${id}/preview?direction=B`);await page.locator('summary').click();await expect(page.locator('details')).toHaveAttribute('open','');await page.locator('#nav-link').click();await expect(page).toHaveURL(/#process$/);
 expect(errors).toEqual([]);
});
test('style inputs accept everyday values, restore rejected ones, and shortcuts undo and redo',async({page})=>{
 await page.goto('/canvas?new=1');await page.getByRole('button',{name:'创建三个可编辑起点'}).click();await page.getByRole('button',{name:'编辑 A'}).click();
 await page.getByLabel('画布缩放').selectOption('100');const canvas=page.frameLocator('iframe[title="可编辑 Landing 画布"]');await page.locator('[data-layer-id="headline"]').click();
 const color=page.getByRole('textbox',{name:'文字颜色',exact:true});await color.fill('red');await color.press('Tab');
 await expect(canvas.locator('#headline')).toHaveCSS('color','rgb(255, 0, 0)');
 const size=page.getByLabel(/字号/);await size.fill('48');await size.press('Tab');await expect(canvas.locator('#headline')).toHaveCSS('font-size','48px');
 await size.fill('huge');await size.press('Tab');await expect(page.getByRole('alert')).toContainText('请输入数字');await expect(page.getByLabel(/字号/)).toHaveValue('48px');
 await page.locator('.lc-canvas-scroll').click({position:{x:10,y:10}});await page.keyboard.press('ControlOrMeta+z');await expect(canvas.locator('#headline')).not.toHaveCSS('font-size','48px');
 await page.keyboard.press('ControlOrMeta+Shift+z');await expect(canvas.locator('#headline')).toHaveCSS('font-size','48px');
 await expect(page.locator('.lc-project-title')).toContainText('版本 5');await expect(canvas.locator('body')).toBeVisible();
 await canvas.locator('#intro').dblclick();await page.keyboard.press('End');await page.keyboard.press('Shift+Enter');await page.keyboard.type('第二行');await page.keyboard.press('Enter');
 await expect(page.locator('.lc-project-title')).toContainText('版本 6');await expect(canvas.locator('#intro')).toContainText('第二行');
});
test('web mode keeps projects in this browser without calling the canvas API, and a backup moves them to the local canvas',async({page,context,browser})=>{
 const errors=[],apiCalls=[];page.on('pageerror',e=>errors.push(e.message));context.on('request',r=>{if(new URL(r.url()).pathname.startsWith('/api/canvas'))apiCalls.push(r.url());});
 await page.goto('/canvas?new=1&storage=browser');await expect(page.getByText('修改自动保存在此浏览器。下载备份后，可在其他浏览器导入继续编辑。')).toBeVisible();
 await page.getByRole('button',{name:'创建三个可编辑起点'}).click();await page.getByRole('button',{name:'编辑 A'}).click();
 await expect(page.locator('.lc-project-title')).toContainText('保存在此浏览器');
 await page.getByLabel('画布缩放').selectOption('100');const canvas=page.frameLocator('iframe[title="可编辑 Landing 画布"]');
 await canvas.locator('#headline').dblclick();await canvas.locator('#headline').fill('网页版保存的标题');await canvas.locator('#headline').press('Enter');
 await expect(page.locator('.lc-project-title')).toContainText('版本 2');
 await page.getByRole('button',{name:'↺ 撤销'}).click();await expect(canvas.locator('#headline')).not.toHaveText('网页版保存的标题');
 await page.getByRole('button',{name:'↻ 重做'}).click();await expect(canvas.locator('#headline')).toHaveText('网页版保存的标题');
 await page.locator('[data-layer-id="hero"]').click();await page.getByRole('button',{name:'＋ 添加图片'}).click();
 await page.locator('input[type=file]').setInputFiles({name:'pixel.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jN1sAAAAASUVORK5CYII=','base64')});
 await expect(canvas.locator('img')).toHaveAttribute('src',/^data:image\/png;base64,/);
 await page.getByLabel('图片描述').fill('网页版图片');await page.getByLabel('图片描述').press('Tab');await expect(page.locator('.lc-project-title')).toContainText('版本 7');
 const stored=await page.evaluate(()=>new Promise(resolve=>{const r=indexedDB.open('variant-canvas');r.onsuccess=()=>{const g=r.result.transaction('projects').objectStore('projects').getAll();g.onsuccess=()=>resolve(g.result.map(p=>({assets:Object.keys(p.assets||{}).length,inline:JSON.stringify({d:p.documents,u:p.undo}).includes('data:image')})));};}));
 expect(stored).toEqual([{assets:1,inline:false}]);
 // A second tab working from an older revision is refused instead of overwriting.
 const other=await context.newPage();await other.goto(page.url());const otherCanvas=other.frameLocator('iframe[title="可编辑 Landing 画布"]');await expect(otherCanvas.locator('#headline')).toHaveText('网页版保存的标题');
 await page.bringToFront();await canvas.locator('#headline').dblclick();await canvas.locator('#headline').fill('第一个标签页');await canvas.locator('#headline').press('Enter');await expect(page.locator('.lc-project-title')).toContainText('版本 8');
 await other.getByRole('button',{name:'↺ 撤销'}).click();
 await expect(other.locator('.lc-error')).toContainText('页面已有新修改');await expect(otherCanvas.locator('#headline')).toHaveText('第一个标签页');await other.close();
 await page.reload();await expect(canvas.locator('#headline')).toHaveText('第一个标签页');await expect(page.locator('.lc-project-title')).toContainText('保存在此浏览器');
 await page.getByRole('button',{name:'预览与交付'}).click();await expect(page.getByRole('dialog')).toContainText('检查通过');await expect(page.getByRole('dialog')).not.toContainText('MCP 接入信息');
 const popupPromise=page.waitForEvent('popup');await page.getByRole('button',{name:'打开可交互预览'}).click();const popup=await popupPromise;await expect(popup.locator('h1')).toHaveText('第一个标签页');await popup.close();
 const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'下载 Landing HTML'}).click();const download=await downloadPromise;
 const html=await (await import('node:fs/promises')).readFile(await download.path(),'utf8');expect(download.suggestedFilename()).toBe('landing-A.html');expect(html).toContain('第一个标签页');expect(html).toContain('data:image/png;base64,');expect(html).not.toContain('postMessage');
 const backupPromise=page.waitForEvent('download');await page.getByRole('button',{name:'下载项目备份'}).click();const backup=await backupPromise;expect(backup.suggestedFilename()).toBe('variant-canvas-project.json');
 expect(apiCalls).toEqual([]);expect(errors).toEqual([]);
 // The backup carries the web project into the local canvas, where agents can reach it.
 const local=await (await browser.newContext()).newPage();local.on('pageerror',e=>errors.push(e.message));await local.goto('/canvas?new=1');
 await local.getByLabel('导入项目备份').setInputFiles(await backup.path());await expect(local.locator('.lc-comparison')).toContainText('从项目备份导入');
 await local.getByRole('button',{name:'编辑 A'}).click();await expect(local.locator('.lc-project-title')).toContainText('本地保存');
 await expect(local.frameLocator('iframe[title="可编辑 Landing 画布"]').locator('img')).toHaveAttribute('src',/^data:image\/png;base64,/);await expect(local.frameLocator('iframe[title="可编辑 Landing 画布"]').locator('#headline')).toHaveText('第一个标签页');
 const id=new URL(local.url()).searchParams.get('project');const saved=await(await local.request.get('/api/canvas/projects/'+id)).json();expect(saved.origin).toBe('import');expect(saved.documents.A.root.children.find(n=>n.id==='hero')).toBeTruthy();
 expect(errors).toEqual([]);
});
test('online canvas saves three alternatives, restores projects and accepts one with undo',async({page,context})=>{
 const errors=[],calls=[];page.on('pageerror',e=>errors.push(e.message));
 await context.route('**/api/status**',route=>route.fulfill({json:{configured:true}}));
 await context.route('**/api/canvas/**',async route=>{const url=new URL(route.request().url());calls.push(url.pathname);const body=route.request().postDataJSON();
  if(url.pathname==='/api/canvas/documents'){const documents=Object.fromEntries(['A','B','C'].map(d=>{const doc=createLanding(d,body.brief);doc.root.children.find(n=>n.id==='hero').children.find(n=>n.id==='headline').text='模型方向 '+d;return [d,doc];}));return route.fulfill({json:{documents}});}
  if(url.pathname==='/api/canvas/variations'){expect(body.node.id).toBe('headline');return route.fulfill({json:{alternatives:['typography','layout','emphasis'].map((axis,i)=>({axis,summary:'备选说明 '+i,commands:[{type:'text',nodeId:'headline',text:'模型备选 '+i}]}))}});}
  return route.fulfill({status:500,json:{error:'unexpected '+url.pathname}});});
 await page.goto('/canvas?new=1&storage=browser');await page.getByLabel('描述你的产品').fill('在线项目一');await page.getByRole('button',{name:'用 AI 生成三个定制方向'}).click();
 await expect(page.locator('.lc-comparison')).toContainText('AI 生成方向');await page.getByRole('button',{name:'编辑 B'}).click();
 const canvas=page.frameLocator('iframe[title="可编辑 Landing 画布"]');await expect(canvas.locator('#headline')).toHaveText('模型方向 B');
 await page.getByRole('button',{name:'选择 B 为交付方向'}).click();
 await page.locator('[data-layer-id="headline"]').click();await page.getByLabel('选区修改要求').fill('更短一些');await page.getByRole('button',{name:'生成三个备选',exact:true}).click();
 await expect(page.locator('.lc-variation-cards article')).toHaveCount(3);await expect(canvas.locator('#headline')).toHaveText('模型方向 B');
 await expect(page.locator('.lc-project-title')).toContainText('版本 2');
 await page.reload();await expect(page.locator('.lc-variation-cards article')).toHaveCount(3);
 await page.getByRole('button',{name:'色彩与重点',exact:true}).click();await expect(page.frameLocator('iframe[title="备选完整预览"]').locator('#headline')).toHaveText('模型备选 2');
 await page.keyboard.press('Escape');const backupPromise=page.waitForEvent('download');await page.getByRole('button',{name:'下载备份',exact:true}).click();const backup=await backupPromise;
 const saved=JSON.parse(await(await import('node:fs/promises')).readFile(await backup.path(),'utf8'));expect(saved.variations.alternatives).toHaveLength(3);expect(saved.selected).toBe('B');
 await page.getByRole('link',{name:'新建',exact:true}).click();await page.getByLabel('描述你的产品').fill('在线项目二');await page.getByRole('button',{name:'创建三个可编辑起点'}).click();
 await page.getByRole('button',{name:'我的项目',exact:true}).click();await expect(page.locator('.lc-project-list button')).toHaveCount(2);await page.locator('.lc-project-list button').filter({hasText:'在线项目一'}).click();
 await expect(page.locator('.lc-variation-cards article')).toHaveCount(3);await page.getByRole('button',{name:'接受这个备选',exact:true}).nth(2).click();
 await expect(canvas.locator('#headline')).toHaveText('模型备选 2');await expect(page.locator('.lc-project-title')).toContainText('版本 3');await expect(page.getByRole('button',{name:'✓ 已选为交付方向'})).toBeVisible();
 await page.getByRole('button',{name:'↺ 撤销'}).click();await expect(canvas.locator('#headline')).toHaveText('模型方向 B');await expect(page.getByRole('button',{name:'✓ 已选为交付方向'})).toBeVisible();
 await page.getByRole('button',{name:'↻ 重做'}).click();await expect(canvas.locator('#headline')).toHaveText('模型备选 2');
 await page.getByRole('button',{name:'我的项目',exact:true}).click();await page.getByLabel('导入项目备份').setInputFiles(await backup.path());await page.getByRole('button',{name:'待审备选'}).click();
 await expect(page.locator('.lc-variation-cards article')).toHaveCount(3);await page.getByRole('button',{name:'放弃这组备选'}).click();await expect(page.getByRole('button',{name:'待审备选'})).toHaveCount(0);
 await page.reload();await expect(canvas.locator('#headline')).toHaveText('模型方向 B');
 expect(calls).toEqual(['/api/canvas/documents','/api/canvas/variations']);expect(errors).toEqual([]);
});

test('a late model response cannot overwrite edits from a second tab',async({page,context})=>{
 await context.route('**/api/status**',route=>route.fulfill({json:{configured:true}}));let release,requested;const pending=new Promise(resolve=>requested=resolve);
 await context.route('**/api/canvas/variations',async route=>{requested();await new Promise(resolve=>release=resolve);await route.fulfill({json:{alternatives:['typography','layout','emphasis'].map((axis,i)=>({axis,summary:axis,commands:[{type:'text',nodeId:'headline',text:'Late '+i}]}))}});});
 await page.goto('/canvas?new=1&storage=browser');await page.getByRole('button',{name:'创建三个可编辑起点'}).click();await page.getByRole('button',{name:'编辑 B'}).click();
 const other=await context.newPage();await other.goto(page.url());await expect(other.locator('.lc-layout')).toBeVisible();
 await page.locator('[data-layer-id="headline"]').click();await page.getByLabel('选区修改要求').fill('Make alternatives');await page.getByRole('button',{name:'生成三个备选',exact:true}).click();await pending;
 await other.locator('[data-layer-id="headline"]').click();await other.getByLabel('文字内容').fill('另一标签页的人工修改');await other.getByLabel('文字内容').press('Tab');await expect(other.locator('.lc-project-title')).toContainText('版本 2');release();
 await expect(page.getByRole('alert')).toContainText('页面已有新修改');await expect(page.frameLocator('iframe[title="可编辑 Landing 画布"]').locator('#headline')).toHaveText('另一标签页的人工修改');await expect(page.getByRole('dialog')).toHaveCount(0);await other.close();
});

test('online model requests omit embedded images and reject invalid drafts without changing the project',async({page})=>{
 await page.route('**/api/status**',route=>route.fulfill({json:{configured:true}}));let requested=false;
 await page.route('**/api/canvas/variations',async route=>{requested=true;const raw=route.request().postData(),body=JSON.parse(raw);expect(raw.length).toBeLessThan(300_000);expect(body.node.children.find(n=>n.type==='img').props.src).toBe('(embedded image)');await route.fulfill({json:{alternatives:['typography','layout','emphasis'].map(axis=>({axis,summary:axis,commands:[{type:'text',nodeId:'footer',text:'Outside selection'}]}))}});});
 await page.goto('/canvas?new=1&storage=browser');await page.getByRole('button',{name:'创建三个可编辑起点'}).click();await page.getByRole('button',{name:'编辑 B'}).click();await page.locator('[data-layer-id="hero"]').click();await page.getByRole('button',{name:'＋ 添加图片'}).click();
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jN1sAAAAASUVORK5CYII=','base64');await page.locator('input[type=file]').setInputFiles({name:'large.png',mimeType:'image/png',buffer:Buffer.concat([png,Buffer.alloc(400_000)])});
 await expect(page.locator('.lc-project-title')).toContainText('版本 3');await page.locator('[data-layer-id="hero"]').click();await page.getByLabel('选区修改要求').fill('Change spacing');await page.getByRole('button',{name:'生成三个备选',exact:true}).click();
 await expect(page.getByRole('alert')).toContainText('模型修改超出选区');expect(requested).toBe(true);await expect(page.getByRole('dialog')).toHaveCount(0);await expect(page.locator('.lc-project-title')).toContainText('版本 3');await expect(page.getByRole('button',{name:'待审备选'})).toHaveCount(0);
});

test('canvas shares the site palette and typography in light and dark, including mobile dialogs',async({page})=>{
 for(const scheme of ['light','dark']){
  await page.emulateMedia({colorScheme:scheme});await page.setViewportSize({width:1440,height:900});await page.goto('/docs');
  // The client render replaces the prerendered page; a read that lands on the old, detached node returns empty styles, so read until it is live.
  const readSite=()=>page.locator('.content-page').first().evaluate(el=>{const s=getComputedStyle(el);return {paper:s.getPropertyValue('--site-paper').trim(),ink:s.getPropertyValue('--site-ink').trim(),surface:s.getPropertyValue('--site-surface').trim(),font:s.fontFamily,background:s.backgroundColor,color:s.color};});
  await expect.poll(async()=>(await readSite()).paper).not.toBe('');const site=await readSite();
  const display=await page.locator('.content-page h1').first().evaluate(el=>getComputedStyle(el).fontFamily),siteBrand=await page.locator('.site-wordmark').boundingBox();
  await page.goto('/lab/canvas?new=1&storage=browser');await expect(page.locator('.lc-onboarding')).toBeVisible();
  const canvas=await page.locator('.lc-app').evaluate(el=>{const s=getComputedStyle(el);return {paper:s.getPropertyValue('--site-paper').trim(),ink:s.getPropertyValue('--site-ink').trim(),surface:s.getPropertyValue('--site-surface').trim(),font:s.fontFamily,background:s.backgroundColor,color:s.color};});expect(canvas).toEqual(site);expect((await page.locator('.lc-brand').boundingBox()).x).toBe(siteBrand.x);
  await expect(page.locator('.lc-onboarding h1')).toHaveCSS('font-family',display);await expect(page.locator('.lc-header-actions button').first()).toHaveCSS('color',site.color);await expect(page.locator('.lc-fan figure').first()).toHaveCSS('box-shadow','none');
  await page.getByRole('button',{name:'创建三个可编辑起点'}).click();await expect(page.locator('.lc-directions article').first()).toHaveCSS('box-shadow','none');await page.getByRole('button',{name:'编辑 B'}).click();
  await expect(page.locator('.lc-layers')).toHaveCSS('background-color',site.background);await expect(page.locator('.lc-properties')).toHaveCSS('background-color',site.background);await expect(page.locator('.lc-canvas-scroll')).toHaveCSS('background-image','none');
  await page.getByRole('button',{name:'我的项目',exact:true}).click();await expect(page.getByRole('dialog')).toHaveCSS('background-color',site.background);await expect(page.getByRole('dialog')).toHaveCSS('box-shadow','none');
  await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  const dialog=await page.getByRole('dialog').boundingBox();expect(dialog.x).toBeGreaterThanOrEqual(0);expect(dialog.x+dialog.width).toBeLessThanOrEqual(390);
  await page.keyboard.press('Escape');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
});
