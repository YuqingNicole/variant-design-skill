import type { Language } from './direction-engine';
import { t, type Localized } from './i18n/localized';
import { localePath } from './i18n/locale-route';
import { useVideos } from './videos-access';
// What an address with nothing behind it says (review M3, 2026-12-14), inside LibraryPage's not-found view, which main.tsx shows for
// any unknown route and which is prerendered as dist/404.html and dist/zh/404.html: a mistyped /zh/ address answers in Chinese, with
// the normal header (search and the language link) like every other page.
const m={
 title:{zh:'页面不存在',en:'Not found'},
 lead:{zh:'这个地址没有页面。可能是链接打错了，或者页面已经移走。',en:'No page lives at this address. The link may be mistyped, or the page has moved.'},
 inspiration:{zh:'浏览灵感',en:'Browse inspiration'},
 videos:{zh:'看创意视频',en:'Watch creative videos'},
 search:{zh:'搜索全站',en:'Search the site'},
} satisfies Record<string,Localized>;

export function NotFoundBody({ language }: { language: Language }) {
 const hasVideos=useVideos()!==null,l=(k:keyof typeof m)=>t(m[k],language);
 return <header className="content-hero site-shell not-found"><h1>{l('title')}</h1><p>{l('lead')}</p>
  <p className="not-found-links"><a href={localePath('/',language)}>{l('inspiration')}</a>{hasVideos&&<a href={localePath('/browse/videos',language)}>{l('videos')}</a>}
   {/* The header's own search, one tap nearer: on a phone that is an icon a lost reader may not look for. */}
   <button type="button" className="content-button" onClick={()=>document.querySelector<HTMLElement>('.site-search')?.click()}>{l('search')}</button></p></header>;
}
