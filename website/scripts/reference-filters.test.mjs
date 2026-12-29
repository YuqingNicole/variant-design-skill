import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
import { readLibrary, splitReferences, searchFilters } from './inspiration-split.mjs';
const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src');
const f = await importTs(path.join(src, 'reference-filters.ts')), match = { ...await importTs(path.join(src, 'filter-match.ts')), ...await importTs(path.join(src, 'filter-counts.ts')) };
const facets = await importTs(path.join(src, 'reference-facets.ts')), { sectionOf, pageOf } = await importTs(path.join(src, 'inspiration-sections.ts'));
const reviewed = over => ({ status: 'reviewed', reviewedAt: '2026-12-12', reviewedBy: 'agent', industry: null, medium: 'website', pageTypes: [], patterns: [], components: [], techniques: [], styles: [], ...over });

test('every style value sits in exactly one of the three style groups', () => {
  const grouped = Object.values(facets.styleGroups).flat();
  assert.deepEqual([...grouped].sort(), Object.keys(facets.styles).sort());
  assert.equal(new Set(grouped).size, grouped.length);
});

test('styles allow three values per group, never dark and light together', () => {
  assert.deepEqual(facets.facetProblems('a', reviewed({ styles: ['minimal', 'playful', 'retro', 'dark', 'warm', 'photographic'] })), []);
  assert.deepEqual(facets.facetProblems('a', reviewed({ styles: ['minimal', 'playful', 'retro', 'editorial'] })), ['a: styles has more than 3 aesthetic values']);
  assert.deepEqual(facets.facetProblems('a', reviewed({ styles: ['dark', 'light'] })), ['a: styles is both dark and light']);
  assert.deepEqual(facets.facetProblems('a', reviewed({ patterns: ['pricing-table'], medium: 'typeface', styles: ['handmade'] })), []);
});

test('codes come from reviewed facets plus format, platform and the AI flag', () => {
  const site = { id: 's', kind: 'official-site' }, clip = { id: 'v', kind: 'social-post', ai: true }, shot = { id: 'p', kind: 'portfolio-post', portfolio: { platform: 'behance' } };
  assert.deepEqual(f.filterCodes(site, reviewed({ industry: 'ai', pageTypes: ['pricing'], patterns: ['pricing-table'], styles: ['light', 'minimal', 'photographic'] })),
    ['format:site', 'platform:web', 'medium:website', 'industry:ai', 'pageTypes:pricing', 'patterns:pricing-table', 'tone:light', 'aesthetic:minimal', 'imagery:photographic']);
  assert.deepEqual(f.filterCodes(clip, reviewed({ medium: 'motion-graphics' }), { video: 'x.mp4' }), ['format:video', 'platform:x', 'ai:yes', 'medium:motion-graphics']);
  assert.deepEqual(f.filterCodes({ ...clip, ai: false }, undefined, {}), ['format:image', 'platform:x']);
  assert.deepEqual(f.filterCodes(shot, { ...reviewed({ styles: ['dark'] }), status: 'draft', reviewedAt: undefined, reviewedBy: undefined }), ['format:image', 'platform:behance']);
  assert.deepEqual(f.filterCodes({ id: 'y', kind: 'platform-video', video: { platform: 'vimeo' } }, undefined), ['format:video', 'platform:vimeo']);
});

test('within a group values widen, across groups they narrow, and counts say what a choice would show', () => {
  const rows = [{ id: 1, fx: ['tone:dark', 'medium:website'] }, { id: 2, fx: ['tone:light', 'medium:website'] }, { id: 3, fx: ['tone:dark', 'medium:poster'] }, { id: 4, fx: [] }];
  const pick = chosen => rows.filter(r => match.passes(r.fx, match.byGroup(chosen))).map(r => r.id);
  assert.deepEqual(pick([]), [1, 2, 3, 4]);
  assert.deepEqual(pick(['tone:dark']), [1, 3]);
  assert.deepEqual(pick(['tone:dark', 'tone:light']), [1, 2, 3]);
  assert.deepEqual(pick(['tone:dark', 'medium:website']), [1]);
  const counts = match.filterCounts(rows, ['tone:dark']);
  assert.equal(counts.get('tone:light'), 1, 'a second tone adds the light one');
  assert.equal(counts.get('medium:website'), 1, 'website among the dark ones');
  assert.equal(counts.get('medium:poster'), 1);
});

test('the URL form is stable and ignores codes of the wrong shape or unknown to the vocabulary', () => {
  assert.deepEqual(match.parseFilters('tone:dark,medium:website,tone:dark,<script>,'), ['medium:website', 'tone:dark']);
  assert.equal(match.serializeFilters(['tone:dark', 'medium:website']), match.serializeFilters(['medium:website', 'tone:dark']));
  assert.deepEqual(f.knownFilters(['tone:constructor', 'tone:toString', 'nope:dark', 'tone:dark', 'format:video']), ['format:video', 'tone:dark']);
});

test('every Inspiration reference carries filter codes in its index row, and ⌘K lists the values with counts', () => {
  const lib = readLibrary(), split = splitReferences(lib.items, sectionOf, { ...lib });
  for (const r of split.index) { assert.ok(r.fx.includes(`format:${f.formatOf(r, lib.media[r.id])}`), r.id); assert.ok(r.fx.every(f.knownCode), r.id); }
  const values = searchFilters(split.index, pageOf);
  assert.ok(values.length > 60, `${values.length} values`);
  for (const v of values) { assert.ok(f.knownCode(v.code)); assert.ok(v.n > 0); assert.ok(v.label.zh && v.label.en && v.group.zh && v.group.en); }
  // The new values are in the index once references carry them.
  for (const code of ['tone:light', 'tone:dark', 'format:image', 'platform:x']) assert.ok(values.some(v => v.code === code), code);
});
