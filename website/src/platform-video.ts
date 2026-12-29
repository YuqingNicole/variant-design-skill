import type { Localized } from './i18n/localized';
// An AI creative video kept on a platform other than X, YouTube or Threads (2026-11-30; research in
// docs/research/2026-11-30-video-sources.md). The video is not hosted here. The card shows our copy of the platform's poster, from the
// address when one is stable enough to store (Vimeo's, Bilibili's), otherwise a text card. The detail loads the platform's official player
// only when the visitor asks for it. A platform with no official embed (Xiaohongshu) gets the poster and a link out.
// This module is in the home's script, so it holds only identity, names and addresses; the player is PlatformPlayer.tsx (detail-media.ts).
export type Platform='vimeo'|'bilibili'|'douyin'|'tiktok'|'instagram'|'xiaohongshu';
export type Poster={url:string;width:number;height:number};
export type PlatformVideo={platform:Platform;id:string;channel:string;channelUrl:string|null;date?:string;seconds?:number;poster?:Poster};
type Spec={name:Localized;id:RegExp;page:RegExp;embed:((id:string)=>string)|null;vertical:boolean};
// `page` is the address a record links to; it must carry the stored id, so an entry cannot point the player at another video.
// A Xiaohongshu record stores the plain /explore/<id> address, never the share link's xsec_token (it belongs to the account that found the
// note and expires); logged-out visitors meet a login wall there (owner, 2026-12-06; inspiration-data.test.mjs).
// `embed` is the platform's documented player address, or null where the platform offers none.
export const PLATFORMS:Record<Platform,Spec>={
 vimeo:{name:{zh:'Vimeo',en:'Vimeo'},id:/^\d{6,12}$/,page:/^https:\/\/vimeo\.com\/(\d{6,12})$/,embed:id=>`https://player.vimeo.com/video/${id}?dnt=1&autoplay=1`,vertical:false},
 bilibili:{name:{zh:'哔哩哔哩',en:'Bilibili'},id:/^BV[0-9A-Za-z]{10}$/,page:/^https:\/\/www\.bilibili\.com\/video\/(BV[0-9A-Za-z]{10})\/$/,embed:id=>`https://player.bilibili.com/player.html?bvid=${id}&autoplay=1&high_quality=1`,vertical:false},
 douyin:{name:{zh:'抖音',en:'Douyin'},id:/^\d{15,20}$/,page:/^https:\/\/www\.douyin\.com\/video\/(\d{15,20})$/,embed:id=>`https://open.douyin.com/player/video?vid=${id}&autoplay=1`,vertical:true},
 tiktok:{name:{zh:'TikTok',en:'TikTok'},id:/^\d{15,20}$/,page:/^https:\/\/www\.tiktok\.com\/@[A-Za-z0-9_.]{2,24}\/video\/(\d{15,20})$/,embed:id=>`https://www.tiktok.com/player/v1/${id}?autoplay=1&rel=0`,vertical:true},
 instagram:{name:{zh:'Instagram',en:'Instagram'},id:/^[A-Za-z0-9_-]{9,14}$/,page:/^https:\/\/www\.instagram\.com\/reel\/([A-Za-z0-9_-]{9,14})\/$/,embed:id=>`https://www.instagram.com/reel/${id}/embed/`,vertical:true},
 xiaohongshu:{name:{zh:'小红书',en:'Xiaohongshu (RED)'},id:/^[0-9a-f]{24}$/,page:/^https:\/\/www\.xiaohongshu\.com\/(?:explore|discovery\/item)\/([0-9a-f]{24})(?:\?.*)?$/,embed:null,vertical:true},
};
export const isPlatformVideo=(value:unknown):value is PlatformVideo=>{const v=value as PlatformVideo;return Boolean(v&&typeof v==='object'&&Object.hasOwn(PLATFORMS,v.platform)&&typeof v.id==='string'&&PLATFORMS[v.platform].id.test(v.id))};
// The player address for a stored video, or null when the platform has no official embed or the record does not hold together.
export function platformEmbed(video:PlatformVideo,url:string):string|null{const spec=PLATFORMS[video.platform];if(!spec?.embed||!spec.id.test(video.id)||spec.page.exec(url)?.[1]!==video.id)return null;return spec.embed(video.id)}
// Editorial diagrams are separate from platform artwork. Only these two studies have one.
export function diagramOf(v:PlatformVideo){
 if(v.platform!=='xiaohongshu'||v.poster)return;
 const file=v.id==='6af818f8000000002501cced'?'room':v.id==='6af4295a000000002b0268a9'?'type':null;
 return file?{url:'/diagrams/'+file+'.svg',width:800,height:500}:undefined;
}
// The frame uses the platform's usual shape when no poster is available.
export const platformRatio=(video:PlatformVideo)=>video.poster?`${video.poster.width}/${video.poster.height}`:PLATFORMS[video.platform].vertical?'9/16':'16/9';
export const platformName=(video:Pick<PlatformVideo,'platform'>)=>PLATFORMS[video.platform].name;
