# 待审素材全部收录（2026-12-07）

维护者 2026-12-07 决定：AI 设计素材第四批（#424，`2026-12-06-ai-design-batch-4.md`）和 AI 静物那批（#427，`2026-12-06-ai-still-life-and-style-collections.md`）留在待审档（27–33 分）的条目全部收录上线。两张表合起来 16 条（ÔBJEKT、kelpa. 两张表都有）。

## 做法

- **没有收件箱行**：这些条目当时都没进任何收件箱，只记在两份研究记录里。Behance 不走 X 收件箱，所以 `review-queue.mjs accept` 用不上，照 #424 和 #427 的人工入库办法写：
  - 条目写进 `src/inspiration-data.ts`；
  - 属性写进 `src/reference-facets.json`（`reviewedBy: "agent"`）；
  - Behance 的分数写进 `content/library-scores.json`，加一句 `decision`；条目 id 加进 `content/owner-picks.json`，这样“精选”排序把它们当维护者加的；
  - 两条 X 帖子在 `content/x-post-inbox.json` 加 `published` 行（`decidedBy: "owner"`，分数放在 `libraryScore`），`x-media.mjs` 取了媒体记录；
  - 16 条都作为维护者确认的“收”写进 `content/benchmark.json`（见 `docs/benchmark.md`）。
- **分数没有重打**：用的是当时 rubric 打的原始记录，从那两次会话的临时输出里取回，一字未改。ÔBJEKT 和 kelpa. 打过两次：第四批看封面加 4 张项目图，给了 33 和 32；静物那批只看封面，给了 30 和 28。这里记第四批的分数（看得更全，也是任务里写的分数）。
- **笔记**：按 #425 的三段格式（`想法：`/`素材：`/`手法：`）重写，没有沿用旧草稿。依据是当时下载的联系表、帖子截帧和作者原文。手法里只写作者自己给出的 AI 工具和用法；作者没写的不猜。英文都标 `translations.en.status: "draft"`。
- **封面**：14 个 Behance 封面和两张 X 海报图今天都返回 HTTP 200。Dry gin 用帖子第 2 张图（`/photo/2`）。核对过 `x-media.json` 取到的是那只钴蓝瓶，就是打 33 分的那张；第 1 张整只手绘瓶是 28。

## 收录的 16 条

| 条目 | 来源 | 分 | 标准 | 标签 | 属性（行业 / 媒介 / 风格） |
|---|---|---|---|---|---|
| `behance-259179635` ÔBJEKT（Iryna Myliavska） | #424 | 33 | 设计 | Branding | 时尚美妆 / 品牌识别 / 极简、摄影、高端 |
| `behance-256664547` AMBR.（Daria Sobol） | #424 | 33 | 设计 | Branding | 餐饮 / 品牌识别 / 静物、摄影、温暖 |
| `behance-258262949` Chatty（Mahima Mahajan） | #424 | 32 | 产品界面 | Interaction | 教育 / 移动应用（引导、对话界面）/ 俏皮、插画、多彩 |
| `behance-255326957` kelpa.（Olha Moroz） | #424、#427 | 32 | 设计 | Branding | 时尚美妆 / 品牌识别 / 静物、摄影、渐变 |
| `behance-255252905` LAVARIUM（Daria Revenko） | #424 | 30 | 设计 | Branding | 无 / 品牌识别 / 静物、摄影、深色 |
| `behance-256665951` AETHERIA（Katya Krutenko） | #424 | 29 | 设计 | Branding | 无 / 品牌识别 / 单色、摄影、肌理 |
| `x-valentingalmand-181634` Snatch 启动页 | #424 | 32 | 产品界面 | Motion | 游戏 / 移动应用 / 多彩；加载过程、转场 |
| `behance-257380855` The Botanical Lie（Roman Leone） | #427 | 33 | 设计 | Illustration | 文化艺术 / 插画 / 静物、摄影、极简 |
| `behance-257202579` Porcelain Palace（Olha Kowalik） | #427 | 33 | 设计 | Illustration | 无 / 插画 / 静物、摄影、高端 |
| `x-dari_designs-653268-02` Dry gin 第 2 张 | #427 | 33 | 设计 | Branding | 餐饮 / 品牌识别 / 插画、肌理、多彩 |
| `behance-258594849` Appetite for Gold（Bohdana Ustynina） | #427 | 32 | 设计 | Print | 时尚美妆 / 印刷品 / 静物、摄影、杂志感 |
| `behance-257891683` Precious Margarita（Sasha Zhuravleva） | #427 | 32 | 设计 | Print | 时尚美妆 / 印刷品 / 静物、摄影、极简 |
| `behance-258981255` Kamakura（Polina Shpak） | #427 | 31 | 设计 | Branding | 餐饮 / 品牌识别 / 静物、摄影、肌理 |
| `behance-259370847` Rouge Absolu（Mariia Brytova） | #427 | 30 | 设计 | Poster | 时尚美妆 / 海报 / 静物、深色、高端 |
| `behance-257515239` AirPods Kintsugi Trilogy（Stellans F.） | #427 | 30 | 设计 | Illustration | 消费硬件 / 插画 / 静物、深色、极简 |
| `behance-259168673` VÄLI（Kai Solar 等） | #427 | 28 | 设计 | Branding | 时尚美妆 / 品牌识别 / 摄影、极简、静物 |

### 打标的取舍

- **标签**：
  - 品牌和包装项目标 Branding。
  - 两个画册式的珠宝项目（Appetite for Gold、Precious Margarita）标 Print：标题页、章节页和编号说明页都是杂志的排法，也没有品牌识别可言。
  - Rouge Absolu 是三张带标题和标语的竖幅广告，标 Poster。
  - 三个概念静物（The Botanical Lie、Porcelain Palace、AirPods Kintsugi）没有品牌系统，标 Illustration，和 #427 草稿的判断一致。
  - Chatty 是 App 界面，标 Interaction；Snatch 是启动动画，标 Motion。
  - Behance 作品集帖子都归“动态设计”区，标签只决定类型筛选。
- **行业**：
  - LAVARIUM（家居扩香）、AETHERIA（线香，作者明说不走身心健康）和 Porcelain Palace（个人静物系列）没有合适的行业值，留空，不硬凑。
  - Chatty 是社交技能练习，标教育。
  - Snatch 是 Sorare 的足球卡牌游戏，标游戏。
- **静物合集**：`still-life` 风格的已审成员从 9 条变成 20 条（新增 11 条，ÔBJEKT、Chatty、AETHERIA、Snatch、Dry gin 没标）。

## 需要维护者知道的

1. **两条的 AI 证据只有工具栏和标签**：
   - VÄLI：工具栏写“AI”，标签有“ai”“artificial intelligence”，说明里没写 AI 怎么用。第四批当时把它放在“没有 AI 陈述所以没收”。
   - AirPods Kintsugi：工具栏只写“AI”，标签“Ai Art”。
   - 两条都按 MYCELIUM No.03 的先例，把作者自己的标注算作 AI 陈述，标了 `ai: true`。笔记里如实写了“工具栏只写 AI”。
2. **两条拍的是真实品牌的产品**：
   - AirPods Kintsugi 是苹果的耳机。
   - Precious Margarita 是 Atelier Margaux Toussaint 的戒指，作者注明是个人练习、非品牌委托。
   - 两条都是作者自己署名的概念作品，没有冒用品牌身份。#427 当时对借大牌做的“概念广告”一律没送打分，这两条是维护者这次决定收的。笔记里写明了产品归属。
3. **Dari_Designs 现在有 5 条**（bloom、ARMEO、木刻茶盒、绒毛护理，加这次的 Dry gin）。#427 已经提过同一作者偏集中。
4. **Snatch 的录屏第一帧是 iOS 资源库**，作品本身只是一个启动画面，卡片海报也是那一帧。
5. **kelpa.**：近看瓶上部分小字是 AI 乱码，笔记里写了。
6. **VÄLI 的署名**：VÄLI 有三位署名（Kai Solar、Adeliia Sharipova、ea haus）。作品集记录只能放一位作者（测试要求 `publisher` 等于 `maker`），所以记了第一位 Kai Solar。

没有找不到的条目，也没有缺图的。

## 检查

- `npm test --prefix website`：287 通过。
- `node --test scripts/benchmark.test.mjs`：通过，加了这批的断言。
- `npm run build --prefix website`：合集 26 个公开、1 个仅预览。
- 本机 `node website/server.mjs` 打开以下页面，都是 200、没有横向滚动，封面和海报正常显示：
  - 动态设计页（1440 宽）；
  - ÔBJEKT 中文详情页（390 宽）；
  - Snatch 英文详情页（1440 宽）；
  - Dry gin 中文详情页（1440 宽）。
- Playwright landing 套件（首页脚本上限）由 CI 跑，结果见 PR。
