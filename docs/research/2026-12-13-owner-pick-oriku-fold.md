# 主人点名收录：Oriku 的 Fold 识别探索（2026-12-13）

维护者 2026-12-12 发来 <https://x.com/Oriku175/status/2131735821799809209>，说“收录”。按第六到八批的做法（`docs/benchmark.md`、`website/scripts/screening-rubric.mjs`）抓取、打分、写笔记、打标；主人明确要收，所以分数不到 34 也收。

## 帖子

- 作者：Oriku（@Oriku175），2026-12-12 发，抓取时 226 赞。
- 原文（英文）：“Fold® — A space for creative minds to connect. Exploring a visual identity built around fluid gradients, expressive forms, and the beauty of creative collaboration.”
- 媒体：5 张静态图，1080×1350，没有视频或动图。用公开的 syndication 接口取原图看过：
  1. 颗粒渐变满版，中间白色像素字标“fold”；
  2. 落地页：渐变从顶上流下，收成一根细柱，穿过两块圆角浅灰面板；左边“Build creative worlds together”和“Get Early Access”按钮，右边 Create / Share / Discover 三行图标；
  3. 浅灰底上，字标里填渐变；
  4. 渐变球加两道轨道，四个标签 Create / Scale / Share / Discover；
  5. 渐变填在一格格圆里，圆之间留出浅灰的四角星形。
- 原创：作者自己说是在做识别探索，5 张图同一套颜色、颗粒和字体，像是一个人做的。没有转载或合集的迹象。没说是客户项目还是自己的概念。

## 查重

库里、各收件箱、`benchmark.json`、`x-discovery.json` 里都没有这条帖子，也没有 Oriku175 的其他条目。只有第六批的研究记录提过这个作者：当时一条别的帖子因为“作品弱（照片看起来像 AI 出图）”没收（`2026-12-11-design-motion-batch-6.md`）。那是另一条帖子，这次的作品是平面识别，不是照片。

## 打分

和第八批同一套：`rubricBlock` / `answerBlock` / `parseScreening`，设计标准，静图说明（`STILL_INPUT`），调 `claude -p`（只给 Read 权限），输入是前 4 张 X 中等尺寸的图（第八批的惯例，第 5 张没进打分），加作者原话。分数是模型打的，我没有改。

**26/45，低于原创的下限，按规则会被拒。**

| 维度 | 分 | 理由（模型原话的意思） |
|---|---|---|
| 概念 ×2 | 3 | “流动的渐变 = 创作汇流”说得通但松，只有落地页的漏斗切口和“fold”这个名字有关 |
| 工艺 ×2 | 3 | 颗粒和像素字标干净；但轨道图四个标签下面是同一句占位文案“Collaborate and get real feedback.”，落地页是常见的首屏加三行图标 |
| 原创 ×2 | 2 | 紫蓝橙颗粒渐变加像素等宽字是现在很常见的样子；只有渐变从两块面板之间流成细柱这一招是自己的 |
| 延展性 ×1 | 3 | 渐变和像素字用在了封面、落地页、字标、示意图上，但全是屏幕或方图，没有印刷、包装或动态 |
| 一致性 ×1 | 4 | 一套颜色、一种颗粒、一组像素和等宽字、一样的浅灰底 |
| 可学性 ×1 | 3 | 两招可学：把渐变遮进像素字标；把页面切成两块，让渐变从中间流下去 |

我看图的判断和模型一致：作品完成度不低，但样子常见，第 4 张有明显的占位文案。

## 收录

- 条目 `x-oriku175-809209-02`，“Fold identity exploration”，X `social-post`，分区动态设计（practice），标签 Branding，英文标 `translations.en.status: "draft"`。
- 按第 2 张图收（`post.photo: 2`）：落地页的渐变漏斗是模型认为唯一属于作者自己的一招，也最能学。笔记按“想法 / 素材 / 手法”三段写，素材里五张图各一句。
- 收件箱行：`query: "maintainer add (2026-12-13)"`，`decidedBy: "owner"`，`libraryScore` 记 26/45、`band: "reject"`、`below: ["originality"]`，另加 `ownerOverride` 说明是主人点名收、不是过线（和 2026-12-10 basit_designs 那条的写法一样）。
- `decidedBy: "owner"` 让默认的精选排序不把它排到分区中位数以下（`library-rank.mjs`），所以没有另外写进 `owner-picks.json`。

## 打标

`reference-facets.json`，`reviewedBy: "agent"`，按展示的第 2 张图看：

- 作品类型：品牌识别（`brand-identity`）。
- 组件：标志（`logo`）。
- 色调：渐变（`gradient`）。
- 画面：颗粒与肌理（`texture`），渐变上满是颗粒。

拿不准、没打的：

| 维度 | 情况 |
|---|---|
| 浅色 | 第 2 张大约三分之二是浅灰面板，上面三分之一是满版渐变；第 1、5 张几乎全是渐变。按“深浅混杂两个都不打”没打 |
| 风格 | 像素等宽字有一点“技术感”，但整体是柔和的渐变，不像库里其他技术感条目，没打 |
| 行业 | 一个创作者社区产品，词表里没有合适的值（不是设计工具，也不是社交平台），留空 |
| 组件 | 第 2 张有按钮和图标，但这是一套识别，主角是字标和渐变，只打了标志 |
| AI | 帖子没说用了生成模型。颗粒渐变也可能是生成的，但看不出来，按规则不标 `ai` |

## 首页

- 按默认排序（精选），这条在首页的第 148 位左右，在动态设计分区排第 87（共 258 条），**不进中文首页前 30**，也不进英文首页前 30。分数低，但主人点名的条目不会排到分区中位数以下，再加上最新收录的加分，所以在中间。
- 首页单元：中文 15.233 KB（master 15.229），英文 14.001 KB（master 13.999），只多了索引里的一行。笔记没有压。

## 风险

- 分数低（26/45），原创低于下限，是主人点名才收的。
- 第 4 张图四个标签下是同一句占位文案，看详情的人会看到。
- “Fold” 和一个同名的支付应用重名，帖子里还写了“®”。这件作品讲的是创作者社区，和那家公司的识别没有关系，不是戏仿，但名字撞了。
- 没有性暗示、廉价梗、真实影视、中文视频，也不是平台视频。

## 检查

- `npm test --prefix website`：347 个全过（含首页单元 16 KB 预算）。
- `npm run build --prefix website`：通过，预渲染 1083 个路由。
- `PLAYWRIGHT_CHANNEL=chrome npx playwright test -c landing.config.mjs`（含首页脚本 120 KB 预算）：162 个通过，2 个跳过，1 个没过：`inspiration-browsing.spec.mjs` 的详情转场用例（“Transition was skipped”），单独重跑通过。第八批也碰到过同一个用例偶发失败。
- 下载的原图只在临时目录，没有进仓库。
