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
export type JumpEntry = { name: string; href: string; n: number; note: string };
export type JumpSection = JumpEntry & { tags: JumpEntry[] };
// `item` is the section, `tag` one of its tags; -1 is none. `out` says the section's second ring is open.
export type Aim = { item: number; tag: number; out: boolean };
export const noAim: Aim = { item: -1, tag: -1, out: false };
export type Size = { radius: number; hub: number; ring: [number, number]; band: [number, number]; font: number };
export type Cell = { from: number; to: number };

export const TAU = Math.PI * 2;
export const gap = 6;
export const wrap = (a: number) => a - TAU * Math.round(a / TAU);

// The wheel fits the smaller side of the window with 8px to spare, up to 448px across.
export function sizeFor(width: number, height: number): Size {
  const radius = Math.floor(Math.min(224, (Math.min(width, height) - 16) / 2)), thick = radius < 200 ? 36 : 40, outer = radius - thick - gap, hub = Math.round(outer * .46);
  return { radius, hub, ring: [hub + gap, outer], band: [outer + gap, radius], font: radius < 200 ? 13 : 14 };
}
// Beside the button that was pressed, moved in until the whole wheel is on screen. Without a button: the middle.
export function placeFor(width: number, height: number, radius: number, near?: { x: number; y: number }) {
  const fit = (v: number, side: number) => Math.min(Math.max(v, radius + 8), Math.max(side - radius - 8, side / 2));
  return near ? { x: fit(near.x - radius - 32, width), y: fit(near.y, height) } : { x: width / 2, y: height / 2 };
}

export const middle = (i: number, count: number) => (i * TAU) / count;
// The second ring: one cell per tag, as wide as its label needs (`widths`), side by side and centred on the section.
export function fan(center: number, widths: number[], radius: number): Cell[] {
  const wide = widths.map(w => Math.max(44, w + 24) + gap), total = wide.reduce((a, b) => a + b, 0), scale = Math.min(1, (TAU * radius) / total) / radius;
  let at = center - (total * scale) / 2;
  return wide.map(w => { const from = at; at += w * scale; return { from, to: at }; });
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
// The line a label sits on, always read left to right: below the centre it runs the other way round.
export function labelArc(center: number, radius: number, font: number) {
  const under = Math.cos(center) < -.01, r = radius + (under ? .35 : -.35) * font, half = Math.PI * .45;
  return `M${xy(center + (under ? half : -half), r)}A${r} ${r} 0 0 ${under ? 0 : 1} ${xy(center + (under ? -half : half), r)}`;
}
