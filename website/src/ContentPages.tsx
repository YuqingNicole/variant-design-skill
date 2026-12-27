import { t, type Localized } from './i18n/localized';
import { locales } from './i18n/locales';
import { useEffect, useState } from 'react';
import type { Language } from './direction-engine';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { DocsGuide } from './DocsGuide';
import { text as docsText } from './docs-content';
import './content-pages.css';
import { useLocale } from './i18n/LocaleProvider';
import { localePath } from './i18n/locale-route';
import { showCases } from './case-visibility';
import { branded } from './page-meta';
// `installDocTitle` is the browser title and must match the '/docs/install' title in scripts/prerender.mjs, as the description does; the heading stays short.
const m={docs:{zh:'文档',en:'Docs'},installGetStarted:{zh:'安装与开始使用',en:'Install & get started'},
 installDocTitle:{zh:'在 Claude Code 和 Codex 里安装设计技能',en:'Install the design skill in Claude Code and Codex'},
 installConfirmItWorks:{zh:'安装、确认可用，然后在你的项目里走完一次：生成、比较、试改、撤回、接入。',en:'Install, confirm it works, then go through one full loop in your project: generate, compare, refine, undo, integrate.'},
 yourProjectCouldBe:{zh:'下一个案例，可以是你的项目。',en:'Your project could be next.'},
 exploreTheLibrary:{zh:'先看 A/B/C 案例',en:'See the A/B/C cases'},
 explorePlansPricing:{zh:'了解价格与计划',en:'Explore plans & pricing'}} satisfies Record<string,Localized>;
function PageFrame({children,docTitle,description,language}:{children:React.ReactNode;docTitle:string;description:string;language:Language}){
 useEffect(()=>{document.title=branded(docTitle);document.documentElement.lang=locales[language].htmlLang;document.querySelector('meta[name="description"]')?.setAttribute('content',description)},[docTitle,description,language]);
 return <main className="content-page docs-page article-page"><SiteHeader language={language}/>{children}<SiteFooter language={language}/></main>
}
// Docs page. The former study library and case pages became the direction library (LibraryPage).
export function ContentPages({page}:{page:'docs'}){
 const language = useLocale();const title=t(m.installGetStarted,language);
 return <PageFrame docTitle={t(m.installDocTitle,language)} description={t(m.installConfirmItWorks,language)} language={language}>
 {page==='docs'&&<DocsGuide language={language} end={<div className="article-end"><h2>{t(m.yourProjectCouldBe,language)}</h2>{showCases&&<p className="content-link"><a href={localePath('/cases',language)}>{t(m.exploreTheLibrary,language)}</a></p>}<p className="content-link"><a href={localePath('/pricing',language)}>{t(m.explorePlansPricing,language)}</a></p></div>}>
  <p className="article-crumb"><a href={localePath('/docs',language)}>{t(m.docs,language)}</a></p>
  <h1>{title}</h1><div className="docs-pitch"><p className="article-answer">{t(docsText.pitch,language)}</p><p className="article-answer">{t(docsText.pitchNote,language)}</p></div><p className="article-answer">{t(m.installConfirmItWorks,language)}</p>
 </DocsGuide>}
 </PageFrame>
}
