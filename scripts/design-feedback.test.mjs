import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { fixture } from '../tests/fixture.mjs';
import { recordFeedback, decisionReport, recordSources, recordChecks, nextReview, renderReport } from './design-feedback.mjs';
import { selectVariant, prepareVariant, applyVariant, undoVariant, readContext, feedbackFile } from './variant-history.mjs';
import { main as check } from './reference-check.mjs';
import { buildPreview } from './build-preview.mjs';
import { prepareIntegration, integrateVariant, rollbackIntegration } from './variant-integrate.mjs';
import { createDeliveryReceipt } from './delivery-receipt.mjs';

const script=fileURLToPath(new URL('design-feedback.mjs',import.meta.url));
const pack={brief:{designReferences:[{id:'library-demo',title:'Demo',url:'https://example.org/design?token=secret#secret',borrow:'Aligned rows',constraints:'Keep brand',directions:['B']}]},notes:[{id:'demo',avoid:'Overflow'}]};
function setup(t){
  const project=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'variant-feedback-'))),root=path.join(project,'variant-output');
  t.after(()=>fs.rmSync(project,{recursive:true,force:true}));
  const state=fixture(root);
  state.selectedVariant=null;
  state.taskContract={primaryJob:'Review limits',data:'two tiers',requiredFunctions:['compare']};
  const write=(file,body)=>{
    const dest=path.join(project,file);
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    fs.writeFileSync(dest,typeof body==='string'?body:JSON.stringify(body));return dest;
  };
  for(const [id,v] of Object.entries(state.variants)){
    v.entry=id+'.html';v.files=[v.entry];write('variant-output/'+v.entry,'<h1>'+id+'</h1>');
  }
  write('variant-output/.variant-context.json',state);
  const note=(kind,overrides={})=>recordFeedback(root,{kind,variant:'B',version:1,note:'Private draft',...overrides});
  const report=()=>decisionReport(root).directions.find(d=>d.id==='B');
  return {root,project,note,report,write};
}

test('explicit selection, switching and reselection retain reasons separately from export and adoption',t=>{
  const {root,note,report}=setup(t);
  assert.throws(()=>note('reason'),/explicit pick/);
  assert.throws(()=>note('adopted',{version:2}),/Stale/);
  note('exported');
  assert.equal(report().selected,false);
  assert.equal(report().adoption,'unreported');
  selectVariant(root,'B');note('reason');
  selectVariant(root,'C');assert.throws(()=>note('reason'),/explicit pick/);
  selectVariant(root,'B');note('reason',{note:'Better at narrow widths'});
  assert.deepEqual(report().picks.map(p=>p.reasons),[['Private draft'],['Better at narrow widths']]);
  assert.equal(report().adoption,'unreported');
  note('adopted');assert.equal(report().adoption,'adopted');
  assert.equal(report().integrated,false);
  note('withdrawn');assert.equal(report().adoption,'withdrawn');
  assert.equal(report().selected,true);
  buildPreview(root);
  for(const file of ['.variant-context.json','_compare.html'])assert.doesNotMatch(fs.readFileSync(path.join(root,file),'utf8'),/Private draft|Better at narrow/);
});

test('bind references, judgments and checks to revision and direction, expire after edit or undo',t=>{
  const {root,project,write,note,report}=setup(t);
  const review={source:'library-demo',verdict:'adapt'};
  assert.throws(()=>note('feedback',review),/Attach/);
  recordSources(root,pack);
  assert.throws(()=>note('feedback',{...review,variant:'C'}),/Attach/);
  note('feedback',review);
  assert.equal(report().entries.at(-1).borrow,'Aligned rows');
  assert.equal(report().entries[0].url,'https://example.org/design');
  const chosen=write('chosen.json',pack);
  const plan=check(['plan',root,chosen]);
  for(const c of plan.checks)c.rule={metric:'overflow',selector:'main',max:0,expect:'No overflow'};
  const file=write('checks.json',plan),scope=check(['scope',root,chosen,file]);
  const obs=write('observed.json',[{scope,target:'B',width:1200,viewport:'desktop',rows:[{key:plan.checks[0].key,value:7}]}]);
  recordChecks(root,chosen,file,obs);
  assert.deepEqual(report().entries.at(-1).checks.map(c=>c.status),['missed','unverified','unverified','unverified']);
  const next=()=>nextReview(decisionReport(root)).directions[1].references[0];
  assert.equal(next().pending,'missed');
  assert.equal(next().issues.length,4);
  assert.equal(next().decision.verdict,'adapt');
  note('feedback',{...review,verdict:'drop'});
  assert.equal(next().decision.verdict,'drop');
  note('adopted');
  const dir=path.join(project,'candidate');
  prepareVariant(root,'B',dir);
  write('candidate/B.html','<h1>Updated</h1>');
  applyVariant(root,'B',dir,{summary:'Changed title'});
  assert.equal(report().adoption,'historical');
  assert.equal(next().pending,'recheck-after-change');
  assert.equal(next().decision.current,false);
  assert.throws(()=>recordChecks(root,chosen,file,obs),/Stale/);
  undoVariant(root,'B');
  assert.deepEqual(report().edits.map(e=>e.action),['apply','undo']);
  assert.ok(report().entries.every(e=>!e.current));
  assert.equal(readContext(root).selectedVariant,null);
});

test('current delivery, drift and rollback never imply a user pick or adoption',t=>{
  const {root,project,write,report}=setup(t);
  const options={plan:'.variant-work/plan.json',staging:'.variant-work/stage'};
  const plan=path.join(project,options.plan);
  write('src/result.html','prior');
  prepareIntegration(root,'B',['src/result.html'],plan,project);
  write(options.staging+'/src/result.html','new');
  const integration=integrateVariant(root,'B',path.join(project,options.staging),project,plan);
  assert.equal(report().receipts[0].phase,'no-receipt');
  assert.equal(report().integrated,false);
  createDeliveryReceipt(root,integration.id,options);
  assert.equal(report().integrated,true);
  assert.equal(report().selected,false);
  assert.equal(report().adoption,'unreported');
  assert.equal(report().receipts[0].verificationStatus,'unverified');
  write('src/result.html','user edit');
  assert.equal(report().integrated,false);
  assert.equal(report().receipts[0].phase,'drifted');
  write('src/result.html','new');
  rollbackIntegration(root,integration.id,project);
  assert.equal(report().integrated,false);
  assert.equal(report().receipts[0].phase,'rolled-back');
});

test('missing notes, tampering and symlinks do not silently produce a positive result',t=>{
  const {root,project,note,report}=setup(t);
  const first=note('adopted'),last=note('withdrawn'),file=feedbackFile(root,last);
  fs.unlinkSync(file);
  assert.equal(report().adoption,'unknown');
  assert.deepEqual(decisionReport(root).gaps,[last]);
  fs.writeFileSync(feedbackFile(root,first),'{}');
  assert.throws(report,/changed/);
  const other=setup(t);
  fs.symlinkSync(project,path.join(other.project,'.variant-work'),'dir');
  assert.throws(()=>other.note('adopted'),/Symlink/);
  assert.equal(readContext(other.root).feedbackIds,undefined);
});

test('CLI reports escaped private text only on request and ignores no unexpected input',t=>{
  const {root}=setup(t);
  const run=(args,input)=>spawnSync(process.execPath,[script,args[0],root,...args.slice(1)],{encoding:'utf8',input:JSON.stringify(input)});
  const event={variant:'B',version:1,kind:'feedback',note:'<script>alert(1)</script>'};
  assert.equal(run(['record'],{...event,selectedVariant:'C'}).status,1);
  const saved=run(['record'],event);
  assert.equal(saved.status,0,saved.stderr);assert.ok(!saved.stdout.includes('alert'));
  const report=decisionReport(root);
  assert.equal(report.selected,null);
  assert.match(renderReport(report),/&lt;script&gt;/);
  assert.doesNotMatch(renderReport(report),/<script>/);
  assert.match(run(['report','--zh']).stdout,/设计决策报告/);
});

test('pick reasons belong to the exact bytes and remain historical on same-version drift',t=>{
  const {root,note,write,report}=setup(t);
  write('variant-output/B.html','<link rel="stylesheet" href="shared.css"><p>B</p>');
  write('variant-output/shared.css','p{color:blue}');
  selectVariant(root,'B');
  note('reason');
  assert.equal(report().picks[0].current,true);
  write('variant-output/shared.css','p{color:red}');
  assert.throws(()=>note('reason'),/Selected artifact changed/);
  assert.equal(report().picks[0].current,false);
  assert.equal(nextReview(decisionReport(root)).directions[1].lastPick.current,false);
  assert.match(renderReport(decisionReport(root)),/Historical pick/);
  selectVariant(root,'B');
  write('variant-output/B.html','<h1>New design</h1>');
  assert.throws(()=>note('reason'),/Selected artifact changed/);
  note('feedback');
  assert.equal(report().entries.at(-1).kind,'feedback');
});

test('untracked source changes invalidate the current decision and do not infer a reason for an old pick',t=>{
  const {root,write,note,report}=setup(t);
  const state=readContext(root);
  state.selectedVariant='B';
  write('variant-output/.variant-context.json',state);
  assert.equal(report().selected,true);
  assert.deepEqual(report().picks,[]);
  assert.throws(()=>note('reason'),/explicit pick/);
  note('adopted');
  recordSources(root,pack);
  write('variant-output/B.html','<h1>User edit</h1>');
  assert.equal(report().adoption,'historical');
  assert.equal(nextReview(decisionReport(root)).directions[1].references[0].pending,'recheck-after-change');
  assert.throws(()=>note('feedback',{source:'library-demo',verdict:'drop'}),/Attach/);
});
