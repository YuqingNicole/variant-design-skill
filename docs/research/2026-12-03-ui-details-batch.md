# UI 细节素材（2026-12-03）

维护者 2026-12-03：“补充一些 UI 细节”。要的是组件级的手艺：按钮和状态、开关、滑块、输入和表单校验、悬停与按压反馈、加载和骨架、空状态、通知、提示气泡、菜单和命令面板、日期选择、数字格式、设置项、引导、错误页、图标动画。动手前库里这些很薄：设置页 0，仪表盘、更新日志各 2；加载状态（`loader`）4 条，提示气泡、通知各 2 条。

## 做法

- Ego Lite（已登录 X）跑了约 60 个搜索词：按组件（toggle、date picker、command menu、OTP input、tooltip、toast、skeleton、empty state、settings screen、segmented control、number flow 等，带 `filter:videos` 和点赞下限），加上约 12 个设计工程师主页（`from:` 搜索）。中途 X 搜索限流约 15 分钟。
- 库里和各收件箱里出现过的作者（405 个账号）先排除。剩下的挑出约 50 条作者本人发的片段，用 X 嵌入组件的接口取视频，ffmpeg 每条抽 9 帧拼图，逐张看；长帖在 X 上读完全文，入选作者看了主页简介（排查卖模板、课程、策展号）。
- 按 `docs/benchmark.md` 设计标准打分（概念、工艺、原创 ×2，层级、一致、可学习 ×1，满分 45，≥ 34 收，27–33 待审）。分数是我看帧打的，没有跑 `benchmark.mjs`。这批额外看一条：这个细节有没有解决真实的交互问题、能不能学走；只好看、没有用处的扣概念和可学习。
- 只用作者自己的帖子，卡片用 `x-media.json` 的视频地址（RFC-008，仓库不存截图）。

## 收进来的 15 条

全部是 `practice / Interaction`、`social-post`，英文标 `translations.en.status: "draft"`。kvnkld 那条作者写明“built with Claude Code”，带 `ai: true`；其余没有说用 AI，不标。

| 条目 | 细节类型 | 它做了什么、为什么好 | 分 |
|---|---|---|---|
| x-pacocoursey-323202 Paco | 加载 / 骨架 | 一个开关让每个组件按自己的尺寸画出占位，骨架就是组件本身，数据回来布局不跳 | 38 |
| x-obsdmd-239950 Obsidian | 移动端输入 | 1.16 的格式键盘和“Markdown 手柄”：手机上难的是选中、移动、缩进，不是打字，把这些做成键盘位置的方向键面板（产品官方账号发自家更新，同 Linear 更新日志那类） | 38 |
| x-mbarvian-333605 NumberFlow | 数字格式 / 数字动画 | 只滚动变化的那几位，格式交给 `Intl.NumberFormat`；演示里步进器、股价涨跌、滑块读数、点赞数都用上 | 38 |
| x-jordienr-983854 Supabase 日志 | 日期 / 时间范围选择 | 输入框敲“12”给出最近 12 分钟、小时、天三种解释；超出套餐的那项挂 TEAM 标，而不是点了才报错 | 37 |
| x-mitchellh-112947 Ghostty | 输入 / 安全状态 | 终端检测到密码提示，光标变成锁、打开 macOS 安全输入，盾牌图标点开说明原因：状态变了就给标记并原地解释 | 37 |
| x-shadcn-330858 shadcn/ui | 命令面板 | 底栏随选中项改写快捷键：颜色 Enter 复制 OKLCH、⌘C 复制名称；组件 ⌘C 复制安装命令；记住颜色格式和包管理器 | 37 |
| x-dev_ya-738364 Yanis Lebzar | 表单校验 / 验证码 | “来自邮件 204 816”一键填入；错了整排变红并写“还剩 2 次”，重发倒计时不停；对了变绿色 Verified | 36 |
| x-nonzeroexitcode-976190 super-hover | 悬停 | 浏览器滚动时不更新悬停，高亮停在旧行；库每帧检查光标下元素，滚动中悬停预览也跟得上（作者是 Krea 的设计工程师） | 35 |
| x-flornkm-503257 Florian | 上传 / 设置页 | 设置里换头像：外圈刻度转着自动抠背景，进度就在结果位置；再切标签预览印在会员卡上 | 35 |
| x-colmtuite-373562 Colm Tuite | 开关 | 开关底色放进伪元素和圆钮一起平移，颜色不会先于圆钮到位；用开发者工具逐帧演示（作者是 Radix、Base UI 的共同作者） | 35 |
| x-maybepratikk-033684 Pratik | 提示气泡 | 锚点定位加 `position-try-fallbacks: flip-block`，上方放不下自动开到下方，不用 JS 量位置 | 35 |
| x-sebjvidal-512197 Seb Vidal | 设置页 / 颜色选择 | 选主题色时，上方用真实 UIKit 组件拼的应用小样跟着换色，深色模式和动态字体照样生效 | 35 |
| x-0xnichy-651948 nichy | 加载 | 左右对比：等脚本才出画面是一块灰；先用 HTML 画第一帧再交给 React，没有空白。视频先挂海报 | 34 |
| x-kvnkld-109241 Kevin | 空状态 | 没有智能体时，标题后面一排半透明卡片轮流亮起示例，先让人看到填满后的样子；侧栏收成图标条 | 34 |
| x-nicolvsmvrx-483644 Nicolas | 通知 / 提示条 | 通知从顶部长出叠成一串，失败的带“重试”；整串往下拉像口香糖拉长，松手全部收起；弹性、黏度做成可调参数 | 34 |

- 首页卡片的焦点句压成一句（见“首页脚本”），完整的说法在“可以借的点子”（`application`）和这张表里。
- 属性都已核对（`reviewedBy: "agent"`，2026-12-03）。新用到的页面类型：设置 2（flornkm、SebJVidal）、仪表盘 +2、登录注册 +1、编辑器 +1、文档 +1、搜索 +1。
- 收件箱 `x-post-inbox.json` 记了 15 行 published（`query: "hand-curated UI details batch (2026-12-03)"`）。

## 待审（没有发布，等维护者定）

| 帖子 | 分 | 为什么没收 |
|---|---|---|
| https://x.com/mike_matas/status/2020850857819205700 | 40 | LoveFrom 做的电动法拉利内饰：实体旋钮和数字仪表做成一套，工艺极好；但这是整车内饰发布片，不是组件级细节，是否算“UI 细节”请维护者定 |
| https://x.com/jeetnirnejak/status/2085725970720591984 | 36 | 订房日期范围选择：点两天或选“周末”“2 周”快捷项，填充和端点在弹簧上走、颜色慢半拍，切预设像一个东西在动。够线，但和 Supabase 那条同是日期选择，为了类型分散先放这里 |
| https://x.com/samselikoff/status/1848432262075101208 | 34 | 一个能放进按钮、输入框和文字旁的加载圈，尺寸随字号走。够线，但这批加载类已收 3 条（Paco、nichy、flornkm 的抠图进度），先放这里 |
| https://x.com/nandafyi/status/1957854026630074470 | 33 | `hover:not-[:has(:hover)]`：悬停卡片里的“构建失败”标签时，外层卡片不再一起高亮。实用，但画面就是一张普通列表 |
| https://x.com/hobdaydesign/status/1916524953773486312 | 33 | 悬停单词弹出两个替换词，按数字键直接替换。点子好，原型画面很素 |
| https://x.com/renzobianchi_/status/2097400239162351924 | 33 | 液态玻璃导航变形成搜索框和通知列表，时长、缓动、错落都调过；玻璃质感是当下常见样子 |
| https://x.com/avstorm/status/1752624600461009380 | 33 | 没上线的应用图标按下动画：图标抬起、边缘扫过一道光。好看，但只是一个概念 |
| https://x.com/virgil_pana/status/1942817222767878391 | 32 | 为 13 寸笔记本设计的高密度数据表，行展开看详情；问题真实，画面常见 |
| https://x.com/ikramhsakib/status/2122676799633285289 | 32 | 护士站仪表盘的侧栏拖宽、收成图标条；数据是合成的，概念作品 |
| https://x.com/aydahnizzy/status/1977479721358078110 | 32 | 评论面板的搜索图标展开成输入框，带模糊过渡和“无结果”状态；常见 |
| https://x.com/ujjwalagg2603/status/2100464789671870789 | 32 | 下载按钮变成带百分比和剩余秒数的进度条，完成变勾；常见 |
| https://x.com/dejvdesign/status/2041076961162702868 | 32 | 表格里直接点日期弹出带“本周、上季度”快捷项的日历；常见 |
| https://x.com/gem_ray/status/2121378128098734216 | 32 | Claude Code 项目设置页整理（“灰字少了 55%”），是设置页；作者在 Anthropic，展示的是自家产品，画面也很小 |

## 没收

- 质量或范围：trunarla（钢琴密码框，玩笑）、steveschoger（Refactoring UI 书的宣传图，2018）、mehdi_made（验证码，和 dev_ya 那条相比常见）、adriankuleszo（通用旅行应用引导页）、mikekus（404 宇航员，常见）、im_piraatwt（复制按钮，单薄）、x_xclementine（Xcode 复制浮层概念，画面糊）、ydmdv（地球图标动画，主要是宣传片）、joshpuckett（帖子说 toast，片段里是一张翻转的优惠券）、karrisaarinen（Linear 智能体面板展开，太小）。
- 同一作者只收一条：kvnkld 的推理强度滑块、pacocoursey 的字数上限光标（Caret № 1）没收。
- 策展号和转发：insporadesign、bestdesignsonx、designspells_、60fpsdesign、CollectUI、steventey 转述别人作品、guanmo_ai 合集，按 `not-original` 跳过；工具清单、提示词帖按 `promo` 跳过。
- MananTank_、juli_fella 的变形提示气泡抽了帧但没有细看：提示气泡已收 maybepratikk。

## 合集

重数后已核对的组件：`loader` 7、`input` 21、`tooltip` 5、`notification` 3、`toggle` 16、`dropdown` 7、`calendar` 2；页面类型 `settings` 2。

新开 2 个合集（`website/src/collections.ts`），中英导语是代理写的，英文照旧标草稿：

| 合集 | 条件 | 已核对 |
|---|---|---|
| loading-states 加载状态 | 组件 loader | 7 |
| form-inputs 输入与表单 | 组件 input | 21 |

`npm run build --prefix website` 报 24 个公开合集。`toggle`、`button`、`tabs`、`chart`、`list` 也早已过 6，可以按同样规则开（开关、按钮、标签页、图表），这次没开，等维护者说要不要。提示气泡差 1 条，通知差 3 条。

## 首页脚本

- 15 条都排在首页第一页。按原来的焦点句长度，本机首页拆分线 zh 23.65 KB，CI 约 24.0，压在 24 KB 线上；把 15 条焦点句压成一句后本机 zh 22.97 KB（CI 约 23.3），en 21.85 KB。没有动线。
- Playwright 首页 125 KB 预算在 landing 套件里通过。

## 测试改动

交互类视频这批之后有 68 条，超过两页（每页 30）。landing 套件里有两处只按一次“加载更多”就找卡片：交互类的羊视频、视频页的 YouTube 卡片。`pressLoadMore` 加了 `{ all: true }`，按到所有卡片都挂上为止；只按一次的那处（第 1416 行，数 60 张）不变。

## 检查

- `npm test --prefix website`：250 通过。`npm run build --prefix website` 成功，24 个公开合集。
- landing 套件（`PLAYWRIGHT_CHANNEL=chrome npx playwright test -c landing.config.mjs`）：126 通过。
- `x-media.mjs` 给 15 条都取到了视频记录。

## 维护者拍板（2026-12-03）

- **收 3 条**：mike_matas（LoveFrom 电动法拉利内饰，40）、jeetnirnejak（订房日期范围选择，36）、samselikoff（通用加载圈，34）。都是 `practice / Interaction`、`social-post`，英文标草稿；中英说明是看 12 帧拼图写的，`x-media.json` 取到了视频，属性已核对（`reviewedBy: "agent"`）。
  - `x-mike_matas-205700`：出行、`3d`（整段是渲染片），组件 按钮、图表、小组件，深色、高端、三维渲染。帖子说是 LoveFrom 设计，`designer` 记 LoveFrom。不进任何 UI 合集。
  - `x-jeetnirnejak-591984`：出行、网页应用，组件 日历、输入、按钮，技法 微交互、转场。进“输入与表单”“微交互”。
  - `x-samselikoff-101208`：开发者工具、网页应用，组件 加载、按钮、输入，技法 加载过程。进“加载状态”“输入与表单”。
- **拒 10 条**：上面待审表里其余 10 条，理由同表，都是质量拒、不带否决。收件箱记 `rejected`，`decidedBy: "owner"`。
- 13 条都进 `benchmark.json`，`labelStatus: "confirmed"`、`labelSource: "owner 2026-12-03 (review band, UI details batch)"`。
