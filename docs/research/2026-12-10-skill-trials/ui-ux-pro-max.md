# nextlevelbuilder/ui-ux-pro-max-skill — 不通过

- 日期：2026-12-10
- 版本：`95b29e8`（安装器 `ui-ux-pro-max-cli` 2.5.0，技能 2.15.0）
- 许可证：MIT
- 任务：落地页（L），方法和任务原文见 [README](README.md) 与 [briefs.md](briefs.md)

## 读到了什么

README 介绍的是一个"UI/UX 设计知识库"技能：本地 CSV 数据库收录了 80 种风格、194 套配色、74 组字体搭配和各技术栈的规范，用 Python 脚本 `search.py` 检索，可以生成一份设计系统建议。安装方式有三种：Claude Code 插件市场、`gh skill install`、以及推荐的 CLI（`npm install -g ui-ux-pro-max-cli` 后运行 `uipro init --ai claude`）。

主技能 `ui-ux-pro-max` 的脚本只读本地数据。同一次安装还会带上 `design`、`banner-design`、`brand`、`slides` 等 6 个附属技能，其中 `design` 的 logo 生成脚本会调用第三方图片接口（`api.muapi.ai`），本次没有用到。安装器只访问 GitHub。

## 我们怎么跑的

为了不做全局安装，用 `npx` 运行 README 推荐的 CLI，效果和全局装后运行 `uipro init` 相同：

```sh
npx -y ui-ux-pro-max-cli init --ai claude   # 写入项目的 .claude/skills/
```

安装正常，项目里多了 7 个技能。agent 调用了 `ui-ux-pro-max`，跑了两次 `search.py`（一次生成设计系统建议，一次查"移动端固定 CTA 条"的 UX 规范），再写页面并用 Chrome 无头模式截图检查。

用量：1.12 美元，18 轮，215 秒。

## 结果

![ui-ux-pro-max 落地页，桌面](shots/uipro-desktop.jpg)

[手机首屏](shots/uipro-mobile.jpg) · 对照组：[桌面](shots/base-L-desktop.jpg) · [手机](shots/base-L-mobile.jpg)

- 设计系统建议给出"扁平风格，藏青加安全橙，WhatsApp 绿做预约按钮，价格用等宽字体"，页面照此执行，并支持深色模式。
- 结构：首屏标题加价格卡、三张服务卡（带勾选列表）、三步流程、预约消息生成器、营业时间和地址、底部 CTA。
- 内容准确，没有编造评价或数字。

## 判定

**不通过。** 安装和检索流程都正常，但成品和对照组几乎是同一张页面：同样的首屏分栏、同样的三张服务卡、同样的 WhatsApp 预约消息生成器、同样的营业时间表。配色从米色和红换成了藏青和橙，多了等宽字体的价格，但看不出明显更好。用量约为对照组的 2 倍。
