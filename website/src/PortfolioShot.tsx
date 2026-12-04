import { useState } from 'react';
import type { Locale } from './i18n/locales';
import { t, type Localized } from './i18n/localized';
import { portfolioLarge, portfolioMatches, portfolioName, portfolioRatio, type PortfolioPost } from './portfolio-post';
// The detail of a portfolio post: the cover the platform publishes for it, linked to the post, with the maker's name and profile. Nothing
// is embedded; the rest of the work is on the platform. Loaded with the detail (detail-media.ts), not with the home's cards.
// In Chinese a Latin platform name (Behance) is set off by spaces, except next to full-width punctuation, as in PlatformPlayer.
const m={notice:{zh:'封面图由{p}提供，完整作品请到原帖查看。',en:'The cover is served by {p}; the full project is on the original post.'},
 open:{zh:'在{p}上查看',en:'View on {p}'},by:{zh:'作者',en:'Maker'},failed:{zh:'封面没有加载出来',en:'The cover did not load'}} satisfies Record<string,Localized>;
export function PortfolioShot({post,title,url,locale}:{post:PortfolioPost;title:string;url:string;locale:Locale}){const [failed,setFailed]=useState(false);
 const name=t(portfolioName(post),locale),l=(k:keyof typeof m)=>t(m[k],locale).replaceAll('{p}',locale==='zh'&&/^[A-Za-z]/.test(name)?` ${name} `:name).replace(/^ | (?=[，。：])|(?<=[，。：]) /g,'');
 const href=portfolioMatches(post,url)?url:null;
 const cover=failed?<span className="pv-panel"><b>{name}</b><span>{title}</span><span>{l('failed')}</span></span>:<img src={portfolioLarge(post)} width={post.cover.width} height={post.cover.height} alt={`${title} — ${post.maker}`} referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>;
 return <figure className={`yt-embed pf-shot pf-${post.platform}`}>
  <div className="yt-embed-frame" style={{['--ar' as string]:portfolioRatio(post)}}>{href?<a href={href} target="_blank" rel="noreferrer" aria-label={`${l('open')}：${title}`}>{cover}</a>:cover}</div>
  <figcaption><span>{l('notice')}</span><span>{l('by')}：<a href={post.makerUrl} target="_blank" rel="noreferrer">{post.maker}</a>{post.date?` · ${post.date}`:''}</span>{href&&<a href={href} target="_blank" rel="noreferrer">{l('open')}</a>}</figcaption>
 </figure>}
