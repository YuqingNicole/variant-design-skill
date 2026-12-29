import assert from 'node:assert/strict';
import test from 'node:test';
import { baseReferences } from './reference-records.mjs';
import { loadReferences } from './prerender.mjs';
import { libraryFiles } from './skill-library.mjs';
import { adapt, search } from '../../scripts/reference-library.mjs';

const all=baseReferences(), published=loadReferences().filter(r=>r.source==='link-only');
for (const locale of ['zh','en']) test('the '+locale+' public feed and installed skill agree on every eligible entry',()=>{
  const files=libraryFiles(all,locale),index=files.get('index');
  const expected=published.filter(r=>locale==='zh'||r.translations?.en?.status!=='draft');
  assert.deepEqual(index.items.map(r=>r.id),expected.map(r=>r.id));
  assert.equal(files.size,expected.length+1);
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
  assert.deepEqual([...files.keys()],['lovable','index']);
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
