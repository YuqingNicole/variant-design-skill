// The site's pictures are our own files (public/covers, downloaded from the media repository by scripts/covers.mjs), so no image service or quota stands between a
// card and its cover, and they load where the source host does not (pbs.twimg.com in mainland China). The build swaps each remote
// address for a local one, `/covers/<id>-<hash>`, when the files exist (scripts/inspiration-split.mjs); `sized` picks the width.
// An address with no file of ours stays remote and loads from its source as it is.
export const own=(src:string)=>src.startsWith('/covers/');
export const sized=(src:string,w:640|1280)=>own(src)&&!src.endsWith('.webp')?`${src}-${w}.webp`:src;
