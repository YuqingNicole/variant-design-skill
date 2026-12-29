# 设计与动效素材第八批（2026-12-12）

维护者 2026-12-12：继续找设计和动效的素材进网站，X 为主要来源（创作者自己发的原创设计、动效作品），做法照第六、七批（#464、#465、#470、#472，`docs/benchmark.md`，`website/scripts/screening-rubric.mjs`），质量优先，目标 10–15 条。不收工具清单、赚钱帖、转发转载、性暗示和廉价梗、非原创、涉及真实影视或别家品牌的戏仿；视频只收 AI 创意视频且不要中文视频（这批的作品都进动态设计分区，不进视频页）；每个作者尽量只 1 条；避开已收录和已拒绝的作者和作品，以及 #477 下线的同类（手机拍屏幕、没有完成作品的录屏）；不碰 Vimeo。新条目按 #474 的新标签体系打标。

## 做法

- **X**（唯一来源。Ego Lite，Profile 1，搜索间隔约 17 秒，每个词往下滚 4 屏，`-filter:replies -filter:quote`，按发布时间和点赞数设下限）：6 轮，92 个搜索词，其中 10 个没出结果。
  - 设计类：`"logo animation"`、`"type specimen"`、`"variable font"`、`"book design"`、`"editorial design"`、`risograph`、`"album artwork"`、`"wayfinding"`、`"data visualization"`、`"poster design"`、`"lettering"`、`"type design"`、`"identity system"`、`"visual identity"`、`"letterpress"`、`"zine" design`、`#typography`、`パッケージデザイン`、`ブックデザイン`、`ポスターデザイン`、`タイポグラフィ 作品`、`作字`、`エディトリアルデザイン`、`フライヤーデザイン`、`レタリング`、`装丁`、`그래픽디자인`、`레터링`、`브랜딩 디자인` 等。
  - 动效类：`"motion design"`、`#motiondesign`、`"after effects"`、`#aftereffects`、`webgl`、`shader`、`#threejs`、`#webgpu`、`"geometry nodes"`、`#cinema4d`、`houdini`、`touchdesigner`、`"p5.js"`、`"ui animation"`、`"title sequence"`、`"kinetic typography"`、`"motion graphics"`、`モーショングラフィックス`、`ロゴアニメーション` 等。
- 去掉库里、各收件箱、`benchmark.json`、`x-discovery.json` 和以往研究记录里出现过的作者后，用公开的 syndication 接口给约 45 条作者本人作品帖做了 3×3 视频帧图或下了原图，先自己看图筛掉一批，19 条进了打分。
- **筛掉的**（没进打分）：
  - 工具、课程、提示词和产品发布：一批“After Effects 替代品 + N 个 GitHub 仓库”帖（jjncck、cnemalek、Jonnyhlkw、theozguratillay、wuyi_ai、Bitturing）、AE 脚本和插件（avar1s_、aescripts、26Kyozora、daveylovescode）、课程（404_nyalum、___ooodesign___）、GPT Image / NAI 提示词帖、产品和游戏发布（madebykframe 的 Pinty 发布视频、FrostPunchDev、motion_so、krea_ai）。
  - 转载和非原创：tokufxug（注明转自 GenAI Works）、kfontsrc（转 In The Graphics）、chutononanika（转 Behance）、aratanagara（在研究别人的阿拉伯文编辑设计）、Eonway_Ying（历史字体资料）、mooktty（转介研究组作品）。
  - 手机拍屏幕或软件界面录屏（#477 同类）：Ninjaristic_ 的字标动画、helloharuko 的纸灯帖、bantyoLeo 的 Houdini 界面录屏。
  - 涉及别家品牌或真实人物：h_wr_（新闻海报里用了现代汽车标志）、arc_frame（Casablanca、Reserved 等品牌的海报）、lukefenstemaker（GTA VI）、imdhav（电竞战队）、nishvisualz（拼贴里有真人照片）。
  - 其他：r_oxoki 的 CD 包装（主视觉是短裙动漫少女，拿不准，没收）；作品弱或只是技术测试的 nikitakoshi、jhorikawa_err、you16_0823、Yamacube_、Designedgepro、dmitri_builds、talkaboutdesign、PuttiMW、ngsm、M_Pierini、KurtMoerman4；以往批次判过的 yixiang6688、troubled_duck、olegcoada、dariusdan。
- **X 发现名单**：这次没有改 `x-discovery.json`。名单和搜索组都是给视频页每周找 AI 创意视频用的，加设计作者或设计搜索词会把这批作品当视频候选去筛，不合适。要给设计作品单独建一个每周发现，得先定一组新的搜索词和打分出口，由维护者决定。

## 打分

和第六、七批同一套：`rubricBlock` / `answerBlock` / `parseScreening`，调 `claude -p`（只给 Read 权限，读帧图或原图）。视频给 9 帧的 3×3 帧图（帖子有几段视频就给几张），图片帖给 X 中等尺寸的前 4 张图，再加作者原话。motionigor 的喝水记录界面用产品界面标准（`rubricFor`：Interaction 加控件），其余都用设计标准。≥ 34 收，27–33 待审，< 27 拒。分数都是模型按标准打的，我没有改分。

- helloharuko 第一次打了 35，但三个打分进程同时写结果文件，这一条的记录被覆盖丢了；我单独重打一次，是 34，记录里用的是 34。
- 19 条里：17 条 ≥ 34，KarimBeyrouti 31，iino_design 被判 `not-original`（帖子只写了“海报设计存档”，几张夜店传单风格不一，其中 WOMB 那张像是低清截图）。iino_design 的简介是设计师，这几张也可能是本人作品；模型拿不准作者就按规则否决了，我没有推翻，记成 `rejected`。

笔记我对照帧图和原图逐条改过：

- 删掉看图核实不了的细节：SarialUmut 第 4 张的“01h–36h 读数”“红色 46.5”，HiroQuazu《音信 32》的“木版印”，mynameis_bean_ 的“合成到封面上”。
- 补上帖子里写了、模型没写的：catelloo_ 写明代码是 Claude 写的、美术和设计决定是自己的；luruke 写明模型来自 PenGPT；Min_the_ 是作者的第一款字体。
- luruke 的条目名改成网站本身的名字 Penna（模型写成了 “PenGPT handwriting pen”）。
- 进中文首页前 30 的 5 条，中英笔记都压短了两次（见“检查”），仍是“想法 / 素材 / 手法”三段，只删了次要的素材细节。

## 收进来的 13 条

全部是 X `social-post`，分区都是动态设计（practice），英文标 `translations.en.status: "draft"`。打分记在 `x-post-inbox.json` 的 `libraryScore`，属性写进 `reference-facets.json`（`reviewedBy: "agent"`，看帧图和原图核对），视频封面和图片写进 `x-media.json`（`x-media.mjs`）。“首页”一列是本地按默认排序（Curated）算出的中文首页前 30 里的位置。

| 条目 | 作者 | 分 | 动/静 | 标签 | 首页 | 为什么 |
|---|---|---|---|---|---|---|
| `x-glamgraph_d-454963-02` 作字林 SAKUJIRIN | 林 こうき（@glamgraph_d） | 43 | 静 | Print | 第 2 | 作字作品集，每个词的字形演出它的语源；日本字体年鉴 2027 入选。按第 2 张图收 |
| `x-__i_hinata-526171-01` Typographic Wavy Noise | 日向曖（@__i_hinata） | 40 | 静 | Print | 第 13 | 字印在水溶纸上放进水槽，随水流重排后再转印成 A2 成品；日本字体年鉴 2027 入选。按第 1 张图收 |
| `x-aosorayuri24-130101` 天使たちの白い箱庭 | れい亜（@aosorayuri24） | 40 | 动 | Print | 第 14 | COMITIA 原创画集，8 处刀模开窗对准下一页的画；视频是手持翻书，拍的是印好的成品（#477 保留的同类） |
| `x-mynameis_bean_-103955-03` 愛花 ribbon lettering | 콩（@mynameis_bean_） | 39 | 静 | Print | 第 20 | 写真集封面的缎带字，从单线骨架到真缎带摆拍。按第 3 张图收 |
| `x-takemeout-808073-01` Lettering postcards in risograph | Paula Cruz（@takemeout） | 39 | 静 | Print | 第 21 | 两色孔版手写字明信片，叠印当描边、网点做浅色。按第 1 张图收 |
| `x-hiroquazu-007708-01` パンパ 3 and three more print pieces | Hirokazu Matsuda（@HiroQuazu） | 38 | 静 | Print | — | 短歌志封面、课程合订本、工作坊传单、《音信》，每件靠一个图形撑起。按第 1 张图收 |
| `x-6hpmplp6-142692` Taisho University centenary identity motion | 大橋史（@6HPMPLP6） | 37 | 动 | Motion | — | 大正大学百年 CI 动态，一个方块和它的缝隙长成整套纹样 |
| `x-sarialumut-630451-01` Geotech data posters | Umut（@SarialUmut） | 36 | 静 | Poster | — | 给岩土科技初创做的数据海报，样本嵌在满版钻孔读数里。按第 1 张图收 |
| `x-min_the_-623987-01` Zoom! display typeface | min（@Min_the_） | 36 | 静 | Poster | — | 圆形字母做成可相交的连字替代字；日本字体年鉴 2027 入选。按第 1 张图收 |
| `x-luruke-341388` Penna | Luigi De Rosa（@luruke） | 36 | 动 | Interaction | — | 浏览器里一支写实的笔逐笔手写，笔迹由模型实时预测。没标 `ai`（见“拿不准的打标”） |
| `x-prettyoddtype-329402-01` TWS "Call My Name" title lettering | 팟（@Prettyoddtype） | 36 | 静 | Poster | — | 给 TWS 单曲做的韩英双语标题字，作者本人发的委托作品，不是戏仿 |
| `x-catelloo_-999321` Parametric rim generator | catelloo（@catelloo_） | 35 | 动 | Motion | — | 自写的 C4D 参数化轮毂插件，轮毂在镜头里连续变形。作者写明代码用 Claude 写，标 `ai: true` |
| `x-motionigor-230357` Drink Water | Igor（@motionigor） | 35（产品界面） | 动 | Interaction | — | 喝水记录的刻度尺选择器和进度条，数字滚动和填充一起动；干净的界面渲染，不是拍屏幕 |

- 5 条动态、8 条静态。中文首页前 30 里有 5 条（第 2、13、14、20、21 位），其余 8 条在翻页之后。
- X 占 13/13 = 100%。13 个作者在库里都只有这一条。
- 单张图的条目都带 `post.photo`，标签在 Branding / Illustration / Poster / Print 里选；aosorayuri24 的翻书视频照 #477 保留的 zine 翻书条目标 Print。
- 一条 `ai: true`：catelloo_（作者写了代码用 Claude 写）。luruke 没标，见下。

## 待审（没有发布，等维护者定）

每条都在 `x-post-inbox.json` 里，`status: "review"`，带 `draft` 卡片，可以直接用 `review-queue.mjs accept` 收。helloharuko 的草稿笔记我对照原图改过；另外 4 条是模型原文，没逐条核对，收之前要再看一遍。

**拿不准的（1 条）**

| 候选 | 分 | 为什么没发布 |
|---|---|---|
| [Kagerou 字体](https://x.com/d_obana/status/2125470560297853391)（@d_obana） | 36 | 尾花大辅每月一款的“尾も白いの文字”，陽炎主题，CLEAR 和 HAZE 两种字重，3217 赞，作品很好。但帖子附了免费下载链接和密码（限期到 12/25），可能算资源赠送。由维护者定 |

**够线、只因超过目标没发布的（3 条）**

| 候选 | 分 | 说明 |
|---|---|---|
| [もじぐるみ](https://x.com/flopdesign/status/2122260872638935409)（@flopdesign） | 35 | 线→面→立体的玩偶字体，日本字体年鉴 2027 审查委员奖；帖子只有一张图，年鉴通知书压在作品上面，卡片会先看到通知书 |
| [程序化十字绣蔬菜](https://x.com/helloharuko/status/2123441221783675222)（@helloharuko） | 34 | C4D 程序化十字绣生成器；原创 3，作者自己说“没什么革命性” |
| [Paradigm 识别系统](https://x.com/sashabirukoff/status/2122747827700813885)（@sashabirukoff） | 34 | 电子表格单元格堆成的品牌图形；原创 3，规范页是常见的瑞士风科技品牌样子 |

**按分数在待审区的（1 条）**

| 候选 | 分 | 说明 |
|---|---|---|
| [Procedural IK house centipede](https://x.com/KarimBeyrouti/status/2129009812599939127)（@KarimBeyrouti） | 31 | three.js + WebGPU 的程序化蚰蜒，偏技术习作 |

## 拿不准的打标

按 #474 的规则，只在确定时打标。下面这些没有硬打，或者打了但想请维护者看一眼：

| 条目 | 情况 |
|---|---|
| `x-luruke-341388` | 没标 `ai`：笔迹由一个 600 万参数的生成模型（作者注明来自 PenGPT）实时预测，是作品的核心。但它不是“作者用 AI 做出了作品”那一类。如果“AI 参与制作”也包括作品里跑着模型，应加上 `ai: true` |
| `x-__i_hinata-526171-01` | 没打“手作感”：成品是水流加水溶纸这种物理过程做出来的，但不是手工材料的样子；没打色调：第 1 张图一半是蓝光照片、一半是白底说明 |
| `x-6hpmplp6-142692` | 没打“浅色”：白底和满屏紫底交替出现，各占一部分 |
| `x-glamgraph_d-454963-02` | 没打“浅色”：灰纸拍在灰底上，偏中间调 |
| `x-sarialumut-630451-01` | 按展示的第 1 张图打了“深色”；同一组的另外三张是米色、苔绿和灰底。土芯和岩石的照片可能是生成的，帖子没说，`ai` 没标 |
| `x-catelloo_-999321`、`x-sarialumut-630451-01` 等 8 条 | 行业留空：轮毂、岩土、个人字体和画集在行业词表里没有合适的值 |
| `x-motionigor-230357` | 行业标了“健康”，但这是一个概念界面，不是上线的产品 |
| helloharuko（待审） | 草稿属性没写进 `reference-facets.json`；收的时候“手作感”要定：画面是数字渲染，但看起来就是十字绣 |

## 检查

- `npm test --prefix website`：347 个全过（含首页单元 16 KB 预算）。
- 首页单元：第一次中文是 15.70 KB（master 15.48），CI 的 x64 机器上 gzip 大约多 0.35 KB，会超过 16 KB 的线，所以先把进首页前 30 的 5 条中英笔记压短。推上去后 CI 的首页脚本预算（`lab budget`，`/` 是英文首页）量到 120.3 KB，超过 120 KB 的线：英文单元从 14.02 涨到了 14.29 KB（预览环境的英文首页显示草稿）。于是把这 5 条的中英笔记再压一次（中文约 75–90 字，英文约 230–260 字符，仍是“想法 / 素材 / 手法”三段），现在中文 15.24 KB、英文 14.00 KB，都不比 master（合并 #477 后 15.48 / 14.02）大。首页没有加任何代码。
- `npm run build --prefix website`：通过，预渲染 1075 个路由（合并 #477 后）。
- `PLAYWRIGHT_CHANNEL=chrome npx playwright test -c landing.config.mjs`（含首页脚本 120 KB 预算）：改完测试后整套重跑，163 个通过，2 个跳过；合并 master、再压笔记后又整套跑了一次，163 个通过，2 个跳过。
  - 第一次跑，`text-card.spec.mjs` 的 4 个首页用例都没过（master 上同样的用例 4 个都过）。原因：这个测试在“最近收录”排序的首页里找最新一个文字卡网站（leslie），一直点“加载更多”直到找到。新加的 13 条把 leslie 从第 112 位推到第 125 位，而作品流每页只有 100 张，第 125 张在第 2 页，“加载更多”到 100 张就没有了。改了测试：加载完一页还没找到，就点“下一页”。改完 5 个用例都过。
  - `inspiration-browsing.spec.mjs` 的详情转场用例第一次没过，单独重跑通过；它只看网站分区，这批条目不在那里。
- 署名：条目的 `publisher`、`designer` 用作者的名字，`post.author` 保留 X 显示名原样（例如 れい亜 的显示名带着 COMITIA 摊位号）。
- 下载的帧图、原图只在临时目录，没有进仓库。

## 补收待审 4 条（2026-12-13）

PR #478 合并后，维护者对待审的决定是全部收，KarimBeyrouti（31）不在这次决定内，仍待审。用 `website/scripts/review-queue.mjs accept` 收了 4 条：

| 条目 | 作者 | 分 | 作品流位置（默认精选排序） |
|---|---|---|---|
| `x-d_obana-853391-01` Kagerou | 尾花 大輔（@d_obana） | 36 | 85 |
| `x-flopdesign-935409-01` もじぐるみ | フロップデザイン（@flopdesign） | 35 | 150 |
| `x-sashabirukoff-813885-01` Paradigm identity system | sasha birukoff（@sashabirukoff） | 34 | 153 |
| `x-helloharuko-675222-02` Procedural cross-stitch vegetables | Haruko Hayakawa（@helloharuko） | 34 | 156 |

都不在中文首页前 30，首页单元没变（中文 15.23 KB、英文 14.00 KB）。

- **草稿核对**：收之前对照原帖和图逐条改了笔记（待审行的草稿是模型原文）。
  - Paradigm：标志是“切掉一角的方块”，不是“缺角单元格”；Infinite Cells 的“伪 3D”改成指南原话的意思：全部由 2D 矩形叠成。
  - Kagerou：HAZE 版本是错开在每行右下方、颜色更淡的一层，不是“半透明叠在后方”；右边竖排的是 HAZE 字形，不是“HAZE”四个字母。
  - もじぐるみ：没写“假名”，图上认不出是哪几个字；“成百上千”改成“上百个”；写明获奖通知书压在画面中间。
  - 十字绣：帖子没说颜色从照片取样，改成“像从照片取样”。
- **十字绣的“手作感”**：打了。#474 的定义是“手工用实物材料做的，或者看起来像”；这组图是 Cinema 4D 渲染，但每一针都有线的粗细和阴影，看上去就是绣品，属于“看起来像”。同时打了“三维渲染”，两个一起说明是数字做的手工感。
- **Kagerou 的下载链接**：帖子正文带免费下载链接和密码（期限到 12/25），维护者知情仍收。卡片的帖子原文照存，笔记里没有提下载。
- **拿不准、没硬打的**：
  - Paradigm 的行业：产品是从表格发外联邮件的工具，可能算“协作与效率”或“AI 产品”，帖子没说，留空。色调没打：白底页和黑底页各半，还有一块电蓝。
  - もじぐるみ：没打色调（红底白字，不算“浅色”，也不确定算“高饱和多彩”）；图是展板的实拍，没打“摄影主导”，因为看的是渲染字形不是照片本身。
  - 十字绣：没打“高饱和多彩”和“俏皮”；介质打的是“三维作品”，也可以算“插画”。
  - Kagerou：细线大写带新艺术风格的装饰味，没打“复古”；介质打“字体设计”，卡片标签是 Poster（单图条目只能用 Branding / Illustration / Poster / Print）。
- 4 条都没标 `ai`。
