# 素材识别标准（benchmark）

维护者 2026-11-28 批准的素材识别标准，原文是 Claude 文档《Variant 素材识别标准（草稿）》（https://claude.ai/artifact/Srshv9iF42vN6PdgtrwVrz）。这里记的是它在仓库里怎么落地：哪些脚本照它打分、门槛在哪里算、待审怎么处理、测试集怎么跑。English summary at the end.

## 标准本身

总原则五条：质量优先于数量（拿不准就拒）；原创、作者可确认；能用一句话说出它好在哪；不像模板、不像 AI 默认输出；诚实标注（AI 生成要标，看不到的写“未确认”）。

**设计（网站、界面、品牌）**，六个维度各打 1–5 分，满分 45：

| 维度 | 键 | 权重 |
|---|---|---|
| 概念与记忆点 | `concept` | ×2 |
| 细节与工艺 | `craft` | ×2 |
| 原创性 | `originality` | ×2 |
| 信息与层级（品牌类换成延展性 `extensibility`） | `hierarchy` | ×1 |
| 一致性 | `consistency` | ×1 |
| 可学习性 | `learnability` | ×1 |

≥ 34 直接收，27–33 待审，< 27 拒；`concept`、`craft`、`originality` 各要 ≥ 3。

- **AI 标记**（维护者 2026-12-02）：设计条目也可以带 `ai: true`，条件是作者在帖子或页面上自己说了用 AI（模型或工具名，如 Claude、Cursor、Midjourney、Figma Make、v0）做了这件作品；只是“看起来像 AI”、产品本身是 AI 公司、或只说了“prompt”而没说作品是生成的，都不标。卡片左上角显示和视频页同一个“AI”小标，详情页写“AI 参与制作 / Made with AI”。视频页的条目必须带，其它分区可选（`inspiration-sections.test.mjs`）。AI 做的作品照样按设计标准打分，`promo` 否决照旧：工具公司员工展示自家工具、主要卖点就是“用 X 做的”的帖子不收。
- **图片帖**（维护者 2026-12-02）：品牌、插画、海报、印刷类的图片帖，挑一张图做成一条（`post.photo`，链接到 `/photo/N`），`category` 留 `practice`、标签用设计类型（Branding、Illustration、Poster、Print），归在动态设计页对应类型下；网站和界面的截图仍按 `landing`、`product`、`flow` 归类。

**创意视频（视频页，2026-11-30 起只收 AI 作品）**，五个维度，满分 40：点子 `idea` ×2、完成度 `completeness` ×2、手艺与质感 `craft` ×2、原创性 `originality` ×1、可分享性 `shareability` ×1。≥ 30 直接收，24–29 待审，< 24 拒；`idea`、`completeness` 各要 ≥ 3。

- **范围门**（维护者 2026-11-30）：模型每条都要答 `ai`（规则见 RFC-008 §8 末尾：正文、标题或画面能看出生成式 AI 做了画面、角色或动画；只是“看起来像”不算，AI 写的渲染代码也不算）。答 `false` 的由代码直接按 `out-of-scope` 拒（`RUBRICS.video.aiOnly`，`parseScreening` 和 `bandFor` 都查），不看分数，理由写“不是 AI 做的，或看不出 AI 参与”。这是范围拒，不是质量拒。
- AI 作品的原有要求照旧：要看得出人做了选择（分镜、剪辑、风格统一），`humanChoices: false` 的最多进待审；AI 瑕疵（变形、多手指、乱码、镜头间角色变样）在 `craft` 里扣分；模型或工具展示、模型对比、赞助或创作者计划帖、卖提示词或“评论领提示词”、教程和工作流拆解，按 `promo` 否决；成片里标注用了哪些模型不算推广。
- 收的条目一律带 `"ai": true`（`entryFor` 直接写，不再问模型）。

**一票否决**（命中直接拒，不看分数；代码 `VETOES`）：`fan-work` 名作同人（视频）；`not-original` 转发、搬运、策展号、作者不明；`promo` 工具或 repo 清单、赚钱帖、课程和产品推广；`merch` 游戏素材和商品销售（视频）；`news` 新闻、政治、体育转播（视频）；`template` 模板演示站、建站平台二级域名（设计）；`shock` 擦边、血腥、惊吓（擦边不要求露点：性暗示的构图或台词就算，例子是维护者 2026-11-30 撤下的 Fishbowl Spartacus，抹油赤膊的肌肉男、胸口一只女人的手、字幕“Quit counting and keep swinging boy!”）；`broken` 页面本身坏了（拦截页、验证或订阅墙、白屏、停服；设计）；`out-of-scope` 不在这个库收的范围（各来源自己的清单）。“只有一屏可看”不是否决：截图问题先重试，页面本身就是一屏的按层级和一致性打低分。

## 在哪里实现

- `website/scripts/screening-rubric.mjs`：维度、权重、门槛、否决清单、校准样本和提示词片段都在这里，三个筛选脚本共用。模型只打分和报否决，**加权总分、最低分和分档都在代码里算**（`bandFor`），不靠模型自己算。
- `website/scripts/threads-publish.mjs`（图库和 Threads 的网站）用设计标准；`website/scripts/x-publish.mjs` 和 `website/scripts/youtube-publish.mjs`（视频页）用视频标准，同人规则 `IP_RULE` 不变；范围 `SCOPE`、分类 `TAG_GUIDE` 和 AI 规则 `AI_RULE` 2026-11-30 改成只收 AI 作品（见 RFC-008 §8 末尾）。Threads 上的视频目前是在 Ego Lite 里手工挑的（`threads-video-inbox.json`），照同一套视频标准打分。
- 模型的回答是一个 JSON：`vetoes`、每个维度的 `score` 和一句 `reason`，视频还有 `ai`、`humanChoices`，不是拒的再加卡片字段（名称、分类、中英文笔记）。不合格的回答带着原因重问一次。
- 校准样本写进提示词。设计（标准文档第 7 节）：Mimo 四工具对比、Ayush Soni 的 Second、Gleb Kuznetsov 个人站是收，Snapa 是否决；文档只给了总分，各维度怎么分是我们按总分拆的。视频 2026-11-30 按 AI 范围重写：JAILBIRD（33）、Ziela（32）、Nice Shower（31）是收，分数是它们上线时筛选记下的；AI 毛毡海盗是待审（28，看不出人的选择）；“某模型是动画之王”式的风格测试合集按 `promo` 否决；结尾把人送进碎纸机的 AI 短片按 `shock` 否决；五夜后宫紫兔按 `fan-work` 否决；斑马线变台阶（人做的 CG 合成）作为 `out-of-scope` 的例子：做得好，曾经在库里，但不是 AI 做的。原来的 Beaver Moon、贝多芬线稿测试、低多边形猫走路循环都是人做的，从校准里拿掉。
- 建站平台二级域名（`*.framer.website`、`*.webflow.io`、`*.sites.uprock.pro` 等，`BUILDER_HOSTS`）在打开网站之前就按 `template` 拒掉，不花模型调用。
- 每条决定的分数和理由存进收件箱那一行的 `screening`（`rubric`、`band`、`total`、`max`、`vetoes`、每维的 `score` 和 `reason`、`ai`、`at`），网站上不显示，留着以后校准。`reason` 是一行摘要：总分和最弱的两项。

## 待审

60–75% 那一档（设计 27–33，视频 24–29，或 AI 作品看不出人的选择）**不自动上线**：

- 收件箱那一行的状态是 `review`，带着它上线会用的卡片 `draft`（网站还有 `draftPreview`），以及 `screening` 和 `reason`。
- 每天或每周的 PR 描述里，报告最后有一节 “Held for review (n)”，一条一行：`~ <收件箱 id> <总分>/<满分> <名称> (<来源>). <理由>`。报告第一行变成 `Accepted a, rejected r, left pending k, held for review v.`，`weekly-guard.mjs` 把待审算作“已经定下来”。X 的周任务原来“没有新视频就不开 PR”，现在有待审也开 PR。
- 维护者对着 id 回“收”或“拒”。代理照着执行：
  - `node website/scripts/review-queue.mjs list`：列出所有收件箱里的待审行。
  - `node website/scripts/review-queue.mjs accept <id>`（或 `收`）：把 `draft` 加进 `inspiration-data.ts`（网站同时把 `draftPreview` 写进 `link-previews.json`），那一行改成 `published`，记 `decidedBy: "owner"`。X 帖子之后要跑一次 `node website/scripts/x-media.mjs` 补视频记录，和周任务一样。
  - `node website/scripts/review-queue.mjs reject <id> [原因]`（或 `拒`）：那一行改成 `rejected`，原因写“维护者从待审拒绝”加上筛选当时的理由。
  - 只有 `review` 状态的行能这样处理；条目 id 已被占用会拒绝，什么都不写。改动照常走 PR。
- 人工的另一项工作：每周从已收录的随机抽 5 条看一遍。不对的照旧撤下（删条目，收件箱那行改 `rejected`），并把它加进测试集。

## 测试集

`website/content/benchmark.json`：116 条，设计 74（收 21、拒 53）、视频 42（收 3、拒 39），全部取自真实收件箱或批次记录。视频里人做的 26 条 2026-11-30 起都标拒，`expected.vetoes` 带 `out-of-scope`（原来就有否决的保留原否决），表示是范围拒、不是质量拒；其中原来标收或按收件箱定的 15 条记 `labelSource: "owner 2026-11-30 (Videos tab is AI creative only)"`，维护者 2026-11-29 撤下的 11 条保留原来的 `labelSource`。AI 的有 10 条：Nexoxh 毛毡海盗（收）、niceaunties 的 Nice Shower（收，2026-11-30 新加）、Gossip Goblin 碎纸机结尾（`shock` 拒，2026-11-30 新加），以及维护者 2026-11-30 撤下的 Gossip Goblin《Fishbowl Spartacus》（#376 上线，擦边、不够格），按 `shock` 拒，`labelStatus: "confirmed"`、`labelSource: "owner 2026-11-30 (takedown: suggestive)"`；`shock` 否决的说明里拿它当例子，所以也标 `calibration: true`。标签多数是 `labelStatus: "draft"`，等维护者改；维护者 2026-11-29 撤下的 11 条视频（技术演示、测试、游戏或工具展示、工具推广，不是短片）标拒，`labelStatus: "confirmed"`、`labelSource: "owner 2026-11-29"`。其余：维护者亲自加的（#316、#340、#343、#346、#351）标收；维护者要求撤下的（#338 的两条同人、#358 的两条同人、Snapa）和维护者指出的转发标拒；标准文档校准表里有的按校准表（猫走路循环拒；贝多芬原为待审，2026-11-29 维护者确认拒）；其余按收件箱现在的决定。每条的 `basis` 写了依据；`calibration: true` 的条目同时是提示词里的校准样本，它们的一致率不独立，报告里单独算一行“去掉校准样本”。 2026-11-30 维护者头一次按待审档逐条拍板，7 条全部加进来，`labelStatus: "confirmed"`、`labelSource: "owner 2026-11-30 (review band)"`，不带否决也不是校准样本：收 2 条（seiiiiiiiiiiru《Let's repaint the world》29/40、网站 DADA 2026 32/45），拒 5 条 AI 短片（japan_nobunaga 创意据说抄了别人的爆款、lushustj 是系列里的一场戏不完整、keshiAIart 新海诚式的熟悉画风且是系列第 44 集、CaptainHaHaa 没有收尾、CharlieDFilm 22 分钟长片且类型熟悉、有血），用来看待审档的边界判得准不准。

2026-12-02 维护者按建议拍板第二批待审，9 条加进来，`labelStatus: "confirmed"`、`labelSource: "owner 2026-12-02 (review band)"`：网站收 2 条（Truly Type、Album Colors of the Year 2020，都是 33/45），拒 1 条（UPSET 31/45，做得好但是常见的案例网格）；AI 短片拒 6 条：B 站《标签》《当你住在一个十万人的宿舍》水印和上传者对不上、作者无法确认，《婚姻有效期》、Vimeo《this is where》、《Him》不够格，Vimeo《REMNANTS》安静的情绪片、传播性低且只有海报可判断。benchmark 现在只会筛 X 和网站，Vimeo 和 B 站的 6 条先存着标签，跑的时候跳过并报数量。

同日维护者拒掉 #392 周跑留在待审档的 3 个网站，`labelStatus: "confirmed"`、`labelSource: "owner 2026-12-02 (review band, #392)"`：Broadside 2037（33/45，页面拥挤，在 OpenSea 卖 NFT 头像，属推广，`expected.vetoes` 记 `promo`）、sidejob（30/45，氛围多于想法，第 3 屏固定导航压在正文上）、Oshri Shekuri（32/45，常见的可走动低多边形 3D 房间作品集）。

同日维护者拍板 AI 设计素材那批（#394，记录见 `docs/research/2026-12-02-ai-design-batch.md`）留在待审档的 12 条 X 帖子，`labelStatus: "confirmed"`、`labelSource: "owner 2026-12-02 (review band, AI design batch)"`：收 2 条图片帖，Dari_Designs 的 bloom 面部精华包装（36/45）和 jameygannon 给 AI 创业公司做的标志探索（35/45），各挑一张图上线，带 `ai: true`；拒 10 条：evilrabbit_ 是 Vercel 设计负责人展示 v0 做的着色器、piyushxpj 是创业营报名页，按 `promo`；robably__ 的海报档案站内容多是别家品牌海报、AmirMushich 注明点子来自 @0xca0a 且模型来源不明，按 `not-original`；其余 6 条不带否决，是质量拒（kail_designs 常见的 AI 黑底辉光渐变、flowwitkingsley 通用皮克斯式角色、disarto_max 单薄、creativestefan 和 uialexk 常见、thebuggeddev 武器概念配假客户标志）。

2026-12-03 维护者拒掉 AI 设计素材第二批（#397，记录见 `docs/research/2026-12-03-ai-design-batch-2.md`）留在待审档的全部 14 条 X 帖子，`labelStatus: "confirmed"`、`labelSource: "owner 2026-12-03 (review band, AI design batch 2)"`：vikktorrrre 的动画原图是别人生成的，按 `not-original`；hamster_wat 在卖三维素材包，按 `promo`；handsher_NGU 改的是 Claude 自家界面、kevin_t_ngo 的角色像 Claude 吉祥物、像粉丝作品，不带否决；其余 10 条是质量拒（常见的 AI 样子、单薄、只有一个组件、低于标准线）。

同日维护者按库重打分（`docs/research/2026-12-03-library-scores.md`）撤下一批已上线条目，其中 6 条 X 视频帖加进来，`labelStatus: "confirmed"`、`labelSource: "owner 2026-12-03 (takedown, library re-score)"`：策展号转发的 5 条按 `not-original` 拒（motionographer 转 Freek Freriks 的《Food Forest》、rebrandgallery 转 BR*Studio 的 Onest、spottedinprod 转 X 的 Grok 升级弹层、visualatelier8 转 Teknosis 的《Bloom》、theShaneLevine 发的是 @turbodesignco 的作品），TayeRexx 擦边的角色插画按 `shock` 拒。uisabor 那条“20 个落地页”无署名合集也撤了，但它是图片帖，benchmark 只筛视频帖，没有加。Figma 帮助文档两页和已关站的 Lemon Squeezy 是手加的网站，没有发现来源，也没有加。

同日维护者拍板 UI 细节那批（#402，记录见 `docs/research/2026-12-03-ui-details-batch.md`）留在待审档的 13 条，`labelStatus: "confirmed"`、`labelSource: "owner 2026-12-03 (review band, UI details batch)"`：收 3 条（mike_matas 的 LoveFrom 电动法拉利内饰 40/45、jeetnirnejak 的订房日期范围选择 36/45、samselikoff 的通用加载圈 34/45），拒 10 条，都是质量拒、不带否决（画面普通、只是概念、常见）。

`node website/scripts/benchmark.mjs [--only id,id] [--rubric design|video] [--jobs n] [--json 文件]`：按各来源同样的步骤（X 抽 6 帧、网站开 Chrome 截前三屏）对每条打分，干跑，不写收件箱和库，也不做“库里已有”的检查。维护者加的 X 设计帖子用视频帧加设计标准打分（视频页的提示词会把设计作品当范围外拒掉）。输出每条的标签和模型结果，以及每类的分档一致率、“收或不收”一致率、否决命中、和校准估分的差，按维度列出收、待审、拒三组的平均分（差距越大，这个维度越能区分好坏）。每条一次模型调用，40 条大约 20–40 分钟。首次运行结果见 `docs/research/2026-11-28-material-benchmark-run.md`。

**范围变更（维护者 2026-11-30）**：视频页只收 AI 创意视频。人做的 20 条已从库里删掉（#373，收件箱那行改 `rejected`，原因 `Videos tab is AI creative only (owner 2026-11-30)`）。同一天发现和筛选也改了：筛选有范围门（见上），校准样本和测试集按上面重写。测试集里人做的视频标的是“范围外”，不是“质量不够”，所以看结果时，人做的视频被 `out-of-scope` 拒算命中，被打低分拒也算分档一致，但否决没命中。

每月重跑一次。一致率低于 80% 的维度改定义或加例子；维护者新发来的“加入”和“撤下”补进测试集，标签改成 `confirmed`。门槛数字是第一版，第一次跑完后再调。

---

## English summary

The material standard approved by the owner on 2026-11-28 (source: the Claude doc linked above) is implemented in `website/scripts/screening-rubric.mjs` and shared by every screening script: `threads-publish.mjs` (sites, design rubric), `x-publish.mjs` and `youtube-publish.mjs` (Videos tab, video rubric).

- **Design**: concept ×2, craft ×2, originality ×2, information and hierarchy ×1 (extensibility for brands), consistency ×1, learnability ×1; max 45. Accept ≥ 34, review 27–33, reject < 27; concept, craft and originality each ≥ 3. AI marker (owner, 2026-12-02): a design entry may carry `ai: true` when its maker says AI (a named model or tool) made the work; looking like AI, being an AI company's product, or sharing a prompt without saying the work was generated is not enough. Cards show the same small "AI" corner label as Videos, and detail pages say "Made with AI". Videos entries must carry it, other sections may. AI design work is scored on the same rubric, and `promo` still applies (an employee showing their company's tool, or a post whose main point is "made with X"). Image posts of brand, illustration, poster or print work become one entry per chosen picture (`post.photo`), kept in `practice` under their design tag.
- **Creative video** (AI-made only since 2026-11-30): idea ×2, completeness ×2, craft and texture ×2, originality ×1, shareability ×1; max 40. Accept ≥ 30, review 24–29, reject < 24; idea and completeness each ≥ 3. Scope gate: the model always answers `ai`, and `"ai": false` (not AI-made, or no evidence of AI) is rejected in code as `out-of-scope` before any score counts (`RUBRICS.video.aiOnly`). An AI piece with no visible human choices is held for review at most; model showcases and comparisons, sponsored or creator-programme posts, prompt selling or bait, and tutorials are `promo`. Accepted entries always carry `"ai": true`.
- **Vetoes** reject whatever the score: fan work, not original (reposts, curators, unknown author), promotions and tool lists, merchandise and game assets, news and sports, template demos and site-builder subdomains (also caught by host before any page is opened), shock content (suggestive framing or innuendo counts without nudity; the example is Fishbowl Spartacus, taken down by the owner on 2026-11-30), broken pages, out of scope. A single screen is not a veto: captures are retried.
- The model returns a veto list or a 1–5 score with a one-line reason per dimension; the code computes the weighted total, floors and band. Scores and reasons are stored in the inbox row as `screening`, not shown on the site. The document's calibration items are in the prompts.
- **Review band**: rows are kept as `review` with the card they would publish (`draft`, plus `draftPreview` for sites) and listed one line each under "Held for review" in the weekly pull request. The owner replies 收 (accept) or 拒 (reject) per id; `node website/scripts/review-queue.mjs accept|reject <id>` applies it (`list` shows the queue). A week with only review items still opens a pull request.
- **Benchmark set**: `website/content/benchmark.json`, 116 real items (inbox rows and batch records; design 74, video 42). After the library re-score of 2026-12-03 the owner took down published entries; six X video posts among them are confirmed rejects (`labelSource: "owner 2026-12-03 (takedown, library re-score)"`): five reposts by curation accounts as `not-original` and a sexualised character illustration as `shock` (the uncredited photo roundup and the three hand-added sites are not in the set: the benchmark screens video posts, and the sites have no discovery source). The same day the owner settled the thirteen posts the UI details batch (#402) held for review (`labelSource: "owner 2026-12-03 (review band, UI details batch)"`): LoveFrom's electric Ferrari interior, a spring-animated date range picker and a font-sized spinner accepted; ten rejected on quality, no veto. The owner's decisions on the twelve X posts the AI design batch (#394) held for review add twelve confirmed design labels (`labelSource: "owner 2026-12-02 (review band, AI design batch)"`): the bloom serum packaging and jameygannon's AI start-up logo explorations accepted as image posts; ten rejected, v0 shaders shown by a Vercel design lead and a camp sign-up page as `promo`, a v0 poster archive of other brands' posters and a card idea credited to someone else as `not-original`, six on quality. On 2026-12-03 the owner rejected all fourteen X posts that AI design batch 2 (#397) held for review (`labelSource: "owner 2026-12-03 (review band, AI design batch 2)"`): an animation of images someone else generated as `not-original`, a seller of 3D asset packs showing an editor as `promo`, a reskin of Claude's own interface and a Claude-mascot-like fan piece without a veto, and ten on quality (the common AI look, thin, a single component, below the bar). The same day the owner rejected the three sites the #392 gallery run held for review (`labelSource: "owner 2026-12-02 (review band, #392)"`): Broadside 2037, a crowded page selling NFT avatars on OpenSea (expected veto `promo`); sidejob, more mood than idea, with the sticky nav over the body copy on screen 3; and Oshri Shekuri, a familiar walkable low-poly 3D room portfolio. On 2026-12-03 the owner also rejected both sites the #399 gallery run held for review (`labelSource: "owner 2026-12-03 (review band, gallery run #399)"`), on quality without a veto: mariona agency, a video shrinking between giant thin display words (a known award-site pattern) with a concept that does not carry through the page; and TTM, the familiar pastel 3D and dark hero trend with mismatched nav colours, on a site that sells templates. The second owner review-band round (2026-12-02, `labelSource: "owner 2026-12-02 (review band)"`) added nine confirmed labels: Truly Type and Album Colors accepted, UPSET and six AI videos rejected. The benchmark screens X posts and sites only, so the four Bilibili and two Vimeo items are skipped by a run, which says how many. Labels are drafts for the owner to correct, except confirmed owner decisions: the 11 Videos entries taken down on 2026-11-29 (tech demos, tests, game or tool showcases, a tool promo; `labelSource: "owner 2026-11-29"`) the human-made videos relabelled out of scope on 2026-11-30, and Fishbowl Spartacus, taken down on 2026-11-30 as suggestive (`labelSource: "owner 2026-11-30 (takedown: suggestive)"`, expected veto `shock`). `node website/scripts/benchmark.mjs` screens them in dry run and prints band agreement, collect-or-not agreement, veto hits, distance from the calibration estimates, and per-dimension mean scores by label. Rerun monthly; change a dimension's definition or examples when its agreement falls under 80%.
- **Scope change (owner, 2026-11-30)**: the Videos tab holds AI creative videos only. The 20 human-made entries were removed (#373). The same day the screening got the scope gate above, the video calibration items were rewritten around AI shorts in the library (JAILBIRD, Ziela, Nice Shower accept; the felt pirate review; a model-showcase reel, a violent AI ending and FNAF fan work vetoed; the human-made crosswalk as the out-of-scope example), and the benchmark set relabelled: all 26 human-made video items are rejects whose expected veto includes `out-of-scope` (a scope rejection, not a quality one), and two AI items were added. The set then held 49 items (design 20, video 29); the Fishbowl Spartacus takedown the same day makes it 50 (video 30). The owner's first review-band decisions (2026-11-30) add seven confirmed items with `labelSource: "owner 2026-11-30 (review band)"`, no expected veto and no calibration flag: two accepts (seiiiiiiiiiiru's Let's repaint the world, 29/40, and the DADA 2026 site, 32/45) and five AI video rejects on quality (an idea reportedly copied from another viral video, one scene of a series, a familiar Shinkai-like look in part 44 of a series, no payoff, a 22-minute chapter in a familiar genre with some blood). The set now holds 57 items (design 21, video 36).
