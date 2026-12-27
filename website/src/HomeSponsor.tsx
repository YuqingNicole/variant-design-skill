import { useEffect, useState, type CSSProperties } from 'react';
import type { Locale } from './i18n/locales';
import { t, type Localized } from './i18n/localized';
import { localePath } from './i18n/locale-route';
import { activeSponsorSlot, sponsorSlots } from './sponsor-slots';
declare const __BUILD_DAY__: string;
const m={label:{zh:'赞助',en:'Sponsored'},tile:{zh:'你的产品',en:'Your product'},title:{zh:'这个位置可以赞助',en:'This spot is available'},text:{zh:'把你的产品介绍给设计师和用 AI 做产品的人。',en:'Introduce your product to designers and people building with AI.'},about:{zh:'了解赞助位',en:'About sponsor slots'}} satisfies Record<string,Localized>;
// The home feed's one sponsored card (feed-groups.ts withSponsor says where). It is a work card's markup and styles with no save or
// source button, because it is not a work. The first render uses the build's day, as the prerendered HTML does, then today's.
export function HomeSponsor({language,slots=sponsorSlots}:{language:Locale;slots?:typeof sponsorSlots}){
 const [day,setDay]=useState<string|undefined>(typeof __BUILD_DAY__==='undefined'?undefined:__BUILD_DAY__);useEffect(()=>setDay(undefined),[]);
 const slot=activeSponsorSlot('home',day,slots),l=(k:keyof typeof m)=>t(m[k],language),image=slot?.image;
 return <li className="insp-card insp-sponsor"><a className="insp-card-open" href={slot?slot.url:localePath('/sponsor',language)} {...slot?{target:'_blank',rel:'sponsored noopener noreferrer'}:{}}>
  {image?<div className="insp-thumb insp-thumb-media" style={{'--ar':`${image.width}/${image.height}`} as CSSProperties}><img src={image.src} width={image.width} height={image.height} alt={t(image.alt,language)} loading="lazy" decoding="async"/></div>
   :<div className="insp-thumb insp-thumb-text insp-thumb-standin" style={{'--ar':'16/10'} as CSSProperties} aria-hidden="true"><div className="insp-text-body"><b>{slot?slot.brand:l('tile')}</b></div></div>}
  <span className="insp-card-meta"><span><b>{slot?t(slot.title,language):l('title')}</b><span className="insp-line">{slot?t(slot.text,language):l('text')}</span><small><span>{l('label')}</span><span><i> · </i>{slot?slot.brand:l('about')}</span></small></span></span>
 </a></li>}
