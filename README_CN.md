# variant-design（中文版）

**[English](./README.md)** | 中文

[![skills.sh installs](https://skills.sh/b/YuqingNicole/variant-design-skill)](https://skills.sh/YuqingNicole/variant-design-skill) [![License: MIT](https://img.shields.io/badge/license-MIT-2a6f4e)](LICENSE)

**给一份需求，在你自己的项目里得到三个完整的设计方向。** 免费的 Agent 技能，用于 Claude Code、Codex 和其他本地编码 Agent。

| 你想做的 | 技能会做的 |
|---|---|
| 看几种可能 | 做出 A、B、C 三个能运行的版本。每版有一个主要变化，并写明得到什么、放弃什么 |
| 比较 | 三版并排打开，给出推荐，由你决定 |
| 只改一部分 | 只动你说的那一块，改之前先存快照，可以撤回 |
| 从真实作品出发 | 查[设计参考](https://variantdesign.xyz/zh)，写明出处和我们核对的日期 |
| 用到项目里 | 把你选定的那一版接入项目，并留好回滚的办法 |

## 安装

需要 Node.js 22 或以上。在你的项目里运行：

```bash
npx skills add YuqingNicole/variant-design-skill
```

或者安装 Claude Code 插件，它会同时接上灵感库：

```bash
claude plugin marketplace add YuqingNicole/variant-design-skill
claude plugin install variant-design@variant-design
```

装好后新开一个 Agent 会话。Codex、Cursor、装到所有项目以及更新方法，见[更多安装方式](#更多安装方式)或[安装指南](https://variantdesign.xyz/zh/docs/install)。

## 可以这样说

- “给这个定价页做三个方向，保留我们的品牌。”
- “站在第一次来的访客角度对比 A、B、C，哪个合适，为什么？”
- “只改 B 的首屏：标题短一点，安静一点，其他不动。”
- “找两个把套餐对比讲清楚的真实定价页，附上出处。”
- “选 B，接入项目，留好回滚的办法。”

**只想查参考？** 连接免费、只读的 MCP：`https://variantdesign.xyz/api/mcp`，不用账号，见[添加方法](#用-mcp-查灵感库)。

---

## 示例输出

同一个提示词生成三个变体——每个都像来自不同工作室：

| A — 编辑/杂志 | B — 暗色仪表盘 | C — SaaS 落地页 |
|---|---|---|
| ![Editorial](assets/sample-A-editorial.png) | ![Dashboard](assets/sample-B-dashboard.png) | ![SaaS](assets/sample-C-saas.png) |

---

## 功能概览

开源的 Agent 技能，用于 Codex 和 Claude Code：把一份设计需求变成你项目里三个完整、可比较的方向（A/B/C），支持局部修改、快照撤回，接入后也能回滚。

三个方向的任务、数据和功能相同，各自说明优化了什么、放弃了什么。修改前先保存快照，不会覆盖你还没看过的改动。

### 生成模式（默认）

1. **场景检测** — 仪表盘、SaaS 落地页、编辑/杂志、电商、移动应用、创意工具、教育、作品集、餐饮美食、时尚生活
2. **加载设计系统参考** — 排版、色彩理论（OKLCH）、空间设计、动效、微交互、交互、响应式、UX 文案
3. **生成 3 个差异化变体** — 每个体现不同产品取舍并包含可用的任务控件；品牌锁定时保留视觉 tokens
4. **机械 + 视觉质量门** — 扫描生成代码；检查记录的三个方向各不相同、有推荐但没有替你选定、没有越出品牌锁定或已确认的设计系统（包括间距和字号刻度）（`scripts/delivery-check.mjs`）；再检查渲染结果中的常见 AI 审美特征
5. **输出可交互代码** — 上下文感知输出：检测到 React 项目（package.json 含 react 依赖）时自动生成 `.tsx` 组件；否则生成零依赖交互式 HTML。真实内容，没有占位文本
6. **提供迭代操作** — 推到极致、精修、批评、换风格、重混色彩、重排布局、添加动效、戏剧化、使其可交互

### UX Review 模式

基于 Nielsen Norman Group 研究的全面可用性评估——13 个专项参考库，覆盖从启发式原则到转化率设计。

1. **启发式评估** — 对照 Nielsen 10 条启发式原则走查流程，每条违规按严重程度评级（1=表面问题 到 4=发布阻断）
2. **认知负荷分析** — 定位多余复杂度的来源，给出精简建议
3. **心智模型诊断** — 找出用户预期与系统实际行为的不匹配点
4. **可供性审查** — 标记看起来可交互但实际不能点的元素（反之亦然）
5. **格式塔检查** — 验证邻近性、相似性等视觉分组信号是否与设计意图一致
6. **暗黑模式扫描** — 识别操控性交互模式（羞辱确认、套牢模式、隐藏费用）
7. **信息架构审查** — 导航标签、层级深度、搜索设计、卡片分类验证
8. **无障碍审查** — WCAG 2.1 AA 合规性、键盘导航、ARIA 模式、色彩对比度
9. **移动端交互审查** — 触摸目标尺寸、拇指区域、手势冲突、iOS/Android 规范差异
10. **引导流程审查** — 首次使用体验、Aha moment 路径、空状态设计、激活漏斗
11. **数据可视化审查** — 图表类型选择、色彩编码、Dashboard 信息密度
12. **设计令牌审查** — Token 分层架构、命名规范、主题与暗色模式实现
13. **转化设计审查** — 信任信号、CTA 文案、定价页面结构、表单摩擦点

```
ux review              → 当前设计的完整启发式评估
review this design     → 走查流程，按严重程度标记违规点
cognitive load         → 分析是什么让这个界面感觉复杂
mental models          → 诊断用户为什么在这里感到困惑
affordances            → 这看起来可点击 / 可拖拽 / 可交互吗？
dark patterns          → 交互模式的伦理审查
navigation             → 信息架构与导航可用性审查
accessibility / a11y   → WCAG 合规性与无障碍设计审查
mobile gestures        → 移动端交互规范审查
onboarding             → 首次使用体验与激活流程审查
chart / data viz       → 数据可视化选型与设计审查
design tokens          → Token 架构与主题设计审查
conversion / CTA       → 转化设计与信任信号审查
design critique        → 如何给设计提有效反馈
user research          → 如何规划用户测试和研究方法
```

### 分析模式（已有网站）

1. **扫描现有代码** — 读取 HTML、CSS、JSX、Vue、Svelte 文件中的设计 token
2. **提取设计原语** — 颜色、字体、间距、组件、过渡、断点
3. **检测不一致性** — 近似重复颜色、偏离网格间距、缺失悬浮状态、对比度不足、字体比例问题
4. **生成风格报告** — 带评分的审计报告，含严重程度和优先修复清单
5. **生成 token 文件** — 将散落的硬编码值整合为 CSS 自定义属性
6. **生成风格匹配页面** — 新页面精确遵循你现有的设计系统
7. **生成迁移计划** — 分阶段整合不一致代码库的清单

```
audit                    → 完整风格一致性报告
tokens                   → 从现有 CSS 提取 token
match                    → 生成匹配现有风格的新页面
new page pricing         → 添加遵循当前设计的 /pricing 页面
migrate                  → 分阶段 token 整合计划
compare old new          → 现有页面 vs 重新设计的并排对比
```

---

## 更多安装方式

必须安装**完整仓库**，将 `SKILL.md`、`skills/`、`references/`、`scripts/`、`assets/` 和 `VERSION` 保持在同一目录。只复制 `SKILL.md` 不足以运行：入口还依赖子技能和脚本。

Codex 可克隆到技能目录（如果配置了其他技能根目录，使用实际路径）：

```bash
git clone https://github.com/YuqingNicole/variant-design-skill.git ~/.codex/skills/variant-design
```

也可以用 [skills CLI](https://github.com/vercel-labs/skills) 安装到当前项目，同时支持 Claude Code、Codex 和 Cursor。它会把完整仓库复制到 `.agents/skills/variant-design`，并为 Claude Code 建立链接（已在 skills 1.13.1 上验证）。Codex 和 Cursor 直接读取这个文件夹：

```bash
npx skills add YuqingNicole/variant-design-skill -a claude-code -a codex -a cursor
```

除非设置 `DISABLE_TELEMETRY=1`，skills CLI 会把安装次数上报给 skills.sh。

Claude Code 也可以通过本仓库的插件市场安装（已在 Claude Code 2.1.354 上验证）。在会话里输入 `/plugin marketplace add YuqingNicole/variant-design-skill`，效果和第一行相同：

```bash
claude plugin marketplace add YuqingNicole/variant-design-skill
claude plugin install variant-design@variant-design
```

插件从完整目录里加载两个技能：`variant-design:variant-design` 和较小的 `variant-design:variant-references`，同时接上免费的[灵感库 MCP](#用-mcp-查灵感库)，名字是 `variant-library`（已在 Claude Code 2.1.354 上验证）。只要技能、不要这个服务：在 `/mcp` 里关掉 `variant-library`。

Cursor：`.cursor-plugin/marketplace.json` 把同一个技能和服务写成插件。它按 Cursor 公开的格式编写，还没有在 Cursor 里实际安装过。在那之前，用上面的 `npx skills add`，或者克隆到 `~/.cursor/skills/variant-design`。

### 只装找参考的技能

`variant-references` 只做一件事：找设计参考，并写明出处。它不改文件，也不需要 Node.js。**主技能已经包含它**，只有不想要其他功能时才需要单独安装。用 skills CLI 安装时，还要接上它所查的[灵感库 MCP](#用-mcp-查灵感库)；Claude Code 插件会自动接上：

```bash
npx skills add YuqingNicole/variant-design-skill --skill variant-references
```

```bash
claude plugin marketplace add YuqingNicole/variant-design-skill
claude plugin install variant-references@variant-design
```

克隆或完整安装之后，Codex 会列出两个技能。在主技能旁边再装一次小技能，只会让它在列表里出现两次。

**把本仓库作为插件市场添加到 Codex，两个插件选哪个都只会装上小技能和灵感库服务，不会装上主技能**（已在 Codex 0.153.4 和 0.180.0 上验证）。在 Codex 里用主技能，请按上面的方法克隆，或者用 `npx skills add`。

### 其他 Agent 和更新

不装技能、只想查灵感库：添加免费的[远程 MCP](#用-mcp-查灵感库)，地址是 `https://variantdesign.xyz/api/mcp`。

DeepSeek Harness（`dsh`）：克隆到 `~/.agents/skills/variant-design`。dsh 也读取项目里的 `.agents/skills`，所以上面的 `npx skills add` 项目级安装同样可用。两种方式都已在 dsh 0.2.0-rc.2 上验证，当时技能列表里只有一个 `variant-design`。1.12.0 加入 `variant-references` 之后还没有重新验证，列表里可能会多出它。

```bash
git clone https://github.com/YuqingNicole/variant-design-skill.git ~/.agents/skills/variant-design
```

Claude Code 或其他本地 agent 同样需要完整目录；可以安装到对应技能位置，也可以克隆到工作区后让 agent 读取入口的绝对路径。Hermes/OpenClaw 的 `AGENTS.md` 应指向已安装的入口，而非粘贴入口文本。脚本需要文件访问权限和 Node.js。

想让 Agent 自己装：让它读 https://variantdesign.xyz/install/agent.md 。它会先问装在哪里，检查 Git 和 Node.js 22 或以上，再说明哪些验证过、哪些没有。

网页 Project 或 API 集成需要通过环境的文件检索和执行能力提供引用目录，仅粘贴提示词不能提供预览服务器和快照功能。

可选更新检查最多每 24 小时运行一次，只提示可用发布，不自动更新。更新方法：Git 克隆安装运行 `git -C <安装路径> pull --ff-only`，用 `npx skills` 安装的运行 `npx skills update variant-design`，Claude Code 插件先运行 `claude plugin marketplace update variant-design`，再运行 `claude plugin update variant-design@variant-design`。更新不影响项目里 `variant-output/` 的历史。

## 生成 → 比较 → 选择 → 局部迭代 → 导出

- 三版保留相同核心任务、数据和必要功能。每版说明**优化什么、牺牲什么、适合什么场景**，并给出有理由的推荐。每版有名字和一个主要变化（层级、布局、字体、用色、密度或结构），三版各不相同。
- 三版刚生成时只做轻检查：记录齐全、页面能打开、锁定的品牌没变、手机宽度不横向滚动。严格质量检查和浏览器里的实际操作（交互、键盘、减少动效）留给你选定或接入的那一版。比较页会写明哪些还没检查，见[两档检查](references/workflow/quality-baseline.md#two-depths)。
- 默认打开比较页，先展示预览，方案说明可展开查看。React 输出自动挂载三版，提供独立预览地址；项目类型检查必须覆盖生成文件。框架特有依赖使用原生隔离预览入口。
- 预览收据用于保护比较页、挂载和静态文件的重建与清理。已有的无归属文件、你后来的修改都会保留；原生适配器须在写入前登记尚不存在的路径。见[安全清理预览](references/workflow/preview.md#own-and-clean-native-adapters)。
- 验证证据和接入计划也跟踪已支持的传递源码、CSS/资源和编译输入。共享依赖变化后须重验或准备新计划；无法解析的覆盖范围保持未验证。见[覆盖范围与项目事实](references/workflow/artifact-verification.md)。
- `B vary subtle — hero` 只修改 B，不自动选定；`pick B` 才选为胜者，并从 B 提炼出完整的设计系统（色板与字体层级、间距、圆角、阴影、动效，以及 B 用到的每个组件的全部状态）、预览和使用规则（`DESIGN.md`），`ds confirm` 后锁定，并导出 DTCG 格式的设计令牌（`design-system.tokens.json`），可导入 Figma 变量等工具；`undo B` 恢复 B 上次的文件和 tokens，保留 A/C 与最终选择。
- v2 上下文分别存储各版文件、tokens、版本、比较信息和历史。覆盖前必须保存持久快照，Git 本身不会保存中间修改。
- 确认提炼出的系统会保留原页面，并标为待应用。明确执行 `apply ds B` 时，准备候选后用 `apply-system` 把代码与 token 记录写入同一快照；撤回同时恢复两者和原应用状态。普通修改仍不能改锁定 token。系统身份和过期候选检查覆盖全部已登记扩展。接入计划同样绑定扩展内容和应用状态，内容变化或旧计划缺少覆盖时，必须重新准备，再写目标文件。
- 设计系统检查分别报告实际检查的配对与未验证项。生成的颜色使用明确配对或底色注释；只有通过 `--brand` 指定的品牌文件沿用旧命名。组件 token 只引用语义 token。DTCG 默认仍按类型分组，可用 `--group-by layer` 按层导出；两种格式都不代表渲染后的无障碍验收。
- 优先级：用户约束 → 产品任务和已有设计系统 → 可访问性 → 风格建议。无法解决的可访问性冲突要明确报告。品牌锁定保留字体和 tokens，自由探索允许变化；取消动效数量配额。

实现与验证：[预览](references/workflow/preview.md)、[历史](references/workflow/history.md)、[导出与接入](skills/shared/export.md)、[上下文结构](references/workflow/project-context.md)、[回归测试](tests/README.md)。保留 route-first 路由、局部变体和 Product Integrity Gate。

---

React 预览可通过 `--vite-root` 使用独立 Vite 工具包，同时保留项目自己的 React；可独立运行的客户端组件可生成静态 HTML。Next 原生功能仍需框架适配。见[预览配置与限制](references/workflow/preview.md)。

项目接入需要在生成接入文件前准备源稿与目标文件基准；源稿或目标文件变化时，会在写入前拒绝操作。见[接入流程](skills/shared/export.md)。

线上 HTML 审计与 CLI `--strict --json` 共用严格静态门槛：error 和 warning 会阻止通过，review 建议不会。CLI JSON 明示策略，默认 CLI 仍仅阻止 error。比较时使用同一份清理后的 HTML；线上文档要求和未验证的运行行为另行列出。见[验证范围](references/workflow/artifact-verification.md)。

接入或回滚中断后可用受保护的 `recover` 命令：只恢复明确匹配接入前后状态的文件，保留未知修改和备份。已完成接入仍须先通过严格回滚检查。移除遗留的空锁目录前，要确认原进程已经退出；见[恢复步骤](skills/shared/export.md#recover-an-interrupted-operation)。未完成操作不能作为当前交付验收。

接入交付时可封存本地[交付凭证](references/workflow/delivery-receipt.md)，关联实际文件清单、版本、备份、检查记录与恢复方式。清单有效和检查通过分别显示；缺失检查保持未验证，回滚后原凭证保留为历史记录。

运行验证可复用 Playwright 检查计划，覆盖指定品牌元素、键盘焦点、实际触发的动效及非修改区域交互。记录绑定产物版本、注册的设计系统主文件与扩展，以及应用状态绑定。其他共享依赖仍须显式列出；内容变化或旧记录缺少覆盖时要重新验证。未运行的检查明确保留为未验证。见[验证证据](references/workflow/artifact-verification.md)。

## 使用方法

### 基础触发

最简单的方式——描述你想要什么：

```
设计一个加密货币交易终端的仪表盘
给我一个 SaaS 落地页的 3 个方向
给我一个健康应用的 UI 选项
```

### 定向触发——锁定风格或参考某个网站

你可以更具体地指定审美方向、色板或想要匹配的现有网站：

```
开发者工具首页，代码优先的 hero 区域带 CLI 片段，暗色 Data/Technical 方向

AI agent 工具的落地页 — Dark Indigo 色板，Geist 字体，saas.md 中的 Code-First 布局

外卖应用的 3 个变体 — 一个 Warm/Human，一个 Bold/Expressive，一个 Neo-brutalist

重现 [你描述的网站] 的视觉风格 — 深海军蓝，等宽字体，泳道图
```

**提示：** 你给出的约束越多（方向 + 色板 + 布局模式），输出越精准。提示词越开放，三个变体的差异越大。

### 在项目里留下设计决策

试试“选 B，因为手机上更好读。保留对齐方式，去掉动画，给我一份本地设计决策报告”。下次可以问“上次改了什么，还有哪些地方要复测？”每次明确选择都记录当时的版本。报告把素材来源、修改与撤销、效果检查和集成回执放在一起。只有你明确说已经采用，技能才会记录采用。反馈不会发送到素材库。请将私有报告和 `.variant-work/` 排除在提交与共享预览之外。详见[反馈工作流](references/workflow/design-feedback.md)。

### 从素材开始

把[素材详情链接](https://variantdesign.xyz/zh/inspiration/linear-pricing)、参考指令或参考包粘贴给 Agent。可以直接说“让 A 借鉴这条素材的权益对比表，保留现有字体和浅色主题，手机上要能对比两个套餐”。没有选好素材时，也可以让它按设计任务先找几个例子。

做新页面或新方向时，技能会默认按“要解决的问题”查一次灵感库。每个方向最多用一条主要参考；用了参考的方向会有一行来源说明：原作链接、发布者、我们的笔记页、核对日期，以及借了什么、没借什么。只改一小处、你要求离线、已经给够参考，或锁定的设计系统没有留下待定的设计问题时，不查。没有合适的就不用参考。

技能下载公开索引，在本地检索，按需读取单条设计笔记。检索词和参考包里的个人偏好不会被检索工具发给网站。离线时可直接粘贴笔记。技能会解释借鉴的手法和代价，原作的使用权限仍需单独核对。详见[检索命令与参考包格式](references/sources/inspiration-library.md)。

可以直接说“克制、有艺术感，像一本独立杂志”。技能用中英文设计概念、审核标签和预览图特征在本地检索。有视觉能力的 Agent 会对照预览图和设计分析，生成后在桌面和手机上[逐项核对参考效果](references/sources/reference-checks.md)，标明没有验证的部分。

### 从方向卡开始

[方向库](https://variantdesign.xyz/)的每件作品都以方向卡的形式发布在 `/d/<slug>.json`，内容是一个任务和它的 A/B/C 三个方向，以及每个方向优化什么、取舍什么、适合什么场景。把方向卡交给技能，就能据此做出你自己的三版：

```
用 variant-design 技能，参考 https://variantdesign.xyz/d/pulse.json 里的 A 方向，
给我的周报页面出 A/B/C 三版：A 贴近这个方向，B 和 C 作为对照。
```

技能用 `scripts/direction-card.mjs` 读取方向卡，并把它记为一条灵感参考。你的品牌、设计系统和可访问性要求都优先于方向卡，卡片里的截图和文案一律不复用。在没有网络的沙箱里，可以把方向卡的 JSON 粘贴给 agent，或者保存成文件。详见 `references/sources/direction-cards.md`。

### 定向提示词结构

```
[是什么] + [领域] + [审美方向或色板] + [布局提示] + [签名细节]
```

示例：

| 目标 | 提示词 |
|---|---|
| 匹配某网站的感觉 | `"开发者工具落地页 — 暗色 Data/Technical，CLI 代码 hero，Dark Indigo 色板"` |
| 自由探索 | `"冥想应用的落地页"` |
| 一个固定 + 两个自由 | `"金融仪表盘的 3 个方向 — 其中一个必须是 Amber Finance 暗色终端"` |
| 多屏流程 | `"冥想应用的 3 屏引导流程，Wellness Soft 色板"` |

### 迭代操作

看到初始 3 个变体后，用以下操作迭代：

| 操作 | 效果 |
|---|---|
| **Vary strong**（推到极致） | 将当前方向推到最大化 |
| **Vary subtle**（精细调整） | 精修打磨，保持同一审美 |
| **Distill**（蒸馏精简） | 去除一切非必要元素，露出设计本质 |
| **Change style**（换风格） | 保持布局，替换整体视觉语言 |
| **Remix colors**（重混色彩） | 用 OKLCH 生成 3 个替代色板：类似 / 互补 / 意想不到 |
| **Shuffle layout**（重排布局） | 相同内容和风格，不同构图 |
| **Add motion**（添加动效） | 在现有设计上叠加微交互和动画 |
| **Dramatize**（戏剧化） | 将交互推到电影级（视差、3D 倾斜、幕布揭开） |
| **Make interactive**（使其可交互） | 添加功能性交互：过滤、图表、拖拽、表单验证 |
| **Polish**（精修） | 对照设计系统精修：排版、间距、交互、动效、文案 |
| **Refine premium**（高级化） | 用克制做出高级感：收敛字号、圆角、阴影和颜色，并用 `scripts/style-budget.mjs` 量出改动前后的数量 |
| **Critique**（批评） | 对照全部 8 个设计系统维度的系统审计 |
| **Extract tokens**（提取 Token） | 导出设计令牌为 CSS / JSON / Tailwind 配置 |
| **See other views**（其他视图） | 移动端 / 暗色模式 / 空状态 / 引导流程 / 悬停状态 |
| **Mix**（合并变体） | 合并两个变体："Mix A + B" 或 "A 的布局 + C 的颜色" |

### 快速迭代简写

在 Claude Code 中可以用简写快速迭代：

```
A vary strong          → 将变体 A 推到极致
B remix colors         → 为变体 B 生成 3 个新色板
C → mobile             → 显示变体 C 的移动端视图
pick A                 → 选择 A 为最终方案，并提炼出它的完整设计系统
A + B colors           → A 的布局 + B 的色板
tokens A               → 提取 A 的 CSS 设计令牌
compare                → 三个变体并排对比
open B                 → 重新在浏览器打开 B
react A                → 将变体 A 导出为 React .tsx 组件
react B                → 将变体 B 导出为 React .tsx 组件
show context           → 打印当前持久化的色板/字体/方向
reset context          → 清除 context，下次从头开始
```

### 你会看到什么

文件会写入 `variant-output/` 目录并**自动在浏览器中打开** — 浏览器工具可用时自动打开，否则返回准确地址。终端中会显示紧凑的**摘要卡片**（优化目标、代价、适用场景、色板、字体、交互）。操作按 **Reshape / Tune / Animate / Refine / Export** 五组分类。

迭代时，同一文件会被覆盖并重新打开 — 浏览器标签页自动刷新。终端只显示 2-3 行变更摘要，不会输出完整代码。

**偏好跨 session 持久化。** 重新进入项目目录时，技能会自动读取 `variant-output/.variant-context.json`，恢复上次的色板、字体、方向和迭代次数：

```
✦ Resuming context: Amber Warm · Editorial · Instrument Serif + Instrument Sans · editing B · selected none · B revision 4
  (reset context to start fresh)
```

无需重新说明你已确认的偏好。用 `show context` 查看当前 context，用 `reset context` 从头开始。

### 框架输出（上下文感知）

技能要求 Agent 检查 `package.json`，再选择对应的源码格式：

| 项目 | A/B/C 输出 |
|---|---|
| React / Next.js / 使用 React 的 Vite | `VariantA.tsx`、`VariantB.tsx`、`VariantC.tsx` |
| Vue 3 | `VariantA.vue`、`VariantB.vue`、`VariantC.vue` |
| Astro | `VariantA.astro`、`VariantB.astro`、`VariantC.astro` |
| Svelte / SvelteKit | `VariantA.svelte`、`VariantB.svelte`、`VariantC.svelte` |
| 未识别到对应框架 | 交互式 HTML |

文件写入 `variant-output/`。下面是发给 Agent 的指令，不是独立的终端命令：

```
设计一个仪表盘 --react   → 请求 React 输出
设计一个仪表盘 --vue     → 请求 Vue 3 输出
设计一个仪表盘 --astro   → 请求 Astro 输出
设计一个仪表盘 --svelte  → 请求 Svelte 输出
设计一个仪表盘 --html    → 请求 HTML 输出
react A                 → 导出 A 为 React，不自动选定
```

源码格式不等于预览和接入已经得到验证。附带的预览助手覆盖 HTML 和可移植 React；框架原生功能需要隔离的项目适配与独立检查。把文件放入源码目录前，先走接入流程核对目标路径、保留备份和回滚入口。见[代码输出](skills/shared/code-output.md)、[Vue/Astro/Svelte 指引](skills/shared/frameworks.md)和[预览限制](references/workflow/preview.md)。

---

## 参考库

`references/` 按用途分组：`workflow/` 是各流程共用的规则（项目上下文、项目检查、历史与预览、质量、产品完整性），`sources/` 是设计参考和方向卡的约定，`domains/` 是下面的行业参考，`design-system/` 和 `ux/` 是设计与体验参考，`tasks/` 是演示文稿、公众号排版、五行配色和文案这几个独立任务。

### 领域参考
场景专用素材（启动提示词、色板、排版、布局、签名细节）：

| 文件 | 领域 |
|---|---|
| `references/domains/dashboard.md` | 数据仪表盘、分析、监控、交易终端 |
| `references/domains/editorial.md` | 杂志、新闻、长篇、报道 |
| `references/domains/saas.md` | SaaS 落地页、B2B、开发者工具 |
| `references/domains/ecommerce.md` | 电商、消费类应用、金融科技卡片 |
| `references/domains/education.md` | 学习应用、测验、语言工具 |
| `references/domains/creative.md` | 生成艺术、音乐工具、创意软件 |
| `references/domains/mobile.md` | iOS/Android 应用、引导流程、主屏 |
| `references/domains/portfolio.md` | 设计师作品集、开发者展示、自由职业者、工作室 |
| `references/domains/food-beverage.md` | 餐厅、食谱、咖啡品牌、烘焙、鸡尾酒吧 |
| `references/domains/fashion.md` | 时尚品牌、潮牌、美妆、室内设计、生活方式 |
| `references/palettes.md` | 通用色板库 — 39 个色板 × 7+ 审美方向（含 Pinterest 流行色板） |
| `references/ux/heuristics.md` | Nielsen 10 启发式原则 · Fitts 定律 · Hick 定律 · Jakob 定律 · 严重程度评级 · 评估流程 |
| `references/ux/psychology.md` | 心智模型 · 认知负荷 · 格式塔原则 · 阅读模式 · 可供性 · 注意力 · 记忆 · 信任 |
| `references/ux/information-architecture.md` | 导航模式 · 信息气味 · 卡片分类 · 树测试 · 标签规则 · 搜索设计 · IA 反模式 |
| `references/ux/accessibility.md` | WCAG 2.1 AA · 键盘导航 · 语义 HTML · ARIA 用法 · 色彩对比 · 无障碍表单 · a11y 代码扫描 |
| `references/ux/research-methods.md` | 可用性测试 · 用户访谈 · SUS/NPS · A/B 测试 · 分析工具 · 研究方法选择矩阵 |
| `references/ux/mobile-patterns.md` | 触摸目标 · 拇指区域 · 手势规范 · iOS/Android 差异 · 底部手势冲突 · 移动端表单 |
| `references/ux/onboarding.md` | Aha moment · 空状态 · 渐进式披露 · 注册流程优化 · 激活漏斗 · 引导反模式 |
| `references/ux/data-visualization.md` | 图表选型框架 · 视觉编码层级 · Dashboard 密度 · 色彩编码 · 交互模式 · 数据反模式 |
| `references/ux/content-strategy.md` | 内容模型 · 分类体系 · 多语言 UX · RTL 布局 · 内容生命周期 · 多端适配 |
| `references/ux/design-tokens.md` | 三层 Token 架构 · 命名规范 · 语义 Token · 多品牌主题 · 暗色模式 · Style Dictionary |
| `references/ux/component-specs.md` | 按钮/输入框/Modal/Toggle 完整状态机 · 间距规范 · ARIA 模式 · 键盘交互 |
| `references/ux/design-critique.md` | 反馈框架 · 品味陷阱 · HiPPO 问题 · 异步评审 · 批评 vs 评审 · 自我批评清单 |
| `references/ux/conversion-patterns.md` | 信任信号 · 落地页解剖 · CTA 文案 · 定价页模式 · 表单转化 · 暗黑模式辨别 |

### 设计系统参考
各流程在需要时加载的设计原则。其中 7 个文件原样复制自 [Impeccable](https://github.com/pbakaus/impeccable) 的参考文件，按 Apache License 2.0 使用，清单见 [NOTICE](NOTICE)。

| 文件 | 涵盖内容 |
|---|---|
| `references/design-system/typography.md` | 模块化字阶、流体排版、字体配对、OpenType 特性、垂直韵律 |
| `references/design-system/typography-cjk.md` | 中文与中英混排：断行、两端对齐、中英间距、标题换行 |
| `references/design-system/color-and-contrast.md` | OKLCH 色彩空间、染色中性灰、60-30-10 法则、暗色模式、WCAG 对比度 |
| `references/design-system/spatial-design.md` | 4pt 网格、容器查询、眯眼测试、多维层级 |
| `references/design-system/motion-design.md` | 100/300/500 规则、ease-out-expo、错开动画、减弱动效、感知性能 |
| `references/design-system/motion-rules.md` | 按出现频率决定要不要动效、界面动画 300ms 预算、按下反馈、可中途反转的过渡、悬停限制、保留反馈的减少动效 |
| `references/design-system/interaction-design.md` | 8 种交互状态、focus-visible、表单、模态框、键盘导航 |
| `references/design-system/responsive-design.md` | 移动优先、内容驱动断点、输入方式检测、安全区域 |
| `references/design-system/ux-writing.md` | 按钮标签、错误消息公式、空状态、语气与语调、无障碍 |
| `references/design-system/micro-interactions.md` | 滚动揭示、悬浮效果、计数器、视差、页面过渡、Toast 通知 |
| `references/design-system/style-audit.md` | Token 提取、一致性检测、审计报告、迁移计划 |

---

## 设计原则

- **真实内容为王。** 可信的标题、真实的数据、实际的文案。让设计有生命力。
- **全力以赴。** 半吊子的审美比简单的更糟糕。
- **永不趋同。** 如果 A 是暗色，B 就不能也是暗色。每个变体必须像来自不同工作室。
- **排版优先。** 独特的展示字体 + 可靠的正文字体。已有品牌字体优先，自由探索时有意识地选择字体。
- **色彩 = 一个大胆的 OKLCH 选择。** 一个果断使用的主色胜过五个犹豫不决的颜色。始终给中性灰染色。
- **拒绝 AI 审美。** 不要紫色渐变、不要毛玻璃效果、不要弹跳缓动、不要居中一切的布局。

---

## 贡献

欢迎 PR。每个领域参考文件遵循统一的 5 部分结构：

1. 启动提示词（按领域分组）
2. 色板（CSS 自定义属性）
3. 排版配对
4. 布局模式
5. 签名细节

完整案例放在[方向库](https://variantdesign.xyz/)，不放进参考文件：只收我们自己跑出来的或作者授权的作品，不转录别人作品的文案。`node --test scripts/skill-links.test.mjs` 会检查技能提到的每个文件都存在，且每个参考文件都能从 `SKILL.md` 找到。

设计系统参考包含原则、代码示例和反模式。

---

## 示例

`examples/` 目录包含可运行的演示：

| 文件 | 演示内容 |
|---|---|
| `examples/coffee-brand-interactive.html` | 完整交互式落地页：幕布揭开、分层入场、滚动揭示、数字递增、产品过滤、卡片悬浮抬升、图片放大、SVG 环形图、风味条形图、Toast 通知、移动端汉堡菜单、回到顶部、减弱动效适配 |

在浏览器中直接打开即可体验所有交互效果。

---

基于 [Claude Code Skills](https://claude.ai/code) 构建。7 个设计系统参考文件原样来自 [Impeccable](https://github.com/pbakaus/impeccable)（Apache-2.0，Copyright 2025 Paul Bakaus，见 [NOTICE](NOTICE)）。组件交接与实现检查参考了 Vercel 的 [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines)、Anthropic [knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) 中的 design-handoff skill，以及 [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills)。

## 用 MCP 查灵感库

没装技能的 Agent 也能查[灵感库](https://variantdesign.xyz/zh)：免费的远程 MCP，只读，不用账号。

```sh
claude mcp add --transport http variant-library https://variantdesign.xyz/api/mcp
codex mcp add variant-library --url https://variantdesign.xyz/api/mcp
```

搜索词会到我们的服务器，不保存。技能自带的脚本在你的电脑上查同一批笔记。

两个 Claude Code 插件都会自动接上它。Codex 这边，两个技能都在 `agents/openai.yaml` 里声明了这个服务，Codex 因此知道它们可以用它；如果没有接上，用上面那一行添加。

## Codex 插件候选版

已提供完整插件打包与独立目录安装包验证，见[构建说明](plugin/README.md)和[发布验收](plugin/release-readiness.md)。候选版尚未上架插件目录；不要只复制 SKILL.md。

Agent 可根据当前任务、原始品牌/源码与真实观察生成并封存[运行检查计划](references/workflow/runtime-plans.md)，用声明式动作复用浏览器检查。基准观察在真实前后对比之前仍标为未验证；缺少工具或期望时明确保留缺口。

项目检查可保留工具实际输出的逐条诊断，前后报告会分别列出此前观察过与新增/变化的诊断，并保留日志。旧错误仍是失败，比较结果不证明根因，也不代表交付已验收。见[验证证据](references/workflow/artifact-verification.md)。

## 交互式网站

**[在线体验 →](https://variantdesign.xyz/)** · [网站源码](./website) · [安装 Skill](#安装)

浏览附有出处与核对日期的设计参考，查看 [A/B/C 案例](https://variantdesign.xyz/cases)，再按[安装指南](https://variantdesign.xyz/docs)在自己的项目里使用技能。网站的[实验室](https://variantdesign.xyz/lab)是独立实验，不是付费托管方案。专业版、团队版仍是计划，尚未开放订阅。

在本地运行 [React](https://react.dev/) + [Vite](https://vite.dev/) 网站：

```bash
git clone https://github.com/YuqingNicole/variant-design-skill.git
cd variant-design-skill/website
npm ci && npm run dev
```
