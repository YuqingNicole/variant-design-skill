import { useEffect, useState } from 'react';
import type { Language } from './direction-engine';
import { agents, checks, clone, deliver, faq, handoff, installCommand, nav, notes, otherUses, outcomes, prerequisites, prompts, refine, repository, text, verify } from './docs-content';
import type { GuideTable } from './guide-meta';
import { Callout, DocTable, Heading, lastRevised, Manual, type Fact } from './Manual';
import { countEvent } from './tally';
import { t, type Localized } from './i18n/localized';
import { localePath } from './i18n/locale-route';
import { showCases } from './case-visibility';
declare const __RELEASE__:{version:string;id:string}|undefined;
// A build without the define (a test's own) has no version to state, so the row is left out.
const release=typeof __RELEASE__==='undefined'?undefined:__RELEASE__;
const m={title:{zh:'安装与开始使用',en:'Install & get started'},back:{zh:'返回文档',en:'Back to docs'},steps:{zh:'安装、确认可用，然后在你的项目里走完一次：生成、比较、试改、撤回、接入。',en:'Install, confirm it works, then go through one full loop in your project: generate, compare, refine, undo, integrate.'},
 updated:{zh:'更新',en:'Updated'},version:{zh:'技能版本',en:'Skill version'},type:{zh:'类型',en:'Type'},guide:{zh:'安装指南',en:'Install guide'},audience:{zh:'适合',en:'Audience'},readers:{zh:'用本地编码 Agent 的人',en:'People using a local coding agent'},
 existing:{zh:'目录已经存在时',en:'If the folder is already there'},principle:{zh:'设计原则：不覆盖你的文件',en:'Design principle: your files stay yours'},
 next:{zh:'下一个案例，可以是你的项目。',en:'Your project could be next.'},cases:{zh:'先看 A/B/C 案例',en:'See the A/B/C cases'},pricing:{zh:'了解价格与计划',en:'Explore plans & pricing'},copiedRunThisIn:{zh:'已复制。请在你的项目中执行。',en:'Copied. Run this in your project.'},
 clipboardUnavailableSelectAnd:{zh:'无法访问剪贴板，请选择文本框中的内容手动复制。',en:'Clipboard unavailable. Select and copy the text manually.'},
 chooseYourAgent:{zh:'选择 Agent',en:'Choose your agent'},
 otherAgents:{zh:'其他 Agent',en:'Other agents'},
 installCommand:{zh:'安装命令',en:'Install command'},
 copyInstallCommand:{zh:'复制安装命令',en:'Copy install command'},
 checkCommand:{zh:'检查命令',en:'Check command'},
 checkPrompt:{zh:'确认指令',en:'Check prompt'},
 copyCheckPrompt:{zh:'复制确认指令',en:'Copy check prompt'},
 repositoryInstallationNotes:{zh:'仓库安装说明 ↗',en:'Repository installation notes ↗'},
 firstProjectPrompt:{zh:'首次生成指令',en:'First project prompt'},
 copyFirstPrompt:{zh:'复制首次指令',en:'Copy first prompt'},
 integrationPrompt:{zh:'接入指令',en:'Integration prompt'},
 copyIntegrationPrompt:{zh:'复制接入指令',en:'Copy integration prompt'},
 seeThisSiteGo:{zh:'看本站走完整个流程的记录 ↗',en:'See this site go through the whole loop ↗'}} satisfies Record<string,Localized>;
const command={zh:'指令',en:'Command'},effect={zh:'作用',en:'What it does'};
const commands=(caption:Localized,rows:[string|Localized,Localized][]):GuideTable=>({code:true,caption,head:[command,effect],rows:rows.map(([c,d])=>[typeof c==='string'?{zh:c,en:c}:c,d])});
const tables={refine:commands({zh:'比较和试改的指令',en:'Commands for comparing and trying edits'},refine),deliver:commands({zh:'选定和导出的指令',en:'Commands for picking and exporting'},deliver),otherUses:commands({zh:'其他用法的指令',en:'Commands for other uses'},otherUses),
 checks:{caption:{zh:'交付时可以请 Agent 提供的检查，以及每项不能说明什么',en:'Checks to ask your agent for at handoff, and what each one leaves open'},head:[{zh:'检查',en:'Check'},{zh:'它给你什么',en:'What it gives you'},{zh:'不能说明什么',en:'What it does not show'}],rows:checks}} satisfies Record<string,GuideTable>;
const contents=(language:Language)=>nav.map(([id,l])=>({id,label:t(l,language)}));
// The install page in the frame every docs page shares (Manual.tsx).
export function DocsGuide({language}:{language:Language}){
 const [agent,setAgent]=useState('codex');const [notice,setNotice]=useState('');const current=agents.find(a=>a.id===agent)!;
 const install=agent==='codex'?installCommand:clone(current.path);const [firstPrompt,checkPrompt,exportPrompt]=[t(prompts.first,language),t(prompts.check,language),t(prompts.integrate,language)];
 // The message covers the foot of the window, so it leaves again; a new copy starts its time over.
 useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(''),6000);return()=>clearTimeout(timer)},[notice]);
 async function copy(value:string){setNotice('');try{await navigator.clipboard.writeText(value);if(value===install)countEvent('copy_install_command');setNotice(t(m.copiedRunThisIn,language))}catch{setNotice(t(m.clipboardUnavailableSelectAnd,language))}}
 const updated=lastRevised('/docs/install'),h=(id:string)=>{const i=nav.findIndex(([n])=>n===id);return <Heading n={i+1}>{t(nav[i][1],language)}</Heading>};
 return <Manual language={language} base="/docs" route="/docs/install" back={['/docs',t(m.back,language)]} title={t(m.title,language)} contents={contents(language)}
  action={<button type="button" className="content-button" onClick={()=>copy(install)}>{language==='zh'?`复制 ${current.label||'其他 Agent'} 安装命令`:`Copy ${current.label||'other agent'} install command`}</button>} lede={t(m.steps,language)}
  facts={[...(updated?[[m.updated,<time dateTime={updated}>{updated}</time>] as Fact]:[]),...(release?[[m.version,<a href={`${localePath('/changelog',language)}#${release.id}`}>{release.version}</a>] as Fact]:[]),[m.type,t(m.guide,language)],[m.audience,t(m.readers,language)]]}>
 <div className="docs-pitch"><p>{t(text.pitch,language)}</p><p>{t(text.pitchNote,language)}</p></div>
 <section id="before">{h('before')}<ul>{prerequisites.map(p=><li key={p.en}>{t(p,language)}</li>)}</ul></section>
 <section id="install">{h('install')}<p>{t(text.installIntro,language)}</p><Callout label={t(m.existing,language)}>{t(text.installNote,language)}</Callout><div className="docs-tabs" role="group" aria-label={t(m.chooseYourAgent,language)}>{agents.map(a=><button key={a.id} aria-pressed={agent===a.id} onClick={()=>setAgent(a.id)}>{a.label||(t(m.otherAgents,language))}</button>)}</div><textarea readOnly aria-label={t(m.installCommand,language)} value={install} rows={3}/><button className="content-button" onClick={()=>copy(install)}>{t(m.copyInstallCommand,language)}</button><p>{t(current.note,language)}</p>{current.extra?.map(e=><div className="docs-extra" key={e.command}><p>{t(e.label,language)}</p><textarea readOnly aria-label={t(e.label,language)} value={e.command} rows={e.command.split('\n').length+1}/>{e.note&&<p>{t(e.note,language)}</p>}</div>)}<h3>{t(text.confirm,language)}</h3><p>{t(text.confirmNode,language)}</p><textarea readOnly aria-label={t(m.checkCommand,language)} value={verify(current.path,language==='zh')} rows={2}/><p>{t(text.confirmPrompt,language)}</p><textarea readOnly aria-label={t(m.checkPrompt,language)} value={checkPrompt} rows={2}/><button className="content-button" onClick={()=>copy(checkPrompt)}>{t(m.copyCheckPrompt,language)}</button><p className="content-link"><a href={`${repository}#installation`} target="_blank" rel="noreferrer">{t(m.repositoryInstallationNotes,language)}</a></p></section>
 <section id="first-project">{h('first-project')}<p>{t(text.firstIntro,language)}</p><textarea readOnly aria-label={t(m.firstProjectPrompt,language)} value={firstPrompt} rows={7}/><button className="content-button" onClick={()=>copy(firstPrompt)}>{t(m.copyFirstPrompt,language)}</button><h3>{t(text.outcomes,language)}</h3><ul>{outcomes.map(o=><li key={o.en}>{t(o,language)}</li>)}</ul></section>
 <section id="refine">{h('refine')}<p>{t(text.refineIntro,language)}</p><DocTable table={tables.refine} language={language}/><Callout label={t(m.principle,language)}>{t(notes.ownership,language)}</Callout></section>
 <section id="deliver">{h('deliver')}<DocTable table={tables.deliver} language={language}/><p>{t(text.integrate,language)}</p><textarea readOnly aria-label={t(m.integrationPrompt,language)} value={exportPrompt} rows={3}/><button className="content-button" onClick={()=>copy(exportPrompt)}>{t(m.copyIntegrationPrompt,language)}</button><h3>{t(text.handoff,language)}</h3><ul>{handoff.map(h=><li key={h.en}>{t(h,language)}</li>)}</ul><DocTable table={tables.checks} language={language}/>{showCases&&<p className="manual-link"><a href={localePath('/d/variant-site',language)}>{t(m.seeThisSiteGo,language)}</a></p>}</section>
 <section id="more">{h('more')}<p>{t(text.moreIntro,language)}</p><DocTable table={tables.otherUses} language={language}/><p>{t(notes.library,language)}</p></section>
 <section id="faq">{h('faq')}{faq.map(([q,a])=><details key={q.en}><summary>{t(q,language)}</summary><p>{t(a,language)}</p></details>)}</section>
 <div className="manual-end"><h2>{t(m.next,language)}</h2>{showCases&&<p className="manual-link"><a href={localePath('/cases',language)}>{t(m.cases,language)}</a></p>}<p className="manual-link"><a href={localePath('/pricing',language)}>{t(m.pricing,language)}</a></p></div>
 <p role="status" className="docs-notice">{notice}</p></Manual>
}
