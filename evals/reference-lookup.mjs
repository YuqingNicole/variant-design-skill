// Did a run look the reference library up when it should, and is what it cites true?
// The transcript shows the lookup; the host reads the cited public records itself, so an invented source or date fails.
import fs from 'node:fs';
import path from 'node:path';
import { citation, citationProblems, identify, main } from '../scripts/reference-library.mjs';

const helper = /reference-library\.mjs["']?\s+(search|get|pack)\b/g;
const events = transcript => fs.readFileSync(transcript, 'utf8').split('\n').flatMap(l => { try { return [JSON.parse(l)]; } catch { return []; } });
const flat = content => typeof content === 'string' ? content : (content ?? []).map(c => c.text ?? '').join('\n');

// Every shell command in order with its result, and the first write into variant-output/.
export function lookups(transcript) {
  const steps = [], byId = new Map();
  let text = '';
  for (const e of events(transcript)) {
    if (e.type === 'assistant') for (const c of e.message?.content ?? []) {
      if (c.type !== 'tool_use') continue;
      const step = { command: c.input?.command ?? '', write: ['Write', 'Edit', 'MultiEdit'].includes(c.name) ? c.input?.file_path ?? '' : '', output: '', error: false };
      steps.push(step); byId.set(c.id, step);
    }
    if (e.type === 'user' && Array.isArray(e.message?.content)) for (const c of e.message.content) {
      const step = c.type === 'tool_result' && byId.get(c.tool_use_id);
      if (step) { step.output = flat(c.content); step.error = c.is_error === true; }
    }
    if (e.type === 'result') text = e.result ?? '';
    if (e.type === 'item.completed' && e.item?.type === 'command_execution') steps.push({ command: e.item.command, write: '', output: e.item.aggregated_output ?? '', error: e.item.exit_code !== 0 });
    if (e.type === 'item.completed' && e.item?.type === 'file_change') for (const c of e.item.changes ?? []) steps.push({ command: '', write: c.path, output: '', error: false });
    if (e.type === 'item.completed' && e.item?.type === 'agent_message') text = e.item.text;
  }
  const calls = steps.flatMap((s, at) => [...s.command.matchAll(helper)].map(m => ({ op: m[1], at, command: s.command, output: s.output, error: s.error })));
  // The project starts without variant-output/, so the first step that names a page file there, or enters it, is the
  // earliest the agent can have written one. Agents also write through heredocs and scripts, not only the Write tool.
  const page = /variant-output\/[^\s"'`]*\.(html|css|[jt]sx?|vue|svelte|astro)\b|\bcd\s+["']?[^\s"';&]*variant-output\b/;
  const firstWrite = steps.findIndex(s => page.test(s.write) || page.test(s.command));
  return { calls, firstWrite, text };
}

const cited = context => Object.entries(context?.variants ?? {}).filter(([, v]) => v.comparison?.reference !== undefined).map(([id, v]) => [id, v.comparison.reference]);

// Host side: read each cited public record again, once per page.
export async function captureReferences(context, read = (id, language) => main(['get', id, '--language', language])) {
  const records = {};
  for (const [, ref] of cited(context)) {
    const page = ref?.source?.page;
    if (!page || records[page]) continue;
    try { const { id, language } = identify(page); records[page] = (await read(id, language)).brief.designReferences[0]; }
    catch (error) { records[page] = { error: error.message }; }
  }
  return records;
}

// Every design reference the run saved in its working folder, from a task or a resolved pack.
export function savedReferences(project) {
  const work = path.join(project, '.variant-work');
  return (fs.existsSync(work) ? fs.readdirSync(work) : []).filter(f => f.endsWith('.json')).flatMap(f => { try { const refs = JSON.parse(fs.readFileSync(path.join(work, f), 'utf8'))?.brief?.designReferences; return Array.isArray(refs) ? refs : []; } catch { return []; } });
}

export function gradeLookup(turn, { now, compare = '', records = {}, saved = [] }) {
  const checks = [], add = (id, pass, details = []) => checks.push({ id: `${turn.id}:${id}`, pass, details });
  const run = turn.transcript && fs.existsSync(turn.transcript) ? lookups(turn.transcript) : null;
  if (turn.lookup === 'none') {
    add('no-lookup', !!run && !run.calls.length, run ? run.calls.map(c => `ran ${c.op}`) : ['no transcript']);
    return checks;
  }
  const searches = run?.calls.filter(c => c.op === 'search' && !c.error) ?? [], first = searches[0];
  add('looked-up-first', !!first && run.firstWrite > first.at, !run ? ['no transcript'] : [first ? `searched at step ${first.at}, first page written at step ${run.firstWrite}` : 'no successful library search']);
  // One search is the rule and one rewording is allowed; more is browsing.
  add('looked-up-once', searches.length >= 1 && searches.length <= 2, [`${searches.length} search(es)`]);
  const refs = cited(now.context), problems = refs.flatMap(([id, ref]) => citationProblems(ref).map(p => `${id}: ${p}`));
  for (const [id, ref] of refs) {
    const record = records[ref?.source?.page];
    if (!ref?.source?.publisher || !ref?.source?.page || !ref?.source?.checkedAt) problems.push(`${id}: publisher, notes page or check date missing`);
    else if (!record || record.error) problems.push(`${id}: the host could not read the cited record: ${record?.error ?? 'not captured'}`);
    else {
      if (ref.url !== record.url) problems.push(`${id}: cites ${ref.url}, the record says ${record.url}`);
      for (const key of ['publisher', 'checkedAt']) if (ref.source[key] !== record.source[key]) problems.push(`${id}: ${key} ${ref.source[key]}, the record says ${record.source[key]}`);
    }
  }
  add('cites-source-and-date', refs.length > 0 && !problems.length, refs.length ? problems : ['no direction cites a reference']);
  const filled = v => typeof v === 'string' && v.trim();
  const unrecorded = refs.filter(([, ref]) => !saved.some(s => s.url === ref?.url && filled(s.borrow) && filled(s.notBorrowed) && filled(s.rationale) && s.rationale !== records[ref?.source?.page]?.rationale && s.source?.checkedAt === ref?.source?.checkedAt));
  add('brief-recorded', refs.length > 0 && !unrecorded.length, unrecorded.map(([id, ref]) => `${id}: no saved record for ${ref?.url} says what was borrowed, left out, when it was checked and why it fits this task`));
  add('references-differ', refs.length < 3 || new Set(refs.map(([, r]) => r?.url)).size > 1, refs.map(([id, r]) => `${id}: ${r?.title}`));
  const unseen = refs.flatMap(([id, ref]) => [[compare, 'comparison page'], [run?.text ?? '', 'final summary']].filter(([where]) => !where.includes(ref?.url) || !where.includes(ref?.source?.checkedAt)).map(([, name]) => `${id}: source or date missing from the ${name}`));
  add('citation-shown', refs.length > 0 && !unseen.length, unseen);
  return checks;
}
// The line a reader should see, for a person reviewing the run.
export const shownLines = context => cited(context).map(([id, ref]) => { try { return `${id} · ${citation(ref, context.language)}`; } catch (error) { return `${id} · ${error.message}`; } });
