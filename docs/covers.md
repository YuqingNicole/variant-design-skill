# 封面图

网站上每件作品的封面都是我们自己存的缩小副本，由 `website/scripts/covers.mjs` 生成，随部署一起发布。维护者 2026-12-27 决定：原来由 Vercel 图片服务（`/_vercel/image`）缩放原站图片，它的额度用完后，没有缓存过的封面一律返回 402，页面只能退回原图，慢，而且国内打不开 pbs.twimg.com。自己存文件不占任何额度，原站换图或下线也不影响。

## 文件放在哪里

图片在单独的公开仓库 [YuqingNicole/variant-design-media](https://github.com/YuqingNicole/variant-design-media) 的 `covers/`，不在本仓库。装技能的人会拿到整个仓库（git clone、`npx skills add`、插件都是），图片放进来会让它从约 31 MB 变成约 64 MB（维护者 2026-12-27 决定分开）。**不要把图片提交到本仓库**：一旦进了 master 的历史，删掉也还会被下载。

- `website/public/covers/` 是下载来的副本，在 `.gitignore` 里。`npm run dev` 和 `npm run build` 会先跑 `covers.mjs --fetch`，从 GitHub 下载压缩包（公开仓库，不需要令牌）；内容没变时只问一次，不重复下载。Vercel 的构建也走这一步。
- 下载失败不会让构建失败：没有文件的图片保留原地址，由浏览器从来源加载；我们截的封面退回对方原来的预览图，没有就用文字卡片。构建日志会写 `Covers were not downloaded`。修好后重新部署一次即可。
- 网站只在构建时取图，所以往图片仓库推送不会改变线上，要等下一次部署。

## 有哪些文件

| 图片 | 来源 | 文件 |
|---|---|---|
| 网站预览图 | `link-previews.json` 的 `image` | 360、640、960、1280 四个宽度 |
| X 封面和图片帖 | `x-media.json` 的 `poster`；有 `coverAt` 时取 `video` 在那一秒的画面 | 同上 |
| YouTube、Vimeo、哔哩哔哩封面 | YouTube 的缩略图地址、`video.poster` | 同上 |
| 作品集封面（Behance 等） | `portfolio.cover` | 同上 |
| X 头像 | `x-media.json` 的 `avatar` | 84（显示 28px，够 3 倍屏） |

都是 WebP（质量 72），不放大。每张卡片都用 `srcset` 列出四个宽度，用 `sizes` 写明自己画多宽，由浏览器按屏幕选（`src/image-proxy.ts` 的 `picture()`）：2 倍屏的手机两列卡片取 360，3 倍屏取 640；电脑卡片取 640 或 960。详情用 1280。X 视频卡片的封面是垫在 `<video>` 下面的 `<img>`，因为 `poster` 只能写一个地址，而且不会延迟加载。

以后再加宽度：`covers.mjs` 从我们自己最大的那份缩出来，不重新向原站要图，我们截的封面也一样。先 `--publish`，再合并用到它的代码。文件名是 `<条目 id>-<来源地址的哈希>-<宽度>.webp`，所以来源地址一变就是新文件，缓存可以放一年（`vercel.json`）。

构建时 `inspiration-split.mjs` 用 `localise()` 把每个远程地址换成我们的文件；四个宽度都在才换，缺一个就保留原地址，由浏览器直接从来源加载。不再有别的图片服务或代理。

## 命令

```sh
node website/scripts/covers.mjs --publish  # 补齐缺的，推送到图片仓库；可以反复跑
node website/scripts/covers.mjs --publish --frames      # 先给第一帧几乎空白的 X 视频自动选一帧，再补齐、推送
node website/scripts/covers.mjs            # 下载副本并补齐缺的，只留在本机，用来先看效果
node website/scripts/covers.mjs --capture <id> [地址]   # 用我们截的首屏当封面；看过图再 --publish
node website/scripts/covers.mjs --frame <id> <秒>       # X 视频改用这一秒的画面当封面；看过图再 --publish
node website/scripts/covers.mjs --publish --prune       # 另外删掉 master 上没有条目在用的文件（撤下作品之后）
node website/scripts/covers.mjs --fetch    # 只下载
node website/scripts/covers.mjs --check    # 只列出还缺哪些
```

`--publish` 每次在临时目录重新克隆图片仓库，只加新文件，推到它的 `main`；中途有别的任务推送过就重来，最多三次，从不强制推送。它用这台机器自己的 git 登录，没有写权限的人跑前三条里的本机命令就够了。

每周和每天的任务（X、图库网站、Threads、YouTube）在开 PR 前自动跑 `--publish`，所以 PR 的 CI 和预览已经能取到新封面；PR 里只有条目，没有图片。它们由 launchd 在维护者的 Mac 上启动，用的就是那里的 GitHub 登录。取不到的图或推送失败会写进 PR 说明，不阻止合并，下次任务再试。手工加条目、`review-queue.mjs accept` 之后要自己跑一次 `--publish`；CI 里 `covers.test.mjs` 在缺超过 10 张时失败。

任务不会删除文件：另一个还没合并的 PR 可能正要用。只有 `--prune` 删，而且要求本机的条目和 master 一致。

## 什么时候截首屏

默认仍然用对方为分享链接公开的预览图。只有两种情况用我们截的首屏：预览图已经打不开；或者它看不出页面的样子（只有一个标志，或只是一张人像；维护者的规则：封面要展示作品，不是人像或标志）。

每周任务（图库网站、Threads）自己做这项检查（`cover-check.mjs`，2026-12-29 起）：要上线或待审的网站，先下载它的预览图，再让模型对照截图看一眼图里有没有页面的设计，拿不准算有。不合格的，直接用筛选时截的首屏当封面，随 `--publish` 一起推送，PR 说明里用 `▣` 开头的一行写明原因。待审的只在 `draftPreview.fault` 记下原因，`review-queue.mjs accept` 会提示要跑 `--capture`。检查本身出错时保留对方的图。推送失败而且这次有我们自己截的封面时，任务不开 PR（`weekly-guard.mjs covers`），候选留到下次：截图只在临时目录里，丢了就补不回来。起因是 #561：Il Capo Production 的预览图是 404，Sylvain Monchocé 的是人像，任务以前只存地址，从没打开过图。

手工处理时用 `--capture`：截图用筛选同一个工具（`site-capture.mjs`，1280×800），`link-previews.json` 记下 `capture`（日期）和 `source`（对方原来的地址），详情页写明这是我们哪天截的。截完要看一眼图，再核对笔记写的还是不是这个页面。`link-preview.mjs` 不会覆盖这些条目。这是对 RFC-008 §6「不展示我们的截图」的例外；没有公开预览图的网站仍然用文字卡片。

## X 视频的封面几乎是空的

X 的封面是视频第一帧，常常是黑屏、白屏或还没展开的界面。

**自动选（2027-01-01 起）。** 每天的 X 任务跑 `--publish --frames`：还没有 `coverAt`、而且封面上有内容的像素不到 5%（`cover-crop.mjs` 的 `SPARSE`）的视频，从头到尾均匀抽帧（间隔至少 0.5 秒，最多 40 帧，每条约一秒），用同一个算法给每帧打分，取内容最多的一帧，把时间写进 `coverAt`。一帧的分数不超过它前后两帧里较高的那个，免得选中转场。已有 `coverAt` 的不动；第一帧有内容的继续用 X 的封面，不写 `coverAt`。读不到视频时保留 X 的封面，下次再试。结果写在 PR 说明里（`cover frame:` 开头）。整段都很空的视频会注明要人看一眼。只对 X 视频有效：YouTube、Vimeo 等只给我们封面图，没有视频文件。手工用 `review-queue.mjs accept` 收下 X 视频后，也跑这一条。

**手工改。** 自动选的只是内容最多的一帧，不一定最能代表作品。`node website/scripts/cover-crop.mjs` 列出几乎空白的封面。把视频从头到尾看一遍，选最能展示作品的一秒（不要选转场和淡入淡出），再跑 `--frame <id> <秒>`（需要本机有 ffmpeg）。

时间记在 `x-media.json` 的 `coverAt`，并算进文件名的哈希，所以重新生成封面、`x-media.mjs --refresh` 都会取同一帧，不会回到第一帧；改时间就是新文件。图片仓库里没有这份文件时，先用 X 的封面顶上。`coverAt` 只影响封面，视频仍从头播放。

## 版权和撤下

这些图片属于各自的作者，不在 MIT 许可范围内（见本仓库和图片仓库的 `NOTICE`）。它们是缩小的副本，只用来认出作品：

- **在哪里出现**：本站，放在来源旁边；以及公开参考数据 `/library/v1/` 里的链接（`cover.url`，维护者 2027-01-01 决定），别的工具读到的是链接，文件仍在本站。只给我们自己的副本，不给原站的图片地址；没有副本的条目就没有这个字段。
- **用的人要做什么**：显示封面时写明作者并链接到原作品。不要把封面放进项目、设计稿或产品。
- 技能自带的脚本不转发封面链接，Agent 需要看图时打开我们的详情页。

作者想撤下，可以用 GitHub 的撤下请求模板开 Issue。删掉条目并合并后，在最新的 master 上跑 `covers.mjs --publish --prune`，它的文件会从图片仓库的当前版本里删除。旧提交里仍然有这份文件；作者要求彻底删除时，要重写图片仓库的历史，那个仓库只有图片，重写不影响本仓库。

## 体积

2026-12-27：约 540 条参考，1,338 个文件，约 33 MB，平均每张封面 65 KB（两个宽度合计）。2026-12-29 加了 360 和 960：2,407 个文件，约 52 MB；抽样平均 360 宽 7 KB、640 宽 17 KB、960 宽 28 KB、1280 宽 47 KB。`--publish` 每次报告总大小。构建只下载最新版本，不下载历史。
