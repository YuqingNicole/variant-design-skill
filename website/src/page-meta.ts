// Browser titles and meta descriptions, one source for the prerender (scripts/prerender.mjs) and the client, so a page's tab never
// changes its name once the script runs. The home fetches this module only when a detail opens (InspirationPage.tsx), so it does
// not count in the home's script; a picture's alt text, which the home draws, is coverAlt in card-text.ts.
import { cardNote, clip } from './card-text';
import { sectionById, sectionOf } from './inspiration-sections';
import { titleOf } from './title-zh';
type Lang = 'zh' | 'en';
type Copy = { zh: string; en: string };
type Item = { id?: string; name: string; category: string; tag: string; kind?: string; focus: Copy; application: Copy };
// Result pages measure titles and descriptions by width: a Chinese character takes the room of two Latin ones.
export const titleMax = 60, descriptionMax = 155;
const wide = (c: string) => c > '\u2e7f' ? 2 : 1;
export const width = (text: string) => [...text].reduce((n, c) => n + wide(c), 0);
const fit = (text: string, max: number) => { if (width(text) <= max) return text; let n = 0, i = 0; for (const c of text) { if ((n += wide(c)) >= max) break; i += c.length; } return clip(text + '  ', i + 1); };
// The site's name closes a title only where it fits; the search engine shows the site name beside the result anyway.
export const branded = (title: string) => width(title) + 17 > titleMax ? title : `${title} — Variant Design`;
// Whole sentences where they fill at least half the room, else a cut at a word.
export const describe = (text: string) => { const cut = fit(text, descriptionMax); if (cut === text) return text; const whole = /^.*(?:[。！？]|[.!?](?=\s))/su.exec(cut)?.[0] ?? ''; return width(whole) * 2 > descriptionMax ? whole : cut; };
const workOf = (item: Item, lang: Lang) => sectionById(sectionOf(item))!.work[lang];
// "Linear — Website design inspiration and notes". A long name takes a shorter ending, and only then is cut.
export function detailTitle(item: Omit<Item, 'focus' | 'application'>, lang: Lang) {
  const name = titleOf(item, lang), work = workOf(item as Item, lang), ends = lang === 'en' ? [' inspiration and notes', ' inspiration', ''] : ['灵感与笔记', '灵感'];
  const end = ' — ' + work + (ends.find(e => width(name + work + e) + 3 <= titleMax) ?? ends.at(-1));
  return fit(name, titleMax - width(end)) + end;
}
export const detailDescription = (item: Item, lang: Lang) => { const en = lang === 'en', end = en ? '.' : '。', stop = (v: string) => /[.。！？!?…]$/.test(v) ? v : v + end;
  const base = stop(titleOf(item, lang) + (en ? ': ' : '：') + cardNote(item.focus[lang])), full = `${base}${en ? ' Use it for: ' : '用在'}${stop(item.application[lang])}`;
  // The use is cut only where a readable part of it still fits.
  return width(base) + 45 > descriptionMax && width(full) > descriptionMax ? fit(base, descriptionMax) : fit(full, descriptionMax); };
export const sectionTitle = (section: { title: Copy }, count: number, lang: Lang) => branded(section.title[lang] + (lang === 'en' ? ` (${count})` : `（${count}）`));
