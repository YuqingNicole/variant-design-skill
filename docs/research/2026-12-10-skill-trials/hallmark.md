# Nutlope/hallmark — 通过

- 日期：2026-12-10
- 版本：`04977e1`
- 许可证：MIT
- 任务：落地页（L），方法和任务原文见 [README](README.md) 与 [briefs.md](briefs.md)

## 读到了什么

README 自称"拒绝看起来像 AI 做的"设计技能：有主题库、版式库，755 张开放许可的照片，每张都在页面上署名，另有静态检查 `sloplint`。安装命令是 `npx skills add nutlope/hallmark -g`，去掉 `-g` 就只装到当前项目。浏览器检查（`sloplint --render`）需要 `npm i -g puppeteer-core` 和 Chrome；没有它们，静态检查照样能跑。

脚本访问的外部地址：`upload.wikimedia.org`（照片）、Google Fonts；`scripts/imagegen.mjs` 会调用 `api.together.xyz` 生成图片，但只有设置了 `TOGETHER_API_KEY` 才会用，本次没有设置。没有遥测。

## 我们怎么跑的

```sh
npx -y skills add nutlope/hallmark -a claude-code -y   # 项目级，装到 .claude/skills/hallmark
```

安装正常。agent 调用了 `hallmark` 技能，用 `theme.mjs deal` 抽到 `formwork` 主题和 editorial 类型，从随附照片库挑了三张 Wikimedia Commons 照片，用 `scaffold` 生成 tokens，再跑 `sloplint --render` 检查并修改了几轮。渲染检查需要 puppeteer-core：agent 没有全局安装，而是装进了它自己的临时目录（`npm i puppeteer-core@23`），试跑结束后已删除。

用量：2.59 美元，41 轮，472 秒，在这批里仅次于 taste-skill。

## 结果

![hallmark 落地页，桌面](shots/hallmark-desktop.jpg)

[手机首屏](shots/hallmark-mobile.jpg) · 对照组：[桌面](shots/base-L-desktop.jpg) · [手机](shots/base-L-mobile.jpg)

- 黑白照片铺满首屏（工具墙），上面压一块黑底大标题"DROP IT TODAY. RIDE IT TOMORROW."，橙色 WhatsApp 按钮。整页用窄体大写标题、灰色纸面和硬边框，像一家修车铺的告示，风格统一。
- 一周营业时间做成七格条带，当天用橙线标出；价格区把 35 欧元的当日保养放大成主角，另外两项放在旁边。
- 预约区按服务和日期拼出 WhatsApp 消息。三张照片都在页脚署名并写明许可证（CC BY 2.0 / CC BY-SA 4.0 / CC BY-SA 3.0）。
- 没有编造评价、奖项或客户数量。
- 手机宽度下标题、按钮和照片都排得下，没有横向滚动。
- 照片和字体是外链（Wikimedia、Google Fonts），离线打开时会退回系统字体、缺图。agent 在总结里说明了这一点。

## 判定

**通过。** 对照组也是一张干净、合格的落地页，但它是常见的卡片模板：圆角卡片、绿色按钮、FAQ 折叠。hallmark 的版本有明确的视觉立场，用真实照片而不是图标，排版和这家店的性质对得上，一眼就能和模板区分开。代价是用量是对照组的 4 倍多，而且依赖外链素材。
