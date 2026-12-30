# 精选网站图库的每周收录

从人工精选的网站图库收录网站（`website/content/site-discovery.json`）。只读图库公开的 RSS，不爬页面；图库条目只是线索，库里收的是网站本身，`via` 记下是哪个图库的哪一条。维护者 2026-11-22 决定：和 X、Threads 一样，每周的 PR 在 CI 通过后自动合并。

## 来源

| 图库 | 网站地址怎么来 | 说明 |
|---|---|---|
| One Page Love | 条目页上的“Visit / Launch Website”链接（优先选标签里带条目名的那个，去掉 `?ref=`） | 每天约 1 条，只取标题以 `Website Inspiration:` 开头的条目 |
| Minimal Gallery | 条目截图的文件名就是域名（`studioplato.co_.jpg` → `studioplato.co`）；这是推测，只有该网站自己的标题里含条目名才保留 | 每天约 2 条，页面和 RSS 都没有网站链接 |
| Mindsparkle Mag（2026-11-23 加） | 条目页的“Visit website”按钮；只取 `/website/` 下的条目（`/designs/` 是品牌项目）。按钮有时指向做网站的工作室而不是网站本身（OpenTrade → shoreditchdesign.com），所以域名和条目网址的 slug 对不上就丢弃（`confirm: "slug"`） | 编辑撰写的网站专题，每周约 2–3 条 |
| CSS Winner（2026-11-23 加） | 条目页标题里以条目名为文字的外链（`<h1><a href="https://m0r1m1ch1.com">MORIMICHI</a></h1>`） | 网页设计奖的提名和每日之选，每周约 6 条；RSS 是 ISO-8859-1 编码，按响应头的字符集解码；RSS 日期比页面上的晚几天 |
| Siiimple（2026-12-10 加） | 条目页的“Visit website”按钮（排在前面；下面“相关网站”的按钮标签写的是那些网站自己的名字，不会被误选） | 极简风格的网站图库，每天约 6–8 条，质量参差（也收牙科诊所、律所、教练这类小生意网站），靠筛选把关；RSS 只有最近约 12 条，所以周跑只看得到最近一两天 |
| Best Website Gallery（2026-12-10 加，`bestwebsite.gallery`） | 条目页上以条目名为文字的外链（`<a href="https://moneyincheck.org/">Money in check</a>`），和 CSS Winner 同一种解析 | 每日之选，但更新慢，每月约 2–4 条，所以 `days` 设 60；多是知名产品站（Sketch、Mistral） |
| Hoverstat.es（2026-12-10 加） | 条目页署名下面以网站自己地址为文字的链接（`<a href="https://www.softlabor.biz/">www.softlabor.biz</a>`，`resolve: "domain-link"`）；工作室署名和页脚链接的文字不是地址，不会匹配 | 专收“另类网页设计”，编辑挑选、质量高，但成批更新（2026-05 末到 07-21 有十几条，之后没有新条目），`days` 设 60；它不更新时这一源每次是 0 条 |

2026-12-10 再核对过、没有接入的（维护者要求每周多一些候选，见下面的试跑）：Awwwards（robots.txt 仍禁止 `/feed`；作品列表页 robots 允许，但服务条款写明未经授权不得使用其内容，不读列表页绕开）、The FWA（`/feed/winners.xml` 可读、两三天一条，质量高，但条目页的网站地址只能从 robots 禁止的 `/api` 取，不接）、SiteInspire、Godly、Codrops、Orpetron（robots.txt 明确拒绝 ClaudeBot / anthropic-ai，不接；Orpetron 也混有很多 SaaS 和工具站）、Land-book、Lapa Ninja、Maxibestof、Landing Love（订阅源 403）、Httpster、Brutalist Websites（仍然没有订阅源，也没有新条目）、Ecomm.design（订阅源是文章和 Shopify 应用测评）、Web Design Museum（订阅源是旧网站存档）、Dark Mode Design、Web Guru Awards、Design Nominees（没有订阅源，条目多是 SaaS 产品站）、Fonts In Use（没有网站类的订阅源）、CSS Design Awards（仍然 502）。

2026-11-23 又核对过、没有接入的：Awwwards（robots.txt 禁止 `/feed`）、Godly（已并入 recent.design，没有订阅源，`/websites` 页的数据是内部序列化格式，且 robots.txt 明确拒绝 Anthropic 的爬虫，不接）、Typewolf Site of the Day（RSS 可读，但最新一条是 2025-12，已停更；站点链接走 robots 禁止的 `/go/`）、Web Design Inspiration（RSS 可读，但混有文章和 SaaS/工具类条目，网站地址藏在 base64 属性里，不解码绕开）、Httpster（没有订阅源，首页最新日期是 2023 年）、Brutalist Websites（没有订阅源，条目多是 2016–2018 年）、Hoverstates（当时没找到订阅源；2026-12-10 发现首页声明了 `/rss.xml`，已接入）、CSS Design Awards（502）、SiteSee（订阅源跳到 robots 禁止的 `/api`）、Maxibestof、Land-book、Lapa Ninja（仍然 403）、SiteInspire（条目页仍然 403）。

2026-11-22 核对过、没有接入的：SiteInspire（RSS 可读，但条目页对自动请求返回 403，RSS 里没有网站地址）、Awwwards、Land-book、Lapa Ninja、CodePen、Are.na、Bluesky（自动请求 403 或没有订阅源）、Httpster、It's Nice That（订阅源 404）、Product Hunt 和 Hacker News Show HN（能读，但多是 SaaS 新品和代码仓库，筛选成本高）。拒绝自动访问的站点不绕开。Vimeo Staff Picks 的 RSS 可读、内容适合视频分区，但网站还没有 Vimeo 播放器，留到下一步。

## 流程

- `node website/scripts/site-discovery.mjs [--sources a,b|all] [--days n] [--dry-run]`：读各图库最近 `days` 天的条目，解析出网站地址；库里已有的站点（按域名）、收件箱里已有的条目和本次已从别的图库收到的同一站点跳过；每个图库每次最多加 `max` 个（一般是 3；Siiimple 从 2026-12-11 起是 1，因为 #467 里它的 3 条分别只打了 25、17、9 分），`days` 一般是 14，更新慢的 Best Website Gallery 和 Hoverstat.es 是 60。写进 `website/content/site-inbox.json` 时各图库轮流排（每个图库第一条，再每个图库第二条……），状态 `pending`。筛选按收件箱顺序取前 `--limit` 条，所以一周不会被一个图库占满（2026-11-22 那次 10 条全来自 One Page Love）。
- `node website/scripts/threads-publish.mjs --inbox website/content/site-inbox.json [--limit n] [--dry-run]`：和 Threads 同一套筛选。打开网站一次（无界面 Chrome，1280×800，前三屏一张图，截法见下面“截图”），读分享预览，交给模型（`claude -p`）按素材识别标准打分（设计六维、一票否决，`docs/benchmark.md`），代码算加权分定收、待审或拒，收的写中英文笔记；提示词写明“图库收录只是线索，不代表质量”，拿不准的维度往低打。2026-12-30 起，个人网站和个人作品集一律拒收，理由写 `Veto profile / portfolio: …`，工作室和代理公司的首页照常收；主要展示产品真实界面的页面记 `official: true`、`category: product`，进“官方产品”分区，其余进“网站”（两条规则见 `docs/benchmark.md`）。待审的不上线，留在收件箱（`review`），PR 描述最后一节一条一行，维护者回“收”或“拒”后用 `node website/scripts/review-queue.mjs accept|reject <id>` 处理。分数和理由存在收件箱那一行的 `screening` 里。要收或待审的网站，还会检查分享预览图能不能当封面：打不开或只是标志、人像的，要收的改用我们截的首屏；待审的只记下原因，不换图，`review-queue.mjs accept` 会提示再跑 `covers.mjs --capture <id>`（`docs/covers.md`“什么时候截首屏”）。读不到的留在 `pending`；截图只截到加载圈、片头或空白页的也不打分，留在 `pending` 并标 `needsCapture`（见“截图”）。
- `website/scripts/run-sites-weekly.sh [--sources a,b|all] [--limit n]`：整条流程，开 `codex/sites-weekly-<日期>` 的 PR，CI 通过后自动合并（`merge-weekly-pr.sh`，失败重跑一次，仍失败就留给人）。不需要账号或 API 密钥。
- 跳过一次运行（`website/scripts/weekly-guard.mjs`，X 和 Threads 的周任务也用）：上一个 `codex/sites-weekly-*` PR 还开着就不跑（#347 和没合并的 #342 有 8 条重复）；内存不够（压力等级到 critical、空闲内存低于 10%，或 swap 超过 12 GB）就每 10 分钟再看一次，三次都不够就不跑（#347 那次 swap 约 28 GB，10 条全是 Chrome 起不来）；筛完后一条都没定下来，或一半以上留在 `pending`，就不开 PR，候选留到下一次。每种情况日志里有一行原因，不推分支、不开 PR。

## 截图（`website/scripts/site-capture.mjs`，2026-11-23 改）

以前用 Chrome 的 `--screenshot` 一次截 1280×2400 的窗口。窗口本身就有 2400px 高，`100vh` 的首屏会撑满整张图，看起来像只有一屏（#314 里的 Sunstill、Hoy、Wowww、Studio Plato）；页面也从没滚动过，滚动触发的出现动画和懒加载图片不会执行，留下大片空白（Soma、LouieLouie）。现在窗口是真实的 1280×800：加载后等网络空闲、字体和首屏图片就绪，再等 2.5 秒让入场动画跑完，截第一屏；然后用鼠标滚轮往下滚一屏（滚轮输入能带动平滑滚动库和页面内部的滚动容器，`window.scrollTo` 不能），等 1.2 秒和这一屏的请求，截第二屏，第三屏同样。三张图在同一个 Chrome 里上下拼起来，中间隔一条 8px 的灰线，所以整张图是 1280×2416。页面滚不动时后面几屏会和上一屏一样，提示词里告诉了模型这一点。每个网站一般 10–30 秒，最多 75 秒，超时留在 `pending`。

2026-11-23 用 #314 的 10 个网站对比新旧截图（`--dry-run` 等价的调用，没有写入，提示词的收拒标准没改）：旧截图收 4 拒 6（Soma 这次被收，#314 里被拒，说明模型判断本身有波动）；新截图收 8 拒 2。新收的 Hoy、Wowww、Studio Plato、LouieLouie 在旧截图里都是一屏撑满或空白。仍被拒的：Damián Panes 没有分享预览图（不涉及截图）；Sunstill 页面确实不滚动，三屏重复，按“只有一屏内容”拒，这是标准问题，不是截图问题。

2026-11-28 补了两处（#356 里被误拒的站）：

- WebGL：无界面 Chrome 关了 GPU 就完全没有 WebGL，WebGL 站只剩黑屏或脚本报错（A DAY 显示 `Cannot read properties of null (reading 'getSupportedExtensions')`，MORIMICHI 三屏全黑）。现在启动时加 `--use-angle=swiftshader --enable-unsafe-swiftshader`，用 CPU 软件渲染 WebGL（Chrome 137 起要显式打开）。第一屏有占窗口四分之一以上的 canvas 时，每 0.5 秒截一张缩略图，等到不再是一整片纯色再截，最多 12 秒，算在 75 秒预算里。SwiftShader 吃 CPU，截图仍是一次一个。
- 入口页：整屏的“Enter with sound / Without”“Skip intro”“Explore”之类入口会挡住每一屏（Rinat Seif）。截第一屏前找这样的按钮：文字只有入口词，在一个盖住整个窗口的 fixed/absolute 层里（或页面还滚不动），周围可点的东西不超过 8 个，不指向别的页面；优先点静音或不带声音的选项，用真实鼠标点一次，再等入场时间。提示词会告诉模型点了哪个按钮。收拒标准没改。
- Cookie 同意层（2026-12-21，维护者要求）：Meyers（Siiimple，#502）三屏都被 Cookiebot 的同意弹窗挡住，按 `broken` 被拒。截第一屏前、点入口之前（点完入口再看一次）先找同意按钮：先按常见同意平台的按钮选择器找（OneTrust、Cookiebot、Didomi、Usercentrics、Quantcast，还有 TrustArc、CookieYes、Complianz、Osano 等，开放的 shadow root 里也找）；找不到再找文字只是同意词的按钮（accept、accept all、agree、allow、OK、同意、許可、すべて同意、Tillad alle 这类走选择器，德法西意荷葡也有），它必须在一个对话框或 fixed/sticky 层里，而且那一层的文字讲的是 cookie 或 consent（クッキー、Einwilligung…）；只带一个隐私政策链接不算（订阅框也有）。按钮被禁用的跳过，“&”按“and”读。指向别的页面的链接一律不点。最多点三层（有的横幅点完还有第二步）。点过之后，如果 html 或 body 还锁着滚动（overflow hidden，或 body 被 fixed 在 -scrollY），而页面内容超过一屏，就解锁；fullPage.js 这类自己锁窗口滚动的页面不动，页面上还开着别的层（对话框、`role=menu` 或由 `aria-expanded` 按钮打开的菜单、盖住半个窗口以上的 fixed 层）的也不动，那把锁是它的。解锁只在这一轮确实点了同意之后做。`captureScreens` 返回 `consent`（点过的按钮文字）和 `unlocked`；提示词告诉模型截图前接受过 cookie 横幅，横幅本身不算设计。跨域 iframe 里的同意平台（Sourcepoint 之类）够不到，照旧。
- 其他遮挡层（2026-12-24，维护者要求）：Sullivan Street Bakery（Siiimple）三屏都被“It’s Panettone Season!”促销弹窗盖住，Dā Art Lab（One Page Love）三屏都停在“Enter with sound / Just look”的声音选择上，都按 `broken` 被拒。现在处理完 Cookie 之后、点入口之后，以及每次往下滚的前后，都看一眼视口正中有没有遮挡层：对话框，或者铺满窗口、带半透明底或名字是 modal、popup 这类的 fixed 层（整页做在 fixed 容器里的站不算）。有就用真实鼠标点关闭：先选不带声音的（without sound、mute、静音、音なし；两个选项里一个带声音，就选另一个），再选 close、×、no thanks、skip、閉じる、关闭 这类词，再选没有文字但名字是 close 的图标；都没有才按一次 Escape。带声音的选项、指向别的页面或新窗口的链接、表单提交按钮、年龄确认的 “No” 一律不点。关掉之后同样检查滚动锁。截图结果的 `closed` 记下点了什么，提示词告诉模型弹窗不算设计。
- 截图超时（2026-12-25，维护者要求）：“Chrome stopped answering” 的原因是用 CPU 画 WebGL。以前一律 `--disable-gpu` 加 SwiftShader，铺满窗口的着色器在这台 Mac 上一帧要占满所有核心约一秒，机器一忙，页面主线程就卡在等绘制上（SHIKI、Pierre，#516，实测卡 90 秒以上），后面的每条 DevTools 命令都跟着等，截图那一步又没有时限，直到 135 秒总时限把已经截好的屏一起丢掉。现在 macOS 上用本机显卡（`graphics()`，ANGLE Metal，SwiftShader 只作 Chrome 自己的后备），其他系统（CI）照旧用 SwiftShader。另外每条 DevTools 命令最多等 30 秒（`limit`，鼠标键盘输入除外），超时、页面崩溃或总时限到了，就杀掉这个浏览器，换新的再试一次（`tries` 记下试了几次）；两次都不行才报错，错误里写明卡在哪条命令，这一行留在 `pending`，接着截下一个站。页面弹出 alert、confirm 会自动应答，不再卡住。
- 首屏等片头结束（2026-12-25）：SHIKI 的片头先整屏全白，再从加载画面中间拉开一条白带，首屏正好截在中间。现在截首屏前隔 0.7 秒看两眼，两眼几乎一样（变了的像素少于 3%）而且不是一整块纯色才截，最多等 8 秒（`still`）；一直在动的视频首屏、一直是纯色的设计，等满就照常截。
- 截图一张一张来（2026-12-24）：Dā Art Lab 和 Tree.Arecibo（#514）有的屏只画在左上角四分之一大小、其余全黑。原因在截图脚本，不在网站：判断加载和空白用的是 `scale: 0.25` 的小图，机器忙时超过 5 秒就不等了，但 Chrome 还在按四分之一大小画，紧接着截的正式图就成了那样。现在所有截图排队，正式图等前一张真正结束；放弃的小图没结束前不再要新的。
- 不留下 Chrome（2026-12-28）：主人的 Mac 上发现三个遗留的无界面 Chrome，最早的开了近三天。它们的启动时间（12-25 22:44、12-26 12:42、12-27 20:18）都不在定时任务的时段（10:00、16:00）里，而是和 `site-capture.test.mjs` 留下的临时目录同一秒建的，也就是开发时测试跑到一半被终止：进程被信号杀掉时 `finally` 不会执行，而 Chrome 在自己的进程组里，会继续跑。现在每次启动 Chrome 都带一个守护用的小 shell，它等在一根只有截图进程持有的管道上；截图进程不管怎么结束（SIGINT、SIGTERM、SIGKILL、崩溃），管道一断，它就杀掉 Chrome 整个进程组并删掉临时配置目录。万一守护进程也被杀，下一次截图开始前的 `sweep` 会停掉跑了 3 小时以上的遗留 Chrome：只认临时目录里 `site-capture-*` 配置的锁文件写的那个进程，而且它的命令行必须是无界面模式加这个配置目录，不会碰到平时用的 Chrome。`weekly.sh` 不用改。

同日对比（同样的调用方式，没有写入）：Rinat Seif 旧图三屏都是入口页，新图点了“WITHOUT”后是完整作品集，模型收；MORIMICHI 旧图全黑，新图点了“ENTER”，是 3D 显示器和蓝屏多语言问候，收；Study Hall 旧图首屏只有字标、第二屏空白（主视觉是 canvas，没画出来），新图首屏是滑雪照片拼贴，收；A DAY 旧图是 WebGL 报错，新图 WebGL 能画了，但 75 秒内页面还停在加载计数（28→40），模型按“没渲染出来”拒，这个站在预算内加载不完，没再放宽。SLOWRAT、Manna 两个普通站新旧截图一样，仍收；普通站没有触发入口点击。

2026-12-11 补了加载页（维护者要求）：Unhued（#450）三屏只有加载圈和片头，Benoît Nihant（#467）三屏只有一个铜色细圈，都按这样的截图被打了低分。现在截第一屏前先看一眼：页面上有没有此刻盖住整个窗口（移出屏幕的不算）、id 或 class 里带 loader、preloader、loading、splash、intro，或者文字只是加载进度（“Loading”“45%”）的层；页面有没有任何文字或图片、视频、canvas。再截一张缩略图，算除了最多的那种颜色以外的像素占比。加载层加上画面几乎一色（低于 4%），或带进度文字，或者整页没有文字也没有媒体、画面几乎一色，就算“只有加载页”。这时多等一次：等网络空闲（最多 15 秒），移一下鼠标，再等 8 秒，再看；这次多出的时间另算，不占 75 秒预算（最多多 30 秒）。之后如果出现入口按钮，照常点一次；截第一屏前再看一次。还是加载页的，`captureScreens` 返回 `loader: 'stuck'`，`threads-publish.mjs` 不交给模型，这一行留在 `pending`，加上 `needsCapture: { at, attempts }`，报告第一行单独计数（“awaiting recapture n”，每行以 ↻ 开头）；这是网站的问题，不是机器的问题，所以 `weekly-guard.mjs` 不把它算作“没读到”。下次跑时排在没试过的行后面再截，等得最久的先截。等过之后好了的是 `loader: 'cleared'`，照常打分。基准（`benchmark.mjs`）遇到卡在加载页的网站记为出错，不算分。

同日复查 Benoît Nihant：用逐 0.4 秒检测的脚本（CPU 限速 6 倍）看到它先是空白页，再是只有铜色细圈的加载层（像素占比 0.2%），这两段都被判为加载页；视频出来后占比到 0.77，不再算。按新截图（这次没有卡在加载页，`loader: null`）重新筛选一次、不写入：29/45，待审区（概念 4，其余 3：上下两段视频分别讲产地和成品，但满屏视频开场加居中标题和“GO”是常见做法，截图里只有这一屏）。低于 34，按维护者的要求不上线，收件箱里仍是原来的拒绝记录。

2026-12-14 补了空白屏（维护者要求）：One Page Love 的 premotio（#487）第二、三屏只有灰底、右侧刻度尺和 cookie 条，按“只渲染出一屏”打了 23/45 拒。查下来是截图的问题：这个站把各段钉在一条 45000px 的滚动时间线上，首屏的字滚一屏就淡出，下一段要滚到 3200px 左右才淡入，中间这段只有页面底色。现在第二屏起每屏截完先看一眼：缩略图除最多那种颜色外的像素占比低于 4%，最多的颜色就是页面底色（body，没有就 html，再没有按白色；整屏纯色色块是一段内容，不算空白），而且视口里没有看得见的文字或图片（fixed/sticky 层里贴着窗口边缘的条不算：顶上的导航、底下的 cookie 条、侧边的刻度尺；铺满窗口的 fixed 舞台里其他位置的东西，比如居中的标题，算页面本身；自身或祖先（含 html）透明度低于 0.1 的不算，滚动出现的字等在 0.001；字的填充色（`-webkit-text-fill-color`，没设就是 `color`）透明的不算；canvas 不按框算，画没画出来看像素），就算空白屏。滚到页面底、页面不再动时，也再看一次再下结论；往下滚的那一步动了，这一屏就记为“动了”。空白屏重试一次：等网络空闲（最多 15 秒），移一下鼠标，再等 8 秒，再看；还空白就继续往下滚，最多再滚 4 屏，遇到内容就截这一屏（`offsets` 里是它实际的位置，`further` 记下是哪几屏，提示词告诉模型中间那段空白是页面的滚动方式）。这次多出的时间和加载页那次共用一份（最多多 30 秒）。重试后仍空白的屏记在 `blank` 里，`threads-publish.mjs` 和加载页一样不打分，这一行留在 `pending`、加 `needsCapture`，报告里算“awaiting recapture”；基准遇到也记为出错。

同日用新截图重筛 premotio（走正常流程：收件箱那行改回 `pending`，`threads-publish.mjs --inbox website/content/site-inbox.json --limit 1`）：第二屏在 3200px，是倾斜的作品墙和“Start with the good part”，第三屏在 4000px，同一段还钉着，32/45，待审区（概念 4、工艺 4、原创 3、层级 3、一致 3、可学 4）。低于 34，不上线，等维护者收或拒。

请求带 `VariantDesignDiscovery/1.0` 的 User-Agent 和隐私页地址。

## 试跑（2026-11-22）

两个图库最近 14 天：One Page Love 8 条全部解析到网站；Minimal Gallery 8 条里 6 条推测的域名通过标题核对，1 条对不上被丢弃，1 条超时。筛选试跑 3 条（`--dry-run`，没有写入）：收 1 条（Sunstill），拒 2 条（没有分享预览图；三屏大部分空白、主视觉没渲染）。

## 试跑（2026-11-23，四个图库，`--dry-run`，没有写入）

加入 10 条：One Page Love 2、Minimal Gallery 2、Mindsparkle Mag 3、CSS Winner 3。One Page Love 和 Minimal Gallery 其余条目都已在收件箱；CSS Winner 有 1 条超过每次 3 个的上限；Minimal Gallery 1 条、Mindsparkle 1 条（OpenTrade，按钮指向工作室）没有网站地址。没有跑筛选。

## 试跑（2026-12-10，七个图库，`--dry-run`，没有写入）

加新图库前，原有四个图库最近 14 天的条目全部已在收件箱或库里，这一周一条新候选都没有：One Page Love 10 条全在收件箱；Minimal Gallery 8 条在收件箱，1 条库里已有（Gaspard Courrier），1 条没有网站地址（Oblik Studio）；Mindsparkle 4 条、CSS Winner 1 条都在收件箱。

新图库（把每源上限临时放到 10，看实际能给多少）：Siiimple 订阅源里 12 条，前 10 条都是新的、都解析到网站，没有和库或收件箱重复；按每次 3 个的上限，每周加 3 条。Best Website Gallery 60 天内 2 条：1 条新的（Money in check），1 条网站已在收件箱（Sketch）；放宽到一年看，另有 1 条库里已有（Mistral）。Hoverstat.es 60 天内 0 条（订阅源里 12 条都不晚于 2026-07-21）；放宽到一年、按每次 3 个的上限试跑，3 条都解析到网站（Soft Labor、XK Studio、Tiger Dingsun）。没有跑筛选，收不收由每周的定时任务决定。

## 尚未做

- 定时：维护者 2026-11-22 说先不装定时任务，现在手动运行 `run-sites-weekly.sh`。
- 模型只看静态截图，写不出交互和动效，也没在手机上看过。
- Minimal Gallery 依赖截图文件名的命名习惯，图库改命名后会全部变成“没有网站地址”，报告里能看到。
