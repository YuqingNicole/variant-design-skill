// Which checks each direction has had, bound to the files they saw. Read by the comparison page, written by variant-check.mjs.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { localFile } from './variant-history.mjs';

export const lightChecks = ['opens', 'brand-kept', 'phone-width'];
export const fullChecks = [...lightChecks, 'strict-quality-gate'];
// No helper can decide these: they depend on the task. The agent runs them and records what it observed.
export const taskChecks = ['interactions', 'keyboard', 'reduced-motion'];
export const allChecks = [...fullChecks, ...taskChecks];
export const checkLabels = {
  en: { opens: 'page opens', 'brand-kept': 'brand fonts and colors kept', 'phone-width': 'no sideways scroll on a phone', 'strict-quality-gate': 'strict quality gate', interactions: 'interactions', keyboard: 'keyboard use', 'reduced-motion': 'reduced motion' },
  zh: { opens: '能打开', 'brand-kept': '品牌字体和颜色没变', 'phone-width': '手机宽度不横向滚动', 'strict-quality-gate': '严格质量检查', interactions: '交互', keyboard: '键盘操作', 'reduced-motion': '减少动效' },
};
const name = '.variant-checks.json', ids = ['A', 'B', 'C'];
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const digest = (root, variant) => sha(JSON.stringify(variant.files.map(f => [f, sha(fs.readFileSync(localFile(root, f)))])));
const saved = root => { try { const record = JSON.parse(fs.readFileSync(localFile(root, name), 'utf8')); return record?.variants ? record : null; } catch { return null; } };

// A result describes the files it saw: after an edit or undo it no longer counts, and the check has not run.
export function readChecks(root, state) {
  const record = saved(root)?.variants ?? {};
  return Object.fromEntries(ids.filter(id => state.variants?.[id]).map(id => {
    let results = {};
    try { if (record[id]?.digest === digest(root, state.variants[id])) results = record[id].results; } catch {}
    return [id, Object.fromEntries(allChecks.map(check => [check, results[check] ?? { status: 'not-run', details: [] }]))];
  }));
}
export function writeChecks(root, state, results) {
  const record = saved(root) ?? { schemaVersion: 1, variants: {} };
  for (const [id, found] of Object.entries(results)) {
    const now = digest(root, state.variants[id]), prior = record.variants[id];
    record.variants[id] = { digest: now, at: new Date().toISOString(), results: { ...(prior?.digest === now ? prior.results : {}), ...found } };
  }
  fs.writeFileSync(localFile(root, name), JSON.stringify(record, null, 2) + '\n');
}
