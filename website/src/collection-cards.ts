// What a collection page draws from its references: the note as one whole statement, the lead of each group, and the covers of the
// index. Plain functions, apart from the page so the tests share them; only the collection page's own chunk carries this file.
import { noteBlocks } from './card-text';
import { groupSize, landscape } from './feed-groups';

// Whether a stretch of text closes every quotation it opens. An apostrophe has a letter on both sides, so it is not a mark.
const closed = (text: string) => {
  if ((text.match(/"/g) ?? []).length % 2) return false;
  const singles = (text.match(/(?<![\p{L}\p{N}])'(?=\S)/gu) ?? []).length - (text.match(/(?<=\S)'(?![\p{L}\p{N}])/gu) ?? []).length;
  const curly = text.split('‘').length - (text.match(/’(?![\p{L}\p{N}])/gu) ?? []).length - 1;
  return singles <= 0 && curly <= 0 && ([['“', '”'], ['「', '」'], ['(', ')'], ['（', '）']] as const).every(([open, close]) => text.split(open).length <= text.split(close).length);
};
// A quoted line can end in a full stop while the sentence around it goes on ('"Pick a plan." in serif → …'). An opening
// word or two ('Wordless.') says nothing alone, so it keeps the sentence after it.
const sentence = (text: string) => {
  for (const end of text.matchAll(/[。！？](?=[^」”])|[。！？]$|[.!?]['"”’]?(?=\s+[^\s\p{Ll}→(+,&]|$)/gu)) { const first = text.slice(0, end.index + end[0].length); if (first.length > 12 && closed(first)) return first; }
  return text;
};
// Chinese says as much in about half the characters (as on the detail page).
export const weight = (text: string, locale: string) => text.length * (locale === 'zh' ? 2.2 : 1);
export const noteMax = 140;
// A card's note, never cut and never labelled: the idea of a three-part note, else the first sentence. Many notes walk down a page
// in steps ("dark hero → logos → pricing"); a long walk keeps the whole steps that fit, always the first one. One that is still long
// stops where a colon or semicolon ends a full statement and a list of details begins.
export function cardIdea(text: string, locale: string) {
  const whole = noteBlocks(text, locale)?.[0].body ?? sentence(text.trim());
  let note = whole;
  if (weight(whole, locale) > noteMax) {
    // An arrow inside a quotation belongs to the quoted words, so only the ones outside end a step.
    const steps = [...whole.matchAll(/\s*→/g)].map(arrow => whole.slice(0, arrow.index)).filter(closed);
    note = steps.filter(step => weight(step, locale) <= noteMax).at(-1) ?? steps[0] ?? whole;
    if (weight(note, locale) > noteMax) for (const stop of note.matchAll(/[:;](?=\s)|[：；]/gu)) { const head = note.slice(0, stop.index); if (weight(head, locale) >= 45 && closed(head)) { note = head; break; } } }
  return note.charAt(0).toUpperCase() + note.slice(1);
}

// Groups of seven, as the home feed: one work leads, large, with its note as a headline. A lead needs a wide picture and a note short
// enough to be a headline; one written in the three parts comes first.
export type Work = { id: string; text: string; size?: { width?: number; height?: number } };
export function groupWorks<T extends Work>(works: T[], locale: string): { work: T; lead: number }[] {
  const out: { work: T; lead: number }[] = []; let leads = 0;
  for (let i = 0; i < works.length; i += groupSize) {
    const group = works.slice(i, i + groupSize), can = group.filter(w => landscape(w.size) && weight(cardIdea(w.text, locale), locale) <= noteMax);
    const lead = can.find(w => noteBlocks(w.text, locale)) ?? can[0];
    if (lead) out.push({ work: lead, lead: leads++ });
    for (const work of group) if (work !== lead) out.push({ work, lead: -1 });
  }
  return out;
}

// The index's covers: each collection's first work whose picture no collection above it shows. `picture` answers with the picture's address,
// '' for a work without one and undefined while its record is not here yet; those ids come back as `missing`, to load and ask again.
export function pickCovers(list: { slug: string; items: string[] }[], picture: (id: string) => string | undefined) {
  const covers = new Map<string, string>(), used = new Set<string>(), missing: string[] = [];
  for (const c of list) for (const id of c.items) {
    const src = picture(id);
    if (src === undefined) { missing.push(id); break; }
    if (src && !used.has(src)) { used.add(src); covers.set(c.slug, id); break; }
  }
  return { covers, missing };
}
