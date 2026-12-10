# google-labs-code/stitch-skills — 未试跑，不收录

- 日期：2026-12-10
- 版本：`7a82e1b`（浅克隆，只读）
- 许可证：Apache-2.0

## 读到了什么

README 第一段写明：这些技能**需要 Stitch MCP 服务**（`https://stitch.googleapis.com/mcp`）。安装前要先在 stitch.withgoogle.com 用 Google 账号创建 Stitch API key（或走 OAuth / Google Cloud 认证），再把 key 配进 agent 的 MCP 设置。仓库里 16 个技能中有 13 个的 `SKILL.md` 依赖这个 MCP，生成设计（`generate-design`）、上传设计（`upload-to-stitch`）等核心功能都要调用它。

## 为什么没跑

试跑规则是：需要凭据或把数据发到我们没有账号的服务时，记录后跳过。我们没有 Stitch 账号和 API key，也不为试跑新建 Google 账号授权，所以没有安装、也没有运行。剩下 3 个不调 MCP 的辅助技能（如 `design-md`、`taste-design`）不是这个仓库宣称的主要用途，单独试它们不能代表这套技能。

## 结论

不通过（未试跑）。有 Stitch 账号后可以按同样的方法重试。
