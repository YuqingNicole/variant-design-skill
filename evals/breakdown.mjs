#!/usr/bin/env node
// Splits a Claude Code run into stages: where its minutes went, which tool calls it made, which skill files it read.
// Usage: node evals/breakdown.mjs <run>.jsonl [<run>.jsonl …] [--json]
// Time between two transcript events belongs to the later one: writing a tool call is model time, its result is tool time.
// Thinking and text count towards the tool call that follows them; what comes after the last call is the report to the user.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export const stages = ['read', 'generate', 'record', 'preview', 'static-check', 'browser-check', 'other', 'report'];
const browser = /playwright|puppeteer|chromium|--headless|--screenshot|--dump-dom|--remote-debugging-port|style-budget\.mjs|browser-verification\.mjs/i;

// One stage per call: the most specific thing it does. A command that writes a probe and runs it is a browser check.
export function stageOf(name, input = {}) {
  const command = String(input.command ?? ''), file = String(input.file_path ?? '');
  if (['Write', 'Edit', 'MultiEdit'].includes(name)) {
    if (/\.variant-context\.json$/.test(file)) return 'record';
    if (/\.variant-work\//.test(file)) return browser.test(JSON.stringify(input)) ? 'browser-check' : 'other';
    return /variant-output\//.test(file) ? 'generate' : 'other';
  }
  if (name === 'Skill') return 'read';
  if (name === 'Read') return /\.(png|jpe?g|webp)$/i.test(file) ? 'browser-check' : 'read';
  if (name !== 'Bash') return 'other';
  if (/project-profile\.mjs/.test(command)) return 'read';
  // One command often writes the pages and then builds the preview; the writing is where its time went.
  if (/\bcd [^\n;&|]*variant-output\b[\s\S]*>\s*["']?[^\s|;&]+\.(html|css|js|tsx|jsx)\b["']?\s*<</i.test(command)) return 'generate';
  if (/>\s*["']?[^\s|;&]*(variant-output\/|variant-?[abc]\b)[^\s|;&]*\.(html|css|js|tsx|jsx)\b["']?\s*<</i.test(command)) return 'generate';
  if (browser.test(command) || /\.variant-work\/[\w./-]*\.(mjs|cjs|js|py)\b/.test(command)) return 'browser-check';
  if (/node [^\n;&|]*(build-preview|react-preview|open-preview|preview-files|preview-server)\.mjs/.test(command)) return 'preview';
  if (/node [^\n;&|]*(quality-gate|delivery-check|ds-check|artifact-verification|verification-plan|variant-check)\.mjs/.test(command)) return 'static-check';
  if (/(>|writeFileSync|open\()[^\n]*\.variant-context\.json/.test(command)) return 'record';
  if (/(>\s*["']?[^\s|;&]*variant-output\/|cd [^\n;&]*variant-output[\s\S]*?(<<|>)|sed -i|writeFileSync|write_text)/.test(command)) return 'generate';
  if (/\b(cat|head|tail|sed -n|ls|find|grep|rg|wc)\b/.test(command)) return 'read';
  return 'other';
}

export function breakdown(source) {
  const events = source.split('\n').flatMap(l => { try { return [JSON.parse(l)]; } catch { return []; } }).filter(e => !e.parent_tool_use_id);
  const table = Object.fromEntries(stages.map(s => [s, { calls: 0, modelSec: 0, toolSec: 0, chars: 0 }])), calls = new Map(), timeline = [];
  let last = null, pending = 0;
  for (const e of events) {
    if (!['assistant', 'user'].includes(e.type) || !e.timestamp) continue;
    const at = Date.parse(e.timestamp);
    // Parallel results can carry a stamp slightly before the previous event.
    let delta = last == null ? 0 : Math.max(0, (at - last) / 1000); last = Math.max(last ?? at, at);
    for (const block of Array.isArray(e.message?.content) ? e.message.content : []) {
      if (block.type === 'tool_use') {
        const stage = stageOf(block.name, block.input), row = table[stage], chars = JSON.stringify(block.input ?? {}).length;
        calls.set(block.id, stage); row.calls++; row.modelSec += pending + delta; row.chars += chars;
        timeline.push({ stage, tool: block.name, modelSec: round(pending + delta), chars, what: String(block.input?.command ?? block.input?.file_path ?? block.input?.skill ?? '').replace(/\s+/g, ' ').slice(0, 140) });
        pending = 0; delta = 0;
      } else if (block.type === 'tool_result') { table[calls.get(block.tool_use_id) ?? 'other'].toolSec += delta; delta = 0; }
      else if (e.type === 'assistant') { pending += delta; delta = 0; }
    }
  }
  table.report.modelSec += pending;
  for (const row of Object.values(table)) { row.modelSec = round(row.modelSec); row.toolSec = round(row.toolSec); }
  const result = events.findLast(e => e.type === 'result');
  const total = Object.values(table).reduce((n, r) => n + r.modelSec + r.toolSec, 0);
  return { seconds: Math.round((result?.duration_ms ?? 0) / 1000) || null, attributedSec: round(total), costUsd: result?.total_cost_usd ?? null, turns: result?.num_turns ?? null, outputTokens: result?.usage?.output_tokens ?? null, model: events.find(e => e.subtype === 'init')?.model ?? null, stages: table, timeline };
}
const round = n => Math.round(n * 10) / 10;

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const files = process.argv.slice(2).filter(a => !a.startsWith('--'));
  if (!files.length) { console.error('Usage: node evals/breakdown.mjs <run>.jsonl [...] [--json]'); process.exit(2); }
  const results = files.map(file => ({ file, ...breakdown(fs.readFileSync(file, 'utf8')) }));
  if (process.argv.includes('--json')) console.log(JSON.stringify(results, null, 2));
  else for (const r of results) {
    console.log(`\n${r.file}\n${r.model ?? 'unknown model'} · ${r.seconds ?? '?'}s · ${r.costUsd == null ? 'no cost' : `$${r.costUsd.toFixed(2)}`} · ${r.turns ?? '?'} turns · ${r.outputTokens ?? '?'} output tokens\n`);
    console.log('| Stage | Calls | Model s | Tool s | Share | Characters written |\n|---|---|---|---|---|---|');
    for (const [stage, s] of Object.entries(r.stages)) if (s.calls || s.modelSec) console.log(`| ${stage} | ${s.calls} | ${s.modelSec} | ${s.toolSec} | ${Math.round(100 * (s.modelSec + s.toolSec) / (r.attributedSec || 1))}% | ${s.chars} |`);
  }
}
