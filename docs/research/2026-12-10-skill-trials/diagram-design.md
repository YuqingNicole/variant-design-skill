# cathrynlavery/diagram-design — 通过

- 日期：2026-12-10
- 版本：`b24d8b1`
- 许可证：MIT
- 任务：架构图（D），方法和任务原文见 [README](README.md) 与 [briefs.md](briefs.md)

## 读到了什么

做"编辑感"技术图表的技能：架构图、时序图、流程图等，输出带内联 SVG 的单个 HTML，可以导出 PNG / SVG，也能按品牌网站调整配色字体，或从 draw.io、Mermaid 导入。安装命令 `npx skills add cathrynlavery/diagram-design`。

[PRIVACY.md](https://github.com/cathrynlavery/diagram-design/blob/main/PRIVACY.md) 写明没有服务器、账号、统计和遥测；生成的图表从 Google Fonts 加载字体。随附脚本只访问 Google Fonts。

## 我们怎么跑的

```sh
npx -y skills add cathrynlavery/diagram-design -a claude-code -y   # 项目级
```

安装正常。agent 调用了 `diagram-design`，读了架构图类型说明和基础图元规范，写出图表后跑了技能自带的两个检查器（都没有发现问题），再用 Chrome 无头模式截图看了一遍。技能自带的 PNG 导出需要 Playwright，项目里没有，所以没有导出 PNG。

用量：1.07 美元，14 轮，143 秒。

## 结果

![diagram-design 架构图](shots/diagram-desktop.jpg)

对照组：[架构图](shots/base-D-desktop.jpg)

- 从左到右：客户端 → API 网关 → Node API → Postgres；Node API 向下连 Redis，Redis 到 Worker，Worker 再连 Postmark 和 S3；Stripe 的 webhook 从上方直接进 Node API。连线都是直角，没有交叉和绕远。
- Node API 是唯一高亮的"焦点服务"，因为新工程师最常在这里工作。"我们运行的服务"用浅灰底框起来，第三方放在框外。
- Redis 下方用一条斜体注释说明"一个 Redis，两种用途"。底部有图例。
- 技能规定一张图最多 9 个节点，任务有 10 个，所以 agent 把移动端和网页后台合并成一个"Clients"节点，副标题写明两者，并在总结里说明了原因。

## 判定

**通过。** 对照组的图信息量很足（编号流程、组件说明卡片），但图本身的连线比较乱：Stripe 的线绕了大半个画面，Redis 的会话和队列线挤在一起。diagram-design 的图层级清楚、连线干净、焦点明确，作为一张给新人看的架构图更好读，排版也更讲究。代价是节点上限让两个客户端合并成了一个，并且图下面没有对照组那样的文字说明。
