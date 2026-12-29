// A YouTube entry's `video` field, apart from its component so the build can read it too (cover-picture.ts).
export type YouTubeVideo={platform:'youtube';id:string;channel:string;channelUrl:string|null;date?:string;seconds?:number;cover?:string};
export const isYouTube=(value:unknown):value is YouTubeVideo=>Boolean(value&&typeof value==='object'&&(value as YouTubeVideo).platform==='youtube'&&typeof (value as YouTubeVideo).id==='string');
