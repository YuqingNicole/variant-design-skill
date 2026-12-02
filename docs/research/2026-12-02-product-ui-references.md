# 产品界面参考补充与属性补全（2026-12-02）

维护者 2026-12-02 要“UI 素材继续完善”。动手前（origin/master `747a566`）：非视频参考 315 条，几乎都是落地页和动效视频，真正的产品界面只有 8 条（Editor、Knowledge、Projects、Analytics 各 2）；42 条非视频参考没有属性记录；已核对的页面类型几乎只有 `homepage`，定价、设置、搜索、仪表盘这几类合集一直开不出来（见 `2026-11-26-agent-facet-review-2.md`）。

这一轮做了三件事：新收 13 条产品界面和定价页；给 42 条没有属性的参考补上并核对；按门槛开了 3 个新合集。

## 证据（都在本机草稿目录，没有提交）

- 每个候选和每条待补属性的网站，都用 `website/scripts/site-capture.mjs` 在本机 Chrome（1280×800）逐屏截 4 屏。geoform 在无界面 Chrome 里显示 404、fojcikdominik 停在 LOADING，这两个改用 Playwright（有界面的 Chrome，等 6–20 秒）重截。
- x-uisabor 的 20 张图：按 `x-media.json` 里的图片地址下载原图，5 张拼一排逐张看。
- 只用产品自己的公开页面。卡片封面是各站自己发布的 `og:image`（`link-previews.json`），仓库不存截图（RFC-008）。

## 新收的 13 条

按 `docs/benchmark.md` 的设计标准打分（概念、工艺、原创各 ×2，层级、一致、可学习各 ×1，满分 45，≥ 34 收）。分数是我看截图后打的，没有跑 `benchmark.mjs`。

| 条目 | 分区 / 标签 | 页面类型 | 分 | 为什么收 |
|---|---|---|---|---|
| linear-insights | 产品界面 / Analytics | 产品介绍页、仪表盘 | 39 | 红色光点数据场做首屏，透视表、散点、单个大数字分开讲 |
| things | 产品界面 / Tasks | 产品介绍页 | 39 | 每个视图一个固定颜色图标，同一份列表在四种屏幕上的排法 |
| flighty | 产品界面 / Travel | 首页 | 42 | 按出发前、在机场、落地后切换整屏，用真实状态通知讲功能 |
| raycast-ios | 产品界面 / Mobile | 产品介绍页 | 39 | 只放一块手机屏，随滚动换内容 |
| screen-studio | 产品界面 / Editor | 首页、编辑器 | 39 | 首页直接放能播放的编辑器，缩放轨和画面同步 |
| cosmos | 产品界面 / Gallery | 首页、搜索 | 36 | 首屏只有一个搜索框，功能卡里各放一个最小界面片段 |
| linear-changelog | 网站 / Changelog | 更新日志 | 41 | 日期单列，修复和改进收成可展开的行 |
| linear-pricing | 网站 / Pricing | 定价页 | 37 | 方案列去掉卡片框，对比表表头吸顶 |
| raycast-pricing | 网站 / Pricing | 定价页 | 39 | 子档位做成卡片里的 Pro / Plus / Max 小开关 |
| vercel-pricing | 网站 / Pricing | 定价页 | 35 | 吸顶表头里放功能搜索框 |
| figma-pricing | 网站 / Pricing | 定价页 | 36 | 每种席位后面用产品小图标说明包含什么 |
| attio-pricing | 网站 / Pricing | 定价页 | 35 | 推荐方案整列铺浅蓝，表头滚动后压成一行价格 |
| notion-pricing | 网站 / Pricing | 定价页 | 36 | 四个方案按用途分成两组底色 |

定价页的原创分多是 3（这类页面本来就相近），靠工艺和层级过线；它们收进来，主要是为了补上“定价页”这一页面类型。

所有新条目的中英文笔记都是代理按截图写的，英文没人审过，按 RFC-005 §3.5 标 `translations.en.status: "draft"`，正式站暂不出英文详情页。

### 看过、没收的

| 候选 | 原因 |
|---|---|
| Vercel Observability | 33，图表做得干净但很常见，原创 3、概念 3，落在待审档 |
| Notion Calendar | 33，日历界面清楚，但插画和版式是 Notion 的通用模板感 |
| Halide | 34 上下，页面主要是前后对比照片，界面本身露得很少，不适合当界面参考 |
| Rows | 首屏横条写着已并入 Superhuman，按钮都指向 Superhuman Docs，产品在收尾 |
| Opal | 截图时被“mystery discount”弹窗整屏挡住，看不到页面 |
| Granola 定价、Tuple | 截了图，定价页已凑够 6 条，这次没有再看 |

## 42 条补属性

规则和前两轮相同（`2026-11-22-agent-facet-review.md`）：看得到才写，每项最多 3 个，看不出的留空。全部写成 `reviewed`、`reviewedBy: "agent"`、2026-12-02。

- **x-uisabor 的 20 张落地页概念图**：都是首页；行业按图里写的产品填（CRM 和流程自动化记 `productivity`，资金管理记 `fintech`，其余 AI 产品记 `ai`）；10 张首屏放了产品界面（`product-ui-hero`），16 张有标志墙。
- **22 个网站**：多数和笔记一致。和笔记对不上的：
  - **plastic**：库里的地址 `https://plastic.audio/clips` 现在打开是“This page isn’t here”，带斜杠的 `/clips/` 才是笔记里的页面。属性按 `/clips/` 写；地址没有改，留给维护者决定（改地址会动详情页的链接）。
  - **fojcikdominik**：网站已改版，现在是网格人像、弯曲屏幕里的“SELECTED WORK”列表，不再是笔记写的窄栏圆形头像。属性按现在的页面写，笔记需要重看。
  - **uxcrunch-co**：截到的是橙色“100%”加载页、粒子图形和一张写着 TBA 的活动卡，笔记里的深色导航段落没截到。只写了看得到的值。
  - **solea-dj、netcraft、uxcrunch-co** 行业留空：DJ 软件、网络安全咨询、设计活动，词表里没有合适的值（和上一轮 kraigdesigns 一样）。plastic 同理。
- 没有属性的还剩 7 条，都是视频页的 AI 创意短片（2 条 X、2 条 YouTube、3 条 Threads），这次不在范围里。

## 合集

重数后（含同一天合并的 #388 那 15 个网站），已核对的页面类型：homepage 186、product-page 11、editor 7、docs 6、case-index 6、**pricing 6**、about 3，changelog、dashboard、onboarding、chat、auth、store 各 2，search、blog、case-study、product-detail 各 1，settings 仍为 0。作品类型 desktop-app 6、mobile-app 16、web-app 13。

新开 3 个合集（`website/src/collections.ts`），都达到 ≥ 6 条已核对的门槛：

| 合集 | 条件 | 已核对 |
|---|---|---|
| pricing-pages 定价页 | 页面类型 pricing | 6 |
| editor-interfaces 编辑器界面 | 页面类型 editor | 7 |
| desktop-app-interfaces 桌面应用 | 作品类型 desktop-app | 6 |

`npm run build --prefix website` 报 22 个公开合集。中英导语是代理写的，英文照旧标草稿。

## 首页脚本

新条目排在第一页，它们的中文焦点句进了首页脚本。`inspiration-split.test.mjs` 的首页上限是 22 KB（索引加第一页卡片），第一版笔记让中文到了 22.12 KB；删掉一轮次要描述后本机是 21.70，但 CI 的 x64 机器上 gzip 结果更大，仍然超线（PR 第一次 CI 失败）。再删一轮（Flighty、Notion、Attio、Linear Insights 各去掉一两段）并变基到 #388 之后，本机中文 19.55、英文 18.77。Playwright 的首页预算（125 KB）测试通过。之后的批次如果继续写这么长的焦点句，这条线会再被顶到，届时应该改测试的算法（比如第一页只带截断的焦点句），而不是一直删笔记。

## 还缺的

- 设置页仍为 0；仪表盘、更新日志、商店各 2 条，博客 1 条。设置页很少有公开页面能看（多数在登录后），可能要靠官方文档里的截图页或设计师的公开帖子。
- 首页里的定价区块仍然没有模式值（上一轮建议的 `pricing-table`），这次新开的是“定价页”页面类型，不涉及词表改动。
- plastic 的地址、fojcikdominik 的笔记待维护者决定。
