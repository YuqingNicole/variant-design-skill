# 一次生成的时间花在哪里（2027-01-01）

`TODO.md` 第 5 组第一条：拆一次运行记录，按阶段统计用时、轮次和读了哪些文件。后面几步（轻检查、`next`、三版不同方向）都和这次比。

## 怎么跑的

- 2026-11-13 三次运行的原始记录放在系统临时目录，已经没有了，所以重跑 bakery。
- 代码：master `84a48b0`，技能 1.6.0。命令：`node evals/run.mjs --agent claude --fixture bakery --timeout-min 30`。
- 宿主：Claude Code 2.1.354，模型固定为 `claude-opus-5-6`，没有读用户级设置。2026-11-13 用的是 `claude-fable-5-1`。
- 拆分工具：`node evals/breakdown.mjs <run>.jsonl`（这次新增）。相邻两个事件之间的时间算给后一个事件：写工具调用的时间算模型，等结果的时间算工具；思考和说明文字算给它后面的那次调用。

## 总数

| 运行 | 模型 | 用时 | 费用 | 轮次 | 读的技能文件 | 检查 |
|---|---|---|---|---|---|---|
| 2026-11-13 | claude-fable-5-1 | 13 min 13 s | $5.89 | 50 | 没有记录 | 7/7 |
| 2027-01-01 | claude-opus-5-6 | 5 min 43 s | $1.58 | 34 | 12 个，14,081 词 | 7/7 |

两次换了模型和 Claude Code 版本，中间技能也改过，**不能说是技能变快了**。这次的数只用来和之后同一模型的运行比。

## 按阶段

| 阶段 | 调用 | 模型用时 | 工具用时 | 占比 |
|---|---|---|---|---|
| 读项目、技能和参考（含生成前的构思） | 11 | 70.8 s | 4.3 s | 22% |
| 生成三版、共用数据、context 和比较页 | 2 | 79.8 s | 2.4 s | 24% |
| 浏览器检查（含随后的修改） | 18 | 64.5 s | 104.9 s | 50% |
| 其他 | 1 | 0.2 s | 0.1 s | 0% |
| 最后的报告 | 0 | 11.4 s | – | 3% |

- **一半时间花在浏览器检查上**，其中约 105 秒是等工具。agent 自己写了一个驱动 Chrome 的探针（约 5,000 字符），测了四种宽度、表单报错和提交、键盘焦点、不同日期的营业状态，又逐张看了 13 张截图，改完后再来一遍。
- 生成本身只占约四分之一：三版、共用数据、样式、context 和比较页是一条命令里写完的，所以“写 context”和“预览”没有单独的用时。
- 严格质量门禁本身几乎不花时间，这次只报了一条警告（`100vh`），改它多用了一轮。
- 检查不是白做的：看截图后改了 B 版的内边距和 C 版的时间刻度、标题字号。所以轻检查要保留“看一眼截图”，只是不必自己写探针、也不必逐张看。

## 读了哪些技能文件

`SKILL.md`、`skills/variant-generate/ROUTE.md`、`skills/shared/code-output.md`、`references/workflow/` 下的 project-discovery、project-context、preview、quality-baseline、runtime-plans、design-declaration、product-integrity-gate，以及 `references/domains/food-beverage.md` 和 `references/design-system/typography-cjk.md`。

其中 `runtime-plans.md` 是给选定方向写浏览器检查计划用的，生成三版时用不上；design-declaration 和 product-integrity-gate 是给涉及钱、隐私、权限的页面用的，面包店预订也读了。

## 局限

- 只有一次运行，一个夹具，一个模型。轮次和用时每次都会变，小的差别不能当结论。
- 当时机器上还有别的任务，系统负载在 20 到 55 之间，工具用时偏高；费用和轮次不受影响。
- 阶段由命令内容判断，一条命令做几件事时只算最主要的那件。
