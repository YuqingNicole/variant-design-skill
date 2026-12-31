// The site's pictures are our own files (public/covers, downloaded from the media repository by scripts/covers.mjs), so no image service or quota stands between a
// card and its cover, and they load where the source host does not (pbs.twimg.com in mainland China). The build swaps each remote
// address for a local one, `/covers/<id>-<hash>`, when the files exist (scripts/inspiration-split.mjs); `sized` picks the width.
// An address with no file of ours stays remote and loads from its source as it is.
export const own=(src:string)=>src.startsWith('/covers/');
const widths=[360,640,960,1280] as const;
export const sized=(src:string,w:typeof widths[number])=>own(src)&&!src.endsWith('.webp')?`${src}-${w}.webp`:src;
// How a card's picture loads: lazily, except the feed's first one, which is the largest thing on a phone's first screen.
export const loads=(first?:boolean)=>first?{loading:'eager',fetchPriority:'high'} as const:{loading:'lazy'} as const;
// What a card's <img> asks for: every width we keep, and in `sizes` how wide the card draws it, so the browser takes the smallest file
// that is sharp on its screen. A remote address has one size (`remote`, or the address itself).
// The default is a work's column in every list (inspiration.css .work-grid): two up to 1023px, then three.
export const cardSizes='(max-width:650px) calc(50vw - 22px), (max-width:1023px) calc(50vw - 36px), (max-width:1376px) calc(33.3vw - 58px), 400px';
export const picture=(src:string,sizes=cardSizes,remote=src)=>own(src)?{srcSet:widths.map(w=>`${sized(src,w)} ${w}w`).join(', '),sizes,src:sized(src,640)}:{src:remote};
// Which part of the picture a card's 16:9 frame shows, worked out from the file when the site is built (scripts/cover-crop.mjs): the whole of it on the
// card's ground, or a place other than the usual one. Set on whatever holds the picture; inspiration.css .work-grid reads it.
export const cropOf=(item:object)=>{const crop=(item as {crop?:string}).crop;return crop?{[crop==='whole'?'--cover-fit':'--cover-at']:crop==='whole'?'contain':crop} as Record<string,string>:undefined};
// The file a card already shows for this picture, for a larger view to stand on while its own loads.
export const drawn=(src:string)=>[...document.images].find(i=>i.currentSrc&&i.getAttribute('src')===sized(src,640))?.currentSrc??sized(src,640);
