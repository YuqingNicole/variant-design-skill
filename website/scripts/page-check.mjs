// What every indexable prerendered page must hold (docs/research/2026-12-27-seo-pages-batch-1.md): its h1 is its first heading, each
// reference picture has alt text, and its structured data has the fields its schema.org type needs. The prerender stops the
// build on any problem, and the tests run the same check on what renderSite returns.
const text = v => typeof v === 'string' && v.trim().length > 0, date = v => /^\d{4}-\d{2}-\d{2}$/.test(v ?? ''), url = v => /^https?:\/\/\S+$/.test(v ?? '');
const count = v => Number.isInteger(v) && v >= 0, language = v => [v].flat().length > 0 && [v].flat().every(l => l === 'en' || l === 'zh-CN'), id = v => url(v?.['@id']);
const organization = v => v?.['@type'] === 'Organization' && text(v.name) && url(v.url);
const list = type => v => Array.isArray(v) && v.length > 0 && v.every(x => x?.['@type'] === type);
// One entry per type this site emits; a type without one is a problem, so a new type gets its rules here first.
const types = {
  WebSite: { name: text, url, description: text, inLanguage: language },
  BreadcrumbList: { itemListElement: list('ListItem') },
  ItemList: { itemListElement: list('ListItem'), numberOfItems: count },
  ListItem: { position: count, name: text },
  CollectionPage: { name: text, url, inLanguage: language, mainEntity: v => v?.['@type'] === 'ItemList' },
  CreativeWork: { name: text, description: text, url },
  Article: { headline: v => text(v) && v.length <= 110, description: text, url, inLanguage: language, datePublished: date, dateModified: date, author: organization, publisher: organization },
  Organization: { name: text, url },
  HowTo: { name: text, url, inLanguage: language, step: list('HowToStep') },
  HowToStep: { position: count, name: text, text, url },
  HowToSupply: { name: text },
  FAQPage: { mainEntity: list('Question') }, Question: { name: text, acceptedAnswer: v => v?.['@type'] === 'Answer' }, Answer: { text },
  SoftwareSourceCode: { name: text, description: text, codeRepository: url, url, license: url },
};
export function schemaProblems(data) {
  if (data?.['@context'] !== 'https://schema.org') return ['no schema.org @context'];
  const problems = [];
  const visit = (node, at) => {
    if (Array.isArray(node)) return node.forEach((n, i) => visit(n, `${at}[${i}]`));
    if (!node || typeof node !== 'object') return;
    const type = node['@type'];
    if (type) {
      if (!Object.hasOwn(types, type)) problems.push(`${at}: no rules for ${type}`);
      else for (const [key, ok] of Object.entries(types[type])) if (!ok(node[key])) problems.push(`${at} ${type}.${key} is ${node[key] === undefined ? 'missing' : 'invalid'}`);
      // Positions count from 1, a list says how many it holds, and dates run forward.
      const items = node.itemListElement ?? (type === 'HowTo' ? node.step : null);
      if (Array.isArray(items) && items.some((x, i) => x.position !== i + 1)) problems.push(`${at} ${type}: positions are not 1..${items.length}`);
      if (type === 'ItemList' && node.numberOfItems !== node.itemListElement?.length) problems.push(`${at} ItemList.numberOfItems is not its length`);
      if ((type === 'ItemList' || type === 'BreadcrumbList') && Array.isArray(items) && items.some(x => !url(x.url ?? x.item))) problems.push(`${at} ${type}: an item has no address`);
      if (type === 'Article' && node.dateModified < node.datePublished) problems.push(`${at} Article.dateModified is before datePublished`);
    }
    for (const [key, value] of Object.entries(node)) if (key !== '@context') visit(value, type ? `${at}.${key}` : key);
  };
  if (!data['@type'] && !Array.isArray(data['@graph'])) problems.push('neither @type nor @graph');
  visit(data, 'root');
  return problems;
}
export const structuredData = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
export const pageTypes = html => structuredData(html).flatMap(d => (d['@graph'] ?? [d]).map(n => n['@type']));
// The pictures of references carry these classes or sit in these frames; logos, avatars and other decoration keep alt="".
const pictures = html => [...html.matchAll(/<img\b[^>]*>/g)].filter(m => /class="insp-vcard-media"/.test(m[0]) || /(?:insp-thumb-media"[^>]*>(?:(?!<\/div><\/a>|<\/li>)[\s\S]){0,1500}|insp-shot">|yt-embed-frame"[^>]*>(?:<(?:a|button)\b[^>]*>)?)$/.test(html.slice(Math.max(0, m.index - 2000), m.index))).map(m => m[0]);
export const pictureAlts = html => pictures(html).map(tag => /\balt="([^"]*)"/.exec(tag)?.[1] ?? '');
export function pageProblems(html) {
  const problems = [], first = /<h([1-6])\b/.exec(html);
  if (first?.[1] !== '1') problems.push(`the first heading is ${first ? `an h${first[1]}` : 'missing'}, not the h1`);
  const empty = pictureAlts(html).filter(a => !a.trim()).length; if (empty) problems.push(`${empty} reference pictures have no alt text`);
  for (const data of structuredData(html)) problems.push(...schemaProblems(data));
  return problems;
}
