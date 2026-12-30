import { t, type Localized } from './i18n/localized';
import { locales } from './i18n/locales';
import { useEffect } from 'react';
import type { Language } from './direction-engine';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { DocsGuide } from './DocsGuide';
import { useLocale } from './i18n/LocaleProvider';
import { branded } from './page-meta';
// `installDocTitle` is the browser title and must match the '/docs/install' title in scripts/prerender.mjs, as the description does; the heading stays short.
const m={
 installDocTitle:{zh:'在 Claude Code 和 Codex 里安装设计技能',en:'Install the design skill in Claude Code and Codex'},
 installConfirmItWorks:{zh:'安装、确认可用，然后在你的项目里走完一次：生成、比较、试改、撤回、接入。',en:'Install, confirm it works, then go through one full loop in your project: generate, compare, refine, undo, integrate.'}} satisfies Record<string,Localized>;
function PageFrame({children,docTitle,description,language}:{children:React.ReactNode;docTitle:string;description:string;language:Language}){
 useEffect(()=>{document.title=branded(docTitle);document.documentElement.lang=locales[language].htmlLang;document.querySelector('meta[name="description"]')?.setAttribute('content',description)},[docTitle,description,language]);
 return <main className="content-page docs-page manual-page"><SiteHeader language={language}/>{children}<SiteFooter language={language}/></main>
}
// Docs page. The former study library and case pages became the direction library (LibraryPage).
export function ContentPages({page}:{page:'docs'}){
 const language = useLocale();
 return <PageFrame docTitle={t(m.installDocTitle,language)} description={t(m.installConfirmItWorks,language)} language={language}>
 {page==='docs'&&<DocsGuide language={language}/>}
 </PageFrame>
}
