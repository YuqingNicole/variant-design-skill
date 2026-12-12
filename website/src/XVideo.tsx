import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import { proxied } from './image-proxy';
// The video of a shared X post, streamed from video.twimg.com (address read by scripts/x-media.mjs; reference-library.ts
// hands each card its record) and played
// muted on a loop while on screen. Nothing is hosted here; if X refuses or the file is gone, the poster stays,
// and if the poster cannot load either the caller's fallback replaces the card. The poster is tried through the
// image service first (reachable where pbs.twimg.com is not), then from X directly. A record without `video` is one picture of a
// photo post (scripts/x-media.mjs): it shows as that picture, through the same poster sources, with no player. In the feed the
// picture is lazy, so React does not add a head preload for every card (landing test 'does not preload every avatar').
export type XMedia={video?:string;poster:string;width:number;height:number;avatar:string|null;fetchedAt:string};
export type VideoMedia=Pick<XMedia,'video'|'poster'|'width'|'height'>;
// Feed cards are about 300px wide, so X's small size (680px) is enough even at 2x; as WebP it is about a third of the original JPEG.
// Only X's own image host understands the size and format parameters; any other poster address is used as it is.
export const sizedPoster=(url:string)=>{try{const u=new URL(url);return u.hostname==='pbs.twimg.com'&&!u.search?`${url}?format=webp&name=small`:url}catch{return url}};
// video.twimg.com refuses requests carrying another site's referrer, and <video> has no per-element
// referrerpolicy, so the document drops it before the first video loads (outbound links already use noreferrer).
function dropReferrer(){if(document.querySelector('meta[name="referrer"]'))return;const m=document.createElement('meta');m.name='referrer';m.content='no-referrer';document.head.appendChild(m)}
// Autoplay is capped across the page: a feed of 30 cards must not decode 30 streams. Starting one more pauses the one started longest ago
// (its poster and play glyph stay), and it resumes the next time its card is seen.
// The cap counts cards on screen first: a card that is in view keeps playing, and only one that has scrolled away is paused to make room.
// Feed files wait for the page's load event: a looping clip is 50 KB to 1 MB, and on the home page it would otherwise share the
// first second with the posters, fonts and scripts the first screen needs. The poster shows meanwhile; a player with controls does not wait.
const loaded=typeof document==='undefined'||document.readyState==='complete'?Promise.resolve():new Promise<void>(r=>addEventListener('load',()=>r(),{once:true}));
const MAX_PLAYING=12;const playingNow=new Set<HTMLVideoElement>(),inView=new Set<HTMLVideoElement>();
function claim(v:HTMLVideoElement){playingNow.delete(v);playingNow.add(v);for(const other of playingNow){if(playingNow.size<=MAX_PLAYING)break;if(other===v||inView.has(other))continue;playingNow.delete(other);other.pause()}}
export function XVideo({media,fallback,controls=false,onFail,onReady}:{media:VideoMedia;fallback?:ReactNode;controls?:boolean;onFail?:()=>void;onReady?:()=>void}){const ref=useRef<HTMLVideoElement>(null);const [failed,setFailed]=useState(false);
 // `playing` tells whether the file is moving; `still` is reduced motion; `stalled` is set when play() is refused for a reason other than a pause.
 // The play glyph shows only where the file will not move on its own (reduced motion, or a refused autoplay): a card waiting its turn shows none.
 const [playing,setPlaying]=useState(false),[stalled,setStalled]=useState(false),[still,setStill]=useState(false);
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>setStill(m.matches);sync();m.addEventListener('change',sync);return()=>m.removeEventListener('change',sync)},[]);
 const fail=()=>{setFailed(true);onFail?.()};
 // Poster sources in order: the image service resizing X's original (reachable where pbs.twimg.com is not), then X's own
 // small WebP directly; past the last one the fallback shows.
 const viaService=proxied(media.poster,640),direct=sizedPoster(media.poster);const sources=viaService===media.poster?[direct]:[viaService,direct];
 const [tries,setTries]=useState(0);const at=Math.min(tries,sources.length-1),poster=sources[at],posterFailed=tries>=sources.length;
 // The probe and the <img> can both fail on one source; either moves past it once, never twice.
 const next=()=>setTries(t=>t<=at?at+1:t);
 // <video poster> reports no load error, so each source is probed on its own (the browser reuses the response).
 useEffect(()=>{if(posterFailed){onFail?.();return}let live=true;const img=new Image();img.referrerPolicy='no-referrer';img.onerror=()=>{if(live)next()};img.src=poster;return()=>{live=false;img.onerror=null}},[poster,posterFailed]);
 useEffect(()=>{const v=ref.current;if(!v)return;dropReferrer();
  if(typeof IntersectionObserver==='undefined')return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');let visible=false;
  // Reduced motion stops automatic playback only: with controls the file is still attached, so the visitor can press play.
  if(controls&&motion.matches)v.src=media.video!;
  // Under reduced motion a video with controls is the visitor's to start and stop; the observers leave it alone.
  const play=()=>{if(controls&&motion.matches)return;if(visible&&!motion.matches&&!document.hidden&&v.getAttribute('src')){claim(v);v.play().catch(err=>{// A pause that arrives first aborts the play on purpose; anything else is a refused autoplay the glyph has to show.
    if(err?.name!=='AbortError'){console.warn(`Video play was refused: ${err?.name ?? 'unknown'}`);setStalled(true)}})}else{playingNow.delete(v);v.pause()}};
  const release=()=>{playingNow.delete(v);v.pause();v.removeAttribute('src');v.load()};
  let live=true,ready=controls||document.readyState==='complete';
  // Observing again reports where the card is now, so one already near the viewport attaches at once.
  if(!ready)loaded.then(()=>{if(!live)return;ready=true;near.unobserve(v);near.observe(v)});
  const attach=()=>{if(!ready)return;if(!motion.matches&&!v.getAttribute('src'))v.src=media.video!;play()};
  // Far off screen (beyond the 600px margin) the file is released, so a long feed holds only the sources near the viewport.
  const near=new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!motion.matches)attach()}else if(!visible&&!controls)release()},{rootMargin:'600px 0px'});near.observe(v);
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting&&e.intersectionRatio>=.25;if(visible){inView.add(v);attach()}else{inView.delete(v);play()}},{threshold:[0,.25]});io.observe(v);
  const preference=()=>{if(motion.matches){playingNow.delete(v);v.pause();if(!controls){v.removeAttribute('src');v.load()}}else{near.unobserve(v);near.observe(v);if(visible)attach()}};
  const paused=()=>playingNow.delete(v);
  motion.addEventListener('change',preference);document.addEventListener('visibilitychange',play);v.addEventListener('pause',paused);
  return()=>{live=false;near.disconnect();io.disconnect();motion.removeEventListener('change',preference);document.removeEventListener('visibilitychange',play);v.removeEventListener('pause',paused);playingNow.delete(v);inView.delete(v);v.pause();v.removeAttribute('src');v.load()}},[media.video,controls]);
 if(posterFailed&&fallback)return <>{fallback}</>;
 // A <video> without its file yet lays out at the default 300×150, not at its width/height attributes, so the box would change
 // size once the file attaches and push everything below it (CLS). --ar carries the stored proportions, and it is in the
 // prerendered HTML; styles that size the element read it (the feed's masonry covers, the detail player).
 const ratio={'--ar':`${media.width}/${media.height}`} as CSSProperties;
 // The glyph is decorative: the card is a link, and the visitor opens the work to play it with controls.
 const glyph=media.video&&!controls&&!playing&&(still||stalled)?<span className="insp-vcard-play" aria-hidden="true"/>:null;
 return failed||!media.video?<img className="insp-vcard-media" style={ratio} src={poster} width={media.width} height={media.height} alt="" loading={controls?undefined:'lazy'} decoding="async" referrerPolicy="no-referrer" onError={next}/>
  :<>
   <video ref={ref} className="insp-vcard-media" style={ratio} poster={poster} width={media.width} height={media.height} muted loop playsInline controls={controls} preload="metadata" onLoadedData={()=>onReady?.()} onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onEmptied={()=>setPlaying(false)} onError={fail}/>
   {glyph}
  </>;
}
