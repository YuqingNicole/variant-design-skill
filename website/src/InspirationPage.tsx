import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { settle, transition } from './view-transition';
import { YouTubeThumb, isYouTube, type YouTubeVideo } from './YouTubeEmbed';
import { PlatformThumb } from './PlatformThumb';
import { PortfolioThumb } from './PortfolioThumb';
import { isPortfolioPost, portfolioName, type PortfolioPost } from './portfolio-post';
import { isPlatformVideo, platformName, type PlatformVideo } from './platform-video';
import type { Post } from './XPost';
import type { ThreadPost } from './threads-post';
import { detailMedia, loadDetailMedia } from './detail-media';
import { XVideo } from './XVideo';
import { cropOf, loads, picture } from './image-proxy';
import { locales, type Locale } from './i18n/locales';
import { t, type Localized } from './i18n/localized';
import { sections, sectionOf, sectionPath, sectionById, activeSections, videoTypeOf, pageOf } from './inspiration-sections';
import { titleOf } from './title';
import { references, referencesFor, authorizedReferences, withdrawnReferences, indexReady, loadIndex, summary, permissionOf, referenceOf, fileOf, cardOf, useCards, previewOf, mediaOf, ensure, ensureCards, frontOf, subscribe, snapshot, chunkFailed, inspirationTopics, type Reference, type Row, type Card, type Preview } from './reference-library';
import { sorted } from './feed-view';
import { AuthorizedMedia, authorizedVideo, WithdrawnReferencePage } from './ReferencePermission';
import './content-pages.css';
import './inspiration.css';
import './videos.css';
import { useLocale } from './i18n/LocaleProvider';
import { localePath, parseLocale } from './i18n/locale-route';
import { showCases } from './case-visibility';
import { packKey, parsePack, mergePacks, createPackWriter, type Pack } from './pack';
import { parseFilters, serializeFilters } from './filter-url';
import { cardFocus, cardNote, cardPost, coverAlt } from './card-text';
import { pageSize, pageSlots, perPage, withSponsor, homeOrder } from './feed-groups';
import { HomeSponsor, useSponsorDay } from './HomeSponsor';
import { sponsoredNow } from './sponsor-slots';
import { useAccount, openSignIn, readPack, writePack, rememberPending, takePending } from './account';
import { useVideos, videosPart } from './videos-access';
import type { Finder } from './page-search';
export { hasPublicPage } from './reference-library';
export type Item=Reference;
// A video whose author says generative AI made a substantial part of it (frames, assets or the code that renders it) carries `ai: true`
// (x-publish.mjs AI_RULE, 2026-11-28); the card and the detail say so in a small label.
export const aiMade=(item:object)=>(item as {ai?:boolean}).ai===true;
// A grid card draws from the full record or, before that is here, from its card (reference-library.ts).
type Drawn=Reference|Card;
export const mediaFor=(item:Drawn)=>{const r=permissionOf(item);return r?(r.media.kind==='video'?authorizedVideo(r):undefined):mediaOf(item.id)};
// Thumbnails map the link itself: an X post shows its own text and embed; a site shows the preview it publishes
// for shared links (og:image, title, description; scripts/link-preview.mjs), loaded from its own server. A site that
// publishes none gets a text card (TextCard); an image that fails to load falls back to our analysis card.
const labels:Record<string,Localized>={landing:{zh:'Landing',en:'Landing'},product:{zh:'产品界面',en:'Product'},flow:{zh:'关键流程',en:'Flow'},motion:{zh:'动效',en:'Motion'},practice:{zh:'Best practice',en:'Best practice'}};
export const postOf=(item:Drawn)=>(item as Drawn&{post?:Post}).post;
export const threadOf=(item:Drawn)=>(item as Drawn&{thread?:ThreadPost}).thread;
// A YouTube entry carries `video` (channel, length); it has no stored text, so its card is the thumbnail and its detail the click-to-play embed.
export const youtubeOf=(item:Drawn):YouTubeVideo|undefined=>{const v=(item as Drawn&{video?:unknown}).video;return isYouTube(v)?v:undefined};
// A video on another platform (Vimeo, Bilibili, Douyin, TikTok, Instagram, Xiaohongshu) carries `video` with that platform; platform-video.ts.
export const platformOf=(item:Drawn):PlatformVideo|undefined=>{const v=(item as Drawn&{video?:unknown}).video;return isPlatformVideo(v)?v:undefined};
// Design work posted on Dribbble, Behance or Figma Community carries `portfolio`; portfolio-post.ts.
export const portfolioOf=(item:Drawn):PortfolioPost|undefined=>{const p=(item as Drawn&{portfolio?:unknown}).portfolio;return isPortfolioPost(p)?p:undefined};
// Where we found the work, when another curator surfaced it first; credited beside the source.
export const viaOf=(item:Item)=>(item as Item&{via?:string}).via;
// Three structural sketches per category, picked by id, so neighbouring cards do not repeat.
const sketches:Record<string,number[]>={landing:[4,3,5],product:[6,5,7],flow:[3,4,3],motion:[5,4,6]};
const variantOf=(id:string)=>[...id].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7)%3;
// A preview is our own resized copy (image-proxy.ts), or the original where we have none. If it fails, the analysis card shows.
// Interface copy, one entry per message (RFC-005 §3.2). Formatters take the values they interpolate.
// The home claim emphasises one word (docs/design-system.md §3): italic in English, the regular weight among thin Chinese.
const marked=(text:string,word:string,language:Locale)=>{const i=text.indexOf(word);return i<0?text:<>{text.slice(0,i)}<em data-lang={language}>{word}</em>{text.slice(i+word.length)}</>};
const m={collections:{zh:'设计合集',en:'Design collections'},withdrawnPack:{zh:'已撤下的参考',en:'Removed references'},withdrawnNote:{zh:'这件作品已撤下，不会进入参考指令；你的笔记仍保留在本地。',en:'This work was removed and is excluded from briefs. Your notes remain in this browser.'},authorized:{zh:'作者授权',en:'Author permission'},unknownReuse:{zh:'本站展示以外的使用权限',en:'rights beyond display on this site'},linkOnly:{zh:'仅链接',en:'Link only'},title:{zh:'AI 时代最好的设计灵感。',en:'The best design inspiration in the AI era.'},titleMark:{zh:'最好',en:'best'},
 addPack:{zh:'加入参考包',en:'Add to reference pack'},removePack:{zh:'移出参考包',en:'Remove from reference pack'},sponsored:{zh:'赞助',en:'Sponsored'},aiMade:{zh:'AI 参与制作',en:'Made with AI'},
 storageError:{zh:'无法读取或保存本地参考包。本次修改仅在当前页面有效，请复制指令保存。',en:'Unable to read or save the local pack. Changes remain on this page only; copy the brief to keep them.'},
 pack:{zh:'你的参考包',en:'Your reference pack'},packNote:{zh:'保存在当前浏览器；清除浏览器数据后会丢失，不会跨设备同步。',en:'Saved in this browser; clearing browser data removes it. It does not sync across devices.'},packNoteAccount:{zh:'保存在你的账号里，换一台设备登录也在。',en:'Saved to your account, on any device you sign in on.'},syncError:{zh:'没能把收藏保存到账号。请检查网络，之后的修改会再试一次。',en:'Could not save to your account. Check your connection; the next change tries again.'},
 useFor:{zh:'参考什么',en:'Use for'},avoid:{zh:'不参考什么',en:'Avoid'},remove:{zh:'移除',en:'Remove'},packBrief:{zh:'生成参考包指令',en:'Create pack brief'},takeIt:{zh:'带进你的项目',en:'Take it into your project'},
 briefLabel:{zh:'参考设计指令',en:'Reference brief'},copyBrief:{zh:'复制指令',en:'Copy brief'},dismiss:{zh:'收起',en:'Dismiss'},copied:{zh:'已复制，粘贴到你的项目 Agent 中继续。',en:'Copied. Continue in your project agent.'},
 copyManually:{zh:'请在文本框中选择并手动复制。',en:'Select the text and copy it manually.'},submissions:{zh:'投稿与授权规则',en:'Submissions & permissions'},casesEntry:{zh:'案例：一个任务出三版 →',en:'Cases: one brief, three directions →'},
 colours:{zh:'主要颜色',en:'Main colours'},
 rights:{zh:'作品版权归原作者；仅链接的参考与作者授权的媒体分别注明来源和权限。',en:'The work belongs to its owners; link-only references and author-permission media each state their source and rights.'},rightsMore:{zh:'展示方式与数据来源',en:'How media is shown and where data comes from'},

 refType:{zh:'参考类型',en:'Reference type'},filters:{zh:'筛选',en:'Filters'},videoType:{zh:'视频类型',en:'Video type'},all:{zh:'全部',en:'All'},search:{zh:'搜索参考',en:'Search references'},searching:{zh:'搜索',en:'Search'},searchPlaceholder:{zh:'搜索作品、风格或品牌',en:'Search work, styles or brands'},clearSearch:{zh:'清除搜索',en:'Clear search'},searchHint:{zh:'筛选 /',en:'Filter /'},
 sort:{zh:'排序',en:'Sort'},curated:{zh:'精选',en:'Curated'},added:{zh:'最近收录',en:'Recently added'},original:{zh:'编辑顺序',en:'Editorial order'},recent:{zh:'最近核对',en:'Recently checked'},byName:{zh:'按名称',en:'By name'},references:{zh:'个参考',en:'references'},openOnX:{zh:'在 X 上打开',en:'Open on X'},
 openSource:{zh:'打开来源',en:'Open source'},noMatches:{zh:'没有匹配结果。试试其他关键词或专题。',en:'No matches. Try another query or topic.'},clear:{zh:'清除筛选',en:'Clear filters'},elsewhere:{zh:'在全部灵感里搜索',en:'Search all inspiration'},
 closing:{zh:'看过之后，做出自己的版本。',en:'After looking, make your own version.'},install:{zh:'安装并开始',en:'Install & start'},studies:{zh:'查看我们的 A/B/C 案例',en:'See our A/B/C cases'},
 checked:{zh:'公开来源核对：2026-10-07；SaaS 首页专题复核：2026-10-29；初创公司首页专题核对：2026-11-01',en:'Public sources checked: 2026-10-07; SaaS homepages topic rechecked: 2026-10-29; startup homepages topic checked: 2026-11-01'},
 unknownDesignerField:{zh:'设计者',en:'designer'},unknownMobile:{zh:'手机端表现',en:'mobile behavior'},unknownRights:{zh:'链接以外的使用权限',en:'rights beyond linking'},listJoin:{zh:'、',en:', '},
 intro:{zh:'精选网站、界面和动效作品，每条附出处和我们的笔记。',en:'Curated websites, interfaces and motion work, each with its source and our notes.'},
 why:{zh:'为什么选它：',en:'Why: '},allWorks:{zh:'全部作品',en:'All works'},
 pages:{zh:'分页',en:'Pages'},pagePrev:{zh:'上一页',en:'Previous page'},pageNext:{zh:'下一页',en:'Next page'}} satisfies Record<string,Localized>;
const f={
 issue:{zh:(n:number)=>`第 ${n} 期`,en:(n:number)=>`Issue ${n}`},
 docTitle:{zh:'Variant Design — AI 时代最好的设计灵感',en:'Variant Design — The best design inspiration in the AI era'},
 pageDescription:{zh:(n:number)=>`精选网站、界面和动效作品，每条都附出处和我们写的笔记：研究什么、用在哪里。目前 ${n} 条。`,en:(n:number)=>`Curated websites, interfaces and motion work, each with its source and our own notes on what to study and where to use it. ${n} so far.`},
 topicNote:{zh:(at:string)=>`链接于 ${at} 复查可访问；研究笔记的观察日期见各条。`,en:(at:string)=>`Links rechecked as reachable on ${at}; each note shows its own observation date.`},
 loadMore:{zh:(n:number)=>`加载更多（还有 ${n} 个）`,en:(n:number)=>`Load more (${n} left)`},
 colon:{zh:'：',en:': '},
 pageN:{zh:(n:number)=>`第 ${n} 页`,en:(n:number)=>`Page ${n}`}};
// The video screening room (Videos): its copy sits beside the shared strings above.
const screen={loading:{zh:'正在加载作品…',en:'Loading works…'},notes:{zh:'正在搜索笔记…',en:'Searching the notes…'},notesFailed:{zh:'笔记没有载入，目前只按名称、作者和标签搜索。',en:'The notes did not load, so only names, makers and tags are searched.'},loadFailed:{zh:'作品没有加载出来，可能是网络中断。',en:'The works did not load. The connection may have dropped.'},retry:{zh:'重试',en:'Try again'}} satisfies Record<string,Localized>;
// The picture's alt text (card-text.ts). In a grid the picture is hidden from assistive technology, because the card's own text already
// says the same; in the detail it is read.
export const altOf=(item:Drawn,locale:Locale)=>coverAlt({...item,name:titleOf(item,locale)},t(item.focus,locale),locale);
const rightsLabel=(item:Drawn,locale:Locale)=>t(m[permissionOf(item)?'authorized':'linkOnly'],locale);
export const rights=(item:Drawn,locale:Locale)=><em className="inspiration-link-only">{rightsLabel(item,locale)}</em>;
// `feed`: the card's caption already carries the name and the note, so a stand-in shows neither again. `sizes`: how wide the picture is
// drawn, when that is not a feed card's column. `first`: the feed's first card, whose picture does not wait (both image-proxy.ts).
type Cover={item:Drawn;locale:Locale;feed?:boolean;sizes?:string;first?:boolean};
export function Thumb({item,locale,feed,sizes,first}:Cover){const preview=previewOf(item.id);const post=postOf(item)??threadOf(item);const [failed,setFailed]=useState(false);
 const authorized=permissionOf(item);if(authorized)return <AuthorizedMedia key={item.id} record={authorized} thumbnail fallback={<AnalysisCard item={item} locale={locale} feed={feed}/>}/>;
 if(post)return <div className="insp-thumb insp-thumb-post" aria-hidden="true"><small className="insp-thumb-tag">{post.author} @{post.handle} · {post.date}</small><b lang={post.lang}>{cardPost(post.text)}</b></div>;
 if(preview&&!failed)return <div className="insp-thumb insp-thumb-media" aria-hidden="true"><AnalysisCard item={item} locale={locale} feed={feed} embedded/><img {...picture(preview.image,sizes)} alt={altOf(item,locale)} {...loads(first)} referrerPolicy="no-referrer" onError={()=>setFailed(true)}/></div>;
 if(!preview&&isSite(item))return <TextCard item={item} locale={locale}/>;
 return <AnalysisCard item={item} locale={locale} feed={feed}/>}
// A reference's picture in a grid: its video, its YouTube thumbnail, or its link preview, falling back to the analysis card. Collection pages reuse it.
export function ReferenceCover({item,locale,feed,sizes,first}:Cover){const media=mediaFor(item),yt=youtubeOf(item),pv=platformOf(item),pf=portfolioOf(item);return media?<XVideo media={media} alt={altOf(item,locale)} sizes={sizes} first={first} fallback={<AnalysisCard item={item} locale={locale} feed={feed}/>}/>:yt?<YouTubeThumb video={yt} sizes={sizes} first={first} alt={altOf(item,locale)} fallback={<AnalysisCard item={item} locale={locale} feed={feed}/>}/>:pv?<PlatformThumb video={pv} sizes={sizes} first={first} alt={altOf(item,locale)} fallback={<AnalysisCard item={item} locale={locale} feed={feed}/>}/>:pf?<PortfolioThumb post={pf} sizes={sizes} first={first} alt={altOf(item,locale)} fallback={<AnalysisCard item={item} locale={locale} feed={feed}/>}/>:<Thumb item={item} locale={locale} feed={feed} sizes={sizes} first={first}/>}
// A site that publishes no share image gets a text card: its name, focus line and domain, and the main colours our screening
// measured on its first screens (scripts/site-palette.mjs). Only hex values are stored; no capture of the site is ever shown (RFC-008 §6).
export const paletteOf=(item:object)=>{const p=(item as {palette?:unknown}).palette;return Array.isArray(p)?p.filter((c):c is string=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c)).slice(0,5):[]};
export const hostOf=(url:string)=>{try{return new URL(url).hostname.replace(/^www\./,'')}catch{return ''}};
// The hex label on a swatch takes whichever of black or white contrasts more with it; one of the two always reaches 4.58:1.
const inkOn=(c:string)=>{const [r,g,b]=[1,3,5].map(i=>{const v=parseInt(c.slice(i,i+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});const l=.2126*r+.7152*g+.0722*b;return (l+.05)/.05>1.05/(l+.05)?'#000000':'#ffffff'};
export const isSite=(item:Drawn)=>{const i=item as {video?:unknown;portfolio?:unknown;post?:unknown;thread?:unknown};return !i.video&&!i.portfolio&&!i.post&&!i.thread&&!permissionOf(item)};
// On a detail the note is beside the card, so there the card says only the name and the domain.
export function TextCard({item,locale,detail=false}:{item:Drawn;locale:Locale;detail?:boolean}){const pal=paletteOf(item),host=hostOf(item.url);
 return <div className="insp-thumb insp-thumb-text" aria-hidden={detail?undefined:true}><div className="insp-text-body"><small className="insp-thumb-tag">{host}</small><b>{titleOf(item,locale)}</b>{!detail&&<span>{cardFocus(t(item.focus,locale))}</span>}</div>{pal.length>0&&<ul className="insp-swatches" aria-label={detail?t(m.colours,locale):undefined}>{pal.map(c=><li key={c} style={{background:c,color:inkOn(c)}}>{detail&&<code>{c}</code>}</li>)}</ul>}</div>}
export function AnalysisCard({item,locale,embedded=false,feed=false}:{item:Drawn;locale:Locale;embedded?:boolean;feed?:boolean}){const v=variantOf(item.id);return <div className={`${embedded?'insp-thumb-fallback':'insp-thumb'} insp-thumb-${item.category} insp-tint-${v%2}`} aria-hidden="true"><small className="insp-thumb-tag">{t(labels[item.category],locale)} · {item.tag} {rights(item,locale)}</small>{!feed&&<><b>{titleOf(item,locale)}</b><span>{cardFocus(t(item.focus,locale))}</span></>}<div className={`insp-sketch insp-sk-${item.category}-${v}`}>{Array.from({length:(sketches[item.category]??[4,4,4])[v]},(_,i)=><i key={i}/>)}</div></div>}
// Who published it: the credited owner, the handle of a post, the channel of a video, or the site's host.
export const creditOf=(item:Drawn,locale:Locale)=>{const authorized=permissionOf(item),post=postOf(item)??threadOf(item),yt=youtubeOf(item),video=platformOf(item),shot=portfolioOf(item);
 return authorized?authorized.credit.name:post?`@${post.handle}`:yt?yt.channel:video?`${video.channel} · ${t(platformName(video),locale)}`:shot?`${shot.maker} · ${t(portfolioName(shot),locale)}`:hostOf(item.url)};
// The words under a picture, the same in every list of works: the name, the first sentence of our note, then one line of source.
export function CardText({item,locale,note=true,why=false,avatar,children}:{item:Drawn;locale:Locale;note?:boolean;why?:boolean;avatar?:ReactNode;children?:ReactNode}){
 return <span className="work-text"><b>{titleOf(item,locale)}</b>{note&&<span className="work-note">{why&&<i>{t(m.why,locale)}</i>}{cardNote(t(item.focus,locale))}</span>}<small>{avatar}<span>{creditOf(item,locale)}{children}</span></small></span>}
// A search result whose card is still on its way: its name and section, in the place its card will take. The same elements as the card's,
// so a link in focus keeps it when the card fills in.
const waitingCard=(item:Row,locale:Locale,onOpen:()=>void)=><li key={item.id} className="insp-card" aria-busy="true"><a className="insp-card-open" href={localePath(`/inspiration/${item.id}`,locale)} data-id={item.id} onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();onOpen()}}>
 <AnalysisCard item={item as Drawn} locale={locale} feed/><span className="work-text"><b>{titleOf(item,locale)}</b><span className="work-note"/><small><span>{t(sectionById(sectionOf(item))!.name,locale)}</span></small></span></a></li>;
export const Icon=({d}:{d:string})=><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>;
const dayOf=(iso:string,l:Locale)=>new Intl.DateTimeFormat(locales[l].htmlLang,{month:l==='zh'?'long':'short',day:'numeric',timeZone:'UTC'}).format(new Date(iso));
const chosenCount=(n:number)=>({zh:`已选 ${n} 个`,en:`(${n} chosen)`});
export const icons={out:'M5 11 11 5M6 5h5v5',save:'M4 2.5h8v11L8 10.5l-4 3z',close:'M4 4l8 8M12 4l-8 8',copy:'M5.5 5.5h7v7h-7zM3.5 10.5v-7h7',prev:'M10 3 5 8l5 5',next:'M6 3l5 5-5 5',search:'M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM14 14l-3.5-3.5',filter:'M2.5 4h11M4.5 8h7M6.5 12h3'};
// The sorts the address can name; anything else is the default, Curated. `added` (Recently added) was the default until 2026-12-04.
const sortOf=(s:string|null)=>s==='name'||s==='checked'||s==='curated'||s==='added'?s:'default';
// Everything the record does not establish goes into the brief as an explicit unknown (RFC-003 §3).
export const unknowns=(item:Item,locale:Locale)=>[...(item.designer?[]:[m.unknownDesignerField]),...(item.mobile==='not-tested'?[m.unknownMobile]:[]),permissionOf(item)?m.unknownReuse:m.unknownRights].map(v=>t(v,locale)).join(t(m.listJoin,locale));
// A pack may name a reference this visitor is not shown: one taken off the site, or a video, which only the owner sees (2026-12-28).
// Any well-formed id is therefore kept, on this browser and in the account, and the page lists only what it knows, so nobody's notes are lost.
const wellFormed=(id:string)=>/^[a-z\d][\w-]*$/i.test(id);
const known=(id:string)=>!indexReady()||references.some(item=>item.id===id)||withdrawnReferences.some(item=>item.id===id);
const placeKey='variant-feed-place';
function loadPack():{selection:Pack;error:boolean}{try{const raw=localStorage.getItem(packKey);if(!raw)return {selection:{},error:false};return {selection:parsePack(JSON.parse(raw),wellFormed),error:false}}catch{return {selection:{},error:true}}}
// Before the first render: what that render shows (main.tsx waits for it). A feed page needs its first batch of cards and a reference its
// file; a sort, topic, type, filter, query or page number in the address picks other works, so those views load the index and their own.
export async function prepare(route:string,locale:Locale){const p=new URLSearchParams(location.search),detail=route.startsWith('/inspiration/')?route.slice(13):'',view=route.startsWith('/browse/')?route.slice(8):'';
 const chosen=['sort','topic','type','f','q'].some(k=>p.get(k))||Number(p.get('page'))>1;
 // The first render lists more than that when it has a saved pack, or an authorized submission the summary does not order.
 let saved=false;try{saved=Boolean(localStorage.getItem(packKey))}catch{/* no storage, no pack */}
 const index=()=>loadIndex().catch(()=>{});
 // An address without a file is the owner's video or nobody's page: the index tells (hasPublicPage). A detail also needs its parts (DetailMedia.tsx).
 // The section a detail came from (`in`) counts only if it has a tab, which the index tells too.
 if(detail){await Promise.all([ensure([detail],locale).then(()=>fileOf(detail)?undefined:index()),loadDetailMedia(),chosen||saved||authorizedReferences.length||p.get('in')?index():undefined]);
  if(p.get('q'))await loadFinder(locale).catch(()=>{});return}
 if(!chosen){await Promise.all([useCards(locale,view),saved||authorizedReferences.length?index():undefined]);return}
 // main.tsx has asked for the first batch whatever the address says, so its cards count as here.
 // A search shows what its small file finds, each work with its name at least; the notes and the pictures follow.
 await Promise.all([index(),useCards(locale,view),p.get('q')?loadFinder(locale).catch(()=>{}):undefined]);if(p.get('q'))return;
 const list=inView(locale,view);
 // The filter panel's code does the matching, and it loads after the first render.
 if(p.get('f')||!indexReady())return;
 const topic=inspirationTopics.find(t=>t.id===p.get('topic')),type=sectionById(view)?.types?.find(v=>v.id===p.get('type')),at=(Math.max(1,Math.floor(Number(p.get('page')))||1)-1)*perPage;
 // One place earlier than the page begins: on the home the sponsor's card moves every later work on by one.
 return ensureCards(sorted(list.filter(r=>(!topic||topic.items.includes(r.id))&&(!type||videoTypeOf(r)===type.id)),sortOf(p.get('sort')),locale).slice(Math.max(0,at-1),at+pageSize).map(r=>r.id),locale)}
// The search inside the feed (page-search.ts), fetched when a reader goes to its field or an address carries a query: first the finder by
// names, then the one that reads the notes too. Kept here so that `prepare` can have it before the first render.
let finder:Finder|null=null;
const loadFinder=(locale:Locale)=>finder?Promise.resolve(finder):import('./page-search').then(m=>m.byNames(locale)).then(f=>finder??=f);
const finishFinder=(locale:Locale,section:string)=>finder?.notes?Promise.resolve(finder):import('./page-search').then(m=>m.byNotes(locale,section)).then(f=>finder=f);
// The rows a view lists: a section's, or the home's.
const inView=(locale:Locale,view:string)=>referencesFor(locale).filter(r=>view?sectionOf(r)===view:!pageOf(r));
export function InspirationPage({detail='',section:sectionProp=''}:{detail?:string;section?:string}){
 const language = useLocale();useSyncExternalStore(subscribe,snapshot,snapshot);// re-renders as section chunks arrive
 // main.tsx loads the detail's parts before it renders one (prepare); a page mounted without that loads them here, then draws the detail.
 const [,partsReady]=useState(false);useEffect(()=>{if(detail&&!detailMedia())loadDetailMedia().then(()=>partsReady(true),()=>{})},[detail]);
 // Videos is a page of its own (pageOf): on it only creative videos count; everywhere else (Inspiration) they are left out.
 // A detail belongs to the page of its reference, so one opened by address lands in the right place.
 const all=referencesFor(language),[page]=useState(()=>sectionById(sectionProp)?.ownPage?sectionProp:detail?pageOf(all.find(r=>r.id===detail)??{category:'',tag:''}):'');
 // Until the index arrives (before the reader's first interaction) the rows are the first batch's, or the one reference's, and the
 // counts and tabs come from the summary, so this render is the prerendered one.
 const pending=!indexReady();
 const rows=all.filter(r=>pageOf(r)===page),total=pending?summary.total:rows.length,count=(c:string)=>pending?summary.counts[c]??0:rows.filter(i=>sectionOf(i)===c).length,tabs=pending?sections.filter(s=>summary.counts[s.id]):activeSections(rows),withdrawn=withdrawnReferences.find(r=>r.id===detail);const l=(k:keyof typeof m)=>t(m[k],language),fl=<K extends keyof typeof f>(k:K)=>t(f[k] as Localized<(typeof f)[K]['zh']>,language);// A section is the page's own address (/browse/<id>); a detail opened from one keeps it in `in` so Esc and the arrows stay inside it.
 // A reader can type into the prerendered search field while the section downloads.
 // Where React draws the page again it replaces that field on commit, so pick up edits before it does. A page taken over as it stands
 // (`data-prerendered` is still there, main.tsx) keeps the field, and its first render must match the HTML: the effect below reads it.
 const initialQuery=()=>{
  const input=import.meta.env.SSR?null:document.querySelector<HTMLInputElement>('#root:not([data-prerendered]) .insp-search input');
  return input&&input.value!==input.defaultValue?input.value:new URLSearchParams(location.search).get('q')??'';
 };
 const [section]=useState(()=>{const id=sectionProp||(detail?new URLSearchParams(location.search).get('in')??'':'');return tabs.some(s=>s.id===id)||(sectionProp&&new URLSearchParams(location.search).get('search')==='global'&&sectionById(id))?id:page});const sectionInfo=sectionById(section);const [query,setQuery]=useState(initialQuery);const [globalScope,setGlobalScope]=useState(()=>new URLSearchParams(location.search).get('search')==='global');const [prompt,setPrompt]=useState('');const [notice,setNotice]=useState('');const [topic,setTopic]=useState(()=>{const id=new URLSearchParams(location.search).get('topic');return inspirationTopics.some(t=>t.id===id)?id!:''});const activeTopic=inspirationTopics.find(t=>t.id===topic);const [type,setType]=useState(()=>{const id=new URLSearchParams(location.search).get('type');return (sectionInfo?.types??[]).some(v=>v.id===id)?id!:''});const [sort,setSort]=useState(()=>{const s=new URLSearchParams(location.search).get('sort');return sortOf(s)});const [filters,setFilters]=useState(()=>page?[]:parseFilters(new URLSearchParams(location.search).get('f')));const [visible,setVisible]=useState(pageSize);
 // `page` is a detail opened by its own address; `modal` is one opened from the grid over it.
 const [open,setOpen]=useState<{id:string;mode:'page'|'modal'}|null>(()=>rows.some(i=>i.id===detail)?{id:detail,mode:'page'}:null);
 const requestedOpen=useRef(open);
 const openItem=open?referenceOf(open.id):undefined;
 // The prerendered page already carries both; the rules (page-meta.ts) are fetched for a detail or a section, not for the home.
 // Until a section's index is in, its count is unknown and the prerendered title stays.
 const titleCount=sectionInfo?count(section):0;
 useEffect(()=>{if(withdrawn)return;let live=true;const put=(title:string,description:string)=>{document.title=title;document.querySelector('meta[name="description"]')?.setAttribute('content',description)};document.documentElement.lang=locales[language].htmlLang;
  if(!openItem&&!sectionInfo)put(t(f.docTitle,language),t(f.pageDescription,language)(total));
  else if(openItem||titleCount)void import('./page-meta').then(p=>{if(!live)return;if(openItem)put(p.detailTitle(openItem,language),p.detailDescription(openItem,language));else put(p.sectionTitle(sectionInfo!,titleCount,language),p.describe(t(sectionInfo!.intro,language)))},()=>{/* the page keeps the title it has */});
  return()=>{live=false}},[language,openItem,titleCount]);
 // With accounts on (src/account.ts) the pack is the signed-in user's; signed out it is empty and saving asks for sign-in.
 // The browser's old pack is imported on the first sign-in (mergePacks), then removed from this browser.
 const account=useAccount(),accounts=account.status!=='off',userId=account.status==='signed-in'?account.user!.id:'';
 const [initialPack]=useState(loadPack);const [selection,setSelection]=useState<Pack>(accounts?{}:initialPack.selection);const [storageError,setStorageError]=useState(accounts?false:initialPack.error);
 const [syncError,setSyncError]=useState(false);const synced=useRef('');const pendingWrite=useRef<ReturnType<typeof setTimeout>>(undefined);
 // `current` is the pack the visitor sees; edits made while the account's pack is still loading wait in `queued` and are
 // applied on top of it, so nothing done in that moment is lost.
 const current=useRef<Pack>(selection),queued=useRef<((p:Pack)=>Pack)[]>([]);
 const forgetLocal=()=>{try{localStorage.removeItem(packKey)}catch{/* nothing left to import */}};
 const [writer]=useState(()=>createPackWriter(writePack,ok=>setSyncError(!ok),forgetLocal));
 useEffect(()=>{if(!accounts)return;synced.current='';queued.current=[];clearTimeout(pendingWrite.current);if(!userId){current.current={};setSelection({});return}let live=true;
  Promise.all([readPack(userId),loadIndex().catch(()=>{})]).then(([raw])=>{if(!live)return;let mine:Pack={};try{mine=parsePack(raw??{},wellFormed)}catch{mine={}}
   const local=loadPack(),hadLocal=!local.error&&Object.keys(local.selection).length>0,{pack,changed}=mergePacks(mine,local.error?{}:local.selection);
   const pending=takePending(),resumed=Boolean(pending&&known(pending)&&!pack[pending]);if(resumed)pack[pending!]={use:'',avoid:''};
   const edits=queued.current;queued.current=[];const next=edits.reduce((p,fn)=>fn(p),pack);
   current.current=next;setSelection(next);synced.current=userId;setSyncError(false);
   if(changed||resumed||edits.length)writer.push(userId,next,hadLocal&&changed);if(hadLocal&&!changed)forgetLocal()}).catch(()=>{if(live)setSyncError(true)});
  return()=>{live=false}},[userId]);
 function edit(fn:(p:Pack)=>Pack){const next=fn(current.current);current.current=next;setSelection(next);
  if(accounts){if(!userId)return;if(synced.current!==userId){queued.current.push(fn);return}clearTimeout(pendingWrite.current);pendingWrite.current=setTimeout(()=>writer.push(userId,current.current),400);return}
  try{if(initialPack.error)throw new Error();localStorage.setItem(packKey,JSON.stringify(next));setStorageError(false)}catch{setStorageError(true)}}
 // Saving and briefs need an account when accounts are on; the reference asked for is saved once the visitor is back signed in.
 const needAccount=(reason:'save'|'brief',id?:string)=>{if(!accounts||userId)return false;if(id)rememberPending(id);openSignIn(reason);return true};
 const selected=all.filter(item=>selection[item.id]),unavailable=withdrawnReferences.filter(item=>selection[item.id]);
 function toggleSelection(id:string){if(needAccount('save',selection[id]?undefined:id))return;edit(p=>{const next={...p};if(next[id])delete next[id];else next[id]={use:'',avoid:''};return next})}
 function updateIntent(id:string,field:'use'|'avoid',value:string){edit(p=>p[id]?{...p,[id]:{...p[id],[field]:value}}:p)}
 // The pack brief quotes each record, so the selected ones are fetched first.
 function createPack(){if(needAccount('brief'))return;setNotice('');setBriefFailed(false);Promise.all([loadDetailMedia(),ensure(selected.map(r=>r.id))]).then(()=>{if(!selected.every(r=>referenceOf(r.id))){setBriefFailed(true);return}const {briefs}=detailMedia()!;setPrompt(t(briefs.packHead,language).concat(selected.flatMap(r=>{const item=referenceOf(r.id);return item?[t(briefs.packItem,language)(item,selection[item.id],unknowns(item,language))]:[]})).join('\n'))},()=>setBriefFailed(true))}
 const [briefFailed,setBriefFailed]=useState(false);
 const briefRef=useRef<HTMLElement>(null);
 useEffect(()=>{if(prompt){briefRef.current?.focus({preventScroll:true});briefRef.current?.scrollIntoView({block:'center',behavior:'instant'});}},[prompt]);
 // The default is Curated (src/curated-order.ts: library score, freshness, no long runs of one section, tag, author or gallery);
 // Recently added sorts by the commit that first collected each reference, not its later review date. `?sort=curated` is the
 // editorial (file) order, as it always was, so old links keep working.
 // A search answers from the names first and from the notes when they are here (page-search.ts). A query handed over by the site-wide
 // search (`globalQuery`) matches as it did there.
 const typed=query.trim(),globalQuery=globalScope?typed:'';
 const videos=useVideos(),[found,setFound]=useState(finder),[searchFailed,setSearchFailed]=useState(false);
 // The query whose results by name were on screen when the notes arrived: they keep their places and what the notes add stands after them,
 // until the reader types on.
 const [early,setEarly]=useState(''),onScreen=useRef('');onScreen.current=found&&!found.notes?typed:'';
 useEffect(()=>{if(!typed||found?.notes)return;let live=true;setSearchFailed(false);
  const put=(f:Finder)=>{if(!live)return;if(f.notes&&onScreen.current)setEarly(onScreen.current);setFound(f)};
  loadFinder(language).then(f=>{put(f);return finishFinder(language,section)}).then(put).catch(()=>{if(live)setSearchFailed(true)});
  return()=>{live=false}},[Boolean(typed)]);
 // The owner's Videos came or left: their entries with them.
 const hadVideos=useRef(videos);useEffect(()=>{if(hadVideos.current===videos)return;hadVideos.current=videos;finder=null;if(!typed){setFound(null);return}let live=true;finishFinder(language,section).then(f=>{if(live)setFound(f)},()=>{});return()=>{live=false}},[videos]);
 useEffect(()=>{if(early&&typed!==early)setEarly('')},[typed]);
 const hits=useMemo(()=>typed&&found?(found.notes??found.names)(typed,globalScope):null,[typed,globalScope,found]);
 const held=useMemo(()=>typed&&typed===early&&found?.notes?found.names(typed,globalScope):null,[typed,early,globalScope,found]);
 const waiting=Boolean(typed&&(!hits||pending)),waitingNotes=Boolean(typed&&!waiting&&!found?.notes);
 // `scoped` is everything but the facet filters: the panel counts over it, so each value says what choosing it would show.
 const scoped=rows.filter(r=>(!section||sectionOf(r)===section)&&(!activeTopic||activeTopic.items.includes(r.id))&&(!type||!sectionInfo?.types||videoTypeOf(r)===type)&&(!typed||Boolean(hits?.has(r.id))));
 // The panel module carries the matching too; until it arrives a filtered feed is empty, as it is until the index brings `fx`.
 const [Panel,setPanel]=useState<null|typeof import('./FilterPanel')>(null),[filtering,setFiltering]=useState(false);
 const keep=useMemo(()=>filters.length&&Panel?Panel.matcher(filters):null,[filters.join(','),Panel]),matches=filters.length?keep?scoped.filter(r=>keep(r.fx)):[]:scoped;
 const [pageNo,setPageNo]=useState(()=>Math.max(1,Math.floor(Number(new URLSearchParams(location.search).get('page')))||1));
 // Curated spreads makers and tags over the whole list, so the two parts of a held search are sorted apart.
 const results=useMemo(()=>pending?matches:held?[...sorted(matches.filter(r=>held.has(r.id)),sort,language),...sorted(matches.filter(r=>!held.has(r.id)),sort,language)]:sorted(matches,sort,language),[matches.map(r=>r.id).join(' '),sort,pending,held]);
 // Cards render from records or first-page cards; the rows on screen with neither ask for their batch, and the store re-renders the page when it lands.
 // `counted` and `pageLength` are the numbers the full list gives: the summary's while the rows are only the first page's.
 const counted=waiting?0:pending&&matches.length===rows.length?section?count(section):total:results.length;
 // The default home opens with an issue (reference-library.ts `frontOf`): its picks stand above the grid, which does not repeat them.
 const home=!page&&!section,atHome=home&&sort==='default'&&!activeTopic&&!filters.length&&!typed,front=atHome?frontOf(language):undefined,ordered=homeOrder(results,front),grid=front?ordered.filter(r=>!front.ids.includes(r.id)):ordered;
 // It also keeps one place for the sponsor card (`null`); a section, topic, filter, search or chosen sort has neither.
 const places:(Row|null)[]=atHome?withSponsor(grid):grid,filled=counted-(ordered.length-grid.length)+(atHome?1:0);
 const pages=Math.max(1,Math.ceil(filled/perPage)),pageAt=waiting?pageNo:Math.min(pageNo,pages),pageResults=places.slice((pageAt-1)*perPage,pageAt*perPage);
 const pageLength=pending?Math.max(0,Math.min(perPage,filled-(pageAt-1)*perPage)):pageResults.length;
 const shown=pageResults.slice(0,visible);
 // In a search every result has its place from the start: one whose card is still on its way shows its name.
 const cards=shown.flatMap(r=>r?cardOf(r.id)??(typed?{...r,titleZh:found?.title(r.id),waits:true as const}:[]):[null]),missing=shown.flatMap(r=>!r||cardOf(r.id)?[]:r.id).join(' ');
 // A detail on its own page draws no grid, so it asks for nothing more than its own record.
 // The index has stored names only, so a Chinese page takes the titles of the pack's works from their cards.
 const untitled=language==='zh'?selected.flatMap(r=>cardOf(r.id)?[]:r.id).join(' '):'';
 useEffect(()=>{if(untitled&&open?.mode!=='page')void ensureCards(untitled.split(' '))},[untitled,open?.mode]);
 useEffect(()=>{if(open?.mode==='page')return;if(missing)void ensureCards(missing.split(' '));},[missing,open?.mode]);
 // The reader's first touch, key, focus or scroll on a feed fetches the index (once), so whatever they do next has every row. A
 // reference's own page needs none of it until they leave for the feed (`close`).
 useEffect(()=>{if(indexReady()||open?.mode==='page')return;const intents=['pointerdown','keydown','touchstart','focusin','scroll','wheel'],go=()=>{stop();void loadIndex().catch(()=>{})},stop=()=>intents.forEach(e=>removeEventListener(e,go,true));
  intents.forEach(e=>addEventListener(e,go,{capture:true,passive:true}));return stop},[open?.mode==='page']);
 // So does any view past the default one that comes without such an event: a select changed by assistive technology, a
 // grid on a tall screen that asks for a second page by itself. Until the index is here that view shows the first page's rows.
 const pastDefault=sort!=='default'||Boolean(query||topic||type||filters.length)||pageNo>1||visible>pageSize||Object.keys(selection).length>0;
 useEffect(()=>{if(pending&&pastDefault)void loadIndex().catch(()=>{})},[pending,pastDefault]);
 // A render that came without `prepare` (no summary yet) has nothing to show until the index is here.
 useEffect(()=>{if(pending&&!summary.total&&open?.mode!=='page')void loadIndex().catch(()=>{})},[]);
 async function copy(){try{await navigator.clipboard.writeText(prompt);setNotice(l('copied'))}catch{setNotice(l('copyManually'))}}
 useEffect(()=>{if(detail&&!withdrawn&&!all.some(i=>i.id===detail))history.replaceState(null,'',localePath('/',language)+location.search)},[detail]);
 // A section with no reference has no page; its address falls back to the feed instead of showing the feed twice.
 useEffect(()=>{if(sectionProp&&!globalQuery&&!tabs.some(s=>s.id===sectionProp))history.replaceState(null,'',localePath('/',language)+location.search)},[]);
 const pushed=useRef(false),returnTo=useRef<{x:number;y:number;opener:HTMLElement|null}|null>(null);
 const fromGrid=useRef(!detail),dialogRef=useRef<HTMLDialogElement>(null);
 // The picture that travels between a card and its detail (view-transition.ts): the card's, unless a detail is showing its own.
 // Closing by Back carries no id, so it is the one last opened.
 const lastOpen=useRef(''),coverOf=(id=lastOpen.current)=>{lastOpen.current=id;return()=>dialogRef.current?.open?null:gridRef.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]>:first-child`)};
 const remember=()=>{returnTo.current={x:scrollX,y:scrollY,opener:document.activeElement instanceof HTMLElement?document.activeElement:null}};
 useEffect(()=>{const onPop=()=>{const id=parseLocale(location.pathname).route.split('/')[2]??'';
  // Back or Forward before the index is here, to a reference the rows do not name yet.
  if(id&&!indexReady()&&!referencesFor(language).some(i=>i.id===id)){void loadIndex().then(onPop,()=>location.reload());return}pushed.current=false;
  const valid=referencesFor(language).some(i=>i.id===id&&pageOf(i)===page);if(valid&&fromGrid.current&&!returnTo.current)remember();
  const next=valid?{id,mode:fromGrid.current?'modal' as const:'page' as const}:null;requestedOpen.current=next;
  const apply=()=>transition(()=>{setOpen(next&&referenceOf(next.id)&&detailMedia()?next:null);
   const params=new URLSearchParams(location.search),s=params.get('sort');setTopic(params.get('topic')??'');setFilters(page?[]:parseFilters(params.get('f')));setType((sectionInfo?.types??[]).some(v=>v.id===params.get('type'))?params.get('type')!:'');setQuery(params.get('q')??'');setGlobalScope(params.get('search')==='global');setSort(sortOf(s));setPageNo(Math.max(1,Math.floor(Number(params.get('page')))||1))},coverOf(next?.id));
  // Whatever happens to the fetch, the visitor's Back press is answered: a detail whose record never arrives leaves the grid in place.
  if(next&&!(referenceOf(next.id)&&detailMedia()))Promise.all([ensure([next.id]),loadDetailMedia()]).then(()=>{if(requestedOpen.current===next)apply()},()=>{if(requestedOpen.current===next)apply()});else apply();
 };addEventListener('popstate',onPop);return()=>removeEventListener('popstate',onPop)},[]);
 useEffect(()=>{const url=new URL(location.href);for(const [key,value] of Object.entries({topic,type:sectionInfo?.types?type:'',f:serializeFilters(filters),q:query,search:globalQuery?'global':'',sort:sort==='default'?'':sort,page:pageAt>1?String(pageAt):''})){if(value)url.searchParams.set(key,value);else url.searchParams.delete(key)}history.replaceState(history.state,'',url.pathname+url.search+url.hash)},[topic,type,filters.join(','),query,globalQuery,sort,pageAt]);
 const inQuery=(drop=false)=>{const p=new URLSearchParams(location.search);if(drop||!section)p.delete('in');else p.set('in',section);const q=p.toString();return q?'?'+q:''};
 // A pointer over a card or focus on it starts fetching what its detail needs, so opening it seldom waits.
 const prefetchDetail=(id:string)=>{void ensure([id]);void loadDetailMedia()};
// A reference outside the fetched sections is shown once its record is here; a newer request in the meantime wins.
 function show(id:string,mode:'page'|'modal'){if(!requestedOpen.current&&mode==='modal')remember();const request={id,mode};requestedOpen.current=request;const address=localePath(`/inspiration/${id}`,language)+inQuery();const go=()=>{const cover=coverOf(id);const update=()=>{
  if(parseLocale(location.pathname).route!==`/inspiration/${id}`){if(open)history.replaceState(null,'',localePath(`/inspiration/${id}`,language)+inQuery());else{history.pushState(null,'',localePath(`/inspiration/${id}`,language)+inQuery());pushed.current=true}}
  setOpen({id,mode});if(mode==='page')window.scrollTo({top:0,behavior:'instant'});else if(dialogRef.current)dialogRef.current.scrollTop=0;
 };
 // A new item replaces the contents of the same surface. Keep its controls live
 // between rapid Next, Previous and Close clicks; animate only entry from the feed.
 if(open)update();else transition(update,cover)};

 // A record that did not arrive (its chunk failed) never opens as an empty layer: the address is followed instead, which loads the page on its own.
 const finish=()=>{if(requestedOpen.current!==request)return;if(referenceOf(id))go();else location.assign(address)};
 // On its own page a reference also shows what only its file has (related works, collections).
 if(referenceOf(id)&&detailMedia()&&(mode==='modal'||fileOf(id)))go();else Promise.all([ensure([id]),loadDetailMedia()]).then(finish,()=>{if(requestedOpen.current===request)location.assign(address)})}
 function close(){requestedOpen.current=null;if(pushed.current){pushed.current=false;history.back();return}
  const feed=localePath(sectionPath(section),language)+inQuery(true),go=()=>transition(()=>{history.replaceState(null,'',feed);setOpen(null)},coverOf());
  // A reference's own page has no feed behind it yet: its index and first cards come before the page changes.
  if(open?.mode==='page')void Promise.all([loadIndex(),useCards(language,section)]).then(()=>{if(!requestedOpen.current)go()},()=>location.assign(feed));else go()}
 // Track requested navigation immediately: transition callbacks may lag behind several key presses.
 const stepNow=useRef(step);stepNow.current=step;
 function step(by:number){const current=requestedOpen.current;if(!current)return;
  // Without the index, the reference's own file names its neighbours in the feed it was opened from; a view past the default waits for the index.
  const near=pastDefault?undefined:fileOf(current.id)?.near[section];if(near){show(near[by<0?0:1],current.mode);return}
  if(pending){void loadIndex().then(()=>stepNow.current(by),()=>{});return}
  const list=ordered.some(r=>r.id===current.id)?ordered:rows;/* the order the feed shows */const at=list.findIndex(r=>r.id===current.id);if(at<0)return;show(list[(at+by+list.length)%list.length].id,current.mode);
  // The one after it, so a reader going through the works seldom waits.
  void ensure([list[(at+2*by+2*list.length)%list.length].id])}
 useLayoutEffect(()=>{const d=dialogRef.current;if(!d)return;if(open?.mode==='modal'&&!d.open)d.showModal();if(open?.mode!=='modal'&&d.open)d.close();
  if(!open&&returnTo.current){const saved=returnTo.current;returnTo.current=null;saved.opener?.focus({preventScroll:true});scrollTo({left:saved.x,top:saved.y,behavior:'instant'});}
 },[open]);
 useEffect(()=>{if(open?.mode!=='page')return;const onKey=(e:KeyboardEvent)=>{if(e.defaultPrevented||document.querySelector('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey||e.target instanceof HTMLElement&&e.target.closest('input,textarea,select,video,iframe,[contenteditable="true"]'))return;if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}};addEventListener('keydown',onKey);return()=>removeEventListener('keydown',onKey)},[open,results]);
 const searchRef=useRef<HTMLInputElement>(null),sortRef=useRef<HTMLSelectElement>(null);
 // On a page taken over as it stands: what the reader typed or chose before the script ran.
 useEffect(()=>{const typed=searchRef.current?.value,chosen=sortOf(sortRef.current?.value??null);if(typed&&typed!==query)setQuery(typed);if(sortRef.current&&chosen!==sort)setSort(chosen)},[]);
 // Phones search in a full-screen sheet (SearchSheet.tsx), fetched the first time it opens; desktop keeps the field in the bar.
 const [Sheet,setSheet]=useState<null|typeof import('./SearchSheet').SearchSheet>(null),[searching,setSearching]=useState(false);
 const openSearch=()=>{void loadFinder(language).catch(()=>{});return Promise.all([import('./SearchSheet'),loadIndex().catch(()=>{})]).then(([mod])=>{setSheet(()=>mod.SearchSheet);setSearching(true)})};
 // The filter panel (FilterPanel.tsx) loads the first time it opens or a link carries `?f=`; it needs the index for its counts.
  const loadPanel=()=>import('./FilterPanel').then(mod=>setPanel(mod));
 useEffect(()=>{if(filters.length&&!Panel)void loadPanel()},[filters.length>0]);
 // Under 1024px the panel stands above the feed: when it goes, the feed glides up into its place.
 const closeFilters=()=>{const h=innerWidth<1024&&document.getElementById('filter-panel')?.offsetHeight;setFiltering(false);if(h)settle(gridRef.current,{translate:[`0 ${h}px`,'0 0']})};
 const openFilters=()=>{if(filtering){closeFilters();return}void Promise.all([loadPanel(),loadIndex().catch(()=>{})]).then(()=>setFiltering(true))};
 const changeFilters=(next:string[])=>filter(()=>setFilters(next));
 const fromSheet=(update:()=>void)=>{setSearching(false);scrollTo({top:0,behavior:'instant'});filter(update)};
 // Phones reach search from a field docked above the bottom tab bar, within thumb reach (maintainer, 2026-11-23). It is portalled
 // to <body> (the frosted panel would trap a fixed element) and mounts only on the client; desktop keeps the field in the bar.
 const [docked,setDocked]=useState(false);useEffect(()=>setDocked(true),[]);
 // Each tab is a static page: fetch it as soon as the pointer or finger is on the link, and keep the current tab in view when the row scrolls.
 const pillsRef=useRef<HTMLElement>(null),prefetched=useRef(new Set<string>());
 const prefetch=(e:{currentTarget:HTMLAnchorElement})=>{const href=e.currentTarget.getAttribute('href')??'';if(!href||prefetched.current.has(href))return;prefetched.current.add(href);const link=document.createElement('link');link.rel='prefetch';link.href=href;link.as='document';document.head.append(link)};
 useEffect(()=>{const row=pillsRef.current,tab=row?.querySelector<HTMLElement>('[aria-current=page]');if(row&&tab)row.scrollLeft=tab.offsetLeft-(row.clientWidth-tab.offsetWidth)/2},[section]);
 // / focuses this feed's own field; ⌘K / Ctrl+K opens the site-wide search (SiteChrome.tsx SearchButton).
 useEffect(()=>{const onKey=(e:KeyboardEvent)=>{const k=e.key.toLowerCase(),typing=e.target instanceof HTMLElement&&e.target.closest('input,textarea,select,[contenteditable],dialog[open],[role=dialog]');if(k==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!typing&&searchRef.current?.offsetParent){e.preventDefault();searchRef.current.focus()}};addEventListener('keydown',onKey);return()=>removeEventListener('keydown',onKey)},[]);
 // The feed is one horizontal strip: arrows and a progress line stand in for the page scrollbar.
 // The feed is a vertical grid on every screen (maintainer, 2026-11-22: scrolling down is what visitors expect; the desktop
 // three-row sideways strip is gone). The next page loads when the sentinel under the grid nears the screen.
 // A type switch scrolls to the top first (instantly), or the shorter list would leave the sentinel in view and page on.
 const moreRef=useRef<HTMLDivElement>(null),countRef=useRef<HTMLParagraphElement>(null),pageFocus=useRef(false);
 const gridRef=useRef<HTMLUListElement>(null);
 // A reader who goes back (or reloads) far down a feed finds the batches they had and the card they left, where it stood. The browser
 // restores a height only if the page already has it, and this one starts with one batch, so the tab keeps how many works were drawn,
 // which one was at the top of the screen and its distance from it (a height would be off once a font or a line wrap changes the page
 // above). Session storage, because what `pagehide` writes to the history entry is lost on some reloads. The reader's own scroll, key or
 // tap in the meantime wins. A page kept in the back/forward cache never left.
 const back=useRef<{n:number;i:number;top:number}|null>(null),here=()=>location.pathname+location.search;
 useLayoutEffect(()=>{let left;try{left=JSON.parse(sessionStorage.getItem(placeKey)??'null')}catch{/* no storage: the browser does what it can */}
  if(open||left?.at!==here()||(performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming|undefined)?.type==='navigate')return;
  back.current=left;setVisible(left.n);const stop=()=>{back.current=null},own=['wheel','touchstart','keydown','pointerdown'];own.forEach(e=>addEventListener(e,stop,{passive:true}));return()=>own.forEach(e=>removeEventListener(e,stop))},[]);
 useLayoutEffect(()=>{const left=back.current;if(!left||pending||waiting||missing||visible<Math.min(left.n,pageLength))return;back.current=null;const card=gridRef.current?.children[left.i];if(card)scrollBy({top:card.getBoundingClientRect().top-left.top,behavior:'instant'})});
 // Past the first batch the browser leaves the place to us.
 useEffect(()=>{history.scrollRestoration=visible>pageSize?'manual':'auto'},[visible]);
 const leaving=useRef(()=>{});leaving.current=()=>{const tops=!open&&visible>pageSize?[...gridRef.current?.children??[]].map(c=>c.getBoundingClientRect().top):[],i=tops.findIndex(y=>y>0);
  try{if(i<0)sessionStorage.removeItem(placeKey);else sessionStorage.setItem(placeKey,JSON.stringify({at:here(),n:visible,i,top:tops[i]}))}catch{/* as above */}};
 useEffect(()=>{const go=()=>leaving.current();addEventListener('pagehide',go);return()=>removeEventListener('pagehide',go)},[]);
 // The one card a placement widens (sponsor-slots.ts `sponsoredNow`): none unless a record says so.
 const day=useSponsorDay(),wide=cards.find(c=>c&&sponsoredNow(c,day));
 // A page's cards render only once their batch arrives (reference-library.ts); until then the grid is short and the
 // sentinel sits in view, so the next page waits until every card already asked for is on screen, or every page would mount at once.
 const allShown=!missing;
 // A detail opened by its own address renders no feed; closing it mounts the sentinel, which needs a fresh observer.
 const feedMounted=open?.mode!=='page';
 useEffect(()=>{const el=moreRef.current;if(!el||!allShown||!('IntersectionObserver' in window))return;// One call can hold several reports (a jump while the page is busy); any of them in view counts.
  const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&visible<pageLength)setVisible(v=>v+pageSize)},{rootMargin:'0px 0px 600px 0px'});io.observe(el);return()=>io.disconnect()},[visible,pageLength,allShown,feedMounted]);
 // Independent filter changes must apply immediately; the shared animation queue keeps only its latest update.
 // Leaving the default view takes the block above the grid away, so the results start at the top.
 const wasHome=useRef(atHome);useEffect(()=>{if(wasHome.current&&!atHome)scrollTo({top:0,behavior:'instant'});wasHome.current=atHome},[atHome]);
 const filter=(update:()=>void)=>{update();setVisible(pageSize);setPageNo(1);settle(gridRef.current)};
 // A page is its own history entry, so Back returns to the page before; the URL effect above keeps the other filters.
 const goToPage=(n:number)=>{pageFocus.current=true;const url=new URL(location.href);if(n>1)url.searchParams.set('page',String(n));else url.searchParams.delete('page');history.pushState(history.state,'',url.pathname+url.search+url.hash);scrollTo({top:0,behavior:'instant'});setVisible(pageSize);setPageNo(n);settle(gridRef.current)};
 // Every page number while there are few; with many, the first, the last and the current one with its neighbours.
 useEffect(()=>{if(pageFocus.current){pageFocus.current=false;countRef.current?.focus({preventScroll:true})}},[pageAt]);
 // The detail itself is in the on-demand part (DetailView.tsx); nothing opens one before that part is here.
 const detailView=(item:Item,asPage:boolean)=>{const parts=detailMedia();return parts&&<parts.DetailView item={item} asPage={asPage} language={language} section={section} rows={rows} saved={Boolean(selection[item.id])} onSave={()=>toggleSelection(item.id)} allowBrief={()=>!needAccount('brief')} onStep={step} onClose={close}/>};
 const tail=<>
  {unavailable.length>0&&<section className="inspiration-pack reference-removed-pack"><h2>{l('withdrawnPack')}</h2>{unavailable.map(r=><div key={r.id}><h3>{r.name}</h3><p>{l('withdrawnNote')}</p><p>{selection[r.id].use}</p><p>{selection[r.id].avoid}</p><button onClick={()=>toggleSelection(r.id)}>{l('remove')}</button></div>)}</section>}
  {storageError&&<p role="alert" className="inspiration-count">{l('storageError')}</p>}{syncError&&<p role="alert" className="inspiration-count">{l('syncError')}</p>}
  {selected.length>0&&<section className="inspiration-pack" aria-labelledby="pack-title"><h2 id="pack-title">{l('pack')} ({selected.length})</h2><p>{l(accounts?'packNoteAccount':'packNote')}</p>{selected.map(item=><fieldset key={item.id}><legend>{titleOf(cardOf(item.id)??item,language)}</legend><label>{l('useFor')}<textarea aria-label={l('useFor')} value={selection[item.id].use} onChange={e=>updateIntent(item.id,'use',e.target.value)}/></label><label>{l('avoid')}<textarea aria-label={l('avoid')} value={selection[item.id].avoid} onChange={e=>updateIntent(item.id,'avoid',e.target.value)}/></label><button type="button" onClick={()=>toggleSelection(item.id)}>{l('remove')}</button></fieldset>)}<button className="content-button" onClick={createPack}>{l('packBrief')}</button>{briefFailed&&<p role="alert">{t(screen.loadFailed,language)} <button type="button" onClick={()=>location.reload()}>{t(screen.retry,language)}</button></p>}</section>}
  {prompt&&<section ref={briefRef} tabIndex={-1} className="inspiration-brief" aria-labelledby="reference-brief-title"><h2 id="reference-brief-title">{l('takeIt')}</h2><textarea aria-label={l('briefLabel')} readOnly value={prompt} rows={6}/><button className="content-button" onClick={copy}>{l('copyBrief')}</button><button className="inspiration-dismiss" onClick={()=>{setPrompt('');setNotice('')}}>{l('dismiss')}</button><p role="status">{notice}</p></section>}
 </>;
 // On its own page (Videos) the types are the page's only categories, in the place of the Inspiration tabs.
 const countLine=<p className="inspiration-count" role="status" ref={countRef} tabIndex={-1}>{counted} {l('references')}</p>;
 const sortOptions=<><option value="default">{l('curated')}</option><option value="added">{l('added')}</option><option value="curated">{l('original')}</option><option value="checked">{l('recent')}</option><option value="name">{l('byName')}</option></>;
 const colon=t(f.colon,language);
 // A section with no match says when another one has some.
 const elsewhere=Boolean(section&&hits&&counted===0&&rows.some(r=>hits.has(r.id)));
 const clearQuery=()=>{setQuery('');setGlobalScope(false)};
 const clearAll=()=>filter(()=>{setTopic('');setType('');setFilters([]);clearQuery()});
 const Empty=videosPart()?.VideosEmpty,types=(sectionInfo?.types??[]).map(v=>({...v,count:pending?summary.types?.[v.id]??0:rows.filter(r=>sectionOf(r)===section&&videoTypeOf(r)===v.id).length})).filter(v=>v.count);
 const typeRow=<div className={`insp-types${page?' insp-types-main':''}`} role="group" aria-label={l('videoType')}>{[{id:'',name:{zh:'全部',en:'All'},count:count(section)},...types].map(v=><button key={v.id||'all'} type="button" aria-pressed={type===v.id} onClick={()=>{scrollTo({top:0,behavior:'instant'});filter(()=>setType(v.id))}}>{t(v.name,language)} <small aria-hidden="true">{v.count}</small></button>)}</div>;
 // On Videos the handle line names the type too, but only in the All view (the type tabs already filter the rest).
 const typeNameOf=(item:Drawn)=>page&&!type?sectionInfo?.types?.find(v=>v.id===videoTypeOf(item))?.name:undefined;
 const header=<SiteHeader language={language} page="inspiration" inspirationCategory={section}/>;
 // The feed comes first: the rights notice closes the page on every width (.insp-end; phones since 2026-11, desktop since 2026-12-25).
 // Phones move the links there too; both copies of the links are in the HTML and CSS shows one per width.
 const pageLinkItems=<>{section&&!page&&<a href={localePath('/collections',language)}>{l('collections')}</a>}{showCases&&!page&&<a href={localePath('/cases',language)}>{l('casesEntry')}</a>}<a href={localePath('/submit',language)}>{l('submissions')}</a></>;
 const rightsItems=<>{l('rights')} <a href={localePath('/submit',language)+'#display'}>{l('rightsMore')}</a></>;
 const showIssue=front&&pageAt===1;
 const card=(item:typeof cards[number],why=false)=>{if(!item)return <HomeSponsor key="sponsor" language={language}/>;if('waits' in item)return waitingCard(item,language,()=>show(item.id,'modal'));const media=mediaFor(item),post=postOf(item),authorized=permissionOf(item),name=titleOf(item,language),paid=sponsoredNow(item,day),kind=typeNameOf(item);
    const marks=[paid&&l('sponsored'),aiMade(item)&&'AI'].filter(Boolean).join(' · ');
    return <li key={item.id} className={`insp-card${media?' insp-vcard':''}${item===wide?' is-sponsored':''}`} style={cropOf(item)} data-added-at={item.addedAt}>
    <a className="insp-card-open" href={localePath(`/inspiration/${item.id}`,language)} data-id={item.id} aria-label={page?`${name}：${cardFocus(t(item.focus,language))}（${t(sectionById(sectionOf(item))!.name,language)} · ${rightsLabel(item,language)}${paid?` · ${l('sponsored')}`:''}${aiMade(item)?` · ${l('aiMade')}`:''}）`:undefined} onPointerEnter={()=>prefetchDetail(item.id)} onFocus={()=>prefetchDetail(item.id)} onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();show(item.id,'modal')}}>
     <ReferenceCover item={item} locale={language} feed={!page} first={item.id===(showIssue?front.ids[0]:cards[0]?.id)}/>{marks&&<span className="insp-card-ai" aria-hidden="true">{marks}</span>}
     <CardText item={item} locale={language} why={why} note={!page} avatar={media?.avatar&&<img className="insp-vcard-avatar" src={media.avatar} width="20" height="20" loading="lazy" decoding="async" alt={page&&post?`${post.author} @${post.handle}`:''} referrerPolicy="no-referrer" onError={e=>{e.currentTarget.style.display='none'}}/>}>
      {!section&&<span className="insp-card-in"> · {t(sectionById(sectionOf(item))!.name,language)}</span>}{authorized&&` · ${rightsLabel(item,language)}`}{kind&&<span className="insp-card-kind"> · {t(kind,language)}</span>}
      {!page&&<span className="insp-visually-hidden">{[paid?l('sponsored'):'',authorized?'':rightsLabel(item,language),aiMade(item)?l('aiMade'):''].filter(Boolean).map(v=>` · ${v}`)}</span>}</CardText>
    </a>
    {!page&&<button type="button" className="insp-card-save" onClick={()=>toggleSelection(item.id)} aria-pressed={Boolean(selection[item.id])} aria-label={`${l(selection[item.id]?'removePack':'addPack')}${colon}${name}`}><Icon d={icons.save}/></button>}
    <a className="insp-card-out" href={item.url} target="_blank" rel={paid?'sponsored noreferrer':'noreferrer'} aria-label={`${l(post?'openOnX':'openSource')}${colon}${name}`}><Icon d={icons.out}/></a>
   </li>};
 if(withdrawn)return <WithdrawnReferencePage record={withdrawn}/>;
 if(open?.mode==='page'&&openItem)return <main className={`content-page inspiration-page${page?' insp-videos-page':''}`}>{header}<div className="site-shell insp-page-detail">{detailView(openItem,true)}{tail}</div><SiteFooter language={language}/></main>;
 return <main className={`content-page inspiration-page${page?' insp-videos-page':''}`}>{header}
  <header className="site-shell insp-head">
   <div className="insp-title"><h1>{sectionInfo?t(sectionInfo.title,language):marked(l('title'),l('titleMark'),language)}</h1>{!page&&<><p>{sectionInfo?t(sectionInfo.intro,language):l('intro')}</p><p className="insp-links">{pageLinkItems}</p></>}</div>
  </header>
  {showIssue&&<><section className="site-shell home-issue" aria-labelledby="home-issue">
   <div className="home-issue-head"><h2 id="home-issue">{fl('issue')(front.no)}</h2><p>{dayOf(front.from,language)} – {dayOf(front.to,language)}</p>{front.note&&<p>{front.note}</p>}</div>
   <ul className="inspiration-grid work-grid insp-feed home-picks">{front.ids.flatMap(id=>cardOf(id)??[]).map(item=>card(item,true))}</ul></section>
   <h2 className="site-shell home-all">{l('allWorks')}</h2></>}
  <div className="insp-bar"><div className="site-shell">
   {page?typeRow:<nav className="insp-pills" aria-label={l('refType')} ref={pillsRef}>{[{id:'',name:{zh:'全部',en:'All'}},...tabs].map(c=><a key={c.id||'all'} href={localePath(sectionPath(c.id),language)} aria-current={section===c.id?'page':undefined} onPointerEnter={prefetch} onFocus={prefetch} onTouchStart={prefetch}>{t(c.name,language)}{!home&&<> <small aria-hidden="true">{c.id?count(c.id):total}</small></>}</a>)}</nav>}
   
   <label className="insp-search"><Icon d={icons.search}/><span className="insp-visually-hidden">{l('search')}</span><input ref={searchRef} type="search" value={query} onFocus={()=>void loadFinder(language).catch(()=>{})} onChange={e=>{setQuery(e.target.value);if(!e.target.value.trim())setGlobalScope(false);setVisible(pageSize);setPageNo(1)}} placeholder={l('searchHint')}/></label>
   <select ref={sortRef} aria-label={l('sort')} value={sort} onChange={e=>{const v=e.target.value;filter(()=>setSort(v))}}>{sortOptions}</select>
   {!page&&<button type="button" className="insp-filter-open" aria-expanded={filtering} aria-controls="filter-panel" onClick={openFilters}><Icon d={icons.filter}/>{l('filters')}{filters.length>0&&<><small aria-hidden="true">{filters.length}</small><span className="insp-visually-hidden">{t(chosenCount(filters.length),language)}</span></>}</button>}
  </div>{sectionInfo?.types&&!page&&<div className="site-shell">{typeRow}</div>}</div>
  <section className="site-shell insp-body">
   {/* Phones: results of a search or topic get the query chip and the sort as text tabs, as a notes app's results page does; desktop keeps both in the bar. */}
   {(query||activeTopic||page)&&<div className="insp-result-bar">
    {query&&<button type="button" className="insp-query-chip" aria-label={`${l('clearSearch')}${colon}${query}`} onClick={()=>filter(clearQuery)}>{l('searching')}{colon}{query}<Icon d={icons.close}/></button>}
    {page&&!waiting&&countLine}
    <div className="insp-result-sort" role="radiogroup" aria-label={l('sort')}>{([['default','curated'],['added','added'],['curated','original'],['checked','recent'],['name','byName']] as const).map(([value,key])=><button key={value} type="button" role="radio" aria-checked={sort===value} onClick={()=>filter(()=>setSort(value))}>{l(key)}</button>)}</div>
    {page&&<select className="insp-result-select" aria-label={l('sort')} value={sort} onChange={e=>{const v=e.target.value;filter(()=>setSort(v))}}>{sortOptions}</select>}
   </div>}
   {!page&&filtering&&Panel&&<div id="filter-panel"><Panel.FilterPanel language={language} rows={scoped} chosen={filters} results={counted} onChange={changeFilters} onClose={closeFilters}/></div>}
   {!page&&Panel&&<Panel.FilterChips language={language} chosen={filters} onChange={changeFilters}/>}
   {activeTopic&&<p className="inspiration-topic">{t(activeTopic.task,language)} {fl('topicNote')(activeTopic.linksCheckedAt)}</p>}
   {!page&&!waiting&&countLine}
   {waiting&&(searchFailed||pending&&chunkFailed()?<div className="insp-state" role="alert"><p>{t(screen.loadFailed,language)}</p><button type="button" onClick={()=>location.reload()}>{t(screen.retry,language)}</button></div>:<p className="insp-state" role="status">{t(screen.loading,language)}</p>)}
   <ul ref={gridRef} className={`inspiration-grid work-grid insp-feed${sectionInfo?.videoGrid?' insp-videos':''}${page?' insp-own':''}`}>{cards.map(item=>card(item))}</ul>
   {!waiting&&missing&&chunkFailed()?<div className="insp-state" role="alert"><p>{t(screen.loadFailed,language)}</p>{/* A reload, not a second import(): browsers may keep a failed module request, so asking again would fail again. */}<button type="button" onClick={()=>location.reload()}>{t(screen.retry,language)}</button></div>
    :missing&&page?<p className="insp-state" role="status">{t(screen.loading,language)}</p>:null}
   {waitingNotes&&(searchFailed?<div className="insp-state" role="alert"><p>{t(screen.notesFailed,language)}</p><button type="button" onClick={()=>location.reload()}>{t(screen.retry,language)}</button></div>:<p className="insp-state" role="status">{t(screen.notes,language)}</p>)}
   {visible<pageLength&&<div className="insp-more" ref={moreRef}><button type="button" onClick={()=>setVisible(v=>v+pageSize)}>{fl('loadMore')(pageLength-visible)}</button></div>}
   {pages>1&&<nav className="insp-pages" aria-label={l('pages')}>
    <button type="button" disabled={pageAt<=1} onClick={()=>goToPage(pageAt-1)}><Icon d={icons.prev}/><span>{l('pagePrev')}</span></button>
    {pageSlots(pageAt,pages).map(({n,gap,phone,phoneGap})=><span key={n} className="insp-page-slot" data-wide={!phone||undefined}>{(gap||phoneGap)&&<span className="insp-page-gap" data-phone={!gap||undefined} aria-hidden="true">…</span>}<button type="button" aria-label={fl('pageN')(n)} aria-current={n===pageAt?'page':undefined} onClick={()=>goToPage(n)}>{n}</button></span>)}
    <button type="button" disabled={pageAt>=pages} onClick={()=>goToPage(pageAt+1)}><span>{l('pageNext')}</span><Icon d={icons.next}/></button>
   </nav>}
   {!waiting&&(!waitingNotes||searchFailed)&&counted===0&&!page&&<div className="inspiration-empty"><p>{l('noMatches')}</p><div><button type="button" onClick={clearAll}>{l('clear')}</button>{elsewhere&&<a className="insp-elsewhere" href={`${localePath('/',language)}?${new URLSearchParams({q:typed})}`}>{l('elsewhere')}</a>}</div></div>}
   {!waiting&&(!waitingNotes||searchFailed)&&counted===0&&page&&Empty&&<Empty language={language} query={query} types={types} onType={id=>filter(()=>{clearQuery();setType(id)})} onClear={clearAll}/>}
   {tail}
   <section className="content-closing"><h2>{l('closing')}</h2><a className="content-button" href={localePath('/docs',language)}>{l('install')}</a>{showCases&&<a className="content-secondary" href={localePath('/cases',language)}>{l('studies')}</a>}<p className="inspiration-count">{l('checked')}</p></section>
  </section>
  <div className={`site-shell insp-end${page?' insp-end-videos':''}`}><p className="insp-end-links">{pageLinkItems}</p><p className="insp-end-rights">{rightsItems}</p></div>
  <dialog ref={dialogRef} className="insp-dialog" aria-label={openItem?.name} onCancel={e=>{e.preventDefault();close()}} onKeyDown={e=>{if(e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||e.target instanceof Element&&e.target.closest('video,iframe'))return;if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}if(e.key==='ArrowRight'){e.preventDefault();step(1)}}} onClick={e=>{if(e.target===e.currentTarget)close()}}>{open?.mode==='modal'&&openItem&&detailView(openItem,false)}</dialog>
  {docked&&createPortal(<div className="search-dock content-page"><button type="button" className="insp-search-open" aria-haspopup="dialog" aria-label={query?`${l('search')}${colon}${query}`:l('search')} onClick={openSearch}><Icon d={icons.search}/><span className={query?'':'search-dock-placeholder'}>{query||l('searchPlaceholder')}</span></button></div>,document.body)}
  {searching&&Sheet&&<Sheet language={language} query={query} topics={page?[]:inspirationTopics}
   onSearch={q=>fromSheet(()=>{setGlobalScope(false);setQuery(q);setTopic('')})} onTopic={id=>fromSheet(()=>{setTopic(id);clearQuery()})} onClose={()=>setSearching(false)}/>}
  <SiteFooter language={language}/></main>
}
