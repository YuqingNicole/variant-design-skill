#!/usr/bin/env node
// Query text and pack notes stay local. Only public catalog paths go over the wire.
import { intent, relevance } from './reference-concepts.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { readContext } from './variant-history.mjs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const origin = 'https://variantdesign.xyz';
const help = `reference-library.mjs search "task or technique" [--limit 5] [--mode hybrid|semantic|keyword]
reference-library.mjs get <id-or-detail-url> [--targets A,B]
reference-library.mjs pack < pack.json
reference-library.mjs cite <variant-output>   one source line per direction that records comparison.reference
search, get and pack accept --language zh|en and --dir <local library/v1 directory>.
Pack input is a JSON object keyed by public id. Each entry has use and avoid strings, an optional why (the reason it fits this task) and optional targets like ["A"].`;
const requireValue = (ok, why) => { if (!ok) throw new Error(why); };
const text = value => typeof value === 'string' && value.trim().length > 0;
const validId = id => typeof id === 'string' && /^[a-zA-Z0-9][\w-]{0,127}$/.test(id) && id !== 'index' && id !== 'collections';
const page = (locale, id) => origin + (locale === 'zh' ? '/zh' : '') + '/inspiration/' + id;
const object = v => v && typeof v === 'object' && !Array.isArray(v);
const targetsOK = v => Array.isArray(v) && v.length && new Set(v).size === v.length && v.every(k => ['A','B','C'].includes(k));

export function identify(value) {
  if (validId(value)) return { id: value };
  const hit = /^https:\/\/variantdesign\.xyz\/(zh\/)?inspiration\/([\w-]+)\/?(?:[?#].*)?$/.exec(value);
  requireValue(hit && validId(hit[2]), 'Use a Variant Design /inspiration/ URL or library id.');
  return { id: hit[2], language: hit[1] ? 'zh' : 'en' };
}

async function bounded(stream, limit) {
  let bytes = 0;
  const chunks = [];
  for await (const chunk of stream) {
    bytes += chunk.length;
    requireValue(bytes <= limit, 'Library input exceeds size limit');
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString('utf8');
}

async function read(name, locale, dir) {
  requireValue(['en','zh'].includes(locale) && (name === 'index' || validId(name)), 'Invalid language or library id');
  const file = name + '.json', limit = name === 'index' ? 2_000_000 : 64_000;
  let raw;
  if (dir !== undefined) {
    const root = path.resolve(dir), folder = path.join(root, locale), target = path.join(folder, file);
    for (const p of [root, folder, target]) requireValue(!fs.lstatSync(p).isSymbolicLink(), 'Symlinks are not library files');
    const stat = fs.statSync(target);
    requireValue(stat.isFile() && stat.size <= limit, 'Invalid library file');
    raw = fs.readFileSync(target, 'utf8');
  } else {
    const response = await fetch(origin + '/library/v1/' + locale + '/' + file, { redirect: 'error', signal: AbortSignal.timeout(8000) });
    requireValue(response.ok && response.body, 'Library unavailable (' + response.status + '). Check the id and language or use pasted notes.');
    raw = await bounded(response.body, limit);
  }
  let data;
  try { data = JSON.parse(raw); } catch { throw new Error('Invalid library JSON'); }
  requireValue(data?.version === 1 && data.locale === locale, 'Unsupported library version or language');
  return data;
}

const normalize = s => s.normalize('NFKC').toLowerCase().trim();
// Keep product names intact, allow Chinese phrases inside natural language requests.
const segmenter = new Intl.Segmenter('zh', { granularity:'word' });
function terms(q) {
  const words = normalize(q).match(/\p{Script=Han}+|[\p{L}\p{N}]+/gu) || [];
  return [...new Set(words.flatMap(w => /^\p{Script=Han}/u.test(w) && w.length > 2
    ? [w, ...Array.from(segmenter.segment(w), s => s.segment).filter(s => s.length > 1)] : [w]))]
    .filter(w => !['a','the','for','to','and','an','of','with','in','my','一个','帮我','设计','工具'].includes(w) || w === normalize(q));
}

// Who made it, where, and when the library looked. An index saved before these fields existed has none, so nothing is invented.
function provenance({ publisher, url, checkedAt }) {
  if (![publisher,url].every(text) || !day(checkedAt) || !URL.canParse(url)) return {};
  const { protocol, username, password } = new URL(url);
  return protocol === 'https:' && !username && !password ? { publisher, url, checkedAt } : {};
}

export function search(index, query, limit = 5, mode = 'hybrid') {
  requireValue(text(query) && query.length <= 300 && Number.isInteger(limit) && limit >= 1 && limit <= 10, 'Use a short query and a limit from 1 to 10');
  requireValue(Array.isArray(index.items), 'Invalid search index');
  requireValue(['hybrid','semantic','keyword'].includes(mode),'Unknown search mode');
  const q=normalize(query), request=intent(q);
  const words=mode==='semantic' ? [] : terms(mode==='keyword' ? q : request.positive), results=[];

  for (const row of index.items) {
    requireValue(validId(row?.id) && [row.name,row.application,row.summary].every(text) && Array.isArray(row.tags) && row.tags.every(text), 'Invalid search row');
    const title = normalize(row.name), tags = row.tags.map(normalize), use = normalize(row.application), summary = normalize(row.summary);
    const semantic = mode==='keyword' ? {concepts:[],score:0} : relevance(request,tags,use,summary,row.signals);
    if (semantic.blocked) continue;
    let score = (q === normalize(row.id) || q === title ? 500 : 0) + semantic.score;
    const matches = [];
    for (const word of words) {
      const match = s => /\p{Script=Han}/u.test(word) ? s.includes(word) : s.split(/[^\p{L}\p{N}]+/u).includes(word);
      const weight = match(title) ? 12 : tags.includes(word) ? 10 : tags.some(match) ? 7 : match(use) ? 6 : match(summary) ? 3 : 0;
      if (weight) { score += (mode==="hybrid" && request.wants.size ? weight*0.55 : weight); matches.push(word); }
    }
    if (score) results.push({ id:row.id, name:row.name, page:page(index.locale,row.id), ...provenance(row), application:row.application, summary:row.summary, matches, concepts:semantic.concepts, score });
  }
  return results.sort((a,b) => b.score-a.score).slice(0,limit).map(({score,...hit}) => hit);
}

function checkIntent(id, intent) {
  requireValue(validId(id) && object(intent) && Object.keys(intent).every(k => ['use','avoid','why','targets'].includes(k))
    && [intent.use,intent.avoid].every(v => typeof v === 'string') && (intent.why === undefined || text(intent.why)) && (intent.targets === undefined || targetsOK(intent.targets)),
    'Each pack entry needs a public id, use and avoid strings, and optionally a why and distinct targets A, B or C');
}

export function visualReading(v) {
  if (v?.kind==='diagram') return {kind:'diagram'};
  if (!['site-capture','share-card','artwork-preview','video-poster'].includes(v?.kind)) return {kind:'unavailable'};
  const {kind,width,height,palette,meanLuma,meanChroma,edgePercent,edgeSharesTopMiddleBottom:bands}=v;
  const within=(x,max)=>Number.isFinite(x) && x>=0 && x<=max;
  requireValue([width,height].every(x=>Number.isInteger(x)&&x>0) && [meanLuma,meanChroma].every(x=>within(x,255))
    && within(edgePercent,100) && Array.isArray(bands) && bands.length===3 && bands.every(x=>within(x,100))
    && Array.isArray(palette) && palette.length>0 && palette.length<=4
    && palette.every(p=>/^#[0-9a-f]{6}$/i.test(p?.hex) && within(p.percent,100)), 'Invalid preview measurements');
  return { kind,width,height,orientation:width===height?'square':width>height?'landscape':'portrait',
    palette:palette.map(({hex,percent})=>({hex,percent})), meanLuma,meanChroma,edgePercent,edgeSharesTopMiddleBottom:bands,
    strongestEdgeBand:Math.max(...bands)<42 ? 'diffuse' : ['top','middle','bottom'][bands.indexOf(Math.max(...bands))] };
}

export function adapt(record, id, intent = {use:'',avoid:''}) {
  checkIntent(id,intent);
  requireValue(record?.id === id && record.source === 'link-only' && record.version === 1 && ['zh','en'].includes(record.locale)
    && [record.name,record.publisher,record.idea,record.application,record.url,record.checkedAt].every(text)
    && (record.technique === null || text(record.technique)) && /^\d{4}-\d{2}-\d{2}$/.test(record.checkedAt), 'Invalid public reference');
  const url = new URL(record.url);
  requireValue(url.protocol === 'https:' && !url.username && !url.password, 'Invalid original URL');
  const {locale,name,publisher,checkedAt,idea,technique,application} = record;
  const constraint = locale === 'zh' ? '遵守项目品牌与无障碍要求。仅借鉴设计决策，不复用原作素材、文案、商标或代码。'
    : 'Keep brand and accessibility constraints. Borrow design decisions only. Do not reuse artwork, copy, marks or code.';
  const avoid = intent.avoid.trim() ? (locale === 'zh' ? ' 避免：' : ' Avoid: ') + intent.avoid : '';
  // What the agent cites: our page and the day we looked at the original, never the agent's own visit.
  const source = { publisher, page:page(locale,id), checkedAt };
  const reference = { id:'library-' + id, title:name, url:record.url, usage:'inspiration', directions:intent.targets ?? ['A'],
    borrow:intent.use.trim() || technique || idea, rationale:intent.why?.trim() || application, constraints:constraint + avoid,
    ...(intent.avoid.trim() ? {notBorrowed:intent.avoid.trim()} : {}), source, review:{status:'unverified'} };
  const note = { id, page:source.page, publisher, checkedAt, idea, technique, application, use:intent.use, avoid:intent.avoid };
  // Do not forward arbitrary fields (or asset URLs) from a feed or offline mirror.
  if (record.elements) note.elements=record.elements;
  if (record.observations) {
    const {structure,measured,checkedAt}=record.observations;
    if (text(structure) && Array.isArray(measured) && measured.every(text) && text(checkedAt))
      note.observations={structure,measured,checkedAt};
  }
  note.visual = visualReading(record.visual);
  return { reference, note };
}

const day = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(s + 'T00:00:00Z').toJSON()?.slice(0,10) === s;
const web = s => { try { const u = new URL(s); return ['https:','http:'].includes(u.protocol) && !u.username && !u.password; } catch { return false; } };

// Problems in a citation source: our notes page and check date travel together with the publisher, and a missing date stays missing.
export function sourceProblems(source) {
  if (source === undefined) return [];
  if (!object(source)) return ['source must be an object with publisher, page and checkedAt'];
  return [source.publisher !== undefined && !text(source.publisher) && 'source.publisher is empty',
    source.page !== undefined && !web(source.page) && 'source.page must be a web address',
    source.checkedAt !== undefined && !day(source.checkedAt) && 'source.checkedAt must be a real YYYY-MM-DD date; leave it out when the source has none'].filter(Boolean);
}

// `variants.X.comparison.reference`: the one main reference a direction really used.
export function citationProblems(ref) {
  if (!object(ref)) return ['must be one object, the main reference of this direction'];
  return [...['title','borrow','notBorrowed'].filter(k => !text(ref[k])).map(k => k + ' is empty'),
    ...(web(ref.url) ? [] : ['url must be the original web address']), ...sourceProblems(ref.source)];
}

const sentence = s => s.trim().replace(/[.。;；\s]+$/,'');
export function citationParts(ref, language) {
  const problems = citationProblems(ref);
  requireValue(!problems.length, 'Invalid reference: ' + problems.join('; '));
  const {title,url,source:{publisher,page,checkedAt} = {}} = ref, zh = language === 'zh', link = (label,href) => ({label,href});
  return [zh ? '参考：' : 'Reference: ', link(title,url), publisher ? (zh ? `（${publisher}）` : ` (${publisher})`) : '',
    ...(page ? [zh ? '，笔记见 ' : ', notes on ', link('Variant Design',page)] : []),
    checkedAt ? (zh ? '，核对于 ' : ', checked on ') + checkedAt : '',
    zh ? `。借了：${sentence(ref.borrow)}。没借：${sentence(ref.notBorrowed)}。` : `. Borrowed: ${sentence(ref.borrow)}. Not borrowed: ${sentence(ref.notBorrowed)}.`].filter(Boolean);
}
export const citation = (ref, language) => citationParts(ref,language).map(p => typeof p === 'string' ? p
  : `[${p.label.replace(/[\\[\]]/g,'\\$&')}](${new URL(p.href).href.replace(/[()]/g,c => c === '(' ? '%28' : '%29')})`).join('');
export const citations = state => Object.fromEntries(Object.entries(state.variants ?? {}).filter(([,v]) => v.comparison?.reference !== undefined)
  .map(([id,v]) => [id,citation(v.comparison.reference,state.language)]));

export async function resolvePack(pack, locale, dir) {
  requireValue(object(pack) && Object.keys(pack).length > 0 && Object.keys(pack).length <= 20, 'Pass 1–20 public references at a time');
  const entries = Object.entries(pack);
  for (const [id,intent] of entries) checkIntent(id,intent);
  const designReferences = [], notes = [];
  for (const [id,intent] of entries) {
    const {reference,note} = adapt(await read(id,locale,dir),id,intent);
    designReferences.push(reference);
    notes.push(note);
  }
  return { brief:{designReferences}, notes };
}

export async function main(args) {
  const {values:v,positionals:p} = parseArgs({args,allowPositionals:true,options:{mode:{type:'string'},language:{type:'string'},dir:{type:'string'},limit:{type:'string'},targets:{type:'string'},help:{type:'boolean'}}});
  if (v.help) return help;
  const [op,value] = p;
  requireValue(['search','get','pack','cite'].includes(op) && p.length === (op === 'pack' ? 1 : 2)
    && (v.limit === undefined && v.mode === undefined || op === 'search') && (v.targets === undefined || op === 'get'),help);
  if (op === 'cite') {
    requireValue(v.language === undefined && v.dir === undefined, help);
    return Object.entries(citations(readContext(value))).map(([id,line]) => id + ' · ' + line).join('\n') || 'No direction records a reference.';
  }
  const item = op === 'get' ? identify(value) : null;
  const locale = v.language ?? item?.language ?? (/\p{Script=Han}/u.test(value || '') ? 'zh' : 'en');
  if (op === 'search') return search(await read('index',locale,v.dir),value,Number(v.limit ?? 5),v.mode);
  if (item) return resolvePack({[item.id]:{use:'',avoid:'',targets:v.targets?.split(',')}},locale,v.dir);
  const pack = await bounded(process.stdin,128_000);
  let data;
  try { data = JSON.parse(pack); } catch { throw new Error('Expected pack JSON on stdin'); }
  return resolvePack(data,locale,v.dir);
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).then(result => console.log(typeof result === 'string' ? result : JSON.stringify(result,null,2)))
    .catch(error => { console.error(error.message); process.exitCode = 1; });
}
