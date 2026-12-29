// Only public, link-only editorial text. Do not serialize whole records, artwork,
// submissions, private videos or draft translations, even on preview deployments.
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

export function libraryFiles(references, locale, facets = readFacets()) {
  const files = new Map(), items = [];
  for (const item of references) {
    if (!shareable(item, locale)) continue;
    const { id, name, publisher, url, checkedAt } = item;
    if (!/^[a-zA-Z0-9][\w-]{0,127}$/.test(id) || id === 'index' || files.has(id)) throw new Error('Invalid library id: ' + id);
    const note = reading(item, locale), tags = [item.tag, ...labels(facets[id], locale)];
    files.set(id, { version: 1, locale, id, name, publisher, url, checkedAt, ...note, tags, source: 'link-only' });
    items.push({ id, name, tags, application: note.application, summary: (note.technique || note.idea).slice(0, 140) });
  }
  files.set('index', { version: 1, locale, items });
  return files;
}

export function writeLibrary(dist, references) {
  for (const locale of ['zh','en']) {
    const dir = path.join(dist, 'library/v1', locale);
    fs.mkdirSync(dir, { recursive: true });
    for (const [id, data] of libraryFiles(references, locale)) fs.writeFileSync(path.join(dir, id + '.json'), JSON.stringify(data) + '\n');
  }
}
