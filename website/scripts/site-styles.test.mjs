import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const dir = new URL('../src/', import.meta.url), read = f => fs.readFileSync(new URL(f, dir), 'utf8');
const modules = fs.readdirSync(dir).filter(f => /\.tsx?$/.test(f));
const cssImports = f => [...read(f).matchAll(/^import ['"]\.\/(.+\.css)['"];?$/gm)].map(m => m[1]);
const shared = new Set([...read('site-styles.ts').matchAll(/^import "\.\/(.+\.css)";$/gm)].map(m => m[1]));
const sheets = fs.readdirSync(dir).filter(f => f.endsWith('.css'));
const layerOf = f => read(f).match(/^@layer (\w+) \{/m)?.[1];
// The pages main.tsx loads on demand that bring their own sheets, and the components only they use.
const labModules = ['App.tsx', 'LandingIntroduction.tsx', 'DirectionStage.tsx', 'GuidedDemo.tsx', 'CapabilityShowcase.tsx', 'ShowcasePage.tsx',
  'ExpressiveDirections.tsx', 'PaperLanding.tsx', 'pricing.tsx', 'LandingCanvas.tsx'];

// The collection pages bring their own sheet with their chunk too; it styles public pages, so it stays in the page layer.
const collectionSheet = 'collections.css', collectionModule = 'CollectionParts.tsx';
// So do the docs and guides, the submission form, the quick-jump wheel, which loads when it first opens, and the card about optional counts, which loads once the page is idle.
const onDemand = { 'material.css': 'MaterialTools.tsx', [collectionSheet]: collectionModule, 'quick-jump.css': 'QuickJump.tsx', 'choice-card.css': 'ChoiceCard.tsx', 'manual.css': 'Manual.tsx', 'submit.css': 'SubmissionFlow.tsx' };

test('index.html declares the cascade layers before any stylesheet', () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<style>@layer base, site, lab, page, motion;<\/style>/);
  assert.ok(html.indexOf('@layer base') < html.indexOf('<script type="module"'));
});

test('shared sheets sit in base, site or page; every other sheet is a route sheet in lab', () => {
  for (const f of sheets) {
    if (f === 'newsreader.css') { assert.ok(shared.has(f)); assert.doesNotMatch(read(f).replace(/@font-face\{[^}]*\}/g, '').replace(/\/\*[\s\S]*?\*\//g, ''), /\{/, f); continue; }
    if (onDemand[f]) { assert.equal(layerOf(f), 'page'); assert.ok(!shared.has(f)); continue; }
    // How things move and answer lives in one sheet, in the last layer, so no page sheet overrides a press or a reduced-motion rule.
    if (f === 'motion.css') { assert.ok(shared.has(f)); assert.equal(layerOf(f), 'motion'); continue; }
    assert.ok(shared.has(f) ? ['base', 'site', 'page'].includes(layerOf(f)) : layerOf(f) === 'lab', `${f}: layer ${layerOf(f)}, ${shared.has(f) ? 'shared' : 'route sheet'}`);
  }
});

test('route sheets are imported only by the Lab, About and Pricing modules, which nothing public imports', () => {
  // A route sheet in a shared module would ship to every page again; a shared sheet left out of site-styles.ts would arrive late.
  const wrong = modules.filter(f => f !== 'site-styles.ts').flatMap(f => cssImports(f).filter(c => !shared.has(c) && !labModules.includes(f) && onDemand[c] !== f).map(c => `${f}: ${c}`));
  assert.deepEqual(wrong, []);
  const lab = labModules.map(f => f.replace(/\.tsx$/, ''));
  const leaks = modules.filter(f => !labModules.includes(f) && f !== 'ssr-pages.tsx' && f !== 'main.tsx')
    .flatMap(f => [...read(f).matchAll(/^import (?!type )[^;]*from ['"]\.\/([\w-]+)['"]/gm)].filter(m => lab.includes(m[1])).map(m => `${f}: ${m[1]}`));
  assert.deepEqual(leaks, []);
  // main.tsx reaches them only through import(), so they stay out of the entry chunk.
  for (const m of [...lab, 'CollectionPage', 'CollectionsIndex', 'CollectionParts']) assert.doesNotMatch(read('main.tsx'), new RegExp(`^import [^;]*from ['"]\\./${m}['"]`, 'm'), m);
  for (const f of modules) assert.doesNotMatch(read(f), /^import (?!type )[^;]*from ['"]\.\/(QuickJump|ChoiceCard)['"]/m, f);
});

test('the Lab sheets the workbench and About page load keep their old relative order', () => {
  // Inside the lab layer the cascade follows load order, so these modules name their sheets in the order the single bundle had.
  const order = ['direction-stage.css', 'landing-introduction.css', 'styles.css', 'guided-demo.css', 'workbench-theme.css', 'capability-showcase.css', 'paper-landing.css'];
  for (const f of ['App.tsx', 'PaperLanding.tsx']) { const own = cssImports(f).filter(c => order.includes(c)); assert.deepEqual(own, [...own].sort((a, b) => order.indexOf(a) - order.indexOf(b)), f); }
});

test('motion.css uses the shared durations: no other number of milliseconds but the 60 of a press and the page change', () => {
  const css = read('motion.css').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.deepEqual([...new Set(css.match(/(?<![\w.-])\d*\.?\d+m?s\b/g))].sort(), ['50ms', '60ms', '70ms']);
});

test('rules written to outrank the page sheets live in the page layer', () => {
  // `html body …` only exists to beat a page sheet's rule by specificity; from base or site it loses to that rule whatever
  // its specificity (layer order decides first), as the phone header rule from review H1 did before it moved.
  const early = [...shared].filter(f => ['base', 'site'].includes(layerOf(f)));
  const wrong = early.flatMap(f => { const css = read(f).replace(/\/\*[\s\S]*?\*\//g, ''), page = css.indexOf('@layer page');
    return [...css.matchAll(/html body[^{]*\{/g)].filter(m => page < 0 || m.index < page).map(m => `${f}: ${m[0].slice(0, 60)}`); });
  assert.deepEqual(wrong, []);
});
