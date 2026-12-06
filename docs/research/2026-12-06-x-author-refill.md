# 2026-12-06 X 发现：补作者名单、刷新关键词、真实干跑

维护者 2026-12-05：“X 上定时的素材继续扫描”。最近每天的 X 候选只有 3、3、3、1 条（#406 收的 1 条后来撤下，#419 只有 @RoxaHQ 待审）。原因有三个：名单 17 人里 14 人库里已有作品（每位作者只收一条，所以不搜），实际只搜 3 人；关键词搜到的多是推广、同人和教程，预过滤挡掉；窗口 7 天。做法见 `docs/x-discovery.md`「名单补充和关键词刷新」。

全部在登录的 Ego Lite（配置 Profile 1）里做。

## 当天的定时任务为什么没跑出来

10:00 的定时任务报 “X returned no readable posts”。我手动开的任务空间也落在了没登录 X 的配置（Profile 2）里；X 实际登录在 Profile 1（Ego Lite 标为默认）。所以 `x-discovery.mjs` 现在显式选配置（`--profile` / `X_EGO_PROFILE`，不给就用默认配置）。定时任务不设这个变量，会用默认的 Profile 1。

## 找人

1. 起点：库里 AI 视频的 X 作者 15 人，加名单上没进库的 @JoshDaws、@RoxaHQ、@Andrew_McGivern，共 18 人。读每人的关注列表（X 每人大约给 50 到 70 个）。
2. 按简介筛（AI film、AI filmmaker、AI animation、storyteller、AIアニメ、映像作家……，去掉 prompt、tutorial、CPP、ambassador 之类），用 `from:<handle> filter:videos -filter:replies since:2026-08-01` 看每人最近约 8 条视频帖。
3. 第二轮读新入选的 13 人的关注列表，第三轮读 8 人加 @AstanaAIFF、@CuriousRefuge 两个影展账号。再加日文关键词测试里找到的 AI 动画作者，和几位知名 AI 导演。
4. 一共看了约 180 个账号的视频帖：收 41 人，`declined` 记 39 人（同人、工具推广和创作者计划、模型测试、提示词诱饵、政治讽刺、血腥、性暗示），其余是近期没有视频、点赞很少或看不出是 AI 的，没记。
5. 每人的 `from` 由抓取数据生成（在谁的关注列表里出现），不是手写的；手写的第一版有一半写错了来源，所以改成从数据生成。

**X 的搜索会限流。** 第一轮连续搜了约 80 次（间隔 2 到 5 秒），之后每次搜索都是 “Something went wrong. Try reloading.”；停 15 分钟后恢复，之后每次间隔 20 秒没再出现。读关注列表不受影响。每天的任务只搜 5 到 7 次，离这个量很远，但这也是没改成“逐个读作者主页媒体页”的原因之一：名单 44 人就是 44 次页面加载。

## 关键词测试（预过滤之后还剩几条）

每条都在 Ego Lite 里真搜，滚 3 屏，按点赞下限过滤后跑 `skipReason`。“剩下”是预过滤放行、会交给模型筛的条数，后面是看了正文的判断。

| 查询 | 窗口 | 结果 | 剩下 | 看了正文 |
|---|---|---|---|---|
| 原 weekly 1：`"ai short film"…` × `"i made"…` | 7 天 | 4 | 2 | 一条哈利·波特同人连载，一条 DramaBox 短剧导流 |
| 原 weekly 2：`"made with"` × 模型 × 成片 | 7 天 | 5 | 2 | 甘道夫同人，Fish Creative 投放 |
| 原 weekly 3：`#aifilm` 等标签 | 7 天 | 0 | 0 | |
| 原 weekly 4：`"ai music video"`、`"ai series"`… | 7 天 | 1 | 0 | |
| 中文 v1：AI短片/AI短剧… × 原创/新作… | 7 / 14 天 | 7 / 8 | 6 / 8 | “13 个仓库”清单、AI 网站推荐、政治新闻；一条 MAGI-2 短片 |
| 中文 v2（加 -仓库 -教程 -提示词） | 7 / 14 天 | 8 / 9 | 8 / 8 | 成人短剧导流、AI 短剧合集、政治短片新闻 |
| 中文 v3（去掉短剧、漫剧） | 7 / 14 天 | 7 / 8 | 7 / 7 | 游戏开发、听证会新闻、AI 工具教程；没有一条是原创短片 |
| 日文 v1：AI動画… × 作りました… | 7 / 14 天 | 7 / 7 | 7 / 4 | 多是 Codex/Claude 做 App 动效的技巧（Grok 翻成英文显示） |
| 日文 v2/v3：AIアニメ、AIショートフィルム… × 作りました、第1話、受賞… | 7 天 | 7 | 6 | 有 @RatteSub（获奖的 AI 动画连载）、@hero_you__key（每月一集的 AI 动画）、@AI_Illust_000；也有教程 |
| 英文 `"my film"`、`"premiere"`… | 7 / 14 天 | 3 / 4 | 3 / 4 | 全是 inbeidou.ai 短剧导流 |
| `"ai series"`、`"ai anime"` × episode | 7 天 | 2 | 1 | BL 短剧 |
| 影展词（AIFF、Curious Refuge、OMNI…） | 14 天 | 4 | 1 | 一条 OMNI 东京影展参赛片（平台账号） |

结论：每日组留原 weekly 1、2，加日文 v3（点赞下限 150）；标签和音乐/连续剧两条挪出每日组；中文和影展词只建组、手动跑。预过滤加了短剧导流和中日文的清单、收入、教程、创作者计划标记（测试用的就是上表读到的原文）。

## 干跑（不发布）

`x-discovery.mjs` 写进收件箱的临时副本，`x-publish.mjs --dry-run` 用真实的筛选（模型读 6 帧，按 `docs/benchmark.md` 打分）。“之前”用 master 的 `x-discovery.json`（代码相同，只差配置），“之后”用这个分支的。两次在同一时段跑。

| | 之前 | 之后（第一版） | 之后（最终：每屏都读） |
|---|---|---|---|
| 被搜的名单作者 | 2（另 14 人库里已有，@RoxaHQ 已移进 skipHandles） | 44 | 44 |
| 搜索次数 | 5（名单 1 批 + 关键词 4） | 5（名单 2 批 + 关键词 3） | 5 |
| 新候选 | 2（名单 2、关键词 0） | 14（名单 10、关键词 4） | 20（名单 14、关键词 6；到 20 条上限，另有 3 条关键词帖没放进来） |
| 筛选：收 / 待审 / 拒 | 0 / 1 / 1 | 1 / 5 / 8 | 0 / 5 / 15 |

“之后（第一版）”收的是 @MetacoGen 的《NOOK · Crash Test》（31/40）；待审的有 @ChrisGwinnLA 的 Treasure of the Himalayas 第一部、@k_matsumaru 的 ARK∀IVE、@AI_Illust_000 的无厘头冰箱广告、@JoshDaws 的圣诞短片、@Andrew_McGivern 的 Conspiracy 第五集。拒掉的 8 条：两条是作者自己的非 AI 内容（@PJaccetturo 开箱 vlog、@studio_oneroom 用代码画的动画），三条是教程或工作流（其中两条来自日文关键词），一条 CapCut 创作者计划，一条翻拍别人的视频，一条打分 23/40。

“之后（最终）”的 5 条待审全来自名单：@ChrisGwinnLA（29/40）、@k_matsumaru 的《名门魔女对军队》、@BGKuaci 的 Cantika 和 Ember、@PUNPUNinuhime 的《The Last Piece》（各 28/40）、@Andrew_McGivern（27/40）。15 条拒稿：

- 名单作者 9 条，大多是作者自己的非短片帖子：代码画的动画（@studio_oneroom）、webcam 音乐 app 演示（@HashemGhaili）、开箱 vlog（@PJaccetturo）、调色工作流演示（@Uncanny_Harry）、4DGS 测试（@Arata_Fukoe）、讲创作者计划赚钱的图解（@NVTDanh）、概念车氛围片（@Diesol）、换头的别人的视频（@cfryant）、动作迁移演示（@JoshDaws，21/40）。名单每人只取 30 天里点赞最多的一条，最热的那条不一定是成片。
- 关键词 6 条全拒：日文查询的 @RatteSub 那条是获奖公告卡、@yoshi_visuals 自称“没用视频生成 AI”的 three.js 动画、@Nagisa_Creation（23/40）；英文查询的两条是转发别人视频的感叹帖（“This AI animation is giving me goosebumps”），一条是工作流讲解。

其中“没用生成 AI”（3 条）和转发感叹帖（2 条）现在由预过滤先挡掉（`no generative AI in the pictures`，`repost` 加了一种句式），不再花模型调用。

第一版里名单那一批漏掉了一条 4.6K 赞的帖子：X 的时间线只保留视口附近的帖子，`readRows` 滚完才读，读到的只是最后一屏。改成每滚一次读一次后，名单来的候选从 10 条变 14 条。

## 没验证的

- 这是一天的一次对比，样本小；两次“之后”的收稿数（1 和 0）都在噪声范围内，能确定的是候选数和进待审的条数（1 → 5）。名单作者里有几位点赞常在 50 以下，点赞下限 50 会让他们的帖子很少进来。
- 定时任务用默认配置（Profile 1）这一点只在手动运行里验证过，要等明天 10:00 的运行确认。
- 日文查询放行的帖子里教程不少（这次两条被模型拒成“教程”），如果连续几天都是这样，应该把点赞下限再提高或删掉这条。
