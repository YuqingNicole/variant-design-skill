# AI 设计素材一批（2026-12-02）

维护者 2026-12-02：“继续抓一波 AI 设计素材进来”。范围：作者本人发布、明说用了 AI（Claude / Claude Design / Cursor / Codex / Figma Make / Midjourney / Seedance 等）做的设计作品（界面、网站、品牌、包装），不是视频页的 AI 创意短片。

## 做法

- Ego Lite（已登录 X）跑了三轮搜索，共 40 个查询，约 200 条帖子。大部分是“收藏这些资源”式清单、提示词和技能推广、工具官方号，直接跳过。
- 挑出 30 条作者本人发的作品帖，用 X 嵌入组件的接口（`x-media.mjs` 同一个）取视频和图片，ffmpeg 每条抽 9 帧拼成一张，逐张看。
- 按 `docs/benchmark.md` 设计标准打分（概念、工艺、原创 ×2，层级、一致、可学习 ×1，满分 45，≥ 34 收，24–33 待审）。分数是我看帧打的，没有跑 `benchmark.mjs`。
- 库里已有的作者不再收（elayadesigns、0xCharlota、RashedatJ、socoloffalex 已在库）。每位作者一条。

## 收进来的 8 条

| 条目 | 分区 / 标签 | AI 用法（作者自述） | 分 |
|---|---|---|---|
| x-yanliudesign-611902 Peel. Cut. Uncover. | 动态设计 / Interaction | Claude Design | 38 |
| x-soontiago-287739 作品集做成 App Store | 动态设计 / Interaction | Cursor vibe design | 37 |
| x-saragordic-798589 八张水果卡 | 动态设计 / Interaction | Claude Design | 37 |
| x-oluwaphilemon1-018438 Silencio 工作室站 | 动态设计 / Web | Claude + Three.js，包装在 Blender 建模，附提示词 | 36 |
| x-gaanasrini-859194 Sol & Structure 个人站 | 动态设计 / Web | Cursor + Claude | 35 |
| x-dari_designs-460083 ARMEO 铝箔软瓶 | 动态设计 / Branding | Midjourney → Photoshop → Seedance | 35 |
| x-emishonowayi-284884 空间云作品集 | 动态设计 / Web | Codex + Claude | 34 |
| x-dannpetty-913262 Reframe | 动态设计 / Interaction | Figma Make | 34 |

- 笔记的焦点句开头写明 AI 工具，“可以借的点子”写 AI 工作流里能学的一步。中英文都是代理按帧写的，英文标 `translations.en.status: "draft"`。
- 8 条属性都已核对（`reviewedBy: "agent"`），有页面类型的写了 homepage、case-index、editor。
- 收件箱 `x-post-inbox.json` 记了 8 条 published、3 条 rejected。

## AI 标记

`ai: true` 现在只用于视频页（`inspiration-sections.test.mjs` 断言带 `ai` 的条目必须在 Videos），所以这批设计条目没有加，AI 只写在笔记里。界面上已有“AI 参与制作”的徽标（`InspirationPage.tsx` 的 `aiMade`），建议放开：允许设计条目带 `ai: true`，测试改成“Videos 必须带，其它分区可选”。等维护者决定。

## 待审（24–33，没有发布）

| 帖子 | 分 | 为什么没收 |
|---|---|---|
| https://x.com/kail_designs/status/2045236928166203583 | 33 | Claude Design 12 个提示做的支付产品发布动画，工艺好，但黑底辉光、紫绿渐变是常见 AI 样子 |
| https://x.com/flowwitkingsley/status/2104565961999122899 | 33 | 角色跟着鼠标转头的落地页（Claude + Higgsfield + Kling），想法好，角色是皮克斯式通用造型 |
| https://x.com/evilrabbit_/status/2056625294078079350 | 34 | v0 做的一组着色器（兔子头的点阵、ASCII、等高线），质量够，但作者是 Vercel 设计负责人，v0 是自家产品，算不算工具推广由维护者定 |
| https://x.com/jameygannon/status/1932899293314101747 | 35 | Midjourney + Figma 做的 AI 公司标志探索，分数够，但是纯图片帖：图片条目只能归落地页或界面（`inspiration-data.test.mjs`），品牌类放不进去 |
| https://x.com/Dari_Designs/status/2013232145217568987 | 36 | bloom 面部精华包装（Midjourney + PS + Nano Banana），同上是图片帖；同作者已收 ARMEO |
| https://x.com/disarto_max/status/2045181813425930386 | 31 | Claude 20 分钟做的订阅日历小组件，干净但单薄 |
| https://x.com/creativestefan/status/2025900475736809514 | 31 | Figma Make 做的 AI 输入框微交互，常见 |
| https://x.com/uialexk/status/2078327525307011567 | 31 | 光纤开屏动画，常见 |
| https://x.com/robably__/status/1951874205840199932 | 31 | v0 做的海报档案站，内容多是 Nike、Chanel 等品牌海报 |
| https://x.com/AmirMushich/status/2114437778100691393 | 30 | 点卡片进入 3D 小场景，帖子注明灵感来自 @0xca0a，模型来源不明 |
| https://x.com/piyushxpj/status/2052626131896213667 | 30 | Midjourney + Claude 做的 Codex 创业营报名页，偏活动推广 |
| https://x.com/thebuggeddev/status/2088821495841931576 | 30 | Claude + Tripo 的无人机站，武器概念，配了 Tesla、Uber 等假客户标志 |

## 没收

- amananimates（Sprig 饮料页）：帖子是在推 scrolltide 的提示词和技能，和该账号之前 4 条被拒的原因相同。
- Wuraoladesigns（27）、Tegadesigns（26）：AI 默认样子的社交和约会 App。
- 资源清单、工具官方号（ClaudeDevs、figma、nateparrott 的 Claude Design 发布）、教程和课程，按否决项跳过。

## 检查

- `npm test --prefix website`：250 通过。`npm run build --prefix website` 成功。
- 本机 `node website/server.mjs` 打开首页和 ARMEO 详情页，新卡片排在第一页，封面和详情正常显示。首页脚本预算由 `inspiration-split.test.mjs`（22 KB）和 CI 的 landing 测试（125 KB）把关。

## 维护者决定（2026-12-02，同日后续 PR）

- **AI 标记放开**：设计条目可以带 `ai: true`（作者自己说了用 AI 做的才标），卡片和详情页用视频页同一个徽标，规则写进 `docs/benchmark.md`。这批 8 条都标了；之前加的设计条目里，帖子或笔记写明用 AI 做的也补标：jaimintf（十个方案的 artifact）、gabriell_lab、MSchwaibold、elayadesigns、nono_ai_archive、lexnlin、0xCharlota、aura_uniiiii、blak3shao、MengTo、kevserctk，共 11 条。Ayush Soni 的 Second 帖子只写“documenting the brand”，没说用了 AI，不标。没标、留给维护者看的边界条目：luciebajgart（写了 generated，没说工具）、paper-widgets（附“免费提示词”，没说作品是生成的）、dieegosf（智能体画屏幕，但视频展示的是作者的文档）、benjitaylor（展示的是 Grok 机器人出幻灯片这个功能）。
- **图片帖归类**：品牌、插画、海报、印刷的图片帖挑一张图成一条（`post.photo`），`category` 留 `practice`，标签用设计类型，归在动态设计页的对应类型下。改动只放宽了 `inspiration-data.test.mjs` 的一条断言，分区代码不用改。
- **待审 12 条**：收 bloom（取第 2 张，产品图）和 jameygannon（取第 3 张，云层上的 HURRICANE），两条都带 `ai: true`，中英文笔记按图写，英文标草稿，属性已核对。拒 10 条，原因见收件箱和 `benchmark.json`：evilrabbit_（Vercel 员工展示 v0）、piyushxpj（创业营报名页）按 `promo`；robably__（内容多是别家品牌海报）、AmirMushich（点子注明来自 @0xca0a）按 `not-original`；其余 6 条是质量拒。12 条都以 `labelSource: "owner 2026-12-02 (review band, AI design batch)"` 进了 benchmark。

## 四条边界条目复查（2026-12-02，#395 后续）

维护者要求：重读作者本人的帖子、串和回复，作者明说用 AI 做的才标 `ai: true`，否则不标。Ego Lite（已登录 X）打开四条帖子，往下滚读完回复，只看作者本人的话；必要时打开作者自己贴的链接、搜作者的其它帖子。规则同 `docs/benchmark.md` 的 AI 标记：要说出模型或工具，只给提示词、只是“看起来像”都不算。

| 条目 | 作者原话（证据） | 决定 |
|---|---|---|
| paper-widgets（Sean Galt @seanaiux） | 主帖 “I love minimalistic cards / Free prompt here ↓”；自回复 “Free prompt:” 附 uberdesigner.ai/t/paper-widgets。该页标题行写 “AI UI COMPONENT · A PROMPT FOR CLAUDE, CODEX AND CURSOR”，并写 “Tested: we rebuild every template from its prompt before it goes live”，即上线的这件作品就是用提示词在这些工具里重建出来的。有人问 “How did you made these animations”，作者没回 | **标**。作者自己给的页面点名了工具，并说作品由提示词生成，不只是“附提示词” |
| x-luciebajgart-600400（Lucie Bajgart） | 主帖 “generated these little fellas for a concept…”；回复里有人问是不是水彩风格，作者答 “it's a mix haah no name”；问字体，答 “Seasons mix”。没有任何一条提到模型或工具；`from:LucieBajgart midjourney` 搜不到，`from:LucieBajgart AI` 只出来她给 AI 公司做品牌的帖子 | 不标。“generated” 暗示生成，但没说 AI、没说工具 |
| x-dieegosf-331084（Diego Fernandes） | 主帖（葡语）“我说的设计文档……有了这些，我的智能体在 Paper 里画的屏幕 90% 不用改”；回复说分享了一个 skill 帮人搭这套文档，“在代码里每轮迭代更慢”。视频展示的是这份文档画布（条目笔记写的也是文档） | 不标。AI 用在下游画屏幕，作者没说视频里的文档是 AI 做的 |
| x-benjitaylor-585048（Benji Taylor） | 主帖 “We gave the whole team a Grok Bot that knows our brand. Now anyone can make a great deck in seconds”；自回复说团队做了一个品牌工具，在设计团队定的边界里生成素材，再通过内部 API 接给 Team Bot。条目看的是“聊天里返回文件、展开成幻灯片墙”这个交互 | 不标。幻灯片是机器人产出的，但条目展示的是 X 团队设计的功能本身；作者是 X 设计负责人，展示自家 Grok 功能，按规则也不能因为“产品是 AI”就标 |

`inspiration-sections.test.mjs` 把这四个决定写死了（paper-widgets 必须带，另外三条必须不带）。
