import * as data from 'virtual:inspiration/videos';
import './videos-section';
import { setOwn } from './quick-jump-own';
import type { extendLibrary } from './reference-library';
// Everything the owner's Videos need, in one chunk fetched after the owner check (owner.ts): the records and the words around them.
// `extra` put back into `list` at the places it had before it was taken out (`at`, in ascending order).
const merge = <T>(list: readonly T[], extra: readonly T[]): T[] => { const out = [...list]; extra.forEach((x, i) => out.splice(data.at[i], 0, x)); return out; };
export { VideosEmpty } from './VideosEmpty';
export const { memberships, collectionIndex } = data, any = data.items.length > 0;
export const withDocs = (docs: typeof data.docs) => merge(docs, data.docs);
// Signing in as the owner adds the records to the library and the wheel, signing out takes them away again. A page without the library passes none.
export const show = (on: boolean, extend?: typeof extendLibrary) => { setOwn(on ? data.jump : undefined); extend?.(on ? rows => merge(rows, data.index) : rows => rows, data, on); };
