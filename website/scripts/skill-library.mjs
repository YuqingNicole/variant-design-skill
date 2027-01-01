// Only public, link-only editorial text and aggregate measurements. Do not serialize whole records, artwork,
// submissions, private videos or draft translations, even on preview deployments.
import { measurePreviews } from './reference-visuals.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
import { facetsModule, readFacets } from './reference-facets.mjs';
const src = file => importTs(fileURLToPath(new URL('../src/' + file, import.meta.url)));
const { reading, shareable } = await src('library-note.ts'), { sectionOf } = await src('inspiration-sections.ts'), { visibleCollections } = await src('collections.ts');
const site = 'https://variantdesign.xyz', reserved = ['index', 'collections'];
// Our own copy of a cover (docs/covers.md), never the address at its source: a picture without a copy has no link here.
const ownCover = ({ cover, kind }) => /^\/covers\/[\w-]+$/.test(cover ?? '') ? { url: `${site}${cover}-1280.webp`, kind } : undefined;

function labels(facet, locale) {
  if (facet?.status !== 'reviewed') return [];
  return Object.entries(facetsModule.facetVocabulary).flatMap(([key, vocabulary]) =>
    [facet[key]].flat().flatMap(code => vocabulary[code]?.[locale] ?? []));
}

// The same reviewed values as codes, which are the same in both languages (reference-facets.ts). Empty facets are left out.
function codes(facet, item) {
  const set = facet?.status === 'reviewed' ? Object.keys(facetsModule.facetVocabulary).filter(key => [facet[key]].flat().some(Boolean)) : [];
  return { section: sectionOf(item), ...Object.fromEntries(set.map(key => [key, facet[key]])) };
}

// The collection pages production shows in this language, with only the members that have a file here.
function collectionList(references, locale, facets) {
  return visibleCollections(facets, references.filter(item => shareable(item, locale)), false).map(c => ({ slug: c.slug, name: c.title[locale], intro: c.intro[locale],
    criteria: c.criteria[locale], page: `${site}${locale === 'zh' ? '/zh' : ''}/collections/${c.slug}`, count: c.items.length, items: c.items }));
}

export function libraryFiles(references, locale, facets = readFacets(), visuals = new Map()) {
  const files = new Map(), items = [];
  for (const item of references) {
    if (!shareable(item, locale)) continue;
    const { id, name, publisher, url, checkedAt } = item;
    if (!/^[a-zA-Z0-9][\w-]{0,127}$/.test(id) || reserved.includes(id) || files.has(id)) throw new Error('Invalid library id: ' + id);
    const note = reading(item, locale), tags = [item.tag, ...labels(facets[id], locale)];
    const { cover, ...visual } = visuals.get(id) ?? { kind:'unavailable' };
    const facetCodes = codes(facets[id], item);
    const {meanLuma, meanChroma, edgePercent} = visual;
    const analysis = item.analysis;
    const observations = analysis?.measured?.[locale] ? { structure:analysis.structure?.[locale],
      measured:analysis.measured[locale], checkedAt:analysis.checkedAt } : undefined;
    files.set(id, { version: 1, locale, id, name, publisher, url, checkedAt, ...note, tags, codes: facetCodes, cover: ownCover({ cover, kind: visual.kind }), visual, observations, source: 'link-only' });
    items.push({ id, name, publisher, url, checkedAt, tags, codes: facetCodes, signals:meanLuma===undefined ? undefined : {meanLuma,meanChroma,edgePercent}, application: note.application, summary: (note.technique || note.idea).slice(0, 140) });
  }
  // Additions to version 1 only: installed skills read these files and ignore fields they do not know.
  files.set('index', { version: 1, locale, items });
  files.set('collections', { version: 1, locale, items: collectionList(references, locale, facets) });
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
