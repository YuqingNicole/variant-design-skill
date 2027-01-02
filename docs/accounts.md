# 账号登录：配置与边界

2026-11-15 起，灵感页的“加入参考包”和“生成参考指令”需要登录（维护者决定）。浏览、搜索、详情页不需要登录。

- **登录服务**：Supabase，提供登录和存收藏的 Postgres 数据库。
- **登录方式**：Google，以及发到邮箱的登录链接（不用密码）。
- **代码**：`website/src/account.ts`（登录状态、读写收藏）、`website/src/AccountSlot.tsx`（页头的登录按钮，按需加载下面两个）、`website/src/AccountDialog.tsx`（登录弹窗和登录后的账号菜单）、`website/src/pack.ts`（参考包的格式和首次登录时的合并）。
- **数据库**：`supabase/migrations/20261115000000_reference_packs.sql`。
- **测试**：`tests/accounts.spec.mjs` 用一个假的 Supabase 模块跑完整流程；`website/scripts/pack.test.mjs` 测合并规则。

## 没配置时

构建时没有 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`，账号功能就是关闭的：

- 页头没有登录按钮；
- 参考包仍然只存在当前浏览器；
- 不拦任何操作。

本地开发、CI 和没配密钥的部署都是这个状态。

## 维护者要做的配置（一次）

1. **建项目**：在 Supabase 新建一个项目（免费档够用）。
2. **建表**：在 SQL Editor 里运行 `supabase/migrations/20261115000000_reference_packs.sql`。它会建 `reference_packs` 表并打开行级安全（每个用户只能读写自己的一行），再建一个只能删除调用者自己的 `delete_my_account()` 函数。
3. **允许的回跳地址**：在 Authentication → URL Configuration 设置。
   - Site URL：`https://variantdesign.xyz`
   - Redirect URLs：`https://variantdesign.xyz/**`、`https://variant-design-skill.vercel.app/**`、`https://variant-design-skill-dev.vercel.app/**`，以及预览部署的地址模式（形如 `https://variant-design-skill-*-nicolechen-9191s-projects.vercel.app/**`）。不在列表里的地址登录后会被送回 Site URL。
4. **Google 登录**：
   - 在 Google Cloud Console 建一个 OAuth 客户端（Web application），已获授权的重定向 URI 填 `https://<项目>.supabase.co/auth/v1/callback`。
   - 把客户端 ID 和密钥填进 Supabase 的 Authentication → Providers → Google。
   - OAuth 同意屏幕的应用名填 Variant Design。
5. **邮箱登录链接**：
   - Supabase 默认打开了 Email 登录。
   - 自带的发信服务每小时只能发很少几封，正式使用前，在 Authentication → SMTP Settings 接一个发信服务（比如 Resend）。
   - 登录邮件模板可以改成中英双语。
6. **Vercel 环境变量**：在 Settings → Environment Variables，给 Production 和 Preview 加上：
   - `VITE_SUPABASE_URL`：项目地址，`https://<项目>.supabase.co`
   - `VITE_SUPABASE_ANON_KEY`：项目的 anon public key。这把密钥会出现在网页里，本来就是公开的，数据安全靠第 2 步的行级安全。**不要**填 service_role key。
7. **生效**：重新部署一次。变量是在构建时写进页面的，改了变量要重新构建才生效。

## 行为

- **没登录时**：点“加入参考包”或“生成参考指令”会弹出登录框，说明为什么要登录。用户关掉登录框，这次操作就作废；如果是去登录了，登录回来以后，当初想收藏的那条会自动加进参考包。“生成参考指令”不会自动继续，要再点一次。
- **第一次登录**：这台浏览器以前存的参考包（连同笔记）会合并进账号。浏览器里有、账号里没有的参考会加进账号；两边都有的，每一栏笔记以账号里的为准，账号里那一栏是空的才用浏览器里的。合并成功写进账号以后，浏览器里的旧副本才删除。
- **登录以后**：每次修改在 0.4 秒后写进账号。写入失败时页面会提示，下一次修改会再试。
- **账号菜单**：显示邮箱，可以退出登录或删除账号。删除账号要点两次确认，会同时删掉账号、全部收藏和搜索记录。
- **性能**：Supabase 的库（压缩后约 59 KB）单独打包，只在用户点登录、或者浏览器里已经有登录状态时才加载。没登录过的访客，首页脚本不变。

## 只给站长看的视频页

2026-12-28 起，「视频」（`/browse/videos` 和它收录的每条视频）只对站长的账号显示。其他人，不管登没登录，在导航、手机底栏、快速跳转、搜索、合集、页脚和站点地图里都看不到它；直接打开地址得到的是普通的「页面不存在」（状态 404，`noindex`）。

- **怎么认站长**：登录邮箱去掉首尾空格、转成小写后取 SHA-256，和 `website/src/owner.ts` 里存的哈希比较。仓库是公开的，所以只存哈希，不要在仓库、提交或 PR 里写明文邮箱。邮箱必须验证过（Supabase 的 `email_confirmed_at`，或邮箱一致的 Google 身份），否则不算。
- **换一个账号**：构建时设 `VITE_OWNER_EMAIL_SHA256`，或改 `owner.ts` 里的哈希。哈希在本机算：`printf '%s' '<小写邮箱>' | shasum -a 256`。
- **数据在哪里**：构建把视频的记录从所有公开文件里去掉，单独放进一个文件（`virtual:inspiration/videos`，`website/scripts/inspiration-split.mjs`）。页面自己的标题、介绍、类型名也在里面（`videos-section.ts`、`videos-part.ts`）。浏览器确认是站长之后才下载它（`website/src/videos-access.ts`），登录后不用刷新就出现，退出后消失。
- **这不是访问控制**：那个文件的地址仍然是公开的，公开仓库里也有同样的数据。真要保护，得把数据放进数据库，用行级安全限制读取。
- **收录照旧**：每日和每周的视频发现、审核和发布脚本不变，新视频照常写进 `inspiration-data.ts`，只是不公开显示。
- **别的账号以前收藏过的视频**：页面上不显示，但收藏和笔记原样留在账号里，之后保存别的参考也不会冲掉。
- **恢复公开**：页脚那句介绍也在 2026-12-29 去掉了“创意视频”；去掉 `website/src/inspiration-sections.ts` 里 `videos` 的 `ownerOnly`，把 `videos-section.ts` 的内容放回去，再让 `SiteChrome.tsx`、`NotFoundPage.tsx` 的链接和 `main.tsx` 的 `/browse/videos` 不经过站长检查。
- **测试**：`tests/videos-owner.spec.mjs`；带 `@owner` 标签的浏览器测试在一份用虚构站长构建的站点上跑（`tests/owner-site.mjs`）。

## 隐私

完整说明见网站的 `/privacy`。登录框里写明了保存什么：

- 邮箱；用 Google 登录时还有名字和头像；
- 用户收藏的参考和写的笔记；
- 登录后的最近搜索词（最多 20 个，只有文字）。

这些用来登录、同步收藏和搜索记录，不用来发营销邮件；可以看不对应到个人的汇总数字来改进灵感库。数据存在维护者的 Supabase 项目里，删除账号会立即删除这些数据。

## 赞助咨询表单

`/sponsor` 的“怎么联系”一节直接嵌入表单（`website/src/SponsorInquiry.tsx`、`website/src/sponsor-inquiry.ts`），不需要登录。

- **配置**：迁移 `supabase/migrations/20261116000000_sponsor_inquiries.sql` 已于 2026-11-16 用 Supabase CLI 推到线上项目。没执行迁移的项目里，表单提交会失败，页面提示改去 GitHub 开 Issue。
- **存储**：数据存在 `sponsor_inquiries` 表，字段有品牌、名字（可不填）、邮箱、产品网址和留言。公开的 API 读不到这张表，只能通过 `submit_sponsor_inquiry()` 写入；维护者在 Table Editor 里看。
- **防刷**：表单有一个访客看不到的字段，脚本填了这个字段就不发送；数据库限制全站每小时最多 20 条，并检查长度和邮箱格式。
- **限流是宽松的**：计数和写入之间没有加锁，同时到达的请求可能让一小时内略超过 20 条。它只用来挡住刷量，不需要精确；要严格的话，在函数里先取 `pg_advisory_xact_lock` 再计数（需要新迁移）。
- **页面加载完才显示表单**：预渲染的 HTML 里只有 GitHub 链接，避免脚本加载前提交时把邮箱和留言拼进网址。
- **邮件通知**：迁移 `20261116020000_sponsor_inquiry_email.sql` 加了一个触发器：每条新咨询写入后，数据库用 pg_net 调 Resend 的接口发一封通知邮件，回复这封邮件就能直接回复对方（`reply_to` 是对方邮箱）。发信是异步的，Resend 出错不影响咨询保存。密钥和收件地址存在 Supabase Vault 里，不进仓库：`resend_api_key`（必填）、`sponsor_notify_to`（必填）、`sponsor_notify_from`（可不填，默认 Resend 的测试发件人 `onboarding@resend.dev`，它只能发到 Resend 注册时的邮箱；验证了自己的域名后可以换成 `Variant Design <hello@你的域名>`）。缺必填项时只保存，不发信。发送记录在 `net._http_response` 表里（保留约 6 小时）。2026-11-16 在回滚事务里试跑过：没配密钥时不排队，配了以后排队一条请求，内容和引号、换行转义正确。
- **开关**：没配 `VITE_SUPABASE_URL` 的构建（本地、CI）不显示表单，仍然只链接 GitHub。

## 反馈

每页右下角的「反馈」按钮（`website/src/FeedbackButton.tsx`，2026-12-27 维护者要求）打开一个小弹窗，不需要登录。

- **代码**：弹窗 `website/src/FeedbackDialog.tsx`、校验和请求 `website/src/feedback.ts` 都在点击后才加载。没有自己的 API 路由：和赞助表单一样，页面用公开 key 直接 POST 到 `/rest/v1/rpc/submit_feedback`。
- **配置**：迁移 `supabase/migrations/20261227000000_feedback.sql` 已于 2026-12-27 用 Supabase CLI 推到线上项目，只推了这一个。没执行迁移的项目里，按钮和弹窗照常显示，发送时提示没有成功，并给出 GitHub Issue 链接，写的内容不丢。
- **参数**：`p_message`（去掉首尾空白后 5–2000 个字符）、`p_email`（可为 null，最长 320）、`p_path`（不带语言前缀和查询参数；格式不对的存成 `/other`）、`p_language`（`zh` 或 `en`）。成功返回 204；超出长度、邮箱格式不对或到了上限时返回错误。
- **存什么**：`feedback` 表：留言、邮箱（可空）、页面路径、语言、时间。不存 IP、浏览器信息、cookie 或账号，登录后也一样。没有自动删除，由维护者手动删。
- **怎么读**：Supabase 控制台的 Table Editor → `feedback`。公开 API 读不到也写不进这张表，只有 anon 能调用 `submit_feedback()`。没有邮件通知。
- **防刷**：表单有一个访客看不到的字段，填了就不发送；全站 24 小时内最多 200 条，计数和写入在同一把事务锁里。代价是有人刷满之后，当天其他人的反馈也会失败。
- 字段变了，要同时改迁移、弹窗说明和隐私页「反馈」一条。

## 搜索词与热搜

手机搜索页（`website/src/SearchSheet.tsx`）的“热搜榜”来自真实的搜索次数（维护者 2026-11-23 要求加热搜）。不需要登录。

- **配置**：迁移 `supabase/migrations/20261123000000_search_terms.sql`，【维护者】用 `supabase db push --remote` 推到线上项目。没执行迁移前，提交搜索时计数请求会失败（只在控制台警告，搜索照常），热搜榜不显示。
- **存什么**：`search_terms` 表只有搜索词（转小写、合并空格，2–40 个字符）、时间和界面语言。不关联账号，不存 IP 或其他识别信息。超过 30 天的记录在之后有新记录写入时删除（没有定时任务，长时间没人搜索时会多留一阵）。
- **怎么读写**：表打开行级安全且没有策略，公开 API 读不到也写不进；只能用 `log_search()` 写入、用 `top_searches()` 读汇总（最近最多 7 天、每个词至少 3 次、最多 20 个）。全站每小时最多计 2000 次，超出的静默丢弃，不影响搜索；计数和写入在同一把事务锁里，并发请求不会一起越过上限。
- **显示规则**（`website/src/search-suggest.ts`）：热搜只显示真的搜得到结果的词（用和首页搜索相同的字段：名称、标签、出处、研究什么、用在哪里），先取 20 个再筛，少于 3 个这样的词就整栏不显示；前 3 名标“热”。“猜你想搜”根据这个浏览器自己的历史在本地算出相关合集和专题，不上传。
- **开关**：没配 `VITE_SUPABASE_URL` 的构建不发计数请求，也不显示热搜。2026-12-29 起，只有访客允许了“使用统计”才发计数请求（`website/src/choices.ts`，见设计系统 12.32）；读热搜不受影响。
- 隐私页“统计和广告”一节写明了这些（2026-11-23）。

## 匿名操作计数

维护者 2026-12-26 决定：用现有的 Supabase 项目匿名数四种操作，不引入新的统计服务。记录和每周查询见 `docs/research/2026-12-26-anonymous-events.md`。

- **代码**：`website/src/tally.ts`。链接点击和手动选中复制由一个全站监听器识别，复制按钮和赞助表单在成功后各调用一次。
- **配置**：迁移 `supabase/migrations/20261226000000_event_counts.sql` 已于 2026-12-26 用 Supabase CLI 推到线上项目，只推了这一个。还在等【维护者】同意的 `20261212000000_search_history.sql` 没有推；同意之后推它时，因为它的编号更早，`supabase db push --remote` 要加 `--include-all`。没执行迁移的项目里请求返回 404，页面不受影响。
- **存什么**：`event_counts` 表按“小时、操作、语言、路径”合计次数，没有逐次的记录，也没有任何访客或账号字段。超过 13 个月的在之后有新计数时删除。
- **怎么写**：只有 anon 能调用 `count_event()`；表打开行级安全、没有策略，也收回了表权限，公开 API 读不到。全站每小时最多计 2000 次，未知的操作名和不合格式的路径静默丢弃。
- **开关**：只有 Vercel 的生产构建（`VERCEL_ENV=production`）才发送。本地开发、CI、预览部署和 dev 部署都不发送。
- **同意**（2026-12-29 起）：访客允许之前和拒绝之后都不发送，也不注册监听器。安装命令、GitHub、投稿属于“使用统计”，赞助属于“推广”，对应关系写在 `tally.ts` 的 `categories`。所以这些数字只代表同意的访客，不能和之前的数字直接比较。
- 加新的操作要同时改迁移里的名单、`tally.ts` 和隐私页“操作计数”一条。

## 远程 MCP 的调用计数

维护者 2027-01-01 决定：`/api/mcp` 免费、不用账号，按天计数，不存搜索词、IP 和用户编号。

- **代码**：`website/server/mcp.mjs`（四个工具）、`website/server/mcp-count.mjs`（计数）、`api/mcp.mjs`（Vercel 入口，单独的函数）。只读构建出的 `library/v1`，所以仅站长可见的视频和英文草稿进不来；测试在 `website/server/mcp.test.mjs`。
- **存什么**：`mcp_counts` 表按“天、工具、语言、有没有结果”合计次数。超过 13 个月的在之后有新计数时删除。
- **怎么写**：只有 anon 能调用 `count_mcp_call()`；公开 API 读不到这张表。key 是公开的，别人也能往里加数，所以它只反映大概用量。
- **配置**：迁移 `supabase/migrations/20270101000000_mcp_counts.sql` 已于 2027-01-01 推到线上项目，但里面的函数每次写入都报错（`found` 是 PL/pgSQL 的内置变量，`on conflict` 里有歧义），所以一直没有计数。`20270101010000_mcp_counts_found.sql` 修好它，【维护者】推到线上项目后才开始计数，之前的调用补不回来。
- **出错时**：计数被拒绝或发不出去，函数日志里有一行 `mcp: count refused` 或 `mcp: count failed`，只有状态码和错误码。
- **开关**：只有 `VERCEL_ENV=production` 才发送，预览和本地不发。计数在回答之后发出，失败不影响回答。
- **限速**：不在代码里，是 Vercel 防火墙的一条规则（`/api/mcp`，每个 IP 每分钟 60 次），先只记录。Hobby 套餐每个项目只有一条限速规则。不要用“人机验证”当动作，MCP 客户端过不了。
- 加新工具要同时改迁移里的名单、说明页和隐私页。
- **目录登记**：
  - 官方 MCP Registry 的登记内容是 `website/server/server.json`，名字 `xyz.variantdesign/library`。同一个版本只能发布一次：改了内容就同时升它和 `mcp.mjs` 里的版本号，上线后再用 `mcp-publisher` 发布。
  - `website/public/.well-known/mcp-registry-auth` 是证明域名归属的公钥，发布时要在线上，不要删。私钥只在维护者的电脑上，不进仓库。丢了就换一把新的：把新公钥写进去，删掉旧的那一行。
  - `website/public/.well-known/ai-catalog.json` 指向 `website/public/mcp-server-card.json`，PulseMCP 读这两个文件。测试会检查它们和运行中的服务一致。

每周看一次：

```sql
select day, tool, language, sum(calls) as calls, round(100.0 * sum(calls) filter (where found) / sum(calls)) as found_percent
from public.mcp_counts where day > current_date - 28 group by 1, 2, 3 order by 1 desc, 4 desc;
```

## 登录后的搜索记录

维护者 2026-12-12 要求：“登录之后需要保存搜索历史”。

- **代码**：`website/src/search-history.ts`（读写账号里的记录）、`website/src/search-history-list.ts`（去重、上限等纯规则，测试在 `website/scripts/search-history.test.mjs`）。只有全站搜索（`GlobalSearch.tsx`）和手机搜索页（`SearchSheet.tsx`）引用它们，这两个本来就是打开时才加载，首页脚本不变。
- **存什么**：`search_history` 表，每个用户一行，`terms` 是最近的搜索词（只有文字，去掉首尾空格、合并空格，最长 100 个字符，不区分大小写去重，新的在前，最多 20 个；空的和只有一个字符的不存）。打开行级安全，每个用户只能读写自己那一行；删除账号时随 `auth.users` 的外键一起删除，`delete_my_account()` 不用改。
- **什么时候存**：全站搜索里打开一条结果（点击或回车）时，存当时输入的词；手机搜索页提交搜索、点历史或热搜里的词时存。
- **怎么显示**：全站搜索的输入框为空时，显示“最近搜索 / Recent searches”，点一下重新搜，每个词可以单独删除，也可以清空。手机搜索页的“历史记录”登录后改用账号里的记录，同样可以单独删除和清空。每次打开搜索都重新读一次，所以换设备也在。
- **写入**：和收藏一样，修改 0.4 秒后写进账号，一次只写一个请求、总是最新的列表。全站搜索打开结果时立刻写，并用 keepalive 发出（页面跳转后请求也能完成）。写入失败时搜索框里提示，下一次修改或下次打开搜索时再试。
- **没登录时**：账号里什么都不存。全站搜索不保存搜索记录（和以前一样）；手机搜索页仍然只把最近 12 个词存在这个浏览器（`variant-design:search-history`，和以前一样），现在也可以单个删除。第一次登录后，这个浏览器里的搜索词合并进账号（账号里的在前），写入成功后从浏览器删除。
- **没执行迁移时**：读写返回“表不存在”（PostgREST 的 `PGRST205`），功能整个隐藏：不显示最近搜索、不提示错误；手机搜索页继续用浏览器里的记录。
- **配置**：迁移 `supabase/migrations/20261212000000_search_history.sql`，【维护者】运行一次（`supabase db push --remote`，或在 SQL Editor 里执行这个文件）。
- 隐私说明页（`/privacy`）的“账号”“存在浏览器里的”“第三方服务”三节和登录框的说明都写了这一项（2026-12-12）。

## 页脚的成员数

页脚品牌栏的「注册」胶囊下面那行（`website/src/AccountSlot.tsx` 的 `JoinBlock`，维护者 2026-11-29 要求）只用真实数字，不写死。

- **来源**：迁移 `supabase/migrations/20261129000000_member_stats.sql` 里的 `member_stats()`。它数 `auth.users` 里没被删除的账号，以及前一个 UTC 日新建的账号，只返回这两个数，不返回任何 id、邮箱、名字或头像。
- **门槛**：账号少于 100 个时总数返回空；昨天新注册少于 5 个时昨天的数返回空。返回空时页面不显示数字，改显示账号的用处。门槛写在数据库函数里，不是页面上，所以公开接口拿不到小数字。2026-11-29 线上只有 1 个账号，所以现在不显示数字。
- **怎么读**：`website/src/member-stats.ts` 用公开 key 直接 POST 到 `/rest/v1/rpc/member_stats`，不加载 Supabase 的库；页脚滚到离屏幕 600px 以内才请求；结果（包括「函数不存在」）在这个浏览器的 localStorage（`variant-member-stats`）里存 12 小时。没配 `VITE_SUPABASE_URL` 的构建不请求。
- **配置**：【维护者】同意后用 `supabase db push --remote` 推到线上项目。没推之前请求返回 404，页面照常显示账号的用处。
- **头像**：不显示。账号没有「公开我的头像」的设置；要加的话，需要一个用户自己打开的开关、新的迁移，并同时改隐私说明页。
- 隐私说明页（`/privacy`）「用来做什么」一条写明页脚可能显示这两个总数（2026-11-29）。

## 上线记录

- 2026-11-15：变量加到 Vercel Preview，维护者在 dev 部署上用 Google 登录成功。
- 2026-11-16：维护者设好生产回跳地址、发布了 Google 同意屏幕；变量加到 Production 并重新部署，维护者在生产站用 Google 登录成功。
- 2026-11-16：装了 Supabase CLI 并关联项目（维护者在自己的终端里 `supabase login`）。第一个迁移当初是在 SQL Editor 里手动执行的，用 `supabase migration repair --status applied 20261115000000 --remote` 补登记；之后的迁移用 `supabase db push --remote` 推送。CLI 的命令默认连本地，连线上要加 `--remote`。
- 2026-11-16：赞助咨询迁移先在一个必然回滚的事务里试跑（anon 读不到表、直接插入被拒、邮箱和网址格式错误被拒、第 21 条被限流），然后正式推送；再用公开 key 走一遍网站实际调用的接口，写入成功（204），anon 读表返回空，测试记录随后删除。
- 2026-11-16：邮件通知迁移推到线上，Vault 里存了 Resend 密钥和收件地址；从公开接口提交一条测试咨询，Resend 返回 200 接受发送，测试记录随后删除。
- 只读查询确认收藏写进了数据库：有 1 个用户、`reference_packs` 有 1 行。
- 隐私说明在 `/privacy`（`website/src/PrivacyPage.tsx`），登录框链接到它。存储键、第三方请求或账号字段变了，要同时改这一页。

## 尚未验证

- 邮箱登录链接、换浏览器后收藏是否同步、删除账号，都还没有在真实项目上试过。
- 还没接自己的发信服务（第 5 步），邮箱登录在量大时会收不到信。
- 邮箱登录用的是 PKCE（一种防止登录凭证被截获的流程），登录链接要在发起登录的同一个浏览器里打开。在另一台设备上打开会失败，登录框里已经提示“请在这台设备上打开”。
- 同一个账号在两个标签页里同时编辑时，后写的会覆盖先写的，没有做冲突合并。搜索记录也是这样：两台设备同时搜索，后写的那份列表为准。
- 搜索记录的迁移还没有在线上项目执行，也没有用真实账号试过。
