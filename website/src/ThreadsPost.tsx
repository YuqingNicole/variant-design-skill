import { useState } from 'react';
import type { Locale } from './i18n/locales';
import { t, type Localized } from './i18n/localized';
import { formatDate } from './i18n/format';
import { threadsEmbedUrl, threadsFrameHeight, type ThreadPost } from './threads-post';

const m={load:{zh:'加载 Threads 原帖视频',en:'Load the video from Threads'},notice:{zh:'点击后会从 threads.com 加载原帖，Threads 可能记录这次访问。',en:'This loads the original post from threads.com, which may record the visit.'},open:{zh:'在 Threads 上打开',en:'Open on Threads'}} satisfies Record<string,Localized>;
// The endpoint is the iframe provided by Threads' public “Get embed code” preview. No copied video, SDK or image is needed.
export function ThreadsPost({post,title,url,locale}:{post:ThreadPost;title:string;url:string;locale:Locale}){
 const [requested,setRequested]=useState(false),src=threadsEmbedUrl(post),l=(key:keyof typeof m)=>t(m[key],locale);
 return <figure className="x-post threads-post">
  <figcaption>{!requested&&src&&<><button type="button" onClick={()=>setRequested(true)}>{l('load')}</button><span>{l('notice')}</span></>}<a href={url} target="_blank" rel="noreferrer">{l('open')}</a></figcaption>
  {requested&&src?<iframe src={src} title={`${title} — Threads`} width="550" height={threadsFrameHeight(post)} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>
   :<blockquote cite={url} lang={post.lang}>{post.text&&<p>{post.text}</p>}<footer><b>{post.author}</b> <span>@{post.handle} · {formatDate(post.date,locale)}</span></footer></blockquote>}
 </figure>;
}
