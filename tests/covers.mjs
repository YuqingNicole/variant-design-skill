// What the browser is given: the library with each picture's address swapped for our own copy, as the build does (website/scripts/covers.mjs).
import { localise } from '../website/scripts/covers.mjs';
import { readLibrary } from '../website/scripts/inspiration-split.mjs';
export const library = localise(readLibrary());
export const own = src => src.startsWith('/covers/');
// Mirror website/src/image-proxy.ts.
export const widths = [360, 640, 960, 1280];
export const sized = (src, w) => own(src) && !src.endsWith('.webp') ? `${src}-${w}.webp` : src;
export const coverRoute = /\/covers\/[\w.-]+\.webp$/;
// The build downloaded our files. When GitHub refused, it shows the source addresses instead (docs/covers.md) and there is nothing of ours to load.
export const downloaded = Object.values(library.media).some(m => own(m.poster));
