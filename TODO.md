# TODO

维护者和编码代理共用的待办清单。做完的条目直接删掉，记录留在 PR 和 git 历史里。较大的工作仍然开 GitHub Issue。

排序依据：`docs/research/2026-11-02-competitor-comparison.md`（竞品对比）和 `docs/research/2026-11-02-geo-strategy.md`（GEO 策略）。标【维护者】的需要账号、付费、公开发布或措辞确认，代理只能起草。

## 1. 先修：诚实和定位

（本组已完成，决策记录见 `docs/drafts/positioning-and-availability.md`。）

## 2. 分发：先让人找得到

（2026-11-09 起使用自有域名 `https://variantdesign.xyz/`；原 `variant-design-skill.vercel.app` 仍可访问。）

- [ ] 【维护者】Search Console：为 `https://variantdesign.xyz/` 前缀完成站点验证并提交 sitemap，检查 `/zh/...` 的索引（默认语言改为英文后，无前缀地址是英文、中文在 `/zh`）和 `hreflang` 报告（不以 HTTP 200 为准）。静态核对已完成；Search Console 属性还未建立，原因与证据见 `docs/research/2026-11-07-search-console-readiness.md`。 2026-11-14 修了 `www.variantdesign.xyz` 的证书错误（加进 Vercel 项目并 308 到主域名）；Google 的 HTTPS 提示是否因它而起还没确认，要看报告里的非 HTTPS 条数和示例网址，见 `docs/research/2026-11-14-www-https.md`。
- [ ] 【维护者】投稿到 claudemarketplaces.com 与 Codex 插件目录。skills.sh 已自动收录，不需要投稿；其余渠道的准备状态、文案与发布门槛见[投稿材料](docs/drafts/distribution-submissions.md)。
- [ ] 【维护者】第一次做 AI 搜索基线测量（GEO 策略里的 10 个问题），之后每两周一次，见“定期维护”。已准备 10 题 × 4 引擎方案；单次实时采集预估 $2.95 / 2,950 credits，需维护者批准后再运行，见 `docs/research/2026-11-08-geo-baseline-prep.md`。
- [ ] 【维护者】流量渠道（2026-11-14 的社媒策略见下一条）：相近产品的渠道调研见 `docs/research/2026-11-13-traffic-channels.md`（对标站第一渠道都是直接访问 56%–72%，信息流型的第二渠道是社交，参考库型的第二渠道是搜索）。要定的三件事：要不要开站点的 X 和 Threads 账号并日更一条（代理可生成发帖队列；先补详情页的 `og:image`，见第 3 组）；要不要做每周精选邮件（第 3 组已有）；技能生成的比较页和导出 HTML 要不要带一行可去掉的 "Made with Variant Design" 链接。都以 B1 和 Search Console 建立为前提。
- [x] 详情页 SEO 第一步（2026-11-20 已做：面包屑、同类参考 3–5 条、分区链接、做出你的版本区块、BreadcrumbList 与 CreativeWork、分区页 ItemList；“最接近的 A/B/C 案例”没有做，因为没有可靠的匹配依据，生产环境也隐藏案例）：2026-11-14 核对构建出的 `/inspiration/linear`，详情页没有任何结构化数据、指向其他参考的链接为 0、没有 `og:image`，正文只有“研究什么、用在哪里”两句。要做：详情页加 `BreadcrumbList` 和 `CreativeWork`，分类页加 `ItemList`；详情页加同分类 3–5 条参考（不含本条；插画、海报、印刷现在只有 2–3 条，不足 3 条时列出同分类的全部其余参考，不拿别的分类凑数）、所属 `/browse/<分类>` 的链接，以及“做出你的版本”区块（风格最接近的一个 A/B/C 案例 + 安装链接）。248 页一次覆盖，中英文同改，加 Playwright 测试。已经有的不用再做：sitemap 带真实 `lastmod`，`robots.txt` 声明了 sitemap，`canonical` 只取路径（`?topic=` 参数页已经规范到不带参数的地址），`hreflang` 成对，正文预渲染。
- [ ] 详情页从“图库页”改成“拆解页”（来源：维护者 2026-11-14 贴来的 SEO 和社媒策略）：先挑 5 个品牌页（Linear、Notion、Vercel、Raycast、Figma 一类）手写 300–600 字拆解，小节用现有的“研究什么 / 用在哪里”展开，加一个最值得学的细节和一个不建议照搬的点；验证收录和排名后，再扩到 30 个，最后批量。X 帖子类页面改成“这个交互为什么成立、怎么复现”。要先解决两个冲突：【维护者】截图——RFC-008 不允许截取未经授权的网站截图，策略里的“首屏 + 关键区块截图”需要换成自己画的分析卡，或者先改规则；设计特征（色值、字体、间距）每一项都要有人打开网站核对，不凭印象写。策略里“从 Linear 官网偷 3 个细节”这类标题，和“不复制界面、文案和素材”的口径相反，换个说法再写。
- [ ] 程序化扩展（等拆解页的收录数据回来再做）：2026-11-21 已给 273 条参考补了多维属性初稿（`website/src/reference-facets.json`，全部 `draft`，统计和缺口见 `docs/research/2026-11-21-reference-facets.md`；页面类型几乎只有首页，定价页等合集要靠新收录）。合集只认【维护者】核对过的 `reviewed` 值。2026-11-22 代理按截图和视频抽帧核对了 11 个合集涉及的 135 条（`reviewedBy: "agent"`，记录见 `docs/research/2026-11-22-agent-facet-review.md`），11 个中文合集上线；英文导语待【维护者】审，lemonsqueezy 停服待定。2026-11-26 代理核对了其余 138 条（136 条确认，nothing 被地区弹窗挡住、lemonsqueezy 仍是停服页，保持初稿；记录见 `docs/research/2026-11-26-agent-facet-review-2.md`），新增 8 个合集（效率工具、移动应用、品牌识别、便当格、大字号、文档页、拖拽手势、俏皮），共 19 个，英文导语同样待审。2026-12-02 新收 13 条产品界面和定价页，补齐了 42 条没有属性的非视频参考，新开定价页、编辑器、桌面应用 3 个合集，共 22 个（记录见 `docs/research/2026-12-02-product-ui-references.md`）。2026-12-03 手工收了 15 条 UI 细节（X 上作者本人发的交互片段），新开加载状态、输入与表单 2 个合集，共 24 个（记录见 `docs/research/2026-12-03-ui-details-batch.md`）。缺口：设置页 2，仪表盘 4，更新日志、商店各 2，博客 1，要靠新收录；视频页 7 条 AI 短片没有属性；plastic 的地址（`/clips` 已失效，`/clips/` 可用）和 fojcikdominik 改版后的笔记待【维护者】定；词表建议（加 `pricing-table` 模式、给近义值写用法说明、`wearable`/`brutalist` 未用）待【维护者】定。核对用本地页面：`npm run review:facets --prefix website`（按合集列出条目、原站链接和可点选的属性，确认后写回 JSON）。合集页已做（19 个合集，`website/src/collections.ts`；正式站只上线已核对 ≥ 6 条的合集，预览全部可看，见 `docs/research/2026-11-21-facet-collections.md`）。原计划：风格合集页（例如 `/collections/dark-mode-saas`，从现有参考按标签聚合，每页配约 100 字编辑导语）、组件模式页（“pricing page 设计参考”“hero 区设计参考”，和 `/c/component` 打通）、季度榜单页（如“2026 最好的开发者工具官网”）。合集要先确认标签够用，不够的要补标签而不是编分类。
- [ ] 内容层（每周 1 篇，依据实际运行或核对过的参考，不写没跑过的）：教程式（例如“用 Claude Code 和 Variant Design 做一个不像 AI 做的落地页”）、拆解式（每周深度拆一个站，站内长文和社媒短版互相导流）、叙事式（“为什么 AI 生成的页面都长一个样”“vibe coding 的中位审美问题”）。叙事式文章和第 4 组的选题合并考虑。
- [ ] 品牌消歧：全站和各平台统一签名“Variant Design — Claude Code 设计技能 / design references for Claude Code”；先拿下竞争为零的品牌修饰词（“variant design claude code”“variantdesign”“variant design skill”）；教程和目录投稿一律用带修饰的全称，避免和 variant.ai 混淆（品牌词风险见 `docs/research/2026-11-09-keyword-candidates.md` 第 2 节）。签名改到站点哪些位置，【维护者】确认措辞。
- [ ] 【维护者】外链与收录：AI 工具目录（There's An AI For That、Futurepedia 等）、设计图库目录互链，加入现有投稿清单（`docs/drafts/distribution-submissions.md`）；联系已经在写 Variant Design + Claude Code 教程的第三方作者，提供素材和勘误；被收录设计师的回链见社媒一项。对外联系和投稿由维护者发出。
- [ ] 【维护者】社媒推广（来源：维护者 2026-11-14 贴来的策略）：平台优先级是 X 主阵地、小红书中文主阵地、即刻（独立开发者圈）、Threads 复用 X、Product Hunt 正式发布时打一次，Bilibili / YouTube Shorts 二期再上。开产品独立账号，与创始人个人账号分开，全平台统一名字、头像和带“Claude Code design skill”的签名。五个固定栏目：每日一拆（一条参考一帖，链回详情页）、A/B/C 变体秀（用技能对一个知名落地页现场生成三个方向，投票收尾）、同题对比（同一条指令，无参考和有参考的结果并排）、每周合集（链回合集页）、build in public。开号和发帖由维护者做；代理可以生成发帖队列，但每条帖子要对应已上线、核对过的参考，A/B/C 变体秀要有真实运行记录。外联被收录的设计师前先定话术。

## 3. 对标 recent.design：灵感内容产品

对标对象是 recent.design 公开呈现的内容产品（2026-11-08 按普通访客读首页：分类 Web、Interface、Branding、Motion、Illustration、Posters、Print；浏览入口 Launch Videos、Websites、OG Images、App Screenshots、App Icons；资源 Tools、Skills、Jobs；每条有 `/i/<id>-<slug>` 页和作者署名）。只对标形态和规模，不复制界面、文案和素材（RFC-008 §1）。现状：灵感库约 99 条，其中 60 条来自 recent.design 首页的 947 条；分类以 X 视频（practice 65）为主，landing 20、product 8、flow 4。数字以 `website/src/inspiration-data.ts` 为准，动手前先重数。

- [ ] 内容规模目标（维护者 2026-11-08 已定）：灵感库到 300 条，每周上线 40 条。2026-11-12 第四批、2026-11-13 第五批各加了 40 条（均为 11 条 X、29 个网站），同日第六批加了 39 条（9 条 X、30 个网站，一条看过后发现是转发账号发的印刷视频，去掉了），现在 248 条；按每周 40 条算还需约 2 周，实际以动手前重数为准。这是指标条目的基线。
- [ ] 精选网站图库每周收录（2026-11-22）：One Page Love、Minimal Gallery、Mindsparkle Mag、CSS Winner（后两个 2026-11-23 加，每个图库每次最多 3 个、轮流排队）的 RSS → `site-inbox.json` → 与 Threads 同一套截图筛选 → 自动合并的周 PR，见 `docs/site-discovery.md`。【维护者】定时任务暂缓，现在手动运行 `website/scripts/run-sites-weekly.sh`；Vimeo Staff Picks 待加 Vimeo 播放器后接入。
- [ ] “收件箱到上线”的流程已跑过三轮（记录见 `docs/research/2026-11-12-reference-batch.md`、`2026-11-13-reference-batch.md`、`2026-11-13-reference-batch-6.md`）：筛 `x-post-inbox.json` → 看帧或原视频 → 中英文笔记 → 同一作者不重复 → `x-media.mjs` 取视频 → 上线；每条候选处理完把 `status` 改成 `published`（带 `entry`）或 `rejected`（带 `reason`）并写 `reviewedAt`，收件箱里不留 `pending`。查询组和账号组已做成配置（`website/content/x-discovery.json`）：每组有自己的关键词、账号、点赞下限、时间窗口（`days`）和滚动屏数（`screens`），标了 `weekly` 的组每周一自动跑，其余组用 `website/scripts/run-x-discovery.sh --groups print,designers`（或 `--groups all`，`--days 14` 可临时改窗口）按需跑；`node website/scripts/x-discovery.mjs --plan --groups all` 不开浏览器，只列出会搜什么。新进收件箱的候选带 `group` 字段，运行结束按组分别报合格数、新增数和没读出帖子的搜索。现在 `weekly` 组与以前相同（1 组关键词加 7 个账号）；第五、六批加搜用过的 8 组关键词和读出过帖子的 10 个账号（`designers` 组）已列进配置但没有标 `weekly`，【维护者】定哪些组要每周跑。往配置里加账号前仍要先在浏览器里核对账号名（第五批 15 个里 10 个没读出帖子；第六批 15 个里 3 个账号名不存在、7 个近一个月没有视频帖）。新配置只跑过单元测试和 `--plan`，还没有在 Ego Lite 里实跑过按需的组。另外 Ego Lite 里的 X 登录会过期：第六批第一次跑时搜索页跳到了登录页，脚本只报“没读到帖子”；跑之前先开一次 x.com 看是否仍登录。
- [ ] 分类页已完成：网站 109、产品界面 12、交互 38、动效 31、品牌 14、插画 3、海报 2（2026-11-13 重数；互不重叠，各有 `/browse/<分类>`）。插画和海报的 tab 在第五批后自动出现；印刷还没有内容，所以没有 tab，收录第一条带 `Print` 标签的参考后会出现。印刷类的候选来源还没找到：关键词搜索返回的是教程、清单和周边开箱，第五批试的设计师账号名单只对插画和海报有效。还要决定要不要给投稿表单加分类选项（见 RFC-008 §8）。
- [ ] 【维护者】决定要不要增加 Websites 浏览入口，以及 Instagram 那 54 条的展示方式（现在没有对应形态）。App 图标和 OG 图不做（维护者 2026-11-08 决定）。授权规则不变：只给链接、官方嵌入或作者授权的媒体。
- [ ] 决定 `/tools` 要不要做，再动手。`/skills` 只有我们 1 条，与“只收实际跑过的技能”的评测条目放在第 4 组；这里只定 Tools 页的收录范围和是否值得做。
- [ ] 回访机制：RSS 已完成（`feed.xml` 含灵感与案例，页头有自动发现，页脚有可见的“订阅 RSS”链接）。剩下一件：【维护者】决定要不要做每周精选邮件或“本周新增页”（邮件涉及收集地址，先确认隐私说明）。
- [ ] 【维护者】订阅源付费墙：维护者 2026-11-11 选了“真的把 feed 锁起来”，方案在 `docs/rfc/019-feed-paywall.md`（每人一条私有地址、供应商托管结账、公开 feed 只剩说明项、网页不锁）。开工前要定 RFC 第 7 节的六项：收款主体和供应商、价格和周期、退款规则、隐私说明与条款（代理起草，维护者核对）、要不要先量两三周需求、存储。第 3.5 节的量需求可以先做，不依赖其他决定。
- [ ] 详情页分享卡片：所有页面现在都有我们自己的默认分享图 `share-card.png`（1200×630，只用我们的标志和文字），案例页用自己的封面。灵感详情页暂时共用这张默认图，因为仓库不存对方截图（授权规则）；要不要给每条参考生成自己的分析卡，需要【维护者】定。各平台实际显示效果还没逐个验证（需要在微信、X、Slack 里各发一次链接，旧链接可能有缓存）。
- [ ] 【维护者】定对标指标并建基线：收录条数、每周新增、详情页被搜索收录数（Search Console）、回访或订阅数。没有指标，“对标”无法验证；指标取不到的（如对方的流量）不编，写“无法获得”。

## 4. 内容：选对手还没答好的问题

- [ ] 【维护者】审阅 `/guides` 的英文（5 篇）。2026-11-04 代理已做事实和语言初审：修正 Git、旧快照和授权说明，改写的 3 篇英文标为 `draft`，生产模式的列表与直达页面也遵守该状态；2 篇未改的旧英文保留原状态。均不算人工审定，审完改成 `complete` 并写 `reviewedAt`。审阅包见 `docs/research/2026-11-04-content-review.md`。
- [ ] 【维护者】确认对比页草稿 `docs/drafts/compare-page.md`（Impeccable、Taste Skill、frontend-design，2026-11-04 已重新核对公开文档和源码许可证；不算实际运行），决定放在 `/compare` 还是 `/guides`，确认后由代理做成页面。涉及 Anthropic 的发布条款仍待确认。
- [ ] `/skills` 只有我们自己 1 条，和“只收实际跑过的技能”的承诺不相称。用 `evals/run.mjs` 在一次性项目里跑 Impeccable、Taste Skill、UI UX Pro Max，公开记录后收录。发布涉及 Anthropic 技能的对比前，先由【维护者】确认条款。
- [ ] 案例系列（维护者 2026-11-13 定目标"展现 AI design 的全部实力和一些教程性内容"，选先做案例）：第一批 3 个已验证案例 `bakery`、`motion`、`ledger` 来自评测夹具上的真实运行，案例页有了「怎么做出来的」，记录见 `docs/research/2026-11-13-case-series.md`（每个运行约 $6–9、13–18 分钟，只跑了 Claude Code）。下一批：`harbor-chain` 和 `native-vite` 两个多轮夹具，展示 pick、设计系统、apply、undo 和接入回滚；再找两三个外部的真实小 brief 做夹具。首页更显眼的案例区等第 6 组的数据拆分。教程套件（第二条路）还没开始。

## 5. 产品与技能打磨

技能打磨按下面的顺序做（2026-11-15 定）。每一条都用同一个 eval 夹具量改前改后的用时、费用和轮次，结果记进 `docs/research/`。启发来自 `docs/research/2026-11-15-impeccable-live-mode.md`。

- [ ] 拆一次运行记录，找出时间花在哪里。2026-11-13 的三次运行（bakery 13 分钟、$5.89、50 轮；motion 17 分钟、$7.00、39 轮；ledger 18 分钟、$8.61、85 轮，见 `docs/research/2026-11-13-case-series.md`）都超过 `evals/README.md` 写的约 $2–3、5–15 分钟。找回或重跑 bakery，按阶段统计用时、轮次和读了哪些文件：读参考、生成、自检、预览、写 context。后面几条都以这次为基线。
- [ ] 生成时只做轻检查，严格检查留给选定的方向。三版生成后只查能打开、品牌没丢、手机宽度不溢出；strict 质量门禁和浏览器行为检查放到 `pick` 或接入时。比较页要写明哪些检查还没跑。同步改质量检查相关的 references、`skills/variant-generate/ROUTE.md` 和用户文档。验收：bakery 的用时和轮次下降，eval 仍然全部通过。
- [ ] 辅助脚本的 JSON 输出带 `next`：写明下一步做什么，填好真实路径和 id，skill 文本说明以它为准，agent 不用再翻文档判断流程。先从 `variant-history.mjs` 的 `prepare`、`apply`、`select` 做起。验收：轮次和读取的 skill 文件数下降。
- [ ] 不在对话里复述：skill 文本写明不复述、不写教程式总结，交付时只报告结果、没做到的检查和下一步命令。
- [ ] 三版必须在不同方向上变化。生成前从项目的 tokens 写一句品牌锁定：主色和强调色的真实值、字体、布局、质感、语气。每版声明一个主变化方向：层级、布局、字体、用色、密度或结构，三版各不相同。交付前做一次“眯眼测试”：太像或偏离品牌就重做。`.variant-context.json` 给每个方向记 `axis`，评分器加检查。
- [ ] 技能的三处记录问题（2026-11-13 案例运行里发现，见 `docs/research/2026-11-13-case-series.md`）：`.variant-context.json` 的 `recommendation.reason` 应跟随对话语言（ledger 运行里对话和方向说明都是中文，理由记成了英文，中文案例页只能原样显示）；每个方向应记录名字（ledger 的 context 没有 `name`，bakery 有）；`evals/README.md` 要写明运行器隔离不了机器上已有的 node 模块（bakery 运行借用了本机另一个项目里的 Playwright 做自检）。
- [ ] 真实跑一次技能后半程：用 `harbor-chain` 和 `native-vite` 两个多轮夹具跑 `pick`、设计系统、`apply`、`undo`、接入和回滚，这些步骤最近的案例都没覆盖到。
- [ ] 比较页加旋钮：每版声明 0–4 个驱动 CSS 变量的参数（密度、强调色用量、圆角等），比较页给出滑块，调整不用重新生成；`pick` 或接入时把值写死。先写 RFC，再动手。
- [ ] 【维护者】确认“在比较页上直接选某个区域”的做法。建议：做，但只在我们生成的比较页和预览页里，不往用户项目注入脚本，不依赖本地端口（Codex 沙箱绑不了端口）。第一版点选一个区域后生成一句可复制的命令（如 `B vary subtle — hero`），对应已有的 zone；Claude Code 里点完自动开始留到第二版。Impeccable 的 Live Mode 会在预览期间往用户源码写临时标记，和我们“接入之前不碰用户文件”冲突，不照搬。
- [ ] 【维护者】Codex 实测：本机安装 Codex 后，用同样的夹具跑一遍。最近所有运行都只有 Claude Code。
- [ ] 【维护者】换掉安装页主句。“Tell it what you want to make better…”和 Impeccable `/designing/` 的介绍语几乎一样，中文是对应的翻译，应换成我们自己的说法，比如落在“一次出三个方向、并排比较”上。改时同步改 `website/src/docs-content.ts` 的 `pitch` 和 `tests/landing.spec.mjs`。

- [ ] 【维护者】开通账号：按 `docs/accounts.md` 建 Supabase 项目、运行迁移、配 Google 和发信服务、把两个变量加到 Vercel，再在预览部署上实测 Google 和邮箱两种登录。登录、收藏同步、首次导入和删除账号已在 2026-11-15 做好，但只用假模块测过。
- [ ] 账号的后续：个人资料页、收藏导出；同一账号多个标签页同时编辑时的冲突合并。
- [ ] 【维护者】决定要不要做公开的界面代码检查页。评估见 `docs/research/2026-11-02-antipattern-catalog-evaluation.md`：建议做成一页、先把规则改成共用数据，不仿 `/slop` 做视觉目录。

## 6. 网站维护

（定位、定价与发布措辞仍待维护者确认，见第 1 组。）

- [x] 网站缩略图依赖 Vercel 图片优化器，而 `images.remotePatterns` 最多 50 个域名，2026-11-12 已满，之后新收的网站回退加载原图（首页约 3 MB）。2026-12-11 维护者选方案 B：名单外的域名经 `/api/thumb`（`website/server/thumb.mjs`）取图，它只答 `link-previews.json` 里精确存在的图片地址，不是开放代理；优化器把它当本站路径缩放缓存，名单不再需要扩。 2026-12-27：图片服务的额度用完（未缓存的封面返回 402），维护者决定改为自己存缩小副本，图片服务、`remotePatterns` 和 `/api/thumb` 都已删除，见 `docs/covers.md`。
- [ ] 首页数据已拆（2026-11-13，网站包 0.6.0）：首页脚本只带每条参考的一行轻数据和第一页的完整记录，其余按分类拆成带哈希的块按需取（`website/scripts/inspiration-split.mjs`，预渲染 HTML 不变）。首页脚本从 173 KB gzip 降到 113.8，`tests/landing.spec.mjs` 的上限从 180 降回 130；之后的参考批次不该再动这条线，动了就是拆分漏了。到 323 条时又涨到 129.9（第一页 30 条的完整双语笔记、登录对话框、详情里的 X/YouTube 组件都在首页脚本里）；2026-11-28 改成第一页只带卡片要画的字段、只带当前语言的一句焦点，完整记录在打开或搜索时取（`first` 块或所在分类），登录对话框和详情媒体按需加载，首页脚本降到 112.9（英文）/ 113.5（中文），上限从 130 降到 125。每多一条参考约多 25 B 索引行，长笔记不再进首页（`inspiration-split.test.mjs` 有测试）。还没做：按地址打开的参考页取的是整个分类（网站分类 41.6 KB），可以改成逐条的小块；各分类块重复了第一页那 30 条。

## 7. 变现：先把度量做出来

目标是让广告主付费买本站的赞助位。现状是只有四种操作的匿名计数（2026-12-26），没有访问量统计，赞助页自己写着"不写数字"和"网站目前还没有赞助位"，所以先做度量，之后才有版位和报价。完整拆解（45 个小闭环、关键路径、需要维护者定的 6 件事）见 [`docs/drafts/ads-revenue-loops.md`](docs/drafts/ads-revenue-loops.md)。本组是其中的阶段 B，按顺序做，后一条依赖前一条。版位、成交和交付三个阶段不在这里，等度量有了数字再排。

- [ ] 【维护者】访问量（B1）：2026-11-08 已核实，现在**没有任何数据在收集**（Web Analytics 没开，页面也没加载任何统计脚本，证据见 `docs/research/2026-11-08-analytics-state.md`）。到仪表盘决定用 Web Analytics 还是别的不用 cookie 的工具，并核对那份记录里列的 4 项；定了以后代理加脚本。做完后每周有一份访问量、独立访客和来源的记录，存到 `docs/research/`。
- [ ] 来源归因（B2）：区分 AI 引荐（chatgpt.com、perplexity.ai、claude.ai 等）、搜索、X 和直接访问，约定外链的 UTM 写法（初稿见 `docs/drafts/measurement-method.md` 第 1、2 节，要用第一个月的真实来源校正）。完成后能回答"流量从哪来"，并和"定期维护"里的 AI 搜索测量对得上。依赖 B1。
- [ ] 真人与爬虫分开（B3）：已知爬虫和 AI 抓取不计入对外报价的数字，口径写明（初稿见同一文件第 3 节）。AI 抓取是我们想要的，但广告主买的是真人访问。依赖 B1。
- [ ] 行为事件（B4）：2026-12-26 已做第一批：安装命令复制、GitHub 点击、投稿入口、赞助入口，用现有 Supabase 匿名计数（`docs/research/2026-12-26-anonymous-events.md`，不依赖 B1）。还剩：给卡片点击、详情打开、"访问原站"点击、保存、生成参考指令定名字和触发条件，每个事件有 Playwright 测试；加之前先改隐私页。这些是以后赞助位点击率的基线，且不得破坏赞助页"不给读者数据"的承诺。
- [ ] 【维护者】隐私一致（B5）：隐私说明页已上（2026-11-16，`/privacy`，`website/src/PrivacyPage.tsx`），覆盖账号、浏览器存储、第三方请求和统计；措辞对照代码起草，等维护者核对。2026-12-26 加了“操作计数”一条。还剩：B1 定了访问量统计工具后，先改这一页的“统计和广告”一节再加脚本；删号以外的数据请求现在只能走公开 Issue，要不要给一个私下联系方式由维护者定。
- [ ] 统计口径页（B6）：把"访问量怎么数"写成一页，每个数字写明日期和来源，赞助页再链过去。赞助页现在说"洽谈时提供统计口径"，这一页让它有东西可给。数字清单和定义见 `docs/drafts/measurement-method.md` 第 4 节，现在每一项都是"尚无数据"。依赖 B1–B3。

## X 设计样本收集箱

把链接贴在这里，每条写一句好在哪。代理先把它登记进 `website/src/inspiration-data.ts`（带 `post` 字段），再运行 `node website/scripts/x-media.mjs` 取视频并提交 `website/src/x-media.json`：带视频的按标签进对应分类页并自动播放（标签对应分类见 RFC-008 §8），其他用 X 官方嵌入。加完就从这里删掉。

Ego Lite 每周一 09:00（Asia/Shanghai）搜索最近 7 天的创意视频（点赞门槛见配置），把链接和互动数据放进 `website/content/x-post-inbox.json`。收件箱里的每条候选由 `website/scripts/x-publish.mjs` 处理：先挡掉同一作者已在库里的和没有视频的，再把视频抽 6 帧拼成一张图交给模型（`claude -p`，只许读这张图），模型按筛选规则收或不收，收的写中英文笔记；结果写回收件箱（`published` 带 `entry`、`rejected` 带 `reason`、`reviewedAt`），收的条目追加进 `inspiration-data.ts`。读不到的（X 或模型出错）留在 `pending` 等下一次。`website/scripts/run-x-weekly.sh` 把发现、筛选、`x-media.mjs` 和测试串起来，在一个临时 worktree 里开 `codex/x-weekly-<日期>` 分支并自动开 PR；PR 描述列出收了哪些、拒了哪些和原因。**没有人看过视频**，CI 通过后由 `website/scripts/merge-weekly-pr.sh` 自动合并上线（维护者 2026-11-19 决定不再等人合并）；CI 失败先重跑一次，仍失败就留着 PR 等人看。合并后 dev 快进到 master。上线后发现不合适的卡片，删掉条目并把收件箱那行改成 `rejected`。这台机器需要：登录了 x.com 的 Ego Lite、`ffmpeg`、`claude`、`gh`。每周一的定时任务应改为调用 `run-x-weekly.sh`（原来只调用 `run-x-discovery.sh`）；这一步在 Ego Lite 的定时设置里，仓库里看不到，【维护者】要去改。整条链路只用假数据跑过单元测试，并用一条已上线的帖子在真实的 X 接口、ffmpeg 和 claude 上演练过一次筛选（`--dry-run`）；`run-x-weekly.sh` 的建分支、推送和开 PR 还没有真跑过。搜什么由 `website/content/x-discovery.json` 里标了 `weekly` 的组决定。手动运行：`website/scripts/run-x-discovery.sh`（用 `PATH` 里的 `ego-browser`，或设 `EGO_BROWSER` 指向它）；加 `--groups <组名,组名>` 或 `--groups all` 跑其他组。

Threads 也有每周发现，走 Meta 官方的 Threads API，候选写进 `website/content/threads-post-inbox.json`，筛选规则和 X 收件箱相同。配置和边界见 `docs/threads-discovery.md`。【维护者】建 Meta 应用、存凭据、为 `threads_keyword_search` 提交审核（同一文件“维护者要做的配置”）；批下来之前只能搜到自己的帖子。脚本还没用真凭据跑过。后半段已补：`website/scripts/threads-publish.mjs` 打开帖子指向的网站、读前三屏截图、写笔记，`run-threads-weekly.sh` 开 PR，CI 通过后自动合并上线（见同一文件“自动上线”）。
视频 tab 的收录定义（维护者 2026-11-20）：有趣的创意视频，和设计无关；2026-11-30 起只收 AI 创意视频，人做的 20 条已删；同日发现和筛选也改成只收 AI（筛选有范围门，`"ai": false` 按范围外拒；作者名单重建；见 RFC-008 §8「只收 AI 之后」）。按形式分类筛选（2026-11-30 起是音乐短片、特效合成、真人风格、动画短片，条目的 `tag` 依次是 Music video、VFX、Live-action style、Animation；收的条目都带 `"ai": true`）。原来的设计视频移到灵感下的「动态设计」tab（`/browse/design-motion`），沿用设计类型筛选；X 和 YouTube 的筛选提示词和搜索词都已换成创意视频，`x-discovery.json` 里原来的设计查询组和账号组已删掉（需要时从 git 历史找回）。2026-11-23 起 `weekly` 组改为五条作者口吻的查询（"i made"、"my new short"、wip 等），加了共用的排除词（`exclude`）、跳过账号（`skipHandles`），搜索时还会按正文先挡掉清单、转发、推广和引用帖。在 Ego Lite 里实跑并用 `x-publish.mjs --dry-run` 筛过一次：14 条候选会收 6 条，11-22 那次是 0/6（见 `docs/research/2026-11-23-x-discovery-makers.md`）。`run-x-weekly.sh` 每周按点赞从高到低筛前 20 条候选（维护者 2026-11-23 决定从 10 提高到 20：那次的 6 条可收候选只有 4 条排在前 10）。视频是独立的一页（`ownPage`）：灵感的 tab、「全部」、搜索和首页都不含创意视频，视频页上只有创意分类。2026-11-28 起发现改为作者名单优先（维护者批准）：先读 `x-discovery.json` 的 `authors.list` 里的人最近的视频，关键词搜索只补剩下的名额；一天没有新视频就不开 PR，拒收记录留到下一次。名单怎么维护见 `docs/x-discovery.md`。

YouTube 也有每周发现，走官方 YouTube Data API，候选写进 `website/content/youtube-video-inbox.json`，由 `website/scripts/youtube-publish.mjs` 看 YouTube 的公开缩略图筛选，收的进视频 tab。【维护者】要先在 Google Cloud 开一个 API 密钥并保存到本机，步骤和尚未验证的部分见 `docs/youtube-discovery.md`；密钥到位之前搜索不会运行，但任何时候都可以用 `node website/scripts/youtube-publish.mjs --url <watch 地址>` 手动筛一条。

<!-- 格式：- https://x.com/<handle>/status/<id> — 好在哪（可选：分类） -->

- recent.design 首页的 947 条作品（维护者本地的 `Recent-Design首页作品链接.csv`，2026-06-11 至 10-31）：2026-11-02 已分两批精选 60 条带视频的 X 帖子加入；2026-11-11 又加入 20 条 X 帖子和 10 个网站（记录见 `docs/research/2026-11-11-reference-batch.md`），条目带 `via` 指回 recent.design。2026-11-12 的第四批没有用这个来源（收件箱 + 关键词加搜 + 手选网站，见 `docs/research/2026-11-12-reference-batch.md`）。其余按第 3 组的固定流程分批挑选：看过视频再写笔记，同一作者不重复；Instagram 的 54 条现在没有对应的展示方式，先不加。

## 定期维护

- 每两周按 GEO 策略里的 10 个问题测一次 AI 搜索是否提到并引用本站，结果记在 `docs/research/`。
- 每季度重看一次竞品对比，更新 `docs/research/` 里的记录（star 数、定价和功能变化很快）。
- X 视频只剩封面、不再播放时，运行 `node website/scripts/x-media.mjs --refresh` 刷新 `website/src/x-media.json`（不带 `--refresh` 只为还没有记录的新帖子追加，不改已有记录；`--refresh` 会改写很多条，提交前看一眼差异）。
