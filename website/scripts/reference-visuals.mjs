// Measure the same local still as the detail page. No remote reads or media export.
import path from 'node:path';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { importTs } from './ts-module.mjs';
import { localise, coversDir } from './covers.mjs';
import { readLibrary } from './inspiration-split.mjs';
const { pictureFor } = await importTs(fileURLToPath(new URL('../src/cover-picture.ts', import.meta.url)));
const { diagramOf } = await importTs(fileURLToPath(new URL('../src/platform-video.ts', import.meta.url)));

export function describe(rgb, w, h) {
  const buckets = new Map(), bands = [0,0,0], luminance = [];
  let colour = 0;
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const i=y*w+x, r=rgb[3*i], g=rgb[3*i+1], b=rgb[3*i+2];
    const key=(r>>5)*64+(g>>5)*8+(b>>5);
    const bin=buckets.get(key) ?? [0,0,0,0];
    bin[0]++; bin[1]+=r; bin[2]+=g; bin[3]+=b;
    buckets.set(key,bin);
    colour += Math.max(r,g,b)-Math.min(r,g,b);
    const l=0.2126*r+0.7152*g+0.0722*b;
    luminance.push(l);
    const change = Math.max(x ? Math.abs(l-luminance[i-1]) : 0, y ? Math.abs(l-luminance[i-w]) : 0);
    if (change>24) bands[Math.floor(3*y/h)]++;
  }
  const n=w*h, total=bands.reduce((a,b)=>a+b,0);
  const palette=[...buckets.values()].sort(([a],[b])=>b-a).slice(0,4).map(([count,...channels])=>({
    hex:'#'+channels.map(v=>Math.round(v/count).toString(16).padStart(2,'0')).join(''), percent:Math.round(count*1000/n)/10
  }));
  return { palette, meanLuma:Math.round(luminance.reduce((a,b)=>a+b,0)/n), meanChroma:Math.round(colour/n),
    edgePercent:Math.round(total*1000/n)/10, edgeSharesTopMiddleBottom:bands.map(v=>total ? Math.round(v*100/total) : 0) };
}

// `cover` is the address of our copy, set only when its files are here; skill-library.mjs turns it into a link.
export async function measurePreviews(allowed) {
  const {items,media,previews}=localise(readLibrary()), values=new Map();
  for (const item of items) {
    const {id,video}=item;
    if (!allowed.has(id) || item.source!=='link-only') continue;
    const preview=previews[id], post=media[id];
    if (video && diagramOf(video)) { values.set(id,{kind:'diagram'}); continue; }
    const src=video?.cover ?? pictureFor(item,post,preview).src;
    if (!/^\/covers\/[\w-]+$/.test(src)) continue;
    const file=path.join(coversDir,path.basename(src)+'-360.webp');
    const kind=post?.video || video ? 'video-poster' : post || item.portfolio ? 'artwork-preview'
      : preview?.capture ? 'site-capture' : 'share-card';
    try {
      const still=sharp(file);
      const {width,height}=await still.metadata();
      const {data,info}=await still.resize(96,96,{fit:'inside'}).flatten({background:'#fff'}).toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
      values.set(id,{cover:src,kind,width,height,...describe(data,info.width,info.height)});
    } catch { console.warn('Preview measurements unavailable for '+id); }
  }
  return values;
}
