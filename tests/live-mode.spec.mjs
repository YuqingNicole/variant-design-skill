import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fixture } from './fixture.mjs';
import { startLiveMode } from '../scripts/live-mode.mjs';
import { readContext } from '../scripts/variant-history.mjs';

const project=path.resolve('.');
function htmlFixture(root) {
  fs.mkdirSync(root,{recursive:true});
  const context={schemaVersion:2,selectedVariant:'A',variants:{}};
  for(const id of ['A','B','C']) {
    const entry=id+'.html';
    fs.writeFileSync(path.join(root,entry),'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+id+'</title><style>body{margin:0;padding:24px;font:18px Georgia}section{padding:24px;background:#eef3ee}button{font:inherit;padding:12px}</style></head><body><nav>Shared navigation</nav><!-- zone:hero:start --><section data-zone="hero"><h1>Direction '+id+'</h1><button onclick="this.textContent=\'Inspected\'">Inspect</button></section><!-- zone:hero:end --><footer>Evidence retained</footer></body></html>');
    context.variants[id]={entry,files:[entry],version:1,tokens:{fonts:['Georgia']},history:[],undo:[],comparison:{optimizes:'Clarity '+id,tradeoff:'Density',bestFor:'Review'}};
  }
  fs.writeFileSync(path.join(root,'.variant-context.json'),JSON.stringify(context));
}
function rewriteChoices(live,id,entry) {
  const request=live.read(id);
  for(const choice of request.choices) {
    const file=path.join(choice.candidate,entry);
    fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace('Direction B','Alternative '+choice.id));
  }
}
async function cleanup(running,root) {
  await running.close();
  fs.rmSync(running.live.directory,{recursive:true,force:true});
  fs.rmSync(root,{recursive:true,force:true});
}

test('HTML Live Mode picks a region, previews real choices, accepts once and undoes',async({page})=>{
  const root=path.resolve('.generated','live-html-'+randomUUID());htmlFixture(root);
  const running=await startLiveMode(root,project,{port:0});
  const before=Object.fromEntries(['A','B','C'].map(id=>[id,fs.readFileSync(path.join(root,id+'.html'),'utf8')]));
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  try {
    await page.setViewportSize({width:1440,height:1000});
    await page.goto(running.url);
    const panel=page.locator('[data-variant-live="panel"]');
    await expect(panel.locator('#live-variant')).toHaveValue('A');
    const comparisonBounds=await page.evaluate(()=>{
      const card=document.querySelector('article[aria-label="C"]').getBoundingClientRect();
      const panel=document.querySelector('[data-variant-live="panel"]').shadowRoot.querySelector('.panel').getBoundingClientRect();
      return {cardRight:card.right,panelLeft:panel.left};
    });
    expect(comparisonBounds.cardRight).toBeLessThan(comparisonBounds.panelLeft);
    await expect(panel.locator('[data-live-agent-notice]')).toBeVisible();
    expect(running.live.claim()).toBe(null);
    await expect(panel.locator('[data-live-agent-notice]')).toBeHidden();
    await expect(panel.locator('[data-live-generate]')).toBeEnabled();
    await panel.locator('[data-live-pick]').click();
    const bFrame=page.frameLocator('iframe[title="Variant B preview"]');
    await bFrame.locator('[data-zone="hero"]').click();
    await expect(panel.locator('#live-variant')).toHaveValue('B');
    await expect(panel.locator('#live-zone')).toHaveValue('hero');
    await expect(panel.locator('[data-live-pick]')).toHaveAttribute('aria-pressed','false');
    await panel.locator('#live-instruction').fill('Clarify the heading while preserving the footer.');
    await panel.locator('[data-live-generate]').click();
    await expect.poll(()=>running.live.state().requests.length).toBe(1);
    const request=running.live.claim();
    expect(request.variant).toBe('B');expect(request.zone).toBe('hero');
    rewriteChoices(running.live,request.id,'B.html');
    running.live.publish(request.id);
    await expect(panel.locator('[data-live-choice="2"]')).toBeVisible();
    await panel.locator('[data-live-choice="2"]').click();
    const preview=panel.frameLocator('[data-live-preview]');
    await expect(preview.locator('h1')).toHaveText('Alternative 2');
    expect(fs.readFileSync(path.join(root,'B.html'),'utf8')).toBe(before.B);
    await preview.getByRole('button',{name:'Inspect',exact:true}).click();
    await expect(preview.getByRole('button')).toHaveText('Inspected');
    await panel.locator('[data-live-accept]').click();
    await expect.poll(()=>readContext(root).variants.B.version).toBe(2);
    await expect(panel.locator('[data-live-accept]')).toBeDisabled();
    expect(fs.readFileSync(path.join(root,'B.html'),'utf8')).toContain('Alternative 2');
    expect(readContext(root).selectedVariant).toBe('A');
    expect(readContext(root).variants.B.undo).toHaveLength(1);
    for(const id of ['A','C'])expect(fs.readFileSync(path.join(root,id+'.html'),'utf8')).toBe(before[id]);
    await expect(bFrame.locator('h1')).toHaveText('Alternative 2');
    await panel.locator('[data-live-undo]').click();
    await expect.poll(()=>fs.readFileSync(path.join(root,'B.html'),'utf8')).toBe(before.B);
    await expect(bFrame.locator('h1')).toHaveText('Direction B');
    expect(readContext(root).selectedVariant).toBe('A');
    await page.setViewportSize({width:390,height:844});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  } finally {await page.goto('about:blank');await cleanup(running,root);}
});

test('React Live candidates render real components and shared controls before acceptance',async({page,context})=>{
  const root=path.resolve('.generated','live-react-'+randomUUID());fixture(root);
  fs.writeFileSync(path.join(root,'shared.js'),'export const label = "Original shared data";');
  fs.writeFileSync(path.join(root,'shared.css'),'main { color: rgb(32, 61, 42); }');
  const source=path.join(root,'VariantB.tsx');
  fs.writeFileSync(source,"import {label} from './shared.js';import './shared.css';\n"+fs.readFileSync(source,'utf8').replace('<main style=', '<main data-shared={label} style='));
  const running=await startLiveMode(root,project,{port:0});
  const before=fs.readFileSync(path.join(root,'VariantB.tsx'),'utf8');
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error'&&!message.text().startsWith('Failed to load resource:'))errors.push(message.text());});
  page.on('response',response=>{if(response.status()>=400&&new URL(response.url()).pathname!=='/favicon.ico')errors.push(response.status()+' '+response.url());});
  await context.routeWebSocket(/./,()=>{});
  try {
    const queued=running.live.request({variant:'B',zone:'hero',action:'vary subtle',instruction:'Three alternative heading hierarchies.'});
    running.live.claim();rewriteChoices(running.live,queued.id,'VariantB.tsx');
    const published=running.live.publish(queued.id);
    await page.goto(new URL(published.choices[1].url,running.url).href);
    await expect(page.locator('main h1')).toHaveText('Alternative 2').catch(error=>{throw new Error(error.message+'\nBrowser diagnostics: '+JSON.stringify(errors));});
    await expect(page.locator('main')).toHaveCSS('font-family','Georgia');
    await expect(page.locator('main')).toHaveCSS('color','rgb(32, 61, 42)');
    await expect(page.locator('main')).toHaveAttribute('data-shared','Original shared data');
    const origin=new URL(running.url).origin;
    for(const privateFile of [path.join(root,'.variant-context.json'),path.join(running.live.directory,queued.id,'request.json')]) {
      const response=await fetch(origin+'/@fs'+privateFile);
      expect(response.status).toBe(403);
    }
    await expect(page.locator('footer')).toHaveText('Evidence retained');
    await page.getByRole('button',{name:'Inspect 0'}).click();
    await expect(page.getByRole('button')).toHaveText('Inspect 1');
    expect(fs.readFileSync(path.join(root,'VariantB.tsx'),'utf8')).toBe(before);
    const candidate=path.join(running.live.read(queued.id).choices[1].candidate,'VariantB.tsx');
    fs.writeFileSync(candidate,fs.readFileSync(candidate,'utf8').replace('Alternative 2','Republished 2'));
    running.live.publish(queued.id);
    await page.reload();
    await expect(page.locator('main h1')).toHaveText('Republished 2');
    expect(fs.readFileSync(path.join(root,'VariantB.tsx'),'utf8')).toBe(before);
    running.live.accept(queued.id,2);
    expect(readContext(root).selectedVariant).toBe('A');
    await expect(async()=>{
      await page.goto(new URL('/_preview/B.html',running.url).href);
      await expect(page.locator('main h1')).toHaveText('Republished 2',{timeout:2000});
    }).toPass({timeout:15000});
    await page.locator('main button').click();
    await expect(page.locator('main button')).toHaveText('Inspect 1');
    running.live.undo('B');
    await expect(async()=>{
      await page.goto(new URL('/_preview/B.html',running.url).href);
      await expect(page.locator('main h1')).toHaveText('Direction B',{timeout:2000});
    }).toPass({timeout:15000});
    expect(fs.readFileSync(path.join(root,'VariantB.tsx'),'utf8')).toBe(before);
    expect(errors).toEqual([]);
  } finally {await page.goto('about:blank');await cleanup(running,root);}
});
