import {useEffect,useLayoutEffect,useRef,useState,type FormEvent,type KeyboardEvent,type ReactNode} from 'react';
import {flushSync} from 'react-dom';
import {t} from './i18n/localized';
import {useLocale} from './i18n/LocaleProvider';
import {countEvent} from './tally';
import {parseSubmission,submissionMarkdown} from './submission-model';
import {questionCopy,submissionCopy as m} from './submission-copy';
import {answer,confirm,draftKey,emptyDraft,fields,fileKind,isWrong,keepDraft,loadDraft,nextStep,openQuestion,previousStep,questions,readLink,tidyUrl,toSubmission,type Draft,type Field,type Step} from './submission-flow';
import './submit.css';
const repo='https://github.com/YuqingNicole/variant-design-skill',editor=`${repo}/issues/new?template=submission.md`;
const control:Partial<Record<Field,'url'|'area'|'date'|'choice'|'grant'>>={url:'url','media.url':'url','media.poster':'url','credit.url':'url',category:'choice','media.kind':'choice','media.alt':'area',notes:'area','permission.authority':'area','permission.withdrawal':'area','permission.date':'date','permission.display':'grant'};
const limit:Partial<Record<Field,number>>={'media.alt':500,notes:2000,'permission.authority':1000,'permission.withdrawal':500};
const options:Partial<Record<Field,(keyof typeof m)[]>>={category:['landing','product','flow','practice'],'media.kind':['image','video']};
const isField=(s:Step):s is Field=>fields.includes(s as Field),inWork=(f:Field)=>fields.indexOf(f)<fields.indexOf('credit.name');
// What takes the focus on a question: the chosen option, or its one field.
const fieldIn=(el:HTMLElement|null)=>el?.querySelector<HTMLElement>('input:checked')??el?.querySelector<HTMLElement>('input,textarea:not([readonly])');
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const today=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-')};

// The form on /submit, one question per screen. It prepares a text that the author posts on GitHub and sends nothing itself.
// `title` is the page's h1: shown on the start screen, kept for screen readers on the others.
export function SubmissionFlow({title}:{title:string}){
 const language=useLocale(),l=(k:keyof typeof m,values:Record<string,string|number>={})=>Object.entries(values).reduce((s,[key,v])=>s.replace(`{${key}}`,String(v)),t(m[k],language));
 const [draft,setDraft]=useState<Draft>(emptyDraft),[ready,setReady]=useState(false),[wrong,setWrong]=useState(false),[editing,setEditing]=useState(false),[notice,setNotice]=useState(''),[manual,setManual]=useState(false),[media,setMedia]=useState<'off'|'on'|'failed'>('off'),[mod,setMod]=useState('⌘');
 const root=useRef<HTMLElement>(null),screen=useRef<HTMLDivElement>(null),moved=useRef(false),pointed=useRef(false),busy=useRef(false);
 const {step,answers}=draft,list=questions(draft),value=(f:Field)=>answers[f]??(f==='permission.withdrawal'?l('withdrawalDefault'):'');
 // The grant is the last answer, so a kept draft that has it was being changed from the review.
 useEffect(()=>{const saved=loadDraft();if(saved){setDraft(saved);setEditing(isField(saved.step)&&saved.answers['permission.display']==='yes')}if(!/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent))setMod('Ctrl');setReady(true)},[]);
 useEffect(()=>{if(ready)keepDraft(draft)},[draft,ready]);

 // A question leaves as a copy beside the form (like leave.ts), so the next one has the focus, and a phone keeps its keyboard, at once.
 const leave=(back:boolean)=>{const el=screen.current;if(!el||calm())return;
  const copy=el.cloneNode(true) as HTMLElement,from=el.querySelectorAll('textarea');copy.querySelectorAll('textarea').forEach((a,i)=>{a.value=from[i].value});
  for(const e of [copy,...copy.querySelectorAll('*')])for(const a of ['id','name','role','for','href','aria-live'])e.removeAttribute(a);
  copy.inert=true;copy.ariaHidden='true';copy.className='sf-screen sf-leaving';copy.dataset.back=String(back);copy.style.top=el.offsetTop+'px';
  root.current!.append(copy);setTimeout(()=>copy.remove(),200)};
 const go=(d:Draft,back=false)=>{leave(back);moved.current=true;if(root.current)root.current.dataset.back=String(back);flushSync(()=>{setDraft(d);setWrong(false);setNotice('');setManual(false);setMedia('off')})};
 // The button (and the field) stay above the on-screen keyboard and the tab bar.
 const inView=()=>{const el=screen.current,end=el?.querySelector('.sf-actions'),start=el?.querySelector('.sf-control')??el,vv=visualViewport;if(!el||!end||!start)return;
  const top=vv?.offsetTop??0,bar=document.querySelector('.site-tabbar')?.getBoundingClientRect(),low=Math.min(top+(vv?.height??innerHeight),bar?.height?bar.top:Infinity),over=end.getBoundingClientRect().bottom+12-low,room=start.getBoundingClientRect().top-top-12;
  if(over>0&&room>0)scrollBy({top:Math.min(over,room),behavior:'instant'})};
 useLayoutEffect(()=>{if(!moved.current)return;moved.current=false;const el=screen.current!;
  ((isField(step)?fieldIn(el):null)??(step==='welcome'?el.querySelector<HTMLElement>('button'):null)??el.querySelector<HTMLElement>('h2'))?.focus({preventScroll:true});
  const line=el.querySelector<HTMLTextAreaElement>('[data-line]');line?.setSelectionRange(line.value.length,line.value.length);// typing goes on after what is there
  if(root.current!.getBoundingClientRect().top<0)root.current!.scrollIntoView({block:'start',behavior:'instant'});
  if(isField(step))inView()},[step]);
 // Checked at once and again when the keyboard and the screen's entrance have settled; a text area that grows is checked as it does.
 const check=useRef(()=>{});check.current=()=>{if(screen.current?.contains(document.activeElement)&&document.activeElement?.matches('input,textarea'))inView()};
 useEffect(()=>{let later=0;const soon=()=>{check.current();clearTimeout(later);later=window.setTimeout(()=>check.current(),450)};
  const from=[visualViewport,window];from.forEach(x=>x?.addEventListener('resize',soon));return()=>{clearTimeout(later);from.forEach(x=>x?.removeEventListener('resize',soon))}},[]);
 // Browsers without field-sizing get the text's height by hand.
 useLayoutEffect(()=>{const a=screen.current?.querySelector<HTMLTextAreaElement>('.sf-input:is(textarea)');if(a&&!CSS.supports('field-sizing','content')){a.style.height='auto';a.style.height=a.scrollHeight+1+'px'}},[answers,step,ready]);
 useEffect(()=>{check.current();const later=setTimeout(()=>check.current(),450);return()=>clearTimeout(later)},[answers,step]);

 const next=(from=draft)=>{if(!ready)return;
  let d=from;if(isField(d.step)){const f=d.step,v=value(f);if(control[f]==='url'&&tidyUrl(v)!==v)d=answer(d,f,tidyUrl(v));
   if(isWrong(d,f)){setDraft(d);setWrong(true);fieldIn(screen.current)?.focus();return}
   d=confirm(d,f)}
  const to=nextStep(d,editing);if(editing&&to==='review')setEditing(false);go({...d,step:to})};
 const back=()=>{if(step==='welcome'||step==='done')return;if(editing&&!openQuestion(draft)){setEditing(false);go({...draft,step:'review'},true);return}go({...draft,step:previousStep(draft)},true)};
 // What is wrong stays said until the answer will do, not just until the next key.
 const set=(f:Field,v:string)=>{if(wrong&&!isWrong(answer(draft,f,control[f]==='url'?tidyUrl(v):v),f))setWrong(false);setDraft(d=>answer(d,f,v))};
 const choose=(f:Field,v:string)=>next(answer(draft,f,v));
 const reset=()=>{setEditing(false);try{localStorage.removeItem(draftKey)}catch{/* nothing was kept */}go(emptyDraft(),true)};
 const edit=(f:Field)=>{setEditing(true);go({...draft,step:f},true)};

 const ends=step==='review'||step==='done',submission=ends?parseSubmission(toSubmission(draft,language,l('withdrawalDefault'))):null,body=submission?submissionMarkdown(submission):'';
 const issue=`${editor}&title=${encodeURIComponent('[投稿] '+(answers.title??'').trim())}`;
 const write=async()=>{try{await navigator.clipboard.writeText(body);return true}catch{return false}};
 async function send(){if(busy.current)return;busy.current=true;
  if(await write()){countEvent('submit_cta');window.open(issue,'_blank','noopener,noreferrer');go({...draft,step:'done'})}
  else{flushSync(()=>{setManual(true);setNotice(l('copyFailed'))});const area=root.current?.querySelector<HTMLTextAreaElement>('#sf-body');area?.focus();area?.select()}
  busy.current=false}
 // The link itself opens GitHub (and is counted, tally.ts); this screen moves on behind it.
 const sentByHand=()=>setTimeout(()=>{go({...draft,step:'done'});setManual(true)},0);
 function download(){let url='';try{url=URL.createObjectURL(new Blob([JSON.stringify(submission,null,2)+'\n'],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='variant-submission.json';a.click()}catch{setNotice(l('downloadFailed'))}finally{if(url)setTimeout(()=>URL.revokeObjectURL(url),1000)}}

 // Keys. An input method's own Enter and arrows are left to it; Safari reports the Enter that ends a composition as 229.
 const composing=(e:KeyboardEvent)=>e.nativeEvent.isComposing||e.keyCode===229;
 function keys(e:KeyboardEvent<HTMLFormElement>){const el=e.target as HTMLElement,line=el instanceof HTMLTextAreaElement&&el.dataset.line!==undefined,input=el instanceof HTMLInputElement||line?el as HTMLInputElement:null,area=el instanceof HTMLTextAreaElement&&!line?el:null;pointed.current=false;
  if(composing(e)){if(e.key==='Enter'&&input)e.preventDefault();return}
  const strong=e.metaKey||e.ctrlKey;
  if(e.key==='Enter'&&strong&&step!=='done'){e.preventDefault();if(!e.repeat){if(step==='review')void send();else next()}return}
  if(!isField(step)||strong||e.altKey)return;
  if(e.key==='Enter'&&input){e.preventDefault();if(!e.repeat)next();return}
  if(e.key==='Tab'&&e.shiftKey&&(input||area)){e.preventDefault();back();return}
  const first=input?.type==='radio'?el===screen.current?.querySelector('input'):input?input.type!=='date':!!area&&!area.readOnly&&area.selectionEnd===0;
  if(e.key==='ArrowUp'&&!e.shiftKey&&first){e.preventDefault();back()}}
 // Letters and numbers pick a choice, and Enter goes on, when the focus is on the page itself rather than in the form.
 const pageKeys=useRef<(e:globalThis.KeyboardEvent)=>void>(()=>{});
 useEffect(()=>{pageKeys.current=e=>{const el=e.target as HTMLElement,own=!!screen.current?.contains(el),r=root.current!.getBoundingClientRect();
  if(!own&&el!==document.body||e.defaultPrevented||e.altKey||e.repeat||e.isComposing||r.bottom<innerHeight/2||document.querySelector('dialog[open],[role=dialog][aria-modal=true]'))return;
  const strong=e.metaKey||e.ctrlKey;
  if(!own&&e.key==='Enter'&&(strong||step!=='review')&&step!=='done'){e.preventDefault();if(step==='review')void send();else next();return}
  const choices=isField(step)?options[step]:undefined;if(!choices||strong||e.shiftKey)return;
  const at=/^[1-9]$/.test(e.key)?+e.key-1:/^[a-z]$/i.test(e.key)?e.key.toLowerCase().charCodeAt(0)-97:-1;
  if(choices[at]){e.preventDefault();choose(step as Field,choices[at])}}});
 useEffect(()=>{const on=(e:globalThis.KeyboardEvent)=>pageKeys.current(e);addEventListener('keydown',on);return()=>removeEventListener('keydown',on)},[]);

 const at=isField(step)?list.indexOf(step)+1:0,share=step==='welcome'?0:isField(step)?(Math.max(at,1)-1)/list.length:1;
 const place=isField(step)?at?l('place',{n:at,all:list.length}):t(m[step],language):step==='review'?l('checking'):step==='done'?l('finished'):'';
 const hint=(strong=false)=><span className="sf-hint" aria-hidden="true">{l('press')} {strong&&<kbd>{mod==='⌘'?'⌘':'Ctrl'}</kbd>}<kbd>Enter ↵</kbd></span>;
 const actions=(label:ReactNode,strong=false)=><div className="sf-actions"><button type="submit" className="sf-go" disabled={!ready}>{label}</button>{hint(strong)}{step!=='welcome'&&<button type="button" className="sf-text" onClick={back}>{l('back')}</button>}</div>;

 const question=(f:Field)=>{const q=questionCopy[f],kind=control[f],id='sf-'+f,picks=options[f],auto=draft.auto.includes(f),v=value(f);
  const describe=[q.help&&'sf-help',kind==='grant'&&'sf-scope',auto&&'sf-auto',wrong&&'sf-error'].filter(Boolean).join(' ')||undefined;
  const common={id,name:f,className:'sf-input','aria-describedby':describe,'aria-invalid':wrong||undefined,'aria-required':f!=='notes'};
  const link=f==='url'?readLink(v):null,file=f==='media.url'?fileKind(v):undefined;
  const found=link?[link.kind==='web'?l('foundWeb',{host:link.host}):l(link.kind==='x'?'foundX':'foundThreads'),link.author?l('foundAuthor',{name:link.author.name}):''].filter(Boolean).join(language==='zh'?'':' '):file?l(file==='image'?'foundImage':'foundVideo'):'';
  return <><h2 id="sf-question">{kind==='choice'||kind==='grant'?t(q.ask,language):<label htmlFor={id}>{t(q.ask,language)}</label>}</h2>
   {q.help&&<p className="sf-help" id="sf-help">{t(q.help,language)}</p>}
   {f==='media.url'&&<p className="sf-help"><a href={editor} target="_blank" rel="noreferrer">{l('open')}</a></p>}
   <div className="sf-control">{picks?<div role="radiogroup" aria-labelledby="sf-question" aria-describedby={describe} aria-invalid={wrong||undefined} aria-required="true" className="sf-choices">{picks.map((p,i)=><label key={p} className="sf-choice"><input type="radio" name={f} value={p} checked={v===p} onChange={()=>{if(!pointed.current)set(f,p)}} onClick={()=>{if(pointed.current){pointed.current=false;choose(f,p)}}}/><kbd aria-hidden="true">{'ABCD'[i]}</kbd><span>{l(p)}</span></label>)}</div>
    :kind==='grant'?<><label className="sf-choice sf-grant" htmlFor={id}><input {...common} className={undefined} type="checkbox" checked={v==='yes'} onChange={e=>set(f,e.target.checked?'yes':'')}/><span>{l('grant')}</span></label><p className="sf-help" id="sf-scope">{l('scope')}</p></>
    :kind==='area'?<textarea {...common} rows={3} maxLength={limit[f]} value={v} onChange={e=>set(f,e.target.value)}/>
    :kind==='date'?<input {...common} type="date" value={v} onChange={e=>set(f,e.target.value)}/>
    // One line of text that wraps, so a long address (typed, pasted or filled in) is never cut off by its box; Enter goes on, as in an input.
    :<textarea {...common} data-line="" aria-multiline="false" rows={1} maxLength={kind==='url'?2000:120} inputMode={kind==='url'?'url':undefined} enterKeyHint="next" autoCapitalize={kind==='url'?'none':undefined} autoComplete="off" spellCheck={kind==='url'?false:undefined} placeholder={kind==='url'?'https://':undefined} value={v} onChange={e=>set(f,e.target.value.replace(/\s*[\r\n]+\s*/g,kind==='url'?'':' '))}/>}</div>
   {kind==='date'&&<button type="button" className="sf-text sf-today" onClick={()=>{set(f,today());document.getElementById(id)?.focus()}}>{l('today')}</button>}
   {(f==='url'||f==='media.url')&&<p className="sf-found" aria-live="polite">{found}</p>}
   {auto&&<p className="sf-found" id="sf-auto">{l('prefilled')}</p>}
   {wrong&&<p className="sf-error" id="sf-error" role="alert">{t(q.wrong,language)}</p>}
   {actions(l(f==='notes'&&!v.trim()?'skip':'next'),kind==='area')}
   {picks&&<p className="sf-hint sf-keys" aria-hidden="true">{l('keys')}</p>}</>};
 const shown=(f:Field)=>{const v=value(f).trim();return f==='permission.display'?l('grant'):options[f]?l(v as keyof typeof m):v||l('empty')};
 const group=(name:'work'|'permission',of:Field[])=><section><h3>{l(name)}</h3><dl>{of.map(f=><div key={f}><dt>{t(m[f],language)}</dt><dd>{shown(f)}{f==='permission.display'&&<small>{l('scope')}</small>}</dd><button type="button" className="sf-text" aria-label={`${l('change')}${language==='zh'?'：':': '}${t(m[f],language)}`} onClick={()=>edit(f)}>{l('change')}</button></div>)}</dl></section>;
 const all=fields.filter(f=>f!=='media.poster'||answers['media.kind']==='video');
 const text=<><label className="sf-label" htmlFor="sf-body">{l('body')}</label><textarea id="sf-body" className="sf-body" readOnly value={body} rows={10}/></>;
 return <section className="sf site-shell" ref={root} data-step={step} aria-label={title}>
  <div className="sf-top"><p className="sf-place" role="status">{place}{isField(step)&&at>0&&<span> · {l(inWork(step)?'work':'permission')}</span>}</p><a href="#rules">{l('rules')}</a><i className="sf-progress" aria-hidden="true"><i style={{scale:`${share} 1`}}/></i></div>
  {step!=='welcome'&&<h1 className="sf-quiet">{title}</h1>}
  {/* Nothing is posted from here; `method` only keeps answers out of the address if the script has not taken over yet. */}
  <form method="post" noValidate onSubmit={(e:FormEvent)=>{e.preventDefault();if(step==='review')void send();else if(step!=='done')next()}} onKeyDown={keys} onPointerDown={()=>{pointed.current=true}}>
   <div className="sf-screen" ref={screen} key={step}>
    {step==='welcome'?<><h1>{title}</h1><p className="sf-lead">{l('intro')}</p><p className="sf-lead">{l('pace',{n:fields.length})}</p><noscript><p className="sf-lead">{l('noScript')} <a href={editor}>GitHub</a></p></noscript>{actions(l(Object.keys(answers).length?'resume':'start'))}{Object.keys(answers).length>0&&<button type="button" className="sf-text" onClick={reset}>{l('reset')}</button>}<p className="sf-help sf-privacy">{l('privacy')}</p></>
    :step==='review'?<><h2 tabIndex={-1}>{l('reviewHeading')}</h2><p className="sf-lead">{l('unsent')}</p>{group('work',all.filter(inWork))}{group('permission',all.filter(f=>!inWork(f)))}
     <div className="sf-extra"><button type="button" className="sf-text" aria-expanded={media!=='off'} onClick={()=>setMedia(media==='off'?'on':'off')}>{l('preview')}</button><button type="button" className="sf-text" onClick={download}>{l('download')}</button><button type="button" className="sf-text" onClick={reset}>{l('reset')}</button></div>
     <p className="sf-help">{l('previewNote')}</p>{media==='failed'?<p className="sf-error" role="alert">{l('failed')}</p>:media==='on'&&(submission!.media.kind==='image'?<img className="sf-media" src={submission!.media.url} alt={submission!.media.alt} referrerPolicy="no-referrer" onError={()=>setMedia('failed')}/>:<video className="sf-media" src={submission!.media.url} poster={submission!.media.poster} controls muted playsInline preload="metadata" aria-label={submission!.media.alt} onError={()=>setMedia('failed')}/>)}
     {manual?<><p className="sf-error" role="alert">{notice}</p>{text}<p><a className="sf-go" href={issue} target="_blank" rel="noreferrer" onClick={sentByHand}>{l('open')}</a></p></>:<><details className="sf-text-fold"><summary>{l('seeBody')}</summary>{text}</details>{notice&&<p role="status">{notice}</p>}</>}
     {actions(l('send'),true)}</>
    :step==='done'?<><h2 tabIndex={-1}>{l('doneHeading')}</h2><p className="sf-lead">{l(manual?'doneManual':'doneCopied')}</p>
     <div className="sf-actions"><a className="sf-go" href={issue} target="_blank" rel="noreferrer">{l('open')}</a><button type="button" className="sf-text" onClick={async()=>setNotice(l(await write()?'copied':'copyFailed'))}>{l('copy')}</button><button type="button" className="sf-text" onClick={download}>{l('download')}</button><button type="button" className="sf-text" onClick={reset}>{l('another')}</button></div><p className="sf-found" role="status">{notice}</p>{notice===l('copyFailed')&&text}
     <h3>{l('then')}</h3><ol className="sf-then">{(['then1','then2','then3'] as const).map(k=><li key={k}>{l(k)}</li>)}</ol></>
    :question(step)}
   </div>
  </form>
 </section>;
}
