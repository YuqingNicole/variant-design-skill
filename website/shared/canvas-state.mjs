import { applyCommands, createLanding, findNode, validateDocument, walk, inspectLanding } from './landing-document.mjs';
// Project state transitions shared by the local file store and the browser (IndexedDB) store.
const fail = (message, statusCode = 400) => Object.assign(new Error(message), { statusCode });
export const stateStamp = state => `${state.revision}:${state.active}:${state.selection ?? ''}:${state.selected ?? ''}:${state.variations?.id ?? ''}${state.variations?.version?':'+state.variations.version:''}`;
export const projectSummary = state => ({id:state.id,brief:state.brief,revision:state.revision,active:state.active,selected:state.selected,updatedAt:state.updatedAt||state.createdAt});
// Validate all candidates before saving any of them. Each remains confined to the selected subtree.
export function validateVariations(state,batch){
  const doc=state.documents[batch?.direction],node=doc&&findNode(doc,batch.nodeId);
  if(!node||typeof batch.id!=='string'||batch.id.length>80||typeof batch.instruction!=='string'||batch.instruction.length>1200||!Array.isArray(batch.alternatives)||batch.alternatives.length!==3)throw fail('Invalid variation batch.');
  const allowed=new Set();const visit=n=>{allowed.add(n.id);n.children.forEach(visit);};visit(node);
  const seen=new Set([JSON.stringify(doc)]);
  const alternatives=batch.alternatives.map((item,index)=>{
    if(item?.axis!==['typography','layout','emphasis'][index]||typeof item.summary!=='string'||!item.summary.trim()||item.summary.length>600||!Array.isArray(item.commands)||item.commands.some(c=>!c||!allowed.has(c.nodeId)||!['text','style','props','replace-node'].includes(c.type)||(c.type==='replace-node'&&c.nodeId!==node.id)))throw fail('模型修改超出选区或格式无效。');
    const commands=structuredClone(item.commands);
    // Replacements may reorganize a selection, but keep its content identities and uploaded images.
    for(const command of commands)if(command.type==='replace-node'){
      const replacement=command.node,ids=new Set();if(!replacement)throw fail('Invalid replacement.');
      walk(replacement,n=>{ids.add(n.id);const original=findNode({root:node},n.id);if(original?.type==='img'){n.props={...n.props};if(original.props.src)n.props.src=original.props.src;else delete n.props.src;}});
      if([...allowed].some(id=>!ids.has(id)))throw fail('变体必须保留选区原有内容，请重新生成。');
    }
    const next=applyCommands(doc,commands),stamp=JSON.stringify(next);
    const originalIssues=new Set(inspectLanding(doc).issues.map(i=>JSON.stringify(i)));
    if(inspectLanding(next).issues.some(i=>!originalIssues.has(JSON.stringify(i))))throw fail('变体引入了页面结构或链接问题，请重试。');
    if(node.id===doc.root.id){for(const edge of [0,-1]){const prior=doc.root.children.at(edge);if(['nav','footer'].includes(prior?.type)&&next.root.children.at(edge)?.id!==prior.id)throw fail('导航需保持在最前，页脚需保持在最后。');}}
    if(seen.has(stamp))throw fail('备选没有产生三个不同的修改，请重试。');seen.add(stamp);
    return {axis:item.axis,summary:item.summary,commands};
  });
  return {id:batch.id,direction:batch.direction,nodeId:batch.nodeId,instruction:batch.instruction,expectedRevision:state.revision,alternatives,version:Number.isSafeInteger(batch.version)&&batch.version>=0?batch.version:0};
}
export function publicState(state){const {undo,redo,...rest}=state;return {...rest,undoDepth:undo.length,redoDepth:redo.length};}
export function newProject(id, brief, documents, {origin = documents ? 'model' : 'template', selected = null, now = new Date().toISOString()} = {}) {
  if(typeof brief!=='string'||!brief.trim()||brief.length>600)throw fail('请输入 1–600 字的设计命题。');
  if(documents)for(const d of ['A','B','C']){validateDocument(documents[d]);if(documents[d].direction!==d)throw new Error('Direction mismatch.');}
  if(selected!==null&&!['A','B','C'].includes(selected))throw new Error('Invalid direction.');
  return {id,revision:1,brief,origin,active:selected??'B',selected,selection:null,documents:documents||Object.fromEntries(['A','B','C'].map(d=>[d,createLanding(d,brief)])),undo:[],redo:[],log:[],createdAt:now,updatedAt:now};
}
// A portable copy of a project: documents and the chosen direction, without undo history.
export const backupFormat = 'variant-canvas-project';
export const projectBackup = state => ({format:backupFormat,version:1,brief:state.brief,selected:state.selected,...(state.active?{active:state.active}:{}),documents:state.documents,...(state.variations?.expectedRevision===state.revision?{variations:state.variations}:{}),exportedAt:new Date().toISOString()});
export function projectFromBackup(id, backup) {
  if(!backup||backup.format!==backupFormat||backup.version!==1||!backup.documents)throw Object.assign(new Error('这不是 Variant 画布的项目备份文件。'),{statusCode:400});
  const state=newProject(id,backup.brief,backup.documents,{origin:'import',selected:backup.selected??null});
  if(backup.active!==undefined){if(!['A','B','C'].includes(backup.active))throw fail('Invalid active direction.');state.active=backup.active;}
  if(backup.variations)state.variations=validateVariations(state,backup.variations);
  return state;
}
// Mutates and returns `state`; callers persist it. Throws 409 when the revision is stale.
export function transition(state, expectedRevision, action, now = new Date().toISOString()) {
  if(!Number.isInteger(expectedRevision)||state.revision!==expectedRevision)throw fail('页面已有新修改。已保留当前版本，请刷新后重试。',409);
  if(action.type==='stage'){state.variations=validateVariations(state,action.batch);state.updatedAt=now;return state;}
  if(action.type==='discard'||action.type==='accept'||action.type==='tune'){
    const batch=state.variations;
    if(!batch||batch.id!==action.batchId)throw fail('备选已更新，请重新打开。',409);
    if(action.expectedBatchVersion!==undefined&&action.expectedBatchVersion!==(batch.version||0))throw fail('变体已在其他标签页更新，请重新打开。',409);
    if(action.type==='discard'){delete state.variations;state.updatedAt=now;return state;}
    if(batch.expectedRevision!==state.revision)throw fail('页面已更新，请重新生成备选。',409);
    if(!Number.isInteger(action.index)||!batch.alternatives[action.index])throw fail('Invalid candidate.');
    if(action.type==='tune'){
      const commands=action.commands;
      if(!Array.isArray(commands)||commands.length!==1||commands.some(c=>c.type!=='style'||!['fontSize','padding','gap','textAlign'].every(k=>!c.styles||!Object.hasOwn(c.styles,k)||typeof c.styles[k]==='string')||Object.keys(c.styles||{}).some(k=>!['fontSize','padding','gap','textAlign'].includes(k))))throw fail('Invalid tuning.');
      const draft=structuredClone(batch),candidate=draft.alternatives[action.index],command=commands[0];
      // Coalesce repeated slider changes; tuning never consumes the edit-command budget or undo.
      let tuned=candidate.commands.find(c=>c.type==='style'&&c.nodeId===command.nodeId);
      if(tuned)tuned.styles={...tuned.styles,...command.styles};else candidate.commands.push(command);
      draft.version=(batch.version||0)+1;state.variations=validateVariations(state,draft);state.updatedAt=now;return state;
    }
    const candidate=batch.alternatives[action.index];
    transition(state,expectedRevision,{type:'edit',direction:batch.direction,commands:candidate.commands,summary:candidate.summary},now);
    delete state.variations;return state;
  }
  const snapshot=()=>({documents:structuredClone(state.documents),selected:state.selected,active:state.active});
  if(action.type==='selection') {
    if(!['A','B','C'].includes(action.direction))throw new Error('Invalid direction.');
    if(action.nodeId!==null&&!findNode(state.documents[action.direction],action.nodeId))throw new Error('Node not found.');
    state.active=action.direction; state.selection=action.nodeId;
  }else if(action.type==='undo'||action.type==='redo'){
    const from=action.type==='undo'?state.undo:state.redo,to=action.type==='undo'?state.redo:state.undo;
    if(!from.length)throw new Error('没有可恢复的版本。');
    to.push(snapshot()); const previous=from.pop(),selected=state.selected;Object.assign(state,previous,{selected});state.selection=null;
  }else{
    const before=snapshot();
    if(!state.documents[action.direction])throw new Error('Invalid direction.');
    if(action.type==='edit'){state.documents[action.direction]=applyCommands(state.documents[action.direction],action.commands);state.active=action.direction;}
    else if(action.type==='select'){state.selected=action.direction;state.active=action.direction;}
    else if(action.type==='replace'){const doc=validateDocument(action.document);if(doc.direction!==action.direction)throw new Error('Direction mismatch.');state.documents[action.direction]=doc;}
    else throw new Error('Unknown action.');
    if(action.type!=='select'){state.undo.push(before);state.undo=state.undo.slice(-30);state.redo=[];}
  }
  if(state.selection&&!findNode(state.documents[state.active],state.selection))state.selection=null;
  if(action.type!=='selection'){state.revision++;state.updatedAt=now;state.log.push({revision:state.revision,action:action.type,summary:typeof action.summary==='string'?action.summary.slice(0,200):action.type,at:now});state.log=state.log.slice(-100);}
  return state;
}
// Undo snapshots copy whole documents. Store each embedded image once so 30 snapshots of a
// page with a 2 MB photo stay one photo in storage, not 60 MB rewritten on every edit.
export function packAssets(state, key){
  const assets={},seen=new Map();
  const packed=JSON.parse(JSON.stringify(state,(name,value)=>{
    if(name!=='src'||typeof value!=='string'||!value.startsWith('data:'))return value;
    let id=seen.get(value);if(!id){id=key(value,seen.size);seen.set(value,id);assets[id]=value;}
    return 'asset:'+id;
  }));
  return Object.keys(assets).length?{...packed,assets}:packed;
}
export function unpackAssets(state){
  const {assets,...rest}=state;if(!assets)return state;
  const visit=value=>{if(Array.isArray(value))value.forEach(visit);else if(value&&typeof value==='object')for(const [name,item] of Object.entries(value)){if(name==='src'&&typeof item==='string'&&item.startsWith('asset:')){if(!assets[item.slice(6)])throw new Error('Missing image asset.');value[name]=assets[item.slice(6)];}else visit(item);}};
  visit(rest);return rest;
}
