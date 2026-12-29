#!/usr/bin/env node
// Query text and pack notes stay local. Only public catalog paths go over the wire.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const origin = 'https://variantdesign.xyz';
const help = `reference-library.mjs search "task or technique" [--limit 5]
reference-library.mjs get <id-or-detail-url> [--targets A,B]
reference-library.mjs pack < pack.json
All commands accept --language zh|en and --dir <local library/v1 directory>.
Pack input is a JSON object keyed by public id. Each entry has use and avoid strings and optional targets like ["A"].`;
const requireValue = (ok, why) => { if (!ok) throw new Error(why); };
const text = value => typeof value === 'string' && value.trim().length > 0;
const validId = id => typeof id === 'string' && /^[a-zA-Z0-9][\w-]{0,127}$/.test(id) && id !== 'index';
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

export function search(index, query, limit = 5) {
  requireValue(text(query) && query.length <= 300 && Number.isInteger(limit) && limit >= 1 && limit <= 10, 'Use a short query and a limit from 1 to 10');
  requireValue(Array.isArray(index.items), 'Invalid search index');
  const q = normalize(query), words = terms(q), results = [];
  for (const row of index.items) {
    requireValue(validId(row?.id) && [row.name,row.application,row.summary].every(text) && Array.isArray(row.tags) && row.tags.every(text), 'Invalid search row');
    const title = normalize(row.name), tags = row.tags.map(normalize), use = normalize(row.application), summary = normalize(row.summary);
    let score = q === normalize(row.id) || q === title ? 500 : 0;
    const matches = [];
    for (const word of words) {
      const match = s => /\p{Script=Han}/u.test(word) ? s.includes(word) : s.split(/[^\p{L}\p{N}]+/u).includes(word);
      const weight = match(title) ? 12 : tags.includes(word) ? 10 : tags.some(match) ? 7 : match(use) ? 6 : match(summary) ? 3 : 0;
      if (weight) { score += weight; matches.push(word); }
    }
    if (score) results.push({ id:row.id, name:row.name, page:page(index.locale,row.id), application:row.application, summary:row.summary, matches, score });
  }
  return results.sort((a,b) => b.score-a.score).slice(0,limit).map(({score,...hit}) => hit);
}

function checkIntent(id, intent) {
  requireValue(validId(id) && object(intent) && Object.keys(intent).every(k => ['use','avoid','targets'].includes(k))
    && [intent.use,intent.avoid].every(v => typeof v === 'string') && (intent.targets === undefined || targetsOK(intent.targets)),
    'Each pack entry needs a public id, use and avoid strings, and optionally distinct targets A, B or C');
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
  const reference = { id:'library-' + id, title:name, url:record.url, usage:'inspiration', directions:intent.targets ?? ['A'],
    borrow:intent.use.trim() || technique || idea, rationale:application, constraints:constraint + avoid, review:{status:'unverified'} };
  const note = { id, page:page(locale,id), publisher, checkedAt, idea, technique, application, use:intent.use, avoid:intent.avoid };
  return { reference, note };
}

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
  const {values:v,positionals:p} = parseArgs({args,allowPositionals:true,options:{language:{type:'string'},dir:{type:'string'},limit:{type:'string'},targets:{type:'string'},help:{type:'boolean'}}});
  if (v.help) return help;
  const [op,value] = p;
  requireValue(['search','get','pack'].includes(op) && p.length === (op === 'pack' ? 1 : 2)
    && (v.limit === undefined || op === 'search') && (v.targets === undefined || op === 'get'),help);
  const item = op === 'get' ? identify(value) : null;
  const locale = v.language ?? item?.language ?? (/\p{Script=Han}/u.test(value || '') ? 'zh' : 'en');
  if (op === 'search') return search(await read('index',locale,v.dir),value,Number(v.limit ?? 5));
  if (item) return resolvePack({[item.id]:{use:'',avoid:'',targets:v.targets?.split(',')}},locale,v.dir);
  const pack = await bounded(process.stdin,128_000);
  let data;
  try { data = JSON.parse(pack); } catch { throw new Error('Expected pack JSON on stdin'); }
  return resolvePack(data,locale,v.dir);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).then(result => console.log(typeof result === 'string' ? result : JSON.stringify(result,null,2)))
    .catch(error => { console.error(error.message); process.exitCode = 1; });
}
