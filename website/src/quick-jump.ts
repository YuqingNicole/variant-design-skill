// The quick-jump wheel's shapes and pointer rules (QuickJump.tsx draws them). Angles are radians clockwise from the top; lengths
// are CSS pixels from the wheel's centre. No DOM here, so node:test covers it.
//
// The interaction (a pill you press and drag, sections on an inner ring, a second ring that opens as you go outward, the count in
// the middle) and the rounded ring segment follow beUI's Volvelle, https://beui.dev/components/motion/volvelle, contributed there
// by Shashank and adapted here under its licence:
//
// MIT License. Copyright (c) 2026 Saurabh Chauhan
// Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files
// (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge,
// publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do
// so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or
// substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
// BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
// `short` stands in on the ring where the name does not fit.
export type JumpEntry = { name: string; short?: string; href: string; n: number; note: string };
export type JumpSection = JumpEntry & { tags: JumpEntry[] };
// `item` is the section, `tag` one of its tags; -1 is none. `out` says the section's second ring is open.
export type Aim = { item: number; tag: number; out: boolean };
export const noAim: Aim = { item: -1, tag: -1, out: false };
export type Size = { radius: number; hub: number; ring: [number, number]; band: [number, number]; font: number };
export type Cell = { from: number; to: number };

export const TAU = Math.PI * 2;
export const gap = 6;
export const wrap = (a: number) => a - TAU * Math.round(a / TAU);

// Clear space on every side of the open wheel, second ring included.
export const margin = 16;
// The wheel fits the smaller side of the window inside that margin, up to 496px across. The second ring is deep enough for a level
// label at three o'clock, where the ring is only as wide as it is deep.
export function sizeFor(width: number, height: number): Size {
  const radius = Math.floor(Math.min(248, Math.min(width, height) / 2 - margin)), deep = radius < 160 ? 58 : radius < 200 ? 66 : 84, outer = radius - deep - gap, hub = Math.round(outer * (radius < 200 ? .38 : .48));
  return { radius, hub, ring: [hub + gap, outer], band: [outer + gap, radius], font: radius < 200 ? 12 : 14 };
}
// Beside the button that was pressed, moved in until the whole wheel is on screen. Without a button: the middle.
export function placeFor(width: number, height: number, radius: number, near?: { x: number; y: number }) {
  const fit = (v: number, side: number) => Math.min(Math.max(v, radius + margin), Math.max(side - radius - margin, side / 2));
  return near ? { x: fit(near.x - radius - 32, width), y: fit(near.y, height) } : { x: width / 2, y: height / 2 };
}

export const middle = (i: number, count: number) => (i * TAU) / count;
// Labels are always level. A name goes on one line, else on two, else its short form; `measure` gives a text's width in pixels.
export type Label = { lines: string[]; w: number; h: number; short?: boolean };
const words = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter('zh', { granularity: 'word' }) : undefined;
// The most even break: between words, and never leaving a line empty.
export function twoLines(name: string): string[] {
  const cuts = /[a-z] /i.test(name) ? [...name.matchAll(/ /g)].map(c => c.index) : words ? [...words.segment(name)].map(c => c.index).slice(1) : [Math.ceil(name.length / 2)];
  if (!cuts.length || !/ |[\u4e00-\u9fff]/.test(name)) return [name];
  const at = cuts.reduce((a, b) => Math.abs(b - name.length / 2) < Math.abs(a - name.length / 2) ? b : a);
  return [name.slice(0, at).trim(), name.slice(at).trim()];
}
export const lineHeight = 1.2;
export function labelsOf({ name, short }: Pick<JumpEntry, 'name' | 'short'>, font: number, measure: (text: string) => number): Label[] {
  return [[name], twoLines(name), ...(short ? [[short]] : [])].map((lines, i) => ({ lines, w: Math.max(...lines.map(measure)), h: lines.length * font * lineHeight, short: i > 1 }));
}
// The first label whose level box stays inside the segment, and the distance from the centre it sits at.
export function fitLabel(cell: Cell, [inner, outer]: [number, number], labels: Label[]): { label: Label; x: number; y: number; fits: boolean } {
  const a = (cell.from + cell.to) / 2, mid = (inner + outer) / 2, put = (label: Label, r: number, fits: boolean) => ({ label, x: Math.sin(a) * r, y: -Math.cos(a) * r, fits });
  for (const label of labels) for (const off of [0, 2, -2, 4, -4, 6, -6, 8, -8, 12, -12]) {
    const at = put(label, mid + off, true);
    if ([-1, 1].every(i => [-1, 1].every(j => { const x = at.x + i * label.w / 2, y = at.y + j * label.h / 2, r = Math.hypot(x, y);
      return r <= outer - 1 && r >= inner + 1 && (Math.abs(wrap(Math.atan2(x, -y) - a)) < (cell.to - cell.from) / 2 - (gap / 2 + 2) / r); }))) return at;
  }
  return put(labels.at(-1)!, mid, false);
}
// The second ring: one cell per tag, side by side and centred on the section, each at least 44px along the ring. How wide a cell must
// be for its level label depends on where it lands, so cells start narrow and those whose label does not fit grow, a little a round.
// Short forms are used only when the full names cannot all fit.
export function fan(center: number, tags: Label[][], band: [number, number]): Cell[] {
  const full = grow(center, tags.map(labels => labels.filter(l => !l.short)), band);
  return full.every((c, i) => fitLabel(c, band, tags[i].filter(l => !l.short)).fits) ? full : grow(center, tags, band);
}
function grow(center: number, tags: Label[][], band: [number, number]): Cell[] {
  const radius = (band[0] + band[1]) / 2, wide = tags.map(() => 44 + gap), full = TAU * radius;
  for (let round = 0; ; round++) {
    const total = wide.reduce((a, b) => a + b, 0), scale = Math.min(1, full / total) / radius;
    let at = center - (total * scale) / 2;
    const cells = wide.map(w => { const from = at; at += w * scale; return { from, to: at }; }), tight = cells.flatMap((c, i) => fitLabel(c, band, tags[i]).fits ? [] : [i]);
    if (!tight.length || total >= full || round > 40) return cells;
    for (const i of tight) wide[i] = Math.min(wide[i] + 4, 130);
  }
}

// What a pointer at angle `a`, distance `r` points at. Going past the middle of a section opens its second ring; the open ring stays
// while the pointer is over it, even beside its section, and closes when the pointer comes back in. The hub points at nothing.
export function aimAt(a: number, r: number, count: number, size: Size, was: Aim, cells: Cell[]): Aim {
  if (r < size.hub) return noAim;
  if (r > size.ring[1] && was.item >= 0 && was.out && cells.length) {
    const off = cells.map(c => Math.abs(wrap(a - (c.from + c.to) / 2)) - (c.to - c.from) / 2), near = Math.min(...off);
    if (near < .12) return { item: was.item, tag: off.indexOf(near), out: true };
  }
  const item = ((Math.round((a * count) / TAU) % count) + count) % count;
  return { item, tag: -1, out: r > (size.ring[0] + size.ring[1]) / 2 };
}

// Arrow keys: left and right go round the ring the reader is on, down opens the second ring, up returns to the first.
export function aimByKey(key: string, was: Aim, tags: number[]): Aim | undefined {
  const count = tags.length, step = key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : 0, end = key === 'End';
  if (was.item < 0) return step || key === 'Home' || key === 'ArrowDown' ? { item: step < 0 ? count - 1 : 0, tag: -1, out: false } : end ? { item: count - 1, tag: -1, out: false } : undefined;
  const own = tags[was.item];
  if (was.tag < 0) return step ? { item: (was.item + step + count) % count, tag: -1, out: false } : key === 'Home' ? { item: 0, tag: -1, out: false } : end ? { item: count - 1, tag: -1, out: false }
    : key === 'ArrowDown' && own ? { item: was.item, tag: 0, out: true } : undefined;
  return step ? { ...was, tag: (was.tag + step + own) % own } : key === 'Home' ? { ...was, tag: 0 } : end ? { ...was, tag: own - 1 } : key === 'ArrowUp' ? { item: was.item, tag: -1, out: false } : undefined;
}

const xy = (a: number, r: number) => `${(Math.sin(a) * r).toFixed(2)} ${(-Math.cos(a) * r).toFixed(2)}`;
// A ring segment with rounded corners and the same gap to its neighbours at every radius.
export function piece({ from, to }: Cell, [inner, outer]: [number, number], corner = 6) {
  const i = gap / 2 / inner, o = gap / 2 / outer, ci = corner / inner, co = corner / outer, large = to - from > Math.PI ? 1 : 0;
  return `M${xy(from + o + co, outer)}A${outer} ${outer} 0 ${large} 1 ${xy(to - o - co, outer)}Q${xy(to - o, outer)} ${xy(to - o, outer - corner)}L${xy(to - i, inner + corner)}Q${xy(to - i, inner)} ${xy(to - i - ci, inner)}`
    + `A${inner} ${inner} 0 ${large} 0 ${xy(from + i + ci, inner)}Q${xy(from + i, inner)} ${xy(from + i, inner + corner)}L${xy(from + o, outer - corner)}Q${xy(from + o, outer)} ${xy(from + o + co, outer)}Z`;
}
