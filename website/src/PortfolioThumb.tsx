import { type ReactNode, useState } from 'react';
import { picture } from './image-proxy';
import { portfolioCard, type PortfolioPost } from './portfolio-post';
// The card picture of a portfolio post (portfolio-post.ts): our copy of the cover, or the platform's own smaller
// one, asked for without a referrer, then the caller's fallback.
export function PortfolioThumb({post,sizes,alt,fallback}:{post:PortfolioPost;sizes?:string;alt:string;fallback:ReactNode}){const [failed,setFailed]=useState(false);const c=post.cover;
 if(failed)return <>{fallback}</>;
 return <img className="insp-vcard-media" style={{['--ar' as string]:`${c.width}/${c.height}`}} {...picture(c.url,sizes,portfolioCard(post))} width={c.width} height={c.height} alt={alt} aria-hidden="true" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>}
