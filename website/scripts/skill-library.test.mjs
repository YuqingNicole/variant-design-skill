import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { baseReferences } from './reference-records.mjs';
import { loadReferences } from './prerender.mjs';
import { libraryFiles, writeLibrary } from './skill-library.mjs';
import { facetsModule } from './reference-facets.mjs';
import { importTs } from './ts-module.mjs';
import { adapt, search } from '../../scripts/reference-library.mjs';

const all=baseReferences(), published=loadReferences().filter(r=>r.source==='link-only');
for (const locale of ['zh','en']) test('the '+locale+' public feed and installed skill agree on every eligible entry',()=>{
  const files=libraryFiles(all,locale),index=files.get('index');
  const expected=published.filter(r=>locale==='zh'||r.translations?.en?.status!=='draft');
  assert.deepEqual(index.items.map(r=>r.id),expected.map(r=>r.id));
  assert.equal(files.size,expected.length+2);
  for (const r of expected) {
    const data=files.get(r.id),{reference}=adapt(data,r.id);
    assert.equal(reference.url,r.url);
    assert.ok(!('post' in data || 'media' in data || 'image' in data || 'video' in data));
    if (locale==='zh') assert.ok(data.technique,r.id);
    if (r.study?.translations?.[locale]?.status==='draft') {
      assert.ok(!JSON.stringify(data).includes(r.study.takeaway[locale]));
      assert.ok(!index.items.find(i=>i.id===r.id).summary.includes(r.study.takeaway[locale].slice(0,40)));
    }
  }
  const q=locale==='zh'?'定价页 套餐对比':'pricing comparison';
  assert.ok(search(index,q).some(hit=>hit.id==='linear-pricing'));
  if (locale==='zh') assert.equal(search(index,'空白输入')[0].id,'lovable');
});

test('display-only work, draft classifications and unapproved English stay out of both files',()=>{
  const base=all.find(i=>i.id==='lovable'), sample={...base,study:{takeaway:{zh:'中文',en:'unreviewed'},translations:{en:{status:'draft'}}}};
  const files=libraryFiles([sample,{...base,id:'private',source:'permission'},{...base,id:'draft',translations:{en:{status:'draft'}}}],'en',
    {lovable:{status:'draft',industry:'ai'}});
  assert.deepEqual([...files.keys()],['lovable','index','collections']);
  assert.deepEqual(files.get('lovable').tags,[base.tag]);
  assert.equal(files.get('lovable').technique,null);
  assert.ok(!JSON.stringify([...files]).includes('unreviewed'));
  assert.throws(()=>libraryFiles([{...base,id:'../outside'}],'zh'));
});

test('measure stills independently from the editorial description',async ()=>{
  const {describe}=await import('./reference-visuals.mjs');
  const flat=describe(Buffer.alloc(36,255),4,3);
  assert.equal(flat.meanLuma,255);
  assert.deepEqual(flat.palette,[{hex:'#ffffff',percent:100}]);
  assert.equal(flat.edgePercent,0);
  const bands=describe(Buffer.concat([Buffer.alloc(24),Buffer.alloc(12,255)]),4,3);
  assert.deepEqual(bands.edgeSharesTopMiddleBottom,[0,0,100]);
  const visuals=new Map([['linear',{kind:'site-capture',width:360,height:200,...bands}]]);
  const files=libraryFiles(all,'zh',undefined,visuals);
  const {note}=adapt(files.get('linear'),'linear');
  assert.equal(note.visual.strongestEdgeBand,'bottom');
  assert.ok(note.observations.measured.length);
  assert.equal(files.get('index').items.find(i=>i.id==='linear').signals.meanLuma,85);
});

test('intent search over real public text without literal terms',()=>{
  for (const locale of ['zh','en']) {
    const index=libraryFiles(all,locale).get('index');
    for (const [query,id] of [['第一次不知道写什么','lovable'],['哪个方案划算','linear-pricing'],['克制、有艺术感、像一本独立杂志','albumcolors']])
      assert.ok(search(index,query,5,'semantic').some(i=>i.id===id),locale+query);
  }
});

const { isOwnerOnly, sections } = await importTs(new URL('../src/inspiration-sections.ts', import.meta.url).pathname);

test('the written files carry sources, dates, codes and our own covers, and nothing of an owner-only video', async t => {
  const dist=fs.mkdtempSync(path.join(os.tmpdir(),'library-v1-'));
  t.after(()=>fs.rmSync(dist,{recursive:true,force:true}));
  // The whole library, videos included: the filter under test is the writer's own.
  await writeLibrary(dist,all);
  const root=path.join(dist,'library/v1'), files=fs.readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.json'));
  const text=files.map(f=>f+'\n'+fs.readFileSync(path.join(root,f),'utf8')).join('\n'), videos=all.filter(isOwnerOnly);
  assert.ok(videos.length>=46);
  for (const v of videos) for (const secret of [v.id,v.name,v.url]) assert.ok(!text.includes(secret),'owner-only video in the public files: '+secret);
  for (const locale of ['zh','en']) {
    const read=name=>JSON.parse(fs.readFileSync(path.join(root,locale,name+'.json'),'utf8')), index=read('index');
    for (const row of index.items) {
      const item=all.find(r=>r.id===row.id), record=read(row.id);
      assert.deepEqual([row.publisher,row.url,row.checkedAt],[item.publisher,item.url,item.checkedAt]);
      assert.deepEqual(record.codes,row.codes);
      assert.ok(sections.some(s=>s.id===row.codes.section && !s.ownerOnly));
      for (const [key,value] of Object.entries(row.codes)) if (key!=='section')
        for (const code of [value].flat()) assert.ok(Object.hasOwn(facetsModule.facetVocabulary[key],code),row.id+' '+key+' '+code);
      // Every picture address is ours. The source's own image, video and avatar addresses stay out.
      if (record.cover) assert.match(record.cover.url,/^https:\/\/variantdesign\.xyz\/covers\/[\w-]+-1280\.webp$/);
      assert.equal(record.cover?.kind,record.cover && record.visual.kind);
      assert.ok(!('cover' in record.visual) && !('cover' in row));
    }
    const ids=new Set(index.items.map(r=>r.id)), {items}=read('collections');
    assert.ok(items.length>=20);
    for (const c of items) {
      assert.ok(c.count>=6 && c.count===c.items.length && c.items.every(id=>ids.has(id)),c.slug);
      assert.ok([c.name,c.intro,c.criteria].every(Boolean));
      assert.equal(c.page,'https://variantdesign.xyz'+(locale==='zh'?'/zh':'')+'/collections/'+c.slug);
    }
  }
  assert.ok(!/twimg|ytimg|cdn\.dribbble|mir-s3/.test(text));
});

test('a cover link needs our own copy; collections is not a reference id',()=>{
  const base=all.find(i=>i.id==='lovable'), file=cover=>libraryFiles([base],'en',{},new Map([['lovable',{cover,kind:'share-card'}]])).get('lovable');
  assert.deepEqual(file('/covers/lovable-12ab').cover,{url:'https://variantdesign.xyz/covers/lovable-12ab-1280.webp',kind:'share-card'});
  for (const other of ['https://cdn.example/x.png','/covers/../x',undefined]) assert.equal(file(other).cover,undefined);
  assert.throws(()=>libraryFiles([{...base,id:'collections'}],'zh'));
});
