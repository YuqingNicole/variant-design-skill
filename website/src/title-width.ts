// How wide a browser title is and what it carries, apart from page-meta.ts: that file also reads the Chinese work titles (12 KB gzip),
// which the guides, the docs and the collections index have no use for.
import { clip } from './card-text';
// Result pages measure titles and descriptions by width: a Chinese character takes the room of two Latin ones.
export const titleMax = 60, descriptionMax = 155;
const wide = (c: string) => c > '\u2e7f' ? 2 : 1;
export const width = (text: string) => [...text].reduce((n, c) => n + wide(c), 0);
export const fit = (text: string, max: number) => { if (width(text) <= max) return text; let n = 0, i = 0; for (const c of text) { if ((n += wide(c)) >= max) break; i += c.length; } return clip(text + '  ', i + 1); };
// The site's name closes a title only where it fits; the search engine shows the site name beside the result anyway.
export const branded = (title: string) => width(title) + 17 > titleMax ? title : `${title} — Variant Design`;
