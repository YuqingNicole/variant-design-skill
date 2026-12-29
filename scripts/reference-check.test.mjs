import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fixture } from '../tests/fixture.mjs';
import { main,verify } from './reference-check.mjs';

function setup(t) {
  const project=fs.mkdtempSync(path.join(os.tmpdir(),'variant-reference-'));
  t.after(()=>fs.rmSync(project,{recursive:true,force:true}));
  const root=path.join(project,'output'), pack=path.join(project,'pack.json'), file=path.join(project,'plan.json');
  fixture(root);
  fs.mkdirSync(path.join(project,'node_modules'));
  const compiler=path.dirname(createRequire(new URL('../tests/package.json',import.meta.url)).resolve('typescript/package.json'));
  fs.symlinkSync(compiler,path.join(project,'node_modules/typescript'),'dir');
  fs.writeFileSync(pack,JSON.stringify({brief:{designReferences:[{id:'library-demo',borrow:'Align limits',constraints:'Our type',directions:['B']}]},
    notes:[{id:'demo',avoid:'Dark background'}]}));
  const plan=main(['plan',root,pack]);
  assert.equal(plan.checks.length,4);
  const run=(op,...args)=>main([op,root,pack,file,...args]);
  const save=()=>fs.writeFileSync(file,JSON.stringify(plan));
  save();
  assert.throws(()=>run('scope'),/expected outcome/);
  for (const c of plan.checks) c.rule=c.purpose==='use' ? {metric:'topSpread',selector:'.limit',max:3,expect:'Same baseline within 3px'} :
    {metric:'review',expect:'Keep the existing paper theme'};
  save();
  return {root,plan,run,save,scope:run('scope')};
}

test('evidence covers each intention in the correct direction and viewport',t=>{
  const {plan,scope,run}=setup(t);
  const batches=['desktop','mobile'].map((viewport,i)=>({target:'B',scope,viewport,width:i?390:1280,
    rows:plan.checks.filter(c=>c.viewport===viewport).map(c=>({key:c.key,value:2,outcome:'met',observed:'Existing off-white panel',evidence:'Screenshot of B'}))}));
  assert.match(run('probe','B','mobile'),/topSpread/);
  assert.equal(verify(plan,batches).status,'met');
  assert.equal(verify(plan,batches.slice(0,1)).status,'unverified');
  assert.throws(()=>verify(plan,[...batches,batches[1]]),/Duplicate/);
  const [desktop,mobile]=batches;
  assert.throws(()=>verify(plan,[{...mobile,target:'C'}]),/scope/);
  assert.throws(()=>verify(plan,[{...mobile,width:1024}]),/viewport/);
  assert.throws(()=>verify(plan,[{...mobile,scope:'old'}]),/Stale/);
  mobile.rows[1].outcome='missed';
  assert.equal(verify(plan,batches).status,'missed');
  delete mobile.rows[1].evidence;
  assert.equal(verify(plan,batches).status,'unverified');
  desktop.rows[0].value=19;
  assert.equal(verify(plan,batches).status,'missed');
  desktop.rows[0].value=null;
  assert.equal(verify(plan,batches).status,'unverified');
});

test('reject missing coverage, a changed rule or an edited direction',t=>{
  const {root,plan,scope,run,save}=setup(t);
  const last=plan.checks.pop();
  save();
  assert.throws(()=>run('scope'),/coverage/);
  plan.checks.push(last);
  plan.checks[0].rule.max=5;
  save();
  assert.notEqual(run('scope'),scope);
  fs.appendFileSync(path.join(root,'VariantB.tsx'),'\n// changed');
  assert.throws(()=>run('scope'),/Stale/);
});
