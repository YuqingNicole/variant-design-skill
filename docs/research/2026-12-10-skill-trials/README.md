# 第三方设计技能试跑 — 2026-12-10

`/skills` 页面（RFC-002 P4）只收录我们在一次性项目里实际跑过、并公开了记录的设计技能。热门不是收录理由。这一批试了维护者点名的 9 个技能，3 个通过（hallmark、frontend-slides、diagram-design），已加到页面上。

## 方法

- **先读后装。** 每个仓库都浅克隆到一个单独的临时目录，只读不运行。先看 README、许可证，再看 `SKILL.md` 和随附脚本会访问哪些网址。需要凭据、付费账号、全局系统改动，或把数据发到我们没有账号的服务的，记录后跳过。
- **一次性项目。** 每次运行都在仓库之外新建一个空目录，先 `git init` 并提交一次作为基准，再按 README 的方式装到**项目级**（`.claude/skills/`），不装全局。`npx skills` 运行时设置 `DO_NOT_TRACK=1 DISABLE_TELEMETRY=1`。每次试完都删除项目、技能副本和 agent 的临时目录（磁盘只剩约 4 GB）。
- **宿主。** Claude Code 2.1.337，模型 `claude-opus-5-5`，命令：

  ```sh
  claude -p --model claude-opus-5-5 --dangerously-skip-permissions \
    --setting-sources project,local --strict-mcp-config --mcp-config '{"mcpServers":{}}' \
    --output-format stream-json --verbose "<指令>"
  ```

  `--setting-sources project,local` 让本机全局装的技能（包括 impeccable）不参与；`--strict-mcp-config` 关掉本机的 MCP 服务。每次运行都核对了日志里的 `init` 事件：技能列表里只有 Claude Code 自带的技能和被测技能。
- **对照组。** 同一份任务描述，不装任何第三方技能再跑一次，也就是开箱即用的 Claude Code（带自带技能）。四类任务各一个对照：落地页（L）、幻灯片（S）、架构图（D）、打磨已有页面（P）。
- **指令。** 有技能的运行在任务描述前加一句 `Use the <技能名> skill.`（jakubkrehel/skills 是一组技能，改为 `Use the installed better-* skills where they apply.`），所有运行末尾都加同一句无人值守说明：

  > You are running unattended: make sensible choices yourself instead of asking questions, and do not leave a long-running server behind.

  四份任务描述原文见 [`briefs.md`](briefs.md)。
- **截图。** 由我们另外用 Playwright 驱动本机 Chrome 打开产出的文件截取：落地页和设置页是 1440 宽整页加 390 宽首屏，幻灯片按方向键翻页截第 1、2、5、8 页，架构图是 1440 宽整页。除 taste-skill 外，截图时页面都没有控制台报错；taste-skill 从本地文件打开时有 4 条报错（JS 模块被 file:// 跨域规则拦下），我们另外用本地服务器截了一次，没有报错，详见 [taste-skill.md](taste-skill.md)。
- **判定。** 通过 = 按 README 能装上、做到它宣称的事、并且结果比对照组**明显更好**。对照组本身质量就不低（见下方截图），所以"差不多"或"细节更好但看不出来"都判为不通过。每个技能只跑了一次，这是单样本的判断，记录里写明了理由，方便复核。

## 结果

| 技能 | 任务 | 结论 | 一句话理由 | 记录 |
|---|---|---|---|---|
| Nutlope/hallmark | 落地页 | **通过** | 有自己的版式和真实的署名照片，明显不像模板；对照组是常见的卡片式落地页 | [hallmark.md](hallmark.md) |
| nextlevelbuilder/ui-ux-pro-max-skill | 落地页 | 不通过 | 装得上、用了设计系统检索，但页面结构和观感与对照组几乎一样 | [ui-ux-pro-max.md](ui-ux-pro-max.md) |
| Leonxlnx/taste-skill | 落地页 | 不通过（接近） | 照片主导、像真实小店，但看不出明显好于对照组；从本地打开时部分脚本被拦，用了 56 分钟、5.30 美元 | [taste-skill.md](taste-skill.md) |
| oso95/scroll-world | — | 未试跑 | 必须有付费的 Monid 和 Higgsfield 账号才能生成素材 | [scroll-world.md](scroll-world.md) |
| jakubkrehel/skills | 打磨设置页 | 不通过 | 用到了 6 个 better-* 技能，改进是真实的细节，但成品和对照组看起来几乎一样 | [jakubkrehel-skills.md](jakubkrehel-skills.md) |
| zarazhangrui/frontend-slides | 幻灯片 | **通过** | 从主题里提炼出视觉概念（借用标签、洞洞板），比对照组更有记忆点 | [frontend-slides.md](frontend-slides.md) |
| cathrynlavery/diagram-design | 架构图 | **通过** | 布局更干净、没有绕线、有焦点和层级；对照组连线绕远 | [diagram-design.md](diagram-design.md) |
| tt-a1i/archify | 架构图 | 不通过 | 34 秒出图、自检全过，但静态布局比对照组难读，还在交付物里嵌了 950 KB 查看器和 Archify 署名 | [archify.md](archify.md) |
| google-labs-code/stitch-skills | — | 未试跑 | 需要 Google Stitch 账号和 API key（Stitch MCP），我们没有 | [stitch-skills.md](stitch-skills.md) |

## 没有试的

- **JCodesMore/ai-website-cloner-template**：这个模板的用途是克隆别人的网站。方向库的规则是不复用第三方网站，所以不试、不收录。

## 对照组截图

| 任务 | 截图 |
|---|---|
| 落地页 L | [桌面](shots/base-L-desktop.jpg) · [手机](shots/base-L-mobile.jpg) |
| 幻灯片 S | [第 1、2、5、8 页](shots/base-S-sheet.jpg) |
| 架构图 D | [桌面](shots/base-D-desktop.jpg) |
| 设置页 P | [起始页面](shots/starter-P-desktop.jpg) · [对照组打磨后](shots/base-P-desktop.jpg) |

## 用量

| 运行 | 费用（美元） | 轮数 | 耗时（秒） |
|---|---|---|---|
| 对照 L | 0.58 | 10 | 133 |
| 对照 S | 0.61 | 14 | 138 |
| 对照 D | 0.50 | 8 | 121 |
| 对照 P | 0.39 | 7 | 86 |
| hallmark | 2.59 | 41 | 472 |
| taste-skill | 5.30 | 88 | 3392 |
| ui-ux-pro-max | 1.12 | 18 | 215 |
| jakubkrehel/skills | 1.13 | 21 | 306 |
| frontend-slides | 1.19 | 22 | 216 |
| diagram-design | 1.07 | 14 | 143 |
| archify | 0.35 | 7 | 34 |

## 局限

- 每个技能只跑一次，宿主只有 Claude Code，没有试 Codex。
- 判定"明显更好"靠我们对截图的比较，不是打分，也没有做用户测试。
- 无人值守会跳过一些技能自带的提问环节（比如 frontend-slides 的风格选择），真实使用时体验可能更好。
