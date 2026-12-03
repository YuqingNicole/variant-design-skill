# AI 设计素材第二批（2026-12-03）

维护者 2026-12-03：“继续抓一波 AI 设计素材进来”。范围同第一批（`2026-12-02-ai-design-batch.md`）：作者本人发布、明说用了 AI 工具做的设计作品，不是视频页的 AI 短片。这批要求尽量跨出 X、覆盖更多类型（品牌、海报、插画、图标、动态）。第一批、#395、#396 里出现过的作者和帖子都跳过。

## 做法

- Ego Lite（已登录 X）跑了约 70 个搜索词（英文、日文、中文；Claude Design、Claude Code、Opus、Codex、Cursor、v0、Lovable、Figma Make、Midjourney、Nano Banana、GPT Image 等），外加十几个作者主页。中途 X 搜索限流约 15 分钟，主页不受影响。
- 结果大部分是课程、“收藏这些资源”、提示词和技能推广、工具官方号，直接跳过。挑出约 45 条作者本人发的作品帖，用 X 嵌入组件的接口取视频和图片，ffmpeg 每条抽 9 帧拼图，逐张看；入选的帖子再打开原帖读完作者的串和回复，并看了作者主页简介，排查工具公司员工和卖素材的人。
- 按 `docs/benchmark.md` 设计标准打分（概念、工艺、原创 ×2，层级、一致、可学习 ×1，满分 45，≥ 34 收，27–33 待审）。分数是我看帧打的，没有跑 `benchmark.mjs`。

### X 以外的来源

- **小红书**：Ego Lite 没有登录小红书，搜索页直接弹登录框，没用上。
- **Dribbble、Behance、Figma Community、v0 / Lovable 展示页**：库里目前只有 `social-post`、`official-site`、`platform-video` 等类型，没有 Dribbble 或 Behance 的条目类型和取图脚本；v0、Lovable 的托管子域名按否决项不收。这次没有加，要加得先定条目类型。
- **用 AI 做的线上网站**：找到的几个（gizakdag 的个人站、harinidesignss、Amospikins）要么作者只说“vibe coded”没点名工具，要么是 VS Code 仿制这类，没有达到标准。

结论：这批 5 条全来自 X，少于 8–12 条的目标。宁缺毋滥，够格的就这些。

## 收进来的 5 条

| 条目 | 分区 / 标签 | 类型 | AI 用法（作者自述） | 分 |
|---|---|---|---|---|
| x-gizakdag-914922-02 Bloomhead | 动态设计 / Branding（图片帖第 2 张） | 品牌识别 | 标志 Midjourney V8.2，延展 Opus 5.5 | 37 |
| x-hayashimon1-406859 雨夜投币洗衣店 | 动态设计 / Motion | 三维场景 | 只给 Claude Opus 5.5 下指令，Blender 不手动操作；串里写了完整流程 | 36 |
| x-rushilshah_life-264202-01 SÉLEN 香水 | 动态设计 / Poster（图片帖第 1 张） | 海报 | Midjourney 探索品牌方向 | 34 |
| x-wozu_co-101043 像素狗首屏 | 动态设计 / Web | 网站 | Claude Code 写需求、Nano Banana 画、Firefly 动 | 34 |
| x-designerdaniyel-414535 文件夹作品集 | 动态设计 / Web | 网站 | Claude（Opus 5.5）描述着做 | 34 |

- 5 条都带 `ai: true`（作者在帖子里点名了模型或工具）。焦点句写明工具，“可以借的点子”写 AI 工作流里能学的一步。中英文是代理按帧写的，英文标 `translations.en.status: "draft"`。
- 属性已核对（`reviewedBy: "agent"`）；三维、品牌、海报没有页面类型，两个网站写了 homepage（作品集另加 about）。
- gizakdag 简介写着 Perplexity 创意大使，但 Bloomhead 用的是 Midjourney 和 Opus，不是在推 Perplexity，按 `promo` 不算。
- 收件箱 `x-post-inbox.json` 记了 5 条 published、7 条 rejected。

## 待审（没有发布，等维护者定）

| 帖子 | 分 | 为什么没收 |
|---|---|---|
| https://x.com/vikktorrrre/status/2091210092494397723 | 36 | Claude Design（Opus 5）把四张图拼成一段蓝白版画风的动画：月亮、路灯、楼宇峡谷，很好看；但帖子引用了别人的贴文，四张原图是别人用 ChatGPT 生成的，作者只做了动画。原创性按 `not-original` 存疑 |
| https://x.com/hamster_wat/status/2080755736624157000 | 35 | Codex + Three.js 做的程序化曼萨德式联排房，带调参编辑器，工艺好；作者简介在卖 three.js / Unity / Blender 素材包，回复里有人问编辑器卖多少钱，可能算素材展示（`promo` 里的游戏素材） |
| https://x.com/handsher_NGU/status/2115089152165462326 | 33 | 用 Claude 做的“Claude 聊天主题”概念：ASCII 珊瑚礁和海龟游过聊天背景，想法巧；但改的是 Claude 自家界面 |
| https://x.com/kevin_t_ngo/status/2105059029928292699 | 33 | Claude Opus + Sonnet 写 Python 在 Blender 里做的方块小人循环动画，可爱；角色像 Claude 的橙色吉祥物，同作者另一条在感谢 @claudeai，像粉丝作品 |
| https://x.com/keilethh/status/1987603201026367608 | 32 | ZeroNode：Midjourney 抖动、模糊风格延展出的整套品牌，蓝色点阵好看；但玻璃胶囊按钮、Web3/AI 题材是常见 AI 样子 |
| https://x.com/yuichirohonda_/status/2045797049069633636 | 32 | Claude Design 30 分钟做的待办 App 原型，米色、星级分组，可爱但单薄 |
| https://x.com/iamsahaj_xyz/status/1988730424412233810 | 32 | v0 做的吉他和弦库，木纹指板加暖色列表，实用但简单 |
| https://x.com/jshguo/status/1990691133761163508 | 32 | v0 做的地球仪展开成平面地图的过渡，干净；只是一个组件 |
| https://x.com/joelbqz/status/1987567313990848589 | 31 | v0 + Cursor 做的粒子跑车形变，效果常见 |
| https://x.com/amirmxt/status/2087383384565669933 | 31 | 在 Paper 里让智能体生成一组圆形图标变体，是这批里唯一的图标；画面多是工作界面，作品本身没展开 |
| https://x.com/ukauwa_david/status/2009607064511983947 | 31 | Figma Make 做的手势画多边形，点子好，完成度一般 |
| https://x.com/flohoeller/status/2044091777003446666 | 31 | Claude 设计的工作流编辑器，单张图，干净但常见 |
| https://x.com/Lukeedesigner/status/2045588444974321804 | 30 | Claude Design 1 小时做的收益聚合首页，古典天使画加加密题材，常见 |
| https://x.com/layout_guy/status/2039378838095045068 | 29 | Midjourney 品牌视觉探索，风格接近吉卜力背景画 |

## 没收（7 条进了收件箱的 rejected，其余没记）

- Blindvfx123（紫色渐变）、legionsdev（发光输入框，回复里给模板）、damienghader（“抄我的流程”）、akbuilds_（布鲁诺·西蒙式开车作品集，原作已在库）、kubadesign（只有情绪照片）、0xInk_（赞助动画短片）、ALMunthir（推自己的教程视频）。
- 其余跳过的：课程和教程（viktoroddy、PrajwalTomar_、nateherk 等）、资源清单、工具官方号（figma、Lovable、claudeai）、AI 新闻号转述别人的作品、小王子 3D 游戏（`fan-work`）、文字说明不清来源的海报解说号（VigoCreativeAI）。

## 检查

- `npm test --prefix website`：250 通过。`npm run build --prefix website` 成功。
- 首页脚本预算：5 条加进来后 zh 一度到 22.35 KB（上限 22）。CI 的 x64 gzip 比本机大约 0.35 KB（同一份数据本机 21.72，CI 22.06，测试失败信息现在会打印大小）。把 5 条的焦点句、名称压到一句话，去掉帖子正文末尾的 t.co 媒体链接后，本机 zh 21.60 KB（CI 约 21.95）。焦点句因此很短，细节放在“可以借的点子”和这份记录里。
- 本机 `node website/server.mjs` 打开首页和 Bloomhead 详情页，新卡片排在第一页，封面、AI 小标和详情正常显示。

## 维护者拍板与焦点句恢复（2026-12-03）

- 待审的 14 条全部拒，`x-post-inbox.json` 里补了 14 行 rejected（`decidedBy: "owner"`，理由写在 `reason`），`benchmark.json` 加 14 条确认标签（`labelSource: "owner 2026-12-03 (review band, AI design batch 2)"`）：vikktorrrre 的四张原图是别人生成的，按 `not-original`；hamster_wat 卖 three.js、Unity、Blender 素材包，按 `promo`；handsher_NGU 改的是 Claude 自家界面，kevin_t_ngo 的角色像 Claude 吉祥物、像粉丝作品，这两条不带否决（设计类没有对应的否决码）；其余 10 条是质量拒。
- `inspiration-split.test.mjs` 的首页线从 22 KB 提到 24 KB：索引每条一行，按设计就会随库变大；CI 的 x64 gzip 比本机大约 0.35 KB；真正把关的是 Playwright 的 125 KB 首页预算。
- 之后把为了压线剪短的焦点句恢复成正常长度的中英文：这批 5 条按帧重写（它们在第一次提交前就已经压过一次，没有更早的长版本可取）；#395 的 Dari_Designs bloom 精华、jameygannon HURRICANE 两条取回剪之前的版本；#389 的 Linear Insights、Flighty、Attio、Notion 定价四条取回 PR 第一次推送（`2f55166`）里的版本，那已经是删过一轮的，更早的本地版本没有留下。#388 的网站批次没有剪过。
- 恢复后本机首页拆分线 zh 22.63 KB（CI 约 23.0），低于 24；Playwright 实测首页脚本 118.6 KB（上限 125）。`npm test --prefix website` 250 通过，landing 套件 126 通过。
