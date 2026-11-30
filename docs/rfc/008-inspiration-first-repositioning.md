# RFC-008 · 改定位：以设计灵感为主

- 状态：已接受。P1（定位和信息结构）已实施（2026-11-03）。P2 已实现并通过本地回归，截图待维护者审阅；P3 已实现并通过本地验证，待 PR/预览审核。P4（分类页）已在本地验证。
- 日期：2026-11-03。
- 关联：
  - RFC-003（参考库验证闭环）、RFC-004（首页第一屏，本文取代它的首页结构）、RFC-005（多语言地址）；
  - `docs/design-system.md`；
  - `references/workflow/adjective-translation.md`（P2 用它把"审美上升"拆成可检查的项）。
- 范围：`website/` 的定位、首页、导航、页面地址和预渲染。技能本身不在范围内。

## 1. 决定

维护者 2026-11-03 要求"把定位改成 recent.design 那样，然后交互和审美再上升一大截"。四个选择由维护者确定：

| 问题 | 决定 |
|---|---|
| 首页首屏 | 一行短主张，下面紧跟作品流 |
| Variant Design 技能放哪 | 降为"资源"里的一项；文档、价格、关于、更新记录、实验室在技能入口和页脚里 |
| 作品图片从哪来 | 守住授权：继续只用官方嵌入、作者授权的截图和自己画的分析卡，另加投稿和授权流程 |
| 一句话定位 | "互联网上最好的设计灵感" / "The best design inspiration on the internet" |

### 和 recent.design 的区别

参考的是公开页面的定位和信息结构，不复制它的界面、文案细节或素材。

- **相同的部分：**
  - 图先行的作品流；
  - 导航分"浏览"和"资源"；
  - 技能是资源中的一项；
  - 有赞助页。
- **我们保留的区别：**
  - 每条附出处、核对日期和我们写的笔记（研究什么、用在哪里）；
  - 有 A/B/C 案例；
  - 不转载未经授权的作品图片。
- **定位语：** 和对方几乎一样，这是维护者知情后的选择。副标题用我们的区别（每条都附出处和笔记）来补足。

## 2. P1：定位和信息结构（已实施）

| 地址 | 之前 | 之后 |
|---|---|---|
| `/` | 设计导航首页：主张、展示卡、案例切换、Best practice 架子、目录 | 灵感作品流。标题是定位语，下面一句说明和数量，之后是筛选栏和网格 |
| `/inspiration` | 灵感参考页 | 301 到 `/`（`/en/inspiration` 到 `/en`），查询参数保留 |
| `/inspiration/<id>` | 参考详情 | 不变 |
| `/cases` | 无 | A/B/C 案例列表（原首页的 `#works`）。`/c/*` 的"全部"和 `/d/*` 的面包屑都指向这里 |
| `/showcase` | 301 到 `/` | 301 到 `/cases` |
| `/skills` | 技能列表 | 不变。`SoftwareSourceCode` 结构化数据从首页移到这里 |

### 导航

- 页头分两组，中间用细竖线隔开：
  - 浏览：灵感 · 动效视频 · 案例
  - 资源：技能 · 指南 · 投稿
- 页脚分四组：
  - 浏览；
  - 资源；
  - Variant Design 技能：安装使用、关于技能、价格、更新记录、实验室；
  - 本站：赞助、GitHub。
- 价格、文档、关于不再出现在页头。

### 删掉的内容

- `HomeNavigation.tsx` 和 `HomeCase.tsx`。
- 首页的展示卡、案例切换和 Best practice 架子，因为作品流已经包含这些内容。
- `home.css` 先保留，赞助页还在用 `.home-actions`。

### 机器可读

- 首页标题和描述改为新定位，结构化数据只有 `WebSite`。
- `llms.txt` 的开头改为"设计灵感站，同时发布 variant-design 技能"。

## 3. P2：交互和审美（本地验证通过，待截图审阅）

"上升一大截"按 `adjective-translation.md` 拆成可以检查的项，每项都要有改动前后的证据。

### 浏览

- 网站和 X 动效合成一条作品流，默认按收录时间排序。分类仍可筛选，并写进地址。
- 卡片只露图片。名称、出处和作者头像在悬停或聚焦时出现；触屏上常驻一行。
- 视频在可见时静音循环。减少动效时只显示封面。

### 打开

- 从卡片到详情用共享元素过渡（View Transitions）。
- 详情支持 ←/→ 切换和 Esc 关闭，关闭后回到原来的滚动位置。

### 视觉

- 作品流去掉卡片边框和底色块，靠间距分组。
- 1440 宽度下首屏至少露出两行作品。
- 计数预算：字号 ≤ 7、文字颜色 ≤ 5、圆角 ≤ 3，用 `scripts/style-budget.mjs` 在 1440 和 390 两个宽度都要量。

### 验收

- Playwright 覆盖：键盘切换、过渡在减少动效时关闭、滚动位置恢复。
- 截图对比：320 / 390 / 1440，中英文。
- 计数报告。

## 4. P3：投稿和授权（本地验证，待审阅）

图先行需要更多真实图片。来源只有两种：

- 作者授权：投稿表单收图片或视频、作者署名、授权范围和撤下方式，进入人工审核；
- 官方嵌入。

授权作品在卡片上标"作者授权"，和"仅链接"区分。现有 `/submit` 的规则沿用，需要补的是收图片的流程和存放方式。存放方式要单独评估：仓库体积、Vercel Blob，或者作者自己托管的地址。

## 5. 不做的

- 不截取未经授权的网站截图，也不下载 recent.design 的素材。
- 不复制 recent.design 的页面结构细节，包括卡片样式和文案。
- 不改技能本身的行为。


## 6. P2 实施记录（2026-11-04）

- 文档编号从 006 调整为 008，避免与已合并的产品架构 RFC-006 冲突。
- 历史 `addedAt` 来自条目首次出现的 Git 提交时间，不把观察日期或 X 发帖日期冒充收录时间。
- 分类、专题、搜索、排序和已有追踪参数保存在 URL；默认按收录时间，另保留编辑顺序、核对时间和名称排序。
- 浏览器回归使用自行生成的 64×40、2 秒纯色视频，不下载 X 视频，验证实际播放/暂停和偏好切换；图片与第三方嵌入在回归中隔离，真实来源画面通过 Ego 浏览器另行查看。
- 原理核对：[Chrome View Transitions 指南](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/same-document-transitions) 的名称唯一要求；[Chrome dialog 滚动指南](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/prevent-page-scroll-under-modal-dialog) 的 dialog/backdrop 滚动隔离。实际本地浏览器结果见执行记录，文档本身不作为跨浏览器支持证明。
- 本地证据和剩余 gate 见 `docs/research/2026-11-04-backlog-execution.md` 与 `2026-11-04-inspiration-budget.json`。尚未部署或宣称生产验收。


## 7. P3 实施记录（2026-11-04）

- 存放方案比较见 `docs/research/2026-11-04-submission-intake.md`。选择作者提供的 HTTPS 地址；作者也可在 GitHub 投稿编辑器上传本地图片/视频，把生成地址填回表单。本站不新增云上传、Blob 账户或媒体仓库。
- `/submit` 双语表单准备可读投稿正文与可下载草稿；未发送状态明确。作者自己在 GitHub 粘贴、检查并提交，自动化不代发。
- `website/src/authorized-references.json` 是经人工核对后登记的来源；当前为空，没有编造许可。`review` 只准备候选，`admit` 要求授权证据、审核者/日期、署名、媒体和翻译状态，写前备份并拒绝冲突/符号链接。
- 卡片、详情和参考包区分作者授权与仅链接，授权只包含本站作品流及详情展示。未审英文标 draft，生产不发布对应语言的页面和索引。
- `withdraw` 将当前登记替换为只含稳定 ID、名称、日期、原因的撤下记录。客户端和预渲染同源；详情 noindex、无媒体，不进作品流和 sitemap。旧的私人笔记保留在本地并标为不可用，不再进入参考指令。旧提交、缓存和已下载文件无法远程收回。
- 维护者操作见 `website/SUBMISSIONS.md`；测试、截图及剩余审核门槛见执行记录。没有真实投稿者测试或生产上线的声明。

## 8. P4 分类页（2026-11-08，本地验证通过）

维护者要求“补全分类，每个 tab 都是全新的页面，没有重复”。此前的 tab 是同一页上的 `?category=` 过滤，而且“动效”是“Best practice”的子集，同一条会出现在两个 tab。

- **互不重叠的分类**：一条参考只属于一个分类，由已有的 `category` 和 `tag` 推出，记录本身不改（`website/src/inspiration-sections.ts`）。
  - `landing` 和 `practice` 里标签为 Web 或没有对应分类的 → 网站（Web）；
  - `product`、`flow` → 产品界面（Interface）；
  - `practice` 按标签：Interaction → 交互，Motion → 动效，Branding 或 Brand → 品牌；Illustration → 插画，Poster 或 Posters → 海报，Print → 印刷。
- **每个分类一个地址**：`/browse/<分类>`（`/en/browse/<分类>`），有自己的标题、描述、`canonical`、`hreflang`、预渲染正文和 sitemap 条目。首页 `/` 仍是“全部”，是各分类的合集。
- **空分类不显示**：插画、海报、印刷现在没有内容，没有 tab 也没有页面；第一条带对应标签的参考收录后，tab 和页面在下次构建时自动出现。`/browse/<空分类>` 回到首页。
- **旧链接**：`/?category=landing|product|flow|motion|practice` 由前端改写为新地址（`practice` 回首页）；`/inspiration/<id>?category=x` 改写为 `?in=<分类>`。没有加 Vercel 的 301，原因是没法在本地验证它对查询参数的处理。
- **详情页**：从分类页打开的详情带 `?in=<分类>`，关闭和方向键都留在该分类内。
- **投稿的分类**：作者投稿的 `category` 仍只有 `landing`、`product`、`flow`、`practice` 四个值；要进入交互、动效、品牌等分类，靠 `tag`（见上）。投稿表单没有改。
- **回归**：`website/scripts/inspiration-sections.test.mjs`（划分唯一、映射规则、空分类、各页元数据不同）；`tests/landing.spec.mjs` 两个新用例（各 tab 的引用互不重复且合起来等于首页、旧链接和空分类）。

### 视频页的分类和 AI 标记（2026-11-28 修订，维护者批准）

> 2026-11-30 视频页改为只收 AI 作品，下面这套按做法的六类已被按形式的四类取代，见本节末尾「只收 AI 之后」。这里保留当时的定义作记录。

视频页（`/browse/videos`）按「怎么做出来的」分类，一条只有一个 `tag`。原来的六类里「幽默」是语气，不是做法，库里 20 条没有一条落进去；「实拍脑洞」也是空的；而游戏和引擎场景被分到了「代码与生成」和「动画短片」两处。修订后：

- **去掉 Humor**：好笑的视频按它的做法归类，拍出来的段子归实拍。旧记录如果还带 `Humor`，`inspiration-sections.ts` 把它当作实拍，不会掉进动态设计。
- **新增 Real-time（游戏与实时）**：游戏、引擎或浏览器里搭的世界。
- **保留 Live action（实拍脑洞）**：做法本身成立，只是还没收到；空分类不显示筛选项，留着不占地方。

判断按下面的顺序走，第一条符合的就是答案（筛选提示词 `website/scripts/x-publish.mjs` 的 `TAG_GUIDE` 写的是同一套，YouTube 共用）：

1. **VFX（特效合成）**：主角是一个效果（爆炸、传送门、黑洞、世界碎裂），合成进实拍画面或在引擎里做成效果都算。例：斑马线升成云上台阶；两艘飞船在地球上空相撞。
2. **Craft（定格与手作）**：画面里的东西是真的用手做出来的：黏土、纸、毛毡、玩具定格，拼贴、木偶、服装、模型。只是看起来像手作、其实是渲染或 AI 生成的不算。例：积木人吃曲奇；50 张月亮照片的定格。
3. **Generative（代码与生成）**：画面由规则算出来（shader、物理或流体模拟、程序化或无尽世界），而且这个系统本身就是看点。例：沙地实时模拟里的皮卡撞车；活在立方体里的人工生态。
4. **Real-time（游戏与实时）**：游戏，或在游戏引擎、浏览器里搭出来的世界（Unreal、Unity、Godot、Roblox、three.js），作为一个让人玩、走或飞过去的地方来展示，而不是作为效果或模拟。例：在 VRChat 世界里用炸药炸坝；为颠勺炒饭做的 VRChat 世界。
5. **Animation（动画短片）**：逐帧或关键帧做的动画短片，2D、3D、手绘都算，AI 生成的动画短片也在这里。例：手绘 D&D 短片；作者自己的角色 Mini Mizumiya 的短片；AI 毛毡海盗短片。（2026-11-29 维护者撤下 11 条技术演示、测试、游戏或工具展示和工具推广，原来用它们举的例子换成了还在库里的条目。）
6. **Live action（实拍脑洞）**：拍真人、动物或场景，点子发生在镜头前（错位透视、机内技巧、表演、拍出来的段子），效果、动画或手作都不是看点。

**AI 标记**：和分类分开，是一个是或否。帖子正文或画面表明生成式 AI 做了你看到的东西的主要部分（画面或素材、角色、贴图或模型，或渲染场景的代码，例如「made with AI」、附了提示词、点名图像或视频模型、「Opus 写的」），条目就带 `"ai": true`，卡片左上角显示一个小的「AI」，详情的标签行写「AI 参与制作 / Made with AI」。用了 AI 不是拒收理由，其他规则照旧。

同一次修订撤下两条同人作品（Charlie and Lola 纸片翻拍、The Binding of Isaac 黏土短片，违反 2026-11-26 的同人规则），逐条前后对照见 `docs/research/2026-11-28-videos-tag-review.md`。回归：`website/scripts/inspiration-sections.test.mjs`（分类映射、库里视频条目都用现行分类、AI 标记只在视频上）、`x-publish.test.mjs` 和 `youtube-publish.test.mjs`（规则顺序和例子、`ai` 必填）、`tests/landing.spec.mjs`（视频页筛选、AI 角标和详情标签）。

**视频页只收 AI 创意视频（2026-11-30，维护者决定）**：视频页的范围从「有趣的创意视频」收窄为「AI 创意视频」。库里 27 条视频里，7 条带 `"ai": true` 的留下（AI 毛毡海盗、Nice Shower、Come Find Me、外星人搭讪、JAILBIRD、Marcel、Ziela）；另外 20 条逐条重看了帖子正文、画面和筛选记录，都没有 AI 参与的迹象，全部删掉（条目、`x-media.json` 和 `reference-facets.json` 的记录；收件箱那行改 `rejected`，原因 `Videos tab is AI creative only (owner 2026-11-30)`）。它们不进 `benchmark.json` 当拒，见 `docs/benchmark.md`。删完以后 7 条都是动画短片，其他五类没有内容，按空分类规则不显示筛选项；上面分类规则里举的例子多数已不在库里，规则本身不变。X 作者名单不动。发现和筛选当天也改成只收 AI，见下面「只收 AI 之后」；这 20 位作者移进了 X 作者名单的 `declined`，不会再被作者搜索搜到。

**收录门槛（2026-11-28，维护者批准）**：视频页和网站的筛选按素材识别标准逐项打分，收、待审、拒由代码按加权分定，待审的不自动上线。维度、门槛、否决清单、待审处理和测试集见 `docs/benchmark.md`。

### 只收 AI 之后：范围门、分类和发现（2026-11-30，维护者预先批准）

**范围门**：视频筛选（`x-publish.mjs`、`youtube-publish.mjs`，共用 `screening-rubric.mjs`）每条都让模型答 `ai`。判断依据是帖子正文、标题或描述、画面里能看出生成式 AI 做了画面的主要部分（素材、角色或动画），例如「made with AI」「AI short film」、#aifilm、点名 Sora、Veo、Kling、Runway、Midjourney、Pika、Hailuo、Seedance 等模型，或画面里有模型水印。只是“看起来像”不算证据：做得很精的 CG、定格或动画，没有这些迹象就是 `false`；AI 写的渲染代码也不算。答 `false` 的由代码直接按 `out-of-scope` 拒，不看分数（`RUBRICS.video.aiOnly`），所以人做的好作品是“范围外”而不是“质量不够”。原来对 AI 作品的要求不变：看得出人的选择（分镜、剪辑、风格），否则最多待审；AI 瑕疵扣 `craft`；模型或工具展示、模型对比、赞助或创作者计划帖、卖提示词或“评论领提示词”、教程和工作流拆解按 `promo` 拒；成片里写明用了哪些模型不算推广。收的条目一律写 `"ai": true`。打分维度和权重不变，细节见 `docs/benchmark.md`。

**分类**：AI 作品的做法都一样，按做法分会把所有条目都放进「动画短片」，原来的定格与手作、代码与生成、游戏与实时、实拍脑洞对 AI 作品没有意义。改为按形式分四类，判断顺序同样是第一条符合的为准（`TAG_GUIDE`）：

1. **Music video（音乐短片）**：跟着一首歌做的，通常是作者自己的歌，剪辑跟着音乐走。
2. **VFX（特效合成）**：作者自己拍的实拍素材里合成了 AI 生成的效果、生物或变形，实拍是底子。
3. **Live-action style（真人风格）**：全部生成，但看起来像实拍：写实的人、动物、场景。例：鸡眼里的监狱；把厨房越收拾越乱的猫。
4. **Animation（动画短片）**：全部生成，动画的样子：3D 卡通、2D 或动漫、黏土、毛毡或定格质感。例：毛毡海盗和大章鱼；作者自己的阿姨宇宙里的果冻脸浴室。

「喜剧」不设分类：它是语气，2026-11-28 去掉 Humor 也是这个理由；而且库里的 AI 短片大多是搞笑的，设了也几乎装下所有条目，起不到筛选作用。旧分类（Craft、Generative、Real-time、Live action、Humor）的记录如果再出现，`inspiration-sections.ts` 把它们归进最接近的新类，不会掉进动态设计。库里现在 7 条都标 Animation，其中几条写实风格的（Marcel、JAILBIRD 等）是否改成 Live-action style 要看过视频再定，这次没改。

**发现**：X 的关键词组改成找作者自己发的 AI 短片（"ai short film"、"made with" + 模型名 + short film/episode、#aifilm/#aishortfilm、"ai music video"/"ai skit"/"ai series"），共用排除词换成 AI 圈的噪音（`-vs -prompt -tutorial -#ad -sponsored -#dreaminacpp -masterpiece -"early access" -workflow -fanmade` 等）；正文预过滤不再因为点名模型版本就跳过（成片署名里常写“Seedance 2.5”），改为跳过模型展示和对比、“Prompt in CS👇”这类提示词引流、过程帖、创作者计划标签和“this video is literally a masterpiece, made with seedance”模板。作者名单重建：保留库里 AI 条目的作者（Nexoxh、niceaunties），新加 8 位在 Ego Lite 里看过近期视频的 AI 创作者；原来 38 位做人手作品的作者移进 `declined`，写明范围外。YouTube 的关键词也换成 AI 短片。名单和过程见 `docs/x-discovery.md`。
