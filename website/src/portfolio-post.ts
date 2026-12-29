import type { Localized } from './i18n/localized';
import { own, sized } from './image-proxy';
// A piece of design work posted on a portfolio platform (Dribbble, Behance, Figma Community), owner-approved 2026-12-04; research in
// docs/research/2026-12-04-portfolio-posts.md. Link-only: the card and the detail show the cover the platform publishes for
// the post (its og:image or the cover the maker chose), as our smaller copy of it (image-proxy.ts); without one it loads from the platform's
// own host, in the smaller copy that host already serves when it has one. The record holds the maker's name and profile so the credit never depends on the platform page.
// This module is in the home's script, so it holds only identity, names and addresses; the detail is PortfolioShot.tsx (detail-media.ts).
export type PortfolioPlatform='dribbble'|'behance'|'figma-community';
export type Cover={url:string;width:number;height:number};
export type PortfolioPost={platform:PortfolioPlatform;id:string;maker:string;makerUrl:string;date?:string;cover:Cover};
type Spec={name:Localized;id:RegExp;page:RegExp;profile:RegExp;cover:RegExp;card:(url:string)=>string;large:(url:string)=>string};
// `page` is the address a record links to; it must carry the stored id. `profile` is the maker's page on the same platform. `cover` is the
// platform's image host. `card` and `large` are the platform's own resized copies of the cover (Dribbble resizes and serves WebP from its
// CDN, Behance keeps a WebP copy of each module), so a card does not download a 2 MB PNG; a platform without one gets the stored address.
const query=(url:string,params:Record<string,string>)=>{const u=new URL(url);u.search='';for(const [k,v] of Object.entries(params))u.searchParams.set(k,v);return u.href};
// Behance makes no 1400 copy of a narrower image and answers with its grey placeholder; such a cover is stored at `hd`, its own size.
const behanceWebp=(url:string)=>url.replace(/\/project_modules\/([^/]+)\//,(_,size)=>`/project_modules/${size==='hd'?'hd':'1400'}_webp/`).replace(/\/projects\/[^/]+\//,'/projects/max_808_webp/');
const figmaWidth=(width:number)=>(url:string)=>url.replace(/\/cdn-cgi\/image\/[^/]+\//,`/cdn-cgi/image/format=auto,quality=auto,width=${width}/`);
export const PORTFOLIO_PLATFORMS:Record<PortfolioPlatform,Spec>={
 dribbble:{name:{zh:'Dribbble',en:'Dribbble'},id:/^\d{5,10}$/,page:/^https:\/\/dribbble\.com\/shots\/(\d{5,10})(?:-[A-Za-z0-9-]+)?$/,profile:/^https:\/\/dribbble\.com\/[A-Za-z0-9_-]+$/,cover:/^https:\/\/cdn\.dribbble\.com\/userupload\/\d+\/file\/[^?#]+(?:\?[^#]*)?$/,
  card:url=>query(url,{format:'webp',resize:'800x600',vertical:'center'}),large:url=>query(url,{format:'webp',resize:'1600x1200',vertical:'center'})},
 behance:{name:{zh:'Behance',en:'Behance'},id:/^\d{6,10}$/,page:/^https:\/\/www\.behance\.net\/gallery\/(\d{6,10})\/[^/?#]+$/,profile:/^https:\/\/www\.behance\.net\/[A-Za-z0-9_-]+$/,cover:/^https:\/\/mir-s3-cdn-cf\.behance\.net\/(?:project_modules|projects)\/[^/]+\/[0-9a-f]+\.[^/?#]+$/,
  card:behanceWebp,large:behanceWebp},
 'figma-community':{name:{zh:'Figma 社区',en:'Figma Community'},id:/^\d{15,20}$/,page:/^https:\/\/www\.figma\.com\/community\/file\/(\d{15,20})(?:\/[a-z0-9-]+)?$/,profile:/^https:\/\/www\.figma\.com\/@[A-Za-z0-9_.-]+$/,cover:/^https:\/\/(?:s3-alpha\.figma\.com\/hub\/file\/|s3-figma-hubfile-images-production-cdn-cgi\.figma\.com\/cdn-cgi\/image\/[^/]+\/hub\/file\/)[^?#]+$/,
  card:figmaWidth(800),large:figmaWidth(1600)},
};
const valid=(spec:Spec|undefined,p:PortfolioPost)=>Boolean(spec&&spec.id.test(p.id)&&typeof p.maker==='string'&&p.maker.trim()&&spec.profile.test(p.makerUrl)&&p.cover&&(own(p.cover.url)||spec.cover.test(p.cover.url))&&p.cover.width>0&&p.cover.height>0);
export const isPortfolioPost=(value:unknown):value is PortfolioPost=>{const p=value as PortfolioPost;return Boolean(p&&typeof p==='object'&&Object.hasOwn(PORTFOLIO_PLATFORMS,p.platform)&&valid(PORTFOLIO_PLATFORMS[p.platform],p))};
// The post's own address when the record holds together: the link carries the stored id on the stored platform.
export const portfolioMatches=(post:PortfolioPost,url:string)=>PORTFOLIO_PLATFORMS[post.platform]?.page.exec(url)?.[1]===post.id;
export const portfolioCard=(post:PortfolioPost)=>own(post.cover.url)?sized(post.cover.url,640):PORTFOLIO_PLATFORMS[post.platform].card(post.cover.url);
export const portfolioLarge=(post:PortfolioPost)=>own(post.cover.url)?sized(post.cover.url,1280):PORTFOLIO_PLATFORMS[post.platform].large(post.cover.url);
export const portfolioRatio=(post:PortfolioPost)=>`${post.cover.width}/${post.cover.height}`;
export const portfolioName=(post:Pick<PortfolioPost,'platform'>)=>PORTFOLIO_PLATFORMS[post.platform].name;
