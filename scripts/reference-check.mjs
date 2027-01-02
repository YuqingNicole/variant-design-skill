#!/usr/bin/env node
// Local design evidence, separate from source review, licensing and delivery gates.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { fingerprintArtifact } from './artifact-verification.mjs';

const need=(ok,reason)=>{if(!ok) throw new Error(reason);};
const text=s=>typeof s==='string' && s.trim().length>0;
const digest=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const metrics=['topSpread','leftSpread','widthSpread','fontRatio','overflow','count'];

export function plan(root,pack) {
  const refs=pack?.brief?.designReferences;
  need(Array.isArray(refs) && refs.length && refs.length<=20 && Array.isArray(pack.notes),'Expected library get or pack output');
  const artifacts={}, checks=[], keys=new Set();
  for (const ref of refs) {
    const note=pack.notes.find(n=>'library-'+n.id===ref.id);
    need(note && text(ref.borrow) && text(ref.constraints) && Array.isArray(ref.directions) && ref.directions.length,'Incomplete reference');
    for (const target of ref.directions) {
      need(['A','B','C'].includes(target),'Invalid target');
      artifacts[target] ??= digest(fingerprintArtifact(root,target));
      for (const viewport of ['desktop','mobile']) {
        for (const [purpose,goal] of [['use',ref.borrow],['avoid',note.avoid]]) {
          if (purpose==='avoid' && !text(goal)) continue;
          const key=[ref.id,target,viewport,purpose].join('/');
          need(!keys.has(key),'Duplicate check');
          keys.add(key);
          checks.push({key,target,viewport,purpose,goal,rule:{metric:'review',expect:''}});
        }
      }
    }
  }
  return {version:1,pack:digest(pack),artifacts,checks};
}

function validate(expected,saved) {
  const basis=p=>({...p,checks:p.checks.map(({rule,...scope})=>scope)});
  need(digest(basis(expected))===digest(basis(saved)),'Stale artifact, intent or check coverage. Regenerate the plan and observe again.');
  for (const {rule:r} of saved.checks) {
    need(text(r?.expect),'Specify a concrete expected outcome for every check');
    if (r.metric==='review') continue;
    need(metrics.includes(r.metric) && text(r.selector) && r.selector.length<=300,'Unknown measurement or missing selector');
    need(['min','max'].some(k=>Number.isFinite(r[k])) && ['min','max'].every(k=>r[k]===undefined || Number.isFinite(r[k]) && r[k]>=0)
      && (r.min??0)<=(r.max??Infinity),'Specify a nonnegative min or max');
    if (r.metric==='count') need(r.min>0,'Count must require a visible subject');
  }
}

// Serialized for a permitted local preview only. Reads geometry, never text, input values or storage.
function observe({scope,target,viewport,checks}) {
  const width=window.innerWidth;
  const rows=[];
  for (const {key,metric,selector} of checks) {
    let value=null;
    try {
      const elements=[...document.querySelectorAll(selector)].filter(el=>{
        const rect=el.getBoundingClientRect();
        return rect.width>0 && rect.height>0 && el.checkVisibility({opacityProperty:true,visibilityProperty:true});
      });
      const rects=elements.map(el=>el.getBoundingClientRect());
      if (metric==='count') value=elements.length;
      else if (metric==='overflow' && rects.length) value=Math.max(0,...rects.map((r,i)=>
        Math.max(-r.left,r.right-width,elements[i].scrollWidth-elements[i].clientWidth)));
      else if (metric==='fontRatio' && elements.length===2)
        value=parseFloat(getComputedStyle(elements[0]).fontSize)/parseFloat(getComputedStyle(elements[1]).fontSize);
      else if (metric.endsWith('Spread') && rects.length>=2) {
        const numbers=rects.map(r=>r[metric.slice(0,-6)]);
        value=Math.max(...numbers)-Math.min(...numbers);
      }
    } catch { /* Unsupported browser or invalid selector remains unverified. */ }
    rows.push({key,value});
  }
  return {scope,target,viewport,width,rows};
}

export function probe(saved,target,viewport) {
  const checks=saved.checks.filter(c=>c.target===target && c.viewport===viewport && c.rule.metric!=='review')
    .map(({key,rule:{metric,selector}})=>({key,metric,selector}));
  need(checks.length,'No geometry checks for this direction and viewport');
  const config=JSON.stringify({scope:digest(saved),target,viewport,checks}).replaceAll('<','\\u003c');
  return '('+observe.toString()+')('+config+')';
}

export function verify(saved,batches) {
  need(Array.isArray(batches),'Supply an array of observations');
  const scope=digest(saved), observed=new Map();
  for (const batch of batches) {
    const {target,viewport,width,rows}=batch;
    need(batch.scope===scope && Array.isArray(rows),'Stale or invalid observations');
    need(Number.isInteger(width) && (viewport==='mobile' ? width>=280 && width<=480 : viewport==='desktop' && width>=1024),'Wrong viewport');
    for (const row of rows) {
      need(!observed.has(row.key) && saved.checks.some(c=>c.key===row.key && c.target===target && c.viewport===viewport),'Duplicate or out-of-scope observation');
      observed.set(row.key,{...row,width});
    }
  }
  const checks=saved.checks.map(check=>{
    const {key,rule}=check, evidence=observed.get(key);
    let status='unverified';
    if (rule.metric==='review') {
      if (text(evidence?.observed) && text(evidence?.evidence) && ['met','missed'].includes(evidence.outcome))
        status=evidence.outcome==='met' ? 'met' : 'missed';
    } else if (Number.isFinite(evidence?.value) && evidence.value>=0) {
      status=evidence.value>=(rule.min??0) && evidence.value<=(rule.max??Infinity) ? 'met' : 'missed';
    }
    return {...check,status,evidence};
  });
  const status=checks.some(c=>c.status==='missed')?'missed':checks.every(c=>c.status==='met')?'met':'unverified';
  return {scope,status,checks};
}

const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
export function main([op,root,input,file,...args]) {
  const usage='reference-check.mjs plan OUTPUT PACK | scope OUTPUT PACK PLAN | probe OUTPUT PACK PLAN A desktop | verify OUTPUT PACK PLAN OBSERVATIONS';
  need(root && input,usage);
  const expected=plan(root,read(input));
  if (op==='plan') return expected;
  need(file,usage);
  const saved=read(file);
  validate(expected,saved);
  if (op==='scope') return digest(saved);
  if (op==='probe') return probe(saved,...args);
  need(op==='verify' && args.length===1,usage);
  return verify(saved,read(args[0]));
}

if (process.argv[1] && pathToFileURL(fs.realpathSync(process.argv[1])).href===import.meta.url) {
  try {
    const result=main(process.argv.slice(2));
    console.log(typeof result==='string'?result:JSON.stringify(result,null,2));
    if (result.status && result.status!=='met') process.exitCode=2;
  } catch(error) { console.error(error.message); process.exitCode=1; }
}
