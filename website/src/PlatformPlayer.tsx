import { type CSSProperties, useState } from 'react';
import { sized } from './image-proxy';
import type { Locale } from './i18n/locales';
import { t, type Localized } from './i18n/localized';
import { formatLength } from './YouTubeEmbed';
import { diagramOf, platformEmbed, platformName, platformRatio, type PlatformVideo } from './platform-video';
// The detail of a video on another platform. Where the platform has an official player, its poster (or a plain panel) until the
// visitor presses play, then that player; nothing loads from the platform before. Where it has none (Xiaohongshu), the poster
// and a link out. Loaded with the detail (detail-media.ts), not with the home's cards.
// In Chinese a Latin platform name (Vimeo) is set off by spaces and a Chinese one (抖音) is not, except next to full-width punctuation.
const m={diagram:{zh:'设计示意图 · 根据笔记绘制，原视频需前往小红书查看。',en:'Design diagram drawn from the notes. View the original video on Xiaohongshu.'},play:{zh:'播放',en:'Play'},notice:{zh:'点击播放后会从{p}加载官方播放器，{p}可能记录这次访问。',en:'Pressing play loads the official player from {p}, which may record the visit.'},
 noEmbed:{zh:'{p}不提供官方嵌入，请到原帖观看。',en:'{p} offers no official embed; watch it on the original post.'},
 open:{zh:'在{p}上观看',en:'Watch on {p}'},by:{zh:'作者',en:'Creator'}} satisfies Record<string,Localized>;
export function PlatformPlayer({video,alt,title,url,locale}:{video:PlatformVideo;alt:string;title:string;url:string;locale:Locale}){const [playing,setPlaying]=useState(false),[failed,setFailed]=useState(false);
 const name=t(platformName(video),locale),l=(k:keyof typeof m)=>t(m[k],locale).replaceAll('{p}',locale==='zh'&&/^[A-Za-z]/.test(name)?` ${name} `:name).replace(/^ | (?=[，。：])|(?<=[，。：]) /g,''),src=platformEmbed(video,url),diagram=diagramOf(video),p=video.poster??diagram;
 const poster=p&&!failed?<img src={sized(p.url,1280)} alt={alt} referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>:<span className="pv-panel"><b>{name}</b><span>{title}</span></span>;
 return <figure className={`yt-embed pv-embed pv-${video.platform}${diagram?' pv-study':''}`}>
  <div className="yt-embed-frame" style={{'--ar':diagram?'8/5':platformRatio(video)} as CSSProperties}>{playing&&src
   ?<iframe src={src} title={`${title} — ${name}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>
   :src?<button type="button" onClick={()=>setPlaying(true)} aria-label={`${l('play')}：${title}`}>{poster}<span className="yt-embed-play" aria-hidden="true"/></button>
   :<a href={url} target="_blank" rel="noreferrer" aria-label={`${l('open')}：${title}`}>{poster}{!diagram&&<span className="yt-embed-play" aria-hidden="true"/>}</a>}</div>
  <figcaption>{!playing&&<span>{l(diagram?'diagram':src?'notice':'noEmbed')}</span>}<span>{l('by')}：{video.channelUrl?<a href={video.channelUrl} target="_blank" rel="noreferrer">{video.channel}</a>:video.channel}{video.seconds?` · ${formatLength(video.seconds)}`:''}</span><a href={url} target="_blank" rel="noreferrer">{l('open')}</a></figcaption>
 </figure>}
