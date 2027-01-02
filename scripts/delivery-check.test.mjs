import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkDelivery, declaredFonts, productTokenIssues } from './delivery-check.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const comparison = id => ({ optimizes: `Position ${id}`, tradeoff: `Cost ${id}`, bestFor: `Scenario ${id}` });
// A brand-locked project whose three directions pass, so each test breaks one thing.
function project(change = () => {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-')), out = path.join(root, 'variant-output');
  fs.mkdirSync(path.join(root, 'src')); fs.mkdirSync(out);
  fs.writeFileSync(path.join(root, 'src/tokens.css'), ':root{--ink:#14213d;--paper:#fff;--accent:#e85d04;--font-sans:"Inter",sans-serif}\n');
  const state = { schemaVersion: 2, activeVariant: null, selectedVariant: null,
    taskContract: { primaryJob: 'Read the weekly report', data: 'shared/data.ts', requiredFunctions: ['KPIs', 'trend'] },
    recommendation: { variant: 'A', reason: 'Fits the Monday reader; untested.' },
    designSystem: { confirmed: true, file: 'src/tokens.css', fonts: ['Inter'] }, brandLock: '#14213d on #fff, Inter, plain', variants: {} };
  for (const id of ['A', 'B', 'C']) {
    fs.writeFileSync(path.join(out, `Variant${id}.tsx`), `export default function Variant${id}() { return <main className="v${id}">${id}</main>; }\n`);
    fs.writeFileSync(path.join(out, `Variant${id}.css`), `.v${id}{font-family:var(--font-sans);color:#14213d;border-color:#fff}\n`);
    state.variants[id] = { entry: `Variant${id}.tsx`, files: [`Variant${id}.tsx`, `Variant${id}.css`], tokens: { fonts: ['Inter'], colors: { ink: '#14213d' } }, comparison: comparison(id), name: `Direction ${id}`, axis: { A: 'hierarchy', B: 'layout', C: 'density' }[id], version: 1, history: [], undo: [] };
  }
  change(state, out);
  fs.writeFileSync(path.join(out, '.variant-context.json'), JSON.stringify(state, null, 2));
  return out;
}
const run = change => checkDelivery(project(change));
const has = (list, text) => list.some(item => item.includes(text));

test('three distinct, recommended, brand-locked directions pass', () => {
  assert.deepEqual(run(), { errors: [], warnings: [], variants: ['A', 'B', 'C'] });
});

test('all three directions must be registered with their own files', () => {
  assert.ok(has(run(s => { delete s.variants.C; }).errors, 'Variant C is not registered'));
  assert.ok(has(run((s, out) => fs.rmSync(path.join(out, 'VariantB.css'))).errors, 'VariantB.css does not exist'));
  assert.ok(has(run(s => { s.variants.B.files.push('VariantA.css'); }).errors, 'owned by both A and B'));
  assert.ok(has(run(s => { s.variants.A.entry = 'Other.tsx'; }).errors, 'entry Other.tsx is not one of its files'));
  assert.ok(has(run((s, out) => fs.copyFileSync(path.join(out, 'VariantA.tsx'), path.join(out, 'VariantB.tsx'))).errors, 'A and B entry files are identical'));
});

test('each direction states its own position, cost and fit', () => {
  assert.ok(has(run(s => { s.variants.B.comparison.tradeoff = ' '; }).errors, 'Variant B comparison.tradeoff is empty'));
  assert.ok(has(run(s => { s.variants.C.comparison.optimizes = 'position  a'; }).errors, 'A and C have the same comparison.optimizes'));
  assert.ok(has(run(s => { s.taskContract.requiredFunctions = []; }).errors, 'taskContract needs'));
});

test('each direction declares its own main axis; older records without one only get a warning', () => {
  assert.ok(has(run(s => { s.variants.C.axis = 'layout'; }).errors, 'B and C both change layout'));
  assert.ok(has(run(s => { s.variants.C.axis = 'vibe'; }).errors, 'axis "vibe" is not one of'));
  const old = run(s => { for (const v of Object.values(s.variants)) { delete v.axis; delete v.name; } delete s.brandLock; });
  assert.deepEqual(old.errors, []);
  assert.equal(old.warnings.filter(w => /has no (axis|name)/.test(w)).length, 6); assert.ok(has(old.warnings, 'brandLock is empty'));
});

test('a Chinese conversation gets a Chinese record', () => {
  const chinese = s => { s.language = 'zh'; s.recommendation.reason = '适合周一看周报的人，未经测试。'; for (const v of Object.values(s.variants)) v.comparison = Object.fromEntries(Object.entries(v.comparison).map(([k, t]) => [k, `说明 ${t}`])); };
  assert.deepEqual(run(chinese).errors, []);
  assert.ok(has(run(s => { chinese(s); s.recommendation.reason = 'Fits the Monday reader.'; }).errors, 'recommendation.reason is not in Chinese'));
});

test('a recommendation is required and never becomes a selection', () => {
  assert.ok(has(run(s => { delete s.recommendation; }).errors, 'recommendation needs'));
  const picked = run(s => { s.selectedVariant = 'A'; });
  assert.deepEqual(picked.errors, []);
  assert.ok(has(picked.warnings, "Only the user's explicit pick sets it"));
});

test('a locked design system keeps its fonts and colors', () => {
  assert.ok(has(run(s => { s.variants.B.tokens.fonts = ['Newsreader']; }).errors, 'Variant B records fonts'));
  assert.ok(has(run((s, out) => fs.appendFileSync(path.join(out, 'VariantC.css'), '.x{font-family:"Playfair Display",serif}\n')).errors, 'declares font "Playfair Display"'));
  assert.ok(has(run(s => { s.variants.A.tokens.colors.accent = '#ff0000'; }).errors, 'records color accent #ff0000'));
  const drift = run((s, out) => fs.appendFileSync(path.join(out, 'VariantA.css'), '.y{background:#123456}\n'));
  assert.deepEqual(drift.errors, []);
  assert.ok(has(drift.warnings, 'uses #123456'));
  assert.ok(has(run(s => { s.designSystem.file = 'src/missing.css'; }).errors, 'src/missing.css does not exist'));
  // Recorded fonts may be whole stacks; the first family is what is locked.
  assert.deepEqual(run(s => { for (const v of Object.values(s.variants)) v.tokens.fonts = ['Inter, system-ui, sans-serif']; }).errors, []);
  // Exploration has no lock: different fonts per direction are the point.
  assert.deepEqual(run(s => { delete s.designSystem; s.variants.B.tokens.fonts = ['Newsreader']; }).errors, []);
});

test('a brand lock reads its confirmed extensions, which must exist and never redefine the brand', () => {
  const extend = (css, more = () => {}) => run((s, out) => { fs.writeFileSync(path.join(out, 'design-system.css'), css); s.designSystem.extensions = ['variant-output/design-system.css']; more(s, out); });
  assert.deepEqual(extend('/* Semantic */:root{--space-4:16px;--danger:#c1121f;--ds-text:var(--ink); /* on: --paper */}\n', (s, out) => fs.appendFileSync(path.join(out, 'VariantA.css'), '.e{color:#c1121f}\n')), { errors: [], warnings: [], variants: ['A', 'B', 'C'] });
  assert.ok(has(extend(':root{--ink:#000000}\n').errors, 'variant-output/design-system.css redefines --ink'));
  assert.ok(has(run(s => { s.designSystem.extensions = ['variant-output/missing.css']; }).errors, 'variant-output/missing.css does not exist'));
  // A confirmed system's own low-contrast pair is reported, not blocking: the user confirmed it.
  const low = extend(':root{--color-bg:#ffffff;--color-text-muted:#999999; /* on: --color-bg */}\n');
  assert.deepEqual(low.errors, []);
  assert.ok(has(low.warnings, 'Design system pair --color-text-muted on --color-bg is 2.85:1, below 4.5:1'));
});

test('generated component aliases and product token usage respect the origin of each file', () => {
  const brand = { source: ':root{--p-brand:#123456;--button-brand:#123456}', origin: 'brand' };
  const extension = { source: ':root{--p-red-500:#ff0000;--color-danger:var(--p-red-500);--button-bg:var(--color-danger);--input-bg:var(--button-bg)}', origin: 'extension' };
  const css = '.x{color:var(--p-brand);background:var(--p-red-500);border-color:var(--button-bg);outline-color:var(--button-brand)}';
  assert.deepEqual(productTokenIssues(css, [brand, extension]), { primitives: ['--p-red-500'], components: ['--button-bg'] });
  assert.deepEqual(productTokenIssues('/* component: button */'+css, [brand, extension]), { primitives: ['--p-red-500'], components: [] });
  const result = run((s, out) => {
    fs.writeFileSync(path.join(out, 'design-system.css'), extension.source);
    s.designSystem.extensions = ['variant-output/design-system.css'];
    fs.appendFileSync(path.join(out, 'VariantB.css'), '.x{background:var(--p-red-500);color:var(--button-bg)}');
  });
  assert.ok(has(result.errors, '--input-bg → --button-bg'));
  assert.ok(has(result.warnings, 'uses primitive tokens --p-red-500'));
  assert.ok(has(result.warnings, 'uses component tokens --button-bg'));
  assert.ok(has(result.warnings, 'contrast unverified for --color-danger'));
});

test('lengths outside the design system scale are warnings that name the nearest token', () => {
  const scale = ':root{--space-2:8px;--space-4:1rem;--text-sm:14px;--text-base:16px;--radius-md:8px}\n';
  const check = css => run((s, out) => { fs.writeFileSync(path.join(out, 'design-system.css'), scale); s.designSystem.extensions = ['variant-output/design-system.css']; fs.appendFileSync(path.join(out, 'VariantB.css'), css); });
  assert.deepEqual(check('.b{padding:16px 8px;margin:0;gap:var(--space-2);font-size:clamp(1rem,2vw,2rem);border-radius:50%}\n'), { errors: [], warnings: [], variants: ['A', 'B', 'C'] });
  const off = check('.b{font-size:13px;padding:18px;border-radius:7px}\n');
  assert.deepEqual(off.errors, []);
  assert.ok(has(off.warnings, 'VariantB.css uses lengths outside the design system: 13px (nearest --text-sm 14px), 18px (nearest --space-4 16px), 7px (nearest --radius-md 8px)'));
  const jsx = run((s, out) => { fs.writeFileSync(path.join(out, 'design-system.css'), scale); s.designSystem.extensions = ['variant-output/design-system.css']; fs.appendFileSync(path.join(out, 'VariantC.tsx'), 'export const X = () => <p style={{ fontSize: 13, padding: 8 }} />;\n'); });
  assert.ok(has(jsx.warnings, 'VariantC.tsx uses lengths outside the design system: 13px (nearest --text-sm 14px)'));
  // A system derived from B binds B; A and C were explorations that predate it.
  const derived = run((s, out) => { fs.writeFileSync(path.join(out, 'design-system.css'), scale); s.designSystem.extensions = ['variant-output/design-system.css']; s.designSystem.source = 'B'; for (const id of ['A', 'B']) fs.appendFileSync(path.join(out, `Variant${id}.css`), '.x{padding:18px;color:#123456}\n'); });
  assert.ok(has(derived.warnings, 'Variant B VariantB.css uses lengths outside the design system: 18px (nearest --space-4 16px); `apply ds B` replaces them with tokens'));
  assert.ok(!has(derived.warnings, 'Variant A'));
  // Without spacing or type tokens there is no scale to hold lengths to.
  assert.deepEqual(run((s, out) => fs.appendFileSync(path.join(out, 'VariantB.css'), '.b{padding:18px}\n')).warnings, []);
});

test('fonts are read from declarations, custom properties and inline styles', () => {
  assert.deepEqual(declaredFonts(`a{font-family:'Newsreader',Georgia,serif} :root{--font-body: "Figtree", sans-serif; --font-size: 14px; --font-weight: bold}
    b{font-family:var(--font-body)} c{font-family:system-ui} <p style={{ fontFamily: 'IBM Plex Mono, monospace' }}/>`), ['Newsreader', 'Figtree', 'IBM Plex Mono']);
});

test('the CLI exits non-zero on errors and passes a real recorded run', () => {
  const broken = project(s => { delete s.recommendation; });
  assert.throws(() => execFileSync(process.execPath, [path.join(here, 'delivery-check.mjs'), broken], { stdio: 'pipe' }), e => e.status === 1 && String(e.stdout).includes('delivery check failed'));
  const harbor = path.join(here, '../website/content/evidence/harbor/variant-output');
  assert.match(execFileSync(process.execPath, [path.join(here, 'delivery-check.mjs'), harbor], { encoding: 'utf8' }), /delivery check passed for A\/B\/C/);
});

test('a skill-generated system keeps primitives out of product code; a brand file is not held to it', () => {
  const system = ':root{--p-clay-600:#944329;--color-accent:var(--p-clay-600)}\n';
  const derived = run((s, out) => { fs.writeFileSync(path.join(out, 'design-system.css'), system); s.designSystem = { confirmed: true, file: 'variant-output/design-system.css', source: 'B' }; fs.appendFileSync(path.join(out, 'VariantB.css'), '.x{color:var(--p-clay-600);background:var(--color-accent)}\n'); });
  assert.ok(has(derived.warnings, 'Variant B VariantB.css uses primitive tokens --p-clay-600; use the semantic token that names their role'));
  const brand = run((s, out) => fs.appendFileSync(path.join(out, 'VariantB.css'), '.x{color:var(--p-clay-600)}\n'));
  assert.ok(!has(brand.warnings, 'primitive tokens'));
});
