// The dated revisions behind "Version history" on the docs and guide pages, kept in src/docs-history.json because a deploy has no
// full git history to read. After changing the words of an article, `node scripts/docs-history.mjs` adds today's entry with the
// sections that changed; `--layout` records a change that only moves or restyles the same words, without an entry.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { importTs } from './ts-module.mjs';

const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src');
export const historyFile = path.join(src, 'docs-history.json');
export const readHistory = () => JSON.parse(fs.readFileSync(historyFile, 'utf8'));
// The words of a piece of copy whatever shape holds them; ids, addresses and flags of the data are not words.
const words = v => typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(words) : v && typeof v === 'object' ? Object.entries(v).filter(([k]) => !['id', 'href', 'src', 'poster', 'path'].includes(k)).flatMap(([, x]) => words(x)) : [];
const digest = v => createHash('sha256').update(words(v).sort().join('\n')).digest('hex').slice(0, 10);
export const articleParts = g => ({ intro: digest([g.title, g.answer]), ...Object.fromEntries(g.sections.map(s => [s.id, digest(s)])) });
// The install guide's copy by section, in page order (DocsGuide.tsx).
export const installParts = d => Object.fromEntries(Object.entries({
  intro: [d.text.pitch, d.text.pitchNote], before: [d.text.before, d.prerequisites],
  install: [d.text.install, d.text.installIntro, d.text.installNote, d.text.confirm, d.text.confirmNode, d.text.confirmPrompt, d.installCommand, d.agents, d.prompts.check],
  'first-project': [d.text.firstProject, d.text.firstIntro, d.prompts.first, d.text.outcomes, d.outcomes], refine: [d.text.refine, d.text.refineIntro, d.refine, d.notes?.ownership],
  deliver: [d.text.deliver, d.deliver, d.checks, d.text.integrate, d.prompts.integrate, d.text.handoff, d.handoff], more: [d.text.more, d.text.moreIntro, d.otherUses, d.notes?.library], faq: [d.text.faq, d.faq],
}).map(([id, copy]) => [id, digest(copy)]));
export async function currentParts(dir = src, cache = new Map()) {
  const read = f => importTs(path.join(dir, f), cache), docs = await read('docs-content.ts');
  const guides = (await read('guides-content.ts')).guides, articles = (await read('docs-articles.ts')).docsArticles;
  return { '/docs/install': installParts(docs), ...Object.fromEntries([...articles, ...guides].map(g => [`${g.base ?? '/guides'}/${g.slug}`, articleParts(g)])) };
}
// New, reworded and removed sections.
export const changedParts = (before, after) => [...new Set([...Object.keys(after), ...Object.keys(before ?? {})])].filter(id => before?.[id] !== after[id]);
// Two edits on one day are one entry. A page seen for the first time starts with today's entry.
export function revise(history, parts, today, { layout = false } = {}) {
  const next = {};
  for (const [route, now] of Object.entries(parts)) {
    const old = history[route] ?? { log: [[today, Object.keys(now)]], parts: now }, changed = changedParts(old.parts, now), log = old.log.map(([d, ids]) => [d, ids]);
    if (changed.length && !layout) { if (log[0]?.[0] === today) log[0][1] = [...new Set([...log[0][1], ...changed])]; else log.unshift([today, changed]); }
    next[route] = { log, parts: now };
  }
  return next;
}
// What the pages show: a date and the numbers of the sections that changed and are still there; none for the opening alone, [0] when
// all that changed has since been removed. Newest first.
export const shownLog = ({ log, parts }) => { const order = Object.keys(parts).filter(id => id !== 'intro'); return log.map(([date, ids]) => { const n = ids.map(id => order.indexOf(id) + 1).filter(Boolean).sort((a, b) => a - b); return [date, n.length || ids.includes('intro') ? n : [0]]; }); };
export const writeHistory = history => fs.writeFileSync(historyFile, `{\n${Object.entries(history).map(([route, h]) => `${JSON.stringify(route)}: ${JSON.stringify(h)}`).join(',\n')}\n}\n`);
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const before = readHistory(), after = revise(before, await currentParts(), new Date().toISOString().slice(0, 10), { layout: process.argv.includes('--layout') });
  writeHistory(after);
  for (const route of Object.keys(after)) { const ids = changedParts(before[route]?.parts, after[route].parts); if (ids.length) console.log(`${route}: ${ids.join(', ')}`); }
}
