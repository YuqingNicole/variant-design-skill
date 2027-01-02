import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { adapt, citation, identify, main, resolvePack, search, sourceProblems } from './reference-library.mjs';
import { discoverProject } from './project-profile.mjs';
import { createTask } from './design-task.mjs';
import { buildPreview } from './build-preview.mjs';
import { checkDelivery } from './delivery-check.mjs';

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

const cited = { title:'Linear Pricing', url:'https://linear.app/pricing', borrow:'去掉方案卡片的边框，对比表表头吸顶。', notBorrowed:'深色背景',
  source:{publisher:'Linear',page:'https://variantdesign.xyz/zh/inspiration/linear-pricing',checkedAt:'2026-12-02'} };

test('a record carries its source and what was left out, and a task accepts only real dates',()=>{
  const {reference}=adapt(item,'demo',{use:'对齐',avoid:'深色背景'});
  assert.deepEqual(reference.source,{publisher:'Example',page:'https://variantdesign.xyz/zh/inspiration/demo',checkedAt:'2026-12-01'});
  assert.equal(reference.notBorrowed,'深色背景');
  assert.equal(reference.rationale,item.application);
  assert.equal(adapt(item,'demo',{use:'',avoid:'',why:'三种套餐只差四行'}).reference.rationale,'三种套餐只差四行');
  assert.throws(()=>adapt(item,'demo',{use:'',avoid:'',why:''}),/why/);
  assert.equal(Object.hasOwn(adapt(item,'demo').reference,'notBorrowed'),false);
  for (const source of [{checkedAt:'2026-13-40'},{checkedAt:'today'},{page:'javascript:alert(1)'},{publisher:''},'Linear']) assert.ok(sourceProblems(source).length);
  assert.deepEqual(sourceProblems(undefined),[]);assert.deepEqual(sourceProblems({publisher:'Linear'}),[]);
});

test('a citation names the source, our notes and the date, and never invents a missing part',()=>{
  assert.equal(citation(cited,'zh'),'参考：[Linear Pricing](https://linear.app/pricing)（Linear），笔记见 [Variant Design](https://variantdesign.xyz/zh/inspiration/linear-pricing)，核对于 2026-12-02。借了：去掉方案卡片的边框，对比表表头吸顶。没借：深色背景。');
  const {source,...bare}=cited;
  assert.equal(citation({...bare,title:'A [b]',url:'https://example.org/a_(b)',borrow:'Rows',notBorrowed:'Color.'},'en'),'Reference: [A \\[b\\]](https://example.org/a_%28b%29). Borrowed: Rows. Not borrowed: Color.');
  for (const bad of [[cited],{...cited,borrow:''},{...cited,notBorrowed:undefined},{...cited,url:'javascript:alert(1)'},{...cited,source:{checkedAt:'2026-02-30'}}]) assert.throws(()=>citation(bad),/Invalid reference/);
});

test('the comparison page, cite and the delivery check share one record',async t=>{
  const project=fs.mkdtempSync(path.join(os.tmpdir(),'vd-cite-')), root=path.join(project,'variant-output');
  t.after(()=>fs.rmSync(project,{recursive:true,force:true}));
  fs.mkdirSync(root);
  const state={schemaVersion:2,language:'zh',taskContract:{primaryJob:'Choose',data:'plans',requiredFunctions:['compare']},recommendation:{variant:'A',reason:'更合适'},variants:{}};
  for (const id of ['A','B','C']) {
    fs.writeFileSync(path.join(root,id+'.html'),`<h1>${id}</h1>`);
    state.variants[id]={entry:id+'.html',files:[id+'.html'],version:1,comparison:{optimizes:'优化'+id,tradeoff:'代价'+id,bestFor:'适合'+id}};
  }
  const save=()=>fs.writeFileSync(path.join(root,'.variant-context.json'),JSON.stringify(state));
  save();
  assert.equal(await main(['cite',root]),'No direction records a reference.');
  assert.equal(Object.hasOwn(buildPreview(root),'references'),false);
  assert.doesNotMatch(fs.readFileSync(path.join(root,'_compare.html'),'utf8'),/class="reference"/);
  state.variants.A.comparison.reference={...cited,title:'<b>Linear</b>'};save();
  assert.deepEqual(buildPreview(root).references,{A:citation(state.variants.A.comparison.reference,'zh')});
  assert.equal(await main(['cite',root]),'A · '+citation(state.variants.A.comparison.reference,'zh'));
  const html=fs.readFileSync(path.join(root,'_compare.html'),'utf8');
  assert.equal(html.match(/class="reference"/g).length,1);
  assert.match(html,/href="https:\/\/linear\.app\/pricing"[^>]*>&lt;b&gt;Linear/);assert.match(html,/核对于 2026-12-02/);
  assert.deepEqual(checkDelivery(root).errors,[]);
  for (const id of ['B','C']) state.variants[id].comparison.reference=cited;
  save();
  assert.ok(checkDelivery(root).warnings.some(w=>/same reference/.test(w)));
  state.variants.B.comparison.reference={...cited,notBorrowed:''};save();
  assert.deepEqual(checkDelivery(root).errors,['Variant B comparison.reference: notBorrowed is empty']);
  assert.throws(()=>buildPreview(root),/Invalid reference/);
});

test('search results name the source and the day it was checked, and an older or unsafe index adds nothing',()=>{
  const row={...index.items[1],publisher:'Example',url:'https://example.org/',checkedAt:'2026-12-01'};
  const first=patch=>search({...index,items:[{...row,...patch}]},'pricing')[0];
  const {publisher,url,checkedAt}=first({});
  assert.deepEqual({publisher,url,checkedAt},{publisher:'Example',url:'https://example.org/',checkedAt:'2026-12-01'});
  for (const patch of [{url:'javascript:alert(1)'},{url:'https://user:pw@example.org'},{checkedAt:'soon'},{checkedAt:'2026-13-40'},{publisher:undefined}]) assert.ok(!('url' in first(patch)) && !('checkedAt' in first(patch)));
  assert.deepEqual(Object.keys(search(index,'pricing')[0]),['id','name','page','application','summary','matches','concepts']);
  assert.throws(()=>identify('collections'));
});
