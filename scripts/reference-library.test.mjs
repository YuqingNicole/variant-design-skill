import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { adapt, identify, main, resolvePack, search } from './reference-library.mjs';
import { discoverProject } from './project-profile.mjs';
import { createTask } from './design-task.mjs';

const script = fileURLToPath(new URL('./reference-library.mjs',import.meta.url));
const item = { version:1, locale:'zh', id:'demo', name:'Demo', source:'link-only', url:'https://example.org/',
  publisher:'Example', checkedAt:'2026-12-01', idea:'选择套餐', technique:'价格按行对齐', application:'比较权益' };
const index = {version:1,locale:'zh',items:[
  {id:'misc',name:'Misc',summary:'定价',application:'辅助阅读',tags:[]},
  {id:'demo',name:'Demo',summary:'价格按行对齐',application:'比较权益',tags:['定价页','Pricing']},
]};
function library(t) {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'vd-library-'));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  fs.mkdirSync(path.join(dir,'zh'));
  for (const [key,value] of Object.entries({index,demo:item,other:{...item,id:'other',name:'Other'}}))
    fs.writeFileSync(path.join(dir,'zh',key+'.json'),JSON.stringify(value));
  return dir;
}

test('detail links preserve case, ignore tracking and reject other origins and paths',()=>{
  assert.deepEqual(identify('https://variantdesign.xyz/zh/inspiration/Ab_c-1/?in=web#study'),{id:'Ab_c-1',language:'zh'});
  assert.equal(identify('https://variantdesign.xyz/inspiration/demo').language,'en');
  for (const bad of ['../x','index','/inspiration/demo','https://user@variantdesign.xyz/inspiration/x','https://variantdesign.xyz.evil.test/inspiration/x','https://variantdesign.xyz/inspiration/%2f','https://variantdesign.xyz/d/demo']) assert.throws(()=>identify(bad));
});

test('search ranks task matches, respects count, and returns no invented matches',()=>{
  for (const q of ['定价页比较权益','pricing','DEMO']) assert.deepEqual(search(index,q,1).map(r=>r.id),['demo']);
  assert.deepEqual(search(index,'definitelyabsent'),[]);
  for (const n of [0,1.2,11]) assert.throws(()=>search(index,'demo',n));
});

test('the network receives only the fixed index and selected id, never the query, notes or tracking',async t=>{
  const calls=[];
  t.mock.method(globalThis,'fetch',async (url,opts)=>{
    assert.equal(opts.redirect,'error');
    calls.push(url);
    return Response.json(url.endsWith('index.json') ? index : item);
  });
  await main(['search','定价页 PrivateCompany']);
  await main(['get','https://variantdesign.xyz/zh/inspiration/demo?private=1']);
  await resolvePack({demo:{use:'secret idea',avoid:'logo'}},'zh');
  await assert.rejects(resolvePack({demo:{use:'',avoid:''},bad:{use:'',avoid:'',targets:['X']}},'zh'));
  assert.deepEqual(calls,['index','demo','demo'].map(n=>'https://variantdesign.xyz/library/v1/zh/'+n+'.json'));
});

test('offline pack CLI preserves intent and yields a valid design-task contract',t=>{
  const dir=library(t);
  const input=JSON.stringify({demo:{use:'对齐月费',avoid:'深色背景',targets:['B','C']},other:{use:'',avoid:''}});
  const result=spawnSync(process.execPath,[script,'pack','--language','zh','--dir',dir],{input,encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
  const {brief:{designReferences},notes}=JSON.parse(result.stdout);
  const [one,two]=designReferences;
  assert.equal(one.borrow,'对齐月费');assert.match(one.constraints,/深色背景/);
  assert.deepEqual(one.directions,['B','C']);assert.deepEqual(two.directions,['A']);
  assert.equal(two.borrow,item.technique);assert.equal(notes[0].technique,item.technique);
  assert.equal(one.review.status,'unverified');assert.equal(one.usage,'inspiration');
  fs.writeFileSync(path.join(dir,'index.html'),'<button>Buy</button>');
  const profile=discoverProject(dir,'index.html');
  const task=createTask(profile,{goal:'Buy',audience:'Teams',route:'/plans',coreTask:'Compare plans',allowedFiles:['index.html'],
    preserve:['Keep plans'],acceptance:['Can buy'],brandConstraints:[],unknowns:[],designReferences,
    discoveryReview:profile.unknowns.map((x,index)=>({index,status:'unresolved',reason:x.detail,blocking:false}))});
  assert.deepEqual(task.brief.designReferences,designReferences);
});

test('invalid, restricted, missing and mismatched records fail closed',async t=>{
  const dir=library(t);
  for (const patch of [{version:2},{id:'x'},{url:'javascript:void(0)'},{url:'https://user:pw@example.org'},{source:'permission'},{technique:{}}])
    assert.throws(()=>adapt({...item,...patch},'demo'));
  for(const id of ['missing','../demo']) await assert.rejects(main(['get',id,'--dir',dir,'--language','zh']));
  fs.symlinkSync('demo.json',path.join(dir,'zh/link.json'));
  await assert.rejects(main(['get','link','--dir',dir,'--language','zh']),/Symlinks/);
  for(const targets of ['D','A,A','']) await assert.rejects(main(['get','demo','--dir',dir,'--language','zh','--targets',targets]));
  t.mock.method(globalThis,'fetch',async()=>Response.json({...item,locale:'en'}));
  await assert.rejects(main(['get','demo','--language','zh']),/language/);
});

test('semantic mode crosses languages, explains matches and honors simple exclusions',async t=>{
  const items=[
    {id:'one',name:'One',tags:['Editorial','Minimal','Culture and arts'],summary:'A',application:'B'},
    {id:'two',name:'Two',tags:['Editorial','Dark'],summary:'A',application:'B'},
    {id:'three',name:'Three',tags:[],signals:{meanLuma:40},summary:'A',application:'B'}
  ];
  const results=search({items,locale:'en'},'克制、有艺术感、像一本独立杂志，不要深色',5,'semantic');
  assert.deepEqual(results.map(r=>r.id),['one']);
  assert.deepEqual(results[0].matches,[]);
  assert.deepEqual(results[0].concepts.sort(),['artistic','editorial','quiet']);
  assert.deepEqual(search({items,locale:'en'},'杂志',5,'keyword'),[]);
  assert.equal(search({items,locale:'en'},'暗色',5,'semantic')[1].id,'three');
  await assert.rejects(main(['search','定价页','--dir',library(t),'--mode','bad']),/search mode/);
});

test('old feeds, diagrams and malformed stills cannot invent visual evidence',()=>{
  assert.deepEqual(adapt(item,'demo').note.visual,{kind:'unavailable'});
  assert.deepEqual(adapt({...item,visual:{kind:'diagram',width:2}},'demo').note.visual,{kind:'diagram'});
  assert.throws(()=>adapt({...item,visual:{kind:'site-capture',palette:[]}},'demo'),/measurements/);
});
