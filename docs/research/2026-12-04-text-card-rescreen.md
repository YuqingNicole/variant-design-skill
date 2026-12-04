# 没有分享图的网站：重新筛选（2026-12-04）

维护者 2026-12-04 批准：网站不再只因为「没有分享预览图」被拒，改为照常筛选，收录的显示文字卡（RFC-008 第 8 节「没有分享图的网站：文字卡」）。这一天把 `website/content/site-inbox.json` 里只因这一条被拒的网站全部重新筛了一遍。

## 怎么跑的

- 把原因为 `The site publishes no share preview image` 的 12 行改回 `pending`（全收件箱只有这 12 行），用改过的筛选跑一次：`node website/scripts/threads-publish.mjs --inbox website/content/site-inbox.json --limit 20`。
- 每个网站用无头 Chrome 截前三屏（1280×800），由 Claude Code（`claude -p`）按素材识别标准的设计评分打分（`docs/benchmark.md`）。34 分及以上收，27–33 留给人审，27 以下拒，分档由代码按加权分定。
- 截图只在这次运行的临时目录里，跑完删除，没有提交。收录的网站如果仍然没有分享图，就从截图里量出主要颜色（`website/scripts/site-palette.mjs`），条目里只存十六进制值。

## 结果

| 网站 | 结果 | 分数 | 说明 |
|---|---|---|---|
| Damián Panes（dapan.es，One Page Love） | 收，文字卡 | 37/45 | 色条 `#0c0c0e`、`#c8ffe8`：整页只有黑底和薄荷色抖动两种颜色，所以只有 2 格，没有凑到 3 格 |
| Drop Dead Generous（dropdeadgenerous.org） | 收，文字卡 | 34/45 | 色条 `#f1f1f2`、`#fcff51`、`#2c2c2c` |
| Hyll（hyllhotel.com） | 收，分享图 | 34/45 | 这次读到了 og 图（11 月底还没有），所以照常显示分享图，不是文字卡。图片域名没有进 `vercel.json` 的 50 个上限名单，卡片按原逻辑加载原图 |
| LORD（callmelord.com） | 待审 | 33/45 | 最弱：originality 3、learnability 3 |
| KAAN Architecten（kaanarchitecten.com） | 待审 | 32/45 | 最弱：concept 3、originality 3 |
| Opera Neon（operaneon.com） | 待审 | 30/45 | 最弱：concept 3、originality 3 |
| Oto Nove Fest（otonove.studiokhi.com） | 待审 | 29/45 | 最弱：concept 3、originality 3 |
| Teri Sanders（teriksandersstudio.com） | 待审 | 28/45 | 最弱：concept 3、craft 3 |
| Allagi（allagi.music） | 待审 | 28/45 | 最弱：concept 3、craft 3（Webflow 默认角标一直盖在页面上） |
| Eirdís Ragnarsdóttir（eirdis.com） | 拒 | 15/45 | 低于 concept、craft、originality 下限 |
| Eternal Blue（eternalblue.co.nz） | 拒（否决 broken） | — | 「Sign up and enjoy 10% off」订阅弹窗盖住三屏右侧约 40% |
| Shapes by Hydro（shapesbyhydro.com） | 拒（否决 broken） | — | Cookiebot 同意弹窗盖住三屏中间 |

待审的 6 条留在收件箱（`status: review`，带草稿卡片和颜色），没有上线；维护者回复「收」或「拒」后用 `node website/scripts/review-queue.mjs accept|reject <id>` 处理。

2026-12-04 维护者拍板：收 LORD（33/45）和 KAAN Architecten（32/45），以文字卡加色条上线；拒 Opera Neon（30）、Oto Nove Fest（29）、Teri Sanders（28）、Allagi（28）。6 条都作为维护者确认的标签加进 `benchmark.json`。

Eternal Blue 和 Shapes by Hydro 是被截图时的弹窗否决的，不是设计本身的分数。截图器只会点全屏入口按钮，不会关弹窗。如果维护者想再看一次，需要人工判断，这次没有改截图器。

## 颜色是怎么量的

`paletteOf` 每隔 4 像素取样，跳过三屏之间的灰线，按 5 位精度分箱后按面积排序；和已选颜色的 CIELAB 距离小于 14 的并入已选颜色。保留到第 3 个颜色之前，每个颜色至少要占 0.2% 的面积；第 4、5 个要占 2%。所以点缀色面积太小时不会进来：Drop Dead Generous 页面上紫色和绿色的高亮块各占不到 1%，没有进色条。对 dapan.es 重新截图，把下限放到 0.01% 仍然只有 2 种颜色。

## 验证

- 单元测试：`website/scripts/site-palette.test.mjs`（按面积排序、近色合并、去掉单个噪点像素、跳过屏间灰线、最多 5 个）、`threads-publish.test.mjs`（没有分享图的网站会被筛选，收录时带 `palette` 且不生成预览；待审的草稿带颜色、没有 `draftPreview`）。
- 浏览器测试：`tests/text-card.spec.mjs`。首页（`?sort=added`）、网站分类页和详情页在 1440 和 390、浅色和深色下各跑一遍，检查网站名、衬线字体、域名、色条颜色、卡片里没有图片、内容不溢出、页面没有横向滚动、没有从原站加载图片；合集页 `ai-product-websites` 的 Lovable 是不带色条的文字卡。全量 landing 套件 131 个通过；在备用端口上跑时，焦点环测试因为写死了 4197 端口而失败，和这次改动无关。
- 未验证：Safari、Firefox、真机。
