# jakubkrehel/skills — 不通过

- 日期：2026-12-10
- 版本：`db4bc36`
- 许可证：MIT
- 任务：打磨已有页面（P），方法和任务原文见 [README](README.md) 与 [briefs.md](briefs.md)

## 读到了什么

一组 17 个界面技能，安装命令 `npx skills add jakubkrehel/skills`。主体是 `better-*` 系列（interface、ui、motion、typography、colors、accessibility、layout、writing），给出圆角、阴影、字号、对比度等具体数值和检查清单；另有 `interface-review`、`viewport-audit`、`variant`、`afk`、`upskill` 等需要用户主动调用的技能。全部是 Markdown 说明和少量本地脚本，没有访问外部服务的代码。

这组技能不负责从零生成页面，而是打磨和检查已有界面，所以我们给它的任务是打磨一个故意写得很简陋的账户设置页（[起始页面截图](shots/starter-P-desktop.jpg)）。

## 我们怎么跑的

```sh
npx -y skills add jakubkrehel/skills -a claude-code -y   # 17 个技能，项目级
```

安装正常。指令开头是 `Use the installed better-* skills where they apply.`。agent 没有通过 Skill 工具调用，而是直接读取了 accessibility、colors、typography、layout、ui、writing 六个技能的 `SKILL.md`，然后改写页面，用 Chrome 无头模式截了浅色、深色和两个手机宽度，并实测了两种模式下所有文字和控件颜色的对比度。

用量：1.13 美元，21 轮，306 秒。

## 结果

![jakubkrehel/skills 打磨后的设置页](shots/jakub-desktop.jpg)

对照组：[打磨后](shots/base-P-desktop.jpg)

和对照组相比，技能版本多做了这些：

- 把浏览器原生的 `confirm()` 删除确认换成页面内的 `<dialog>`；
- 所有控件至少 44px 高，输入框用 16px 字号，避免 iOS 点击时放大；
- 悬停样式只在有鼠标的设备上生效，触屏上不会卡住；
- 实测深色模式下三个按钮颜色对比度不达标（4.37–4.48:1），调深后通过；
- 只保留一个实心主按钮，"更新密码"和"删除账户"改成描边按钮；错误提示改写为"Enter a valid email address, like name@example.com."。

对照组也已经做了标签关联、`aria-invalid`、`aria-describedby`、`fieldset`、深色模式、减少动态效果和清晰的焦点环。

## 判定

**不通过。** 技能确实被用上了，带来的改进也是真的（页面内确认框、触控尺寸、实测对比度）。但这些都是细节，两张截图放在一起几乎分不出来：同样的单栏卡片、同样的字号和配色。按"明显更好"的标准，这次不够。这组技能更适合审查已有产品或改代码，一次性的小页面体现不出它的价值；以后可以用一个真实项目的 `interface-review` 再试。
