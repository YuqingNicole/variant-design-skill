// A reference's detail, on its own page and in the dialog over the grid. It loads with the detail's other parts (DetailMedia.tsx),
// so the home's script carries none of it. Two layouts: design work leads with its picture and our idea, then the labelled notes
// with the facts beside them; a creative video (Videos) is a screening room (docs/design-system.md 12.17, 12.21).
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { AnalysisCard, CardText, Icon, TextCard, Thumb, aiMade, altOf, hostOf, icons, isSite, mediaFor, paletteOf, platformOf, portfolioOf, postOf, rights, threadOf, unknowns, viaOf, youtubeOf, type Item } from './InspirationPage';
import { PaletteCopy, MaterialActions, LeadNote, MaterialTags, PreviewZoom, MotionStudy } from './MaterialTools';
import { supplement } from './library-note';
import { showDrafts } from './i18n/translations';
import { kinds } from './briefs';
import { YouTubeEmbed } from './YouTubePlayer';
import { YouTubeThumb } from './YouTubeEmbed';
import { PlatformPlayer } from './PlatformPlayer';
import { PlatformThumb } from './PlatformThumb';
import { PortfolioShot } from './PortfolioShot';
import { PortfolioThumb } from './PortfolioThumb';
import { ThreadsPost } from './ThreadsPost';
import { XPost } from './XPost';
import { XVideo, type VideoMedia } from './XVideo';
import { DetailLinks } from './DetailLinks';
import { AuthorizationDetails, AuthorizedMedia } from './ReferencePermission';
import { platformName } from './platform-video';
import { portfolioName } from './portfolio-post';
import { cropOf, drawn, own, picture, sized } from './image-proxy';
import { noteBlocks } from './card-text';
import { cardOf, ensureCards, fileOf, permissionOf, previewOf, type Preview, type Row } from './reference-library';
import { titleOf } from './title';
import { sectionById, sectionOf, sectionPath, videoTypeOf, pageOf, relatedReferences } from './inspiration-sections';
import type { Locale } from './i18n/locales';
import { t, type Localized } from './i18n/localized';
import { localePath } from './i18n/locale-route';

const m={refNav:{zh:'参考导航',en:'Reference navigation'},crumbs:{zh:'路径',en:'Breadcrumb'},crumbHome:{zh:'灵感',en:'Inspiration'},allRefs:{zh:'全部参考',en:'All references'},close:{zh:'关闭',en:'Close'},prev:{zh:'上一个',en:'Previous'},next:{zh:'下一个',en:'Next'},
 addPack:{zh:'加入参考包',en:'Add to reference pack'},removePack:{zh:'移出参考包',en:'Remove from reference pack'},visit:{zh:'访问原站',en:'Visit source'},
 fun:{zh:'看点',en:'What makes it fun'},borrow:{zh:'可以借的点子',en:'Idea to borrow'},creator:{zh:'作者',en:'Creator'},apply:{zh:'用在哪里',en:'Where to use it'},aiMade:{zh:'AI 参与制作',en:'Made with AI'},
 type:{zh:'类型',en:'Type'},source:{zh:'出处',en:'Source'},makerSource:{zh:'作者与出处',en:'Maker and source'},designer:{zh:'设计者',en:'Designer'},unknownDesigner:{zh:'未知',en:'Unknown'},stillUnknown:{zh:'还不知道',en:'Not known yet'},originalPost:{zh:'原帖正文',en:'Original post'},
 related:{zh:'同类参考',en:'More like this'},seeAll:{zh:'浏览这一类的所有条目',en:'Browse this whole section'},yours:{zh:'做出你的版本',en:'Make your version'},yoursNote:{zh:'把这条参考写进指令，让 variant-design 技能在你自己的项目里生成 A/B/C 三个方向。',en:'Put this reference into a brief and let the variant-design skill generate three A/B/C directions in your own project.'},installSkill:{zh:'安装技能',en:'Install the skill'},
 breakdown:{zh:'拆解',en:'Breakdown'},bdChecked:{zh:'核对于',en:'Checked'},bdStructure:{zh:'页面怎么搭',en:'How the page is built'},bdMeasured:{zh:'实测',en:'Measured'},bdLearn:{zh:'最值得学的一个细节',en:'The detail most worth learning'},bdAvoid:{zh:'不建议照搬的一点',en:'What not to copy'},bdUnchecked:{zh:'只在桌面宽屏上看了页面结构和样式，没有在手机上看，也没有测交互、速度和无障碍。网站随时会改，以上是核对当天的样子；「我们的判断」没有经过实测。',en:'We looked at the page structure and styles on a wide desktop window only, not on a phone, and did not test interaction, speed or accessibility. Sites change; this is how it looked on the day checked, and anything marked as our reading was not tested.'},
 fullPage:{zh:'完整详情',en:'Full details'},sharePreview:{zh:'原站分享预览图',en:'Link preview'},capture:{zh:'原站首屏截图',en:'Site screenshot'},
 textOnly:{zh:'原站没有分享预览图',en:'No share image available'},reading:{zh:'设计分析',en:'Design analysis'},revision:{zh:'原笔记记录的是较早版本，页面可能已有变化。',en:'The original notes describe an earlier version. The page may have changed.'},linearUpdate:{zh:'新版增加了 Get started 和 Contact sales。下方拆解保留旧版的按钮布局。',en:'The new version adds Get started and Contact sales. The breakdown below documents the earlier layout.'},notes:{zh:'设计笔记',en:'Design notes'},details:{zh:'素材信息',en:'Reference details'},
 imageFailed:{zh:'图片暂时无法加载。',en:'The image could not load right now.'},
 copyLink:{zh:'复制链接',en:'Copy link'},linkCopied:{zh:'链接已复制',en:'Link copied'},linkCopyFailed:{zh:'没能自动复制，请选中下面的地址手动复制。',en:'Could not copy automatically. Select the address below to copy it.'},linkCopyManual:{zh:'链接地址',en:'Link'},stageLoading:{zh:'正在加载视频…',en:'Loading video…'},stageFailed:{zh:'这段视频暂时无法播放。',en:'This video cannot play right now.'}} satisfies Record<string,Localized>;
const f={
 platformVideo:{zh:(p:string)=>`${p}${/^[A-Za-z]/.test(p)?' ':''}原视频`,en:(p:string)=>`${p} video`},
 portfolioPost:{zh:(p:string)=>`${p}${/^[A-Za-z]/.test(p)?' ':''}作品`,en:(p:string)=>`${p} post`},
 caption:{zh:(host:string,at:string)=>`${host} 为分享链接公开的预览图，我们存了一份缩小的副本，${at} 读取。`,en:(host:string,at:string)=>`The preview ${host} publishes for shared links, kept here as a smaller copy, read ${at}.`},
 captureCaption:{zh:(host:string,at:string)=>`这是我们在 ${at} 截取的 ${host} 首屏。`,en:(host:string,at:string)=>`Our screenshot of the first screen of ${host}, taken ${at}.`},
 textCaption:{zh:(host:string,at:string,swatches:boolean)=>`${host} 没有公开分享预览图，这里只用文字${swatches?`和色块代替：色块是我们筛选时在它前三屏量出的主要颜色（${at}）`:'代替'}，不展示原站的任何图片。`,en:(host:string,at:string,swatches:boolean)=>`${host} publishes no share image, so this card is text only${swatches?`: the swatches are the main colours we measured on its first three screens (${at})`:''}; no image from the site is shown.`},
 via:{zh:(host:string)=>`经 ${host} 发现`,en:(host:string)=>`found via ${host}`}};
type Analysis={checkedAt:string;structure:Localized<string>;measured:Localized<string[]>;learn:Localized<string>;avoid:Localized<string>};
// A date stays on one line: a browser may otherwise break it after a hyphen ("2026-12-" / "29").
const dated=(s:string):ReactNode=>s.split(/(\d{4}-\d\d-\d\d)/).map((p,i)=>i%2?<span key={i} className="insp-date">{p}</span>:p);
const upper=(s:string)=>s.charAt(0).toUpperCase()+s.slice(1);

// `section` is the grid the detail came from: '' for the home, or a section's id. `rows` are the references of the detail's page.
export type DetailProps={item:Item;asPage:boolean;language:Locale;section:string;rows:Row[];saved:boolean;onSave:()=>void;allowBrief:()=>boolean;onStep:(by:number)=>void;onClose:()=>void};
export function DetailView(props:DetailProps){return pageOf(props.item)?<ScreenView {...props}/>:<WorkView {...props}/>}

function Crumbs({item,language,section,onClose}:DetailProps){const id=sectionOf(item);
 // The crumb that names the grid this detail came from goes back to it as Esc does, with its filters; the other is a plain link.
 const back=(to:string)=>(e:MouseEvent)=>{if(to!==section||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();onClose()};
 return <nav className="insp-crumbs" aria-label={t(m.crumbs,language)}><a href={localePath('/',language)} onClick={back('')}><span>{t(m.crumbHome,language)}</span><Icon d={icons.prev}/></a> / <a href={localePath(sectionPath(id),language)} onClick={back(id)}>{t(sectionById(id)!.name,language)}</a></nav>}
function sourceKind(item:Item,language:Locale){const pv=platformOf(item),pf=portfolioOf(item);return pv?t(f.platformVideo,language)(t(platformName(pv),language)):pf?t(f.portfolioPost,language)(t(portfolioName(pf),language)):t(kinds[item.kind],language)}
function Source({item,language}:{item:Item;language:Locale}){const via=viaOf(item);return <><a href={item.url} target="_blank" rel="noreferrer">{item.publisher}</a> · {sourceKind(item,language)} · {dated(item.checkedAt)}{via&&<> · <a href={via} target="_blank" rel="noreferrer">{t(f.via,language)(new URL(via).hostname)}</a></>}</>}

// The player, cover or post a reference has, or nothing for a plain site or an X post, which the two layouts draw their own way.
function embedOf(item:Item,language:Locale):ReactNode{const yt=youtubeOf(item),pv=platformOf(item),pf=portfolioOf(item),thread=threadOf(item),permission=permissionOf(item),common={alt:altOf(item,language),title:titleOf(item,language),url:item.url,locale:language};
 return permission?<AuthorizedMedia key={item.id} record={permission}/>:yt?<YouTubeEmbed key={item.id} video={yt} {...common}/>:pv?<PlatformPlayer key={item.id} video={pv} {...common}/>:pf?<PortfolioShot key={item.id} post={pf} {...common}/>:thread?<ThreadsPost key={item.id} post={thread} title={titleOf(item,language)} url={item.url} locale={language}/>:null}
// Opened from the feed, the card's picture (already here) stands in until the large one arrives, so the cover never blanks mid-way.
// Our own files only: a CSS background cannot be told to send no referrer to another host.
const standIn=(url:string|undefined)=>url&&own(url)?{backgroundImage:`url("${url}")`,backgroundSize:'cover'}:undefined;
function LinkPreview({item,preview,locale,modal}:{item:Item;preview:Preview;locale:Locale;modal:boolean}){const [failed,setFailed]=useState(false);
 return <figure className="inspiration-demo insp-shot">{failed?<><AnalysisCard item={item} locale={locale}/><figcaption role="status">{t(m.imageFailed,locale)}</figcaption></>:<><img src={sized(preview.image,1280)} alt={altOf(item,locale)} referrerPolicy="no-referrer" style={{...(preview.width&&preview.height?{aspectRatio:`${preview.width}/${preview.height}`}:undefined),...standIn(modal?drawn(preview.image):undefined)}} onError={()=>setFailed(true)}/><PreviewZoom label={titleOf(item,locale)} locale={locale}/></>}</figure>}

// A similar work's picture: always a still, so four cards never start four videos. Each comes from the same set of files as the feed's
// card, so on a phone, where both are drawn equally wide, a related card adds no new file. The alt text is for search; the link's own text names the work.
function Still({item,locale}:{item:NonNullable<ReturnType<typeof cardOf>>;locale:Locale}){const [failed,setFailed]=useState(false),yt=youtubeOf(item),pv=platformOf(item),pf=portfolioOf(item),media=mediaFor(item),alt=altOf(item,locale),fallback=<AnalysisCard item={item} locale={locale} feed/>;
 if(yt)return <YouTubeThumb video={{...yt,seconds:undefined}} alt={alt} fallback={fallback}/>;
 if(pv)return <PlatformThumb video={{...pv,seconds:undefined}} alt={alt} fallback={fallback}/>;
 if(pf)return <PortfolioThumb post={pf} alt={alt} fallback={fallback}/>;
 if(!media)return <Thumb item={item} locale={locale} feed/>;
 return !failed?<img className="insp-vcard-media" {...picture(media.poster)} width={media.width} height={media.height} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>:fallback}
function Related({item,rows,locale}:{item:Item;rows:Row[];locale:Locale}){const file=fileOf(item.id),{list,total}=file?{list:file.related.ids,total:file.related.total}:(({list,total})=>({list:list.map(r=>r.id),total}))(relatedReferences(item,rows)),ids=list.join(' ');
 // The reference's file names them and brings their cards. Without one (the owner's videos) they are worked out from the rows.
 useEffect(()=>{if(ids&&!file)void ensureCards(ids.split(' '))},[ids,!file]);
 const cards=list.flatMap(id=>cardOf(id)??[]);if(!list.length)return null;
 return <section className="insp-related insp-more-like" aria-labelledby={`related-${item.id}`}><header><h2 id={`related-${item.id}`}>{t(m.related,locale)}</h2><a href={localePath(sectionPath(sectionOf(item)),locale)}>{t(m.seeAll,locale)} ({total})</a></header>
  <ul className="work-grid">{cards.map(r=><li key={r.id}><a href={localePath(`/inspiration/${r.id}`,locale)}><span className="insp-still" style={cropOf(r)} aria-hidden="true"><Still item={r} locale={locale}/></span><CardText item={r} locale={locale}/></a></li>)}</ul></section>}

// How large the lead text is set: an idea is a sentence, a note without the three parts can be a paragraph. Chinese says as much in about half the characters.
const leadSize=(text:string,locale:Locale)=>{const n=text.length*(locale==='zh'?2.2:1);return n<=130?'large':n<=260?'medium':'body'};
function WorkView(props:DetailProps){const {item,asPage,language,rows,saved,onSave,allowBrief,onStep,onClose}=props,l=(k:keyof typeof m)=>t(m[k],language),H=asPage?'h1':'h2',Sub=asPage?'h2':'h3';
 const post=postOf(item),media=mediaFor(item),preview=previewOf(item.id),permission=permissionOf(item),site=!preview&&isSite(item),host=hostOf(item.url);
 const notes=noteBlocks(t(item.focus,language),language),lead=upper(notes?notes[0].body:t(item.focus,language)),analysis=(item as {analysis?:Analysis}).analysis;
 // A supplementary reading may be in translation review while the underlying entry is already published.
 const takeaway=supplement(item,language,showDrafts);
 // Combine the credit when the publisher already names the maker.
 const makerIsSource=Boolean(item.designer&&item.publisher.includes(item.designer));
 const video=post&&media&&!permission;
 const clip=(onFail?:()=>void)=>video?<div key={item.id} className="x-post-video" style={{['--ar' as string]:media.width/media.height}}><XVideo media={media} alt={altOf(item,language)} controls onFail={onFail} standIn={!asPage} fallback={<AnalysisCard item={item} locale={language}/>}/>
  {!media.video&&<PreviewZoom label={titleOf(item,language)} locale={language}/>}</div>:null;
 const visual=embedOf(item,language)??(video?(media.video?<MotionStudy key={item.id} locale={language}>{clip}</MotionStudy>:clip())
  :post?<Thumb key={item.id} item={item} locale={language}/>
  :preview?<LinkPreview key={item.id} item={item} preview={preview} locale={language} modal={!asPage}/>
  :site?<figure key={item.id} className="inspiration-demo insp-shot insp-text-shot"><TextCard item={item} locale={language} detail/></figure>:<Thumb key={item.id} item={item} locale={language}/>);
 // Wide screens keep it in the toolbar; at 800px and less it stands first among the actions, where its words fit (inspiration.css shows one of the two).
 const save=(place:string)=><button type="button" className={`insp-pill insp-pill-save ${place}`} onClick={onSave} aria-pressed={saved}><Icon d={icons.save}/><span>{l(saved?'removePack':'addPack')}</span></button>;
 return <article className="insp-detail insp-work" aria-labelledby={`detail-${item.id}`}>
  <div className="insp-work-top">{asPage?<Crumbs {...props}/>:<button type="button" className="insp-pill insp-pill-icon" onClick={onClose} aria-label={l('close')}><Icon d={icons.close}/></button>}
   {!asPage&&<a className="material-full" href={localePath('/inspiration/'+item.id,language)} target="_blank" rel="noreferrer">{l('fullPage')}<Icon d={icons.out}/></a>}
   <nav className="insp-work-tools" aria-label={l('refNav')}>{save('insp-save-bar')}
    <button type="button" className="insp-pill insp-pill-icon" onClick={()=>onStep(-1)} aria-label={l('prev')}><Icon d={icons.prev}/></button><button type="button" className="insp-pill insp-pill-icon" onClick={()=>onStep(1)} aria-label={l('next')}><Icon d={icons.next}/></button></nav></div>
  <div className="insp-work-lead">
   <div className={`insp-detail-visual${video?' insp-detail-visual-post':''}`}><div className="insp-detail-media">{visual}</div>
    {isSite(item)&&<div className="material-source"><span>{l(site?'textOnly':preview?.capture?'capture':'sharePreview')}{preview?.capture&&' · '+preview.capture}</span>
      <PaletteCopy key={item.id} locale={language} colours={paletteOf(item)}/>
      {asPage&&analysis&&<a href={'#analysis-'+item.id}>{l('breakdown')} ↓</a>}</div>}
    {preview?.capture&&preview.capture>item.checkedAt&&<p className="material-revision">{l(item.id==='linear'?'linearUpdate':'revision')}</p>}</div>
   <div className="insp-work-say"><H id={`detail-${item.id}`}>{titleOf(item,language)}</H><p className="inspiration-host">{host}</p>
    <LeadNote key={item.id} id={item.id} text={lead} size={leadSize(lead,language)} locale={language}/>
    <MaterialTags codes={(fileOf(item.id)?.row??rows.find(row=>row.id===item.id))?.fx??[]} locale={language}/>
    <MaterialActions key={'actions-'+item.id} item={item} locale={language} allow={allowBrief} first={save('insp-save-row')}>
      <a className="insp-pill insp-visit" href={item.url} target="_blank" rel="noreferrer">{l('visit')}<Icon d={icons.out}/></a>
      <CopyLink path={localePath('/inspiration/'+item.id,language)} locale={language}/>
    </MaterialActions></div>
  </div>
  <div className="insp-work-body">
   <div className="insp-work-notes"><Sub className="material-heading">{l('notes')}</Sub><dl className="insp-parts">{takeaway&&<div className="material-study"><dt>{l('reading')}</dt><dd>{takeaway}</dd></div>}{notes?.slice(1).map(n=><div key={n.label}><dt>{n.label}</dt><dd>{upper(n.body)}</dd></div>)}<div><dt>{l('apply')}</dt><dd>{t(item.application,language)}</dd></div></dl>
    {post&&!permission&&<section className="insp-work-post" aria-label={l('originalPost')}><XPost key={item.id} post={post} url={item.url} locale={language}/></section>}</div>
   <div className="insp-work-facts"><Sub className="material-heading">{l('details')}</Sub><dl className="insp-facts">
     <div><dt>{l('type')}</dt><dd>{item.tag}{aiMade(item)&&<> · <span className="insp-detail-ai">{l('aiMade')}</span></>}</dd></div>
     <div><dt>{l(makerIsSource?'makerSource':'source')}</dt><dd><Source item={item} language={language}/></dd></div>
     {item.designer&&!makerIsSource&&<div><dt>{l('designer')}</dt><dd>{item.designer}</dd></div>}
     <div><dt>{l('stillUnknown')}</dt><dd>{upper(unknowns(item,language))}</dd></div></dl>
    {(preview&&isSite(item)||site)&&<p className="insp-caption">{dated(preview?t(preview.capture?f.captureCaption:f.caption,language)(host,preview.capture??preview.fetchedAt??item.checkedAt):t(f.textCaption,language)(host,item.checkedAt,paletteOf(item).length>0))}</p>}
    {permission&&<AuthorizationDetails record={permission}/>}</div>
  </div>
  {asPage&&analysis&&<section className="insp-analysis" aria-labelledby={`analysis-${item.id}`}><h2 id={`analysis-${item.id}`}>{l('breakdown')} <small>{l('bdChecked')} {dated(analysis.checkedAt)}</small></h2>
   <div><div><h3>{l('bdStructure')}</h3><p>{t(analysis.structure,language)}</p></div><div><h3>{l('bdMeasured')}</h3><ul>{t(analysis.measured,language).map(v=><li key={v}>{v}</li>)}</ul></div><div><h3>{l('bdLearn')}</h3><p>{t(analysis.learn,language)}</p></div><div><h3>{l('bdAvoid')}</h3><p>{t(analysis.avoid,language)}</p></div></div>
   <p className="insp-analysis-note">{l('bdUnchecked')}</p></section>}
  {asPage&&<Related item={item} rows={rows} locale={language}/>}
  {asPage&&<div className="insp-work-end"><div className="insp-work-links"><DetailLinks id={item.id} locale={language}/></div>
   <section className="insp-yours" aria-labelledby={`yours-${item.id}`}><h2 id={`yours-${item.id}`}>{l('yours')}</h2><p>{l('yoursNote')}</p><a className="insp-pill" href={localePath('/docs/install',language)}>{l('installSkill')}</a></section></div>}
 </article>}

// Copy the detail's address. A refused clipboard leaves the address in a field, selected, so it can still be copied by hand.
// Repeated clicks restart the 2-second note; the note is a polite live region, so a screen reader hears the change once.
function CopyLink({path,locale}:{path:string;locale:Locale}){const l=(k:keyof typeof m)=>t(m[k],locale);const [state,setState]=useState<'idle'|'copied'|'failed'>('idle');const timer=useRef<ReturnType<typeof setTimeout>>(undefined);const field=useRef<HTMLInputElement>(null);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 async function copy(){const href=new URL(path,location.href).href;clearTimeout(timer.current);
  try{if(!navigator.clipboard)throw new Error('no clipboard');await navigator.clipboard.writeText(href);setState('copied');timer.current=setTimeout(()=>setState('idle'),2000)}
  catch{setState('failed');requestAnimationFrame(()=>{field.current?.focus();field.current?.select()})}}
 return <span className="insp-copy"><button type="button" title={l(state==='copied'?'linkCopied':'copyLink')} onClick={copy} aria-pressed={state==='copied'}><span className="insp-copy-text">{l(state==='copied'?'linkCopied':'copyLink')}</span><span className="insp-copy-icon"><Icon d={state==='copied'?'M2.5 8l3.5 3.5L13 4':icons.copy}/></span></button>
  <span role="status" aria-live="polite" className="insp-visually-hidden">{state==='copied'?l('linkCopied'):''}</span>
  {state==='failed'&&<span className="insp-copy-fallback" role="alert"><span>{l('linkCopyFailed')}</span><input ref={field} readOnly aria-label={l('linkCopyManual')} value={new URL(path,location.href).href} onFocus={e=>e.currentTarget.select()}/></span>}</span>}
// The stage of a video shared on X: the file at its own proportions, never cropped. Until it can play the poster stays and a line says so;
// if it fails the line says so and offers the source. The status is a polite live region.
function StageVideo({media,alt,url,locale,standIn,fallback}:{standIn:boolean;media:VideoMedia;alt:string;url:string;locale:Locale;fallback:ReactNode}){const l=(k:keyof typeof m)=>t(m[k],locale);const [state,setState]=useState<'loading'|'ready'|'failed'>('loading');
 return <div className="insp-stage" data-state={state}><XVideo media={media} alt={alt} controls standIn={standIn} onReady={()=>setState('ready')} onFail={()=>setState('failed')} fallback={fallback}/>
  {state!=='ready'&&<p className="insp-stage-note" role="status">{state==='failed'?<>{l('stageFailed')} <a href={url} target="_blank" rel="noreferrer">{l('visit')}</a></>:l('stageLoading')}</p>}</div>}
// A creative video (Videos) opens as a screening room: the picture is a stage, the notes sit beside it, and the original post text and the
// X load control come after, as secondary. Order in the DOM is toolbar, stage, notes, rest, which is also the phone order and the keyboard order.
function ScreenView(props:DetailProps){const {item,asPage,language,rows,onStep,onClose}=props,l=(k:keyof typeof m)=>t(m[k],language),H=asPage?'h1':'h2';
 const post=postOf(item),media=mediaFor(item),permission=permissionOf(item),section=sectionById(pageOf(item)),typeName=section?.types?.find(v=>v.id===videoTypeOf(item))?.name;
 const notes=noteBlocks(t(item.focus,language),language),embed=embedOf(item,language);
 const stage=!embed&&post&&media?<StageVideo key={item.id} media={media} alt={altOf(item,language)} url={item.url} locale={language} standIn={!asPage} fallback={<AnalysisCard item={item} locale={language}/>}/>
  :<div className="insp-stage">{embed??(post?<XPost post={post} url={item.url} locale={language}/>:<Thumb key={item.id} item={item} locale={language}/>)}</div>;
 // On desktop the side column scrolls under its toolbar.
 return <article className="insp-detail insp-screen" aria-labelledby={`detail-${item.id}`}>
  <div className="insp-stage-col">{stage}</div>
  <div className="insp-side">
   {/* The way back is an icon here: with its words the English row is wider than the side column, and the breadcrumb below names the place. */}
   <nav className="insp-screen-tools" aria-label={l('refNav')}>{asPage?<a className="insp-tools-back" href={localePath('/',language)} aria-label={l('allRefs')} onClick={e=>{e.preventDefault();onClose()}}><Icon d={icons.prev}/></a>:<button type="button" onClick={onClose} aria-label={l('close')}><Icon d={icons.close}/></button>}
    <span className="insp-tools-end"><CopyLink path={localePath(`/inspiration/${item.id}`,language)} locale={language}/><a className="insp-tools-visit" href={item.url} target="_blank" rel="noreferrer"><span className="insp-tools-visit-text">{l('visit')}</span><Icon d={icons.out}/></a><button type="button" onClick={()=>onStep(-1)} aria-label={l('prev')}><Icon d={icons.prev}/></button><button type="button" onClick={()=>onStep(1)} aria-label={l('next')}><Icon d={icons.next}/></button></span></nav>
   <div className="insp-side-body">
    {asPage&&<Crumbs {...props}/>}
    <div className="insp-detail-notes">
     <p className="insp-detail-label">{!asPage&&<><span>{t(sectionById(sectionOf(item))!.name,language)}</span> </>}<span>{typeName?t(typeName,language):item.tag}</span> {aiMade(item)&&<><span className="insp-detail-ai">{l('aiMade')}</span> </>}{rights(item,language)}</p>
     <H id={`detail-${item.id}`}>{titleOf(item,language)}</H><p className="inspiration-host">{new URL(item.url).hostname}</p>
     {/* With three labelled parts the outer "fun" label is only for the definition list's structure: the parts name themselves. */}
     <dl><dt className={notes?'insp-visually-hidden':undefined}>{l('fun')}</dt><dd>{notes?notes.map(n=><div className="insp-note" key={n.label}><span className="insp-note-label">{n.label}</span><p>{upper(n.body)}</p></div>):t(item.focus,language)}</dd>
      <dt>{l('borrow')}</dt><dd>{t(item.application,language)}</dd>
      <dt>{l('source')}</dt><dd><Source item={item} language={language}/></dd>
      <dt>{l('creator')}</dt><dd>{item.designer ?? l('unknownDesigner')}</dd></dl>
    </div>
    {post&&media&&<details className="insp-original"><summary>{l('originalPost')}</summary><XPost post={post} url={item.url} locale={language}/></details>}
    {permission&&<AuthorizationDetails record={permission}/>}
    {asPage&&<Related item={item} rows={rows} locale={language}/>}
    {asPage&&<DetailLinks id={item.id} locale={language}/>}
   </div>
  </div>
 </article>}
