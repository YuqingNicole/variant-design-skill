# AI 静物与产品陈列，和三个风格合集（2026-12-06）

维护者 2026-12-06 批准（可直接合并）：补上库里缺的两样，AI 静物 / 产品陈列，以及按风格分的合集。

## 一、AI 静物与产品陈列

### 做法

- **Behance**（Ego Lite 普通浏览，一次开一页，间隔约 10 秒）：四轮搜索，约 30 个词（AI still life、midjourney still life、AI set design、conceptual still life AI、nano banana still life、AI fragrance / jewelry / beverage / skincare / ceramics、AI art direction packaging 等），列出约 250 个项目，挑 47 个打开作品页，读作者、描述、工具栏和标签，取 6 张图拼成联系表逐张看。
- **X**（Ego Lite Profile 1，搜索间隔约 20 秒）：约 25 个搜索词，加上之前收过 34 分以上作品的作者（Dari_Designs、grinkevych、gizakdag、jameygannon、rushilshah_life、designbyaron、theresa_strolz）的主页。结果仍以提示词分享、课程和“AI 能做这个”的演示为主。
- **小红书**：已登录，但搜索结果页这次没有加载出内容；而且库里没有小红书图片帖这种条目（`platform-video` 只收视频），这批没有用上。
- **打分**：都用设计标准（`screening-rubric.mjs`，45 分，≥ 34 收，27–33 待审）。Behance 走真实代码路径：`threads-publish.mjs` 的 `run()`，临时收件箱和数据副本，`claude -p` 只看平台封面和作者描述。X 图片帖没有现成路径，用同一套 `rubricBlock('design', { still: true })` 和 `answerBlock` 拼一样的提示，模型看帖子里的一张图打分（脚本在临时目录，没有进仓库）。所以这批**所有分数都是 rubric 打的**，不是看图估的。
- **结果**：rubric 对这一类很严。大多数作品在 28–33：它一致指出“AI 光滑渲染感”“熟悉的奢侈品静物套路”，以及单张封面看不出整套系统（看不见的维度按规则给低分）。只有 3 条到 34 以上。按规则待审的不发布，所以**这批只上 3 条，没到 8–12 的目标**。宁缺毋滥，待审名单留给维护者拍板。

### 收进来的 3 条

| 条目 | 来源 | 分区 / 标签 | AI 用法（作者自述） | 分 |
|---|---|---|---|---|
| `behance-259376003` Anacapri Summer 27：凉鞋放在哪种地面上 | Behance，Yumi K | 动态设计 / Branding | “Real product, scenes created with AI”；先生成空场景，再放进真实产品 | 34（概念 4、工艺 4、原创 3、层级 4、一致 4、可学 4） |
| `x-dari_designs-673329-01` 木刻草本茶盒 | X，Daria Surkova（@Dari_Designs） | 动态设计 / Branding（第 1 张） | Midjourney + Nano Banana Pro + Photoshop | 35 |
| `x-dari_designs-652950-01` 裹着绒毛的身体护理包装（Purrr Furrr） | X，Daria Surkova（@Dari_Designs） | 动态设计 / Branding（第 1 张） | Midjourney + Nano Banana Pro + Photoshop | 34 |

- 3 条都带 `ai: true`。笔记按 #425 的格式写（`docs/benchmark.md`）：`想法：`、`素材：`、`手法：` 三段，手法里写作者自己给出的 AI 工具和流程；“用在哪里”写成“适用场景：可以学的一招”。英文标 `translations.en.status: "draft"`。
- Anacapri 是作者为品牌做的客户作品（“with T'Office”），作者本人署名发布，不是代理商不署名的品牌广告；鞋是真实产品。
- Dari_Designs 已有两条在库里（bloom、ARMEO），这次再加两条。同一作者四条偏多，但这两条是这批 rubric 分最高的 X 帖；维护者觉得太集中可以撤一条。
- 分数：Behance 那条在 `content/library-scores.json`，两条 X 帖在 `content/x-post-inbox.json`（`decidedBy: "agent"`，`libraryScore`）。X 媒体记录由 `x-media.mjs` 取。

### 待审（27–33，没有发布，等维护者定）

| 作品 | 作者 | 分 | rubric 的主要意见 / 备注 |
|---|---|---|---|
| [The Botanical Lie](https://www.behance.net/gallery/257380855) | Roman Leone | 33 | 用睫毛、粉饼、口红、橘皮做出来的花；“用意外材料重做物件”是常见的 AI 艺术手法 |
| [One Morning in the Porcelain Palace](https://www.behance.net/gallery/257202579) | Olha Kowalik | 33 | 茶杯里的海、黄油神殿；有从“像家具目录”到成片的迭代过程，但杯中小世界是熟悉的 AI 超现实套路 |
| [Appetite for Gold](https://www.behance.net/gallery/258594849) | Bohdana Ustynina | 32 | 首饰盛在餐盘里；封面是标题页，看不到后面几章 |
| [Precious Margarita](https://www.behance.net/gallery/257891683) | Sasha Zhuravleva | 32 | 戒指放在金橘盒里、扣在玻璃杯下；**拍的是另一家品牌（Atelier Margaux Toussaint）的戒指**，作者注明非委托 |
| [Kamakura](https://www.behance.net/gallery/258981255) | Polina Shpak | 31 | 抹茶罐上停着一只蛾、沾满抹茶粉的手；封面上的罐子与底色不协调 |
| [Rouge Absolu](https://www.behance.net/gallery/259370847) | Mariia Brytova | 30 | 把甜菜根当口红拍；点子新，画面是熟悉的酒红奢侈品静物 |
| [ÔBJEKT Hair Object №01](https://www.behance.net/gallery/259179635) | Iryna Myliavska | 30 | 玻璃发簪概念品牌；封面像常见的极简奢侈品广告 |
| [AirPods Kintsugi Trilogy](https://www.behance.net/gallery/257515239) | Stellans F. | 30 | 金缮修补的耳机；**拍的是苹果的产品**，工具栏只写“AI” |
| [VÄLI](https://www.behance.net/gallery/259168673) | Kai Solar 等 | 28 | 芬兰护理品牌，整套很完整，但封面是两人泡冰湖，看不到包装；工具栏只写“AI” |
| [kelpa.](https://www.behance.net/gallery/255326957) | Olha Moroz | 28 | 泡沫与下水口；背标小字是 AI 乱码 |
| [Dry gin 包装](https://x.com/Dari_Designs/status/2011455765970653268) | @Dari_Designs | 33（第 2 张） | 第 1 张是手绘瓶 28 |

- MYCELIUM No.03 本来也在这张表里（只看封面 32）；同一天 #424 看封面加 4 张项目图给了 35，已经上线，这里不再列。ÔBJEKT 和 kelpa. 在 #424 的待审表里也有（33、32）。

### 没收（节选）

- rubric 拒：Saffronate（25，常见 AI 产品光束图）、The Quite Table（24，像收集来的情绪板）、theresa_strolz 的悬浮食材（24，常见的 Midjourney 悬浮配料）、gizakdag 的柑橘平铺（22）。
- 看图就没送：Strange Perfumes（典型 AI 光滑香水渲染）、DELANEY、Geometry of Silence、Objects Between Worlds、Folded Light、Vitrea（都是通用 AI 质感）；Object Study（附提示词引流）、Synthetic Studio（代理商推自家工具，`promo`）、Winter Rune 和 EIDOLA（结尾是接单广告）；A Neo-Vanitas Still Life 和 Hot Lunch（没说用了 AI）；JACQUEMUS、Byredo、Loewe、Chanel、Coca-Cola、Moschino 等借真实大牌做的“概念广告”。
- X：AmirMushich、azed_ai、AllaAisling 等是提示词分享；VigoCreativeAI 的生鲜海报中文字是 AI 乱码，账号在推风格库。

## 二、风格合集

用现有属性（`styles`）找能凑够 6 条已审成员的组合，只开真能成组的。新增一个属性值 `still-life`（静物陈列），因为原有风格里没有能把“产品静物 / 陈列”归到一起的值；其余两个用现有值。

| 合集 | 条件 | 已审成员 | 说明 |
|---|---|---|---|
| `/collections/still-life` 静物与产品陈列 | `styles: still-life` | 9 | 这批 3 条，加上补标的 6 条：grinkevych 茶味图标、Siren's Secret、bloom、ARMEO，以及 #424 刚上线的 MYCELIUM No.03 和 ZHYTOMYR_ORIGIN（都是作者写明用了 AI 的产品图）。其中 4 条出自 Dari_Designs |
| `/collections/monochrome-design` 黑白与单色 | `styles: monochrome` | 18 | 字体样张、标志测试、工作室官网、动效和短片 |
| `/collections/retro-design` 复古 | `styles: retro` | 17 | 像素游戏、旧 Mac 桌面式个人站、条纹色块品牌、抖动网点插画、八十年代新闻片式短片 |

- 补标时每条最多 3 个风格值：Siren's Secret 去掉 `texture` 换成 `still-life`（颗粒肌理合集因此少一条，还有 38 条），bloom 去掉 `playful`，ARMEO 去掉 `minimal`，MYCELIUM 去掉 `dark`（深色合集只收网站，不受影响），ZHYTOMYR_ORIGIN 去掉 `minimal`，grinkevych 原来只有两个值，直接加。六条的 `reviewedAt` 改成 2026-12-06。
- 考虑过没开的：东方极简（没有对应属性，硬凑不出 6 条）、深色氛围（`dark` 已有“深色网站”合集，`where` 只能一个风格值，组不出“深色 + 摄影”）、温暖自然（`warm` 38 条，但大半是视频，分数多在 30 左右，不算强）、三维渲染（29 条，没有新意，先不开）。
- 合集的中英文标题和导语是代理写的，和其他合集一样标 `translations: enDraft`，生产环境不出英文页，等维护者审。

## 检查

- `npm test --prefix website`：287 通过（合并 #425 后）。`npm run build --prefix website`：合集 26 个公开、1 个仅预览（文档页，5 条）。
- 首页拆分线（本机 arm64）：合并 #424 和 #425 后 zh 22.06 KB、en 21.50 KB（上限 24；CI x64 大约再多 0.35 KB）。
- 本机 `node website/server.mjs` 在 1440 和 390 宽度打开静物、复古、单色三个合集页和首页：没有横向滚动，静物页 7 张卡、复古 15、单色 17（这是合并 #424 之前的数；合并后是 9、17、18），频道条里有三个新合集。
- Playwright landing 套件（含首页 125 KB 脚本上限）的结果见 PR。
