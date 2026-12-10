# tt-a1i/archify — 不通过

- 日期：2026-12-10
- 版本：`528adc4`
- 许可证：Apache-2.0（部分文件 MIT，见仓库 NOTICE）
- 任务：架构图（D），方法和任务原文见 [README](README.md) 与 [briefs.md](briefs.md)

## 读到了什么

把系统描述、代码或 PR 变成可交互图表的技能。产出是一个自包含的 HTML，内嵌查看器（主题切换、路径追踪、节点详情、导出），默认还会装上 `archify-pr` 伴随技能。README 给的免交互安装命令是 `npx -y skills@latest add https://archify.si --skill archify --skill archify-pr --agent <agent> --global --copy --yes`，去掉 `--global` 就只装到当前项目。

README 说明它会定期请求 `archify.si` 上的一个固定清单，用来提示更新：服务器能看到 IP 和时间，收不到项目数据。设置 `ARCHIFY_UPDATE_CHECK_DISABLED=1` 可以关掉。本次运行设置了这个变量。

## 我们怎么跑的

```sh
ARCHIFY_UPDATE_CHECK_DISABLED=1 \
npx -y skills@latest add https://archify.si --skill archify --skill archify-pr --agent claude-code --copy --yes
```

安装正常，项目里多了 `archify` 和 `archify-pr`（约 24 MB）。agent 调用了 `archify`，读了默认写法和一个示例，按 JSON schema 写出图表描述，再跑技能的 `finalize`：校验、生成、静态检查、浏览器检查四道关都通过。

用量：0.35 美元，7 轮，34 秒，是这批里最快、最省的。

## 结果

![archify 架构图](shots/archify-desktop.jpg)

对照组：[架构图](shots/base-D-desktop.jpg)

- 10 个节点都在，按前端、后端、数据库、云、安全、外部分色，"Our backend" 框住网关、API、Postgres、Redis、Worker。图下面有四张要点卡片（请求路径、Redis 的两种用途、后台任务、入站 webhook）和节点索引。
- 查看器带主题切换、路径追踪（ROUTE）、聚焦（LENS）、缩放和导出，点击节点可以看说明。
- 静态布局不好读：Mobile App 放在后端框的上方，连线从左侧绕一大圈才到网关；S3 落在 Worker 左下方，"write PDF" 的线横穿半个画面；Web Dashboard 放在网关正下方，和 Mobile App 不对称。
- 交付物有 949 KB（内嵌查看器和字体），页脚带 Archify 的介绍、GitHub Star 按钮和 Feedback 链接。

## 判定

**不通过。** archify 的流程很扎实：速度快、自检完整，交互功能也是真的。但这次任务的读者是新工程师，看的首先是图本身。它的静态布局比对照组更难读（绕远的连线、不对称的摆放），交付文件里还带着第三方署名和推广按钮。按"明显更好"的标准，这次不够。它的 PR 讲解和代码分析功能本次没有测试。
