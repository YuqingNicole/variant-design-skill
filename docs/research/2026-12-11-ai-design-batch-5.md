# AI 设计素材第五批（2026-12-11）

维护者 2026-12-11：“继续抓一波 AI 设计素材进来”。范围和做法照第四批（`2026-12-06-ai-design-batch-4.md`）：作者本人发布、作者自己说用了 AI 的原创设计作品，不进视频页。库里、`x-post-inbox.json` 和前四批记录里出现过的作者和项目都跳过。这批按要求补三块：AI 静物和产品陈列、AI 参与的字体和海报系统、真正的 AI 产品界面。

## 做法

- **Behance**（Ego Lite，Profile 1，一页一页读，每页之间停几秒）：36 个搜索词（“midjourney packaging”“nano banana branding”“ai still life product”“claude code website”“ai typography poster”“ai product visualization”等，按本月最受欢迎），620 条搜索结果。按标题和作者去重后读了约 80 个项目页，看说明、工具栏和图，挑出 45 个进打分。
- **X**（Ego Lite，Profile 1，搜索间隔约 20 秒）：15 个搜索词，151 条结果。大多是提示词分享、工具推广、转述和课程。下载了 5 条作者本人作品帖的原图或视频帧：1 条进了打分，其余 4 条看过就拒（见下）。
- **小红书**（已登录）：从搜索结果点进笔记（直接打开 `/explore/<id>` 不带 token 会 404），播放视频，每 5 秒截一张，读作者原文和评论。6 条截了帧，4 条进了打分；另有几条看了说明和评论就排除（转载、卖源码、工具录屏、口播教程）。
- **Threads**（新来源，第四批没用）：登录后搜了“nano banana branding”“midjourney packaging”“midjourney poster”等词，一共只得到 15 条帖子，没有可收的作者原创作品；“nano banana branding”这个词页面卡死（`PageUnresponsiveError`），没有再试。
- **Dribbble**：搜索页解析不到作品，随后出现“Let's confirm you are human”验证，按约定停下，没有绕过。
- **Are.na**：用公开 API 看了几个 AI 设计频道，内容多是旧的研究链接，库里也没有对应的条目类型，没收。

## 打分

和第四批同一套：`website/scripts/screening-rubric.mjs` 的 `rubricBlock` / `answerBlock` / `parseScreening`，提示词照 `threads-publish.mjs` 的 `buildPortfolioPrompt` 写在临时脚本里，调 `claude -p`。Behance 给封面加最多 4 张项目图，小红书给截帧，X 给原图，加作者原话和工具栏。表现型作品用设计标准，产品界面（isChow、E-bikes、ONLY DND、2rshy、Dandelion、Antaral）用产品界面标准。≥ 34 收，27–33 待审，< 27 拒。分数全是模型按标准打的，我没有改分。

模型写的笔记有 7 条超过解析器的 700 字上限没存下来；这 7 条里发布的 6 条（Vasilisa、TAANTIA、Habiba Rabie、UMBER、Pomidor、Misoo）是我看图和作者原文重写的。

## 收进来的 12 条

全部是 Behance `portfolio-post`，分区都是动态设计（practice），都带 `ai: true`，英文标 `translations.en.status: "draft"`。

| 条目 | 作者 | 分 | 标签 | 为什么 / AI 证据 |
|---|---|---|---|---|
| `behance-256091545` HG26 | Roger Oddone | 36 | Interaction | 沙漏做单元的实验字体，粒子“沙”跟着光标走，3×3 到 10×10 三种网格；作者说用 Claude 写了参数化工具 |
| `behance-259176163` UMBER | Nadiia Martyniuk | 36 | Branding | 限量灯具画廊，每盏灯配一张唱片；椭圆里错落的字母标志、盲压灯罩的唱片盒。说明卡写“AI-driven creative campaign”，工具 Midjourney、Magnific |
| `behance-259619757` Misoo | Sofia Queiroga Zeltser | 36 | Branding | 味噌甜品店，字标是“挤出来的一条味噌”，粗网格图案直接做成瓷砖。作者写明先做 Figma 平面样机，再用 ChatGPT、Nano Banana、Magnific 出图 |
| `behance-258709271` We were never closer | Habiba Rabie | 35 | Motion | 37 秒埃及阿拉伯语动态字幕片，kashida 拉伸做强调、印章/强调/涂黑三种用法、字比旁白晚 0.1 秒。工具 ChatGPT、Claude、ElevenLabs |
| `behance-257581863` House Rules | Andrii Sinhalevych | 34 | Web | 个人网站的设计系统写成十二条“家规”，首屏八层叠加。作者说用 Claude Code 搭建 |
| `behance-258366085` NOVA | Marina Pritz | 34 | Print | 一件想象的运动连衣裙从线稿做到整套广告视觉，细节在每个视图里一致。Midjourney、Firefly |
| `behance-258371463` Kalsang | Nishhita Singh | 34 | Web | 拉面店网站：转盘选配料、小票实时算价。工具 Codex（标签“vibe coding”） |
| `behance-258633421` Vasilisa | Светлана Власова | 34 | Poster | 比利宾插画系列瓷盘的广告图，书页边框变成镜框、饰带变成瓷砖腰线。Midjourney、Seedream。补的是“静物 / 产品陈列” |
| `behance-258648347` TAANTIA | Faisal Agai | 34 | Branding | 北加纳乳木果概念品牌，A 和标志取自彩绘墙的三角；页脚写明品牌虚构、数据有出处。图像用 Firefly |
| `behance-258915737` Firstflake | Aleksa Nemet | 34 | Branding | 只靠私信卖货的冬季家居品牌，下臂加长的雪花标志、十五款同规则图案。工具 Claude、Gemini，标签 AI-Assisted Design |
| `behance-259279617` SOYUZ 017 Tube | Vladimir Milchakov | 34 | Web | 电子管麦克风推广站：首屏试听器不自动播放、只写能核实的话。图像 Nano Banana、Seedream、GPT Image，动效 Seedance、Kling |
| `behance-259574733` Pomidor | Elina Alt | 34 | Illustration | 爱上番茄的花花公子，番茄的颜色变成头发、毛衣和贴纸，画框和标题做成充气立体。Midjourney |

- 类型分布：品牌包装 4、网页 3、动效 1、海报 1、印刷 1、插画 1、交互（字体）1。三块缺口：静物 / 产品陈列（Vasilisa、UMBER、TAANTIA、Misoo 的产品图），字体和海报系统（HG26、Habiba Rabie 的阿拉伯文字幕系统），AI 做的网站（House Rules、Kalsang、SOYUZ）。真正的产品界面这批没有达到 34（isChow 33、E-bikes 32，都在待审）。
- 每个作者 1 条。分数记在 `content/library-scores.json`（Behance 没有收件箱行），属性写进 `reference-facets.json`（`reviewedBy: "agent"`，按图核对）。
- HG26 的标签是 Interaction。按 `rubricFor`，Interaction 加上“文字”组件会被算成产品界面，但它是字体作品，按设计标准打的分，所以属性里没有写组件。

## 待审（没有发布，等维护者定）

分数够收但我没发布的 4 条：

| 候选 | 分 | 为什么没发布 |
|---|---|---|
| [用 Claude 做了个 3D 个人网站](https://www.xiaohongshu.com/explore/6af818f8000000002501cced)（小红书 Voyager） | 35 | Blender + Three.js 的书房式作品集，作者用了两个月。但视频里有中文字幕和中文统计页，按 2026-12-07 的规定（`2026-12-07-chinese-video-takedown.md`）中文视频不收，平台视频也会进视频规则 |
| [用 AI 做了个字体混排动效海报](https://www.xiaohongshu.com/explore/6af4295a000000002b0268a9)（小红书 UntitledProject未命名计划） | 34 | AI Creative Open Day 的动态海报，逐字混排字重，画面里没有中文；但帖子正文以中文为主，按 `holdChineseText` 只能进待审由人确认。另外这是活动宣传，画面里有赞助的 AI 公司名（MiniMax、Polygen Visuals、TapNow） |
| [émffos](https://www.behance.net/gallery/259561393/mffos-Reed-Diffuser-Brand-Identity-Packaging)（Behance Julia Tretyak） | 36 | 打开像一对翅膀的香薰盒，做得好。AI 证据只有工具栏里一个“AI”，分不清是 Adobe Illustrator 还是生成式 AI，模型也判 `ai: false`。第四批对 VÄLI、RANO 同样的情况先没收（VÄLI 后来进了库）；维护者认为算的话可以补 |
| [CHAMÉ Matcha x Yerba Mate](https://www.behance.net/gallery/258024125/CHAME-Matcha-x-Yerba-Mate)（Behance Renata Faustina） | 34 | 作者写明全部图是 AI 生成的，但也写了“有些图是参照 Pinterest 上其他品牌和作者的图做的，没能找到全部原作者”，原创性存疑；结尾是接单广告 |

按分数在待审区的：

| 候选 | 分 | 标准 | 最弱一项 |
|---|---|---|---|
| [我做了个 App，把小物件变成生命](https://www.xiaohongshu.com/explore/6a5f25a400000000010000b0)（小红书 isChow） | 33 | 产品界面 | 拍下小物件、等待、见到小生物的流程清楚，但静帧里看不到状态；评论有人说和别人的作品像。也是中文视频 |
| [TERRÉN](https://www.behance.net/gallery/259647059/TERREN-Wellness-Branding-Supplement-Package-Design)（Adeliia Sharipova） | 33 | 设计 | 琥珀滴管瓶、米色标签、细衬线是常见的高端养生套路 |
| [Yerde 3.1 AI product teaser](https://www.behance.net/gallery/258747647/Yerde-31-AI-product-teaser)（Kate Andrievskikh） | 33 | 设计 | 山羊比喻 AI 的点子新，毛绒 3D 玩具世界是常见的生成风格 |
| [Here I Am](https://www.behance.net/gallery/257364563/Here-I-Am)（Catherine Ashlock） | 33 | 设计 | 扫描线噪点图像有自己的声音，但关于心智的散排实验字体是常见的学生书籍做法 |
| [Midjourney v9 首字母](https://x.com/helloshinko/status/2130951249252294861)（X Shin Ko） | 32 | 设计 | 铜版画风格的装饰首字母，场景有趣，但是 17–18 世纪版画首字母的仿作；收件箱记为 `review` |
| [AI 3D Typography](https://www.behance.net/gallery/244919381/AI-3D-Typography)（Julia Pronina） | 32 | 设计 | 每个字母换一种材质是常见的字体练习 |
| [Lag BaOmer Calligraphy Collection](https://www.behance.net/gallery/251531135/Lag-BaOmer-Calligraphy-Collection)（Sari Orange） | 32 | 设计 | 用材料做希伯来文书法的切入新，烟带、光束、剪纸城市是常见渲染 |
| [E-bikes simulator](https://www.behance.net/gallery/258059533/E-bikes-simulator)（Renato Foan82） | 32 | 产品界面 | 拍照、筛选、零件标注合理，但看不到状态和反馈 |
| [Treasures of the Cellar](https://www.behance.net/gallery/259608641/Treasures-of-the-Cellar-The-Only-Pearl-You-Need)（Mariia Brytova） | 32 | 设计 | 土豆当珍珠的静物，生蚝那张土豆光线比贝壳平，像贴上去的 |
| [I, Robot: Documented Encounter](https://www.behance.net/gallery/253064661/I-Robot-Documented-Encounter)（Anton Kosheliuk） | 31 | 设计 | 封面字是普通细无衬线，合成的手和书边不够真 |
| [Portfolio 26](https://www.behance.net/gallery/259297851/Portfolio-26-Designed-by-me-built-with-Claude-Code)（Jithin Raj P R） | 31 | 设计 | 多人光标标注设计部件的想法清楚，作品集本身是标准的头像首屏 |
| [INPULSE](https://www.behance.net/gallery/258756157/INPULSE-Editorial-Poster-Series)（Hripsime Lalayan） | 29 | 设计 | 静与动的对比清楚，时尚大片框架常见 |
| [Static Fest](https://www.behance.net/gallery/259619845/Static-Fest-A-full-campaign-in-five-days)（Bruno Trevisan） | 29 | 设计 | “信号中断”切开字标的点子贴题，但接近常见的故障风 |
| [ONLY DND](https://www.behance.net/gallery/258966105/ONLY-DND-Virtual-Tabletop-Campaign-Tools)（Samet Kılıç） | 28 | 产品界面 | 法术库一屏堆了 15 个标签、搜索和 6 个下拉 |
| [GOAT / 2027](https://www.behance.net/gallery/259646433/GOAT-2027-Russian-Folk-Reimagined)（Екатерина Шитикова） | 28 | 设计 | 俄罗斯民间纹样加构成主义，只有一张真正融合 |
| [用 Claude Code 重做作品集](https://www.xiaohongshu.com/explore/6a4c4216000000001700b99d)（小红书 JING.） | 28 | 设计 | 开头按身份选路线的想法清楚，其余是标准深色作品集；也是中文视频 |

## 没收

- 打分拒（< 27）：Survival Language 27（产品，原创分低于门槛）、Book Design & AI-assisted Illustration 26、ГЛИНА 25、Архитектор иллюзий 25、2rshy 25（产品）、Tellafern 24、SUN BITE 23、LULUA JEWEL 23、if(kakao)26 23、TURTO 23、Dandelion 23（产品）、Zestora 22、AI Series Posters 21、Workout Guide 20、ASLITEC 17、Antaral 16（产品）。
- 否决或范围外，没打分：AURE / Julia Web Studio（项目本身是服务价目表，推广）；AI-Assisted Design Experiments、Michelin 概念（真实品牌）；Beyond the Border（《弥留之国的爱丽丝》同人）；Casa Privé 泳装（`suggestive` 风险）；El Arosa、Sip Studio、Artisan coffee、VEIL、Lina 童书（素材感或常见 AI 默认样子）；One Year in Colors（看不出 AI 用法）；ALLFA（只有视频，属于视频页范围）；Dari_Designs（库里已有 4 条）。
- X：infiniteyay（推广，在卖印刷俱乐部）；Wuraoladesigns（第一批已拒过）；khalil__ghalem（三小时 107 屏的 Figma 文件，帖子讲速度，屏幕是通用模板）；RashedatJ（未完成的应用，默认渐变卡片）；TonmoyD62313245（通用“AI 应用生成器”界面动画）。后三条在 `x-post-inbox.json` 记为 `rejected`。
- 小红书：黎玥er（转载 Raksha T 的作品）、Minnie（置顶评论卖源码和折扣）、一索eiso（工具录屏）、思花（口播教程）。

## 需要维护者知道的

1. **小红书这批一条都没发布**。两条够分的都是中文视频或中文正文（见待审）。以后小红书设计作品要进库，得找画面和说明都不是中文的，或者维护者另定规则。
2. **émffos 和 CHAMÉ** 分数够但没发布，理由见待审表，维护者可以改判。
3. **测试改动**：`tests/text-card.spec.mjs` 取库里最新的有测色的网站（现在是 leslie），要求它出现在 `/zh?sort=added` 首屏。这批 12 条把它挤到第 30 名以后（首页一次 30 条，滚动再加载），测试就找不到卡片。现在测试在卡片不在页面上时点“加载更多”，测的仍是文字卡怎么画，不再依赖它排在前 30。以后每批新条目都会碰到这个问题，所以改测试，不改数据。

## 检查

见 PR 说明。

## 维护者决定（2026-12-11）

1. **中文规则只管视频页**（维护者 2026-12-07 定的“不收中文视频”指视频页）。设计分区的作品有中文文字没关系。`holdChineseText` 原来只看分数和正文语言，现在只在卡片标签归到视频页时才把中文正文的收改成待审（`VIDEOS_TAB_TAGS`：Animation、Live-action style、Music video、VFX、Code to video，以及旧标签）；设计标签（Web、Poster、Motion 等）或没有卡片的照常按分数收。`screening-rubric.test.mjs` 两种情况都测了，并对照 `inspiration-sections.ts` 的 `sectionOf` 确认这些标签确实落在视频页。上面待审表里“按 `holdChineseText` 只能进待审”的判断是把这一步用错了地方。
2. **小红书两条发布到动态设计分区**（`platform-video`，标签 Web 和 Poster，不进视频页；链接是不带参数的 `/explore/<id>`）。我在 Ego Lite（Profile 1，从搜索结果点进笔记）重新看了视频和原文，按三段式重写了笔记，英文标 `draft`：
   - `xiaohongshu-6af818f8000000002501cced` Voyager 的 3D 书房个人网站（35/45，173 秒，2026-11-14）：Blender 建模、Three.js 整合，主要用 Opus 5.5 做了两个月；书架、抽屉、收纳盒、相框分别打开 Research、Projects 和项目详情；结尾是上一版对比和 467 次提交、启动 28 秒 → 7 秒。
   - `xiaohongshu-6af4295a000000002b0268a9` AI Creative Open Day 动态海报（34/45，20 秒，2026-11-11）：每个字母换字体和字重、锁住大写高度和基线，配斜向滚动字带和“标题 + 名字槽”嘉宾卡。帖子署名视觉设计 Zhihan Qian（发在 UntitledProject未命名计划 账号上），字体工具 Mixweight，标签 vibecoding。画面里有 MiniMax 等嘉宾名，这是活动海报的内容，不是商品推广。
   - 分数用这批打分时存下的原始结果（`library-scores.json`），没有改分。
3. **émffos、CHAMÉ 不收**：émffos 的 AI 证据只有工具栏里一个“AI”；CHAMÉ 有些图参照了别的作者的图、没找全出处。`benchmark.json` 里分别记 `out-of-scope` 和 `not-original`。
4. **待审 16 条全部拒**。只有 helloshinko 在收件箱里，用 `review-queue.mjs reject` 处理；其余 15 条（Behance 13、小红书 2）没有收件箱行，直接记进 `benchmark.json`（`owner 2026-12-11 (review band, AI design batch 5)`）。

同一天 #461 的 X 视频：

5. **《Where Your Name Is Sung: Hanuman Stays Behind》（`x-minstorylab01-380752`）下架**。在 Ego Lite Profile 1 看了帖子和账号：帖子没有 X 的 “Paid partnership” 标，但正文最后一句是 “You can now create 4K videos with Seedance 2.5 directly in @capcutapp”；账号简介写 “CPP: Topview, Capcut, OpenArt, Dreamina, Cuddler.ai, ImagineArt”（创作者合作计划）；最近的帖子多数标了 Paid partnership（Cuddler #ad、Higgsfield HappyWan）。加上每帧的 CapCut Seedance 2.5 水印，按 @BGKuaci 的先例算 CapCut 创作者计划内容。条目和视频记录删掉，收件箱行改 `rejected`（写明理由），@minstorylab01 移出名单、进 `skipHandles`，基准集记 `promo`。
6. **《Conspiracy Ep. V》预告（@Andrew_McGivern，27/40）拒**：连载剧集的片段。用 `review-queue.mjs reject`。
