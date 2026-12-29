// Only public, link-only editorial text and aggregate measurements. Do not serialize whole records, artwork,
// submissions, private videos or draft translations, even on preview deployments.
import { measurePreviews } from './reference-visuals.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
import { facetsModule, readFacets } from './reference-facets.mjs';
const { reading, shareable } = await importTs(fileURLToPath(new URL('../src/library-note.ts', import.meta.url)));

function labels(facet, locale) {
  if (facet?.status !== 'reviewed') return [];
  return Object.entries(facetsModule.facetVocabulary).flatMap(([key, vocabulary]) =>
    [facet[key]].flat().flatMap(code => vocabulary[code]?.[locale] ?? []));
}

export function libraryFiles(references, locale, facets = readFacets(), visuals = new Map()) {
  const files = new Map(), items = [];
  for (const item of references) {
    if (!shareable(item, locale)) continue;
    const { id, name, publisher, url, checkedAt } = item;
    if (!/^[a-zA-Z0-9][\w-]{0,127}$/.test(id) || id === 'index' || files.has(id)) throw new Error('Invalid library id: ' + id);
    const note = reading(item, locale), tags = [item.tag, ...labels(facets[id], locale)];
    const visual = visuals.get(id) ?? { kind:'unavailable' };
    const {meanLuma, meanChroma, edgePercent} = visual;
    const analysis = item.analysis;
    const observations = analysis?.measured?.[locale] ? { structure:analysis.structure?.[locale],
      measured:analysis.measured[locale], checkedAt:analysis.checkedAt } : undefined;
    files.set(id, { version: 1, locale, id, name, publisher, url, checkedAt, ...note, tags, visual, observations, source: 'link-only' });
    items.push({ id, name, tags, signals:meanLuma===undefined ? undefined : {meanLuma,meanChroma,edgePercent}, application: note.application, summary: (note.technique || note.idea).slice(0, 140) });
  }
  files.set('index', { version: 1, locale, items });
  return files;
}

export async function writeLibrary(dist, references) {
  const allowed = new Set(references.filter(r=>shareable(r,'zh') || shareable(r,'en')).map(r=>r.id));
  const visuals = await measurePreviews(allowed);
  for (const locale of ['zh','en']) {
    const dir = path.join(dist, 'library/v1', locale);
    fs.mkdirSync(dir, { recursive: true });
    for (const [id, data] of libraryFiles(references, locale, readFacets(), visuals)) fs.writeFileSync(path.join(dir, id + '.json'), JSON.stringify(data) + '\n');
  }
}
