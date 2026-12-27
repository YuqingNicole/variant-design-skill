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

// How a grid is hung: every row fills its width and its pictures share one frame, so the pictures and the titles under them each keep
// one line across the row. `rowSizes` never leaves a short last row: the works left over make wider rows, which come first when the
// columns are three (a lead, then two, then three) and last when they are two (a phone ends on one full-width work).
export function rowSizes(n: number, columns: 2 | 3): number[] {
  if (n < 1) return [];
  if (columns === 2) return [...Array(Math.floor(n / 2)).fill(2), ...(n % 2 ? [1] : [])];
  if (n === 1) return [1];
  const wide = [0, 2, 1][n % 3];
  return [...Array(wide).fill(2), ...Array((n - wide * 2) / 3).fill(3)];
}
// The frame of a row, from its pictures' shapes (width / height; undefined when a work has no known size). A frame may trim a sliver
// off a picture: 8% of its width, where headlines sit, or 20% of its height. One that would lose more is shown whole on a mat. The
// frame that trims and mats the least wins; a picture left small on its mat counts most. A note set in place of a picture needs some height, so its row is never flatter than `flattest`.
export const trims = { width: .08, height: .2 };
const frames = [1200 / 630, 16 / 9, 1.6, 1.5, 4 / 3, 1.25];
export const matted = (shape: number, frame: number) => shape > frame ? 1 - frame / shape > trims.width + .001 : 1 - shape / frame > trims.height + .001;
export function rowFrame(shapes: (number | undefined)[], flattest = Infinity): number {
  const known = shapes.filter(s => s !== undefined);
  const cost = (frame: number) => known.reduce((sum, s) => { const lost = 1 - Math.min(s / frame, frame / s); return sum + (matted(s, frame) ? .1 + 3 * lost ** 2 : lost); }, 0);
  const open = frames.filter(f => f <= flattest);
  return known.length ? open.reduce((best, f) => cost(f) < cost(best) - 1e-9 ? f : best) : open[0];
}
// Where each work hangs with three columns and with two: how many share its row, the row's frame, and whether it is matted in it. Leads
// stand alone and split the works into runs.
export type Hung = { of: number; frame: number; mat: boolean };
type Shaped = { shape?: number; lead?: boolean; bare?: boolean };
export function hang(works: Shaped[], columns: 2 | 3): (Hung | undefined)[] {
  const out: (Hung | undefined)[] = [];
  for (let i = 0; i < works.length;) {
    if (works[i].lead) { out.push(undefined); i++; continue; }
    let end = i; while (end < works.length && !works[end].lead) end++;
    for (const of of rowSizes(end - i, columns)) {
      const row = works.slice(i, i + of), note = row.some(w => w.bare), frame = rowFrame(row.map(w => w.shape), note ? (columns === 2 ? 1.25 : 1.5) : Infinity);
      // A long note makes its row taller than the frame (collections.css), so a picture beside one is always whole.
      for (const w of row) out.push({ of, frame, mat: w.shape !== undefined && (note || matted(w.shape, frame)) });
      i += of;
    }
  }
  return out;
}

// The index's covers. A collection's own `cover` (collections.ts, chosen by eye) comes first; any other collection shows its first work
// whose picture is not taken, so no picture appears twice. `picture` answers with the picture's address, '' for a work without one and
// undefined while its record is not here yet; those ids come back as `missing`, to load and ask again.
export function pickCovers(list: { slug: string; items: string[]; cover?: string }[], picture: (id: string) => string | undefined) {
  const covers = new Map<string, string>(), used = new Set<string>(), missing: string[] = [];
  const take = (slug: string, id: string) => { const src = picture(id); if (src === undefined) { missing.push(id); return true; } if (!src || used.has(src)) return false; used.add(src); covers.set(slug, id); return true; };
  const settled = new Set(list.filter(c => c.cover && c.items.includes(c.cover) && take(c.slug, c.cover)).map(c => c.slug));
  for (const c of list) if (!settled.has(c.slug)) c.items.some(id => take(c.slug, id));
  return { covers, missing };
}
