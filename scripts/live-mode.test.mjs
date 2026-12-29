import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createLiveWorkspace, startLiveMode } from './live-mode.mjs';
import { applyVariant, readContext } from './variant-history.mjs';

function setup(t) {
  const project=fs.mkdtempSync(path.join(os.tmpdir(),'variant-live-')),root=path.join(project,'variant-output');
  fs.mkdirSync(root);
  const state={schemaVersion:2,selectedVariant:'A',variants:{}};
  for(const id of ['A','B','C']) {
    const entry=id+'.html';
    fs.writeFileSync(path.join(root,entry),'<!doctype html><html><head><meta charset="utf-8"><title>'+id+'</title></head><body><nav>Shared navigation</nav><!-- zone:hero:start --><section data-zone="hero"><h1>Direction '+id+'</h1><button>Inspect</button></section><!-- zone:hero:end --><footer>Evidence retained</footer></body></html>');
    state.variants[id]={entry,files:[entry],version:1,tokens:{fonts:['Georgia']},history:[],undo:[],comparison:{optimizes:'Clarity '+id,tradeoff:'Density',bestFor:'Review'}};
  }
  fs.writeFileSync(path.join(root,'.variant-context.json'),JSON.stringify(state));
  t.after(()=>fs.rmSync(project,{recursive:true,force:true}));
  return {project,root,live:createLiveWorkspace(root,project)};
}
const bytes=root=>Object.fromEntries(['A.html','B.html','C.html','.variant-context.json'].map(file=>[file,fs.readFileSync(path.join(root,file),'utf8')]));
function queue(live) { return live.request({variant:'B',zone:'hero',action:'vary subtle',instruction:'Make the hierarchy clearer.'}); }
function revise(live,id,transform=(source,choice)=>source.replace('Direction B','Choice '+choice)) {
  const request=live.read(id);
  for(const choice of request.choices) {
    const file=path.join(choice.candidate,'B.html');
    fs.writeFileSync(file,transform(fs.readFileSync(file,'utf8'),choice.id));
  }
  return request;
}
function ready(live) { const request=queue(live);live.claim();revise(live,request.id);live.publish(request.id);return request; }

test('queue and publish prepare three isolated candidates without editing or selecting',t=>{
  const {live,root,project}=setup(t),before=bytes(root),request=queue(live);
  assert.equal(request.status,'queued');
  assert.deepEqual(bytes(root),before);
  const claimed=live.claim();
  assert.equal(claimed.id,request.id);assert.equal(claimed.status,'generating');
  assert.equal(claimed.choices.length,3);
  for(const choice of claimed.choices) {
    assert.ok(choice.candidate.startsWith(path.join(fs.realpathSync(project),'.variant-work')+path.sep));
    assert.equal(fs.readFileSync(path.join(choice.candidate,'B.html'),'utf8'),before['B.html']);
    assert.ok(fs.existsSync(path.join(choice.candidate,'.candidate-baseline.json')));
  }
  assert.equal(live.claim(),null);
  revise(live,request.id);
  const published=live.publish(request.id);
  assert.equal(published.status,'ready');assert.deepEqual(bytes(root),before);
  assert.equal(live.state().agentConnected,true);
  assert.deepEqual(live.state().variants.B.zones,['hero']);
});

test('accept applies only the selected candidate in one undo without choosing a winner',t=>{
  const {live,root}=setup(t),before=bytes(root),request=ready(live);
  assert.equal(live.accept(request.id,2).status,'accepted');
  const state=readContext(root);
  assert.equal(state.selectedVariant,'A');assert.equal(state.activeVariant,'B');
  assert.equal(state.variants.B.version,2);assert.equal(state.variants.B.undo.length,1);
  assert.match(fs.readFileSync(path.join(root,'B.html'),'utf8'),/Choice 2/);
  for(const id of ['A','C']) assert.equal(fs.readFileSync(path.join(root,id+'.html'),'utf8'),before[id+'.html']);
  live.accept(request.id,2);
  assert.equal(readContext(root).variants.B.version,2);
  assert.throws(()=>live.accept(request.id,1),/different choice/);
  assert.throws(()=>live.discard(request.id),/already applied/);
  live.undo('B');
  assert.equal(fs.readFileSync(path.join(root,'B.html'),'utf8'),before['B.html']);
  assert.equal(readContext(root).selectedVariant,'A');
  assert.equal(readContext(root).variants.B.undo.length,0);
});

test('discard at queued, generating and ready phases retains candidates and all source bytes',t=>{
  const {live,root}=setup(t),before=bytes(root);
  for(const phase of ['queued','generating','ready']) {
    const request=queue(live);
    if(phase!=='queued') live.claim();
    if(phase==='ready'){revise(live,request.id);live.publish(request.id);}
    const candidate=live.read(request.id).choices[0].candidate;
    live.discard(request.id);
    assert.equal(live.read(request.id).status,'discarded');
    assert.ok(fs.existsSync(candidate));assert.deepEqual(bytes(root),before);
    assert.throws(()=>live.publish(request.id),/already resolved/);
  }
});

test('unknown zones, actions, invalid ids and overlapping requests are refused',t=>{
  const {live,root}=setup(t),before=bytes(root);
  for(const input of [
    {variant:'Z',zone:'hero',action:'polish'},
    {variant:'B',zone:'missing',action:'polish'},
    {variant:'B',zone:'../../outside',action:'polish'},
    {variant:'B',zone:'hero',action:'execute arbitrary code'},
  ]) assert.throws(()=>live.request(input));
  assert.throws(()=>live.read('../../outside'),/Invalid live request/);
  const request=queue(live);
  assert.throws(()=>queue(live),/Resolve or discard/);
  assert.deepEqual(bytes(root),before);
  live.discard(request.id);
});

test('publication rejects unchanged, duplicate and outside-zone alternatives without any apply',t=>{
  const {live,root}=setup(t),before=bytes(root),request=queue(live);
  assert.throws(()=>live.publish(request.id),/unchanged/);
  revise(live,request.id,source=>source.replace('Direction B','Same choice'));
  assert.throws(()=>live.publish(request.id),/distinct alternatives/);
  revise(live,request.id,(source,id)=>source.replace('Same choice','Choice '+id).replace('Evidence retained','Changed footer'));
  assert.throws(()=>live.publish(request.id),/Outside-zone/);
  assert.deepEqual(bytes(root),before);
});

test('a later source edit blocks publication and acceptance while preserving that edit',t=>{
  for(const phase of ['before-publish','before-accept']) {
    const nested={after:fn=>t.after(fn)}, {live,root}=setup(nested),request=queue(live);
    revise(live,request.id);
    if(phase==='before-accept') live.publish(request.id);
    const file=path.join(root,'B.html');
    fs.appendFileSync(file,'<!-- later user edit -->');
    const latest=fs.readFileSync(file,'utf8');
    assert.throws(()=>phase==='before-publish'?live.publish(request.id):live.accept(request.id,1),/conflict/i);
    assert.equal(fs.readFileSync(file,'utf8'),latest);
    assert.equal(readContext(root).variants.B.version,1);
  }
});

test('candidate bytes are sealed at publication and checked again on accept',t=>{
  const {live,root}=setup(t),before=bytes(root),request=ready(live);
  const candidate=live.read(request.id).choices[1].candidate,file=path.join(candidate,'B.html');
  fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace('Choice 2','Unpublished choice'));
  assert.throws(()=>live.accept(request.id,2),/changed after publication/);
  assert.deepEqual(bytes(root),before);
  live.publish(request.id);
  live.accept(request.id,2);
  assert.match(fs.readFileSync(path.join(root,'B.html'),'utf8'),/Unpublished choice/);
});

test('stored sessions survive workspace recreation and retain error/discard state',t=>{
  const {live,root,project}=setup(t),request=queue(live);
  live.claim();
  const reopened=createLiveWorkspace(root,project);
  assert.equal(reopened.read(request.id).status,'generating');
  reopened.fail(request.id,'Provider unavailable');
  assert.equal(live.state().requests[0].error,'Provider unavailable');
  assert.throws(()=>queue(live),/Resolve or discard/);
  reopened.discard(request.id);
  assert.equal(live.read(request.id).status,'discarded');
  assert.equal(queue(live).status,'queued');
});

test('interrupted accept is reconciled from its history receipt without applying twice',t=>{
  const {live,root}=setup(t),request=ready(live),saved=live.read(request.id);
  saved.acceptingChoice=2;
  const receipt=path.join(live.directory,request.id,'request.json');
  fs.writeFileSync(receipt,JSON.stringify(saved));
  applyVariant(root,'B',saved.choices[1].candidate,{summary:'Live acceptance',zone:'hero',request:request.id});
  assert.equal(live.accept(request.id,2).status,'accepted');
  assert.equal(readContext(root).variants.B.version,2);
  assert.equal(readContext(root).variants.B.undo.length,1);
});

+
test('a separate explicit winner selection survives live acceptance',t=>{
  const {live,root}=setup(t),request=ready(live),context=readContext(root);
  context.selectedVariant='C';
  fs.writeFileSync(path.join(root,'.variant-context.json'),JSON.stringify(context));
  live.accept(request.id,1);
  assert.equal(readContext(root).selectedVariant,'C');
  assert.equal(readContext(root).activeVariant,'B');
});

test('a tracked shared dependency edit invalidates prepared live previews',t=>{
  const {live,root}=setup(t),file=path.join(root,'B.html');
  fs.writeFileSync(path.join(root,'shared.css'),'body { color: #123456; }');
  fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace('</head>','<link rel="stylesheet" href="./shared.css"></head>'));
  const request=ready(live),original=fs.readFileSync(file,'utf8');
  fs.writeFileSync(path.join(root,'shared.css'),'body { color: #654321; }');
  assert.throws(()=>live.accept(request.id,2),/conflict/i);
  assert.equal(fs.readFileSync(file,'utf8'),original);
  assert.equal(readContext(root).variants.B.version,1);
});

test('HTTP adapter authenticates mutations, injects responses only and denies private paths',async t=>{
  const {root,project}=setup(t),before=bytes(root),running=await startLiveMode(root,project,{port:0});
  t.after(()=>running.close());
  const origin=new URL(running.url).origin;
  const response=await fetch(running.url);
  assert.equal(response.status,200);assert.match(await response.text(),/\/__variant_live__\/client.js/);
  const client=await (await fetch(origin+'/__variant_live__/client.js')).text();
  const token=client.match(/"token":"([a-f0-9]+)"/)?.[1];
  assert.ok(token);
  const payload={variant:'B',zone:'hero',action:'polish',instruction:'Make the heading easier to read.'};
  const post=(headers={})=>fetch(origin+'/__variant_live__/request',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(payload)});
  assert.equal((await post()).status,403);
  assert.equal((await post({'X-Variant-Live-Token':token,Origin:'https://other.example'})).status,403);
  const created=await post({'X-Variant-Live-Token':token,Origin:origin});
  assert.equal(created.status,200);
  const request=await created.json();
  assert.equal((await fetch(origin+'/.variant-context.json')).status,403);
  assert.equal((await fetch(origin+'/.history/B/anything.json')).status,403);
  running.live.claim();revise(running.live,request.id);running.live.publish(request.id);
  const preview=await fetch(origin+'/__variant_live__/preview/'+request.id+'/1/');
  assert.equal(preview.status,200);assert.match(await preview.text(),/Choice 1/);
  assert.equal((await fetch(origin+'/__variant_live__/preview/'+request.id+'/1/.variant-context.json')).status,403);
  assert.deepEqual(bytes(root),before);
});
