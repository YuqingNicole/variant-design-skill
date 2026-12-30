// Tools used only by an open design reference. Never fetch a higher resolution
// original: enlargement reuses the actual preview already visible on the page.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { briefs } from './briefs';
import { Icon, icons, type Item } from './InspirationPage';
import { t, type Localized } from './i18n/localized';
import type { Locale } from './i18n/locales';
import { localePath } from './i18n/locale-route';
import { labelOf } from './reference-filters';
import './material.css';

const m = {
  colours:{zh:'复制配色',en:'Copy palette'}, coloursCopied:{zh:'配色已复制',en:'Palette copied'},
  enlarge:{zh:'放大查看',en:'Enlarge preview'}, close:{zh:'关闭预览',en:'Close preview'},
  fit:{zh:'适应窗口',en:'Fit'}, zoom:{zh:'缩放',en:'Zoom'},
  speed:{zh:'播放速度',en:'Speed'}, replay:{zh:'从头播放',en:'Replay'},
  failed:{zh:'视频暂时无法播放，请访问原站。',en:'Video unavailable. Try the source instead.'},
  tags:{zh:'按相同特征查找素材',en:'Explore matching references'},
  expand:{zh:'展开完整笔记',en:'Read full note'}, less:{zh:'收起笔记',en:'Show less'},
  heading:{zh:'带进你的项目',en:'Take it into your project'}, label:{zh:'参考设计指令',en:'Reference brief'},
  start:{zh:'生成参考指令',en:'Create brief'}, copy:{zh:'复制指令',en:'Copy brief'}, dismiss:{zh:'收起',en:'Dismiss'},
  copied:{zh:'已复制，粘贴到你的项目 Agent 中继续。',en:'Copied. Continue in your project agent.'},
  manual:{zh:'已选中指令，请手动复制。',en:'Text selected. Copy it manually.'},
  hint:{zh:'可直接编辑这段指令，补充你的页面和需求。',en:'Edit the brief to describe your page and goals.'},
} satisfies Record<string,Localized>;

export function PaletteCopy({colours,locale}:{colours:string[];locale:Locale}) {
  const [state,setState]=useState<'idle'|'copied'|'manual'>('idle');
  const field=useRef<HTMLInputElement>(null);
  useEffect(()=>{
    if(state==='manual'){field.current?.focus();field.current?.select()}
    if(state==='copied'){const timer=setTimeout(()=>setState('idle'),2400);return ()=>clearTimeout(timer)}
  },[state]);
  if(!colours.length)return null;
  const value=colours.join(', ');
  async function copy(){
    try{await navigator.clipboard.writeText(value);setState('copied')}
    catch{setState('manual')}
  }
  return <span className="material-palette">
    <button type="button" aria-live="polite" onClick={copy}>{t(state==='copied'?m.coloursCopied:m.colours,locale)}</button>
    {state==='manual'&&<input ref={field} readOnly aria-label={t(m.colours,locale)} value={value} onFocus={e=>e.target.select()}/>}
  </span>;
}

export function PreviewZoom({label,locale}:{label:string;locale:Locale}) {
  const box=useRef<HTMLDialogElement>(null), [src,setSrc]=useState(''), [scale,setScale]=useState(1);
  const canvas=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    const view=canvas.current, img=view?.querySelector('img');
    if(!view||!img)return;
    function layout(){
      if(!view||!img||!img.naturalWidth)return;
      const fit=Math.min(view.clientWidth/img.naturalWidth,view.clientHeight/img.naturalHeight);
      img.style.width=Math.round(img.naturalWidth*fit*scale)+'px';
      img.style.height=Math.round(img.naturalHeight*fit*scale)+'px';
      view.scrollLeft=(view.scrollWidth-view.clientWidth)/2;
      view.scrollTop=(view.scrollHeight-view.clientHeight)/2;
    }
    layout();
    const resize=new ResizeObserver(layout);
    resize.observe(view);img.addEventListener('load',layout);
    return ()=>{resize.disconnect();img.removeEventListener('load',layout)};
  },[scale,src]);
  const l=(key:keyof typeof m)=>t(m[key],locale);
  return <>
    <button type="button" className="material-zoom" aria-label={l('enlarge')} title={l('enlarge')} aria-haspopup="dialog"
      onClick={event=>{
        const img=event.currentTarget.parentElement?.querySelector('img');
        if (!img) return;
        setSrc(img.currentSrc||img.src);setScale(1);box.current?.showModal();
      }}><Icon d="M2 6V2h4m4 0h4v4m0 4v4h-4m-4 0H2v-4"/></button>
    <dialog ref={box} className="material-viewer" aria-label={label} onClose={()=>setSrc('')}
      onKeyDown={e=>e.stopPropagation()} onCancel={e=>e.stopPropagation()}
      onClick={e=>{e.stopPropagation();if(e.currentTarget===e.target)box.current?.close()}}>
      <div className="material-viewer-bar">
        <div role="group" aria-label={l('zoom')}>{[1,2,3].map(n=>
          <button key={n} type="button" aria-pressed={scale===n} onClick={()=>setScale(n)}>{n===1?l('fit'):n+'×'}</button>)}</div>
        <button type="button" aria-label={l('close')} onClick={()=>box.current?.close()}><Icon d={icons.close}/></button>
      </div>
      {src&&<div ref={canvas} className="material-canvas" tabIndex={0}><img referrerPolicy="no-referrer" alt={label} src={src}/></div>}
    </dialog>
  </>;
}

// Bind to the native video, keeping the browser's own controls and rate menu in sync.
export function MotionStudy({children,locale}:{children:(onFail:()=>void)=>ReactNode;locale:Locale}) {
  const stage=useRef<HTMLDivElement>(null), [rate,setRate]=useState(1), [failed,setFailed]=useState(false);
  const player=()=>stage.current?.querySelector('video');
  return <div className="material-study" ref={stage} onRateChangeCapture={()=>setRate(player()?.playbackRate??1)}>
    {children(()=>setFailed(true))}
    {failed?<p role="status">{t(m.failed,locale)}</p>:<div className="material-speed" role="group" aria-label={t(m.speed,locale)}>
      <button type="button" onClick={()=>{const video=player();if(video){video.currentTime=0;void video.play().catch(()=>{})}}}>{t(m.replay,locale)}</button>
      {[.25,.5,1].map(n=><button type="button" key={n} aria-pressed={rate===n} onClick={()=>{const video=player();if(video)video.playbackRate=n}}>{n}×</button>)}
    </div>}
  </div>;
}

export function MaterialTags({codes,locale}:{codes:string[];locale:Locale}) {
  const tags=codes.filter(c=>!c.startsWith('medium:')&&!c.startsWith('format:')&&!c.startsWith('platform:')&&labelOf(c));
  // Prefer one term per group so a long list of page patterns leaves room for style.
  const seen=new Set<string>();
  const links=tags.filter(c=>{const group=c.split(':')[0];if(seen.has(group))return false;seen.add(group);return true}).slice(0,4);
  return links.length?<nav className="material-tags" aria-label={t(m.tags,locale)}>
    {links.map(c=><a key={c} href={localePath('/?f='+encodeURIComponent(c),locale)}>{t(labelOf(c)!,locale)}</a>)}
  </nav>:null;
}

export function LeadNote({text,size,locale,id}:{text:string;size:string;locale:Locale;id:string}) {
  const ref=useRef<HTMLParagraphElement>(null), [open,setOpen]=useState(false), [long,setLong]=useState(false);
  useEffect(()=>{
    const node=ref.current;
    if(!node||open)return;
    const resize=new ResizeObserver(()=>setLong(node.scrollHeight>node.clientHeight+1));
    resize.observe(node);return ()=>resize.disconnect();
  },[open]);
  return <div className="material-note">
    <p ref={ref} id={'idea-'+id} className="insp-idea" data-size={size} data-folded={!open}>{text}</p>
    {(long||open)&&<button type="button" aria-expanded={open} aria-controls={'idea-'+id} onClick={()=>{
      setOpen(!open);
      if(open&&ref.current&&ref.current.getBoundingClientRect().top<0)ref.current.scrollIntoView({block:'start'});
    }}>{t(open?m.less:m.expand,locale)}</button>}
  </div>;
}

export function MaterialActions({item,locale,allow,first,children}:{item:Item;locale:Locale;allow:()=>boolean;first?:ReactNode;children:ReactNode}) {
  const l=(key:keyof typeof m)=>t(m[key],locale);
  const origin=useRef(0);
  const [draft,setDraft]=useState<string|null>(null),[notice,setNotice]=useState('');
  const trigger=useRef<HTMLButtonElement>(null), panel=useRef<HTMLElement>(null),field=useRef<HTMLTextAreaElement>(null);
  const expanded=draft!==null, id='brief-'+item.id;
  useEffect(()=>{
    if(!expanded)return;
    panel.current?.focus({preventScroll:true});
    panel.current?.scrollIntoView({block:'nearest',behavior:'instant'});
  },[expanded]);
  function dismiss(){
    setDraft(null);setNotice('');trigger.current?.focus({preventScroll:true});
    const scroll=trigger.current?.closest('dialog')??document.scrollingElement;
    scroll?.scrollTo({top:origin.current,behavior:'instant'});
  }
  async function copy(){
    if(!draft)return;
    try{await navigator.clipboard.writeText(draft);setNotice(l('copied'))}
    catch{field.current?.focus();field.current?.select();setNotice(l('manual'))}
  }
  return <>
    <div className="insp-work-act">
      {first}
      <button type="button" ref={trigger} className="insp-pill material-create" aria-expanded={expanded} aria-controls={expanded?id:undefined}
        onClick={()=>{if(expanded)dismiss();else if(allow()){
          origin.current=(trigger.current?.closest('dialog')??document.scrollingElement)?.scrollTop??0;
          setDraft(t(briefs.useReference,locale)(item));
        }}}>{l('start')}</button>
      {children}
    </div>
    {expanded&&<section id={id} className="inspiration-brief material-brief" ref={panel} tabIndex={-1} aria-labelledby={id+'-title'}
      onKeyDown={e=>{if(e.key==='Escape'&&!e.nativeEvent.isComposing){e.preventDefault();e.stopPropagation();dismiss()}}}>
      <h3 id={id+'-title'}>{l('heading')}</h3><p>{l('hint')}</p>
      <textarea ref={field} rows={6} aria-label={l('label')} value={draft} onChange={e=>{setDraft(e.target.value);setNotice('')}}/>
      <button type="button" className="content-button" disabled={!draft.trim()} onClick={copy}>{l('copy')}</button>
      <button type="button" className="inspiration-dismiss" onClick={dismiss}>{l('dismiss')}</button>
      <p role="status">{notice}</p>
    </section>}
  </>;
}
