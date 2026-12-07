# 撤下中文视频，筛选不再收（2026-12-07）

维护者 2026-12-07 决定：网站视频页不要中文视频。“中文视频”指以中文为主的视频：中文配音、旁白或对白，中文字幕，或画面里主要的文字是中文。纯画面、没有语言的，或者只是作者是华人、内容里没有中文的，不算。按内容语言拒，不按平台拒：维护者之前要求视频来源多平台，B 站、抖音、小红书照样是来源。

## 怎么审的

- 范围：`website/src/inspiration-data.ts` 里所有视频类条目：`platform-video` 28 条（B 站 16、小红书 7、Vimeo 4、抖音 1）、带视频的 X 帖子 165 条、YouTube 2 条、Threads 3 条；收件箱（`x-post-inbox.json`、`youtube-video-inbox.json`、`vimeo-video-inbox.json`、`threads-video-inbox.json`）、`owner-picks.json`、`library-scores.json`、`reference-facets.json`。
- 平台视频：逐条读入库时写的笔记（`focus` 里记了对白、字幕、片名卡）和批次记录。两条笔记说不清的，在 Ego Lite 里打开 B 站页面看了简介和画面：
  - 《山顶便利店》（BV1dGJQ69EfM）：画面里烧进去的中文大标题“王师傅的山顶便利店”和中文字幕“哇，现在的 Claude 真的好厉害”，判中文。
  - 《地震的 30 秒》（BV1E8hi67EiZ）：抽了 0:06–2:37 的十帧（关掉弹幕），画面是日本街景，没有字幕；结尾是一张中文片名卡和中文的“本片使用 AI 模型 / 背景音乐”字卡。声音没听（自动化里是静音）。拿不准，没删。
  - 小红书 3 条（《未曾告别》、构成主义聊天应用、泳池作品集）：Ego Lite 没登录小红书，三个页面都跳到 404/登录墙，看不到视频，没删。
- X 帖子：按帖子 `lang`、正文、名称和作者名找汉字，再在笔记里找 Chinese / Mandarin / Cantonese / subtitle / 字幕。帖子语言是 `zh` 的 2 条，下载了视频抽帧（每 6 秒一帧）：画面里都没有中文字，声音没转写。日文帖子（6 条）不算中文。James Jean 的海报过程视频笔记里提到字幕，抽帧看是英文字幕，留着。其余 X、YouTube、Threads 视频的作者和笔记都不是中文内容；165 条 X 视频没有逐条抽帧，只按帖子语言和笔记判断。
- 收件箱：只是候选，不在网站上；里面中文作者的行都已是 `rejected` 或 `published`，没有待筛的中文候选。

## 撤下的 20 条

都在视频页（Animation、Live-action style、Music video），只有《山顶便利店》在设计动态 / Web 分区，它也是视频，按同一条规则撤。条目、`reference-facets.json` 记录删掉；`library-scores.json` 里的分数移到 `takenDown`（原因写 `owner takedown 2026-12-07 (no Chinese-language videos …)`），抖音那条原来在 `unscored`，一起移过去。平台视频没有收件箱行，也没有 X 媒体记录。

| 条目 | 平台 | 理由 |
|---|---|---|
| [Forever World 《永生世界》](https://www.bilibili.com/video/BV19iLv6bEKh/) | B 站 | 中文对白（“如果你们想再揍我一顿的话”），全片对白字幕 |
| [One in Billions 《几十亿分之一》](https://www.bilibili.com/video/BV1KTwCzsEqR/) | B 站 | 父女中文对白，中文片名卡 |
| [Little Meng 《小孟来了》](https://www.bilibili.com/video/BV1grgf61Ejx/) | B 站 | 中文对白（“帮我把电脑上的浏览记录删掉”） |
| [Lu You and his cat 《南宋第一猫奴》](https://www.douyin.com/video/7636435487360634483) | 抖音 | 中文诗句字卡（“铁马冰河入梦来”） |
| [Odd Pet Shop 《神奇异宠店》](https://www.bilibili.com/video/BV1kBNm6nEVG/) | B 站 | 中文对白（“我会不会也被你们吃掉”） |
| [Sisyphus's boulder hatches Sun Wukong](https://www.bilibili.com/video/BV1a3th65EQb/) | B 站 | 中文对白（“你也好意思说我”“所以更得试试”） |
| [Physicists play hide-and-seek in units](https://www.bilibili.com/video/BV1fZJ26mEiY/) | B 站 | 笑点全是中文谐音对白（“我俩就是伏特除以安培”） |
| [Heaven Affairs Office 《天堂办事处》](https://www.bilibili.com/video/BV1VKwSzJEhC/) | B 站 | 粤语对白 |
| [Centenarian Kindergarten 《百岁幼儿园》](https://www.bilibili.com/video/BV1CTApzoEVd/) | B 站 | 中文对白、中文档案字样和片尾中文字卡 |
| [Paper Phone 《纸手机》](https://www.bilibili.com/video/BV1tFApzYEPb/) | B 站 | 中文对白，片尾中文字幕“我会思念你” |
| [A hilltop shop that holds a portfolio 《山顶便利店》](https://www.bilibili.com/video/BV1dGJQ69EfM/) | B 站 | 画面里的中文标题和中文字幕（Ego Lite 看过） |
| [Li Bai won't leave 《赠汪伦》](https://www.bilibili.com/video/BV19R1xz8ETr/) | B 站 | 中文原创歌曲 |
| [《屿安》 Grey adolescence](https://www.bilibili.com/video/BV13Eeb6pET4/) | B 站 | 中文对白（“家里也顾不过来”），中文字样的举报信 |
| [《敕勒川》](https://www.bilibili.com/video/BV1sWsH6YEW4/) | B 站 | 中文歌词 MV，中文字卡（“澄清天下”） |
| [《木兰无名》 There was never a Mulan](https://www.bilibili.com/video/BV1T317zZErt/) | B 站 | 中文对白（“这里根本没有花木兰”） |
| [《面子铺》](https://www.xiaohongshu.com/explore/6b11675100000000160081f4) | 小红书 | 中文对白（“有钱就是养人啊”“要不您戴上试试”） |
| [Dracula meets his first rival in love](https://www.bilibili.com/video/BV1aQWB6sEEM/) | B 站 | 中文对白，中文卡片“二十周年纪念日” |
| [The OGs 十个古人开麦](https://www.xiaohongshu.com/explore/6ad12575000000000a01da25) | 小红书 | 中文说唱，中文字幕和片头字卡 |
| [《完美偏差》](https://www.xiaohongshu.com/explore/6990980d000000000e03f6ff) | 小红书 | 中文对白和新闻播报 |
| [《死神也下班》 Death Clocks Out](https://www.xiaohongshu.com/explore/6aedd96700000000240304f0) | 小红书 | 中文字幕和对白（“我才刚死，你就找人取代我？”） |

## 后来也撤下的 6 条（拿不准的）

这 6 条在 #430 第一版里列为拿不准、保留。维护者看过清单后决定同一天一起撤下。处理方式和上面 20 条一样：条目、facet 记录和 X 媒体记录删掉；平台视频的分数移到 `library-scores.json` 的 `takenDown`；两条 X 帖子在 `x-post-inbox.json` 里改成 `rejected`（`decidedBy: "owner"`，原有的 `libraryScore` 留着），以后发现时会跳过；Mimo 那条也从 `owner-picks.json` 去掉。

| 条目 | 当时为什么拿不准 |
|---|---|
| [《地震的 30 秒是我此生暴富的唯一机会》](https://www.bilibili.com/video/BV1E8hi67EiZ/)（B 站，苹果箱AppleBoxFilm） | 日本电影风格，抽帧没看到字幕；结尾一张中文片名卡（“地震的这30秒，是一攫千金的唯一机会”）和中文的 AI 模型 / 配乐字卡。主要靠画面讲，只有结尾的点题是中文；声音没听 |
| [《未曾告别》](https://www.xiaohongshu.com/explore/69ac239f0000000015021934)（小红书，北海的波特） | 毛毡黏土定格，笔记里没记对白，像是无对白；片名是中文。小红书页面打不开，没法确认 |
| [构成主义的聊天应用](https://www.xiaohongshu.com/explore/6af43061000000002b005285)（小红书，396） | 界面文字是英文（Home、Chat、Hold、Listen），帖子说明是中文；页面打不开，不知道视频里有没有中文字幕 |
| [泳池作品集](https://www.xiaohongshu.com/explore/6ad4f792000000001400c800)（小红书，Kia） | 画面是英文（“Hi, I'm Kia”），帖子说明是中文；同上 |
| [The Girl Who Stole the Sun 《偷太阳的女孩》](https://x.com/HaileyAILabs/status/2126887400656007302)（X，Hailey） | 帖子正文是中文；抽了 8 帧，剪纸动画，画面里没有字。声音没转写 |
| [One scene made with Claude in four tools](https://x.com/aura_uniiiii/status/2126107363191234774)（X，Mimo） | 帖子正文是中文（四种工具的对比说明）；画面只有英文工具名（Python、Motion Canvas、Three.js、Blender）。声音没转写。在 `owner-picks.json` 里，也是设计校准样本 |

跟着改的地方：

- 指南《让 AI 做动画，选 Python、Motion Canvas、Three.js 还是 Blender》原来链到库里 Mimo 那条，现在直接链到 X 上的原帖（中英两种语言一起改）。
- @HaileyAILabs 原来在 X 作者名单里（因为这个账号在库里有作品才加的），现在移到 `declined`：这个账号的帖子都配中文正文，留在名单上只会每天搜出要进待审的帖子。
- 没改的：Mimo 的帖子仍是设计标准的校准样本（`screening-rubric.mjs` 的 `CALIBRATION.design` 和 `benchmark.json` 的标签），那是对设计手艺的判断，和网站上放不放这条视频是两回事；`screening-rubric.test.mjs` 里用它的正文当“不算推广”的例子，也留着。

撤完之后平台视频只剩 Vimeo 4 条，库里没有 B 站、抖音、小红书的视频了。三个平台仍然是来源，按内容语言筛。`tests/landing.spec.mjs` 的 B 站、抖音用例在库里重新有这两个平台的视频之前跳过，Vimeo 仍要求有。

## 以后不收

- **否决**：`screening-rubric.mjs` 加视频否决 `chinese`（文字见 `CHINESE_VIDEO`），模型在帧里看到中文字幕、中文片名卡就拒；校准样本加一条“B 站中文对白中文字幕的 AI 短片 → 否决”。
- **待审闸**：模型看不到声音，所以标题或帖子正文以中文为主（`mostlyChinese`：汉字多于拉丁词，没有假名和韩文；链接、@ 和 # 不算）的视频，分数够收也只进待审（`holdChineseText`，收件箱记 `chineseText: true`），由人确认。`x-publish.mjs`（X 正文）、`youtube-publish.mjs`（标题和简介）、`vimeo-publish.mjs`（标题和简介）都接了。
- **搜索词**：X 的 `cn-ai-short` 组是专搜中文 AI 短片的，去掉了；日文查询保留。YouTube、Vimeo 的查询和订阅源都是英文的，没改。Threads 发现里的中文组（“网页设计”“设计灵感”）找的是网站，不是视频，没动。X 作者名单里没有专做中文内容的人。
- **人工渠道**：B 站、抖音、小红书是人在 Ego Lite 里挑的，`docs/benchmark.md` 写明挑之前按同一条规则看字幕、片名卡和对白。
- **测试**：`screening-rubric.test.mjs`（否决只对视频、进提示词、能解析；`mostlyChinese` 的中、日、韩、英例子；待审闸）、`x-publish.test.mjs` 和 `youtube-publish.test.mjs`（一次运行里中文正文的高分帖进待审、`chinese` 否决直接拒、日文帖照常收）、`x-discovery.test.mjs`（没有专找中文帖子的关键词查询）、`inspiration-sections.test.mjs`（撤下的 26 条不再回来）。

## 恢复

条目和分数可以从这次提交之前的 `website/src/inspiration-data.ts`、`website/src/reference-facets.json` 用 git 找回；分数也留在 `library-scores.json` 的 `takenDown` 里。
