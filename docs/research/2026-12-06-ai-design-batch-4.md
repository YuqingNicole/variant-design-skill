# AI 设计素材第四批（2026-12-06）

维护者 2026-12-06：“继续抓一波 AI 设计素材进来”。范围同前三批（`2026-12-02-ai-design-batch.md`、`2026-12-03-ai-design-batch-2.md`、`2026-12-03-ai-design-batch-3.md`）：作者本人发布、作者自己说用了 AI 的设计作品，不进视频页。库里、`x-post-inbox.json` 和前三批记录里出现过的作者都跳过（458 个 X 账号加 Behance 作者名去重）。这批按要求偏向品牌、海报、插画、图标、包装和产品界面。

## 做法

- **X**（Ego Lite，Profile 1）：33 个搜索词，间隔约 20 秒，偏品牌、包装、海报、图标、产品界面、日文和中文。457 条结果里几乎全是课程、提示词、工具推广、“SOMEONE BUILT…”式转述和工具官方号。筛出 6 条作者本人的作品帖，用嵌入接口取图和视频看过：只有两条进了打分（见下）。
- **Behance**（Ego Lite，一页一页手动读，每页之间停 6 秒）：约 30 个搜索词（“midjourney packaging”“nano banana branding”“ai poster design series”“claude ui design app”等，按本月最受欢迎）。读了 44 个项目页，看说明、工具栏和前 9 张图，挑出 14 个进打分。
- **小红书**：维护者中途登录后搜了 11 个词。图文笔记库里没有对应类型，只看视频笔记（`platform-video`，平台 `xiaohongshu`）。读了 10 条，在页面里把视频按 9 个时间点截帧逐张看，读作者原文和评论，排查转载。
- **Dribbble**：只搜了两次、开了 3 个作品页，每页间隔 25 秒，没有触发限流；3 个都没有写明用了 AI，没收。
- **Figma Community**、个人站：这次没有做。

## 打分

用 `website/scripts/screening-rubric.mjs` 的 `rubricBlock` / `answerBlock` / `parseScreening`（和 `threads-publish.mjs` 作品页筛选同一套提示、阈值和否决），在临时脚本里调 `claude -p`：Behance 给封面加前 4 张项目图，小红书给 5 张视频截帧，X 给原图或 5 张视频截帧，加作者原话和工具栏。表现型作品用设计标准，产品界面（Chatty、Snatch 启动页）用 #412 的产品界面标准。≥ 34 收，27–33 待审，< 27 拒。分数全是模型按标准打的，我没有改分。

## 收进来的 7 条

| 条目 | 来源 | 分 | 标准 | 分区 / 标签 | 为什么 |
|---|---|---|---|---|---|
| `xiaohongshu-6af43061000000002b005285` 构成主义的聊天应用 | 小红书 396 | 39 | 设计 | 动态设计 / Interaction | Fable 5.2 用纯代码画的 AI 陪伴聊天前端：米白纸底、单一钴蓝、点刻颗粒，巨眼、飞鸟、月相和轨道式导航，翻面是黑底螺旋阶梯。作者在评论里说“无素材，每一笔都是 fable 的代码” |
| `xiaohongshu-6ad4f792000000001400c800` 泳池作品集 | 小红书 Kia | 37 | 设计 | 动态设计 / Web | 俯视泳池，项目是漂在水面的黏土图标，留言变成云影，有夜间模式；作者写明 three.js + Claude Code |
| `behance-258499289` Tour Posters for Artists Who Don't Exist (Yet) | Behance Valderia Vonne | 36 | 设计 | 动态设计 / Poster | 五张虚构乐队巡演海报，每张借一种日常格式排日程（出发牌、小票、追思卡、葬礼程序单、寻人启事）；工具栏列 Midjourney |
| `behance-254131395` ZHYTOMYR_ORIGIN | Behance Daria Chaika | 36 | 设计 | 动态设计 / Branding | 老牌袜子装进激光雕刻钢罐，标签写成等宽字体规格单；作者写明“AI photo production” |
| `behance-256409125` MYCELIUM No.03 | Behance Kateryna Romashchenko | 35 | 设计 | 动态设计 / Branding | 蘑菇伞瓶盖、压制纤维外盒、孢子印图形，宣传图里菌丝和长菌的蝉；AI 证据只有作者自己打的“Ai Art”标签（见下） |
| `behance-258637447` Astræthetic 复古十二星座 | Behance Kseniya Kryukova | 34 | 设计 | 动态设计 / Illustration | 70 年代海报语言，星座符号长在花冠里，对宫两张同一跨页；工具栏列 Nano Banana，封面写“AI ART DIRECTION” |
| `behance-223684749` Biako TAG 材质实验 | Behance Juan C. Fresno | 34 | 设计 | 动态设计 / Illustration | 一个涂鸦签名反复换成海绵、吸盘、苔藓、熔岩、玻璃等材质；作者说明是 AI 生成的探索，工具栏列 Firefly |

- 7 条都带 `ai: true`。焦点句写作品本身和作者说的 AI 用法，“可以借的点子”写能学的一步。中英文是我看图和截帧写的，英文标 `translations.en.status: "draft"`。属性已按图核对（`reviewedBy: "agent"`）；网站写了 homepage / case-index，聊天应用写了 chat，图片类没有页面类型。
- 类型分布：海报 1、插画 2、品牌包装 2、交互 1、网页 1。产品界面这批没有达到 34（两条都在待审）。
- 分数记在 `content/library-scores.json`（这些条目没有收件箱行）。X 收件箱只加了 2 条 rejected（Behance 和小红书不进 X 收件箱）。
- **需要维护者知道的三点**
  1. **小红书**：同一天的视频第五批（#422）也收了小红书，这两条是设计区第一次出现小红书。小红书没有官方嵌入，卡片走文字卡（没存封面：笔记封面地址带签名会过期）。分享链接里的 `xsec_token` 来自登录的 Ego Lite 账号，而且会过期，所以按维护者要求（2026-12-06）去掉了所有查询参数，`url` 只存 `https://www.xiaohongshu.com/explore/<笔记 id>`（#422 的五条一起改了，内容测试会拦带 token 的链接）。代价是：不带 token 的链接常显示“当前笔记暂时无法浏览”，未登录的访客会遇到登录墙。作者主页链接（`channelUrl`）不受影响。
  2. **MYCELIUM No.03 的 AI 证据较弱**：作者没有在说明里写 AI，只在标签里打了“Ai Art”，图里的蝉、菌丝和模特也是明显的生成图。我按“作者自己的标注”算了 `ai: true`；如果维护者认为标签不算作者陈述，撤掉这一条即可。
  3. ZHYTOMYR_ORIGIN 是给真实老品牌做的概念重设计（Behance 上的作者自己的项目），不是品牌官方，也没有冒用官方身份。

## 待审（没有发布，等维护者定）

| 候选 | 分 | 标准 | 为什么没收 |
|---|---|---|---|
| https://www.behance.net/gallery/259179635/OBJEKT-AI-Concept-Campaign-for-Glass-Hair-Objects ÔBJEKT（Iryna Myliavska） | 33 | 设计 | 玻璃发簪概念品牌，麂皮袋压印字标、“Same object. Different skin.”四色袋；模型认为象牙盒加焦糖麂皮是常见的极简奢侈套路。作者写明视觉由 AI 生成、工具列 Nano Banana |
| https://www.behance.net/gallery/256664547/Honey-Packaging-Design-Art-Direction-AI AMBR.（Daria Sobol） | 33 | 设计 | 多面玻璃蜂蜜罐，标签挖窗露出蜂蜜，冷蓝灰底；手法常见，延展只看到罐和卡片。作者写明包装和图片都是 AI 做的 |
| https://www.behance.net/gallery/258262949/Chatty-Social-Skills-App-UIUX-%28AI-Figma%29 Chatty（Mahima Mahajan） | 32 | 产品界面 | 社交练习 App，紧张的小恐龙 Momo 在对话里给提示；都是静态画面，看不到状态和过渡。工具列 ChatGPT、Claude，封面写“Directed in ChatGPT” |
| https://x.com/valentingalmand/status/2117278213068181634 Snatch 启动页（Valentin Galmand） | 32 | 产品界面 | 用 Rive CLI 做的荧光绿启动动画，Claude 重画了标志；第一帧是 iOS 资源库，作品本身只是一个启动画面 |
| https://www.behance.net/gallery/255326957/kelpa-AI-Brand-Direction-Packaging kelpa.（Olha Moroz） | 32 | 设计 | 盒面印瓶子的模糊剪影是好点子；瓶上 ™ 等小字有 AI 乱码，蓝绿光晕已常见 |
| https://www.behance.net/gallery/255252905/LAVARIUM-AI-Product-Brand-Design LAVARIUM（Daria Revenko） | 30 | 设计 | 熔岩灯形状的香薰，概念新；画面是常见的深蓝烟雾 AI 产品图，说好的包豪斯系统只看到一个红方块 |
| https://www.behance.net/gallery/256665951/AETHERIA-AI-Generated-Incense-Brand-Concept AETHERIA（Katya Krutenko） | 29 | 设计 | 揉皱金属罐装线香、“不承诺平静”的定位新；罐子表面在不同图里不一致，字体很普通 |

## 没收

- 打分拒：XO, NOVAE（Behance，24，铬心形加蕾丝心形加金发大片是流行套路，原创分低于门槛）；nickfloats 的水彩图标（X，23，比例、背景不一致，有重复，像未整理的生成图）。
- 否决或范围外，没打分：AllaAisling（推广，帖子末尾是“无限生图”引流链接）；MaxLobovsky 的“vibe designed”水枪（作者是打印机公司创始人，帖子落点在打印机）；MELLOW 包装（有半裸遮胸画面，按 `suggestive` 不收）；MALVORA（Behance，典型 AI 默认样子：发亮的装饰纹样和暖光渲染）；小红书 Neo 的赛博小屋和 Arman（转载别人的作品，评论里有人指出原作者）、Sen.md（给自己的设计 skill 做的落地页，帖子是发布）、skylar（“想看过程评论区扣 1”）、Tristan（用可灵做的视频短片，属于视频页范围）。
- 没有 AI 陈述所以没收：VÄLI、RANO（Kai / ea.haus，工具栏里的“AI”无法确定是 Adobe Illustrator 还是生成式 AI）、Kolo、SpindlShare、Shelf、几组海报和童书插画。
- 少于 8–12 条的目标：七条之后剩下的都在 33 分以下，宁缺毋滥。

## 检查

见 PR 说明。
