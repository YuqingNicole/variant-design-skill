import { useEffect, type ReactNode } from 'react';
import type { Language } from './direction-engine';
import { t, type Localized } from './i18n/localized';
import { SiteHeader, SiteFooter } from './SiteChrome';
import './content-pages.css';
import './home.css';
import { useLocale } from './i18n/LocaleProvider';
// What the site keeps and requests, checked against the code (docs/drafts/measurement-method.md §5, docs/accounts.md).
// When accounts, storage keys, analytics or third-party requests change, change this page in the same commit.
const updated = '2026-12-26';
const issues = 'https://github.com/YuqingNicole/variant-design-skill/issues/new';
const m={
 title:{zh:'隐私说明',en:'Privacy'},
 lead:{zh:'Variant Design 网站收集什么、存在哪里、用来做什么。不登录也能浏览、搜索和查看所有参考；只有收藏和生成参考指令需要账号。',en:'What the Variant Design site collects, where it is kept and what it is used for. Browsing, search and every reference detail work without an account; only saving and generating briefs need one.'},
 updated:{zh:`更新于 ${updated}`,en:`Updated ${updated}`},
 account:{zh:'账号',en:'Your account'},
 browser:{zh:'存在浏览器里的',en:'In your browser'},
 others:{zh:'第三方服务',en:'Third-party services'},
 tracking:{zh:'统计和广告',en:'Analytics and ads'},
 contact:{zh:'联系与变更',en:'Contact and changes'},
 metaTitle:{zh:'隐私说明 — Variant Design',en:'Privacy — Variant Design'},
 metaDescription:{zh:'Variant Design 网站收集什么、存在哪里、用来做什么，以及怎样删除账号。',en:'What the Variant Design site collects, where it is kept, what it is used for and how to delete your account.'},
} satisfies Record<string,Localized>;
type Row={title:Localized;text:Localized};
const account:Row[]=[
 {title:{zh:'保存什么',en:'What we keep'},text:{zh:'你的邮箱；用 Google 登录时，还有 Google 提供的名字和头像；你收藏的参考和写的笔记；你最近的搜索词（最多 20 个，只有文字）。为了登录安全，Supabase 还会记录登录时间和 IP 地址等日志。',en:'Your email; with Google sign-in, the name and picture Google provides; the references you save and the notes you write; your recent searches (at most 20, text only). For sign-in security, Supabase also logs details such as sign-in times and IP addresses.'}},
 {title:{zh:'用来做什么',en:'What it is for'},text:{zh:'让你登录，并在不同设备上同步收藏和最近搜索（打开搜索时列出，方便再搜一次）。我们可能看不对应到个人的汇总数字（比如一条参考被收藏了多少次）来改进灵感库。页脚可能显示账号总数和昨天新注册的人数（账号满 100 个才显示，不显示任何人的名字或头像）。不用你的邮箱发营销邮件，不出售，也不交给赞助方。',en:'Signing you in and syncing your saves and recent searches across devices (listed when you open search, so you can run one again). We may look at totals that do not identify anyone (such as how many times a reference was saved) to improve the library. The footer may show how many accounts there are and how many were created yesterday (only once there are at least 100, and never anyone’s name or picture). Your email is not used for marketing, not sold and not given to sponsors.'}},
 {title:{zh:'存在哪里',en:'Where it is kept'},text:{zh:'维护者的 Supabase 项目。数据库按账号隔离：每个账号只能读写自己的收藏和搜索记录。',en:'In the maintainer’s Supabase project. The database separates accounts: each account can read and write only its own saves and searches.'}},
 {title:{zh:'删除',en:'Deleting it'},text:{zh:'在页头的账号菜单里选“删除账号”，账号、全部收藏和搜索记录会立即删除，无法恢复。搜索框里也可以删掉单个搜索词或全部清空。',en:'Choose “Delete account” in the account menu in the header. The account, all its saves and its search history are deleted at once and cannot be restored. You can also remove one search, or clear them all, in the search box.'}},
];
const browser:Row[]=[
 {title:{zh:'参考包',en:'Reference pack'},text:{zh:'没登录时，参考包和笔记只存在这个浏览器里（`variant-inspiration-pack-v1`）。第一次登录时它们合并进账号，然后从浏览器删除。',en:'Without an account, the pack and its notes live only in this browser (`variant-inspiration-pack-v1`). On your first sign-in they are merged into the account, then removed from the browser.'}},
 {title:{zh:'搜索记录',en:'Recent searches'},text:{zh:'没登录时，手机搜索页最近的搜索词只存在这个浏览器里（`variant-design:search-history`，最多 12 个），可以单个删除或清空。登录后改存进账号，这个浏览器里原有的搜索词会合并进账号，然后从浏览器删除。没登录时，全站搜索不保存搜索记录。',en:'Without an account, the recent searches on the phone search page live only in this browser (`variant-design:search-history`, at most 12), and you can remove one or clear them all. Once you sign in they are kept in your account instead: the searches already in this browser are merged into it, then removed from the browser. Without an account, the site-wide search keeps no history.'}},
 {title:{zh:'登录状态',en:'Sign-in'},text:{zh:'登录后，Supabase 把登录凭证存在浏览器里（以 `sb-` 开头的一项）。`variant-account-pending` 记住登录前想收藏的那条参考，一小时后失效。',en:'Once you sign in, Supabase keeps the session in the browser (an item starting with `sb-`). `variant-account-pending` remembers the reference you wanted to save before signing in, and expires after an hour.'}},
 {title:{zh:'偏好和实验室',en:'Preferences and the lab'},text:{zh:'语言选择（`variant-language`）；`/lab` 的画布和工作台把你的项目存在这个浏览器里，不上传。',en:'Your language choice (`variant-language`); the canvas and workbench at `/lab` keep your projects in this browser and do not upload them.'}},
 {title:{zh:'看过的版本',en:'Version you have seen'},text:{zh:'你看过的最新版本号（`variant-seen-version`），用来决定要不要提示有新版本。它只存在这个浏览器里，不上传。',en:'The newest version number you have seen (`variant-seen-version`), used to decide whether to tell you about a new one. It stays in this browser and is not uploaded.'}},
 {title:{zh:'离线缓存',en:'Offline cache'},text:{zh:'网站注册了一个 service worker（`/sw.js`），在你的设备上存三类东西：离线提示页、带版本号的构建文件，以及你最近打开过的最多 40 个页面，仅在断网时用来显示。它不缓存其他网站的内容，不缓存带查询参数的地址（登录回调就带），也不碰 `/api/`；清除站点数据即可删除。',en:'The site registers a service worker (`/sw.js`) that keeps three things on your device: an offline notice page, build files whose names carry a version hash, and up to 40 pages you opened recently, used only when the network is down. It stores nothing from other sites, no address with a query string (sign-in callbacks have one), and nothing from `/api/`. Clearing site data removes it.'}},
 {title:{zh:'Cookie',en:'Cookies'},text:{zh:'网站代码不设置 cookie。',en:'The site’s code sets no cookies.'}},
];
const others:Row[]=[
 {title:{zh:'Vercel',en:'Vercel'},text:{zh:'网站托管在 Vercel。和所有网站一样，服务器会收到你的访问请求，其中包括 IP 地址。网站预览图大多经 Vercel 的图片服务从来源网站取；来源网站不在它的名单里，或者缩小失败时，浏览器会直接从来源网站加载，这时来源网站也会收到你的请求和 IP 地址。',en:'The site is hosted on Vercel. As with any website, the servers receive your requests, including your IP address. Most website previews are fetched from their source sites through Vercel’s image service; when a source site is not on its list, or resizing fails, your browser loads the image straight from the source site, which then also receives your request and IP address.'}},
 {title:{zh:'X',en:'X'},text:{zh:'来自 X 的视频和图片从 X 的服务器加载；点“从 X 加载帖子”时还会加载 X 的嵌入脚本。X 可能记录这些访问。',en:'Videos and images from X load from X’s servers, and pressing “Load the post from X” also loads X’s embed script. X may record these visits.'}},
 {title:{zh:'Threads 上的公开帖子',en:'Public posts on Threads'},text:{zh:'用于发现网站的自动流程使用 Threads 官方接口，我们也会人工核对公开的创意视频原帖。公开仓库保存帖子的链接、作者名和用户名、发帖时间、简短文字摘要、可见时长及我们的笔记；不下载或搬运帖子里的图片和视频。视频详情先显示文字，只有点击“加载 Threads 原帖视频”后才从 threads.com 加载官方嵌入，Threads 可能因此记录这次访问。想移除自己的帖子，可以在 GitHub 上开一个 Issue。',en:'The automated site-discovery flow uses Threads’ official API, and we also manually check original public creative videos. The public repository keeps post links, author names and handles, dates, short text excerpts, visible lengths and our notes; we do not download or rehost post images or videos. A video detail first shows text. Only pressing “Load the video from Threads” loads the official embed from threads.com, which may record that visit. To have your post removed, open an issue on GitHub.'}},
 {title:{zh:'YouTube 上的公开视频',en:'Public videos on YouTube'},text:{zh:'每周一次，我们通过 YouTube 官方接口（Data API）按设计相关的关键词搜索公开视频，用来发现值得收录的作品。我们只保存视频的链接、标题、频道名、发布时间、时长和观看数，存在本项目公开的代码仓库里；不下载视频，不复制视频画面。收录后，卡片上显示 YouTube 自己提供的缩略图（来自 i.ytimg.com，打开列表页时会加载）；视频播放器只在你点击播放之后才从 youtube.com 加载，YouTube 可能因此记录这次访问。想让自己的视频从中去掉，在 GitHub 上开一个 Issue。',en:'Once a week we search public videos through YouTube’s official API (the Data API) with design-related keywords, to find work worth collecting. We keep only each video’s link, title, channel name, publish date, length and view count, in this project’s public repository; we do not download videos or copy their frames. Once collected, a card shows the thumbnail YouTube itself provides (from i.ytimg.com, loaded when the list opens); the video player loads from youtube.com only after you press play, and YouTube may record that visit. To have your video removed, open an issue on GitHub.'},},
 {title:{zh:'其他平台上的公开视频',en:'Public videos on other platforms'},text:{zh:'哔哩哔哩、Vimeo、抖音等平台上的 AI 创意短片由我们在普通浏览器里人工挑选，没有自动抓取。公开仓库保存视频的链接、作者名和主页链接、发布时间、时长和我们的笔记；不下载或搬运视频。卡片上可能显示平台自己公开的封面图（从该平台的图片服务器加载）；没有稳定封面的平台只显示文字卡片。官方播放器只在你点击播放之后才从该平台加载，平台可能因此记录这次访问；小红书没有官方嵌入，只提供原帖链接。想移除自己的视频，可以在 GitHub 上开一个 Issue。',en:'AI creative shorts from Bilibili, Vimeo, Douyin and similar platforms are picked by hand in an ordinary browser; nothing is collected automatically. The public repository keeps each video’s link, creator name and profile link, publish date, length and our notes; we do not download or rehost videos. A card may show the cover image the platform itself publishes, loaded from that platform’s image server; where there is no stable cover, the card is text only. The official player loads from the platform only after you press play, and the platform may record that visit; Xiaohongshu has no official embed, so we only link to the original post. To have your video removed, open an issue on GitHub.'}},
 {title:{zh:'Dribbble、Behance 和 Figma 社区上的作品',en:'Work on Dribbble, Behance and Figma Community'},text:{zh:'这些平台上的设计作品由我们在普通浏览器里人工挑选，不自动抓取作品页。公开仓库保存作品链接、作者名和主页链接、发布时间、平台公开的封面图地址和我们的笔记；不下载或搬运作品图片。卡片和详情页显示的封面从该平台的图片服务器加载（Behance 的 mir-s3-cdn-cf.behance.net、Dribbble 的 cdn.dribbble.com、Figma 的图片服务器），平台可能因此收到你的请求和 IP 地址；完整作品请到原帖查看。想移除自己的作品，可以在 GitHub 上开一个 Issue。',en:'Design work from these platforms is picked by hand in an ordinary browser; post pages are not collected automatically. The public repository keeps each post’s link, the maker’s name and profile link, the date, the address of the cover the platform publishes, and our notes; the work’s images are not downloaded or rehosted. The cover on a card and a detail page loads from the platform’s image servers (Behance’s mir-s3-cdn-cf.behance.net, Dribbble’s cdn.dribbble.com, Figma’s image servers), which may receive your request and IP address; the full work is on the original post. To have your work removed, open an issue on GitHub.'}},
 {title:{zh:'Google',en:'Google'},text:{zh:'选择用 Google 登录时，Google 会知道你登录了本站。',en:'If you choose Google sign-in, Google knows you signed in to this site.'}},
 {title:{zh:'Supabase',en:'Supabase'},text:{zh:'提供登录、发送登录邮件，保存收藏和登录后的搜索记录。',en:'Provides sign-in, sends sign-in emails and stores your saves and, once signed in, your recent searches.'}},
];
const tracking:Row[]=[
 {title:{zh:'访问统计',en:'Analytics'},text:{zh:'网站现在不加载任何统计或广告追踪脚本。以后加访问统计，会选不识别个人的工具，并先更新这一页。',en:'The site loads no analytics or ad-tracking scripts today. If we add analytics, it will be a tool that does not identify people, and this page will change first.'}},
 {title:{zh:'搜索词',en:'Search terms'},text:{zh:'在手机搜索页提交一次搜索，会记下这个词、时间和界面语言，用来列出最近 7 天的热搜。这份计数不关联账号（登录后另存的搜索记录见上面“账号”一节），不存 IP 地址或其他识别信息；原始记录谁都不能通过公开接口读取；超过 30 天的记录会在之后有新搜索写入时删除。热搜只显示被搜过至少 3 次、并且在灵感库里搜得到的词。',en:'Submitting a search on the phone search page records the term, the time and the interface language, to list the past week’s trending searches. This count is not tied to an account (the search history kept for signed-in visitors is described under “Your account” above), and no IP address or other identifier is stored; nobody can read the raw records through the public API, and records older than 30 days are deleted when a later search is recorded. The list shows only terms searched at least three times that match something in the library.'}},
 {title:{zh:'赞助',en:'Sponsors'},text:{zh:'不向赞助方提供读者的个人数据。赞助页表单提交的品牌、名字、邮箱、网址和留言存在维护者的 Supabase 项目里，只用来回复那次咨询，不公开。',en:'No personal data about readers is shared with sponsors. What the sponsor form sends (brand, name, email, URL and message) is kept in the maintainer’s Supabase project, used only to reply to that inquiry and never published.'}},
];
const contact:Row[]=[
 {title:{zh:'有问题',en:'Questions'},text:{zh:'在 GitHub 上开一个 Issue。Issue 是公开的，不要在里面写邮箱等个人信息。',en:'Open an issue on GitHub. Issues are public, so do not put your email or other personal details in it.'}},
 {title:{zh:'变更',en:'Changes'},text:{zh:'这一页有改动时，顶部的日期会更新，改动也会写进更新记录。',en:'When this page changes, the date at the top changes and the change is noted in the changelog.'}},
];
const inline=(text:string):ReactNode[]=>text.split(/`([^`]+)`/).map((part,i)=>i%2?<code key={i}>{part}</code>:part);
function Rows({rows,language}:{rows:Row[];language:Language}){
 return <ul className="sponsor-rows">{rows.map(r=><li key={r.title.en}><strong>{t(r.title,language)}</strong><p>{inline(t(r.text,language))}</p></li>)}</ul>;
}
export function PrivacyPage(){
 const language=useLocale();const l=(k:keyof typeof m)=>t(m[k],language);
 useEffect(()=>{document.title=l('metaTitle');document.documentElement.lang=t({zh:'zh-CN',en:'en'},language);document.querySelector('meta[name="description"]')?.setAttribute('content',l('metaDescription'));},[language]);
 const section=(id:string,key:keyof typeof m,rows:Row[],extra?:ReactNode)=><section className="site-shell sponsor-section" id={id} aria-labelledby={`privacy-${id}`}><h2 id={`privacy-${id}`}>{l(key)}</h2><div><Rows rows={rows} language={language}/>{extra}</div></section>;
 return <main className="content-page sponsor-page privacy-page"><SiteHeader language={language}/>
  <header className="content-hero site-shell sponsor-hero"><h1>{l('title')}</h1><p>{l('lead')}</p><p className="privacy-updated"><time dateTime={updated}>{l('updated')}</time></p></header>
  {section('account','account',account)}
  {section('browser','browser',browser)}
  {section('services','others',others)}
  {section('tracking','tracking',tracking)}
  {section('contact','contact',contact,<div className="home-actions"><a className="home-action-secondary" href={issues} target="_blank" rel="noreferrer">GitHub Issues ↗</a></div>)}
  <SiteFooter language={language}/></main>;
}
