import { type ReactNode, useState } from 'react';
import { portfolioCard, type PortfolioPost } from './portfolio-post';
// The card picture of a portfolio post (portfolio-post.ts): the platform's own smaller copy of the cover, loaded from its host with no
// referrer and not through Vercel's image service (its host list is full, link-preview.mjs imageHostCap), then the caller's fallback.
export function PortfolioThumb({post,alt,fallback}:{post:PortfolioPost;alt:string;fallback:ReactNode}){const [failed,setFailed]=useState(false);const c=post.cover;
 if(failed)return <>{fallback}</>;
 return <img className="insp-vcard-media" style={{['--ar' as string]:`${c.width}/${c.height}`}} src={portfolioCard(post)} width={c.width} height={c.height} alt={alt} aria-hidden="true" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>}
