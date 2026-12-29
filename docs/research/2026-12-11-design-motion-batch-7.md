# 设计与动效素材第七批（2026-12-11）

维护者 2026-12-11：继续找设计和动效的素材进网站，X 为主要来源（创作者自己发的原创设计、动效作品），做法照第六批（#464、#465，`docs/benchmark.md`，`website/scripts/screening-rubric.mjs`），质量优先，目标 10–15 条。不收工具清单、赚钱帖、转发、转载、性暗示和廉价梗；视频只收 AI 创意视频且不要中文视频（这批的作品都进动态设计分区，不进视频页）；避开已收录的作者和作品；不碰 Vimeo。

这批开头由另一个 worker 做，它跑完两轮 X 搜索、给第一轮做完帧图后被系统打断，没有留下提交。我接手后沿用它的搜索结果和帧图，没有重搜这两轮，然后补了第三轮、打分、生成条目。

## 做法

- **X**（唯一来源。Ego Lite，Profile 1，搜索间隔约 18 秒，每个词往下滚 3 屏）：3 轮，36 个搜索词（`#creativecoding`、`#genart`、`shader`、`title sequence`、`wordmark`、`装丁`、`#threejs`、`icon design`、`package design`、`#codevember`、`motion pieces`、`モーショングラフィックス`、`ロゴデザイン` 等；第三轮有 3 个词超时没出结果）。去掉库里、各收件箱、`benchmark.json`、`x-discovery.json` 的 `skipHandles` 和以往研究记录里出现过的作者后，用公开的 syndication 接口给约 50 条作者本人作品帖做了 3×3 视频帧图或下了原图，先自己看图筛掉一批，28 条进了打分。
- **筛掉的**（没进打分）：工具和资源清单（“After Effects has a new enemy … 14 free GitHub repos”一类，choopyplug1、AZ1Z1M、N01ennn、m4lkxx、shmidtqq、jjncck、maxinspo）、产品预告（Rahzell83 的树生成器“Coming soon”）、课程和教程（ducthangds、Khlaseek_dsgner、404_nyalum）、性暗示（StudiAberration 的三维女性角色）、别人的作品或影视（caskalll 在 Framestore 做的《海洋奇缘》片头 R&D 用的是迪士尼角色；yixiang6688 的 CD 架里全是别人的专辑封面；Stefinat 的帖子图是同人插画）、加密 / NFT、转载和媒体账号（TweetsByTBI、esc_asia），以及作品弱或只是界面截图的（iconists 只看到手机上的 App、iconwerk、thingnld、so_osin、CodeswithClara、timeomagbitse、PatHeintzmann、GailMyerscough、malikyoloo、Ire__oluwa、studiobakers、troubled_duck、korodesign、rejinperetto）。

## 打分

和第六批同一套：`rubricBlock` / `answerBlock` / `parseScreening`，调 `claude -p`（只给 Read 权限，读帧图或原图）。视频给 9 帧的 3×3 帧图，图片帖给 X 中等尺寸的前 4 张图，再加作者原话。这批全部用设计标准。≥ 34 收，27–33 待审，< 27 拒。分数都是模型按标准打的，我没有改分。

这批分数整体偏高：28 条里 25 条 ≥ 34。所以收哪 15 条主要按分数从高往低排，同分时照顾动静搭配；没收的够线条目都列在下面的待审里。

笔记我看帧图后改了几处：

- dn0t_ 的词条例子里模型写了「切士」，帧图上是「切土（きりど）」，删掉了这个例子。
- kogisorio 的内托上看不出“成员名单”，删掉了这句。
- 11 条进中文首页第一页的，中文和英文笔记都压短了（见“检查”），仍是“想法 / 素材 / 手法”三段，只删了次要的素材细节，没有加新说法。

## 收进来的 15 条

全部是 X `social-post`，分区都是动态设计（practice），英文标 `translations.en.status: "draft"`。打分记在 `x-post-inbox.json` 的 `libraryScore`，属性写进 `reference-facets.json`（`reviewedBy: "agent"`，看帧图和原图核对），视频封面和图片写进 `x-media.json`（`x-media.mjs`）。“首页”一列是本地生产构建的中文首页按默认排序（Curated）的前 30 里的位置；英文是草稿，生产环境的英文首页不显示。

| 条目 | 作者 | 分 | 动/静 | 标签 | 首页 | 为什么 |
|---|---|---|---|---|---|---|
| `x-tonasy99-825399` Drumtype | とな（@TONASY99） | 44 | 动 | Interaction | 第 1 | 鼓机每打一下就出现那个声音的字，可变字体按音色变形，可以自己打节奏 |
| `x-aaronjbecker-248033` One Ocean, One Year | Aaron Becker（@AaronJBecker） | 42 | 动 | Motion | 第 2 | Spilhaus 投影下全球海水连成一片，一年的洋流和水温在固定图框里流动 |
| `x-david_rudnick-615492` Rocastle | David Rudnick（@David_Rudnick） | 42 | 动 | Motion | 第 4 | 阿森纳识别系统的第三套字体，一副哥特骨架分实心和内描线两版 |
| `x-inc_bullet-144031-04` 富然 | 小玉 文 / Aya Codama（@inc_bullet） | 42 | 静 | Branding | 第 5 | 透明瓶上的白色书法和远处雪山叠成风景；日本字体年鉴 2027 包装部门最佳作品。按第 4 张图收 |
| `x-toarukanshiin-999378` KATAKATA | とある / ago（@Toarukanshiin） | 42 | 动 | Motion | 第 7 | 圆方三角在纸面和立体之间折叠、堆叠、压扁，3D 保留孔版印刷的墨线和网点。作者写了 Claude Opus 5.5 + AE + Blender，标 `ai: true` |
| `x-julianleiss-879113` Poema de los dones | Julián Leiss（@julianleiss） | 41 | 动 | Motion | 第 8 | 把博尔赫斯的一首诗当数据读，长出句法树、图表和三维形态。作者写了 Paper + Opus 5.5，标 `ai: true` |
| `x-nagasawa_item-900725` Move by Hand | nagasawa（@nagasawa_item） | 40 | 动 | Interaction | 第 11 | 磨砂玻璃后的一只手把网页推上去，指腹贴住玻璃时内容才动 |
| `x-funnysandwich1-859777` 站得越久房子越高 | funnysandwich（@funnysandwich1） | 39 | 动 | Interaction | 第 14 | 美术馆里的互动装置，观众停留越久小房子长得越高；作者写明手写 Processing、没用 AI |
| `x-n0isivy-780648-01` Sunset Selections | noisivy（@n0isivy） | 39 | 静 | Branding | 第 16 | 把混音合辑 CD 做成夕阳赛车游戏的 HUD，一张赛道插画在每个载体上换裁切 |
| `x-dn0t_-555159` Yosegi | ayat（@dn0t_） | 38 | 动 | Motion | 第 25 | 日语接龙排成寄木细工式拼花，递归切格、逐字打出 |
| `x-javpixel_art-110195` Train of Thoughts | Jav（@javpixel_art） | 38 | 动 | Motion | 第 26 | 灰白等距城市里的高架列车，每节车厢是一个乘客的心事 |
| `x-tamio-164950-02` QUANTUM | GraphersRock（@Tamio） | 37 | 静 | Branding | — | TM NETWORK 专辑包装，模糊色场被硬边色块切开，巨大的 Q 横跨折页。按第 2 张图收 |
| `x-wadada_kr-734004-01` Glow Up | WADADA（@wadada_kr） | 37 | 静 | Branding | — | RESCENE 迷你专辑做成蕾丝、布标、香皂压印的手作收藏盒。按第 1 张图（封面，没有成员照片）收 |
| `x-kogisorio-539408-01` 感情をサボらない | kogisorio（@kogisorio） | 37 | 静 | Branding | — | 一颗手绘心被镭射彗星击中，镭射只用在彗星和星星上。按第 1 张图收 |
| `x-maximeheckel-787474` 油画着色器 | Maxime（@MaximeHeckel） | 37 | 动 | Motion | — | 程序化分层笔触带厚涂法线，会受光，把画面实时转成油画 |

- 10 条动态、5 条静态。中文首页前 30 里有 11 条（第 1、2、4、5、7、8、11、14、16、25、26 位），其余 4 条在翻页之后。第六批原来在前 30 的几条因此往后挪了。
- X 占 15/15 = 100%。
- 包装和专辑都标 Branding（标签说明里“identity and packaging stills”），单张图条目带 `post.photo`。
- 两条 `ai: true`：Toarukanshiin、julianleiss，都是作者自己在帖子里写了模型名。Julián Leiss 的简介是设计师（曾在 Auth0 / Okta），不是 Paper 的员工，所以不算工具推广。
- Drumtype、Move by Hand、站得越久房子越高标 Interaction，属性里都带 `editorial` 风格或不写 UI 组件，`rubricFor` 仍按设计标准算，和打分时一致。
- javpixel_art 写了用 Anatomy 这个创意编码工具；帖子讲的是作品怎么做的，不是在推工具，所以收了。AaronJBecker 帖子里有一句“Now also a print”，主体是地图动画，不算卖货帖。

## 待审（没有发布，等维护者定）

每条都在 `x-post-inbox.json` 里，`status: "review"`，带 `draft` 卡片，可以直接用 `review-queue.mjs` 收。待审行的草稿笔记是模型原文，我没逐条核对，收之前要再看一遍。

**拿不准的（1 条）**

| 候选 | 分 | 为什么没发布 |
|---|---|---|
| [Blade Runner 2099 片头](https://x.com/raoulmarks/status/2126145472662573134)（@raoulmarks） | 41 | 片头设计师本人发的正片片头，做得很好。但这是真实影视 IP，第一帧是演员镜头。第六批拒过“真人肖像和真实影视”（那两条是同人海报，性质不同），这条由维护者定 |

**够线、只因超过 15 条目标没发布的（9 条）**

| 候选 | 分 | 说明 |
|---|---|---|
| [程序化人眼](https://x.com/__rockbiter/status/2114728296034226583)（@__rockbiter） | 37 | 七天只做一只眼睛，没有贴图和模型；作者是 Studio Freight 的创意开发 |
| [草莓箱](https://x.com/____foxy____/status/2112066426060366332)（@____foxy____） | 36 | 给当地草莓农户做的复古兔子纸箱，1.7 万赞；帖子是 7 秒手机视频加两张图 |
| [K0-1 字标](https://x.com/_zuji/status/2114161307494789256)（@_zuji） | 36 | 六角螺母和准星拼成的字标，概念稿 |
| [可变字体海报](https://x.com/fukajihiromasa/status/2099484123199127976)（@fukajihiromasa） | 35 | 12 秒的可变字体动画实验 |
| [Fractal Flames](https://x.com/_unshift/status/2118488467479110052)（@_unshift） | 35 | 一百万粒子画成纸上洇墨；更像生成艺术习作 |
| [SDF Phase Diagram](https://x.com/rettuce/status/2114587457421533407)（@rettuce） | 35 | 融球做成材料相图；生成艺术习作 |
| [Bloom Sun](https://x.com/adityafinal_psd/status/2118374027592974821)（@adityafinal_psd） | 35 | 给 Sol 注册页做的状态着色器，只有一个元素 |
| [Rêvélateurs 片头](https://x.com/COSAMCREATIONS/status/2130633875093385286)（@COSAMCREATIONS） | 35 | 平涂着色的三维暗房场景变成字标；帖子只写了“flat color shaders”，没说片子是给谁做的 |
| [Membrane](https://x.com/grgrdvrt/status/2123708110942650431)（@grgrdvrt） | 35 | Codevember 习作，单细胞破裂，对设计工作可借鉴的少 |

**按分数在待审区的（3 条）**

| 候选 | 分 | 说明 |
|---|---|---|
| [Kelp](https://x.com/_pwd_/status/2122691983680635088)（@_pwd_） | 33 | 俯视锦鲤水草，原创 3：俯视鲤鱼池是常见题材 |
| [Enter the Spectrum](https://x.com/rathniley/status/2123437162821763476)（@rathniley） | 33 | WebGL 渐变球，原创 3：常见样子 |
| [彩虹着色器转场](https://x.com/saintdsgn/status/2122389933327524262)（@saintdsgn） | 31 | 页面内容是 lorem ipsum，效果就是全部 |

## 检查

- `npm test --prefix website`：318 个全过；合进最新 master（#468、#469）后 326 个全过，首页单元仍是 15.50 KB，首页位置不变。第一次跑有 1 个没过：首页单元预算（`inspiration-split.test.mjs`，16 KB）中文是 17.1 KB。原因是 11 条新的 X 帖子排进了中文首页第一页，每张卡片带着帖子原文和整段中文笔记。我把这 11 条的中英笔记都压短（中文从 200–320 字压到约 130–170 字），降到 15.50 KB（master 是 14.28 KB）。测试注释说 CI 的 x64 机器上 gzip 大约多 0.35 KB，算下来约 15.85，离线很近。
- `npm run build --prefix website`：通过，预渲染 1033 个路由（合进 master 后 1035 个）。
- `PLAYWRIGHT_CHANNEL=chrome npx playwright test -c landing.config.mjs`（含 `text-card.spec.mjs` 和首页 120 KB 预算）：153 个通过，2 个跳过。
- 署名：noisivy 和 David Rudnick 的 X 显示名是装饰字符和藏文字母，条目的 `publisher`、`designer` 改成他们的名字，`post.author` 保留原样。
- 下载的帧图、原图只在临时目录，没有进仓库。

## 主人的决定（2026-12-12）

维护者 2026-12-12：待审里够线、只因超过 15 条目标没发布的 9 条全部收；Blade Runner 2099 片头（真实影视 IP）和按分数待审的 3 条（Kelp、Enter the Spectrum、彩虹着色器转场）不收。用 `review-queue.mjs accept` / `reject` 执行，13 行都记 `decidedBy: "owner"`；`x-media.mjs` 补了 9 条的视频和图片记录，属性写进 `reference-facets.json`（`reviewedBy: "agent"`）。

收之前把 9 条草稿笔记逐条对照原帖和视频帧（每段视频 12 帧）、原图核对，改了这些：

- **程序化人眼**（@__rockbiter）：页面左上写着“RANDOM-EYES is the eye configurator nobody asked for”，菜单是换虹膜、换肤色、换取景、调焦、拍快照；页脚写着“made with Three.js and Opus 5.5”，所以标 `ai: true`，名字改成 Random-Eyes。草稿里虹膜颜色的顺序是编的，改成列举。
- **草莓箱**（@____foxy____）：草稿把两面写反了：“STRAWBERRY”在短边，农场名“ABふぁーむ / いちご”和两只兔子在带提手孔的长边。另外删掉没有依据的“柔版印刷”。
- **K0-1 字标**（@_zuji）：基本准确；背景是放大的 0 字轮廓，第二张图的字标横贯底部而不是出血。
- **可变字体**（@fukajihiromasa）：帖子有 4 段视频，草稿只写了第一段海报；补上另外三段（“sayyes”拼出杯子、沙漏、瓶子，满屏“ok”的字重波，字重拼出 A、N、U）。名字去掉“poster”。卡片只放第一段。
- **Fractal Flames**（@_unshift）：“粒子越密越深”是从画面看出来的，帖子没写，措辞改成看到的效果；“变换函数不断切换”删掉。
- **SDF Phase Diagram**（@rettuce）：画面标题下写着东京的大气相场（温度-湿度、Open-Meteo 预报），草稿没提；帖子没说气象数据是否驱动形状，笔记照实写。
- **Bloom Sun**（@adityafinal_psd）：和画面一致，没改笔记。
- **Rêvélateurs 片头**（@COSAMCREATIONS）：字标是“Rêvélateurs films”（不是 film）；片名不是写在一张相片上，而是两只手举起一张白纸，字在纸上显影，镜头再推进到字标。改了名字和这一段。
- **Membrane**（@grgrdvrt）：画面里有手形光标在拖细胞核，补上；细胞是紫红色。

Bloom Sun 的属性一开始写了 `loader` 组件，这会让 `rubricFor` 把一条 Interaction 改按产品标准算，和打分时不一致（`library-rank.test.mjs` 拦下了），去掉了。

**首页位置**：本地生产构建，中文首页默认排序（Curated）。9 条都没进前 30：人眼第 41，K0-1 第 79，草莓箱第 81，Membrane 第 136，Rêvélateurs 第 139，Bloom Sun 第 142，SDF 第 145，Fractal Flames 第 146，可变字体第 148。中文首页单元 15.49 KB，和收之前一样（第一页没变）。

**测试**：`review-queue.test.mjs` 加了一条用真实数据的检查：每个 published 行的条目都在库里，主人拒绝的行不留草稿，主人拒绝的 X 帖子不会从别的行进库。`landing.spec.mjs` 里作品集帖子那条测试原来假定 Behance 条目在品牌分类第一页，新收的两条品牌把它挤到第 31 位，改成先加载全部卡片再找。
