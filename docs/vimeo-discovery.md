# Vimeo 每日发现

> **2026-12-11 起默认关闭**（维护者决定）：12-01 到 12-11 每天跑，30 天只出 2 条候选、0 条能收，量太小。每日任务 `run-x-weekly.sh` 不再读 Vimeo feed、不再筛 Vimeo、每日 PR 里也不再有「Vimeo」一节；X 照常跑。脚本（`vimeo-discovery.mjs`、`vimeo-publish.mjs`）、feed 列表 `vimeo-discovery.json`、收件箱 `vimeo-video-inbox.json` 和它们的测试都留着，库里已收的 Vimeo 视频不动，`review-queue.mjs` 仍认 Vimeo 收件箱。
>
> **重新打开**：手动跑一次 `website/scripts/run-x-weekly.sh --vimeo`（或 `VIMEO_DISCOVERY=1 website/scripts/run-x-weekly.sh`）。要让每日定时任务也跑，把仓库外 `~/Library/Application Support/variant-design/weekly.sh` 里 `x)` 那一行改成 `zsh website/scripts/run-x-weekly.sh --vimeo`，或者把 `run-x-weekly.sh` 里的默认值 `VIMEO="${VIMEO_DISCOVERY:-0}"` 改成 `1`。关闭期间存下的拒收记录（`vimeo-inbox-carry.json`）不会被删，重开时照常放回收件箱。只跑 Vimeo、不碰 X：`node website/scripts/vimeo-discovery.mjs && node website/scripts/vimeo-publish.mjs --limit 10 --dry-run`。
>
> 下面是关闭前的说明，重开时照旧适用。

视频 tab（2026-11-30 起只收 AI 创意视频）的 Vimeo 来源。2026-12-01 维护者批准，按 `docs/research/2026-11-30-video-sources.md` 的 Phase D 实现。和 X 在同一个每日任务里跑（`run-x-weekly.sh`，定时任务 `xyz.variantdesign.x-weekly`，由 `weekly.sh` 加锁），结果写在同一个每日 PR 的「Vimeo」一节。

## 只用官方允许的入口

- **RSS**：`website/content/vimeo-discovery.json` 里列的频道、群组和作者的 `…/videos/rss`。每个 feed 只给最近 10 条。
- **oEmbed**：`https://vimeo.com/api/oembed.json`，不需要密钥。用它取完整描述、时长、作者主页和海报（`i.vimeocdn.com`，640 px）。oEmbed 不返回的视频（私密、不许嵌入）不收。
- 不抓 vimeo.com 页面，不用 Vimeo 搜索页，不下载视频。可选的第二来源是 Vimeo API 搜索（要开发者 app token），现在还没做。

## 一次运行做什么

1. `node website/scripts/vimeo-discovery.mjs [--feeds a,b] [--dry-run]`：读每个 feed，依次挡掉：收件箱里已有的；超过 `days` 天（默认 30）的；时长不在 `minSeconds`–`maxSeconds`（20–900 秒）内的；标题或描述命中 `skipText` 的（预告、教程、reel、广告、对比、访谈）；同一部片已在库里或已出现在 X、YouTube、Threads 收件箱里的；oEmbed 不返回的；`requireAiText: true` 的 feed 里，标题和描述都没写 AI 的（`aiEvidence`）；作者已在库里的（**跨平台每位作者一条**：比较 X handle、作者名、YouTube 和 Vimeo 主页地址）；作者已有一条在收件箱里等筛的。新候选以 `pending` 写进 `website/content/vimeo-video-inbox.json`。没有新候选时不改文件。
2. `node website/scripts/vimeo-publish.mjs [--limit n] [--dry-run]`：和 X、YouTube 同一套规则（`x-publish.mjs` 的范围、AI 规则、同人规则；`screening-rubric.mjs` 的视频五维打分、否决项和收/待审/拒三档）。模型只看到 oEmbed 海报一张和作者自己写的标题、描述，看不到视频。所以**落在收档时，标题或描述必须自己写明用了生成式 AI**，否则降为待审（`review`），等维护者回「收」或「拒」（`review-queue.mjs` 已经认 Vimeo 收件箱）。收的写成 `platform-video` 条目（`platform: "vimeo"`，带海报），和 #380 的 Mateo & Pip 同一种。这个脚本只给视频页找 AI 短片；人做的动态设计（比如 Staff Picks 里的《shiritori》）不经过它，由人手工收进动态设计分区，带设计标签、不带 `ai: true`（维护者 2026-12-11）。
3. 当天什么都没收、也没有待审时不开 PR。拒掉的候选存到仓库外的 `~/Library/Application Support/variant-design/vimeo-inbox-carry.json`（可用 `VIMEO_INBOX_CARRY` 改路径），下次开 PR 时一起进去，和 X 的做法一样。
4. X 那一半大半读不到（Chrome 或网络出问题，`weekly-guard.mjs results`）时，以前整次运行作废；现在只丢掉 X 的改动，Vimeo 照跑，因为它不需要浏览器。内存检查和「上一个每日 PR 还没合就跳过」不变。

## 维护 feed 列表

每个 feed 一行：`id`、`url`、`requireAiText`、`added`、`why`（为什么在这里，看过什么）。`validateConfig` 拒绝不是 vimeo.com RSS 的地址和没有理由的 feed。作者 feed 收过一条以后只剩下挡重复的作用，那时可以删掉。电影节和展映账号不放：它们转发别人的片子，会被 `not-original` 否决（电影节只能当 via，不是来源）。

### 加或删一个作者 feed

1. 先找到作者的 Vimeo 主页地址：打开他的一条视频，用 oEmbed（`https://vimeo.com/api/oembed.json?url=https://vimeo.com/<视频 id>`）看 `author_url`。没有自定义地址的作者是 `user<数字>`。
2. 读他的 `https://vimeo.com/<作者>/videos/rss`，看最近几条：要是他自己的 AI 原创短片，不是工具推广、教程、模型对比、擦边内容或别人的 IP；**描述里通常要写明用了 AI**（会命中 `aiEvidence`），否则这个 feed 永远出不了候选，加了也没用。只转发、只做合集的账号不加。
3. 在 `feeds` 末尾加一行：`id`（小写字母、数字、连字符）、`url`、`requireAiText: true`（作者 feed 一律为 true，测试会检查）、`added`（当天日期）、`why`（看过哪几条、为什么收、他还发哪些会被挡掉的东西）。同一个地址不能用两个 id（`validateConfig` 会拒）。
4. 跑 `node --test website/scripts/vimeo-discovery.test.mjs`，再跑一次 `node website/scripts/vimeo-discovery.mjs --feeds <id> --dry-run` 看它读得到、挡掉了什么。
5. 删：直接删掉那一行。作者已经有一条进了库（之后同一作者都会被挡），或者半年没发、改发广告，就可以删。

## 2026-12-01 加作者 feed（只读，不发布）

目标是 20–40 个，实际只找到 8 个合格的，新增：`alexanderkang`、`roxanneducharme`、`ossagrosse`、`danielti`、`paultrillo`、`cadmoquintero`、`ai25studio`、`totm`。找的路子：库里和 X 作者名单里的作者在 Vimeo 上的同名主页（17 个 X handle 里只有 henrydaubrez 有，且一年只发一条、描述不写 AI，没加；Mateo & Pip 的 ArcaneWiz 已在库里，加了只会挡重复）；Runway AIFF 2024–2025 入围者（能找到主页的几位都主要发广告，AI 片描述不写 AI，比如 Vallée Duhamel、Léo Cannone）；网页搜索 `site:vimeo.com` 的 AI 短片；已收作者公开的 likes RSS。大约看了 60 个主页，多数是接商单的工作室、只发过一条 AI 片、或描述从不写 AI。

试跑（全部 19 个 feed，候选写进临时收件箱，`vimeo-publish.mjs --dry-run`，真的调了模型打分）：

| 窗口 | 读到 | 候选 | 收 | 待审 | 拒 |
|---|---|---|---|---|---|
| 30 天（#384：11 个 feed） | 107 | 1 | 0 | 0 | 1 |
| 30 天（现在：19 个 feed） | 164 | 2 | 0 | 0 | 2 |
| 120 天（#384） | — | 5 | 0 | 0 | 5 |
| 120 天（现在） | 164 | 7 | 0 | 0 | 7 |

新 feed 在 30 天里多出 1 条（Roxanne Ducharme 的 REMNANTS，25/40，完整度不够），120 天里多出 2 条（再加 AI25.Studio 的 Every Petal，按客户片否决）。其余拒的理由和 #384 一样：没有转折或结尾、是长片里剪出的片段、是镜头测试。结论不变：靠 RSS 加作者 feed 增量很小，要多还是得申请 Vimeo API token 做搜索。

## 2026-12-01 试跑（只读，不发布）

- 按现在的配置（30 天）：11 个 feed、107 条，1 条新候选（Rokuro-Kobo 的 SALAMANDER GIRL），模型打 19/40 拒（没有转折，作者自己说是实验性动画）。
- 把窗口放到 120 天看筛选表现：5 条候选，0 收、0 待审、5 拒（4 条低于 idea/completeness 下限，1 条是真人拍的官方 MV，按范围外拒）。
- 结论：Vimeo 上 AI 短片少，RSS 只给最近 10 条，这个来源每天预计 0–1 条候选。要多，得加作者 feed，或者申请 Vimeo API token 做关键词搜索。
