# X 视频发现：作者名单优先

视频 tab 的 X 候选每天由 `website/scripts/run-x-weekly.sh` 找（定时任务 `xyz.variantdesign.x-weekly`，每天 10:00）。2026-11-28 起先读**作者名单**里的人最近发的视频，关键词搜索只补剩下的名额（维护者 2026-11-28 批准）。原因：#336、#337、#344、#350 四次只收了 4/18、1/3、0/6、0/8，大多数候选是别人 IP 的同人作品，正文里带作品名、不带同人标签，关键词搜索绕不开。筛选规则（`IP_RULE`，#338）和预过滤（#345）都起了作用，问题出在候选池。

2026-12-01 起同一个每日任务还跑 Vimeo（RSS 和 oEmbed，见 `docs/vimeo-discovery.md`），结果写在同一个 PR 的「Vimeo」一节；2026-12-11 起 Vimeo 默认关闭（30 天 2 条候选、0 条能收），加 `--vimeo` 或 `VIMEO_DISCOVERY=1` 才跑，X 不受影响。

## 一次运行做什么

1. 读 `website/content/x-discovery.json` 的 `authors.list`，把名单里的账号拼成 `(from:a OR from:b …) -filter:replies -filter:quote filter:videos min_faves:<authors.minLikes> since:<authors.days 天前>`，每批不超过 X 能回答的 500 字。2026-12-06 起窗口 30 天、点赞下限 50（之前 7 天、100）：名单上多是每一两周才发一条成片、点赞几十到几百的人，7 天窗口经常一条都搜不到；同一条帖子靠收件箱和仓库外的拒收记录去重，不会每天重筛。
2. **库里已经有这位作者的视频，就不搜**：`x-publish.mjs` 每位作者只收一条，搜到也会被直接拒掉，只会占名额。名单里现在有一半是库里的作者（作为找人的起点留在名单上），运行日志会写“N listed authors already have an entry in the library and were not searched”。要是以后放开“每位作者一条”，删掉 `planSearches` 里的 `inLibrary` 过滤即可。
3. 名单搜到的新帖每位作者只留点赞最多的一条，带 `watched: true` 和 `group: "authors"` 进收件箱。
4. 还差多少条才到 `--limit`（默认 20，就是 `x-publish.mjs` 每次筛的条数），关键词组（`weekly` 等）就补多少条，按点赞从高到低。名单已经凑满 20 条时，关键词搜索不跑。
5. 预过滤（`SKIP_TEXT`、引用帖、`skipHandles`）、收件箱去重、20 条上限和模型筛选都没变；预过滤多挡一类“作者已在库里”，原因同第 2 条。
6. `x-publish.mjs` 先筛名单来的候选（`watched`），再筛关键词来的，各自按点赞从高到低。

## 用哪个 Ego Lite 配置

Ego Lite 可以有多个配置（profile），只有一个登录了 X。2026-12-06 10:00 的定时任务没读到任何帖子：没指定配置时任务空间开在了没登录 X 的配置里（当天手动开的任务空间也一样）。现在 `x-discovery.mjs` 显式选配置：`run-x-discovery.sh --profile "Profile 1"` 或环境变量 `X_EGO_PROFILE`（配置 id 或准确的名字），都没给就用 Ego Lite 标为默认的那个。

## 没有新视频就不开 PR

- 没有新候选时，`x-discovery.mjs` 不改收件箱文件（连 `updatedAt` 也不改）。
- 筛完一条都没收（`inspiration-data.ts` 没变）、也没有待审时，`run-x-weekly.sh` 不开 PR，只打印 “No new videos today; no pull request opened.”。这次拒掉的候选存到仓库外的 `~/Library/Application Support/variant-design/x-inbox-carry.json`（可用 `X_INBOX_CARRY` 改路径），下次运行开始时放回收件箱，避免同一批帖子每天重筛；等有新视频开 PR 时，这些拒收记录跟着进 PR，文件随后删掉。
- 内存不足、上一个 PR 未合、大半候选读不到时的跳过规则不变（`weekly-guard.mjs`）。
- 2026-11-28 起 `x-publish.mjs` 按素材识别标准逐项打分（`docs/benchmark.md`），收、待审、拒由代码按分数定。有待审（报告里的 `~ ` 行）时即使没有新视频也开 PR，让维护者回“收”或“拒”。

## 维护名单

名单在 `authors.list`，每人一行：`handle`、`added`（加入日期）、`from`（怎么找到的：`library: <条目 id>` 或 `followed by @某人`）、`why`（他们发什么、看过哪条）。看过但不收的账号写进 `authors.declined`（`handle`、`reason`），以后不会再被建议。

```sh
node website/scripts/x-authors.mjs list
node website/scripts/x-authors.mjs add <handle> --from "followed by @kanetaaaaa" --why "Houdini 流体模拟（Two liquids，2.5K）"
node website/scripts/x-authors.mjs remove <handle>
node website/scripts/x-authors.mjs suggest
node website/scripts/x-discovery.mjs --plan            # 不开浏览器，列出会搜什么
website/scripts/run-x-discovery.sh --groups authors     # 只跑名单（Ego Lite）
```

- **加人之前**：在登录的 Ego Lite 里用 `from:<handle> filter:videos -filter:replies` 看最近几条视频。2026-11-30 起只收**用生成式 AI 做原创创意短片**的人（AI 短片、动画、段子、音乐短片；范围和分类见 RFC-008 §8「只收 AI 之后」）。人手做的作品再好也不收（进 `declined`，写“out of scope”）。同人账号（包括 AI 做的名作同人）、转发或策展账号、模型测试和工具推广为主的、卖提示词或“评论领提示词”的、教程和工作流拆解为主的、模型公司和工具的官方账号、创作者计划带货帖（#dreaminacpp 之类），都不收。
- **删人**：同人或转发多了就删掉；只发同人或转发的，再加进 `skipHandles` 写明原因，关键词搜索也会跳过它。
- **建议**：`suggest` 列出视频 tab 里已收的 AI 条目（`"ai": true`）的作者中，不在名单、`declined` 和 `skipHandles` 里的人；每天的 PR 描述末尾也会附上。只建议，不会自动加。
- `x-authors.mjs` 写回文件时保持一人一行的格式，加一个人只改一行。

## 名单从哪来（2026-11-28）

- 库里视频 tab 的 X 作者 18 人，去掉两位做别人 IP 的（@sicknire 的 Charlie and Lola 翻拍、@Magalyn07 的 Binding of Isaac 黏土动画），留下 16 人。
- 在 Ego Lite 里读了这 16 人的关注列表（每人约 50 个），按简介筛出动画、3DCG、特效、着色器、定格等创作者约 150 人，再读第二轮（新入选的 8 人的关注列表）。对其中约 95 人用 `from:` 搜索看了近半年的视频帖，收 18 人，`declined` 记了 12 个看过不收的典型。另有 @akella（库里已有一条 Web 设计条目）也在名单上，因此不会被搜。
- 读关注者的转发列表没成功：个人主页时间线读不出转发标记，这次只用了关注列表。
- 名单共 34 人，其中 17 人会被搜（另 17 人库里已有作品）。过程和数据见 `docs/research/2026-11-28-x-author-list.md`。

## 名单重建：只收 AI（2026-11-30）

维护者 2026-11-30 决定视频页只收 AI 创意视频（RFC-008 §8）。#373 删掉了库里 20 条人做的视频，它们的作者不再算“库里已有”，作者搜索会重新搜到，所以名单当天重建：

- **保留**：库里 AI 条目的 X 作者 @Nexoxh、@niceaunties（都在库里，不会被搜，作为找人的起点）。@Nexoxh 近期的帖子大多是“Prompt in CS👇”和模型对比，预过滤会挡掉。
- **新加 8 位**（在 Ego Lite 里用 `from:` 看过近期视频）：@Gossip_Goblin（超现实 AI 短片，The Seams of Mother Nature 1.48 万赞；之前有一条因暴力结尾被拒）、@kellyeld（自己写歌配 Midjourney + Veo 的音乐短片）、@ZunairaSaeedAi（原创连载《Dragon Life》）、@andresvandal（Higgsfield 做的暗黑童话短片）、@JoshDaws（AI 连续剧 Mary Sue）、@RoxaHQ（暗黑奇幻和科幻 AI 短片，原创性贴近门槛）、@japan_nobunaga（一分钟原创小故事，也发梗图和合集）、@Andrew_McGivern（群像 AI 连续剧 Conspiracy）。每人的 `why` 写了看到的具体作品和要注意的帖子类型。
- **看过不收**（AI 但不合适，进 `declined`）：@maxescu（模型测试和工具推广）、@otakuai2345（哈利·波特同人）、@NeonGiallo（Dreamina 创作者计划帖）、@MandelDuck（真人和真实剧集的恶搞）。
- **跳过账号**（`skipHandles`）：@AiwithBloodline、@Arisha_Hoqe、@Nely_Brooks（“this video is literally a masterpiece, made with seedance”模板，没有作者署名），@higgsfield_ai、@Kling_ai、@AkoolInc（AI 公司官方账号，片子是广告），@ViralOps_（GitHub 清单）。
- **原来的 38 位人手作品作者**全部移进 `declined`，原因写“out of scope since 2026-11-30: human-made work, no generative AI”。
- 库里另外 5 条 AI 作品的作者不在 X 上或没找到 X 账号：@ota.visual、@monsieur.marcel.cat、@0xkurtverism 在 Threads（Threads 视频目前在 Ego Lite 里手工挑，`threads-video-inbox.json`），Zoe Teo 和 Andrew Salter 在 YouTube（YouTube 发现只按关键词，没有频道名单）。
- 名单上的人算作 AI 证据：`x-publish.mjs` 把名单那一行的 `why` 作为「账号说明」写进提示词（`makerNote`）。当天干跑时 @Gossip_Goblin 和 @RoxaHQ 的帖子正文只有标题，模型按「看不出 AI」拒成范围外；加了说明后两条按质量打分（32 收、19 拒）。
- 关键词组、排除词和预过滤也换成 AI 短片的版本，见 RFC-008 §8「只收 AI 之后」。干跑后又加了平台署名（"created with X on @平台"）、`#…Ambassador`、"Black Friday" 横幅这几类预过滤，并跳过工具方账号 @Tec_do2。当天的干跑结果见 PR 描述。
- **撤下 Gossip Goblin（2026-11-30）**：维护者看了卡片后撤下 #376 上线的《Fishbowl Spartacus》（抹油赤膊的肌肉男、胸口一只女人的手、字幕“Quit counting and keep swinging boy!”），原因“擦边、不够格”。收件箱那行改 `rejected`，测试集加一条 `shock` 拒（`labelSource: "owner 2026-11-30 (takedown: suggestive)"`），`shock` 否决写明性暗示的构图或台词不露点也算。在 Ego Lite 里看了 @Gossip_Goblin 11-18 以来的帖子：只有两条短片，《The Art Chippa》因暴力结尾被拒、这条被撤，其余都是给自己的 R 级长片《Gods Don't Give Gifts》做的宣传（放映投票、播客），所以从名单移进 `declined`。

## 挡掉 AI 工具推广（2026-12-01）

#381 的 8 条拒稿里 5 条是工具推广：三条是同一场 Dreamina「Drama Studio」投放（@Rosey_watson、@nawalsehar、@xIrissy），一条 GlobalGPT 联盟链接（@SydneyBlakeAI），一条帧里带 Higgsfield「Black Friday -75%」横幅的哈利·波特同人（@Andrio_Rio）。维护者当天决定在筛选前挡掉：

- **预过滤新增「AI tool promotion」**：只认推广话术，不认工具名。“create your own”、带链接的“Try it:”、折扣和限时优惠（“-75%”“black friday”“limited-time offer”“subscribed members”“unlimited generations”）、`(ad)`、affiliate/referral、`utm_campaign=` 和 `?fpr=` 这类投放链接、“world's first AI …”“you don't need a production crew”，以及 Dreamina、Drama Studio、Higgsfield、GlobalGPT、CapCut、OpenArt 后面紧跟 try/offer/unlimited/free credits 的句子。“made with Kling”“Made with: @higgsfield”这类成片署名照常放行。测试用的是在 Ego Lite 里读到的这几条原文。
- **换行当空格读**：X 在每个 @ 和链接处断行（“on \n@GlbGPT”），之前的“created with X on @平台”规则因此漏掉了 @SydneyBlakeAI。`skipReason` 现在先把空白合并再匹配。
- **同人标签**加 `#harrypotter`、`#dracomalfoy`（来自 @Andrio_Rio 被拒的帖子；横幅只在画面里，文字挡不住）。
- **排除词**加 `-#dreaminadramastudio`。“create your own”也想加，但最长的关键词查询会超过 X 的 500 字上限，交给预过滤。
- **跳过账号**：上面 5 个账号的主页近一周几乎全是工具投放或同一部同人连载，进 `skipHandles`，原因写了看到的帖子。
- **作者名单**：#381 建议的 3 位看了近期帖子。加 @HaileyAILabs（真人实拍加复古剪纸动画的短片）和 @Artedeingenio（定格、纸偶风格的原创短片；也发 Bruce Lee 对战游戏角色和 `--sref` 风格分享，交给筛选）。@seiiiiiiiiiiru 近期是 OpenArt 比赛推广、#DreaminaAI 音频推广和技术实验，没有成片，进 `declined`；要收的话先从 `declined` 删掉再 `add`。

## 跳过策展号（2026-12-03）

库重打分（`docs/research/2026-12-03-library-scores.md`）后维护者撤下 5 条策展号或转发帖。其中 4 个是只发别人作品的策展号，进 `skipHandles`：@motionographer（转 Freek Freriks 的《Food Forest》）、@rebrandgallery（转 BR*Studio 的 Onest）、@spottedinprod（转录别家产品的界面，这次是 X 的 Grok 升级弹层）、@visualatelier8（转 Teknosis 的《Bloom》）。@theShaneLevine 是设计师本人，不进跳过名单；他是 @turbodesignco 的创始人，那条 2026-12-04 维护者改回收（工作室自己的作品）。

## 名单补充和关键词刷新（2026-12-06）

维护者 2026-12-05 要求“X 上定时的素材继续扫描”。最近几次每天只找到 3、3、3、1 条：名单上 17 人里 14 人库里已有作品（每位作者只收一条，所以不搜），实际只搜 3 人；关键词搜到的大多是推广和同人，预过滤挡掉。过程和数据见 `docs/research/2026-12-06-x-author-refill.md`。

- **加 41 人**（在登录的 Ego Lite 里看过每人 6 月或 8 月以来的视频帖）：从库里 AI 作者的关注列表出发走了三轮（第一轮 18 个起点，第二、三轮用新入选的人和 Astana、Curious Refuge 两个影展账号），再加日文关键词测试里找到的 AI 动画作者和几位知名 AI 导演。每人的 `from` 写的是关注列表里实际出现的位置，`why` 写看到的具体作品和要注意的帖子类型。名单 57 人，44 人会被搜（3 批查询）。
- **看过不收的 39 人进 `declined`**：同人（Malfoid/哈利·波特、漫威、蝙蝠侠、回到未来）、工具推广和创作者计划（Higgsfield 折扣、PixVerse 优惠码、SousakuAI 平台展示）、模型测试和对比、提示词诱饵、政治讽刺、血腥、性暗示。
- 库里 Vimeo 作者：用 `from:dannysangra`、`from:DanielAtzil` 搜 6 月以来的视频帖，什么都没有（没确认这两个是不是他们本人的账号）。Bilibili 作者这次没去 X 上找。
- **关键词**：每日组保留 `"ai short film"…"i made"`（必跑）和 `"made with" <模型>` 两条；`#aifilm` 标签和 `"ai music video"/"ai series"` 两条 7 天窗口里预过滤后都是 0 条，前者挪进新组 `ai-tags`，后者并入 `ai-music`（都不每天跑）。新加一条日文查询（AIアニメ、AIショートフィルム… × 作りました、第1話、受賞…），测试时找到了 @RatteSub、@hero_you__key 这样连载原创 AI 动画的人。中文查询试了三版，结果是政治新闻、AI 工具教程和“短剧”导流，没有放进每日组，留在 `cn-ai-short` 组手动跑；影展词（`ai-festivals`）14 天只有 1 条，也只手动跑。
- **预过滤**：加“短剧 app 导流”（inbeidou.ai 链接、DramaBox、NetShort、ReelShort、红果/禁果/橙果短剧、“完整版：链接”），英文“ai series”、`"my film"` 这类查询每天都被它们占满；中文和日文的资源清单（“13 个仓库”“30選”）、收入诱饵（月入、印钞机、副業）、教程和提示词（教程、保姆级、提示词、プロンプト）、创作者计划（创作者成长计划）也照英文规则挡掉。干跑后又加了两条：自称“没用视频生成 AI”的代码动画（not generative AI、動画生成AIは使っていません），和“This AI animation is giving me goosebumps / better than Disney”这类转发感叹帖。筛选规则（`screening-rubric.mjs`、`IP_RULE`）没改。
- **读主页媒体页而不是搜索**：没做。一位作者一个页面，名单 44 人就要 44 次页面加载；`from:` 搜索一批 20 人左右，3 次就够。这次补名单时连着搜了约 80 次，X 的搜索就开始返回“Something went wrong”，停了 15 分钟才恢复，所以每天的页面加载越少越好。
- **每次滚动都读一遍结果页**：X 的时间线只在页面里保留视口附近的帖子，往下滚，上面的就卸载了。之前 `readRows` 滚完才读一次，读到的只是最后一屏；名单变长、窗口变 30 天之后这个问题明显了（干跑时一批 22 人的结果漏掉了一条 4.6K 赞的帖子）。现在每滚一次读一次、按链接合并，名单那几批改为滚 4 屏（同一次页面加载，不多搜）。关键词组的 `screens` 没改，但也受益。
- @RoxaHQ 在同一天由维护者移出名单、加进 `skipHandles`（#420）。

## 不收中文视频（2026-12-07）

维护者 2026-12-07 决定视频页不收以中文为主的视频（中文配音、旁白、字幕，或画面主要文字是中文；规则见 `docs/benchmark.md` 的 `chinese` 否决）。专搜中文 AI 短片的 `cn-ai-short` 组（“AI短片 / AI动画 / AI微电影 … 原创 / 我做的”）就是为找中文内容设的，去掉了；`x-discovery.test.mjs` 检查以后没有关键词查询专找中文帖子。日文查询保留。作者名单里没有专找中文内容的人；@HaileyAILabs 的作品同一天被撤（帖子正文都是中文），从 `authors.list` 移到 `authors.declined`。华人作者发的无语言作品照样能从英文查询和作者名单进来，`x-publish.mjs` 再按内容语言筛：模型看到中文字幕或字卡就按 `chinese` 否决；帖子正文以中文为主的，最高只进待审。预过滤里那几条中文词（资源清单、短剧导流）是挡广告的，留着。

## 代码成片（2026-12-08）

维护者 2026-12-08 要求视频页收一批 X 上的 code-to-video 作品：AI 写代码渲染出来、不用图像或视频模型的片子。这一类用单独的标签 `Code to video`（页面上叫“代码成片”），首批 11 条手工挑选。它只手工添加：标签不在 `x-publish.mjs` 的 `TAGS` 里（单列为 `CODE_TAG`），周扫描的筛选规则没改，仍把纯代码渲染的视频挡在外面。挑选时沿用原有规则：不收同人 IP、不收中文视频、不收仓库合集和教程帖。要不要让周扫描也收这一类，另行决定。

## 去掉模型测试和推广账号（2026-12-10）

维护者 2026-12-10 点名 11 个账号：12 月 8 日到 10 日的每日跑里它们的帖子大多被按模型测试、赞助展示、教程或产品推广否决。按 `x-post-inbox.json` 里的记录逐个看：

- **移出名单并进 `skipHandles`（6 个）**：@Diesol（3 条全是 `promo`：HappyWan 测试、Seedance 4K 额度测试、Claude MCP 剪辑工作流）、@cfryant（3 条全拒：Wan 4.0 模型帖、拿别人 TikTok 做底的 `not-original`、21/40 的特效测试）、@studio_oneroom（2 条模型测试 `promo`，1 条维护者从待审拒）、@JoshDaws（4 条全拒：CapCut 出品的剧集、第 5 集预告、Seedance 赞助展示、维护者拒的第 4 集）、@BGKuaci（2 条：CapCut 里的 Seedance 推广，维护者拒的系列终章）、@NVTDanh（1 条：讲 AI 公司创作者计划的科普动画）。都没有被收过的作品。
- **只进 `skipHandles`（4 个，本来就不在名单里，从关键词搜索进来）**：@AI_employee_（Claude Code 导 Premiere 的工作流讲解）、@__ramu0e__（自家 LLM 的产品演示）、@lmlm1523（付费课程招生）、@FlowMinds_AI（自家桌面应用发版），各 1 条，都是 `promo`。
- **留下（1 个）**：@RatteSub，3 条里 2 条被否（#PR 提示词教程、获奖字卡），但《Ceres Heart》第 6 集这次重筛被收（`x-rattesub-838855`）。配置里没有降权的字段；它进了库，名单搜索和预过滤本来就跳过库里的作者，等于不再搜它。

维护者 2026-12-10 当天稍后把《Ceres Heart》第 6 集（`x-rattesub-838855`）下架：连载中的一集，单看不成立。@RatteSub 的 3 条因此全部被否，没有收进库的作品，名单搜索不会再因为“已在库里”而跳过它，所以移出名单、进 `skipHandles`。

维护者 2026-12-11：#461 收进来的《Where Your Name Is Sung: Hanuman Stays Behind》（`x-minstorylab01-380752`）下架。帖子没有 X 的“Paid partnership”标，但正文末尾是 CapCut 的推广句（“You can now create 4K videos with Seedance 2.5 directly in @capcutapp”），每帧都有 CapCut Seedance 2.5 水印，账号简介写着 “CPP: Topview, Capcut, OpenArt, Dreamina, Cuddler.ai, ImagineArt”（创作者合作计划），最近的帖子多数标了 Paid partnership（Cuddler、Higgsfield HappyWan）。按 @BGKuaci 的先例算创作者计划内容，@minstorylab01 移出名单、进 `skipHandles`。

维护者 2026-12-21：@hero_you__key 移出名单、进 `skipHandles`。收件箱里它的 8 条帖子没有一条收进库：7 条被否（Fortnite、Dead by Daylight 的游戏录屏，拍孩子拆宝可梦卡包的家庭视频，按 `out-of-scope` 或 `fan-work`），《新ひーろー》第 8 集进待审后被维护者拒（#500）。同一天 #500 收进来的 @Kashiko_AIart《かし子、ママの代わりに出勤》下架：正文带 @capcutapp_jp 和 #CapCutAllinOne，是工具活动投稿，按 `promo` 算。这个账号不在名单里，没有进 `skipHandles`。

## 不收个人自我介绍类素材，官方产品单独分区（2026-12-30）

维护者 2026-12-30 定了两条，全文见 `docs/benchmark.md`：

- 主题是个人网站或个人作品集的帖子不再收（展示工作室首页的照常收），筛选按 `profile` 否决，PR 的拒收名单里写 `Veto profile / portfolio: …`。已经上线的不删。
- 产品或公司官方账号、创始人和员工发的自家产品，归“官方产品”分区。每日任务只收 AI 创意视频，这类帖子在这里仍按 `out-of-scope` 拒；人工起草设计类 X 帖子时用 `node website/scripts/x-post.mjs <链接> --tag <分类> --official`，条目带 `official: true`，自动进官方产品。

## 按工具名搜：SeedWorld（2026-12-30）

字节 Seed 2026-12-29 发布了交互式世界模型 SeedWorld（也写作 Seed World、Seed-World 1.0 Preview、Doubao-Seed-World、豆包世界模型，邀请制）。维护者要求用它做的作品一出现就收。

- **搜索**：`x-discovery.json` 新加每日组 `seedworld`（14 天、30 赞），一条查询：名字必须和 world model、ByteDance、Doubao、"made with"、世界模型、豆包、字节之一同时出现。它排在 `weekly` 后面，名额已满的那天不跑，14 天的窗口会补上。
- **挡掉同名**：农业杂志 Seed World、链游 Seedworld 和泛泛的 seed 帖子由 `website/scripts/tool-credits.mjs` 挡：查询上写了 `tool` 的，结果正文必须真的在说这个工具，否则不进收件箱，日志记为 “other use of a tool name”。
- **记在条目上**：正文提到它的候选带 `madeWith: ["seedworld"]`，收了就写进条目的 `madeWith`，以后做合集页按这个字段找。只对以后收的条目生效，旧条目不回填。判断只看文字，所以“用别的工具做、顺带提到 SeedWorld”的也会被标上，发现了手工删掉；只在画面水印里出现的认不出来，要手工加。以后要加别的工具，在 `TOOLS` 里加一项，再写一条带 `tool` 的查询。
- **标准不变**：打分、否决和每位作者一条都没改。提示词只多一行事实说明（SeedWorld 是生成式世界模型），因为筛选模型可能不认识这个新名字。实拍、中文视频、推广照旧拒。
- **其他平台**：YouTube 和 Threads 的配置里也加了同名的组。这两个平台目前没有定时任务，手动跑时才会搜。小红书没有自动搜索，B 站只手工挑；Vimeo 只读 RSS、没有搜索词（默认关闭），打开时收的条目也会记 `madeWith`。
- **试搜**（2026-12-30，在 Ego Lite 里跑了一次 `--groups seedworld`，没有保存收件箱）：读到的帖子里 3 条留下、3 条因同名用法去掉。留下的 3 条都是 Dreamina 的发布预告推广，还没有作品。
