# 设计与动效素材第九批（2026-12-16）

维护者 2026-12-16：「继续找设计和动效的素材，最好是 X 上的」。做法照第八批（`docs/research/2026-12-12-design-motion-batch-8.md`，#478、#484）：X 为主，收创作者本人发的原创设计和动效作品，每个作者最多 1 条，动静大约各半，目标 10–15 条。不收：手机拍屏幕、模糊的半成品、性暗示、血腥、同人和别家 IP、真人肖像、工具/模板/课程的推销和发布、提示词帖、转发和策展号、千篇一律的 AI 渲染。中文视频不进视频页（这批全部进动态设计分区）。

## 做法

- **X**（唯一来源，没有用别的平台补）。用的是 Ego Lite 的 Profile 1，搜索间隔约 17 秒，每个词往下滚 5 屏，搜索条件是 `-filter:replies -filter:quote -filter:retweets filter:media`。
  - 第 1 轮：`since:2026-11-28 min_faves:80`，51 个词，3 个没出结果，共 591 行。
  - 第 2 轮：`since:2026-11-25 min_faves:50`，43 个词，8 个没出结果，共 464 行。
  - 两轮去重后是 943 条帖子，来自 753 个账号。
  - 第 1 轮的词：
    - 设计类：`"type design"`、`"variable font"`、`"poster design"`、`"visual identity"`、`"brand identity"`、`"identity system"`、`"book design"`、`"editorial design"`、`risograph`、`"album cover" design`、`"lettering"`、`"packaging design"`、`タイポグラフィ`、`作字`、`ポスターデザイン`、`装丁`、`グラフィックデザイン`、`타이포그래피`、`포스터 디자인`、`레터링`、`字体设计`、`海报设计` 等。
    - 动效类：`"motion design"`、`"logo animation"`、`"kinetic typography"`、`"ui animation"`、`"creative coding"`、`p5js`、`shader`、`#threejs`、`webgl`、`touchdesigner`、`houdini`、`#cinema4d`、`"motion graphics"`、`"title sequence"`、`モーショングラフィックス`、`ロゴアニメーション`、`모션그래픽`、`动态设计` 等。
  - 第 2 轮的词：`#作字`、`#ロゴデザイン`、`#タイポグラフィ`、`フライヤーデザイン`、`リソグラフ`、`シルクスクリーン 作品`、`活版印刷`、`#c4d`、`#houdini`、`#generativeart`、`#creativecoding`、`#webgl`、`"motion graphics" -ai`、`#aftereffects`、`"motion poster"`、`모션 디자인`、`그래픽 디자인`、`アートディレクション`、`モーションデザイン`、`ブランディング`、`排版设计`、`品牌设计` 等。
  - 第 2 轮没出结果的 8 个词：`#lettering`、`#gsap`、`#protopie`、`"kinetic poster"`、`브랜딩 디자인`、`#레터링`、`#타이포그래피`、`#genuary`。
- **各类词的收获**：
  - 英文的 Top 结果大多是 AI 工具、提示词和模板帖。
  - 收获最好的是日文词：`作字` / `#作字`、`ポスターデザイン`、`活版印刷`、`リソグラフ`、`houdini`、`webgl`。
  - 收进来的 15 条里，10 条第 1 轮就出现了。另外 5 条只在第 2 轮出现：daijimachine、boripll、O685463、soichiro_sido、sembashiya。
- **先去重、再自己看**：去掉库里、各收件箱、`benchmark.json`、`x-discovery.json` 和以往研究记录里出现过的作者后，我按点赞排序自己看了一遍。之后用公开的 syndication 接口取了 76 条作者本人作品帖：视频做成 3×3 帧图，图片帖下 X 中等尺寸的原图。看图后再筛掉一批，35 条进了打分。
- **筛掉的**（没进打分）：
  - 别家品牌或 IP：grillitype（芝麻街）、klobrille 一帖（Bethesda 标志）、Jarde1l（JUSTICE）。
  - 真人肖像：wanlittlehusks、MihailoAndic（专辑封面里的真人）、anickinn（2hollis）、Artwaale（DJ 照片）。
  - 性暗示：richard_mercz。
  - 同人和成人同人：tam_00xx（FGO）、h1_design（高达）、syunputaito_、weltraumerz（Fate）、springsnow（R18）、k_uo02（同人月历）、pr0cy0n_、_BBBBBB_3（虚拟主播活动）、seohad（A2O 应援标志）。
  - 手机拍屏幕或软件界面录屏（#477 同类）：Raf0x00（AR）、rickgude（Blender 界面）、Topazmaple、riki_murakami。
  - 千篇一律的样机或 AI 渲染：47thegreat_、Yaxbuzz、Raam_Designs、byDaniel_Axion、josephdsign、contrast8、ayomide_des。
  - 工具推广：alxcbb（joisti）、matiasperz_（PortalGL）。
  - 不是作者本人：ndccojp（报道色部义昭的作品）。
  - 其他：
    - bricksdept：Raycast 和 MF DOOM 的联名，涉及品牌和真人。
    - teraoka：展览周边。
    - 作品弱或只是技术测试：toxavanger、hinoki_kikiki、pu_chi81、pislices、marumi_design、drippy_zukai、Hasan_4300、CHA2trico、4rtless_、formintern。
- **X 发现名单**：`x-discovery.json` 没有改，理由同第八批。

## 打分

和第八批同一套：`rubricBlock` / `answerBlock` / `parseScreening`，调 `claude -p`，只给 Read 权限，让模型读帧图或原图。
- 视频给 9 帧的 3×3 帧图，图片帖给前 4 张图，再加作者原话。
- uixamjad 的像素开关用产品界面标准（`rubricFor`），其余都用设计标准。
- 门槛：≥ 34 收，27–33 待审，< 27 拒。
- 分数都是模型按标准打的，我没有改分。

35 条的结果：

- 21 条 ≥ 34。按分数和动静比例收了 15 条，5 条只因超出目标放进待审，1 条拿不准也放进待审（CorentinBerndu，见下）。
- 9 条在 27–33 之间，进待审。
- 5 条拒：
  - KizukaKm 23
  - samsung3_3 25
  - saradu 26
  - KennyPirman 26
  - qomgnk 被判超出范围：《地狱客栈》《无头骑士异闻录》角色配对的同人字标。

笔记我对照帧图和原图逐条看过，下面是改动：

- sembashiya：删掉看图核实不了的“发泡油墨”“两层印”的推测，改为引作者原话「羊はちょっと立体的」。
- daijimachine：“取自标志的菱形”改成“形状接近”，因为帖子没说两者有关。
- okaphotoart：删掉模型加的“消失”的解读。
- 作者名用 X 显示名。模型猜的汉字名（大島正幸、尾崎純）不对，改回显示名 Masayuki Daijima、Jun Ozaki。

## 收进来的 15 条

全部是 X `social-post`，分区都是动态设计（practice），英文标 `translations.en.status: "draft"`。
- 打分记在 `x-post-inbox.json` 的 `libraryScore`。
- 属性写进 `reference-facets.json`（`reviewedBy: "agent"`，看帧图和原图核对过）。
- 视频封面和图片写进 `x-media.json`（用 `x-media.mjs`）。
- “位置”一列是本地按默认排序（Curated）算出的中文作品流位置；前 30 就是首页第一屏。位置已算上后面补的维护者选的 1 条（见“维护者补选”）。

| 条目 | 作者 | 分 | 动/静 | 标签 | 位置 | 为什么 |
|---|---|---|---|---|---|---|
| `x-okaphotoart-530729` 洗濯バサミ漢字「嵐」 | 岡本なう（@okaphotoart） | 40 | 动 | Motion | 11 | 晾衣夹拼成“嵐”字挂在室外，被真风吹动，字义由材料和运动演出来。作品是 2023 年做的，作者借今年的年度汉字“嵐”重发 |
| `x-aqua_ne0n-086653` Day 5, Moss | frida（@aqua_ne0n） | 38 | 动 | Motion | 32 | 石球材质研究，苔藓从顶部蔓延覆盖，把材质做成随时间生长的过程 |
| `x-kodairaflame-491393-01` AYDA Awards 2026 posters | 古平正義（@KodairaFLAME） | 37 | 静 | Poster | 51 | 立邦涂料国际学生竞赛海报，字体像油漆一样流淌、飞溅。按第 1 张图收 |
| `x-________dap-894871-01` GALLERIA tour poster | nick（@________dap） | 36 | 静 | Poster | 91 | 巡演名做成一扇磨砂玻璃橱窗，人影隔着玻璃若隐若现。按第 1 张图收 |
| `x-boripll-461332-01` 電飾 | BoRi（@boripll） | 36 | 静 | Poster | 94 | “電飾”作字，灯泡挂进字里点亮。按第 1 张图收 |
| `x-daijimachine-924233` BayCurrent office Monolith and Infoboard | Masayuki Daijima（@daijimachine） | 36 | 动 | Motion | 95 | 咨询公司新办公室的常设数字内容，把观点文章变成空间里可读的媒介 |
| `x-marco_fugaro-483513` Dynamic radiosity GI apartment | Marco Fugaro（@marco_fugaro） | 36 | 动 | Interaction | 97 | 浏览器里的公寓，预计算的辐射度全局光照可随时间和灯光实时变 |
| `x-porszaaaaa-327769-01` Sapere aude risograph print | PORSZAAAAAA（@PORSZAAAAA） | 36 | 静 | Print | 98 | 孔版印刷，原创角色 Salem 捧书半睡，题词和画面呼应。按第 1 张图收 |
| `x-taki_graphic-910128-01` 新月 New Moon | taki（@taki_graphic） | 36 | 静 | Poster | 100 | 用字形画出“新月”，每一笔的弧都是一弯月牙。按第 1 张图收 |
| `x-terraformny-409851` MTS identity system | Terraform Studio（@terraformny） | 36 | 动 | Motion | 101 | 直播节目 MTS 的身份系统，像广播信号台一样“时刻监测” |
| `x-coker_oluwafemi-977829` Aso Ofi generative weaving | Coker Oluwafemi（@coker_oluwafemi） | 35 | 动 | Motion | 165 | 把约鲁巴 Aso Ofi 织布的图案和配色研究写成生成规则，不断织出新布样 |
| `x-kutsunomiya-822353` KEI inc. website | 宇都宮 勝晃（@kUtsunomiya） | 35 | 动 | Web | 168 | 设计事务所官网，日文竖排加大面积留白，像一本安静的读物 |
| `x-o685463-827759` スクエアツイスト Square twist | Jun Ozaki（@O685463） | 35 | 动 | Motion | 171 | 折纸“正方扭转”的模拟：纸要稍微弯曲才折得起来，不是刚性折叠 |
| `x-sembashiya-897735-01` Year of the Sheep notebook covers | せんばしや（@sembashiya） | 35 | 静 | Print | 174 | 未年手帐封面，羊和棉花两种蓬松的白色形状。按第 1 张图收 |
| `x-soichiro_sido-394751-01` 回廊 KAIRO lettering process | SIDO（@soichiro_sido） | 35 | 静 | Branding | 175 | “回廊”作字的过程，“回”的内框变成可绕行的方形回旋。按第 1 张图收 |

- 8 条动态、7 条静态。
- 中文首页前 30 里只有 okaphotoart 一条（第 11 位），显示草稿的英文首页（预览环境）同样只有它一条，生产环境的英文首页不列英文草稿条目；其余 14 条在翻页之后。维护者补选的 1 条在第 20 位，不算在这 15 条里。
- X 占 15/15。15 个作者在库里都只有这一条。
- 单张图的条目都带 `post.photo`，标签在 Branding / Illustration / Poster / Print 里选。
- 15 条都没标 `ai`：帖子里没有用 AI 的证据。

## 待审（2026-12-16 维护者已定，见“维护者对待审 15 条的决定”）

每条都在 `x-post-inbox.json` 里，`status: "review"`，带 `draft` 卡片，可以直接用 `review-queue.mjs accept` 收。草稿笔记是模型原文，没逐条核对，收之前要再看一遍。

**拿不准的（1 条）**

| 候选 | 分 | 为什么没发布 |
|---|---|---|
| [WebGL 滚动幕布时装画廊](https://x.com/CorentinBerndu/status/2131332460000550926)（@CorentinBerndu） | 35 | 交互做得好，但画廊里是真人模特的时装照，像是品牌广告大片，不是作者自己拍的。涉及真人肖像和别家的图，由维护者定 |

**够线、只因超过目标没发布的（5 条）**

| 候选 | 分 | 说明 |
|---|---|---|
| [雪 作字](https://x.com/_sn_design/status/2129914679107678536)（佐野，@_sn_design） | 36 | “雪”字的ヨ部做成层层堆积的黑色雪堆，压在平板一样的雨字头下面 |
| [每周作字合集](https://x.com/rrrillustration/status/2131959034467258877)（理央，@rrrillustration） | 35 | 按第 3 张图；每张风格不一（照片叠加、黑白、彩色），一致性 3 |
| [TouchDesigner 花束](https://x.com/DmxUe582154/status/2127038514546307511)（UNREALIGHT WORKS，@DmxUe582154） | 35 | 聚光灯下的一束光花；有几帧是空的 |
| [编织作品](https://x.com/jaimederringer/status/2127590316366876727)（Jaime Derringer，@jaimederringer） | 34 | 按第 1 张图；帖子没有标题或说明 |
| [審判 作字](https://x.com/zahrigani/status/2128884929346044129)（ザリガニ，@zahrigani） | 34 | 闪光星和尖角在作字里常见，原创 3 |

**按分数在待审区的（9 条）**

| 候选 | 分 | 说明 |
|---|---|---|
| [蜃気楼 动态字](https://x.com/DesignTwoday/status/2131710655728103815)（つでゐ，@DesignTwoday） | 33 | 几何汉字有特点，但灰底单色加 HUD 小字是常见样子 |
| [编辑排版 '23](https://x.com/rronberishagrit/status/2126709254002561379)（Rron Berisha，@rronberishagrit） | 32 | 画廊做成编辑索引，想法清楚但常见 |
| [neo techno](https://x.com/Kezzardrix/status/2130313297069326617)（神田竜，@Kezzardrix） | 32 | TouchDesigner 线框立体叠在色条上，偏循环习作 |
| [游戏设置界面动画](https://x.com/haojihaojigo/status/2129228550603415645)（皓际工造，@haojihaojigo） | 31 | Q 版吉祥物挂在设置面板边上，其余界面普通 |
| [CSS 标志动画](https://x.com/yu1dot/status/2129878600732070104)（yui，@yu1dot） | 31 | 线条描画干净，有一帧旗子出了画面 |
| [MEP 动态图形](https://x.com/Harzdzn/status/2125820055070102009)（Harzdzn） | 30 | “开花”主题贯穿，更像一段演示 |
| [p5.js 点描线](https://x.com/generativelight/status/2128875806063739121)（Adam genlight，@generativelight） | 30 | 竖向点描的线像染线或雨痕，视觉习作 |
| [像素开关](https://x.com/uixamjad/status/2126247596008362159)（@uixamjad） | 29（产品界面） | 像素风开关控件 |
| [openFrameworks 球体](https://x.com/junkiyoshi/status/2128480196550676613)（JunKiyoshi，@junkiyoshi） | 29 | 黑白马赛克球体由暗翻到亮，一个想法 |

## 维护者补选 1 条（2026-12-16）

维护者把 https://x.com/RaotoleAditya/status/2132816431041626446 加进 #494，存的是去掉 `?a=…&s=20` 的链接。做法同 #447、#453、#469。

| 条目 | 作者 | 分 | 动/静 | 标签 | 位置 |
|---|---|---|---|---|---|
| `x-raotoleaditya-626446` Swipe buttons: zipper, coin and eraser | Adi.（@RaotoleAditya） | 39（产品界面） | 动 | Interaction | 20（中文首页；显示草稿的英文首页也是第 20，生产环境英文首页不列这条草稿） |

- **看了原始素材**：在 Ego Lite 打开了帖子和作者主页，也取了原视频。视频 27 秒、2408×2160、无音轨，是干净的桌面录屏，不是手机拍屏幕。画面是三个滑动按钮：
  - 拉链：“Swipe to confirm” 变 “CONFIRMED”。
  - 代币：“Swipe to pay $4.50” 变 “Paid”。代币上的字是 “GOOD FOR ONE”，是通用代币，不是真实货币或别家品牌。
  - 印着 “oops” 的橡皮：擦掉 “Swipe to delete”，最后显示 “Deleted”。
  - 没有性暗示、同人、真人、血腥。
- **作者是本人**：作者在帖子下回复，附上自己网站上可以试玩的 playground 页（adityaraotole.com/playground/swipe-buttons），还说 “Took a while to get them right”。简介写的是给创业公司做网站、App 和设计系统的设计师。所以 `designer` 记作者本人，没有转发来源要署名。
- **不是推销**：playground 免费试玩，没有卖模板或课程。简介里的 pattterns.app 等产品，这条帖子里没有提。
- **分区和标记**：放动态设计（practice），不进视频页，因为它是界面动效，不是 AI 创意视频；没有用生成式 AI 的证据，不标 `ai`。
- **打分**：按 `rubricFor` 用产品界面标准，理由是 Interaction 标签加按钮控件、介质是网页应用、没有表现型风格。得分 39/45，各项是：清晰 4、工艺 5、交互 4、一致 4、可学 4、原创 5。
  - 打分输入：3×3 帧图，加两张拉链、代币和橡皮的局部特写。
  - 模型的笔记有两处和画面不符，我改了：
    - 模型写的是 “Swipe to pay” 写在硬币上，实际写在轨道上。
    - 拉链“拉上”还是“拉开”从帧图上看不准，改成只写“拉链头拉到右端后换成绿色布面”。
- **属性**：
  - 介质：网页应用。
  - 控件：按钮、滑块。
  - 手法：微交互、拖拽与手势。
  - 风格：俏皮、颗粒与肌理、浅色。
  - 行业：留空，因为 “$4.50” 只是示例，不是支付产品。
- **收件箱**：这一行是 `decidedBy: "owner"`、`query: "maintainer add (2026-12-16)"`，所以默认排序不会把它排到分区中位数以下，不用写进 `owner-picks.json`。
- **待审**：批次里待审的 15 行没有动，维护者还没定。
- **首页单元**：中文 10.22 → 10.24 KB；英文显示草稿时 9.67 → 9.69 KB。进前 30 的卡片是顶掉一张别的，所以几乎不变。批次里其余条目的作品流位置因此往后挪了 1–4 位，上面的表已更新。

## 维护者对待审 15 条的决定（2026-12-16）

#494 合并后，维护者定了批次里待审的 15 行：收「雪」1 条，其余 14 条都拒。

- **收**：`x-_sn_design-678536-01`「雪」，佐野（@_sn_design），36/45，静，标签 Poster，按第 1 张图收。
  - 用 `review-queue.mjs accept` 收下。
  - 收之前在 Ego Lite 打开了帖子和作者主页，也看了原图：
    - 是作者“日曜ゆる作字”系列里的一张，主页都是本人的作字作品。
    - 没有性暗示、同人、真人或推销，也不是拍屏幕。
  - 草稿笔记对照原图核过，和画面相符，没有改。
  - 属性：
    - 介质：海报。按 #494 里 CodeRabbit 指出的用法，作字作品不打“字体设计”。
    - 版式：编辑型排字。
    - 组件：标题与文字。
    - 风格：极简、单色、浅色。
  - 不标 `ai`。
  - 按默认排序在中文作品流第 103 位，不进首页前 30；中英文首页都没有它。
- **拒**（用 `review-queue.mjs reject`，收件箱写明是维护者决定）：
  - 够线、只因超过目标没发布的 4 条：rrrillustration、DmxUe582154、jaimederringer、zahrigani。
  - CorentinBerndu：画廊里是作者没拍的真人模特时装照。
  - 待审区的 9 条：DesignTwoday、rronberishagrit、Kezzardrix、haojihaojigo、yu1dot、Harzdzn、generativelight、uixamjad、junkiyoshi。
  - 只有 CorentinBerndu 有理由，其余没给理由。
- **测试集**（`benchmark.json`）：15 条都加成维护者确认的标签。
  - 够线的 6 条记 `labelSource: "owner 2026-12-16 (held accepts, design-motion batch 9)"`，其中收 1、拒 5。
  - 待审区的 9 条记 `owner 2026-12-16 (review band, design-motion batch 9)`，全拒。
  - 测试集现在 283 条：设计 150、产品界面 51、视频 82。

## 拿不准的打标

| 条目 | 情况 |
|---|---|
| `x-okaphotoart-530729` | 介质打了“影片”（film）：是实拍的室外视频，不是动态图形；也可以算“字体设计”或“摄影” |
| `x-kodairaflame-491393-01` | 行业打了“教育”：AYDA 是给学生的设计竞赛，但主办方是涂料公司，也可以留空 |
| `x-marco_fugaro-483513` | 标签打 Interaction：帖子是录屏演示，但作品本身是可交互的网页 demo，所以按交互收；介质打 `web-app` |
| `x-daijimachine-924233` | 行业留空：客户是咨询公司，行业词表里没有合适的值 |
| `x-porszaaaaa-327769-01` | 帖子标了 `#oc`，Salem 是作者的原创角色，按原创收；`illustrated` 和 `texture` 都打了 |
| `x-o685463-827759` | 介质打“三维作品”：是折纸的物理模拟渲染，不是实拍 |
| `x-taki_graphic-910128-01`、`x-boripll-461332-01`、`x-soichiro_sido-394751-01` | 介质一开始打的是“字体设计”。按词表，`typeface` 只用于字体本身，CodeRabbit 在 #494 指出后改了：前两条是作字海报，改成“海报”；回廊是字标的制作过程，改成“品牌识别” |
| 其余 | 行业大多留空：个人作字、材质研究、生成图案这些在行业词表里没有合适的值 |

## 检查

- `npm test --prefix website`：通过（含首页单元 16 KB 预算）。
- 首页单元（本地脚本，master → 本分支）：
  - 中文 9.99 → 10.22 KB。
  - 英文（显示草稿）9.45 → 9.67 KB。
  - 英文（隐藏草稿）6.66 KB 不变。
  - 都远低于 16 KB。笔记没有压缩。
- `npm run build --prefix website`：通过，预渲染 1127 个路由。
- `PLAYWRIGHT_CHANNEL=chrome npx playwright test -c landing.config.mjs`：174 个通过，2 个跳过（含首页脚本 120 KB 预算）。本地 `node_modules` 链到另一个工作区，Vite 报了字体文件不在允许列表里的警告，不影响结果。
- 下载的帧图和原图只放在临时目录，没有进仓库。
- 维护者补选后重跑（2026-12-16）：
  - `npm test --prefix website`：368 个全过。
  - `npm run build --prefix website`：通过。
  - landing 套件：174 个通过，2 个跳过。
  - 首页单元：中文 10.24 KB，英文（显示草稿）9.69 KB。
- 维护者决定待审后重跑（2026-12-16）：
  - `npm test --prefix website`：368 个全过。
  - build：通过。
  - landing 套件：174 个通过，2 个跳过。
  - 首页脚本（gzip）：英文 115.7 KB，中文 116.3 KB，线是 120 KB。
  - 首页单元（本地脚本）：中文 10.23 KB，英文（显示草稿）9.67 KB，英文（隐藏草稿）6.66 KB。
