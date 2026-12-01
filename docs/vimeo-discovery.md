# Vimeo 每日发现

视频 tab（2026-11-30 起只收 AI 创意视频）的 Vimeo 来源。2026-12-01 维护者批准，按 `docs/research/2026-11-30-video-sources.md` 的 Phase D 实现。和 X 在同一个每日任务里跑（`run-x-weekly.sh`，定时任务 `xyz.variantdesign.x-weekly`，由 `weekly.sh` 加锁），结果写在同一个每日 PR 的「Vimeo」一节。

## 只用官方允许的入口

- **RSS**：`website/content/vimeo-discovery.json` 里列的频道、群组和作者的 `…/videos/rss`。每个 feed 只给最近 10 条。
- **oEmbed**：`https://vimeo.com/api/oembed.json`，不需要密钥。用它取完整描述、时长、作者主页和海报（`i.vimeocdn.com`，640 px）。oEmbed 不返回的视频（私密、不许嵌入）不收。
- 不抓 vimeo.com 页面，不用 Vimeo 搜索页，不下载视频。可选的第二来源是 Vimeo API 搜索（要开发者 app token），现在还没做。

## 一次运行做什么

1. `node website/scripts/vimeo-discovery.mjs [--feeds a,b] [--dry-run]`：读每个 feed，依次挡掉：收件箱里已有的；超过 `days` 天（默认 30）的；时长不在 `minSeconds`–`maxSeconds`（20–900 秒）内的；标题或描述命中 `skipText` 的（预告、教程、reel、广告、对比、访谈）；同一部片已在库里或已出现在 X、YouTube、Threads 收件箱里的；oEmbed 不返回的；`requireAiText: true` 的 feed 里，标题和描述都没写 AI 的（`aiEvidence`）；作者已在库里的（**跨平台每位作者一条**：比较 X handle、作者名、YouTube 和 Vimeo 主页地址）；作者已有一条在收件箱里等筛的。新候选以 `pending` 写进 `website/content/vimeo-video-inbox.json`。没有新候选时不改文件。
2. `node website/scripts/vimeo-publish.mjs [--limit n] [--dry-run]`：和 X、YouTube 同一套规则（`x-publish.mjs` 的范围、AI 规则、同人规则；`screening-rubric.mjs` 的视频五维打分、否决项和收/待审/拒三档）。模型只看到 oEmbed 海报一张和作者自己写的标题、描述，看不到视频。所以**落在收档时，标题或描述必须自己写明用了生成式 AI**，否则降为待审（`review`），等维护者回「收」或「拒」（`review-queue.mjs` 已经认 Vimeo 收件箱）。收的写成 `platform-video` 条目（`platform: "vimeo"`，带海报），和 #380 的 Mateo & Pip 同一种。
3. 当天什么都没收、也没有待审时不开 PR。拒掉的候选存到仓库外的 `~/Library/Application Support/variant-design/vimeo-inbox-carry.json`（可用 `VIMEO_INBOX_CARRY` 改路径），下次开 PR 时一起进去，和 X 的做法一样。
4. X 那一半大半读不到（Chrome 或网络出问题，`weekly-guard.mjs results`）时，以前整次运行作废；现在只丢掉 X 的改动，Vimeo 照跑，因为它不需要浏览器。内存检查和「上一个每日 PR 还没合就跳过」不变。

## 维护 feed 列表

每个 feed 一行：`id`、`url`、`requireAiText`、`added`、`why`（为什么在这里，看过什么）。`validateConfig` 拒绝不是 vimeo.com RSS 的地址和没有理由的 feed。作者 feed 收过一条以后只剩下挡重复的作用，那时可以删掉。电影节和展映账号不放：它们转发别人的片子，会被 `not-original` 否决（电影节只能当 via，不是来源）。

## 2026-12-01 试跑（只读，不发布）

- 按现在的配置（30 天）：11 个 feed、107 条，1 条新候选（Rokuro-Kobo 的 SALAMANDER GIRL），模型打 19/40 拒（没有转折，作者自己说是实验性动画）。
- 把窗口放到 120 天看筛选表现：5 条候选，0 收、0 待审、5 拒（4 条低于 idea/completeness 下限，1 条是真人拍的官方 MV，按范围外拒）。
- 结论：Vimeo 上 AI 短片少，RSS 只给最近 10 条，这个来源每天预计 0–1 条候选。要多，得加作者 feed，或者申请 Vimeo API token 做关键词搜索。
