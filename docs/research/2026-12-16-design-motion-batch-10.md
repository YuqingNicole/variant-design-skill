# 设计与动效素材第十批（2026-12-16）

维护者 2026-12-16：「继续找设计和动效的素材，最好是 X 上的」。做法照第九批（`docs/research/2026-12-16-design-motion-batch-9.md`，#494、#495）和第八批：X 为主，只收创作者本人发的原创作品，每个作者最多 1 条，动静大约各半，目标 10–15 条。不收的东西同第九批：手机拍屏幕、模糊的半成品、性暗示、血腥、同人和别家 IP、真人肖像、工具/模板/预设/课程的推销和发布、提示词帖、转发和策展号、千篇一律的 AI 渲染。

这一批按第九批的教训调整了两点：

- **多找界面动效**。维护者最近补选的 Adi. 滑动按钮、10xshivam 都是干净、原创的界面动效，所以第 3 轮专门搜这一类。
- **少放待审**。第九批待审 15 条被拒了 14 条，其中 27–33 分区间的 9 条全拒。所以这批 27–33 分的一律不放待审，够线的多余条目也只留最强的 6 条，其余记为拒（理由写在收件箱里，见“没放待审的”）。

## 做法

- **X**（唯一来源，没有用 Behance、小红书或 Dribbble 补）。用 Ego Lite 的 Profile 1，搜索条件是 `-filter:replies -filter:quote -filter:retweets`，加上发布时间和点赞下限。共 3 轮：
  - **第 1 轮**：`since:2026-12-03 min_faves:60 filter:media`，搜索间隔 17 秒，每个词往下滚 5 屏。
    - 56 个词里 42 个读到结果，共 520 行。
    - 读完约 45 个词后，X 开始显示 “Something went wrong. Try reloading.”，后面 12 个词没读到，标签页也卡住了。
    - 停了约 35 分钟才恢复。关掉卡住的标签页后，在同一个任务空间里继续。
  - **第 2 轮**：`since:2026-11-30 min_faves:40 filter:media`，搜索间隔放慢到 25 秒，每个词只滚 3 屏。
    - 先补第 1 轮没读到的日文、韩文、中文词，再搜一批标签词。
    - 38 个词里 31 个读到结果，共 279 行。
  - **第 3 轮**：专找界面动效，`since:2026-11-25 min_faves:100 filter:videos`，间隔 25 秒、每词 3 屏。
    - 20 个词里 18 个读到结果，共 157 行。
  - 三轮去重后是 870 条帖子，来自 693 个账号。
  - 再去掉库里、各收件箱、`benchmark.json`、`x-discovery.json`、以往研究记录里出现过的作者，以及第九批说的 @hero_you__key、@Arata_Fukoe、@PUNPUNinuhime，剩 652 条，来自 561 个账号。
- **用到的词**：
  - 第 1 轮：
    - 英文：`"ui animation"`、`"micro interaction"`、`"interaction design"`、`"motion design"`、`"kinetic typography"`、`"logo animation"`、`"brand identity"`、`"visual identity"`、`"type design"`、`"variable font"`、`typeface`、`"poster design"`、`"poster series"`、`"book design"`、`"editorial design"`、`risograph`、`screenprint`、`letterpress`、`"creative coding"`、`p5js`、`shader`、`#threejs`、`webgl`、`touchdesigner`、`houdini`、`#cinema4d`、`"motion graphics"`、`"title sequence"`、`"design engineering"`、`framer motion`、`rive animation`、`#swiftui` 等。
    - 日文：`作字`、`#作字`、`タイポグラフィ`、`ポスターデザイン`、`ロゴデザイン`、`装丁`、`活版印刷`、`リソグラフ` 等。
  - 第 2 轮：
    - 第 1 轮没读到的 12 个：`グラフィックデザイン`、`UIデザイン`、`インタラクションデザイン`、`ロゴアニメーション`、`타이포그래피`、`포스터 디자인`、`레터링`、`모션그래픽`、`字体设计`、`海报设计`、`动效设计`、`品牌设计`。
    - 新加的：`#motiondesign`、`#typedesign`、`#generativeart`、`#creativecoding`、`"hover effect"`、`"page transition"`、`"icon animation"`、`"identity design"`、`"packaging design"`、`#タイポグラフィ`、`#ロゴデザイン`、`フライヤーデザイン`、`モーションデザイン`、`#webgl`、`シルクスクリーン`、`动态海报`、`排版设计` 等。
  - 第 3 轮：`interaction`、`prototype`、`micro-interaction`、`swiftui`、`origami`、`rive`、`toggle`、`onboarding`、`tab bar`、`"button" animation`、`"dynamic island"`、`"design engineer"`、`transition`、`"logo reveal"`、`"type animation"`、`"craft" ui`、`"app icon"` 等。
  - 两轮都没读到结果的有 11 个（没出结果或超时）：
    - 第 1 轮：`"swift ui" animation`、`モーショングラフィックス`。
    - 第 2 轮：`#uidesign animation`、`#interactiondesign`、`#microinteraction`、`#kinetictype`、`#logoanimation`、`"type specimen"`、`#그래픽디자인`。
    - 第 3 轮：`"made in figma"`、`"interaction study"`。
- **各类词的收获**：
  - 英文设计词的结果大多是 AI 工具清单、提示词和 GitHub 仓库帖，和前两批一样。
  - 中文词（`字体设计`、`海报设计`、`动效设计`、`品牌设计`、`动态海报`、`排版设计`）几乎全是“N 个设计 Skill / 开源仓库”和提示词帖，这批没收到一条。
  - 韩文词多是应援咖啡馆的委托设计和偶像相关内容。
  - 收获最好的还是日文 `作字` 和 `タイポグラフィ`，以及第 3 轮的界面词：`toggle`、`dynamic island`、`transition`、`interaction`。
  - 收进来的 15 条里：
    - 第 1 轮 9 条：Arrojo_dibuja、jeanxcrj、cosydesign、ymnkazs、Tora_takk、mvtchayam、MaelieLusson、stevelauda_、susiesyli_。
    - 第 2 轮 2 条：ittyan_DESIGN、Der_Kevin。
    - 第 3 轮 4 条：builtbysasha、tyka_dominik、matteodotsui、ivanboroja。
- **自己看过再打分**：按点赞排序逐条看了文字后，用公开的 syndication 接口取了 79 条作者本人作品帖：视频做成 3×3 帧图，图片帖下 X 中等尺寸的原图。看完图又筛掉一批，42 条进了打分。
- **筛掉的**（没进打分）：
  - 工具、仓库、提示词和课程：大量“N 个设计 Skills / GitHub 仓库”帖（GaoShanZkk、double_burger_2、calc_guy、Mohiniuni、naka_1717 等），提示词和 AI 图（VoxcatAI、leftbypeace、Just_sharon7、AWENIAI、0xkyne 等）。另有：
    - 免费素材和插件：etherriv 的转场、TAngraFX、DotEKousakubu。
    - AE 技巧：mdspro。
    - 速查表：kawai_design 的 20 个微交互。
    - 开源组件：rit3zh。
    - 产品发布：Droppyformac、athrix_codes、cy_burns。
  - 别家品牌或 IP：
    - nimdotdesign：VALORANT 赛事开场片。
    - Shubham_iosdev：仿 Spotify 的效果。
    - mesqme：雨林场景里有恐龙和吉普车，像《侏罗纪公园》。
    - frank_chimero：个人网站里有无脸男的图。
    - nagi_tide：ずとまよ 同人作字。
    - Griveau：Linear 新功能的图标动画，是公司自家产品的宣传。
  - 真人和性相关：
    - _kdrawsx_：孔版印刷画的 RM。
    - jstrelioff：Cambium 品牌里有多张人物肖像。第九批维护者拒过同类，这批没收。
    - GeminiMeowMeow：成人游戏。
  - 血腥：iamdavidhill 的“written in blood”生成字体，画面是怪物和尸体。
  - 软件界面录屏或演示：
    - rybinfx：TouchDesigner 调试界面。
    - DaniyarUI：Rive 编辑器录屏。
    - RohanCreates：Houdini 随机 UI 生成器。
    - Paco_VFX、Marcoslg_14：VFX 拆解。
  - 不是作者本人，或只是转介：
    - JAGDA_JISPA：学生海报奖。
    - tamagura2027：毕业展。
    - insatsukoubou：印刷厂的产品图。
    - intdamyo82：别人歌曲的动态字幕半成品。
    - skirook、ianneo_ai：转发别人的动效。
  - 作品弱、画面太小或只是技术测试：jayrizpop、rolledpipe、EridanusWorld、obys_agency（竖屏视频里作品很小）、UXzadriel、maximepodgorski、jenidesignns、JonyChen95、gcduncombe、JaejinBong、byamine__、chiziaruhoma（样机渲染）、shifatmasud、dontbuy_（免费 edition 发布）、ri___0_1（VJ 素材分发）、g_f0113。
- **作者核对**：在 Ego Lite 打开了 25 个候选作者的主页，读了简介和最近的帖子。收进来的 15 个作者都是本人发自己的作品：
  - 插画师：Arrojo_dibuja。
  - 品牌设计师：MaelieLusson、cosydesign。
  - 作字作者：Tora_takk、ittyan_DESIGN、ymnkazs。
  - 设计工程师：builtbysasha、eagledev_ 等。
  - 游戏开发者：Der_Kevin。
  - 研究者兼设计师：susiesyli_、jeanxcrj。
  - 工作室：ivanboroja、stevelauda_。

  有 3 个作者是看了主页之后才拒的，见“没放待审的”：OdinLovis、yuta_ptv、mizuiro_sekai_2。
- **X 发现名单**：`x-discovery.json` 没有改，理由同第八批。

## 打分

和第八、九批同一套：`rubricBlock` / `answerBlock` / `parseScreening`，调 `claude -p`，只给 Read 权限，让模型读帧图或原图。
- **输入**：视频给每段 9 帧的 3×3 帧图，图片帖给前 4 张图，再加作者原话。
- **卡片字段**：用 `threads-publish.mjs` 的 `parseVerdict` 校验，笔记上限 700 字符。有 4 条第一次英文超长，重打一次后过了。
- **评分标准**：
  - 界面控件和流程（开关、灵动岛、引导页、App 动效、tab bar、设置类）用产品界面标准，判断方法同 `rubricFor`。
  - 其余用设计标准。
  - stevelauda_ 的橡树是可交互的着色器作品，界面只有一根滑杆，按设计标准打。入库标签用 Motion，不用 Interaction，这样 `rubricFor` 也会判成设计标准。
- **门槛**：≥ 34 收，27–33 待审，< 27 拒。
- 分数都是模型按标准打的，我没有改分。

42 条的结果：

- 34 条 ≥ 34。收了 15 条（8 动 7 静），放 6 条待审，其余 13 条记为拒（够线没放待审的 10 条、看主页或帖子后拒的 2 条、同一作者的第二条 1 条），见下。
  - 同一作者 ymnkazs 有 2 条：「01〜09」37 分，「漆.07」36 分。收前一条，后一条按“每个作者最多 1 条”拒。
- 6 条在 27–33 之间，都记为拒，不放待审：
  - MiruDaws 31（产品）
  - m_strba 30（产品）
  - tukino__13 29
  - Qom_1111 28
  - UndercurrentLog 28
  - Ayoubka_ 27（产品）
- 2 条低分或被否决，记为拒：
  - __ma_ring__ 23。
  - poellll 被判 `not-original`：图里署名是 “average designers” 和 “ORPHEU”，确认不了是本人。

笔记我对照帧图和原图核过，下面是改动：

- cosydesign：模型的编号跳了一格（①②④），改成 ①②③。
- 作者名用 X 显示名。三个带说明的显示名只取名字：
  - 「ITK ｜ 文字デザイン作家」改成 ITK。
  - 「yam🍠🎉 THESIS HELL 😂🤮」改成 yam。
  - 「さとうコージィ COSYDESIGN Inc.」改成 さとうコージィ。
- ymnkazs 的帖子语言 X 标成 `und`，改成 `ja`。

## 收进来的 15 条（提交时；维护者后来撤下 1 条，见“维护者的决定”）

全部是 X `social-post`，分区都是动态设计（practice），英文标 `translations.en.status: "draft"`。

- 打分记在 `x-post-inbox.json` 的 `libraryScore`。
- 属性写进 `reference-facets.json`（`reviewedBy: "agent"`，看帧图和原图核对过）。
- 视频封面和图片写进 `x-media.json`（用 `x-media.mjs`）。
- “位置”一列是本地按默认排序（Curated）算出的中文作品流位置，前 30 就是首页第一屏。显示草稿的英文首页（预览环境）位置相同；生产环境的英文首页不列英文草稿条目。

| 条目 | 作者 | 分 | 动/静 | 标签 | 位置 | 为什么 |
|---|---|---|---|---|---|---|
| `x-arrojo_dibuja-451794-01` Tiger for Haguruma | Carlos Arrojo（@Arrojo_dibuja） | 40 | 静 | Illustration | 11 | 给大阪活版印刷公司画的老虎，同一组平行条纹既是花纹也是身体结构；草图、定稿和模切压凹的成品卡片都在帖子里 |
| `x-jeanxcrj-433387` TartanHacks 2027 — Kaleidoscope | Jean Chen（@jeanxcrj） | 39 | 动 | Branding | 23 | 黑客松视觉识别：用括号字标做单元，径向镜像出万花筒，网站和品牌手册一起展示 |
| `x-cosydesign-175779-01` 伊香保 梅の手仕事屋 | さとうコージィ（@cosydesign） | 38 | 静 | Branding | 35 | 日本字体年鉴 2027 入选的梅子工坊标志，梅花轮廓直接做成托盘的形状。按第 1 张图收 |
| `x-ymnkazs-234046-01` 01 〜 09 | 後藤 拓磨（@ymnkazs） | 37 | 静 | Poster | 55 | 大写数字壱到玖的作字系列，粗笔画上切出斜向刀口，四色互换图底。按第 1 张图收 |
| `x-builtbysasha-339714` Shredding a doc through the Dynamic Island | Sasha（@builtbysasha） | 36（产品界面） | 动 | Interaction | 97 | 删除文件时，文件被吸进灵动岛碎成纸条；撤销按原路径倒放回来 |
| `x-der_kevin-261175` Tanks for Nothing campaign map | KevKev（@Der_Kevin） | 36 | 动 | Motion | 100 | 自己做的游戏的战役地图，做成摊在木桌上的纸质六边形地图，镜头推向前线 |
| `x-ittyan_design-565884-01` ブルーな余熱 | ITK（@ittyan_DESIGN） | 36 | 静 | Poster | 101 | “蓝色的余热”作字海报：片假名用平行色带拼成，汉字压成整块，冷底上留着火焰和温度计。按第 1 张图收 |
| `x-maelielusson-712486-02` Figr brand identity | Maëlie（@MaelieLusson） | 36 | 静 | Branding | 103 | AI 购物助手的品牌，用古典油画做底，配细衬线界面和花体字标。按第 2 张图收 |
| `x-mvtchayam-156673-01` Ragaku Disantap | yam（@mvtchayam） | 36 | 静 | Print | 104 | 单色荧光粉丝网印刷，原创兔耳女孩躺在蛋糕做的棺材里，明暗全靠半调网点。按第 1 张图收 |
| `x-stevelauda_-536296` Oak tree growth in classical painting style | Steve Lauda（@stevelauda_） | 36 | 动 | Motion | 106 | 一根滑杆推动橡树从发芽到落叶，画面是实时 WebGL 着色器做的古典油画风 |
| `x-tora_takk-668679-01` 情熱 | TORA.（@Tora_takk） | 36 | 静 | Poster | 107 | 高反差明朝体式作字，“熱”的四点并成一道起伏的曲线。按第 1 张图收 |
| `x-tyka_dominik-531357` claimed® landing page | Dominik Tyka（@tyka_dominik） | 36 | 动 | Web | 109 | 落地页的“使用流程”板块：滚动时一双三维手演示每一步，标题向两侧分开，给手让出位置 |
| `x-ivanboroja-282925` Design-led technology company hero transition | Ivan Boroja（@ivanboroja） | 35 | 动 | Motion | 184 | 首屏光弧既是视觉焦点也是转场遮罩，线框手机界面填色成作品，首尾相接成循环 |
| `x-matteodotsui-561556` Magical dark mode toggle | Matteo（@matteodotsui） | 35（产品界面） | 动 | Interaction | 187 | 玻璃明暗开关，滑动途中月牙收成日食光环再变成太阳。作者写明 “Model: GPT-6.3 Astra”，标 `ai: true` |
| `x-susiesyli_-162237` Kinetic typography prototypes from hand sketches | susie sy li（@susiesyli_） | 35 | 动 | Motion | 189 | 把手绘的动态字草图做成可运行的原型，每个词配一种演出词义的着色器变形 |

- 8 条动态、7 条静态。
- 中文首页前 30 里有 2 条：Arrojo 第 11 位，TartanHacks 第 23 位。显示草稿的英文首页也是这两条。其余 13 条在翻页之后。
  - 界面动效几条（184–189 位）排得靠后，原因是默认排序在分区里按分数百分位排，35 分在动态设计分区里偏低。
  - 第九批的 okaphotoart 从第 11 位降到第 13 位，维护者补选的 Adi. 现在在第 22 位。
- X 占 15/15，15 个作者在库里都只有这一条。
- 单张图的条目都带 `post.photo`，标签在 Branding / Illustration / Poster / Print 里选。
- 一条 `ai: true`：matteodotsui，作者写了模型名。其余 14 条帖子里没有用生成式 AI 的证据。

## 待审（6 条，2026-12-16 维护者已定，见“维护者的决定”）

每条都在 `x-post-inbox.json` 里，`status: "review"`，带 `draft` 卡片，可以直接用 `review-queue.mjs accept <帖子 id>` 收。

- 都在收的线以上，只因超出目标没发布。
- 草稿笔记是模型原文，没逐条核对，收之前要再看一遍。

| 候选 | 分 | 说明 |
|---|---|---|
| [煮るヴァーナ 作字](https://x.com/pocadama_poca/status/2130256073059955014)（ポカダマ，@pocadama_poca） | 36 | 把 Nirvana 谐音成“煮ルヴァーナ”，粗黑作字压在鰤鱼炖萝卜的照片上；作者作品收进过《偏愛文字図鑑》 |
| [恍惚 作字](https://x.com/nishi024_/status/2130235761719161146)（おーにし，@nishi024_） | 36 | 「恍惚」两字像液体一样融化摇曳，橙粉颗粒晕染底；作者 19 岁，学影像和设计 |
| [rewallet 转账动效](https://x.com/desdivj/status/2131706048168046900)（Divan Raj，@desdivj） | 35（产品界面） | 转账和分账流程：滚轮选国家、大号金额键盘、飘起的纸币；原创度 3，是常见的金融流程，但做得细 |
| [Twine 共享元素转场](https://x.com/its_sasikanth/status/2130510926906552545)（Sasikanth，@its_sasikanth） | 35（产品界面） | RSS 阅读器里点开文章时，缩略图直接变成文章头图；原创度 3，是常见模式，但比默认的淡入淡出好 |
| [Phantom Runway 布料模拟](https://x.com/XAFODIAN/status/2129444346395021759)（xar，@XAFODIAN） | 35 | WebGPU 布料模拟，只靠布的褶皱和摆动表现“看不见的模特”走秀 |
| [REWIND TAPE 卡牌战斗界面](https://x.com/ichika_czn/status/2132115432505323747)（ichika，@ichika_czn） | 35 | 自己开发的卡牌 Roguelike 重做的界面：AP 做成带 ◀◀ 的磁带轮，漫画线稿加紫白黑配色；顶部 HUD 有点挤 |

## 没放待审的（拒，理由写在收件箱）

**够线但没放待审（10 条）**：批次已到目标。第九批被拒的 14 条里，够线的也拒了 4 条，所以这批只留最强的 6 条待审。这些行都是 `status: "rejected"`、`decidedBy: "agent"`，分数完整保留，维护者想收可以再提。
- Blueroooo 35：蓝色丝网版画三张，其中一张照片是作者本人摆姿势。
- ArjunGfx 34：“will you befriend me?” 影子海报。
- seyiProducts 35（产品界面）
- AdityaSur11 35（产品界面）
- Designer_Elo 35（产品界面）
- MotionLonelines 35：Rive 加 Blender 的作品集网站。
- eagledev_ 35（产品界面）：agentfield 引导页。
- heyyashd 34（产品界面）
- adolandev 34（产品界面）：给 Nous Research 的 Hermes Agent Desktop 做的主题，是别家产品。
- mizuiro_sekai_2 36：「永福」作字。主页更像乐队和同好账号，作者是不是以设计为业不清楚。

**看主页或帖子后拒的（2 条）**：
- OdinLovis 35：帖子是开源代码发布（“First, open-source clouds. Now, trees.”），作者是 AI 公司的技术美术，更像工具发布。
- yuta_ptv 34：帖子说字体因为没达到转发目标而没发布，像是拿发布换转发。

**同一作者的第二条**：ymnkazs「漆.07」36 分。

**27–33 分的 6 条**：都不放待审，原因是第九批这个区间的 9 条维护者全拒了。

## 拿不准的打标

| 条目 | 情况 |
|---|---|
| `x-stevelauda_-536296` | 介质打“网页应用”，标签用 Motion：作者说全是 WebGL 着色器，画面套在手机框里，唯一的控件是一根滑杆 |
| `x-der_kevin-261175` | 介质打“三维作品”，组件打“地图”，行业打“游戏”：是作者自己做的游戏的地图概念，不是成品游戏画面 |
| `x-tyka_dominik-531357` | 行业打“旅行与出行”：产品是去现场拍照、认领地标的 App；三维手看不出是不是生成的，帖子没说，所以不标 `ai` |
| `x-ivanboroja-282925` | 行业打“设计工作室”：页面标语是 “Design-led technology company.”，作者简介是工作室 Artasaka，但页面上没出现名字，条目名没写工作室名 |
| `x-matteodotsui-561556` | 介质打“网页应用”：帖子没说是网页还是 App，画面像网页组件 |
| `x-maelielusson-712486-02` | 按第 2 张图收（墨绿卡片压在海岸油画上），模型选的；第 1 张是花体 F 字标 |
| `x-jeanxcrj-433387` | 行业留空：TartanHacks 是卡内基梅隆的学生黑客松，也可以算“教育” |
| `x-mvtchayam-156673-01` | “Ragaku Disantap” 是印尼语，意思是“我的身体被吃掉”；“葬礼叠甜点”是看图得出的解读，作者没有这么说 |

## 维护者的决定（2026-12-16）

维护者同意了建议，合并前在 #497 里改：撤下 1 条，收 2 条待审，拒 4 条待审，另外拒 #496 画廊任务待审的 2 个网站。

- **撤下** `x-matteodotsui-561556` 暗色模式开关（35/45，产品界面标准）。
  - 理由：这是模型输出的展示（帖子写明 “Model: GPT-6.3 Astra”），不是作者本人的设计功夫。
  - 条目、属性和视频记录都删了。
  - 收件箱那行改成 `rejected`，`decidedBy: "owner"`，分数保留。
  - 这批因此没有 `ai: true` 的条目了。
- **收**（用 `review-queue.mjs accept`）：
  - `x-pocadama_poca-955014-01`「煮るヴァーナ」，ポカダマ（@pocadama_poca），36/45，静，Poster，按第 1 张图收。
    - 草稿笔记对照原图改了两处：第二行是小写的 ョ（“大根ョ”），不是 ヨ；统一成圆点的是“根”右边那一点，不是 ョ。中英文一起改。
    - 作者名去掉显示名里的 “| Designer”。
    - 属性：介质海报，版式编辑型排字，组件标题与文字，风格俏皮、温暖自然、摄影。
  - `x-nishi024_-161146-01`「恍惚」，おーにし（@nishi024_），36/45，静，Poster，按第 1 张图收。
    - 草稿笔记对照原图核过，和画面相符；只把英文用途的首字母改成大写。
    - 属性：介质海报，版式编辑型排字，组件标题与文字，风格渐变、质感。
  - 两条都不标 `ai`，英文标草稿。
  - 视频记录用 `x-media.mjs` 补上。
  - 位置：中文作品流和显示草稿的英文首页里，恍惚在第 97 位，煮るヴァーナ在第 100 位，都不进前 30。
- **拒**（用 `review-queue.mjs reject`，收件箱写明是维护者决定）：
  - desdivj 的 rewallet：常见的金融流程，原创度 3。
  - its_sasikanth 的 Twine 转场：常见的共享元素模式，原创度 3。
  - XAFODIAN 的 Phantom Runway：没给理由。
  - ichika_czn 的 REWIND TAPE：顶部 HUD 挤，层级 3。
- **#496 画廊任务**：Julie Richoz（Minimal Gallery，29/45）和 Equinox（Mindsparkle Mag，31/45）拒，理由是常见做法、没有让人记住的想法。Aveen 保留。
- **测试集**（`benchmark.json`）：这 9 条都加成维护者确认的标签。
  - 够线的 6 条记 `owner 2026-12-16 (held accepts, design-motion batch 10)`：收 2，拒 4。
  - 撤下的开关记 `owner 2026-12-16 (takedown, design-motion batch 10)`。
  - 2 个网站记 `owner 2026-12-16 (review band, #496 gallery run)`。
  - 测试集现在 292 条：设计 156、产品界面 54、视频 82。
- **最后这批**：16 条，7 条动态，9 条静态。
  - 首页前 30 里还是 Arrojo（第 11 位）和 TartanHacks（第 23 位）。
  - 上面表里其余条目的位置往后移了 0–4 位。
- 决定之后重跑（2026-12-16）：
  - `npm test --prefix website`：368 个全过。
  - `node --test website/scripts/benchmark.test.mjs`：8 个全过。
  - build：通过，预渲染 1169 个路由。
  - landing 套件：174 个通过，2 个跳过，含 `lab budget`（首页脚本 120 KB 线）。
  - 首页单元（本地脚本）：中文 10.41 KB，英文（显示草稿）9.81 KB，英文（隐藏草稿）6.63 KB。

## 检查

- `npm test --prefix website`：368 个全过（含首页单元 16 KB 预算和每张卡片的字节上限）。
- 首页单元（本地脚本，master → 本分支）：
  - 中文 10.23 → 10.41 KB（合入 #496 之后）。
  - 英文（显示草稿）9.67 → 9.82 KB。
  - 英文（隐藏草稿）6.62 KB（合入 #496 之后）。
- `npm run build --prefix website`：通过（合入 #496 之后重跑一次）。
- `PLAYWRIGHT_CHANNEL=chrome npx playwright test -c landing.config.mjs`：
  - 合入 #496 之前：174 个通过，2 个跳过。
  - 合入 #496 之后：172 个通过，2 个跳过，2 个失败。失败的是 `text-card.spec.mjs` 在 1440 宽下的浅色和深色截图；单独重跑这 2 个都通过了。
  - 首页脚本（gzip，合入 #496 之前量的）：英文 115.8 KB，中文 116.4 KB，线是 120 KB。合入之后的 `lab budget` 测试也通过了。
  - 本地 `node_modules` 链到另一个工作区，Vite 报了字体文件不在允许列表里的警告，不影响结果。
- 下载的帧图和原图只放在临时目录，没有进仓库，跑完已删除。
