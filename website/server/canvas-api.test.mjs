import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {Readable} from 'node:stream';
import {handleCanvasApi} from './canvas-api.mjs';
import {createLanding} from '../shared/landing-document.mjs';
async function invoke(url,body,method='POST',headers={host:'127.0.0.1:4188',origin:'http://127.0.0.1:4188'}){
 const req=Readable.from([Buffer.from(JSON.stringify(body??{}))]);req.url=url;req.method=method;req.headers=headers;
 let status,payload;const res={writeHead:s=>status=s,end:s=>payload=s===undefined?undefined:JSON.parse(s)};await handleCanvasApi(req,res);return{status,payload};
}
test('model documents validate before saving; proposals remain unapplied, scoped and revision-bound',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'canvas-api-')),oldFetch=global.fetch,oldEnv={...process.env};process.env.CANVAS_DATA_DIR=dir;process.env.ANTHROPIC_API_KEY='test-only';let calls=0,mode='generate';
 global.fetch=async(_url,init)=>{
  calls++;const prompt=JSON.parse(init.body).messages[0].content;const direction=prompt.match(/Direction ([ABC]):/)?.[1];
  const value=mode==='generate'?createLanding(direction):mode==='bad'?{bad:'document'}:mode==='scope'?{summary:'Outside scope',commands:[{type:'text',nodeId:'intro',text:'Should not be changed'}]}:{summary:'Shorten headline',commands:[{type:'text',nodeId:'headline',text:'Proposed title'}]};
  return new Response(JSON.stringify({content:[{type:'text',text:JSON.stringify(value)}]}),{status:200});
 };
 try{
  const created=await invoke('/api/canvas/generate',{brief:'Test a model-created landing'});assert.equal(created.status,201);assert.equal(created.payload.origin,'model');assert.equal(calls,3);const p=created.payload;
  mode='propose';const proposal=await invoke(`/api/canvas/projects/${p.id}/propose`,{expectedRevision:1,direction:'B',nodeId:'headline',instruction:'Shorten it'});assert.equal(proposal.status,200);assert.equal(proposal.payload.expectedRevision,1);
  const unchanged=await invoke(`/api/canvas/projects/${p.id}`,null,'GET');assert.equal(unchanged.payload.revision,1);assert.deepEqual(unchanged.payload.documents,p.documents);
  mode='scope';assert.equal((await invoke(`/api/canvas/projects/${p.id}/propose`,{expectedRevision:1,direction:'B',nodeId:'headline',instruction:'Shorten it'})).status,400);
  await invoke(`/api/canvas/projects/${p.id}/edit`,{expectedRevision:1,direction:'B',commands:[{type:'text',nodeId:'headline',text:'Human edit'}]});
  const stale=await invoke(`/api/canvas/projects/${p.id}/edit`,{expectedRevision:proposal.payload.expectedRevision,direction:'B',commands:proposal.payload.commands});assert.equal(stale.status,409);
  mode='bad';const before=fs.readdirSync(dir).length;const bad=await invoke('/api/canvas/generate',{brief:'Invalid model response'});assert.equal(bad.status,400);assert.equal(fs.readdirSync(dir).length,before);
 }finally{global.fetch=oldFetch;for(const key of ['CANVAS_DATA_DIR','ANTHROPIC_API_KEY']){if(oldEnv[key]===undefined)delete process.env[key];else process.env[key]=oldEnv[key];}fs.rmSync(dir,{recursive:true,force:true});}
});
test('polling with the current stamp returns 204 without the project body',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'canvas-stamp-')),old=process.env.CANVAS_DATA_DIR;process.env.CANVAS_DATA_DIR=dir;
 try{const created=(await invoke('/api/canvas/projects',{brief:'Polling'})).payload,base='/api/canvas/projects/'+created.id;
  const stamp=`${created.revision}:${created.active}:::`;
  const same=await invoke(base+'?stamp='+encodeURIComponent(stamp),undefined,'GET');assert.equal(same.status,204);assert.equal(same.payload,undefined);
  await invoke(base+'/selection',{expectedRevision:1,direction:'B',nodeId:'headline'});
  const changed=await invoke(base+'?stamp='+encodeURIComponent(stamp),undefined,'GET');assert.equal(changed.status,200);assert.equal(changed.payload.selection,'headline');
 }finally{if(old===undefined)delete process.env.CANVAS_DATA_DIR;else process.env.CANVAS_DATA_DIR=old;fs.rmSync(dir,{recursive:true,force:true});}
});
test('a project backup imports as a new project with its documents and chosen direction, without history',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'canvas-import-')),old=process.env.CANVAS_DATA_DIR;process.env.CANVAS_DATA_DIR=dir;
 try{const {projectBackup}=await import('../shared/canvas-state.mjs');
  const source=(await invoke('/api/canvas/projects',{brief:'Backup source'})).payload,base='/api/canvas/projects/'+source.id;
  await invoke(base+'/edit',{expectedRevision:1,direction:'C',commands:[{type:'text',nodeId:'headline',text:'Edited before backup'}]});
  const edited=(await invoke(base+'/select',{expectedRevision:2,direction:'C'})).payload;
  const imported=await invoke('/api/canvas/import',JSON.parse(JSON.stringify(projectBackup(edited))));
  assert.equal(imported.status,201);assert.notEqual(imported.payload.id,source.id);assert.equal(imported.payload.origin,'import');assert.equal(imported.payload.selected,'C');assert.equal(imported.payload.revision,1);assert.equal(imported.payload.undoDepth,0);
  assert.deepEqual(imported.payload.documents,edited.documents);
  assert.equal((await invoke('/api/canvas/import',{documents:edited.documents})).status,400);
  const broken=projectBackup(edited);broken.documents.B.root.children[0].styles={position:'fixed'};assert.equal((await invoke('/api/canvas/import',broken)).status,400);
 }finally{if(old===undefined)delete process.env.CANVAS_DATA_DIR;else process.env.CANVAS_DATA_DIR=old;fs.rmSync(dir,{recursive:true,force:true});}
});
test('the published site gets stateless model routes but never the project store',async()=>{
 const oldFetch=global.fetch,oldKey=process.env.ANTHROPIC_API_KEY,prompts=[];const site={host:'variant.example',origin:'https://variant.example'};
 global.fetch=async(_url,init)=>{const prompt=JSON.parse(init.body).messages[0].content;prompts.push(prompt);const direction=prompt.match(/Direction ([ABC]):/)?.[1];
  const value=direction?createLanding(direction):prompt.includes('Scope test')?{summary:'Outside',commands:[{type:'text',nodeId:'footer',text:'No'}]}:{summary:'Shorter',commands:[{type:'text',nodeId:'headline',text:'Short'}]};
  return new Response(JSON.stringify({content:[{type:'text',text:JSON.stringify(value)}]}),{status:200});};
 try{
  delete process.env.ANTHROPIC_API_KEY;assert.equal((await invoke('/api/canvas/documents',{brief:'Web'},'POST',site)).status,503);
  process.env.ANTHROPIC_API_KEY='test-only';
  const generated=await invoke('/api/canvas/documents',{brief:'Web generation'},'POST',site);assert.equal(generated.status,200);assert.deepEqual(Object.keys(generated.payload.documents),['A','B','C']);
  const hero=createLanding('B').root.children.find(n=>n.id==='hero');hero.children.push({id:'shot',type:'img',name:'Shot',text:'',children:[],styles:{},props:{src:'data:image/png;base64,'+'A'.repeat(50_000),alt:'x'}});
  const suggestion=await invoke('/api/canvas/suggest',{node:hero,instruction:'Shorter'},'POST',site);assert.equal(suggestion.status,200);assert.deepEqual(suggestion.payload.commands,[{type:'text',nodeId:'headline',text:'Short'}]);
  assert.ok(prompts.at(-1).includes('(embedded image)'));assert.ok(!prompts.at(-1).includes('AAAAAAAAAA'));
  assert.equal((await invoke('/api/canvas/suggest',{node:hero,instruction:'Scope test'},'POST',site)).status,400);
  assert.equal((await invoke('/api/canvas/documents',{brief:'Other site'},'POST',{host:'variant.example',origin:'https://elsewhere.example'})).status,403);
  assert.equal((await invoke('/api/canvas/projects',{brief:'Store'},'POST',site)).status,403);
 }finally{global.fetch=oldFetch;if(oldKey===undefined)delete process.env.ANTHROPIC_API_KEY;else process.env.ANTHROPIC_API_KEY=oldKey;}
});

test('three variations save as a draft, survive reload and accept as one undoable edit',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'canvas-variants-')),oldFetch=global.fetch,oldDir=process.env.CANVAS_DATA_DIR,oldKey=process.env.ANTHROPIC_API_KEY;
 process.env.CANVAS_DATA_DIR=dir;process.env.ANTHROPIC_API_KEY='test-only';let calls=0;
 global.fetch=async(_url,init)=>{calls++;const prompt=JSON.parse(init.body).messages[0].content;const text=prompt.includes('Explore typography')?'Type':prompt.includes('Explore composition')?'Layout':'Emphasis';return new Response(JSON.stringify({content:[{type:'text',text:JSON.stringify({summary:text,commands:[{type:'text',nodeId:'headline',text}]})}]}));};
 try{
  const p=(await invoke('/api/canvas/projects',{brief:'Online variations'})).payload,base='/api/canvas/projects/'+p.id;
  const chosen=(await invoke(base+'/select',{expectedRevision:1,direction:'C'})).payload;
  const generated=await invoke(base+'/variations',{expectedRevision:chosen.revision,direction:'B',nodeId:'headline',instruction:'Make it clearer'});
  assert.equal(generated.status,200);assert.equal(calls,3);assert.equal(generated.payload.revision,2);assert.equal(generated.payload.undoDepth,0);assert.deepEqual(generated.payload.documents,p.documents);
  const draft=(await invoke(base,null,'GET')).payload,batch=draft.variations;assert.equal(batch.alternatives.length,3);assert.equal(draft.selected,'C');
  const {projectBackup}=await import('../shared/canvas-state.mjs');const imported=(await invoke('/api/canvas/import',projectBackup(draft))).payload;assert.equal(imported.variations.expectedRevision,1);
  const applied=(await invoke(base+'/accept',{expectedRevision:2,batchId:batch.id,index:1})).payload;assert.equal(applied.revision,3);assert.equal(applied.undoDepth,1);assert.equal(applied.selected,'C');assert.equal(applied.variations,undefined);
  assert.equal(applied.documents.B.root.children.find(n=>n.id==='hero').children.find(n=>n.id==='headline').text,'Layout');
  const undone=(await invoke(base+'/undo',{expectedRevision:3})).payload;assert.deepEqual(undone.documents,p.documents);assert.equal(undone.selected,'C');
  const again=(await invoke(base+'/variations',{expectedRevision:4,direction:'B',nodeId:'headline',instruction:'Fresh draft'})).payload;
  assert.equal((await invoke(base+'/accept',{expectedRevision:4,batchId:'other-batch',index:0})).status,409);
  await invoke(base+'/edit',{expectedRevision:4,direction:'B',commands:[{type:'text',nodeId:'headline',text:'Human edit'}]});
  assert.equal((await invoke(base+'/accept',{expectedRevision:5,batchId:again.variations.id,index:0})).status,409);
  const discarded=(await invoke(base+'/discard',{expectedRevision:5,batchId:again.variations.id})).payload;assert.equal(discarded.variations,undefined);assert.equal(discarded.revision,5);
  assert.equal((await invoke('/api/canvas/projects',null,'GET')).payload.length,2);
 }finally{global.fetch=oldFetch;for(const [name,value] of [['CANVAS_DATA_DIR',oldDir],['ANTHROPIC_API_KEY',oldKey]]){if(value===undefined)delete process.env[name];else process.env[name]=value;}fs.rmSync(dir,{recursive:true,force:true});}
});

test('invalid generated CSS gets one repair and every direction still validates before save',async()=>{
 const oldFetch=global.fetch,oldKey=process.env.ANTHROPIC_API_KEY,calls=[];process.env.ANTHROPIC_API_KEY='test-only';
 global.fetch=async(_url,init)=>{const input=JSON.parse(init.body),prompt=input.messages[0].content,direction=prompt.match(/Direction ([ABC]):/)?.[1],repair=prompt.includes('REPAIR VALIDATION FAILURE');calls.push({direction,repair});const doc=createLanding(direction);if(direction==='A'&&!repair)doc.root.styles.padding='20px 20px 20px 20px';if(repair){assert(prompt.includes('Unsupported style: padding'));assert(prompt.includes('20px 20px 20px 20px'));}return new Response(JSON.stringify({content:[{type:'text',text:JSON.stringify(doc)}]}));};
 try{const result=await invoke('/api/canvas/documents',{brief:'Repair CSS'},'POST',{host:'variant.example',origin:'https://variant.example'});assert.equal(result.status,200);assert.equal(calls.length,4);assert.deepEqual(calls.filter(c=>c.repair),[{direction:'A',repair:true}]);assert.equal(result.payload.documents.A.root.styles.padding,createLanding('A').root.styles.padding);}finally{global.fetch=oldFetch;if(oldKey===undefined)delete process.env.ANTHROPIC_API_KEY;else process.env.ANTHROPIC_API_KEY=oldKey;}
});

test('live generation repairs one invalid set, supports structural replacements and leaves embedded image bytes with the browser',async()=>{
 const oldFetch=global.fetch,oldKey=process.env.ANTHROPIC_API_KEY;process.env.ANTHROPIC_API_KEY='test-only';const prompts=[];
 const hero=createLanding('B').root.children.find(n=>n.id==='hero');hero.children.push({id:'uploaded',type:'img',name:'Shot',text:'',children:[],styles:{},props:{src:'(embedded image)',alt:'Existing shot'}});
 const candidate=(axis,i,valid=true)=>{const node=structuredClone(hero);node.styles.padding=valid?`${40+i*10}px`:'10px 20px 30px 40px';node.children=[{id:'new-group-'+i,type:'div',name:'Content group',text:'',styles:{display:'grid',gap:'24px'},props:{},children:node.children}];return {axis,summary:'Reorganized '+axis,commands:[{type:'replace-node',nodeId:'hero',node}]};};
 global.fetch=async(_url,init)=>{const prompt=JSON.parse(init.body).messages[0].content;prompts.push(prompt);const repair=prompt.includes('first set failed validation'),i=prompt.includes('Explore typography')?0:prompt.includes('Explore composition')?1:2;
  const value=repair?{alternatives:['typography','layout','emphasis'].map((axis,i)=>candidate(axis,i))}:candidate(['typography','layout','emphasis'][i],i,i!==0);
  return new Response(JSON.stringify({content:[{type:'text',text:JSON.stringify(value)}]}));};
 try{const result=await invoke('/api/canvas/variations',{node:hero,instruction:'Rearrange the information',action:'layout',context:{tokens:{accent:'#185c45'}}},'POST',{host:'variant.example',origin:'https://variant.example'});
  assert.equal(result.status,200);assert.equal(prompts.length,4);assert.ok(prompts[0].includes('distinct layout topology'));assert.ok(prompts[0].includes('#185c45'));assert.ok(prompts.at(-1).includes('Unsupported style: padding'));
  assert.equal(result.payload.alternatives.length,3);assert.equal(result.payload.alternatives[0].commands[0].node.children[0].children.at(-1).props.src,undefined);
 }finally{global.fetch=oldFetch;if(oldKey===undefined)delete process.env.ANTHROPIC_API_KEY;else process.env.ANTHROPIC_API_KEY=oldKey;}
});
