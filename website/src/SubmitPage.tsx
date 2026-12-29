import { SubmissionForm } from './SubmissionForm';
import { t, type Localized } from './i18n/localized';
import { useEffect } from 'react';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { useOpenTarget } from './open-target';
import './content-pages.css';
import { useLocale } from './i18n/LocaleProvider';
import { localePath } from './i18n/locale-route';
const m={submissionsPermissionsVariantDesign:{zh:'投稿与授权 — Variant Design',en:'Submissions & permissions — Variant Design'},
 howTheVariantDesign:{zh:'Variant Design 方向库的收录、授权与撤下规则。',en:'How the Variant Design direction library accepts, licenses and removes work.'},
 submissionsPermissions:{zh:'投稿与授权',en:'Submissions & permissions'},
 inspiration:{zh:'灵感',en:'Inspiration'},
 intro:{zh:'作品怎样进入方向库，投稿时你授权了什么，以及怎样要求撤下。',en:'How work gets into the direction library, what you permit when you send yours, and how to have something taken down.'},
 whatWeAccept:{zh:'我们收录什么',en:'What we accept'},
 rules:{zh:'规则',en:'Rules'},
 aPermissionIncludes:{zh:'授权需要包含',en:'A permission includes'},
 howToSubmit:{zh:'如何投稿',en:'How to submit'},
 takedownRequests:{zh:'撤下请求',en:'Takedown requests'},
 submitOnGithub:{zh:'在 GitHub 提交 ↗',en:'Submit on GitHub ↗'},
 display:{zh:'展示方式与数据来源',en:'How media is shown and where data comes from'},
 displayBody:{zh:'作品版权归原作者。标有「作者授权」的媒体按授权记录直接从作者地址加载，仅限本站展示；其他条目是仅链接参考。为了让封面稳定显示，本站只保存每件作品封面图的缩小副本：网站条目用该网站为分享链接公开的预览图，视频和帖子用平台公开的封面和作者头像；网站的预览图失效或看不出页面时，改用我们截取的首屏，并在详情里写明日期。没有副本的封面从来源地址加载。不想让封面出现在这里，可以申请撤下，副本会一起删除。X 帖子与网站在同一作品流中，卡片直接从 X 的服务器播放帖子视频（静音循环），详情用 X 官方嵌入，X 可能记录这次访问。没有公开预览的条目显示我们写的分析卡。登录后操作和手机体验未实测。',en:'The work belongs to its owners. Media labeled “Author permission” loads from the author’s URL for display here under its recorded permission; other entries are link-only references. So that covers load reliably, this site keeps only a smaller copy of each work’s cover: for a website, the preview image it publishes for shared links; for a video or post, the cover the platform publishes and the author’s avatar. When a website’s preview no longer loads or does not show the page, we use our own screenshot of its first screen and give the date on the detail page. A cover without a copy loads from its source. If you do not want your cover here, request removal and the copy is deleted too. X posts and websites share one feed, where each X card streams the post’s video from X (muted, looping) and the detail uses X’s official embed; X may record the visit. Entries without a public preview show our own analysis card. Authenticated flows and mobile behavior not tested.'},} satisfies Record<string,Localized>;
const repo='https://github.com/YuqingNicole/variant-design-skill';
// Public content policy for the direction library (RFC-002 §5). Keep in step with docs/rfc/002-direction-library.md.
const sources:{id:string;name:Localized;rule:Localized;images:Localized}[]=[
 {id:'own',name:{zh:'自产作品',en:'Our own work'},rule:{zh:'用 Variant Design 做出的方向',en:'directions made with Variant Design'},images:{zh:'在示例项目里实际跑出来的方向，可以托管，附带产出记录作为证据',en:'Actually produced in a sample project; hosted, with the output history as evidence'}},
 {id:'permission',name:{zh:'授权投稿',en:'Licensed submissions'},rule:{zh:'经作者授权展示的作品',en:'work shown with its author’s permission'},images:{zh:'从作者提供的地址加载，仅限本站展示，授权记录随作品保存',en:'Loaded from the author’s URL for display on this site; the permission is stored with the entry'}},
 {id:'link-only',name:{zh:'外部参考',en:'External references'},rule:{zh:'公开作品，只有我们的分析和原站链接',en:'public work, as our notes and a link'},images:{zh:'只存封面图的缩小副本，不转存其他素材；网站显示其公开分享预览（失效时用我们截的首屏），X 卡片直接加载帖子视频，详情用官方嵌入；媒体失效时保留封面或分析卡',en:'Only a smaller copy of the cover is kept, no other assets. Sites use their published previews, or our screenshot of the first screen when that no longer loads; X cards load post video and details use the official embed. Media failures retain a poster or analysis card'}},
];
const permission:Localized[]=[
 {zh:'授权人姓名或团队名称，以及你有权授权这件作品的说明',en:'Your name or team, and why you hold the rights to grant permission'},
 {zh:'作品名称和原始链接',en:'The work’s title and original link'},
 {zh:'授权范围：在本站作品流和详情展示；不包含下载、复用或商业使用',en:'Scope: display in the feed and detail pages; no download, reuse or commercial-use rights'},
 {zh:'署名方式：希望显示的名字和链接',en:'Credit: the name and link you want shown'},
 {zh:'授权日期。你可以随时撤回授权',en:'Date of permission. You can withdraw it at any time'},
];
const steps:Localized[]=[
 {zh:'用上方表单准备投稿，或直接在 GitHub 选择「作品投稿」模板，填上媒体地址、署名和授权。',en:'Prepare a draft above, or open the “Submission” GitHub template with your media URLs, credit and permission details.'},
 {zh:'我们会审核作品是否符合收录标准：能作为一个清晰的设计方向，并且可以写出它优化什么、牺牲什么、适合什么场景。',en:'We review whether it works as a clear design direction we can describe: what it optimizes, what it trades off and where it fits.'},
 {zh:'收录后，编辑笔记、授权证据和审核记录经代码评审加入登记；媒体保留在作者提供的地址，修改历史公开可查。',en:'Accepted entries, permission evidence and review records enter the registry through code review. Media stays at the supplied URL; the record has a public history.'},
];
const takedown:Localized[]=[
 {zh:'如果本站展示了你的作品而你不同意，请开一个「撤下请求」Issue，写明作品链接和你的身份。',en:'If this site shows your work without your agreement, open a “Takedown request” issue with the link and who you are.'},
 {zh:'我们会先下线相关内容，再核实；处理结果在 Issue 里回复并留档。',en:'We take the content down first and verify afterwards; the outcome is recorded in the issue.'},
];
export function SubmitPage(){
 const language = useLocale();const zh=language==='zh';
 useOpenTarget();
 useEffect(()=>{document.title=t(m.submissionsPermissionsVariantDesign,language);document.documentElement.lang=t({zh:'zh-CN',en:'en'},language);document.querySelector('meta[name="description"]')?.setAttribute('content',t(m.howTheVariantDesign,language));},[language,zh]);
 return <main className="content-page submit-page"><SiteHeader language={language}/>
  <header className="content-hero site-shell"><p className="article-crumb"><a href={localePath('/',language)}>{t(m.inspiration,language)}</a></p><h1>{t(m.submissionsPermissions,language)}</h1><p>{t(m.intro,language)}</p></header>
  <section className="content-reading site-shell">
   <section><h2>{t(m.whatWeAccept,language)}</h2>
   <ul className="submit-sources">{sources.map(s=><li key={s.id} data-source={s.id}><strong>{t(s.name,language)}</strong> — {t(s.rule,language)}</li>)}</ul></section>
   <SubmissionForm/>
   <section className="submit-help"><h2>{t(m.rules,language)}</h2>
   {/* Folded, titles always readable; `/submit#display` opens its own (open-target.ts). */}
   <div className="submit-rules">
    <details><summary><h3>{t(m.howToSubmit,language)}</h3></summary><ol>{steps.map((p,i)=><li key={i}>{t(p,language)}</li>)}</ol></details>
    <details><summary><h3>{t(m.aPermissionIncludes,language)}</h3></summary><ul>{permission.map((p,i)=><li key={i}>{t(p,language)}</li>)}</ul></details>
    <details id="display"><summary><h3>{t(m.display,language)}</h3></summary><p>{t(m.displayBody,language)}</p><ul>{sources.map(s=><li key={s.id}>{t(s.name,language)} — {t(s.images,language)}</li>)}</ul></details>
    <details><summary><h3>{t(m.takedownRequests,language)}</h3></summary><ul>{takedown.map((p,i)=><li key={i}>{t(p,language)}</li>)}</ul></details>
   </div>
   <a href={`${repo}/issues/new/choose`} target="_blank" rel="noreferrer">{t(m.submitOnGithub,language)}</a></section>
  </section><SiteFooter language={language}/></main>;
}
