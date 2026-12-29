#!/usr/bin/env node
// Local decision records. No telemetry, browser storage, or writes to the project UI.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { appendFeedback, feedbackFile, pickIdentity, localFile, readContext, withHistoryLock } from './variant-history.mjs';
import { fingerprintArtifact } from './artifact-verification.mjs';
import { inspectDeliveryReceipt } from './delivery-receipt.mjs';
import { main as referenceCheck } from './reference-check.mjs';

const need=(ok,message)=>{if(!ok) throw new Error(message);};
const hash=data=>createHash('sha256').update(data).digest('hex');
const text=(s,max=2000)=>typeof s==='string' && s.trim() && s.length<=max;
const identity=(root,id)=>hash(JSON.stringify(fingerprintArtifact(root,id)));
const ids=['A','B','C'];
function variant(state,id) {
  const v=state.variants?.[id];
  need(ids.includes(id) && Number.isSafeInteger(v?.version) && v.version>0,'Expected a registered direction');
  return v;
}

function readEntries(root,state) {
  const events=[], gaps=[];
  for (const key of state.feedbackIds ?? []) {
    const file=feedbackFile(root,key);
    if (!fs.existsSync(file)) { gaps.push(key); continue; }
    const stat=fs.lstatSync(file);
    need(stat.isFile() && stat.nlink===1 && stat.size<=512*1024,'Invalid feedback file');
    const body=fs.readFileSync(file);
    need(hash(body)===key,'Feedback file changed. Preserve it and restore the original before reporting.');
    const {nonce,...event}=JSON.parse(body);
    events.push({...event,key});
  }
  return {events,gaps};
}

function sources(root,state,pack,result) {
  const refs=pack?.brief?.designReferences;
  need(Array.isArray(refs) && refs.length && refs.length<=20,'Pass a resolved pack or a task with designReferences');
  const seen=new Set(), rows=[], artifacts={};
  for (const ref of refs) {
    need(text(ref?.id,180) && !seen.has(ref.id) && text(ref.title,300) && text(ref.borrow,4000)
      && Array.isArray(ref.directions) && ref.directions.length && new Set(ref.directions).size===ref.directions.length,'Invalid or duplicate design reference');
    seen.add(ref.id);
    const link=new URL(ref.url);
    need(['http:','https:'].includes(link.protocol) && !link.username && !link.password,'Invalid source URL');
    const note=pack.notes?.find(n=>'library-'+n.id===ref.id);
    for (const id of ref.directions) {
      const {version}=variant(state,id);
      const checks=result?.checks.filter(c=>c.key=== [ref.id,id,c.viewport,c.purpose].join('/'))
        .map(({viewport,purpose,status,rule,evidence})=>({viewport,purpose,status,expect:rule.expect,width:evidence?.width,value:evidence?.value}));
      artifacts[id] ??= identity(root,id);
      rows.push({variant:id,version,artifact:artifacts[id],source:ref.id,title:ref.title,url:link.origin+link.pathname,
        borrow:ref.borrow,rationale:typeof ref.rationale==='string'?ref.rationale:undefined,avoid:typeof note?.avoid==='string'?note.avoid:'',checks});
    }
  }
  return {kind:result?'checks':'sources',scope:result?.scope,rows};
}

export function recordSources(root,pack) {
  return appendFeedback(root,state=>sources(root,state,pack));
}
export function recordChecks(root,chosen,plan,observed) {
  return appendFeedback(root,state=>{
    const raw=fs.readFileSync(chosen,'utf8');
    const result=referenceCheck(['verify',root,chosen,plan,observed]);
    need(raw===fs.readFileSync(chosen,'utf8'),'Pack changed during verification');
    const event=sources(root,state,JSON.parse(raw),result);
    const saved=JSON.parse(fs.readFileSync(plan,'utf8'));
    need(event.rows.every(r=>saved.artifacts[r.variant]===r.artifact) && hash(JSON.stringify(saved))===result.scope,'Stale check input');
    return event;
  });
}

export function recordFeedback(root,input) {
  return appendFeedback(root,state=>{
    const {variant:id,version,kind,note,source,verdict}=input;
    need(Object.keys(input).every(k=>['variant','version','kind','note','source','verdict'].includes(k)),'Unexpected feedback fields');
    need(variant(state,id).version===version,'Stale revision. Inspect the current direction first.');
    need(['reason','feedback','exported','adopted','withdrawn'].includes(kind) && text(note),'Choose a feedback kind and supply a short note');
    const event={variant:id,version,artifact:identity(root,id),kind,note:note.trim()};
    if (kind==='reason') {
      const selection=state.selectionHistory?.at(-1);
      need(state.selectedVariant===id && selection?.variant===id && selection.version===version,'Explain only an explicit pick of this revision');
      need(selection.artifact && selection.artifact===pickIdentity(root,state,id),
        'Selected artifact changed or lacks evidence. Save a dated feedback note instead.');
      event.selection=selection.id;
    }
    if (source!==undefined || verdict!==undefined) {
      need(kind==='feedback' && text(source,180) && ['keep','adapt','drop'].includes(verdict),'Source feedback needs keep, adapt or drop');
      const entries=readEntries(root,state).events;
      const row=entries.flatMap(e=>e.rows??[]).findLast(r=>r.variant===id && r.source===source);
      need(row && row.version===version && row.artifact===event.artifact,'Attach this source to the current revision first');
      Object.assign(event,{source,verdict,borrow:row.borrow});
    }
    return event;
  });
}

// Receipts are rechecked on every read. An integration log alone proves no current target.
function delivery(root) {
  const items=[], gaps=[];
  const files=dir=>{
    const full=localFile(root,dir);
    return fs.existsSync(full)?fs.readdirSync(full).filter(n=>n.endsWith('.json')).sort().map(n=>dir+'/'+n):[];
  };
  for (const file of files('.deliveries')) {
    try {
      const full=localFile(root,file);
      const stat=fs.lstatSync(full);
      need(stat.isFile() && stat.nlink===1 && stat.size<=16*1024*1024,'Invalid receipt');
      const meta=JSON.parse(fs.readFileSync(full,'utf8'));
      need(meta.project===path.dirname(fs.realpathSync(root)) && meta.output===fs.realpathSync(root),'Different project');
      const {record,phase,inventoryStatus,verificationStatus}=inspectDeliveryReceipt(root,file);
      items.push({variant:record.variant,version:record.version,at:record.at,id:record.integrationId,phase,inventoryStatus,verificationStatus});
    } catch { gaps.push(file); }
  }
  for (const file of files('.integrations')) {
    if (items.some(r=>file==='.integrations/'+r.id+'.json')) continue;
    try {
      const full=localFile(root,file),stat=fs.lstatSync(full);
      need(stat.isFile() && stat.nlink===1 && stat.size<=32*1024*1024,'Invalid integration record');
      const {id,variant,version,at,appliedAt,rolledBackAt}=JSON.parse(fs.readFileSync(full,'utf8'));
      need(file==='.integrations/'+id+'.json' && ids.includes(variant),'Invalid integration record');
      items.push({variant,version,at,id,phase:rolledBackAt?'rollback-recorded':appliedAt?'no-receipt':'interrupted',
        inventoryStatus:'unverified',verificationStatus:'unverified'});
    } catch { gaps.push(file); }
  }
  return {items,gaps};
}

export function decisionReport(root) {
  return withHistoryLock(root,()=>{
    const state=readContext(root);
    const {events,gaps}=readEntries(root,state), deliveries=delivery(root);
    const selections=state.selectionHistory??[];
    const directions=ids.filter(id=>state.variants?.[id]).map(id=>{
      const {version,history=[],comparison}=variant(state,id);
      let current;
      try { current=identity(root,id); } catch { gaps.push('unavailable artifact '+id); }
      const entries=events.flatMap(e=>e.rows?e.rows.map(row=>({...row,kind:e.kind,at:e.at,scope:e.scope})):e)
        .filter(e=>e.variant===id).map(({artifact,...e})=>({...e,current:!!current && artifact===current && e.version===version}));
      const picked=selections.filter(s=>s.variant===id);
      let key;
      if (picked.length && current) {
        try { key=pickIdentity(root,state,id); } catch { gaps.push('unavailable pick evidence '+id); }
      }
      const picks=picked.map(s=>{
        const reasons=entries.filter(e=>e.kind==='reason' && e.selection===s.id);
        return {...s,current:!!key && key===s.artifact && s.version===version && reasons.every(e=>e.current),
          reasons:reasons.map(e=>e.note)};
      });
      const last=entries.findLast(e=>['adopted','withdrawn'].includes(e.kind));
      const receipts=deliveries.items.filter(r=>r.variant===id);
      const adoption=gaps.some(k=>state.feedbackIds?.includes(k))?'unknown':!last?'unreported':last.current?last.kind:'historical';
      const integrated=receipts.some(r=>r.inventoryStatus==='current' && r.phase==='integrated' && r.version===version);
      const edits=history.map(({action,version,at,summary,zone})=>({action,version,at,summary,zone}));
      return {id,version,comparison,selected:state.selectedVariant===id,picks,edits,entries,receipts,integrated,adoption};
    });
    return {schemaVersion:1,task:state.taskContract?.primaryJob,selected:state.selectedVariant??null,
      recommendation:state.recommendation,directions,gaps:[...gaps,...deliveries.gaps],
      limits:'Local history only. Adoption is user reported. Integration requires a current receipt. No inferred preferences, release status or usability claims.'};
  });
}
// Derive the next review from the latest judgment and check for each source.
// A prior decision is context only. It never changes the current selection or brief.
export function nextReview(report) {
  const directions=report.directions.map(d=>{
    const latest=new Map(), decisions=new Map();
    for (const e of d.entries) {
      if (e.kind==='feedback' && e.source) decisions.set(e.source,e);
      if (e.kind==='sources' || e.kind==='checks') latest.set(e.source,e);
    }
    const references=[...latest.values()].map(e=>{
      const decision=decisions.get(e.source);
      const pending=!e.current?'recheck-after-change':!e.checks?'not-checked':
        e.checks.some(c=>c.status==='missed')?'missed':e.checks.some(c=>c.status!=='met')?'unverified':'met';
      return {source:e.source,borrow:e.borrow,pending,
        issues:e.current?e.checks?.filter(c=>c.status!=='met').map(c=>({viewport:c.viewport,expect:c.expect,status:c.status})):undefined,
        decision:decision && {verdict:decision.verdict,note:decision.note,version:decision.version,
          current:decision.current && decision.borrow===e.borrow}};
    });
    const pick=d.picks.at(-1);
    return {id:d.id,version:d.version,selected:d.selected,lastPick:pick && {version:pick.version,current:pick.current,reasons:pick.reasons},
      lastChange:d.edits.at(-1),adoption:d.adoption,integrated:d.integrated,
      feedback:d.entries.filter(e=>e.kind==='feedback' && !e.source).slice(-3).map(({note,version,current})=>({note,version,current})),references};
  });
  return {task:report.task,selected:report.selected,directions,gaps:report.gaps};
}

const escape=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
export function renderReport(report,zh=false) {
  const t=(en,cn)=>zh?cn:en;
  const labels={reason:'选择理由',feedback:'反馈',exported:'导出记录',adopted:'用户确认采用',withdrawn:'用户撤回采用',unreported:'未确认采用',unknown:'记录不完整',historical:'仅有过往记录',
    'recheck-after-change':'版本变化，需复测','not-checked':'尚未检查',keep:'保留',adapt:'调整',drop:'舍弃',apply:'修改',undo:'撤销',integrated:'已集成',drifted:'已变化','rolled-back':'已回滚','rolled-back-drifted':'回滚后又有变化',
    'no-receipt':'缺少回执',interrupted:'操作中断','rollback-recorded':'有回滚记录',desktop:'桌面',mobile:'手机',met:'符合',missed:'未达到',unverified:'未验证',stale:'已失效',passed:'通过',failed:'失败'};
  const label=k=>escape(zh && Object.hasOwn(labels,k)?labels[k]:k);
  const line=(what,body,meta)=>`<li><small>${what}</small><div>${body}</div><time>${escape(meta)}</time></li>`;
  const group=(title,rows)=>rows.length?`<h3>${title}</h3><ul>${rows.join('')}</ul>`:'';
  const stamp=e=>'v'+escape(e.version)+' · '+escape(e.at?.slice(0,10));
  const next=nextReview(report);
  const todo=next.directions.flatMap(d=>d.references.filter(r=>r.pending!=='met' || r.decision).map(r=>{
    const verdict=r.decision;
    const body=verdict?label(verdict.verdict)+' · '+escape(verdict.note)+(verdict.current?'':t(' (earlier decision)','（过往判断）')):escape(r.borrow);
    return line(d.id+' · '+escape(r.source),body,label(r.pending));
  }));
  const card=d=>{
    const sources=d.entries.filter(e=>e.borrow && e.kind!=='feedback').map(e=>{
      const evidence=e.checks?.map(c=>`<span>${label(c.viewport)} · ${escape(c.expect)} · ${label(c.status)}${Number.isFinite(c.value)?' ('+Number(c.value.toFixed(2))+')':''}</span>`).join('')??'';
      return line(stamp(e),`<b>${escape(e.title)}</b> · ${escape(e.borrow)}${e.avoid?'<br>'+t('Avoid','避免')+' '+escape(e.avoid):''}<br><code>${escape(e.url)}</code>${evidence}`,e.current?t('Current','当前版本'):t('Historical','历史版本'));
    });
    const choices=d.picks.map(p=>line(stamp(p),escape(p.reasons.join(' / ')||t('No reason given','未提供理由')),p.current?t('Picked','明确选择'):t('Historical pick','过往选择')));
    const notes=d.entries.filter(e=>e.note && e.kind!=='reason').map(e=>line(stamp(e),
      (e.source?'<b>'+label(e.verdict)+' · '+escape(e.source)+'</b><br>'+escape(e.borrow)+'<br>':'')+escape(e.note),
      label(e.kind)+(e.current?'':t(' (past)','（历史）'))));
    const edits=d.edits.map(e=>line(stamp(e),escape(e.summary||t('Restored earlier work','恢复之前的内容')),label(e.action)));
    const receipts=d.receipts.map(e=>line(stamp(e),label(e.phase)+' · '+t('Verification','验证')+' '+label(e.verificationStatus),e.id));
    return `<article><h2>${d.id} <small>v${escape(d.version)}</small></h2>
      <p class="status">${d.selected?t('Selected','已选择'):t('Not selected','未选择')}　/　${d.integrated?t('Integration current','集成回执有效'):t('No current integration receipt','无有效集成回执')}　/　${label(d.adoption)}</p>
      <p>${escape(d.comparison?.optimizes)} ${escape(d.comparison?.tradeoff)}</p>
      ${group(t('Selections','选择记录'),choices)}${group(t('Decisions and outcomes','反馈与采用'),notes)}
      ${group(t('References and checks','参考与效果验证'),sources)}
      ${group(t('Changes','修改历史'),edits)}${group(t('Integration receipts','项目集成'),receipts)}</article>`;
  };
  const title=t('Design decisions','设计决策报告');
  return `<!doctype html><html lang="${zh?'zh-CN':'en'}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>${title}</title><style>
*{box-sizing:border-box}body{max-width:1040px;margin:auto;padding:clamp(18px,5vw,64px);font:16px/1.6 'Helvetica Neue','PingFang SC',sans-serif;background:#faf9f5;color:#17251e;overflow-wrap:anywhere}
h1,h2{letter-spacing:-.04em;line-height:1.15;margin:16px 0;font-size:clamp(36px,5vw,62px)}
h2{font-weight:500}h3{font-size:17px;margin:24px 0 4px}small,time,code{font:13px/1.6 Menlo,monospace;color:#46544f}
article{margin-top:36px;border-top:2px solid;padding-top:8px}ul{list-style:none;padding:0;margin:0}
li{border-top:1px solid #d0d3ce;padding:14px 0;display:grid;gap:8px;break-inside:avoid}
.status{font-weight:bold;color:#075638}span{display:block;font-size:14px;margin-top:5px}aside{background:#f9e9cd;padding:16px}
@media(min-width:720px){li{grid-template-columns:170px 1fr 150px}time{text-align:right}}
</style><small>VARIANT DESIGN　/　${t('PRIVATE SNAPSHOT','本地快照')}</small><h1>${title}</h1>
<p>${escape(report.task)}</p><p>${t('Selected','已选择')}　<b>${escape(report.selected??'—')}</b>　　 ${t('Recommended','建议')}　${escape(report.recommendation?.variant??'—')}</p>
<p>${t('Only explicit user feedback counts as adoption. Refresh after edits or rollback.','采用状态仅来自用户明确反馈。修改或回滚后请重新生成报告。')}</p>
${report.gaps.length?'<aside>'+t('Missing or unreadable records','缺失或无法读取的记录')+' · '+report.gaps.length+'</aside>':''}
${group(t('Next review','下一轮复查'),todo)}
${report.directions.map(card).join('')}</html>`;
}

const usage='design-feedback.mjs report OUTPUT [--html | --zh] | next OUTPUT | sources OUTPUT < chosen.json | checks OUTPUT CHOSEN PLAN OBSERVATIONS | record OUTPUT < event.json';
async function stdin() {
  const chunks=[];let bytes=0;
  for await(const part of process.stdin) {
    bytes+=part.length;need(bytes<=1024*1024,'Feedback input exceeds 1 MiB'); chunks.push(part);
  }
  try {return JSON.parse(Buffer.concat(chunks).toString());} catch {throw new Error('Expected JSON on stdin');}
}
async function run([op,root,...args]) {
  if(op==='--help')return usage;
  need(root,usage);
  if(op==='next' && !args.length)return nextReview(decisionReport(root));
  if(op==='report') {
    need(!args.length || args.length===1 && ['--html','--zh'].includes(args[0]),usage);
    const report=decisionReport(root);
    return args.length?renderReport(report,args[0]==='--zh'):report;
  }
  if(op==='checks' && args.length===3)return {saved:recordChecks(root,...args)};
  if(!args.length && ['sources','record'].includes(op))return {saved:(op==='sources'?recordSources:recordFeedback)(root,await stdin())};
  throw new Error(usage);
}
if(process.argv[1] && pathToFileURL(fs.realpathSync(process.argv[1])).href===import.meta.url)
  run(process.argv.slice(2)).then(v=>console.log(typeof v==='string'?v:JSON.stringify(v,null,2))).catch(e=>{console.error(e.message);process.exitCode=1;});
