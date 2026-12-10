# Leonxlnx/taste-skill — 不通过（接近）

- 日期：2026-12-10
- 版本：`952435f`（技能 `design-taste-frontend`，tasteskill 2.5.1）
- 许可证：MIT
- 任务：落地页（L），方法和任务原文见 [README](README.md) 与 [briefs.md](briefs.md)

## 读到了什么

README 说它让 agent 做出"figma.com、x.ai 水准"的公司网站：统一的设计系统、每屏一个区块、真实照片（客户没有时用开放许可的替代图）、真实的品牌图标，并由浏览器检查器和最终关卡（finish gate）强制执行规则。安装命令 `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`。脚本都是 Node 22+ 的本地脚本，需要本机有 Chrome；README 写明不安装任何东西、不需要 API key，随附的 Wikimedia Commons 照片可以离线使用，额外下载照片、字体和图标时才联网。

## 我们怎么跑的

```sh
npx -y skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend -a claude-code -y
```

安装正常。agent 调用了 `design-taste-frontend`，用 `start.mjs` 抽到 `place` 版式、`flour-terracotta` 配色和 Work Sans 字体，拷入技能的组件和动效资源，挑选并裁切照片，然后反复运行文案、版式、速度检查和最终关卡，按检查结果修改了很多轮。最终关卡通过，记录了三条豁免（门牌号、电话号码都按任务原样印出，以及一条检查器自己造成的误报）。

用量：**5.30 美元，88 轮，3392 秒（约 56 分钟）**，约为对照组的 9 倍费用、25 倍时间。项目目录最后有 193 MB（包括 39 MB 拷进来的资源、51 MB 检查用的浏览器配置和 29 MB 截图）。

## 结果

![taste-skill 落地页，桌面](shots/taste-desktop.jpg)

[手机首屏](shots/taste-mobile.jpg) · 对照组：[桌面](shots/base-L-desktop.jpg) · [手机](shots/base-L-mobile.jpg)

- 照片主导、克制的页面：首屏是一张修车铺照片，下面是"Same-day bike repairs on Rua dos Anjos"、价格和营业时间、一个预约按钮；之后是地址（大字，链接到 OpenStreetMap）、价格加四张零件特写、"两位技师，一间工作室"、收尾 CTA 和页脚。照片都在 `credits.html` 里署名。
- 内容准确，没有编造评价或数字。agent 在总结里提醒：照片都是替代图，首屏照片里能看到别家店的品牌名；电话号码看起来像占位符。
- 任务要求页面"直接在浏览器里打开"。从本地文件打开时，技能的 JS 模块被浏览器的 file:// 跨域规则拦下（我们截图时控制台有 4 条报错）。版式、链接和手机菜单仍然可用（agent 加了后备），但"现在营业中"的状态和照片动效只有通过网页服务器访问才会出现。我们另外用本地服务器截了一次，外观相同。

## 判定

**不通过，但很接近。** 它做出了一张像样的、以照片为主的小店网站，比对照组更像真实的店铺。但和对照组相比看不出明显更好：标题层级偏弱，价格区下方和收尾区之前留了大段空白，也没有对照组那样的预约消息生成器；README 宣称的"x.ai 水准"在这次产出里看不出来。再加上从本地打开时部分功能不工作，以及 56 分钟、5.30 美元的用量，这次判为不通过。
