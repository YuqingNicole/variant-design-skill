# AI 设计素材第三批（2026-12-03）

维护者 2026-12-03：“继续抓一波 AI 设计素材放进来”。范围同前两批（`2026-12-02-ai-design-batch.md`、`2026-12-03-ai-design-batch-2.md`）：作者本人发布、明说用了 AI 工具做的设计作品。前两批和 #395、#396、#398 出现过的作者、收件箱里已有的帖子都跳过（按 `x-post-inbox.json`、库里的 `post.handle` 和两份记录里的链接去重）。这批要求多跨出 X、多覆盖品牌、海报、插画、图标。

## 做法

- **X**（Ego Lite 已登录）：约 30 个搜索词，偏向品牌、包装、海报、图标、编辑排版、“made with / designed with / vibe designed”、日文 Claude Design。结果仍以课程、“收藏这些资源”、提示词和技能推广为主。挑出约 25 条作者本人发的作品帖，用 X 嵌入组件的接口取图和视频，视频用 ffmpeg 抽 9 帧拼图逐张看；入选的帖子打开原帖读完作者的串和回复，看作者简介，排查工具公司员工和卖素材的人。
- **哔哩哔哩**：按播放量搜了“Claude Design 网页设计 作品”“AI 做的 UI 设计 作品集”“midjourney 品牌设计 VI”“AI 海报设计 系列”。绝大多数是教程和工具测评；挑出一条作者展示自己用 Claude 做的网站，打开播放器按 8 个时间点截图看。
- **小红书**：Ego Lite 没有登录小红书，搜索页直接要求登录，没用上。
- **Dribbble、Behance、Figma Community**：没有收。网页搜索没找到写明 AI 用法、又达到标准的项目；更根本的是库里没有对应的条目类型：`practice` 分区的条目必须是 X 帖子（`inspiration-data.test.mjs`），`official-site` 只用于网站本身。**最小的加法建议**：新增一种 `kind: 'portfolio-post'`（Dribbble / Behance / Figma Community 的作品页），卡片用作品页自己的 og 图（走 `link-preview.mjs`，图床加进 `vercel.json` 的 `remotePatterns`），放在 `practice` 下按设计标签归类；要改的是那条断言、`sectionOf` 和详情页的来源说明。等维护者决定要不要加。
- **Cosmos / Savee**：这次没有试。
- **用 AI 做的线上网站**：网页搜索到的个人作品集重建记录（Dev.to、Substack、个人站）质量多在 30 分以下；收进来的两个网站都是作者在 X 或 B 站发的录屏。

## 打分

按 `docs/benchmark.md` 设计标准（概念、工艺、原创 ×2，层级、一致、可学习 ×1，满分 45，≥ 34 收，24–33 待审）。

- 能跑的跑了 `benchmark.mjs` 的 `run()`（临时样本集，同一套 `screening-rubric.mjs` 提示）。**只有视频帖能跑**：图片帖返回“the post has no video the embed endpoint serves”，B 站没有筛选路径，这些是**我看图打的分**。
- 规则冲突：`screening-rubric.mjs` 现在把“帖子写明用了某个模型”判为 `promo`，claireytee、itsnotryan、pradeepXkapoor 三条因此被直接否决。按维护者更正的规则（作品里注明用了 AI 不算推广；推广是卖东西、发布、引流、带货、拿提示词钓互动），这三条不否决，我按图打分放进待审。没有改 `screening-rubric.mjs`（另一个任务在改）。

## 收进来的 7 条

| 条目 | 分区 / 标签 | 类型 | AI 用法（作者自述） | 分 |
|---|---|---|---|---|
| x-dilumsanjaya-582082 Strawberry Corner | 动态设计 / Web | 网站概念 | Opus 5.5；先画一张店的插画，再逐页和 Opus 商量 | 36（rubric） |
| x-grinkevych-900523-01 五十个茶味图标 | 动态设计 / Illustration（图片帖第 1 张） | 图标集（客户项目） | Midjourney；串里写了统一角度光线、微距、不写原名等做法和一条提示词 | 37（看图） |
| x-devxnuj-581717-01 Polished Snow | 动态设计 / Illustration（图片帖第 1 张） | 品牌图片 | Midjourney | 36（看图） |
| x-marcelkargul-049121-01 Stellar 邮票 | 动态设计 / Print（图片帖第 1 张） | 品牌延展 | Figma + Midjourney | 36（看图） |
| x-designbyaron-322602-01 红带上的赛车 | 动态设计 / Poster（图片帖第 1 张） | 品牌主视觉 | Midjourney | 35（看图） |
| bilibili-BV1dGJQ69EfM 山顶便利店作品集 | 动态设计 / Web（`platform-video`） | 个人网站 | Claude（建模、录屏、剪辑、配乐、字幕都和 Claude 一起做） | 35（看图） |
| x-the_sycomore-451004-01 Kido | 动态设计 / Branding（图片帖第 1 张） | 品牌识别 | Recraft V4 出标志、Midjourney 出视觉语言、GPT-Image-2 拼整套 | 34（看图） |

- 7 条都带 `ai: true`（作者点名了模型或工具）。焦点句写明工具，“可以借的点子”写 AI 工作流里能学的一步。中英文是代理按图和帧写的，英文标 `translations.en.status: "draft"`。
- 类型分布：网站 2（其中 1 条来自 B 站）、图标 1、插画 1、印刷 1、海报 1、品牌 1。
- 属性已核对（`reviewedBy: "agent"`）；网站写了 homepage / product-detail / store，图片类没有页面类型。
- 边界说明：designbyaron 画的是通用方程式赛车，没有车队或赛事标志，不按 `fan-work`；The_Sycomore 注明受 @jameygannon 的帖子启发，借的是“让模型出品牌手册”的做法，作品本身是自己的；devxnuj 回复里有“需要品牌设计师可以私信”，是设计师接活的常见句子，不是卖工具。
- 收件箱 `x-post-inbox.json` 记了 6 条 published（B 站条目不进 X 收件箱）、6 条 rejected。
- 少于 8–12 条的目标。我看图给了 36 和 34 的 Guronnimo、notjerrywang 跑 rubric 后分别是 31 和 22，按 rubric 移出：前者进待审，后者拒。宁缺毋滥。

## 待审（没有发布，等维护者定）

| 帖子 | 分 | 为什么没收 |
|---|---|---|
| https://x.com/Guronnimo/status/2108095076929085510 | 31（rubric；我看图 36） | Opus 5.5 一次做出的草地个人站：光标拨开草、清晨/黄昏/夜晚三段开关、夜里萤火虫。rubric 认为孤树草地是常见的 three.js 示例场景、开关是现成样式；按 rubric 放待审 |
| https://x.com/KoiGeorgi/status/1939264469848264740 | 33（看图） | Midjourney 配图的作品集项目页，瑞士式排版干净，但很常见 |
| https://x.com/claireytee/status/2046161150459740482 | 33（看图；rubric 按旧规则否决） | Claude Design 做的音乐可视化：奶白底上粉蓝赭色的横纹色块跳动，配色好；只是一段抽象图形 |
| https://x.com/itsnotryan/status/2108228989063991575 | 33（看图；rubric 按旧规则否决） | Opus 5.5 给自家 Simulithic 落地页做的等距手机检测插图，切换浏览器/系统/网络时连线亮起；回复里有人说等距风格已经是 AI 样子 |
| https://x.com/pradeepXkapoor/status/2127874867366449265 | 33（看图；rubric 按旧规则否决） | Opus 5.5 写 Python 做的代码字符粒子动画（鲸、马、教堂）；作者是“测试 AI 能做什么”的账号，回复里多次说“提示词稍后分享” |
| https://x.com/GuptaSanskritii/status/2049566835692245403 | 32（看图） | Claude 做的任务小组件，渐变头部加米色卡片，完整但常见 |
| https://x.com/theresa_strolz/status/1824122064535462079 | 31（看图） | Midjourney 做的香皂产品图，质感好，但只是三张产品照 |

## 没收（6 条进了收件箱的 rejected，其余没记）

- notjerrywang（v0 + Cursor 做的设计师索引站，rubric 22：默认 v0/shadcn 样子的卡片网格），BenjaminUIX（紫色渐变首屏、居中标题加两个按钮：AI 默认样子）、jeffreympark（常见的直销商品页）、inspiredDZN（手机拍屏幕，作品看不清）、dejvdesign（Figma Make 做的看板，几乎照搬 Linear）、iirfan（Claude Design 的加密钱包标签切换，31）。
- 其余跳过的：课程和资源清单（viktoroddy、nateherk 等）、提示词和 sref 分享（BrettFromDJ、lloydcreates、azed_ai 等）、工具官方号、B 站的工具测评和教程。

## 检查

- `npm test --prefix website`：250 通过。`npm run build --prefix website` 成功。
- 首页拆分线：合并 master 后本机 zh 22.10 KB、en 20.99 KB（上限 24，CI 的 x64 gzip 约大 0.35 KB）。笔记是正常长度，没有为压线剪短。
- 本机 `node website/server.mjs` 打开首页和 B 站条目、茶味图标的详情页：新卡片排在第一页，封面、AI 小标正常；B 站详情页点击前只显示封面，作者和“在哔哩哔哩观看”链接正常。

## 维护者拍板（2026-12-04）

- 待审 7 条：**收 Guronnimo** 的草地个人站（`x-guronnimo-085510`，动态设计 / Web，`ai: true`，作者写明 Opus 5.5 一次做出）。按视频 9 帧写了中英文笔记：光标是一只手，划过草会拨开再弹回；顶部“Morning / Golden / Night”开关一起换天色、光线和草色；夜里有萤火虫。英文标 draft。x-media 记录取自嵌入接口，属性已核对（个人作品集、网站首页、首屏三维、可操作演示、光标和开关、WebGL、粒子、悬停）。
- **拒 6 条**，都是质量拒、不带否决：KoiGeorgi（常见的瑞士式项目页）、claireytee（只是一段抽象图形）、itsnotryan（等距插图已是 AI 样子）、pradeepXkapoor（“AI 能做这个”的演示号，回复里一直说稍后给提示词）、GuptaSanskritii（常见的任务小组件）、theresa_strolz（只有三张产品图）。
- 收件箱补了 7 行（1 条 published、6 条 rejected，`decidedBy: "owner"`）；`benchmark.json` 加 7 条确认标签（`labelSource: "owner 2026-12-04 (review band, AI design batch 3)"`）。

同一个 PR 里还有两条维护者决定：

- **Shane Levine 的 Lucky Air Balloon 识别改回收**（`x-theshanelevine-880404`，#403 按 `not-original` 撤下）：他是 @turbodesignco 的创始人，发过工作室给这个项目做的细节图，是他工作室自己的作品。条目、x-media（重新取了一次）、属性记录从 #403 之前的版本恢复；收件箱那行改回 published，`note` 写明原因；benchmark 标签改成 accept。#403 删掉的那条 `library-scores.json` 记录是错判的 `not-original` 否决，没有恢复。
- **撤下 AIwithJessica 的《Falling in Love, Literally》**（`x-aiwithjessica-721834`，#406 周跑上线）：“Created with @FishCreativeHQ using Seedance 2.5” 读起来是平台合作或赞助内容，梗单薄，是通用的 AI 网红样子。条目和 x-media 删掉，收件箱那行改 rejected 写原因，benchmark 加一条确认的 `promo` 拒。
