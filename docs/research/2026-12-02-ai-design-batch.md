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
