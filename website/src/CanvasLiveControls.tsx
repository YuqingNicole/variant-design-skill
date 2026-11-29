import {useEffect,useRef} from 'react';
import { t, type Localized } from './i18n/localized';
import type { LandingDocument, LandingNode, EditCommand } from '../shared/landing-document.mjs';
import { findNode, walk } from '../shared/landing-document.mjs';
import type { VariationBatch } from '../shared/canvas-state.mjs';
export const liveCopy={
 live:{zh:'Live',en:'Live'},pick:{zh:'点选',en:'Pick'},browse:{zh:'浏览',en:'Browse'},layers:{zh:'图层',en:'Layers'},properties:{zh:'属性',en:'Properties'},
 steer:{zh:'整页修改',en:'Steer page'},steerHelp:{zh:'描述整页想改善的地方。先预览，再接受。',en:'Describe a change across the page. Preview it before accepting.'},
 freeform:{zh:'自由探索',en:'Freeform'},polish:{zh:'打磨细节',en:'Polish'},layout:{zh:'重排布局',en:'Layout'},typeset:{zh:'调整排版',en:'Typeset'},bolder:{zh:'更有表现力',en:'Bolder'},quieter:{zh:'更克制',en:'Quieter'},distill:{zh:'提炼重点',en:'Distill'},
 prompt:{zh:'选区修改要求',en:'Selection request'},placeholder:{zh:'你想怎么改这里？',en:'What would you like to change?'},generate:{zh:'生成变体',en:'Generate variants'},generating:{zh:'正在设计三个变体…',en:'Designing three variants…'},
 hint:{zh:'点选页面中的元素开始。双击文字可直接编辑。',en:'Pick an element on the page to start. Double-click text to edit.'},
 parent:{zh:'选择父级',en:'Select parent'},clear:{zh:'取消选择',en:'Clear selection'},action:{zh:'设计动作',en:'Design action'},
 original:{zh:'原版',en:'Original'},previous:{zh:'上一个变体',en:'Previous variant'},next:{zh:'下一个变体',en:'Next variant'},
 accept:{zh:'接受此版',en:'Accept variant'},discard:{zh:'放弃这组变体',en:'Discard variants'},tune:{zh:'微调',en:'Tune'},
 preview:{zh:'预览中 · 接受后保存到页面',en:'Preview · Accept to save to the page'},saved:{zh:'待审变体已保存',en:'Draft variants saved'},resume:{zh:'待审变体',en:'Review variants'},
 stale:{zh:'页面已有新修改，请放弃后重新生成。',en:'The page changed. Discard this set and generate again.'},
 spacing:{zh:'留白',en:'Spacing'},gap:{zh:'组间距',en:'Group spacing'},headline:{zh:'标题大小',en:'Headline size'},
 locked:{zh:'请先接受或放弃当前变体，再继续编辑。',en:'Accept or discard these variants before editing.'},
 generationHelp:{zh:'保留当前字体、配色与内容，从三个角度探索。',en:'Explore three approaches within the current fonts, palette and content.'},
} satisfies Record<string,Localized>;
export type LiveAction='freeform'|'polish'|'layout'|'typeset'|'bolder'|'quieter'|'distill';
export const liveActions:LiveAction[]=['freeform','polish','layout','typeset','bolder','quieter','distill'];
const prompts:Record<LiveAction,Localized>={freeform:{zh:'改善这部分的设计，保持页面原有的品牌与内容。',en:'Improve this element while preserving the page identity and content.'},polish:{zh:'打磨这部分的层级、节奏和细节。',en:'Polish the hierarchy, rhythm and details of this element.'},layout:{zh:'重新组织这部分的布局，让信息和行动更容易找到。',en:'Reorganize this element so information and actions are easier to find.'},typeset:{zh:'改善这部分的文字排版，让阅读更有层次。',en:'Improve typography and reading hierarchy in this element.'},bolder:{zh:'让这部分更有表现力，保持现有字体与配色。',en:'Make this element bolder within the existing fonts and palette.'},quieter:{zh:'让这部分更克制，降低视觉噪音。',en:'Make this element quieter and reduce visual noise.'},distill:{zh:'保留所有必要信息，让这部分的重点更清晰。',en:'Clarify the focus of this element while preserving its information.'}};
export const liveInstruction=(value:string,action:LiveAction,language:'zh'|'en')=>value.trim()||t(prompts[action],language);
export function LivePrompt({language,node,path,instruction,setInstruction,action,setAction,onPick,onClear,onGenerate,busy,model,steer}:{language:'zh'|'en';node:LandingNode;path:LandingNode[];instruction:string;setInstruction:(v:string)=>void;action:LiveAction;setAction:(v:LiveAction)=>void;onPick:(id:string)=>void;onClear:()=>void;onGenerate:()=>void;busy:boolean;model:boolean;steer:boolean}){
 const l=(key:keyof typeof liveCopy)=>t(liveCopy[key],language);
 return <section className="lc-live-prompt" aria-label={steer?l('steer'):node.name} aria-busy={busy}>
  <div className="lc-live-context"><div className="lc-breadcrumb">{path.map(n=><button key={n.id} aria-label={n.name} disabled={busy||n.id===node.id} onClick={()=>onPick(n.id)} title={n.name}>{n.name}</button>)}</div><button disabled={busy} aria-label={l('clear')} onClick={onClear}>×</button></div>
  <textarea aria-label={l('prompt')} value={instruction} maxLength={1200} onChange={e=>setInstruction(e.target.value)} placeholder={steer?l('steerHelp'):l('placeholder')} disabled={busy} onKeyDown={e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();if(model&&!busy)onGenerate();}}}/>
  <div className="lc-live-prompt-actions"><select aria-label={l('action')} value={action} disabled={busy} onChange={e=>setAction(e.target.value as LiveAction)}>{liveActions.map(key=><option value={key} key={key}>{l(key)}</option>)}</select><span>× 3</span><button className="lc-primary" aria-label={l('generate')} disabled={busy||!model||(!instruction.trim()&&action==='freeform')} onClick={onGenerate}>{busy?l('generating'):l('generate')+' →'}</button></div>
  {!model&&<p className="lc-hint">{language==='zh'?'站点模型暂不可用，仍可直接编辑和保存。':'The site model is unavailable. You can still edit and save.'}</p>}
 </section>;
}
export function LiveReview({batch,document,index,setIndex,onAccept,onDiscard,onTune,onPreviewTune,busy,fresh,language}:{batch:VariationBatch;document:LandingDocument;index:number;setIndex:(n:number)=>void;onAccept:()=>void;onDiscard:()=>void;onTune:(commands:EditCommand[])=>void;onPreviewTune:(commands:EditCommand[])=>void;busy:boolean;fresh:boolean;language:'zh'|'en'}){
 const saveTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);useEffect(()=>()=>clearTimeout(saveTimer.current),[index,batch.id]);
 const persist=(commands:EditCommand[])=>{clearTimeout(saveTimer.current);saveTimer.current=undefined;onTune(commands);};
 const l=(key:keyof typeof liveCopy)=>t(liveCopy[key],language),node=findNode(document,batch.nodeId);let heading:LandingNode|undefined;if(node)walk(node,n=>{if(!heading&&['h1','h2','h3'].includes(n.type))heading=n;});
 const tune=(label:keyof typeof liveCopy,target:LandingNode|undefined,key:string,fallback:number,min:number,max:number)=>target&&<label className="lc-live-range"><span>{l(label)}</span><input type="range" aria-label={l(label)} min={min} max={max} step={2} defaultValue={Number.isFinite(parseInt(target.styles[key]))?parseInt(target.styles[key]):fallback} key={`${batch.id}-${index}-${key}`} disabled={busy} onChange={e=>onPreviewTune([{type:'style',nodeId:target.id,styles:{[key]:`${e.currentTarget.value}px`}}])} onPointerCancel={()=>onPreviewTune([])} onPointerUp={e=>persist([{type:'style',nodeId:target.id,styles:{[key]:`${e.currentTarget.value}px`}}])} onKeyUp={e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(e.key)){const value=e.currentTarget.value;clearTimeout(saveTimer.current);saveTimer.current=setTimeout(()=>{saveTimer.current=undefined;onTune([{type:'style',nodeId:target.id,styles:{[key]:`${value}px`}}]);},250);}}} onBlur={e=>{if(saveTimer.current){clearTimeout(saveTimer.current);saveTimer.current=undefined;onTune([{type:'style',nodeId:target.id,styles:{[key]:`${e.currentTarget.value}px`}}]);}}}/><output>{target.styles[key]||`${fallback}px`}</output></label>;
 return <section className="lc-live-review" aria-label={language==='zh'?'变体预览控制':'Variant preview controls'}>
  <div className="lc-live-review-top"><div><span className="lc-eyebrow">{fresh?l('preview'):l('stale')}</span><p>{index<0?batch.instruction:batch.alternatives[index].summary}</p></div><div className="lc-live-cycle"><button aria-label={l('previous')} disabled={busy||!fresh} onClick={()=>setIndex(index<=0?2:index-1)}>←</button><output aria-live="polite">{index<0?l('original'):`${index+1} / 3`}</output><button aria-label={l('next')} disabled={busy||!fresh} onClick={()=>setIndex(index<0?0:(index+1)%3)}>→</button></div></div>
  <div className="lc-live-review-actions"><button aria-pressed={index===-1} disabled={busy||!fresh} onClick={()=>setIndex(index<0?0:-1)}>{l('original')}</button>{index>=0&&fresh&&<details className="lc-live-tune"><summary>{l('tune')}</summary><div>{tune('spacing',node?.children.length&&node.type!=='main'?node:undefined,'padding',48,0,120)}{tune('gap',node&&['grid','flex'].includes(node.styles.display)?node:undefined,'gap',24,0,80)}{tune('headline',heading,'fontSize',48,20,96)}</div></details>}<button disabled={busy} onClick={onDiscard}>{l('discard')}</button><button className="lc-primary" aria-label={l('accept')} disabled={busy||!fresh||index<0} onClick={onAccept}>{l('accept')} ✓</button></div>
 </section>;
}
