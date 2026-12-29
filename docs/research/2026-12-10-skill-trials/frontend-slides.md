# zarazhangrui/frontend-slides — 通过

- 日期：2026-12-10
- 版本：`9906a34`
- 许可证：MIT
- 任务：幻灯片（S），方法和任务原文见 [README](README.md) 与 [briefs.md](briefs.md)

## 读到了什么

用 HTML 做演示文稿的技能，可以从零做，也可以转换 PowerPoint。随附风格预设（`STYLE_PRESETS.md`）、视口基础样式（`viewport-base.css`）、HTML 模板和动画规范。正常流程是先生成几种风格预览让用户挑。安装方式：Claude Code 插件市场，或者手动复制 / `git clone` 到 skills 目录。

脚本：`extract-pptx.py`（本地解析 pptx）、`export-pdf.sh`（本地导出 PDF）、`deploy.sh`（需要用户自己的 Vercel 账号，只在用户要求部署时用）。本次都没有用到。没有遥测。

## 我们怎么跑的

按 README 的手动安装方式 `git clone`，路径换成项目级目录：

```sh
git clone --depth 1 https://github.com/zarazhangrui/frontend-slides.git .claude/skills/frontend-slides
```

安装正常。agent 调用了 `frontend-slides`，读了视口基础样式和 HTML 模板。因为是无人值守，它跳过了风格预览，直接选了一个风格，写完后截图检查了几页。

用量：1.19 美元，22 轮，216 秒。

## 结果

![frontend-slides 第 1、2、5、8 页](shots/slides-sheet.jpg)

对照组：[第 1、2、5、8 页](shots/base-S-sheet.jpg)

- 视觉概念来自主题本身：牛皮纸底色加淡淡的洞洞板圆点，主视觉是工具借用标签（"Item no. 001 · Cordless drill · Owner: the whole street"）。第 5 页把"1 个棚子、约 40 件工具、6 名志愿者"做成挂在钉条上的三张标签，第 8 页是一张会自己打勾的签名表。
- 明暗页交替（第 2、6、8 页深色），标题用 Young Serif，配 Instrument Sans 和 IBM Plex Mono。
- 单个 HTML 文件，方向键翻页正常，尊重"减少动态效果"设置。
- agent 在总结里标出了两处自己加的推算（第 6 页"每人每六周值一次班"、第 4 页"借期一周"），请用户核对。
- 小问题：1280×720 下，第 5 页的标签底部离页脚很近。

## 判定

**通过。** 对照组的幻灯片已经很整洁（深绿和米色、衬线标题、13 分钟的进度条），但视觉语言比较通用。frontend-slides 的版本有一个贯穿整套的具体概念（借用标签、洞洞板、签名表），每一页都在讲"共享工具"这件事，放在社区会议上更容易被记住。用量约为对照组的 2 倍。
