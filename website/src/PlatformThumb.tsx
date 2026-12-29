import { type ReactNode, useState } from 'react';
import { formatLength } from './YouTubeEmbed';
import { picture } from './image-proxy';
import type { PlatformVideo } from './platform-video';
// The card picture of a video on another platform (platform-video.ts): our copy of its poster, or the platform's own file (asked for
// without a referrer: Bilibili's host refuses another site's), then the caller's fallback. Without a poster the fallback (the text card) is the picture, so nothing pretends
// to be a frame of the video.
export function PlatformThumb({video,sizes,alt,fallback}:{video:PlatformVideo;sizes?:string;alt:string;fallback:ReactNode}){const [failed,setFailed]=useState(false);const p=video.poster;
 if(!p||failed)return <>{fallback}</>;
 return <><img className="insp-vcard-media" style={{['--ar' as string]:`${p.width}/${p.height}`}} {...picture(p.url,sizes)} width={p.width} height={p.height} alt={alt} aria-hidden="true" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>{video.seconds&&<span className="insp-play" aria-hidden="true">{formatLength(video.seconds)}</span>}</>}
