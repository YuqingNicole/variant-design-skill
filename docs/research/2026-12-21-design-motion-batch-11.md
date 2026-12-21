# 设计与动效素材第十一批（2026-12-21）

维护者 2026-12-21：「继续找设计和动效的素材，最好是 X 上的」。做法照第十批（`docs/research/2026-12-16-design-motion-batch-10.md`，#497）和第九批：X 为主，只收创作者本人发的原创作品，每个作者最多 1 条，动静大约各半，目标 10–15 条。不收的东西同前两批：手机拍屏幕、模糊的半成品、性暗示、血腥、同人和别家 IP、真人肖像、工具/模板/预设/课程的推销和发布、提示词帖、转发和策展号、千篇一律的 AI 渲染；2026-12-16 起也不收用相机或手机拍的视频。

按前两批的教训：

- **多找日文作字和界面动效**。维护者收过的 雪、煮るヴァーナ、恍惚 和 Adi.、Sasha 的界面动效都来自这两类词。
- **不收“某模型做的”展示**。维护者撤下过写明 “Model: GPT-6.3 Astra” 的暗色开关，这批凡是帖子的重点是“用某模型做出来”的都没收。
- **少放待审**。只放 2 条最强的够线条目，27–33 分的一律不放待审。

## 做法

- **X**（唯一来源，没有用 Behance、小红书或 Dribbble 补，X 的量够用）。用 Ego Lite 的 Profile 1，条件统一加 `-filter:replies -filter:quote -filter:retweets`。共 3 轮：
  - **第 1 轮**：`since:2026-12-10 min_faves:40 filter:media`，按“最新”排序，每个词往下滚 4 屏，词间隔 22 秒。61 个词里 59 个读到结果，共 672 行。
  - **第 2 轮**：专找界面动效，`since:2026-12-05 min_faves:100 filter:videos`，按“热门”排序，每词 3 屏，间隔 25 秒。30 个词里 26 个读到结果，共 259 行。
  - **第 3 轮**：标签词，`since:2026-12-08 min_faves:40 filter:media`，按“热门”排序，每词 3 屏，间隔 25 秒。20 个词里 14 个读到结果，共 127 行。
  - 三轮都没遇到 “Something went wrong”。没读到结果的 12 个词是页面 20 秒内没出现帖子（多半是这个条件下没有结果），或一次页面加载超时：
    - 第 1 轮：`shader`（超时）、`"page transition"`。
    - 第 2 轮：`"dynamic island"`、`transition`、`"tab bar"`、`"variable font"`。
    - 第 3 轮：`#デザイン ポスター`、`#レタリング`、`#タイプデザイン`、`#lettering`、`#threejs`、`#blender3d`。
  - 三轮去重后是 949 条帖子，来自 788 个账号。去掉库里、各收件箱、`benchmark.json`、`x-discovery.json`、以往研究记录里出现过的作者，以及 @hero_you__key、@Arata_Fukoe、@PUNPUNinuhime，剩 822 条，来自 714 个账号。
- **用到的词**：
  - 第 1 轮：
    - 日文：`"作字"`、`#作字`、`タイポグラフィ`、`#タイポグラフィ`、`ロゴデザイン`、`ポスターデザイン`、`グラフィックデザイン`、`モーションデザイン`、`ロゴアニメーション`、`モーショングラフィックス`、`装丁`、`タイプデザイン`、`フォント制作`、`文字デザイン`、`レタリング`、`UIデザイン`、`インタラクションデザイン`。
    - 英文：`"ui animation"`、`"micro interaction"`、`"micro-interaction"`、`"interaction design"`、`"motion design"`、`"kinetic typography"`、`"kinetic type"`、`"logo animation"`、`"brand identity"`、`"visual identity"`、`"identity design"`、`"type design"`、`"variable font"`、`typeface`、`lettering`、`"poster design"`、`"poster series"`、`risograph`、`screenprint`、`"book design"`、`"editorial design"`、`"packaging design"`、`"creative coding"`、`p5js`、`shader`、`touchdesigner`、`houdini`、`"motion graphics"`、`"title sequence"`、`"design engineering"`、`"design engineer"`、`rive`、`toggle`、`"dynamic island"`、`"page transition"`、`"hover effect"`、`"icon animation"`、`"scroll animation"`、`"loading animation"`、`"brand motion"`、`"3d motion"`、`generative`。
    - 韩文：`타이포그래피`、`레터링`。
  - 第 2 轮：`interaction`、`prototype`、`"micro-interaction"`、`swiftui`、`toggle`、`"dynamic island"`、`transition`、`"design engineer"`、`onboarding`、`"tab bar"`、`"app icon"`、`"logo reveal"`、`"type animation"`、`"scroll"`、`"hover"`、`"cursor"`、`"glass" ui`、`"loading"`、`"menu" animation`、`"button" animation`、`"slider"`、`"widget"`、`"3d" motion`、`"kinetic"`、`"brand" motion`、`"logo" motion`、`"variable font"`、`shader`、`"creative coding"`、`webgl`。
  - 第 3 轮：`#作字`、`"作字"`、`#タイポグラフィ`、`#ロゴデザイン`、`#グラフィックデザイン`、`#デザイン ポスター`、`#モーショングラフィックス`、`#レタリング`、`#装丁`、`#タイプデザイン`、`#poster`、`#typography`、`#lettering`、`#logodesign`、`#branding`、`#motiondesign`、`#generativeart`、`#creativecoding`、`#threejs`、`#blender3d`。
- **各类词的收获**：
  - 日文词按“最新”排序时噪音很大：X 把 `作字` 拆成单字匹配，混进不少中文时事帖；`ロゴアニメーション`、`モーショングラフィックス` 多是动画官宣、提示词和 VTuber 相关。真正有用的是带引号的 `"作字"`、`#作字`、`レタリング`、`装丁`、`フォント制作`，收了 螺旋、ぽち、十六夜、Reeya、OQ 五位。
  - 英文设计词（`"brand identity"`、`"poster design"`、`"design engineer"`）一半是“收藏这 N 个网站/Skill”的清单帖和招聘帖，但也收到 Yax_buzz、Adrian、Haon、SHIFTBRAIN、Nix。
  - 第 2 轮的界面词（`toggle`、`"loading"`、`"scroll"`）收了 aadi、Ben Gordon、Edo；`"dynamic island"`、`transition`、`"tab bar"` 在这个条件下没读到结果。
  - 第 3 轮的英文标签词大多是同人、域名推销和课程，只收了 Matias Perez（`#creativecoding`）；`#ロゴデザイン` 给了待审的 HINOKI。
  - 韩文词几乎全是偶像相关，这批没收到一条。
  - 收进来的 14 条里：第 1 轮 10 条（Yaxbuzz、rasen1541R、oqworks、pochi___roon、haonfest、SHIFTBRAIN、nixyaka、adriankuleszo、ru30w、Reeya_oekaki），第 2 轮 3 条（AadiChowdhury7、benlgordon、edo_lunardi），第 3 轮 1 条（matiasperz_）。
- **自己看过再打分**：按点赞排序逐条看了文字，挑出 71 条作者本人作品帖取了图：视频做成 3×3 帧图，图片帖下 X 中等尺寸的原图（最多 4 张）。每 6 条拼成一张总览图看过，又筛掉 40 条，31 条进了打分。
  - **取图换了接口**：X 嵌入卡片用的 syndication 接口（`cdn.syndication.twimg.com`，`x-media.mjs` 也用它）这次对所有帖子都回 403，连库里已有的帖子也一样。改用公开的 fxtwitter 接口（`api.fxtwitter.com/status/<id>`）读帖子、作者简介和媒体地址。它返回的视频、封面和原图地址仍是 X 自己的 `video.twimg.com`、`pbs.twimg.com`。
  - 因为 syndication 不通，`x-media.json` 的 14 条记录是按 `x-media.mjs` 的 `pickMedia`/`pickPhoto` 同样的规则，用 fxtwitter 给的地址手工生成的：720p 以内最高的一档做 `video`，码率最低的一档做 `feed`，加上封面、宽高和作者头像。地址都是 X 自己的。syndication 恢复以后可以用 `x-media.mjs --refresh` 重读一遍。
- **筛掉的**（看过图，没进打分）：
  - 工具、素材和推销：rafcespedes（图案生成器 “for everyone to enjoy”）、murad_ux（玻璃 UI kit）、nexgridco（卖纹理）、melodynade（VJ 素材包）、404_nyalum（免费 AEP）、各种“收藏这 N 个网站/Skill”清单。
  - 别家品牌或 IP、同人：tndhjm（THE NORTH FACE 的片子）、hosoi_design（にじさんじ）、BW_Fac（我的英雄学院同人本）、tiyu0710（同人本封面）、pikokappa_3862（真人艺人插画）、seohad（偶像团体字标）、RoberaGeleta（OpenAI 的模型选择器原型）、imdmitreey（Nothing 风格键盘）。
  - 真人肖像：chuuubyy（专辑封面是歌手本人）、YousefEAbouzaid（品牌主图是模特）、samimotion（真人拍摄）。
  - 软件界面录屏：tinybugbot（Houdini）、CHA2trico、Topazmaple（TouchDesigner）、AkayNyah（After Effects）、oskargroth、n1lknarf（编辑器）。
  - 作品弱或太常见：seinocorporatio（老照片）、32Bitsxz、M_Pierini、dwayneferdib、josephdsign、motionbyflox、washukumar531、astrovrsd、fattahzuni、Abstudiobrand、GayaTosh、DesignGuru01、brightglow_、ByMorshedita、erwinsfootstall、_juanrg92、sasj_nl、monobani、acream_1、MotionByLeo、c87nebula、cdvr_szf（水模拟半成品）。
- **作者核对**：fxtwitter 会带回作者简介，31 个打分作者的简介都读过并写进了打分提示。收进来的 14 个作者都是本人发自己的作品：
  - 作字作者：螺旋（谜题作者，做アンビグラム）、ぽち、十六夜、Reeya（作字订制）。
  - 品牌和平面设计师：Yax_buzz（给种子轮公司做品牌）、Adrian（designme 工作室）、Haon（插画师，给自己的世界观做海报）。
  - 设计工程师：aadi、Ben Gordon、Edo、Nix、Matias Perez。
  - 工作室：SHIFTBRAIN。
  - 字体实验：OQ（“表現と展開のアーカイブプロジェクト”）。
- **X 发现名单**：`x-discovery.json` 没有改，理由同第八批。
- **下载的帧图和原图**只放在临时目录，没有进仓库，跑完已删除。

## 打分

和第八到十批同一套：`rubricBlock` / `answerBlock` / `parseScreening`，调 `claude -p`（`--setting-sources project,local`），只给 Read 权限，让模型读帧图或原图。
- **输入**：视频给每段 9 帧的 3×3 帧图，图片帖给前 4 张图，再加作者原话和作者简介（第十批没给简介）。
- **卡片字段**：用 `threads-publish.mjs` 的 `parsePortfolioVerdict` 校验，笔记上限 700 字符。edo_lunardi 两次英文超长，第三次重打后过了。
- **评分标准**：开关、导航、加载图标这类界面控件（aadi、Nix、Ben Gordon，以及没收的 bodya_zhk、Jamie_Merrill、UxDamini_）用产品界面标准，其余用设计标准。Edo 的滚动效果按设计标准打，入库标签用 Web、组件只标 `card`，这样 `rubricFor` 也会判成设计标准。
- **门槛**：≥ 34 收，27–33 待审区间，< 27 拒。
- 分数都是模型按标准打的，我没有改分。

31 条的结果：

- 21 条 ≥ 34。收了 14 条（7 动 7 静），放 2 条待审，其余 5 条记为拒（够线但超出目标），见下。
- 9 条在 27–33 之间，都记为拒，不放待审：coz 33、sukinapan 33、grape_web 32、uka_cre 32、UxDamini_ 32（产品）、code_wonders 31、pxlpshr 31、ayanosion 28、ngsm 27。
- 1 条低分：U997__T 26。

## 收进来的 14 条

全部是 X `social-post`，分区都是动态设计（practice），英文标 `translations.en.status: "draft"`。

- 打分记在 `x-post-inbox.json` 的 `libraryScore`。
- 属性写进 `reference-facets.json`（`reviewedBy: "agent"`，看帧图和原图核对过）。
- 视频封面和图片写进 `x-media.json`（见上面“取图换了接口”）。
- “位置”一列是本地按默认排序（Curated）算出的中文作品流位置，前 30 就是首页第一屏。显示草稿的英文首页（预览环境）位置相同；生产环境的英文首页不列英文草稿条目。

| 条目 | 作者 | 分 | 动/静 | 标签 | 位置 | 为什么 |
|---|---|---|---|---|---|---|
| `x-yaxbuzz-352956-01` Parity | Yax_buzz（@Yaxbuzz） | 39 | 静 | Branding | 16 | 给 AI agent 测试公司做的品牌：一片圆点里只有一个方块，方块就是那次“跑偏”的运行；点阵数字、等宽小字、连续圆角线画出 agent 轨迹。按第 1 张图收 |
| `x-aadichowdhury7-592874` Dithered dark mode toggle | aadi（@AadiChowdhury7） | 38（产品界面） | 动 | Interaction | 31 | 明暗开关拨动时，一道抖动点阵的黄昏线跟着旋钮扫过整页，太阳变成月牙，标签逐字被替换 |
| `x-rasen1541r-299217-01` 「勘違い」回転型 | 螺旋（@rasen1541R） | 38 | 静 | Poster | 32 | 旋转 180° 仍读作“勘違い”的アンビグラム，上下两半共用笔画，误读本身就是笑点 |
| `x-benlgordon-958075` Agent status loaders | Ben Gordon（@benlgordon） | 36（产品界面） | 动 | Interaction | 96 | AI agent 的六种状态（Thinking、Searching、Reading…）各配一个加载图标，全由同一个带环圆点变化而来 |
| `x-haonfest-614666-01` Setting posters: Arkship Artemis, Bello Valle | Haon（@haonfest） | 36 | 静 | Poster | 99 | 给自创科幻世界观做的“官方”海报：手绘飞船机甲夹在出血大字之间，坐标、条码和警示标识像真实印刷品。按第 1 张图收 |
| `x-nixyaka-327024` Health concept: camera-control mode rail | Nix（@nixyaka） | 36（产品界面） | 动 | Interaction | 101 | 借 iPhone 相机控制键的思路，从侧边按键滑出模式栏，在健康数据之间切换，背景光斑随模式变色 |
| `x-oqworks-315848` Ichigaya Trace Font Project | OQ（@oqworks） | 36 | 动 | Motion | 102 | 在市谷街头步行记录 GPS 轨迹，路线就是字母的笔画，每个字形放回它走过的那段地图上 |
| `x-pochi___roon-678999-01` 『無』集 | ぽち（@pochi___roon） | 36 | 静 | Poster | 104 | 把“無”重画十六次，每版给同样的部件换一种造型语言，单色粉红、4×4 网格收成一套 |
| `x-shiftbrain-323590` イマクリエイト ブランディング | SHIFTBRAIN（@SHIFTBRAIN） | 36 | 动 | Web | 105 | 工作室给 XR 公司做的品牌和官网：深度扫描像素图做品牌图像，章节大标题横向滚动、碎成色块转场 |
| `x-adriankuleszo-282342-01` heySadie poster series | Adrian（@adriankuleszo） | 35 | 静 | Poster | 195 | 把餐饮服务的口头禅画成字面场景（“ON FIRE?”就是鸭子抱灭火器），粗笔刷线稿压住标题，只换底色。按第 1 张图收 |
| `x-edo_lunardi-419555` Cards melting into currency symbols | Edo（@edo_lunardi） | 35 | 动 | Web | 198 | 滚动时数据卡片融成货币符号，顺着蓝色漏斗渐变流下，把两段落地页串起来，不用库 |
| `x-matiasperz_-751243` PortalGL site footer | Matias Perez（@matiasperz_） | 35 | 动 | Web | 201 | WebGL 库官网做成一次太空任务，结尾页脚上方一条声波线像在说话，底部红光随之升起 |
| `x-reeya_oekaki-199545-01` 2026に大切にしたい言葉 | Reeya（@Reeya_oekaki） | 35 | 静 | Print | 204 | 给每位委托人手绘一句“2026 想珍惜的话”，笔画延伸成小船、手臂、猫尾，按词义长出插画 |
| `x-ru30w-103672-01` 視覚 | 十六夜（@ru30w） | 35 | 静 | Poster | 207 | “視覚”二字用三层嵌套方框线画成，字腔撒满方点，像电路或二维码的光学图形 |

- 7 条动态、7 条静态。
- 中文首页前 30 里只有 Yaxbuzz（第 16 位）。aadi 在第 31 位、螺旋在第 32 位，正好在第一屏之后。显示草稿的英文首页相同。
  - 第十批的 Arrojo 从第 11 位变成第 10 位，TartanHacks 从第 20 位变成第 22 位。
  - 35–36 分的条目排在 96–207 位，原因同第十批：默认排序在分区里按分数百分位排，35、36 分在动态设计分区里偏低。
- X 占 14/14，14 个作者在库里都只有这一条。
- 单张图的条目都带 `post.photo`，标签在 Branding / Poster / Print 里选。
- 没有 `ai: true` 的条目：14 条帖子里都没有说用生成式 AI 做了作品。

## 待审（2 条）

每条都在 `x-post-inbox.json` 里，`status: "review"`，带 `draft` 卡片，可以直接用 `review-queue.mjs accept <帖子 id>` 收。

- 都在收的线以上，只因超出目标没发布。
- 草稿笔记是模型原文，没逐条核对，收之前要再看一遍。

| 候选 | 分 | 说明 |
|---|---|---|
| [勘違い 作字](https://x.com/hinoki_kikiki/status/2131690534293090616)（HINOKI，@hinoki_kikiki） | 35 | 倾斜的明朝体骨架，横画拉成发丝线在字间共用，一条洋红细线在字前字后穿插；和收进来的螺旋碰巧是同一个词，所以没一起收 |
| [Sanrok Sans（制作中）](https://x.com/michaelmicasso/status/2132058252347384242)（MEK.txt，@michaelmicasso） | 34 | 进行中的可变无衬线字体，样张写成“遥测记录”：坐标、时间戳、斜体词一起检验字形；草稿按第 2 张图（封面）收 |

## 没放待审的（拒，理由写在收件箱）

**够线但没放待审（5 条）**：批次已到目标，只留最强的 2 条待审。这些行都是 `status: "rejected"`、`decidedBy: "agent"`，分数完整保留，维护者想收可以再提。
- Ak1na8 34：「満腹」作字，蓝底黄字配小鸡。
- bodya_zhk 34（产品界面）：头像缩进灵动岛时“融化”进去。
- Jamie_Merrill 34（产品界面）：暗色音量滑杆，画面很小。
- sergyproject 34：Fellows 工作室的品牌探索拼贴。帖子说 AI 让他们迭代更快，但没说作品由模型生成。
- DisruptedStar 34：纯 JavaScript 的生成艺术，作者主要在 ArtBlocks 发 NFT 系列。

**27–33 分的 9 条**：都不放待审，原因是第九批这个区间的 9 条维护者全拒了。

## 拿不准的打标

| 条目 | 情况 |
|---|---|
| `x-oqworks-315848` | 介质打“字体”，标签用 Motion：帖子有一段 4 秒的视频（字母放在地图上逐个出现）和一张字体样张，卡片放视频 |
| `x-shiftbrain-323590` | 行业留空：是工作室 SHIFTBRAIN 发的客户作品，画面是客户イマクリエイト（XR 技能培训公司）的官网，不是工作室自己的页面，所以不打“设计工作室”（CodeRabbit 在 #508 指出），行业表里也没有对应的一项；条目名用帖子里的项目名 |
| `x-matiasperz_-751243` | 行业打“开发者工具”：页面是 WebGL 库 PortalGL 的官网（“npm i portalgl”）。作者简介写在 joyco studio 工作，帖子没说是不是给客户做的 |
| `x-edo_lunardi-419555` | 行业打“金融科技”：画面是资金管理产品的落地页，帖子没写客户名 |
| `x-reeya_oekaki-199545-01` | 介质打“印刷品”：是一张 11 张明信片摆在木地板上的照片，不是视频，没碰“不收拍摄的视频”那条 |
| `x-nixyaka-327024` | 界面文字是俄文，笔记照原文引用 |
| `x-adriankuleszo-282342-01` | 行业打“餐饮”：heySadie 是给餐厅用的产品，海报是作者工作室给客户做的 |

## 检查

- `npm test --prefix website`：380 个全过（含首页单元 16 KB 预算和每张卡片的字节上限）。
- `npm run build --prefix website`：通过，预渲染 1195 个路由。
- `PLAYWRIGHT_CHANNEL=chrome npx playwright test -c landing.config.mjs`：174 个通过，2 个跳过，含 `lab budget`。
  - 首页脚本（gzip）：英文 115.6 KB，中文 116.2 KB，线是 120 KB。
  - 本地 `node_modules` 链到另一个工作区，Vite 报了字体文件不在允许列表里的警告，不影响结果。
- 以上都是合入 `origin/master`（#504 维护者对 #500–#503 的决定、#506）之后重跑的结果。合并时 `x-media.json` 有冲突（#504 删了一条记录），按 master 的版本加回这批的 14 条解决。合并前也跑过一遍：369 个单元测试全过，build 预渲染 1197 个路由，landing 174 个通过、2 个跳过，首页脚本大小相同。
