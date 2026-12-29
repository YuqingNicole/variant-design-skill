import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import { drawn, own, picture, sized } from './image-proxy';
// The video of a shared X post, streamed from video.twimg.com (address read by scripts/x-media.mjs; reference-library.ts
// hands each card its record) and played
// muted on a loop while on screen. The video is not hosted here; if X refuses or the file is gone, the poster stays,
// and if the poster cannot load either the caller's fallback replaces the card. The poster is
// our own copy (image-proxy.ts), or X's file where we have none. A record without `video` is one picture of a
// photo post (scripts/x-media.mjs): it shows as that picture, from the same poster, with no player. In the feed the
// picture is lazy, so React does not add a head preload for every card (landing test 'does not preload every avatar').
// `feed` is the smallest file X offers, which feed cards loop on phones (scripts/x-media.mjs); wider screens and the player with
// controls stream `video` (the small file is visibly soft in a 300px card on a 2x screen).
export type XMedia={video?:string;feed?:string;poster:string;width:number;height:number;avatar:string|null;fetchedAt:string};
export type VideoMedia=Pick<XMedia,'video'|'feed'|'poster'|'width'|'height'>;
// Feed cards are about 300px wide, so X's small size (680px) is enough even at 2x; as WebP it is about a third of the original JPEG.
// Only X's own image host understands the size and format parameters; any other poster address is used as it is.
export const sizedPoster=(url:string,size='small')=>{try{const u=new URL(url);return u.hostname==='pbs.twimg.com'&&!u.search?`${url}?format=webp&name=${size}`:url}catch{return url}};
// video.twimg.com refuses requests carrying another site's referrer, and <video> has no per-element
// referrerpolicy, so the document drops it before the first video loads (outbound links already use noreferrer).
function dropReferrer(){if(document.querySelector('meta[name="referrer"]'))return;const m=document.createElement('meta');m.name='referrer';m.content='no-referrer';document.head.appendChild(m)}
// Autoplay is capped across the page: a feed of 30 cards must not decode 30 streams. Starting one more pauses the one started longest ago
// (its poster and play glyph stay), and it resumes the next time its card is seen.
// The cap counts cards on screen first: a card that is in view keeps playing, and only one that has scrolled away is paused to make room.
// Feed files wait for the page's load event: a looping clip is 50 KB to 1 MB, and on the home page it would otherwise share the
// first second with the posters, fonts and scripts the first screen needs. The poster shows meanwhile; a player with controls does not wait.
const loaded=typeof document==='undefined'||document.readyState==='complete'?Promise.resolve():new Promise<void>(r=>addEventListener('load',()=>r(),{once:true}));
// Phones (a coarse pointer or a narrow screen) play at most three at once, on-screen cards included, and a feed card there gets
// its file only when it is in view with a free place to play: a two-column feed no longer downloads every loop on and near the
// screen (front-end review H2, 2026-12-14). A card that waits shows its poster and starts when a place frees.
const phone=()=>matchMedia('(pointer: coarse), (max-width: 650px)').matches;
const maxPlaying=()=>phone()?3:12;const playingNow=new Set<HTMLVideoElement>(),inView=new Set<HTMLVideoElement>(),waiting=new Set<()=>void>();
const slotFree=()=>!phone()||playingNow.size<maxPlaying()||[...playingNow].some(o=>!inView.has(o));
const free=()=>{for(const go of [...waiting]){if(!slotFree())return;waiting.delete(go);go()}};
function claim(v:HTMLVideoElement){playingNow.delete(v);playingNow.add(v);const max=maxPlaying();
 for(const offScreen of [true,false])for(const other of playingNow){if(playingNow.size<=max)return;if(other===v||(offScreen&&inView.has(other))||(!offScreen&&!phone()))continue;playingNow.delete(other);other.pause()}}
// Save-Data, or a 2g/3g connection, plays nothing by itself: feed cards keep their poster and play glyph, and a player with
// controls waits for the visitor, as under reduced motion.
type Connection={saveData?:boolean;effectiveType?:string};
export const lean=()=>{const c=(typeof navigator==='undefined'?undefined:(navigator as Navigator&{connection?:Connection}).connection);return Boolean(c?.saveData)||/^(slow-2g|2g|3g)$/.test(c?.effectiveType??'')};
export function XVideo({media,alt='',fallback,controls=false,sizes,standIn=false,onFail,onReady}:{media:VideoMedia;alt?:string;sizes?:string;standIn?:boolean;fallback?:ReactNode;controls?:boolean;onFail?:()=>void;onReady?:()=>void}){const ref=useRef<HTMLVideoElement>(null);const [failed,setFailed]=useState(false);
 // `playing` tells whether the file is moving; `still` is reduced motion; `stalled` is set when play() is refused for a reason other than a pause.
 // The play glyph shows only where the file will not move on its own (reduced motion, or a refused autoplay): a card waiting its turn shows none.
 const [playing,setPlaying]=useState(false),[stalled,setStalled]=useState(false),[still,setStill]=useState(false);
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>setStill(m.matches||lean());sync();m.addEventListener('change',sync);return()=>m.removeEventListener('change',sync)},[]);
 const fail=()=>{setFailed(true);onFail?.()};
 // Our own copy, or X's own WebP when we have none; if it fails the fallback shows. The player with controls is wide and asks for the large one.
 const poster=own(media.poster)?sized(media.poster,1280):sizedPoster(media.poster,'medium');
 const [posterFailed,setPosterFailed]=useState(false),next=()=>setPosterFailed(true);
 // <video poster> reports no load error, so it is probed on its own (the browser reuses the response). A card's poster is an <img>.
 useEffect(()=>{if(posterFailed){onFail?.();return}if(!controls)return;let live=true;const img=new Image();img.referrerPolicy='no-referrer';img.onerror=()=>{if(live)next()};img.src=poster;return()=>{live=false;img.onerror=null}},[poster,posterFailed,controls]);
 useEffect(()=>{const v=ref.current;if(!v)return;dropReferrer();
  // A feed card on a phone loops the small file; elsewhere, and in the player with controls, the larger one.
  const file=controls||!phone()?media.video:media.feed??media.video;
  if(typeof IntersectionObserver==='undefined')return;
  // `motion.matches` means "play nothing by itself": reduced motion, Save-Data or a slow connection.
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),motion={get matches(){return reduce.matches||lean()}};let visible=false;
  // Reduced motion stops automatic playback only: with controls the file is still attached, so the visitor can press play.
  if(controls&&motion.matches)v.src=file!;
  // Under reduced motion a video with controls is the visitor's to start and stop; the observers leave it alone.
  const play=()=>{if(controls&&motion.matches)return;if(visible&&!motion.matches&&!document.hidden&&v.getAttribute('src')){claim(v);v.play().catch(err=>{// A pause that arrives first aborts the play on purpose; anything else is a refused autoplay the glyph has to show.
    if(err?.name!=='AbortError'){console.warn(`Video play was refused: ${err?.name ?? 'unknown'}`);setStalled(true)}})}else{playingNow.delete(v);v.pause()}};
  const release=()=>{playingNow.delete(v);v.pause();v.removeAttribute('src');v.load()};
  let live=true,ready=controls||document.readyState==='complete';
  // Observing again reports where the card is now, so one already near the viewport attaches at once.
  if(!ready)loaded.then(()=>{if(!live)return;ready=true;near.unobserve(v);near.observe(v);io.unobserve(v);io.observe(v)});
  const gated=()=>!controls&&phone();
  const attach=()=>{if(!ready)return;if(!motion.matches&&!v.getAttribute('src')){if(gated()&&!(visible&&slotFree())){if(visible)waiting.add(attach);return}waiting.delete(attach);v.src=file!}play()};
  // Far off screen (beyond the 600px margin; on phones, off screen) the file is released, so a long feed holds only the sources near the viewport.
  // The two observers report in either order, so whichever learns last that the card is both away and out of view releases it.
  let close=false;const near=new IntersectionObserver(([e])=>{close=e.isIntersecting;if(close){if(!motion.matches)attach()}else if(!visible&&!controls)release()},{rootMargin:controls||!phone()?'600px 0px':'0px'});near.observe(v);
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting&&e.intersectionRatio>=.25;if(visible){inView.add(v);attach()}else{inView.delete(v);waiting.delete(attach);if(!close&&!controls)release();else play()}},{threshold:[0,.25]});io.observe(v);
  const preference=()=>{if(motion.matches){playingNow.delete(v);v.pause();if(!controls){v.removeAttribute('src');v.load()}}else{near.unobserve(v);near.observe(v);if(visible)attach()}};
  const paused=()=>{playingNow.delete(v);free()};
  reduce.addEventListener('change',preference);document.addEventListener('visibilitychange',play);v.addEventListener('pause',paused);
  return()=>{live=false;near.disconnect();io.disconnect();reduce.removeEventListener('change',preference);document.removeEventListener('visibilitychange',play);v.removeEventListener('pause',paused);waiting.delete(attach);playingNow.delete(v);inView.delete(v);v.pause();v.removeAttribute('src');v.load();queueMicrotask(free)}},[media.video,media.feed,controls]);
 if(posterFailed&&fallback)return <>{fallback}</>;
 // A <video> without its file yet lays out at the default 300×150, not at its width/height attributes, so the box would change
 // size once the file attaches and push everything below it (CLS). --ar carries the stored proportions, and it is in the
 // prerendered HTML; styles that size the element read it (the feed's masonry covers, the detail player).
 // `standIn`: a player opened from the feed shows the card's poster, which is already here, until its own larger one arrives.
 // Our own files only: a CSS background cannot be told to send no referrer to another host.
 const ratio={'--ar':`${media.width}/${media.height}`,...(standIn&&own(media.poster)&&{background:`center/contain no-repeat url("${drawn(media.poster)}")`})} as CSSProperties;
 // The glyph is decorative: the card is a link, and the visitor opens the work to play it with controls.
 const glyph=media.video&&!controls&&!playing&&(still||stalled)?<span className="insp-vcard-play" aria-hidden="true"/>:null;
 const posterImage=(className?:string,style?:CSSProperties)=><img className={className} style={style} {...controls?{src:poster}:picture(media.poster,sizes,sizedPoster(media.poster))} width={media.width} height={media.height} alt={alt} aria-hidden={!controls&&alt?true:undefined} loading={controls?undefined:'lazy'} decoding="async" referrerPolicy="no-referrer" ref={i=>{if(i?.currentSrc&&i.complete&&!i.naturalWidth)next()}} onError={next}/>;
 if(failed||!media.video)return posterImage('insp-vcard-media',ratio);
 const events={onLoadedData:()=>onReady?.(),onPlaying:()=>setPlaying(true),onPause:()=>setPlaying(false),onEmptied:()=>setPlaying(false),onError:fail};
 if(controls)return <video ref={ref} className="insp-vcard-media" style={ratio} poster={poster} width={media.width} height={media.height} muted loop playsInline controls aria-label={alt||undefined} preload="metadata" {...events}/>;
 // `poster` takes one address, so a card's poster is an <img> under the video: the browser picks its size and loads it only near the
 // screen. The video is transparent until its file plays, and again once the file is released.
 return <><span className="insp-vcard-media insp-loop" style={ratio}>{posterImage()}<video ref={ref} width={media.width} height={media.height} muted loop playsInline preload="metadata" {...events}/></span>{glyph}</>;
}
