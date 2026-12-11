# 设计与动效素材第六批（2026-12-11）

维护者 2026-12-11：“继续找设计和动效的素材进入首页”，随后补了一句“最好是 x 上的”。这批不要求 AI：收的是作者本人发布的原创设计和动效作品，进动态设计分区（design-motion）和首页，`ai: true` 只在作者自己写明时才标。库里、各收件箱、`benchmark.json` 和前几批记录里出现过的作者都跳过，库里已经很多的作者也避开。每个作者最多 2 条，这批实际每人 1 条。

## 做法

- **X**（主来源。Ego Lite，Profile 1，搜索间隔约 18–20 秒，每个词往下滚 3 屏）：5 轮，约 55 个搜索词（“motion design”“kinetic type”“brand identity in motion”“typeface design”“poster design”“3d motion r&d”“styleframes”“packaging design”“rive animation”“ui motion”以及日文的「モーショングラフィックス」「タイポグラフィ」等），约 560 条结果。去掉库里和收件箱已有的作者后，用公开的 syndication 接口给约 60 条作者本人作品帖做了 3×3 视频帧图或下了原图，28 条进了打分。
- **Vimeo**：搜索页解析不到结果，只读了 Staff Picks 频道页。1 条进打分：森田仁（Hitoshi Morita）的《shiritori》，37 分，但最后没收（见“需要维护者知道的”）。
- **Behance**：3 个搜索词。Terentiev 的 STAR 是在卖字体，跳过；Masha Sashina 的海报是别人的歌词，跳过；《The Power of Tape》打了 30 分，在待审区（Behance 没有收件箱，只记在这里）。
- **Dribbble、小红书**：这批没试。X 的量已经够了。

## 打分

和第四、五批同一套：`website/scripts/screening-rubric.mjs` 的 `rubricBlock` / `answerBlock` / `parseScreening`，调 `claude -p`（只给 Read 权限，读帧图或原图）。视频给 9 帧的 3×3 帧图加帖子里的图，图片帖给 X 中等尺寸的前 4 张图，再加作者原话。表现型作品用设计标准，kimrebeccaa 和 alanomrv 的 App / 手表界面用产品界面标准（`rubricFor`）。≥ 34 收，27–33 待审，< 27 拒。分数全是模型按标准打的，我没有改分。

笔记有两处我看图后改过：Kote 的鱼是竹荚鱼（模型写成了马鲛鱼），那张秤的照片是道具；je__noir 那张海报里，girl.lamenting 是朋友 cristeen 的 EP，不是乐队名。

## 收进来的 14 条

全部是 X `social-post`，分区都是动态设计（practice），英文标 `translations.en.status: "draft"`。打分记在 `x-post-inbox.json` 的 `libraryScore`，属性写进 `reference-facets.json`（`reviewedBy: "agent"`，按图核对），视频封面和图片写进 `x-media.json`。“首页”一列是生产环境中文首页按默认排序（Curated）的前 30 里的位置；英文都是草稿，生产环境不在英文首页显示。

| 条目 | 作者 | 分 | 动/静 | 标签 | 首页 | 为什么 |
|---|---|---|---|---|---|---|
| `x-uncle_nebo-074543` Ogaranya | Uncle NEBO（@uncle_nebo） | 40 | 动 | Motion | 第 1 | 把非洲古王国武士的兵器做成展示衬线字体，字形和兵器交替出现 |
| `x-kado_jp-948475` Tube Man BSOD | Kado（@kado_jp） | 39 | 动 | Motion | 第 4 | 印着蓝屏文字的充气人偶泄气又鼓起，“崩溃”变成肢体动作；Octane、Cinema 4D 的个人 R&D |
| `x-temaca333-553759` Seed（WIP） | TEMACA（@Temaca333） | 38 | 动 | Motion | 第 9 | 学生短片《Seed》的过程版，线框和分层能看出镜头怎么搭起来，成片做不到这点 |
| `x-greglalle-301871` Carnilove 字体生成器 | greg（@greglalle） | 37 | 动 | Branding | 第 21 | 把品牌倾斜透视的字标做成生成器，团队自己出素材也不跑偏 |
| `x-vadimcarazan-045433` Outset Law | Vadim Carazan（@VadimCarazan） | 37 | 动 | Motion | 第 22 | 律所品牌以“过渡”为核心，粗细递变的竖条推成实心方块。作者写了用 Claude，标 `ai: true` |
| `x-janhebein-383617` ARC | Jan（@janhebein） | 36 | 动 | Motion | — | 一把椅子从软木板上的草图、原木、构件一路走到画册 |
| `x-connorhpbrn-103925` Squint 35 mm | Connor（@connorhpbrn） | 36 | 动 | Motion | — | 定焦镜头的光学原理做成会动的技术图解 |
| `x-art_akshat-030314` In Bloom | akshat agarwal（@art_akshat） | 36 | 动 | Interaction | — | 边打字边在字母周围长出玫瑰和藤蔓，最后成一张动态海报。作者写了用 Claude 写代码，标 `ai: true` |
| `x-dmitrylepisov-795306` Roll | Dmitry Lepisov（@DmitryLepisov） | 36 | 动 | Motion | — | R 的字碗做成骰子角，“掷骰子”的随机感做成整套动态语言 |
| `x-kanayouzo-969641-01` Kote | KANAYOUZO（@kanayouzo） | 36 | 静 | Branding | — | 竹荚鱼罐头，字标每个竖笔切出鳃状缺口，纸箱铺满鱼鳞纹 |
| `x-mr_ameji-508078-02` SpaceFund 海报 | Tony Ameji（@mr_ameji） | 36 | 静 | Poster | — | 用真实天文数据画海报，让航天基金看起来像一份星图档案 |
| `x-je__noir-594961-01` girl.lamenting | jena（@je__noir） | 36 | 静 | Poster | — | 给朋友 EP 发布演出做的 DIY 朋克 zine 海报，主角是她的两只猫 |
| `x-benmingo-098119` Atmos | benmingo（@benmingo） | 36 | 静 | Branding | — | 气候与文化媒体的编辑感身份，人名窄距衬线堆叠滚动。帖子有一段视频加几张图，算静态 |
| `x-soba_louis-574881-01` soba 节庆海报 | soba（@soba_louis） | 35 | 静 | Poster | — | 每个活动找一个物件或游戏承载全部信息（蜡烛、家具剪影、Scrabble 棋盘） |

- 9 条动态、5 条静态，大致各一半。中文首页前 30 里有 5 条（第 1、4、9、21、22 位），其余 9 条在翻页之后。
- X 占 14/14 = 100%。
- greglalle 用 Branding 不用 Interaction：作品是品牌字体系统的生成器，按设计标准打分；标 Interaction 加上输入框组件，`rubricFor` 会把它算成产品界面。art_akshat 标的是 Interaction，所以属性里不写 UI 组件，原因同第五批的 HG26。

## 待审（没有发布，等维护者定）

每条都在 `x-post-inbox.json` 里，`status: "review"`，带 `draft` 卡片，可以直接用 `review-queue.mjs` 收。

分数够收但我没发布的 9 条：

| 候选 | 分 | 为什么没发布 |
|---|---|---|
| [The Architecture of the Second Skin](https://x.com/premiumtantan/status/2109024841290654186)（@premiumtantan） | 36 | 超过本批 10–15 条的目标，留给维护者挑；书页上的包袋照片看起来是找来的，不像为这本书拍的。作者写了翻页和纹理用 Opus 5.5 加 |
| [Bahguncamag Expo](https://x.com/julianocavila/status/2128489438338855204)（@julianocavila） | 35 | 超目标；展览用的一段剪切字堆循环，很强，但只有这一段 |
| [Observation Series](https://x.com/theajdesign/status/2120404468781171005)（@theajdesign） | 35 | 超目标；一组词做得好，但接近常见的动态字练习 |
| [Conversate](https://x.com/kimrebeccaa/status/2130110174744506732)（@kimrebeccaa） | 35（产品界面） | 超目标；学生毕业设计，组件比较常见 |
| [复古未来城市](https://x.com/Pinckus102xz/status/2124565402126868695)（@Pinckus102xz） | 35 | 超目标；正文是中文（设计区可以），视频配的是别人的曲子 |
| [想いを捨てられ](https://x.com/bushisterine/status/2130421644518646191)（@bushisterine） | 35 | 超目标；三秒的字体习作，很短 |
| [Abstract wooden chess set](https://x.com/PaulEsteves28/status/2127758546511274228)（@PaulEsteves28） | 35 | 原本要收，测试拦下了：帖子是四张渲染的 3D 广告 styleframe。单张图必须标 Branding / Illustration / Poster / Print，哪个都不合适；整帖标 Motion 又没有封面，只会显示成文字卡。由维护者定 |
| [heaven or hell](https://x.com/gane0wav/status/2126548692987769318)（@gane0wav） | 34 | 超目标，刚到线；巨型裁切字母加故障剪辑是常见手法 |
| [RADAR 字体海报](https://x.com/tdeser/status/2127417160658190820)（@tdeser） | 34 | 超目标，刚到线；海报是在展示 RADAR 字体，可能是在售字体（没核实） |

按分数在待审区的：

| 候选 | 分 | 标准 | 说明 |
|---|---|---|---|
| [Astrobase](https://x.com/juliachaigneau/status/2128157252410622089)（@juliachaigneau） | 33 | 设计 | 火箭发动机 CGI 加网站 |
| [Seed 成片](https://x.com/Temaca333/status/2125794172099498421)（@Temaca333） | 33 | 设计 | 同一作者的 WIP 已收；成片的晶体植物镜头反而没有过程版好读 |
| [NineOne](https://x.com/bolteau/status/2128111944766726572)（@bolteau） | 31 | 设计 | 品牌动态做得干净，但想法普通 |
| [Smartwatch navigation in Rive](https://x.com/alanomrv/status/2084627412457845178)（@alanomrv） | 31 | 产品界面 | 手表导航概念 |
| [The Power of Tape](https://www.behance.net/gallery/254653363)（Behance） | 30 | 设计 | 没有收件箱行，只记在这里 |

## 没收

- **转载和合集账号**：gvofeyii、irapss_ae、MayorXdefi、motionimo、60fpsdesign、type01_、visualexplr。
- **真人肖像和真实影视**：agusegui（Guillermo Rauch 的肖像）；clausstudios（汤姆·克鲁斯的“Digger”海报）。
- **真实品牌的假广告**：Vilathedesigner（Pringles、Colgate、BIC，看起来是 AI 出图）；TempoMotions（Nike）。
- **别人歌曲的歌词视频**：1og0112（野田洋次郎《Hyper Toy》）、mesadayoo（米津玄师《IRIS OUT》）；Lankai_ 打了分，但被判出范围，也是歌词视频。
- **工具和课程**：guidorosso、novikoff 是 Rive 的员工，发的是工具推广；另有几个课程和提示词账号。
- **作品弱**：Datchia1、muradov_design、Oriku175（照片看起来像 AI 出图）、wes_cream、dariusdan、olegcoada、anisarianiii、falomzz、Markbuschn。
- **加密 meme 币 App**：bohdanmotion。

## 需要维护者知道的

- **Vimeo 的《shiritori》（37 分）收不进来。** 作品是森田仁一个人做的抽象动态设计（导演、设计、动画、音乐全是他），Vimeo Staff Pick，很好。但 `inspiration-data.test.mjs` 要求每条 `platform-video` 都是 `ai: true`：平台视频这个类型只给视频页的 AI 视频用，非 AI 的 Vimeo 作品目前没有对应的条目类型。所以这批全是 X。要收人做的平台视频，得先定一种新类型或改这条规则。
- **kado_jp 的 Tube Man** 是在恶搞 Windows 蓝屏：人偶身上印着蓝屏的哭脸和原文。这是个人 R&D，不是微软的委托或广告。但画面里有可辨认的系统界面文字，维护者如果介意可以撤。
- **待审比目标多**：9 条够分的没发布，都是因为超过 10–15 条的目标（Paul Esteves 那条除外，原因见上）。按分数从高往低收到 14 条为止；同分时先收动静搭配需要的和作者重复风险低的。
- X 搜索期间 Ego Lite 弹过更新提示，没有升级。

## 检查

- `npm test --prefix website`：307 个全过（中间有一次 3 个没过，是 Paul Esteves 的标签、je__noir 的风格超过 3 个、Vimeo 条目没有 `ai: true`，改完重跑全过）。首页单元预算（16 KB）在里面。
- `npm run build --prefix website`：通过，预渲染 977 个路由。
- `PLAYWRIGHT_CHANNEL=chrome npx playwright test -c landing.config.mjs`（含 `text-card.spec.mjs`、首页 120 KB 预算）：146 个通过，2 个跳过。4197 端口被别的工作区占着，我先用了临时的 4297 配置，有 2 个没过：这两个测试把 4197 写死在代码里。端口空出来后，用原配置单独重跑这 2 个，都通过了。
- 下载的帧图、原图、Behance 数据都在临时目录，已删。

## 维护者拍板（2026-12-11）

1. **只因超目标留下的 9 条全部收下**，都用 `review-queue.mjs accept`，卡片就是待审时的草稿：premiumtantan 36、julianocavila 35、theajdesign 35、kimrebeccaa 35（产品界面标准）、Pinckus102xz 35、bushisterine 35、PaulEsteves28 35、gane0wav 34、tdeser 34。三段式中英笔记、属性（`reference-facets.json`，`reviewedBy: "agent"`，看封面和笔记核对）、`libraryScore`（收件箱行里原有的）、`x-media.json` 记录都补齐，英文仍是 `draft`。
   - **Paul Esteves 的风格帧**：帖子其实有 5 张渲染图（打分时看了前 4 张）。按单张图收第 4 张（白王被木丝带缠绕），条目 `x-paulesteves28-274228-04`，标 **Illustration**：三维渲染的静帧最接近“插画”，Branding、Poster、Print 都不对；没有新增标签。笔记补了第 5 张，并注明展示的是第 4 张。
   - **作者数**：2026-12-10 以来加的 44 条里（含第五、六批）没有哪个作者超过 1 条；这 10 个作者在整个库里都只有这一条。
2. **按分数待审的 5 条全部拒**：juliachaigneau 33、Temaca333《Seed》成片 33、bolteau 31、alanomrv 31 用 `review-queue.mjs reject`；Behance《The Power of Tape》30 没有收件箱行，只进 `benchmark.json`（Behance 页对脚本返回 403，作者名没记，只有标题和地址）。
3. **人做的平台视频可以进动态设计分区**：`inspiration-data.test.mjs` 原来要求每条 `platform-video` 都带 `ai: true`，现在只要求标签归到视频页（`sectionOf` 为 `videos`）的才带；新测试两头都测（视频页的标签要 AI、设计标签不要，库里人做的平台视频都在动态设计分区），并确认把《shiritori》改成 Animation 时测试会失败。视频页照旧只收 AI、不收中文；`vimeo-publish.mjs` 的每日发现不变（它只给视频页找 AI 短片）。动态设计分区的介绍加了 Vimeo（中英）。
   - **《shiritori》**（`vimeo-1231622682`，森田仁，Vimeo Staff Pick，129 秒）收进动态设计，标 Motion，不带 `ai`。第六批只留下了总分 37，没存各项分数，所以用同一套设计标准（`rubricBlock` / `answerBlock` / `parseScreening`，`claude -p`，9 帧 3×3 帧图加 Vimeo 简介）重打了一次，仍是 37/45（概念 5、手艺 4、原创 4、层级 3、一致 4、可学 4），记在 `library-scores.json`。笔记按帧图改了一处（第 5 帧是几何碎片间露出一只眼睛的人脸，不是“撕开的脸”）。
4. **kado_jp《Tube Man BSOD》保留**，不改。

`benchmark.json` 加 15 条确认标签（239 → 254；设计 125、产品界面 50、视频 79）：9 条收（`owner 2026-12-11 (held accepts, design-motion batch 6)`），5 条拒、不带否决（`owner 2026-12-11 (review band, design-motion batch 6)`），《shiritori》收（`owner 2026-12-11 (human-made platform video, design-motion batch 6)`，基准测试筛不了 Vimeo，跑的时候跳过）。

**首页**：本地生产构建的中文首页前 30 里，新加的只有《shiritori》，在第 24 位；9 条 X 帖子都在翻页之后。第六批原来的 5 条位置不变（第 1、4、9、21、22）。

**检查**：`npm test --prefix website` 309 个全过（含首页单元 16 KB 预算）；`npm run build --prefix website` 通过，预渲染 997 个路由，《shiritori》在 `browse/design-motion`、不在 `browse/videos`；`PLAYWRIGHT_CHANNEL=chrome npx playwright test -c landing.config.mjs`（含首页 120 KB 预算）148 个通过、2 个跳过。
