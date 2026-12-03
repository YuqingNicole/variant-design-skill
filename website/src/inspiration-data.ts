export const inspirationItems = [
  {
    "id": "linear",
    "name": "Linear",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://linear.app/",
    "source": "link-only",
    "focus": {
      "zh": "主张 → 产品界面 → 工作流程",
      "en": "Proposition → interface → workflow"
    },
    "application": {
      "zh": "让交付物尽早出现",
      "en": "Show deliverables early"
    },
    "publisher": "Linear",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-20",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00",
    "analysis": {
      "structure": {
        "zh": "从上到下：左对齐的一句主张「The product development system for teams and agents」，一行小字副标题，右侧一个「New Loops →」入口；紧接着不是按钮，而是一整块产品界面（侧栏、一条名为 Faster app launch 的任务、一个浮在上面的 Linear 代理面板）。之后按「Intake and integrations → Planning and monitoring → AI and automations → Build, review, and ship」四段展开，接 Changelog，最后用「Built for the future. Available today.」收尾。首屏没有行动按钮，唯一的注册入口是页头的 Sign up。",
        "en": "Top to bottom: a left-aligned claim, “The product development system for teams and agents”, one line of small subtitle, and a “New Loops →” link on the right. What follows is not a button but a whole product window: a sidebar, an issue called Faster app launch, and an agent panel floating over it. Then four sections (Intake and integrations → Planning and monitoring → AI and automations → Build, review, and ship), a Changelog, and a closing line, “Built for the future. Available today.” The first screen has no call-to-action button; the only sign-up is Sign up in the header."
      },
      "measured": {
        "zh": [
          "字体 Inter Variable（回退 SF Pro Display）；标题 64px、字重 510、字距 −1.408px",
          "深色：背景 rgb(8, 9, 10)，正文 rgb(247, 248, 248)",
          "页头的 Sign up 是整圆角（9999px）的浅色按钮，是首屏唯一的实心按钮"
        ],
        "en": [
          "Font Inter Variable (falling back to SF Pro Display); headline 64px, weight 510, letter-spacing −1.408px",
          "Dark: background rgb(8, 9, 10), text rgb(247, 248, 248)",
          "Sign up in the header is a fully rounded (9999px) light button, the only solid button on the first screen"
        ]
      },
      "learn": {
        "zh": "让产品本身当首屏的主角：标题之后直接放一整块界面，界面里是一条具体的任务和它的活动记录，读者不点任何东西就知道这个产品长什么样、谁在往里写东西。这是对「让交付物尽早出现」最直接的演示。",
        "en": "Let the product be the hero. Right after the headline comes a whole window showing one specific issue and its activity, so a reader sees what the product looks like and who writes into it without clicking anything. It is the most direct demonstration of showing deliverables early."
      },
      "avoid": {
        "zh": "整个首屏没有一个行动按钮。我们的判断：这个做法默认读者已经认识 Linear，会自己去找页头的 Sign up；对不知名的产品，首屏会没有下一步，至少保留一个明确的入口。",
        "en": "The first screen has no call-to-action button. Our reading: this assumes the visitor already knows Linear and will find Sign up in the header. For a product nobody knows, the first screen would have no next step; keep at least one clear entry."
      },
      "checkedAt": "2026-11-20"
    }
  },
  {
    "id": "notion",
    "name": "Notion",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://www.notion.com/",
    "source": "link-only",
    "focus": {
      "zh": "一个概念当标题，之后每段先给结论、再给三个短小标题",
      "en": "One idea as the headline, then each section a conclusion plus three short subheads"
    },
    "application": {
      "zh": "减少首屏认知负担",
      "en": "Reduce first-screen cognitive load"
    },
    "publisher": "Notion",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-20",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00",
    "analysis": {
      "structure": {
        "zh": "居中的大标题「A shared brain for your team and agents.」，一行说明，两个按钮（实心的「Get Notion free」、浅灰的「Request a demo」），下面是一个嵌在绿色绘画感背景里的产品窗口，窗口里是一篇标题为 Scaling your ambitions 的页面，和一个停在输入瞬间的搜索框。往下依次是：「Notion knows what your agents don’t.」（Bring all your context together / Make any agent smarter / More control, lower cost）→「All your context, in one place.」（Know what everyone knows / Do the work once / Have more “aha!” moments）→「The smartest teams already work this way.」→「Join the new way of working.」。五个页面里它最短。",
        "en": "A centered headline, “A shared brain for your team and agents.”, one line of explanation and two buttons (a solid “Get Notion free” and a pale grey “Request a demo”). Below sits a product window set inside a painterly green background, showing a page titled Scaling your ambitions and a search box caught mid-typing. Then: “Notion knows what your agents don’t.” (Bring all your context together / Make any agent smarter / More control, lower cost) → “All your context, in one place.” (Know what everyone knows / Do the work once / Have more “aha!” moments) → “The smartest teams already work this way.” → “Join the new way of working.” It is the shortest of the five pages."
      },
      "measured": {
        "zh": [
          "标题字体 Die Grotesk，80px、字重 500；正文 NotionInter（回退 Inter）",
          "白底 rgb(255, 255, 255)，正文 rgba(0, 0, 0, 0.95)",
          "标题、说明和按钮全部居中；两个主按钮和页头的 Try Notion 都是整圆角"
        ],
        "en": [
          "Headline font Die Grotesk, 80px, weight 500; body NotionInter (falling back to Inter)",
          "White background rgb(255, 255, 255), text rgba(0, 0, 0, 0.95)",
          "Headline, explanation and buttons are all centered; both main buttons and Try Notion in the header are fully rounded"
        ]
      },
      "learn": {
        "zh": "标题只讲一个概念（共享的大脑），后面每一段都是同一个节奏：先给一句结论，再给三个短小标题。读者往下滑，每屏只需要记住一句话。",
        "en": "The headline carries one idea, a shared brain, and every later section keeps the same rhythm: one conclusion, then three short subheads. Scrolling down, a reader only has to hold one sentence per screen."
      },
      "avoid": {
        "zh": "绿色绘画感背景加产品窗口是 Notion 自己的视觉语言，照搬会让别家产品像在模仿它。可以借的是分工：背景负责气质，窗口负责信息，而不是背景本身。",
        "en": "The green painterly background with a product window is Notion’s own visual language; copying it makes another product look like an imitation. What to borrow is the division of labour, the background for mood and the window for information, not the background itself."
      },
      "checkedAt": "2026-11-20"
    }
  },
  {
    "id": "raycast",
    "name": "Raycast",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://www.raycast.com/",
    "source": "link-only",
    "focus": {
      "zh": "核心入口与扩展能力的组织",
      "en": "Core entry point and extensions"
    },
    "application": {
      "zh": "讲清核心动作，再展开生态",
      "en": "Explain the core action before the ecosystem"
    },
    "publisher": "Raycast",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-20",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00",
    "analysis": {
      "structure": {
        "zh": "页头是一条悬浮的圆角栏（Store、Pro、AI、iOS、Windows、Teams、Enterprise、Blog、Pricing、Log in、Download）。首屏是居中的标题「Your shortcut to everything.」，压在一大块带颗粒的红色斜条纹图形上，下面一句说明和唯一的按钮「Download for Mac」，再下一行等宽小字写着系统要求和 Homebrew 安装方式。之后依次是：「Take shortcuts, not detours.」→「It’s not about saving time.」→「There’s an extension for that.」→「Meet your new virtual assistant」（AI Chat / Quick AI / AI Extensions）→「Built for professionals like you.」→「Don't repeat yourself.」→「Stay in the loop.」→「Build the perfect tools.」→「Take the short way.」。五个页面里它最长。",
        "en": "The header is a floating rounded bar (Store, Pro, AI, iOS, Windows, Teams, Enterprise, Blog, Pricing, Log in, Download). The first screen is a centered headline, “Your shortcut to everything.”, laid over a large grainy red diagonal-stripe artwork, with one line of explanation, the only button, “Download for Mac”, and below it a line of monospace text giving the system requirement and the Homebrew install. Then: “Take shortcuts, not detours.” → “It’s not about saving time.” → “There’s an extension for that.” → “Meet your new virtual assistant” (AI Chat / Quick AI / AI Extensions) → “Built for professionals like you.” → “Don't repeat yourself.” → “Stay in the loop.” → “Build the perfect tools.” → “Take the short way.” It is the longest of the five pages."
      },
      "measured": {
        "zh": [
          "字体 Inter；标题 64px、字重 600，字距正常",
          "近黑底 rgb(7, 8, 10)，白色正文；首屏的颜色来自红色图形",
          "按钮圆角 8px"
        ],
        "en": [
          "Font Inter; headline 64px, weight 600, normal letter-spacing",
          "Near-black background rgb(7, 8, 10), white text; the colour of the first screen comes from the red artwork",
          "Button radius 8px"
        ]
      },
      "learn": {
        "zh": "首屏只给一个动作，而且写明平台（Download for Mac），按钮下一行马上交代系统要求和另一种安装方式：对开发者类产品，把「我能不能装」的疑问放在按钮旁边就回答掉。",
        "en": "One action on the first screen, and it names the platform (Download for Mac); the line under the button states the requirement and the other way to install. For a developer product, the question “can I install it?” is answered right beside the button."
      },
      "avoid": {
        "zh": "红色斜条纹加颗粒的大图是整页的情绪来源，也占满整个首屏，很难在不显得模仿的情况下复用。借「一个写明平台的按钮 + 一行安装前提」就够了。这一页很长，我们没有核对它在手机上的节奏。",
        "en": "The grainy red stripes carry the page’s mood and fill the whole first screen; they are hard to reuse without looking like imitation. Borrow “one button that names the platform plus one line of install requirements” instead. The page is long, and we did not check its rhythm on a phone."
      },
      "checkedAt": "2026-11-20"
    }
  },
  {
    "id": "resend",
    "name": "Resend",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://resend.com/",
    "source": "link-only",
    "focus": {
      "zh": "单一受众的主张 → 代码接入 → 功能分段",
      "en": "Single-audience claim → code integration → feature sections"
    },
    "application": {
      "zh": "主张之后立刻展示接入方式",
      "en": "Show the integration right after the claim"
    },
    "publisher": "Resend",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-29",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-29T18:34:10+08:00"
  },
  {
    "id": "cursor",
    "name": "Cursor",
    "category": "landing",
    "tag": "AI",
    "url": "https://cursor.com/",
    "source": "link-only",
    "focus": {
      "zh": "代码场景与产品价值的连接",
      "en": "Connecting code scenarios to value"
    },
    "application": {
      "zh": "用具体任务证明 AI 能力",
      "en": "Demonstrate AI through concrete tasks"
    },
    "publisher": "Cursor",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-29",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "v0",
    "name": "v0",
    "category": "landing",
    "tag": "AI",
    "url": "https://v0.app/",
    "source": "link-only",
    "focus": {
      "zh": "输入框与示例起步的关系",
      "en": "Prompt entry and example starting points"
    },
    "application": {
      "zh": "缩短从浏览到第一次尝试",
      "en": "Shorten the path to a first attempt"
    },
    "publisher": "Vercel",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-29",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "lovable",
    "name": "Lovable",
    "category": "landing",
    "tag": "AI",
    "url": "https://lovable.dev/",
    "source": "link-only",
    "focus": {
      "zh": "开始创建与案例发现的顺序",
      "en": "Creation entry and example discovery"
    },
    "application": {
      "zh": "给空白输入提供起点",
      "en": "Give blank inputs a starting point"
    },
    "publisher": "Lovable",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "impeccable",
    "name": "Impeccable",
    "category": "landing",
    "tag": "AI",
    "url": "https://impeccable.style/",
    "source": "link-only",
    "focus": {
      "zh": "前后对照演示：标出问题，再给出对应命令",
      "en": "Before/after demo that labels problems, then names the command"
    },
    "application": {
      "zh": "用一次可操作的对比证明产品价值",
      "en": "Prove the value with one interactive comparison"
    },
    "publisher": "Impeccable",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-29",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-29T18:34:10+08:00"
  },
  {
    "id": "aesop",
    "name": "Aesop",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://www.aesop.com/",
    "source": "link-only",
    "focus": {
      "zh": "产品分类、内容叙事与购买入口",
      "en": "Categories, storytelling and purchase paths"
    },
    "application": {
      "zh": "兼顾品牌叙事与商品发现",
      "en": "Balance storytelling with product discovery"
    },
    "publisher": "Aesop",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "teenage",
    "name": "Teenage Engineering",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://teenage.engineering/",
    "source": "link-only",
    "focus": {
      "zh": "产品家族与配件的展示关系",
      "en": "Product families and accessories"
    },
    "application": {
      "zh": "用清楚的层级组织专业产品",
      "en": "Organize specialist products clearly"
    },
    "publisher": "teenage engineering",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "nothing",
    "name": "Nothing",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://nothing.tech/",
    "source": "link-only",
    "focus": {
      "zh": "活动、品类与单品入口",
      "en": "Campaign, category and product entry points"
    },
    "application": {
      "zh": "让品牌活动通向具体商品",
      "en": "Connect campaigns to specific products"
    },
    "publisher": "Nothing",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "instrument",
    "name": "Instrument",
    "category": "landing",
    "tag": "Studio",
    "url": "https://www.instrument.com/",
    "source": "link-only",
    "focus": {
      "zh": "服务定位与项目证明的关系",
      "en": "Service positioning and project evidence"
    },
    "application": {
      "zh": "以作品支持服务主张",
      "en": "Support service claims with work"
    },
    "publisher": "Instrument",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "pentagram",
    "name": "Pentagram",
    "category": "landing",
    "tag": "Studio",
    "url": "https://www.pentagram.com/",
    "source": "link-only",
    "focus": {
      "zh": "大量作品的索引与发现",
      "en": "Indexing and discovering a broad portfolio"
    },
    "application": {
      "zh": "构建可持续扩展的案例库",
      "en": "Build an expandable case library"
    },
    "publisher": "Pentagram",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "basic",
    "name": "BASIC/DEPT®",
    "category": "landing",
    "tag": "Studio",
    "url": "https://www.basicagency.com/",
    "source": "link-only",
    "focus": {
      "zh": "品牌表达与精选项目的编排",
      "en": "Brand expression and selected projects"
    },
    "application": {
      "zh": "少量强案例建立记忆",
      "en": "Build recall through fewer stronger cases"
    },
    "publisher": "BASIC/DEPT®",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "attio",
    "name": "Attio",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://attio.com/",
    "source": "link-only",
    "focus": {
      "zh": "分阶段标签切换，每个阶段配一张对应的产品画面",
      "en": "Tabbed stages, each paired with its own product view"
    },
    "application": {
      "zh": "按工作阶段讲清一个多功能产品",
      "en": "Explain a multi-stage product by stage of work"
    },
    "publisher": "Attio Ltd",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-01",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-01T11:31:43+08:00"
  },
  {
    "id": "ramp",
    "name": "Ramp",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://ramp.com/",
    "source": "link-only",
    "focus": {
      "zh": "客户数、节省金额和证言贯穿全页，首屏下方就是证据",
      "en": "Customer count, savings and quotes throughout, with proof right under the hero"
    },
    "application": {
      "zh": "需要先建立信任的金融或企业产品首页",
      "en": "Homepages for finance or enterprise products that must earn trust first"
    },
    "publisher": "Ramp Business Corporation",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-01",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-01T11:31:43+08:00"
  },
  {
    "id": "cal-com",
    "name": "Cal.com",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://cal.com/",
    "source": "link-only",
    "focus": {
      "zh": "用提醒卡片和可用时间模型直接展示产品在做什么",
      "en": "Reminder cards and an availability mock show the product at work"
    },
    "application": {
      "zh": "工具类产品的功能说明和三步上手",
      "en": "Feature explanation and three-step onboarding for utility products"
    },
    "publisher": "Cal.com, Inc.",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-01",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-01T11:31:43+08:00"
  },
  {
    "id": "rive",
    "name": "Rive",
    "category": "landing",
    "tag": "Creative",
    "url": "https://rive.app/",
    "source": "link-only",
    "focus": {
      "zh": "首屏给可复制的 agent 提示，并写明何时该用 HTML 而不是 Rive",
      "en": "A copyable agent prompt up front, and an honest note on when HTML beats Rive"
    },
    "application": {
      "zh": "开发者工具首页的第一步行动和产品边界",
      "en": "First action and honest product limits on a developer-tool homepage"
    },
    "publisher": "Rive, Inc.",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-01",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-01T11:31:43+08:00"
  },
  {
    "id": "tldraw",
    "name": "tldraw SDK",
    "category": "landing",
    "tag": "Developer",
    "url": "https://tldraw.dev/",
    "source": "link-only",
    "focus": {
      "zh": "安装命令和代码片段做首屏，社区数字放在页面中段",
      "en": "Install command and code sample as the hero, community numbers mid-page"
    },
    "application": {
      "zh": "SDK 和开源项目的首页",
      "en": "Homepages for SDKs and open-source projects"
    },
    "publisher": "tldraw",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-01",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-01T11:31:43+08:00"
  },
  {
    "id": "pitch",
    "name": "Pitch",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://pitch.com/",
    "source": "link-only",
    "focus": {
      "zh": "首屏用真实幻灯片缩略图拼贴，先展示产出再解释",
      "en": "A mosaic of real slide thumbnails shows the output before any explanation"
    },
    "application": {
      "zh": "生成类产品先展示交付物",
      "en": "Show the deliverable first for generative products"
    },
    "publisher": "Pitch Software GmbH",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-01",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-01T11:31:43+08:00"
  },
  {
    "id": "figma",
    "name": "Figma Design",
    "category": "product",
    "tag": "Editor",
    "url": "https://www.figma.com/design/",
    "source": "link-only",
    "focus": {
      "zh": "画布、协作与工具的功能分组",
      "en": "Canvas, collaboration and tool groups"
    },
    "application": {
      "zh": "为编辑器建立清楚的能力层级",
      "en": "Create a clear hierarchy for editor capabilities"
    },
    "publisher": "Figma",
    "kind": "product-page",
    "designer": null,
    "checkedAt": "2026-11-20",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00",
    "analysis": {
      "structure": {
        "zh": "页头有 Products、Solutions、Community、Resources、Pricing，右侧是 Log in、Contact sales、Get started for free。首屏是产品名「Figma Design」加灰色的两行副标题「Made for the big picture. Perfect down to every pixel.」，两个大按钮（实心的「Get started」、描边的「Contact sales」）靠右排在同一行；下面是一块粉紫色颗粒背景，上面是一个博物馆应用的界面和一条停在输入中的 AI 提示。我们第一次打开时，右下角被 cookie 提示框盖住了一部分。往下依次是：「An infinite canvas for infinite expression.」（Add motion / Draw rich illustrations / Chat with Figma）→「Know what your user will experience before you build.」→「The products you love are designed in Figma」→「Build the best design systems in the business.」→「Code and design work together.」→「Packed with powerful features designers love」（Figma Motion、3D transforms、Figma Weave tools、Generative plugins、Shaders、Figma agent、MCP server、Brushes）。",
        "en": "The header has Products, Solutions, Community, Resources and Pricing, with Log in, Contact sales and Get started for free on the right. The first screen is the product name, “Figma Design”, with a two-line grey subtitle, “Made for the big picture. Perfect down to every pixel.”, and two large buttons (a solid “Get started”, an outlined “Contact sales”) on the right of the same row. Below is a grainy pink-and-lilac field holding a museum app’s interface and an AI prompt caught mid-typing. When we first opened it, a cookie box covered part of the lower right. Then: “An infinite canvas for infinite expression.” (Add motion / Draw rich illustrations / Chat with Figma) → “Know what your user will experience before you build.” → “The products you love are designed in Figma” → “Build the best design systems in the business.” → “Code and design work together.” → “Packed with powerful features designers love” (Figma Motion, 3D transforms, Figma Weave tools, Generative plugins, Shaders, Figma agent, MCP server, Brushes)."
      },
      "measured": {
        "zh": [
          "字体 figmaSans（回退 SF Pro Display、system-ui）；标题 48px、字重 400",
          "首屏按钮明显比页头按钮大，圆角 8px",
          "这是产品页（/design/），不是品牌首页"
        ],
        "en": [
          "Font figmaSans (falling back to SF Pro Display, system-ui); headline 48px, weight 400",
          "The first-screen buttons are much larger than the header ones, radius 8px",
          "This is a product page (/design/), not the brand home"
        ]
      },
      "learn": {
        "zh": "最后一段把十几项功能排成一列短名词（Shaders、Brushes、MCP server……），不逐个解释：功能很多的产品可以用名词清单表示「能做的事很多」，细节留给下一级页面。",
        "en": "The last section lists a dozen features as short nouns (Shaders, Brushes, MCP server, …) without explaining each. A product with many features can use a noun list to say “it does a lot” and leave the detail to the next page down."
      },
      "avoid": {
        "zh": "它把产品名当 H1，标题是「Figma Design」而不是一个主张。我们的判断：它依赖 Figma 已有的知名度和下一级页面；一个新产品照搬，首屏就没有告诉读者能得到什么。",
        "en": "It uses the product name as the H1, “Figma Design”, rather than a claim. Our reading: it relies on Figma’s existing fame and on the pages below; a new product copying this would leave the first screen without saying what the reader gets."
      },
      "checkedAt": "2026-11-20"
    }
  },
  {
    "id": "framer",
    "name": "Framer",
    "category": "product",
    "tag": "Editor",
    "url": "https://www.framer.com/",
    "source": "link-only",
    "focus": {
      "zh": "设计代理 → 可编辑画布 → 发布上线",
      "en": "Design agent → editable canvas → published site"
    },
    "application": {
      "zh": "讲清从生成到交付的路径",
      "en": "Explain the path from generation to delivery"
    },
    "publisher": "Framer",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-29",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "wiki",
    "name": "Notion Wikis",
    "category": "product",
    "tag": "Knowledge",
    "url": "https://www.notion.com/product/wikis",
    "source": "link-only",
    "focus": {
      "zh": "知识组织与内容可信度",
      "en": "Knowledge organization and trust"
    },
    "application": {
      "zh": "让用户判断内容归属与可靠性",
      "en": "Help users judge ownership and reliability"
    },
    "publisher": "Notion",
    "kind": "product-page",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "obsidian",
    "name": "Obsidian",
    "category": "product",
    "tag": "Knowledge",
    "url": "https://obsidian.md/",
    "source": "link-only",
    "focus": {
      "zh": "笔记、连接与知识导航",
      "en": "Notes, connections and navigation"
    },
    "application": {
      "zh": "支持从局部内容回到整体结构",
      "en": "Connect local content to the overall structure"
    },
    "publisher": "Obsidian",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-29",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "linear-features",
    "name": "Linear Features",
    "category": "product",
    "tag": "Projects",
    "url": "https://linear.app/features",
    "source": "link-only",
    "focus": {
      "zh": "任务、项目与规划的层级",
      "en": "Issue, project and planning hierarchy"
    },
    "application": {
      "zh": "避免所有对象挤在同一层",
      "en": "Separate objects by hierarchy"
    },
    "publisher": "Linear",
    "kind": "product-page",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "asana",
    "name": "Asana",
    "category": "product",
    "tag": "Projects",
    "url": "https://asana.com/product",
    "source": "link-only",
    "focus": {
      "zh": "团队目标与工作管理的连接",
      "en": "Connecting team goals to work"
    },
    "application": {
      "zh": "把单个动作放回团队任务中",
      "en": "Connect individual actions to team work"
    },
    "publisher": "Asana",
    "kind": "product-page",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "posthog",
    "name": "PostHog Analytics",
    "category": "product",
    "tag": "Analytics",
    "url": "https://posthog.com/product-analytics",
    "source": "link-only",
    "focus": {
      "zh": "分析问题、图表与下钻入口",
      "en": "Questions, charts and drill-downs"
    },
    "application": {
      "zh": "让图表回答问题并支持下一步",
      "en": "Make charts answer questions and support action"
    },
    "publisher": "PostHog",
    "kind": "product-page",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "plausible",
    "name": "Plausible",
    "category": "product",
    "tag": "Analytics",
    "url": "https://plausible.io/",
    "source": "link-only",
    "focus": {
      "zh": "核心指标与简化的分析界面",
      "en": "Core metrics and simplified analytics"
    },
    "application": {
      "zh": "明确默认展示与次级信息",
      "en": "Separate default and secondary information"
    },
    "publisher": "Plausible",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-10-29",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "first-page",
    "name": "Notion · First page",
    "category": "flow",
    "tag": "Onboarding",
    "url": "https://www.notion.com/help/guides/creating-a-page",
    "source": "link-only",
    "focus": {
      "zh": "首次创建的最小步骤",
      "en": "Minimum steps to first creation"
    },
    "application": {
      "zh": "让新用户完成第一个有意义的动作",
      "en": "Help new users complete a meaningful action"
    },
    "publisher": "Notion",
    "kind": "documentation",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "new-project",
    "name": "Linear · Projects",
    "category": "flow",
    "tag": "Creation",
    "url": "https://linear.app/docs/projects",
    "source": "link-only",
    "focus": {
      "zh": "项目创建、属性与持续管理",
      "en": "Project creation, properties and management"
    },
    "application": {
      "zh": "让创建表单对齐后续工作",
      "en": "Align creation forms with later work"
    },
    "publisher": "Linear",
    "kind": "documentation",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "history",
    "name": "Figma · Version history",
    "category": "flow",
    "tag": "History",
    "url": "https://help.figma.com/hc/en-us/articles/360038006754-View-a-file-s-version-history",
    "source": "link-only",
    "focus": {
      "zh": "查看历史与恢复的边界",
      "en": "Boundaries between viewing and restoring"
    },
    "application": {
      "zh": "分开当前查看、试改与最终选择",
      "en": "Separate viewing, editing and final selection"
    },
    "publisher": "Figma",
    "kind": "documentation",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "export",
    "name": "Figma · Export",
    "category": "flow",
    "tag": "Delivery",
    "url": "https://help.figma.com/hc/en-us/articles/13402894554519-Export-formats-and-settings-for-static-designs",
    "source": "link-only",
    "focus": {
      "zh": "格式、配置与输出结果",
      "en": "Format, settings and output"
    },
    "application": {
      "zh": "在交付前解释用户将得到什么",
      "en": "Explain the deliverable before export"
    },
    "publisher": "Figma",
    "kind": "documentation",
    "designer": null,
    "checkedAt": "2026-10-07",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-10-07T20:39:49+08:00"
  },
  {
    "id": "interfere",
    "name": "Interfere",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://interfere.com/",
    "source": "link-only",
    "focus": {
      "zh": "主张标题 → 带代码细节的产品界面",
      "en": "Headline → product UI with code detail"
    },
    "application": {
      "zh": "让开发工具的首屏直接展示真实界面",
      "en": "Show the real interface on a developer tool’s first screen"
    },
    "publisher": "Interfere",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-11",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-11T07:50:00Z"
  },
  {
    "id": "displace",
    "name": "Displace",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://displace.agency/",
    "source": "link-only",
    "focus": {
      "zh": "主张 → 输入网址的行动框 → 价格与客户证言",
      "en": "Proposition → a field for your store address → price and testimonials"
    },
    "application": {
      "zh": "服务型业务把报价和承诺放进首屏",
      "en": "Put the price and the promise on a service business’s first screen"
    },
    "publisher": "Displace Agency",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-11",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-11T07:51:00Z"
  },
  {
    "id": "orior",
    "name": "Orior AI",
    "category": "landing",
    "tag": "AI",
    "url": "https://www.oriorai.com/",
    "source": "link-only",
    "focus": {
      "zh": "一句话主张 → 一张真实感人像",
      "en": "One-line proposition → one lifelike portrait"
    },
    "application": {
      "zh": "AI 内容工具用成品图展示效果",
      "en": "Let an AI content tool show its result instead of describing it"
    },
    "publisher": "Orior AI",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-11",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-11T07:52:00Z"
  },
  {
    "id": "nothing-to-watch",
    "name": "There’s nothing to watch",
    "category": "landing",
    "tag": "Creative",
    "url": "https://nothing-to-watch.port80.ch/",
    "source": "link-only",
    "focus": {
      "zh": "反话式标题 → 先选设备档位再进入",
      "en": "An ironic headline → choose a device tier before entering"
    },
    "application": {
      "zh": "重型交互站点在开场前让用户选择性能档位",
      "en": "Let visitors pick a performance tier before a heavy interactive site loads"
    },
    "publisher": "Port80",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-11",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-11T07:53:00Z"
  },
  {
    "id": "shopify-editions-winter-26",
    "name": "Shopify Editions Winter ’26",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://www.shopify.com/editions/winter2026",
    "source": "link-only",
    "focus": {
      "zh": "纯黑底 → 细线构图 → 发布会主题名",
      "en": "Pure black → thin-line composition → the edition’s title"
    },
    "application": {
      "zh": "产品发布专题页的氛围营造",
      "en": "Setting the mood on a product-launch microsite"
    },
    "publisher": "Shopify",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-11",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-11T07:54:00Z"
  },
  {
    "id": "podium",
    "name": "Podium",
    "category": "landing",
    "tag": "Studio",
    "url": "https://podium.global/",
    "source": "link-only",
    "focus": {
      "zh": "粗体字标 → 流体形状里透出的影像 → 一句话业务说明",
      "en": "Heavy wordmark → imagery showing through a fluid shape → a one-line service statement"
    },
    "application": {
      "zh": "创意工作室首屏用素材蒙版代替全屏视频",
      "en": "A studio’s first screen that masks footage with a shape instead of a full-bleed video"
    },
    "publisher": "Podium",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-11",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-11T07:55:00Z"
  },
  {
    "id": "gregor-collienne",
    "name": "Gregor Collienne",
    "category": "landing",
    "tag": "Studio",
    "url": "https://gregorcollienne.com/",
    "source": "link-only",
    "focus": {
      "zh": "居中的名字字标 → 照片散落四周",
      "en": "Centred name → photographs scattered around it"
    },
    "application": {
      "zh": "摄影作品集首屏让作品围绕名字",
      "en": "A photography portfolio whose first screen arranges the work around the name"
    },
    "publisher": "Gregor Collienne",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-11",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-11T07:56:00Z"
  },
  {
    "id": "harry-atkins",
    "name": "Harry Atkins",
    "category": "landing",
    "tag": "Studio",
    "url": "https://harryjatkins.com/",
    "source": "link-only",
    "focus": {
      "zh": "两个超大字母 → 带缩略图的项目索引",
      "en": "Two oversized letters → a project index with thumbnails"
    },
    "application": {
      "zh": "极简个人站用索引表而不是大图列表",
      "en": "A minimal personal site that uses an index table instead of a gallery of big images"
    },
    "publisher": "Harry Atkins",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-11",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-11T07:57:00Z"
  },
  {
    "id": "astro-dither",
    "name": "Astro Dither",
    "category": "landing",
    "tag": "Creative",
    "url": "https://astrodither.robertborghesi.is/",
    "source": "link-only",
    "focus": {
      "zh": "黑底上只有一行进入提示和像素图标 → 点击后开启声音",
      "en": "Black ground with one entry prompt and a pixel icon → click to enter and turn the sound on"
    },
    "application": {
      "zh": "实验性视听站点用一道“进入”门槛开启声音",
      "en": "An experimental audiovisual site that opens its sound behind an explicit “enter” gate"
    },
    "publisher": "Robert Borghesi",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-11",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-11T07:58:00Z"
  },
  {
    "id": "cathy-dolle",
    "name": "Cathy Dolle",
    "category": "landing",
    "tag": "Studio",
    "url": "https://www.cathydolle.com/",
    "source": "link-only",
    "focus": {
      "zh": "左右两列编号名单 → 中间一条竖向图片带",
      "en": "Two columns of numbered names → a vertical strip of images between them"
    },
    "application": {
      "zh": "作品集用编号名单加居中图片带，而不是缩略图网格",
      "en": "A portfolio built on a numbered name list and a central image strip instead of a thumbnail grid"
    },
    "publisher": "Cathy Dolle",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-11",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-11T07:59:00Z"
  },
  {
    "id": "x-luciebajgart-600400",
    "name": "Butterfly brand concept",
    "category": "practice",
    "tag": "Brand",
    "url": "https://x.com/LucieBajgart/status/2118039625952600400",
    "source": "link-only",
    "focus": {
      "zh": "蝴蝶插画、颗粒肌理与留白构成轻盈的品牌概念",
      "en": "Butterfly illustration, grain and generous space create an airy brand concept"
    },
    "application": {
      "zh": "探索品牌插画、情绪板和富有想象力的视觉叙事",
      "en": "Explore brand illustration, moodboards and imaginative visual storytelling"
    },
    "publisher": "Lucie Bajgart (@LucieBajgart)",
    "kind": "social-post",
    "designer": "Lucie Bajgart",
    "checkedAt": "2026-11-05",
    "addedAt": "2026-11-05T11:57:34Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118039625952600400",
      "author": "Lucie Bajgart",
      "handle": "LucieBajgart",
      "date": "2026-11-04",
      "lang": "en",
      "text": "generated these little fellas for a concept and now i want to build a whole brand around them.\n\nif you're making something that helps people dream and aspire, they're looking for a home",
      "hasMedia": true
    }
  },
  {
    "id": "x-nikkbadlani-025127",
    "name": "Map & feed exploration",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/nikkbadlani/status/2118302805866025127",
    "source": "link-only",
    "focus": {
      "zh": "Map 与 Feed 两种发现模式用并列的移动端画面作对照",
      "en": "Map and Feed discovery modes compared side by side on mobile"
    },
    "application": {
      "zh": "让同一产品里的地图探索与内容浏览各自清晰，同时保持一致的视觉语言",
      "en": "Keep map discovery and content browsing distinct within one product while sharing a visual language"
    },
    "publisher": "Nikk Badlani (@nikkbadlani)",
    "kind": "social-post",
    "designer": "Nikk Badlani",
    "checkedAt": "2026-11-06",
    "addedAt": "2026-11-06T09:31:55.487Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118302805866025127",
      "author": "Nikk Badlani",
      "handle": "nikkbadlani",
      "date": "2026-11-05",
      "lang": "en",
      "text": "The most cleanest app we ever designed at studio 😎",
      "hasMedia": true
    }
  },
  {
    "id": "paper-widgets",
    "name": "Paper widgets",
    "category": "practice",
    "tag": "Motion",
    "ai": true,
    "url": "https://x.com/seanaiux/status/2116240216751247393",
    "source": "link-only",
    "focus": {
      "zh": "纸感小组件依次浮入，数字递增，开关把卡片翻成深色",
      "en": "Paper widgets that rise in sequence, count up, and flip dark on a toggle"
    },
    "application": {
      "zh": "仪表盘、个人主页和状态卡片的入场节奏",
      "en": "Entry rhythm for dashboards, profiles and status cards"
    },
    "publisher": "Sean Galt (@seanaiux)",
    "kind": "social-post",
    "designer": "Sean Galt",
    "checkedAt": "2026-10-31",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2116240216751247393",
      "author": "Sean Galt",
      "handle": "seanaiux",
      "date": "2026-10-30",
      "lang": "en",
      "text": "I love minimalistic cards\n\nFree prompt here ↓",
      "hasMedia": true
    },
    "addedAt": "2026-10-31T20:44:22+08:00"
  },
  {
    "id": "x-areadnemaria-444419",
    "name": "Sheep pasture",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/AreadneMaria/status/2114898325451444419",
    "source": "link-only",
    "focus": {
      "zh": "选中场景里的一只羊，尺寸和距离标注、状态工具条就贴在它旁边",
      "en": "Select one sheep and its size, distance and a state toolbar appear right beside it"
    },
    "application": {
      "zh": "画布、地图、3D 场景里对单个对象的就地编辑",
      "en": "In-place editing of a single object on a canvas, map or 3D scene"
    },
    "publisher": "areadne (@AreadneMaria)",
    "kind": "social-post",
    "designer": "areadne",
    "checkedAt": "2026-11-01",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2114898325451444419",
      "author": "areadne",
      "handle": "AreadneMaria",
      "date": "2026-10-27",
      "lang": "en",
      "text": "sheep grazing grass! 🐑🌱",
      "hasMedia": true
    },
    "addedAt": "2026-11-01T15:33:04+08:00"
  },
  {
    "id": "x-njesenberger-449707",
    "name": "Halloween ghost",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/njesenberger/status/2116204264884449707",
    "source": "link-only",
    "focus": {
      "zh": "光标抓住半露的幽灵往外拖，拖拽变成角色登场，最后换成黑底并笑一下",
      "en": "Grabbing a half-hidden ghost drags it out; the drag becomes the character's entrance, ending on black with a smile"
    },
    "application": {
      "zh": "空状态、彩蛋或节日小动画里让用户亲手把角色拉出来",
      "en": "Empty states, easter eggs or seasonal touches where the user pulls the character out"
    },
    "publisher": "Nicolas Jesenberger (@njesenberger)",
    "kind": "social-post",
    "designer": "Nicolas Jesenberger",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/q9ctcrf-halloween-ghost-animation",
    "post": {
      "id": "2116204264884449707",
      "author": "Nicolas Jesenberger",
      "handle": "njesenberger",
      "date": "2026-10-30",
      "lang": "en",
      "text": "Happy Halloween! 👻",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-kshvbgde-243293",
    "name": "The Blue Hour newspaper",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/kshvbgde/status/2116270360417243293",
    "source": "link-only",
    "focus": {
      "zh": "网页做成报纸：多栏衬线排版、蓝色网点插图，翻页时纸张卷起",
      "en": "A web page set as a newspaper: multi-column serif text, blue halftone illustrations and a curling page turn"
    },
    "application": {
      "zh": "长文、期刊或品牌故事页的版式与翻页",
      "en": "Layout and page turns for long reads, periodicals or brand stories"
    },
    "publisher": "keshav (@kshvbgde)",
    "kind": "social-post",
    "designer": "keshav",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/792e5r8-the-blue-hour-newspaper",
    "post": {
      "id": "2116270360417243293",
      "author": "keshav",
      "handle": "kshvbgde",
      "date": "2026-10-30",
      "lang": "en",
      "text": "this serif is meant to used tastefully.\n\npowered by pre-text by @_chenglou",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-theshanelevine-880404",
    "name": "Lucky Air Balloon identity",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/theShaneLevine/status/2116219986020880404",
    "source": "link-only",
    "focus": {
      "zh": "同一套识别贯穿字标、发光 LAB 标志、绿色图形、大字口号、产品页和 3D 角色",
      "en": "One identity carried through wordmark, glowing LAB mark, green symbol, big-type slogan, product page and 3D character"
    },
    "application": {
      "zh": "面向大众的 AI 或游戏工具做品牌时，让产品页和角色延续同一套语言",
      "en": "Branding a consumer AI or game tool so the product page and character share one language"
    },
    "publisher": "Shane Levine (@theShaneLevine)",
    "kind": "social-post",
    "designer": null,
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/vzr4zlr-lucky-air-balloon-brand-identity",
    "post": {
      "id": "2116219986020880404",
      "author": "Shane Levine",
      "handle": "theShaneLevine",
      "date": "2026-10-30",
      "lang": "en",
      "text": "Brand identity for Lucky Air Balloon by @turbodesignco \n\nAn intentional and fun universe where agents help you, as the main character, build the games of your dreams.",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-evilrabbit_-563665",
    "name": "Geist Serif specimen",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/evilrabbit_/status/2116186171424563665",
    "source": "link-only",
    "focus": {
      "zh": "字体发布视频：先给构造线和坐标，再列全字符，最后用单个词展示，全片只用一种蓝",
      "en": "A typeface launch: construction lines and coordinates, then the full glyph set, then single-word specimens, all in one blue"
    },
    "application": {
      "zh": "字体或设计系统发布页的展示顺序",
      "en": "The running order of a typeface or design-system launch page"
    },
    "publisher": "Evil Rabbit (@evilrabbit_)",
    "kind": "social-post",
    "designer": null,
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/tiv2vzr-geist-serif-font",
    "post": {
      "id": "2116186171424563665",
      "author": "Evil Rabbit",
      "handle": "evilrabbit_",
      "date": "2026-10-30",
      "lang": "en",
      "text": "Introducing Geist Serif",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-keviduk-256843",
    "name": "Controls that morph",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/keviduk/status/2115445879725256843",
    "source": "link-only",
    "focus": {
      "zh": "开关、步进器、滑杆、分段按钮共用同一组尺寸和圆角，切换时彼此变形，旁边标注规格",
      "en": "Toggle, stepper, slider and segmented control share sizes and radii, morph into each other, and show their specs alongside"
    },
    "application": {
      "zh": "设计系统里一组表单控件的统一规则与过渡",
      "en": "Shared rules and transitions for a design system's form controls"
    },
    "publisher": "Kevin (@keviduk)",
    "kind": "social-post",
    "designer": "Kevin",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/i6vcqw4-x-com",
    "post": {
      "id": "2115445879725256843",
      "author": "Kevin",
      "handle": "keviduk",
      "date": "2026-10-28",
      "lang": "en",
      "text": "made a few controls that share the same DNA. \n\nswitching between them feels like one thing changing shape.",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-tobi-802567",
    "name": "Shopify Expo Mode",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/tobi/status/2115476533007802567",
    "source": "link-only",
    "focus": {
      "zh": "把一长串新功能做成可以走进去的 3D 通道，每个领域一种颜色，键盘控制前进和速度",
      "en": "A long feature list turned into a 3D corridor you walk through, one colour per area, with keyboard controls for moving and speed"
    },
    "application": {
      "zh": "发布会、更新日志或活动微站的浏览方式",
      "en": "How to browse a launch event, changelog or event microsite"
    },
    "publisher": "tobi lutke (@tobi)",
    "kind": "social-post",
    "designer": null,
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/0l89gp5-shopify-expo-mode",
    "post": {
      "id": "2115476533007802567",
      "author": "tobi lutke",
      "handle": "tobi",
      "date": "2026-10-28",
      "lang": "en",
      "text": "Look for Expo Mode. We built it with Google’s new HTML-in-Canvas API. I think we’re one of the first to use it.",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-pmalay694-122583",
    "name": "Fold toolbar",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/pmalay694/status/2115398805462122583",
    "source": "link-only",
    "focus": {
      "zh": "画布工具条里，带子选项的工具就地展开成一排，选好后收回只留选中的那个",
      "en": "In a canvas toolbar, a tool with variants unfolds in place and folds back to show only the chosen one"
    },
    "application": {
      "zh": "编辑器和白板工具条：工具多但想保持一行",
      "en": "Editor and whiteboard toolbars that have many tools but should stay one row"
    },
    "publisher": "Malay (@pmalay694)",
    "kind": "social-post",
    "designer": "Malay",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/6jgiv46-fold-toolbar-interaction",
    "post": {
      "id": "2115398805462122583",
      "author": "Malay",
      "handle": "pmalay694",
      "date": "2026-10-28",
      "lang": "en",
      "text": "Fold Toolbar ⋆｡°✩",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-kail_designs-624593",
    "name": "Keycap ASCII fish",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/kail_designs/status/2115435415855624593",
    "source": "link-only",
    "focus": {
      "zh": "用键帽字符拼出的鱼在深色背景里游动",
      "en": "Fish built from keycap-style characters swimming on a dark background"
    },
    "application": {
      "zh": "技术品牌的首屏背景或氛围动画",
      "en": "Hero backgrounds or ambient animation for a technical brand"
    },
    "publisher": "Kailash (@kail_designs)",
    "kind": "social-post",
    "designer": "Kailash",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/s2zrpka-keycap-ascii-fish",
    "post": {
      "id": "2115435415855624593",
      "author": "Kailash",
      "handle": "kail_designs",
      "date": "2026-10-28",
      "lang": "en",
      "text": "Keycap Ascii experiment",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-nickbakeddesign-846645",
    "name": "Agentic Data Company door",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/nickbakeddesign/status/2115130404134846645",
    "source": "link-only",
    "focus": {
      "zh": "手绘门打开，露出写着 HUMAN AI 的蓝色字符墙，把口号直接演出来",
      "en": "A hand-drawn door opens onto a blue wall of characters reading HUMAN AI, acting out the tagline"
    },
    "application": {
      "zh": "AI 公司品牌片头或首屏，用一个比喻讲清主张",
      "en": "A brand intro or hero for an AI company that makes the claim through one metaphor"
    },
    "publisher": "Nick (@nickbakeddesign)",
    "kind": "social-post",
    "designer": null,
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/x35tdwz-agentic-data-company-branding",
    "post": {
      "id": "2115130404134846645",
      "author": "Nick",
      "handle": "nickbakeddesign",
      "date": "2026-10-27",
      "lang": "en",
      "text": "4th one in this series!\n\nThe Agentic Data Company by @CVestergaard_ & @matiasdrejer YC F26",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-adieldesign-146825",
    "name": "DESSN logo explorations",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/adieldesign/status/2114935728912146825",
    "source": "link-only",
    "focus": {
      "zh": "外框和字标固定，内部图形和底色轮换，形成一组可以扩展的标志",
      "en": "The frame and wordmark stay fixed while the inner symbol and paper colour rotate, giving an extensible set of marks"
    },
    "application": {
      "zh": "有多个子品牌、系列或活动需要同一个标志家族时",
      "en": "When sub-brands, series or events need one family of marks"
    },
    "publisher": "Adiel (@adieldesign)",
    "kind": "social-post",
    "designer": "Adiel",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/sknzklq-dessn-logo-explorations",
    "post": {
      "id": "2114935728912146825",
      "author": "Adiel",
      "handle": "adieldesign",
      "date": "2026-10-27",
      "lang": "zxx",
      "text": "",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-apostraphi-935683",
    "name": "Infinite scroll roll",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/apostraphi/status/2114914886689935683",
    "source": "link-only",
    "focus": {
      "zh": "一长串照片像纸卷一样从卷筒展开，用实物比喻表现“无限”",
      "en": "A long run of photos unspools like a paper roll, a physical metaphor for infinite"
    },
    "application": {
      "zh": "相册、动态流的加载或品牌动画",
      "en": "Loading or brand animation for galleries and feeds"
    },
    "publisher": "Phi Hoang (@apostraphi)",
    "kind": "social-post",
    "designer": "Phi Hoang",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/bky6wkw-infinite-scroll-3d-concept",
    "post": {
      "id": "2114914886689935683",
      "author": "Phi Hoang",
      "handle": "apostraphi",
      "date": "2026-10-27",
      "lang": "en",
      "text": "infinite scroll",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-wheresryan22-846116",
    "name": "Key switch exploded view",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/wheresryan22/status/2114881666023846116",
    "source": "link-only",
    "focus": {
      "zh": "机械键轴的分解图：悬停高亮零件，点开看说明和尺寸参数",
      "en": "An exploded view of a key switch: hover highlights a part, clicking opens its description and measurements"
    },
    "application": {
      "zh": "产品说明、硬件文档或教学页里的零件讲解",
      "en": "Explaining parts in product pages, hardware docs or teaching material"
    },
    "publisher": "R (@wheresryan22)",
    "kind": "social-post",
    "designer": "R",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/2ta73xt-mechanical-key-switch-anatomy",
    "post": {
      "id": "2114881666023846116",
      "author": "R",
      "handle": "wheresryan22",
      "date": "2026-10-27",
      "lang": "en",
      "text": "Been building a way to make exploded views of everyday objects for Anatomy. \n\nYou could already make these before, but it took forever. Now it’s way easier to reproduce, and it’s turning out pretty cool.",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-okazz_-819528",
    "name": "Ellipse sphere",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/okazz_/status/2114730656135819528",
    "source": "link-only",
    "focus": {
      "zh": "几百个彩色椭圆组成一个旋转的球体",
      "en": "Hundreds of coloured ellipses forming a rotating sphere"
    },
    "application": {
      "zh": "首屏或空白区域的生成式视觉",
      "en": "Generative visuals for heroes or empty areas"
    },
    "publisher": "おかず / Okazz (@okazz_)",
    "kind": "social-post",
    "designer": "おかず / Okazz",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/ge0x6yq-orbiting-ellipse-sphere",
    "post": {
      "id": "2114730656135819528",
      "author": "おかず / Okazz",
      "handle": "okazz_",
      "date": "2026-10-26",
      "lang": "zxx",
      "text": "",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-willking-916242",
    "name": "Internet Improvement Dept",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/willking/status/2114736247683916242",
    "source": "link-only",
    "focus": {
      "zh": "Cloudflare 内部项目的识别：圆形徽章字、像素图标、警戒带和工牌",
      "en": "Identity for a Cloudflare internal programme: circular badge type, pixel icons, caution tape and a lanyard badge"
    },
    "application": {
      "zh": "内部项目、活动或团队的品牌和周边",
      "en": "Branding and merch for an internal programme, event or team"
    },
    "publisher": "Will King (@willking)",
    "kind": "social-post",
    "designer": "Will King",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/a2iyh8h-internet-improvement-dept",
    "post": {
      "id": "2114736247683916242",
      "author": "Will King",
      "handle": "willking",
      "date": "2026-10-26",
      "lang": "en",
      "text": "Day 1 → Internet Improvement Dept",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-oiharshit-299668",
    "name": "Loading cat",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/oiharshit/status/2114696899320299668",
    "source": "link-only",
    "focus": {
      "zh": "加载时一只 3D 小猫转圈追自己的尾巴，配一句“正在追你的文件”",
      "en": "While loading, a 3D cat chases its own tail beside the line \"Chasing down your files\""
    },
    "application": {
      "zh": "等待状态：用角色和一句话降低等待的焦虑",
      "en": "Waiting states that ease the wait with a character and one line of copy"
    },
    "publisher": "Harshit (@oiharshit)",
    "kind": "social-post",
    "designer": "Harshit",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/co36vwe-playful-loading-screens",
    "post": {
      "id": "2114696899320299668",
      "author": "Harshit",
      "handle": "oiharshit",
      "date": "2026-10-26",
      "lang": "en",
      "text": "Loading screens",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-guillaumebth-529282",
    "name": "Portfolio with walking avatar",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/guillaumebth/status/2114724734797529282",
    "source": "link-only",
    "focus": {
      "zh": "作品集里一个 3D 自己沿着横排作品走过，可切深浅色",
      "en": "A portfolio where a 3D avatar of the author walks past a row of projects, with a light/dark switch"
    },
    "application": {
      "zh": "个人作品集首页",
      "en": "A personal portfolio home page"
    },
    "publisher": "Guillaume (@guillaumebth)",
    "kind": "social-post",
    "designer": "Guillaume",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/hdhkn18-portfolio-with-walking-avatar",
    "post": {
      "id": "2114724734797529282",
      "author": "Guillaume",
      "handle": "guillaumebth",
      "date": "2026-10-26",
      "lang": "en",
      "text": "Folio update 🏴 My 3D avatar now walks past my explorations. https://t.co/ZEWfhcVFt8",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-cabralorenzo-081629",
    "name": "Crumpled receipt",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/cabralorenzo/status/2114427621434081629",
    "source": "link-only",
    "focus": {
      "zh": "纸团点开是一张小票，再揉回去扔进垃圾桶",
      "en": "A paper ball opens into a receipt, then crumples back and lands in a bin"
    },
    "application": {
      "zh": "删除、归档、清空这类操作的实物化反馈",
      "en": "Physical feedback for delete, archive or clear actions"
    },
    "publisher": "Lorenzo Cabra (@cabralorenzo)",
    "kind": "social-post",
    "designer": "Lorenzo Cabra",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/7h73fxn-crumpled-receipt-component",
    "post": {
      "id": "2114427621434081629",
      "author": "Lorenzo Cabra",
      "handle": "cabralorenzo",
      "date": "2026-10-25",
      "lang": "en",
      "text": "Crumpled Receipt Interactive Component.    \n\n https://t.co/csJz2YLBAa",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-cabralorenzo-012387",
    "name": "Dust delete",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/cabralorenzo/status/2117331669376012387",
    "source": "link-only",
    "focus": {
      "zh": "点插画卡片角上的垃圾桶，画面碎成彩色颗粒被吸走，下一张随即补上",
      "en": "Tap the bin on an illustration card and it breaks into colored dust that is swept away, then the next card takes its place"
    },
    "application": {
      "zh": "删除图片、卡片或草稿时，让删除过程看得见，又不打断浏览",
      "en": "Deleting images, cards or drafts so the removal is visible without breaking the flow"
    },
    "publisher": "Lorenzo Cabra (@cabralorenzo)",
    "kind": "social-post",
    "designer": "Lorenzo Cabra",
    "checkedAt": "2026-11-03",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2117331669376012387",
      "author": "Lorenzo Cabra",
      "handle": "cabralorenzo",
      "date": "2026-11-02",
      "lang": "en",
      "text": "Dust Delete Interactive Component https://t.co/csJz2YL3KC",
      "hasMedia": true
    },
    "addedAt": "2026-11-03T20:20:18+08:00"
  },
  {
    "id": "x-spottedinprod-722437",
    "name": "Grok Bot upsell sheet",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/spottedinprod/status/2113814891475722437",
    "source": "link-only",
    "focus": {
      "zh": "聊天列表上弹出的推广面板：一群彩色小角色弹跳，配标题和一个按钮",
      "en": "A promo sheet over the chat list: a crowd of colourful characters bounce above a title and one button"
    },
    "application": {
      "zh": "新功能推广面板；也可作为“推销过度”的反例来讨论",
      "en": "Feature promotion sheets, or as a discussion case for over-selling"
    },
    "publisher": "SIP (@spottedinprod)",
    "kind": "social-post",
    "designer": null,
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/jwd5fyq-grok-bot-upsell-sheet",
    "post": {
      "id": "2113814891475722437",
      "author": "SIP",
      "handle": "spottedinprod",
      "date": "2026-10-24",
      "lang": "en",
      "text": "grok bot · aggressive upselling\nby @bot",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-samdape-374388",
    "name": "Doodle check-in",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/samdape/status/2113665319877374388",
    "source": "link-only",
    "focus": {
      "zh": "“今天感觉如何”用画一笔代替选项，可换颜色、撤销、回放",
      "en": "\"How are you feeling today?\" answered by drawing instead of choosing, with colours, undo and replay"
    },
    "application": {
      "zh": "日记、情绪记录、打卡类应用的输入方式",
      "en": "Input for journaling, mood or check-in apps"
    },
    "publisher": "sam (@samdape)",
    "kind": "social-post",
    "designer": "sam",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/6xh77zq-doodle-app-icon-maker",
    "post": {
      "id": "2113665319877374388",
      "author": "sam",
      "handle": "samdape",
      "date": "2026-10-23",
      "lang": "en",
      "text": "One Year 2.0 🖍️",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-val_soonafter-171837",
    "name": "Liquid button",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/val_soonafter/status/2113254105238171837",
    "source": "link-only",
    "focus": {
      "zh": "按钮悬停时像液体一样被光标拉动变形，带渐变光晕",
      "en": "On hover the button stretches toward the cursor like liquid, with a gradient glow"
    },
    "application": {
      "zh": "首屏主按钮的悬停反馈",
      "en": "Hover feedback for a hero's primary button"
    },
    "publisher": "Val Guerra (@val_soonafter)",
    "kind": "social-post",
    "designer": "Val Guerra",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/pd1kyjp-liquid-button-hover-effect",
    "post": {
      "id": "2113254105238171837",
      "author": "Val Guerra",
      "handle": "val_soonafter",
      "date": "2026-10-22",
      "lang": "en",
      "text": "Book a liquid call",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-kushsolitary-495682",
    "name": "Look-away orb",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/kushsolitary/status/2113254488790495682",
    "source": "link-only",
    "focus": {
      "zh": "桌面上升起一个玻璃质感的球和箭头，提醒把视线移开休息",
      "en": "A glassy orb and arrow rise on the desktop to remind you to look away and rest"
    },
    "application": {
      "zh": "系统级提醒、健康提示这类轻打扰的浮层",
      "en": "Light-touch overlays for system reminders or health prompts"
    },
    "publisher": "kush (@kushsolitary)",
    "kind": "social-post",
    "designer": "kush",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/sf6nnvx-macos-lookaway-orb-interaction",
    "post": {
      "id": "2113254488790495682",
      "author": "kush",
      "handle": "kushsolitary",
      "date": "2026-10-22",
      "lang": "en",
      "text": "lookaway + siri orb + apple music ripples",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-quantapar-756046",
    "name": "Earth timeline",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/quantapar/status/2113562786265756046",
    "source": "link-only",
    "focus": {
      "zh": "一个 3D 地球配刻度条，从 46 亿年前拖到今天，每段有一句说明",
      "en": "A 3D Earth with a tick scrubber from 4.6 billion years ago to today, one line of caption per stage"
    },
    "application": {
      "zh": "用一个对象加时间轴讲长时间跨度的变化",
      "en": "Telling change over a long span with one object and a timeline"
    },
    "publisher": "manu (@quantapar)",
    "kind": "social-post",
    "designer": "manu",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/l9294qq-earth-timeline",
    "post": {
      "id": "2113562786265756046",
      "author": "manu",
      "handle": "quantapar",
      "date": "2026-10-23",
      "lang": "en",
      "text": "/earth-timeline 🌎",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-michaelfilipiuk-855524",
    "name": "Sidebar cleanup",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/MichaelFilipiuk/status/2113239967006855524",
    "source": "link-only",
    "focus": {
      "zh": "侧边栏线框下方按问题类型计数（圆角、对齐、间距、尺寸、分隔），逐类修掉",
      "en": "Under a sidebar wireframe, problems are counted by type (radius, alignment, spacing, sizes, dividers) and fixed one type at a time"
    },
    "application": {
      "zh": "设计走查：把“乱”拆成可以数的问题逐项修",
      "en": "Design QA that turns \"messy\" into countable problems fixed one by one"
    },
    "publisher": "Michael · Design Partner (@MichaelFilipiuk)",
    "kind": "social-post",
    "designer": "Michael · Design Partner",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/3w11htw-sidebar-design-audit",
    "post": {
      "id": "2113239967006855524",
      "author": "Michael · Design Partner",
      "handle": "MichaelFilipiuk",
      "date": "2026-10-22",
      "lang": "en",
      "text": "Cleaning up a slop sidebar",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-samstooff-279899",
    "name": "Olivir identity",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/samstooff/status/2112879824553279899",
    "source": "link-only",
    "focus": {
      "zh": "由圆润块面拼成的奔跑人形标志，配胶片照片、撕纸肌理和拼贴",
      "en": "A running-figure mark built from rounded blobs, paired with film photography, torn-paper texture and collage"
    },
    "application": {
      "zh": "需要温度和手作感的品牌识别",
      "en": "Brand identities that need warmth and a handmade feel"
    },
    "publisher": "Sam Stoof (@samstooff)",
    "kind": "social-post",
    "designer": "Sam Stoof",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/s1mwe7x-olivir-brand-identity",
    "post": {
      "id": "2112879824553279899",
      "author": "Sam Stoof",
      "handle": "samstooff",
      "date": "2026-10-21",
      "lang": "zxx",
      "text": "",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-benjitaylor-585048",
    "name": "Deck from chat",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/benjitaylor/status/2112986857474585048",
    "source": "link-only",
    "focus": {
      "zh": "在聊天里要一份演示稿，回复是一个文件，展开后铺成一墙幻灯片预览",
      "en": "Asking for a deck in chat returns a file that spreads into a wall of slide previews"
    },
    "application": {
      "zh": "AI 生成文件时怎样在对话里展示结果",
      "en": "Showing AI-generated files as results inside a conversation"
    },
    "publisher": "Benji Taylor (@benjitaylor)",
    "kind": "social-post",
    "designer": null,
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/shqu5nd-ai-brand-bot-deck-generation",
    "post": {
      "id": "2112986857474585048",
      "author": "Benji Taylor",
      "handle": "benjitaylor",
      "date": "2026-10-21",
      "lang": "en",
      "text": "We gave the whole team a Grok Bot that knows our brand. Now anyone can make a great deck in seconds, and I don't have to worry if someone is using the wrong font.",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-aleksksaa-344552",
    "name": "Buttons with feelings",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/aleksksaa/status/2112919472533344552",
    "source": "link-only",
    "focus": {
      "zh": "“已复制、已发送、已保存”这类状态按钮带一个会变表情的小脸",
      "en": "Status buttons such as Copied, Sent and Saved carry a small face whose expression changes"
    },
    "application": {
      "zh": "操作成功后的确认反馈",
      "en": "Confirmation feedback after an action succeeds"
    },
    "publisher": "Sasha ༊·˚ (@aleksksaa)",
    "kind": "social-post",
    "designer": "Sasha ༊·˚",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/ql4epvx-buttons-with-feelings",
    "post": {
      "id": "2112919472533344552",
      "author": "Sasha ༊·˚",
      "handle": "aleksksaa",
      "date": "2026-10-21",
      "lang": "en",
      "text": "buttons with feelings ˙ᵕ˙",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-buildwithsid-388249",
    "name": "Black hole text",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/buildwithsid/status/2112492064336388249",
    "source": "link-only",
    "focus": {
      "zh": "整页文字被中间的黑洞弯曲、拉扯，像引力透镜",
      "en": "A page of text bent and pulled by a black hole in the middle, like a gravitational lens"
    },
    "application": {
      "zh": "编辑类网站或首屏的文字特效",
      "en": "Type effects for editorial sites or heroes"
    },
    "publisher": "siddharth (@buildwithsid)",
    "kind": "social-post",
    "designer": "siddharth",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/77bdpts-black-hole-typography",
    "post": {
      "id": "2112492064336388249",
      "author": "siddharth",
      "handle": "buildwithsid",
      "date": "2026-10-20",
      "lang": "en",
      "text": "black hole.mp4",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-24qwapp-741468",
    "name": "Core Pack widgets",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/24QWapp/status/2112507370496741468",
    "source": "link-only",
    "focus": {
      "zh": "把一包小组件做成可以撕开的卡包，带限量编号和价格",
      "en": "A bundle of widgets sold as a pack you tear open, with a limited serial count and price"
    },
    "application": {
      "zh": "应用内售卖内容包、贴纸包、主题包",
      "en": "Selling content, sticker or theme packs inside an app"
    },
    "publisher": "24:QW ✧ cute widget app (@24QWapp)",
    "kind": "social-post",
    "designer": "24:QW ✧ cute widget app",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/gtvrrld-core-pack-widget-store",
    "post": {
      "id": "2112507370496741468",
      "author": "24:QW ✧ cute widget app",
      "handle": "24QWapp",
      "date": "2026-10-20",
      "lang": "en",
      "text": "🚧 wip core pack",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-notjignes-942538",
    "name": "Illustrated aerial maps",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/notjignes/status/2113958988949942538",
    "source": "link-only",
    "focus": {
      "zh": "手绘风的俯瞰地图，小飞机掠过稻田和樱花，下面标地点、季节和经纬度",
      "en": "Illustrated aerial maps where a small plane passes paddies and blossom, captioned with place, season and coordinates"
    },
    "application": {
      "zh": "旅行、地点或季节主题的叙事页",
      "en": "Story pages about travel, places or seasons"
    },
    "publisher": "Vignesh (@notjignes)",
    "kind": "social-post",
    "designer": "Vignesh",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/3thyap5-illustrated-aerial-world-maps",
    "post": {
      "id": "2113958988949942538",
      "author": "Vignesh",
      "handle": "notjignes",
      "date": "2026-10-24",
      "lang": "zxx",
      "text": "🌏✈️",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T11:41:08+08:00"
  },
  {
    "id": "x-visualatelier8-893561",
    "name": "Bloom",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/visualatelier8/status/2113989522723893561",
    "source": "link-only",
    "focus": {
      "zh": "柔和渐变材质的 3D 花朵在浅色底上轻轻摆动",
      "en": "A soft gradient-material 3D flower swaying gently on a pale ground"
    },
    "application": {
      "zh": "需要安静氛围的首屏装饰或品牌片段",
      "en": "Quiet hero ornaments or brand moments"
    },
    "publisher": "Visual Atelier 8 (@visualatelier8)",
    "kind": "social-post",
    "designer": null,
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/7bqklue-bloom",
    "post": {
      "id": "2113989522723893561",
      "author": "Visual Atelier 8",
      "handle": "visualatelier8",
      "date": "2026-10-24",
      "lang": "en",
      "text": "‘Bloom’ by Teknosis\n\n#cinema4d #motion #digitalart #gradient",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-yashisinghh-180619",
    "name": "Dot simulation visuals",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/yashisinghh/status/2113540944704180619",
    "source": "link-only",
    "focus": {
      "zh": "点阵组成的分叉形态，一段白光沿着分支流动",
      "en": "A branching form drawn in dots, with a white pulse travelling along the branches"
    },
    "application": {
      "zh": "AI、计算或网络类产品表现“正在处理”的视觉",
      "en": "Showing \"processing\" for AI, compute or network products"
    },
    "publisher": "Yashi Singh (@yashisinghh)",
    "kind": "social-post",
    "designer": "Yashi Singh",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/r4nkk3e-ai-simulation-dot-visuals",
    "post": {
      "id": "2113540944704180619",
      "author": "Yashi Singh",
      "handle": "yashisinghh",
      "date": "2026-10-23",
      "lang": "en",
      "text": "concept visuals for ai simulation and computing",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-jckhlry-859376",
    "name": "Art Input shapes",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/JCKHLRY/status/2113314443358859376",
    "source": "link-only",
    "focus": {
      "zh": "圆环、立方体、四棱锥共用一套流动渐变材质，彼此切换",
      "en": "A torus, cube and pyramid share one flowing gradient material and turn into each other"
    },
    "application": {
      "zh": "品牌 3D 资产：用同一种材质串起一组形状",
      "en": "Brand 3D assets tied together by one material"
    },
    "publisher": "JACKⒿ (@JCKHLRY)",
    "kind": "social-post",
    "designer": "JACKⒿ",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/sov8eea-art-input-shape-studies",
    "post": {
      "id": "2113314443358859376",
      "author": "JACKⒿ",
      "handle": "JCKHLRY",
      "date": "2026-10-22",
      "lang": "en",
      "text": "Playing around with the Art Input shapes 👁️",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-blak3shao-602888",
    "name": "Riso rabbit hole",
    "category": "practice",
    "tag": "Motion",
    "ai": true,
    "url": "https://x.com/blak3shao/status/2113324127658602888",
    "source": "link-only",
    "focus": {
      "zh": "孔版印刷质感的迷幻动画：网点、错版和单色蓝在几种图案间切换",
      "en": "A psychedelic animation with risograph texture: halftone, misregistration and spot blue across several motifs"
    },
    "application": {
      "zh": "音乐、活动海报或品牌片的印刷质感动画",
      "en": "Print-textured animation for music, event posters or brand films"
    },
    "publisher": "Blake Shao (@blak3shao)",
    "kind": "social-post",
    "designer": "Blake Shao",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/fw9lnh3-x-com",
    "post": {
      "id": "2113324127658602888",
      "author": "Blake Shao",
      "handle": "blak3shao",
      "date": "2026-10-22",
      "lang": "en",
      "text": "trying to emulate riso with opus5.5 led me down a rabbit hole...\n\nthe fun of animating with agents is almost never the one-shot. it’s having a skeleton you can experiment infinite textures and ideas on",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-jamesm-388873",
    "name": "Animated icon set",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/jamesm/status/2113224126991388873",
    "source": "link-only",
    "focus": {
      "zh": "一整套线性图标，每个都有自己的小动画",
      "en": "A full set of line icons, each with its own small animation"
    },
    "application": {
      "zh": "产品界面里图标的悬停或状态动效",
      "en": "Hover or state animation for interface icons"
    },
    "publisher": "James McDonald (@jamesm)",
    "kind": "social-post",
    "designer": "James McDonald",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/3ak7kef-animated-ui-icon-set",
    "post": {
      "id": "2113224126991388873",
      "author": "James McDonald",
      "handle": "jamesm",
      "date": "2026-10-22",
      "lang": "en",
      "text": "Probably a little overkill for where these will live in the new UI, but a delightful experience when it all comes together. 🌚",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-rickyretouch-841352",
    "name": "Sphere clusters",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/rickyretouch/status/2113035998405841352",
    "source": "link-only",
    "focus": {
      "zh": "一团柔软的小球在团内翻滚、换位，配色只用蓝绿",
      "en": "A cluster of soft balls tumbling and trading places, in blues and greens only"
    },
    "application": {
      "zh": "首屏或加载区域的生成式视觉",
      "en": "Generative visuals for heroes or loading areas"
    },
    "publisher": "Ricky Retouch (@rickyretouch)",
    "kind": "social-post",
    "designer": "Ricky Retouch",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/muudyly-animated-sphere-clusters",
    "post": {
      "id": "2113035998405841352",
      "author": "Ricky Retouch",
      "handle": "rickyretouch",
      "date": "2026-10-21",
      "lang": "zxx",
      "text": "",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-shedsgns-208264",
    "name": "Platinum card layers",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/shedsgns/status/2112973721011208264",
    "source": "link-only",
    "focus": {
      "zh": "把金属银行卡拆成底色、拉丝、光泽、内高光几层，再合回去",
      "en": "A metal bank card pulled apart into base, brushed texture, sheen and inner highlight, then put back together"
    },
    "application": {
      "zh": "讲清楚拟物材质是怎么叠出来的；设计系统文档",
      "en": "Explaining how a realistic material is layered; design-system docs"
    },
    "publisher": "Juliette (@shedsgns)",
    "kind": "social-post",
    "designer": "Juliette",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/r7lof7q-platinum-card-layer-breakdown",
    "post": {
      "id": "2112973721011208264",
      "author": "Juliette",
      "handle": "shedsgns",
      "date": "2026-10-21",
      "lang": "en",
      "text": "Pulled a platinum card apart to see what actually makes it feel premium: 6 layers, most of them under 10% opacity",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-poetengineer__-298550",
    "name": "Dream words",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/poetengineer__/status/2112743091585298550",
    "source": "link-only",
    "focus": {
      "zh": "线框床上的人在睡，月亮里落下日文字，铺满床和地面",
      "en": "A wireframe sleeper in bed while Japanese characters pour from the moon over the bed and floor"
    },
    "application": {
      "zh": "诗歌、文学或编辑类网站的文字动画",
      "en": "Text animation for poetry, literature or editorial sites"
    },
    "publisher": "Kat ⊷ the Poet Engineer (@poetengineer__)",
    "kind": "social-post",
    "designer": "Kat ⊷ the Poet Engineer",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/o7veq43-dream-words-motion-loop",
    "post": {
      "id": "2112743091585298550",
      "author": "Kat ⊷ the Poet Engineer",
      "handle": "poetengineer__",
      "date": "2026-10-21",
      "lang": "zxx",
      "text": "🌜",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-kraigdesigns-124137",
    "name": "Strata micrographics",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/kraigdesigns/status/2102342319102124137",
    "source": "link-only",
    "focus": {
      "zh": "安全品牌的小型版式模块：彩色条纹、等宽小字、图标和条码",
      "en": "Small layout modules for a security brand: colour stripes, mono text, icons and barcodes"
    },
    "application": {
      "zh": "技术品牌的细节层：标签、页脚、证书类元素",
      "en": "The detail layer of a tech brand: labels, footers, certificate-like elements"
    },
    "publisher": "KraiG (@kraigdesigns)",
    "kind": "social-post",
    "designer": "KraiG",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/nzug47f-strata-brand-micrographics",
    "post": {
      "id": "2102342319102124137",
      "author": "KraiG",
      "handle": "kraigdesigns",
      "date": "2026-09-22",
      "lang": "en",
      "text": "Some micrographics from recent brand work for Strata.",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-marinaanddesign-803975",
    "name": "ElevenLabs identity",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/marinaanddesign/status/2112581175415803975",
    "source": "link-only",
    "focus": {
      "zh": "“II”标志和字标用在贴纸、T 恤、名片、站台广告和活动布景上",
      "en": "The \"II\" mark and wordmark applied to stickers, tees, cards, station posters and event banners"
    },
    "application": {
      "zh": "检查一套识别在实物和环境里是否成立",
      "en": "Checking that an identity holds up on objects and in places"
    },
    "publisher": "Marina Kondratenko (@marinaanddesign)",
    "kind": "social-post",
    "designer": "Marina Kondratenko",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/p35y20j-elevenlabs-brand-identity",
    "post": {
      "id": "2112581175415803975",
      "author": "Marina Kondratenko",
      "handle": "marinaanddesign",
      "date": "2026-10-20",
      "lang": "en",
      "text": "Cooking some updates on the @ElevenLabs brand with @dariaiareshko and @victoiredouy\nSoon 👀",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-jakubantalik-087424",
    "name": "Magnetic UI",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/Jakubantalik/status/2112572046505087424",
    "source": "link-only",
    "focus": {
      "zh": "帖子说明页面用手机磁力计感知磁铁靠近并做出反应；从截帧看反应很细微",
      "en": "Per the post, the page reads the phone's magnetometer and reacts as a magnet approaches; in the frames the reaction is subtle"
    },
    "application": {
      "zh": "用设备传感器做的实验性交互",
      "en": "Experimental interaction driven by device sensors"
    },
    "publisher": "Jakub Antalik (@Jakubantalik)",
    "kind": "social-post",
    "designer": "Jakub Antalik",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/vfgog12-magnetic-ui-web-interaction",
    "post": {
      "id": "2112572046505087424",
      "author": "Jakub Antalik",
      "handle": "Jakubantalik",
      "date": "2026-10-20",
      "lang": "en",
      "text": "Made the live Libraries website react when a magnet is nearby.",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-prekesh-025951",
    "name": "Portfolio of objects",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/prekesh/status/2109617342846025951",
    "source": "link-only",
    "focus": {
      "zh": "作品集做成一墙 3D 小物件，点一个放大成作品本身",
      "en": "A portfolio as a wall of small 3D objects; clicking one enlarges it into the work"
    },
    "application": {
      "zh": "个人作品集：把项目变成可收集的物件",
      "en": "Personal portfolios that turn projects into collectible objects"
    },
    "publisher": "prekesh ◡̈ (@prekesh)",
    "kind": "social-post",
    "designer": "prekesh ◡̈",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/cv7a3zm-prekesh-chavda-portfolio",
    "post": {
      "id": "2109617342846025951",
      "author": "prekesh ◡̈",
      "handle": "prekesh",
      "date": "2026-10-12",
      "lang": "en",
      "text": "after several years... i have a new portfolio 👀",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-mschwaibold-494746",
    "name": "Procedural grass",
    "category": "practice",
    "tag": "Interaction",
    "ai": true,
    "url": "https://x.com/MSchwaibold/status/2112573858754494746",
    "source": "link-only",
    "focus": {
      "zh": "手机上生成逼真的草地纹理，左右滑动切换不同的草",
      "en": "Realistic procedural grass on a phone, swiping between kinds of grass"
    },
    "application": {
      "zh": "生成式纹理、壁纸或背景工具",
      "en": "Generative texture, wallpaper or background tools"
    },
    "publisher": "Marvin Schwaibold (@MSchwaibold)",
    "kind": "social-post",
    "designer": "Marvin Schwaibold",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/3v0fr0t-procedural-grass-shader",
    "post": {
      "id": "2112573858754494746",
      "author": "Marvin Schwaibold",
      "handle": "MSchwaibold",
      "date": "2026-10-20",
      "lang": "en",
      "text": "Had fun teaching AI how to make grass look real using procedural shaders.",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-heysatya_-378573",
    "name": "Step tracker",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/heysatya_/status/2109536310973378573",
    "source": "link-only",
    "focus": {
      "zh": "步数从 0 滚到 19,538，弧形进度条同步填满，再弹出距离和热量",
      "en": "Steps roll from 0 to 19,538 as an arc fills, then distance and calories pop in"
    },
    "application": {
      "zh": "健康和数据类应用的数字揭示",
      "en": "Number reveals in health and data apps"
    },
    "publisher": "Satya (@heysatya_)",
    "kind": "social-post",
    "designer": "Satya",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/6frflao-step-tracker-app-ui",
    "post": {
      "id": "2109536310973378573",
      "author": "Satya",
      "handle": "heysatya_",
      "date": "2026-10-12",
      "lang": "en",
      "text": "cooking something 👀",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-dsgn_aleksei-418250",
    "name": "Krea Agent onboarding",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/dsgn_aleksei/status/2112558512362418250",
    "source": "link-only",
    "focus": {
      "zh": "新手引导弹窗分三步（欢迎、连接工具、上传素材），背后是虚化的作品墙",
      "en": "A three-step onboarding modal (welcome, connect tools, upload assets) over a blurred wall of work"
    },
    "application": {
      "zh": "创作类 AI 工具的首次使用引导",
      "en": "First-run onboarding for creative AI tools"
    },
    "publisher": "Aleksei Larionov (@dsgn_aleksei)",
    "kind": "social-post",
    "designer": null,
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/t865vsj-krea-agent-onboarding",
    "post": {
      "id": "2112558512362418250",
      "author": "Aleksei Larionov",
      "handle": "dsgn_aleksei",
      "date": "2026-10-20",
      "lang": "zxx",
      "text": "@darylginn",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-fallengrey-891751",
    "name": "Fallengrey studio site",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/fallengrey/status/2112514564952891751",
    "source": "link-only",
    "focus": {
      "zh": "作品缩略图组成旋转的圆环，再摊平成一排，项目页是情绪板",
      "en": "Project thumbnails form a rotating ring, then flatten into a row; project pages are moodboards"
    },
    "application": {
      "zh": "设计工作室官网的作品浏览",
      "en": "Browsing work on a design studio site"
    },
    "publisher": "fallen ⊕ (@fallengrey)",
    "kind": "social-post",
    "designer": "fallen ⊕",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/3lhe3e6-fallengrey-studio-website",
    "post": {
      "id": "2112514564952891751",
      "author": "fallen ⊕",
      "handle": "fallengrey",
      "date": "2026-10-20",
      "lang": "en",
      "text": "we back and better\n\nspent the last few weeks updating my design studio website and it's finally here",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-xrarchitect-541962",
    "name": "Splat portals",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/XRarchitect/status/2112207444101541962",
    "source": "link-only",
    "focus": {
      "zh": "穿过一个个传送门在不同的高斯泼溅 3D 场景之间跳转",
      "en": "Jumping through portals between gaussian-splat 3D scenes"
    },
    "application": {
      "zh": "沉浸式网页里场景之间的转场",
      "en": "Scene transitions in immersive web pages"
    },
    "publisher": "Ian Curtis (@XRarchitect)",
    "kind": "social-post",
    "designer": "Ian Curtis",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/a75z6ja-gaussian-splat-portal-jumping",
    "post": {
      "id": "2112207444101541962",
      "author": "Ian Curtis",
      "handle": "XRarchitect",
      "date": "2026-10-19",
      "lang": "en",
      "text": "Portal jumping through gaussian splat worlds with WebGPU. real time. sound on.",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-polar_sh-195565",
    "name": "Agent-first billing guide",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/polar_sh/status/2112520117435195565",
    "source": "link-only",
    "focus": {
      "zh": "产品指南首页：标志逐笔构造，下面十个主题卡片各带一个会动的线条小图",
      "en": "A product guide's front page: the logo builds stroke by stroke above ten topic cards, each with a small animated line diagram"
    },
    "application": {
      "zh": "技术产品的说明页或文档目录",
      "en": "Explainer pages or doc indexes for technical products"
    },
    "publisher": "Polar (@polar_sh)",
    "kind": "social-post",
    "designer": null,
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/lzxaebw-agent-first-billing-landing-page",
    "post": {
      "id": "2112520117435195565",
      "author": "Polar",
      "handle": "polar_sh",
      "date": "2026-10-20",
      "lang": "en",
      "text": "billing for agentic workflows ✨\n\nwe're building the most ambitious metering & billing engine for AI software.\n\na technical deepdive →",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-gabriell_lab-488501",
    "name": "Hanging gallery",
    "category": "practice",
    "tag": "Interaction",
    "ai": true,
    "url": "https://x.com/gabriell_lab/status/2112520073378488501",
    "source": "link-only",
    "focus": {
      "zh": "一排挂在横杆上的画框，转过来露出名画和作者年份",
      "en": "A row of frames hanging from a rail that turn to reveal a painting with its artist and year"
    },
    "application": {
      "zh": "藏品、作品或卡片集的浏览方式",
      "en": "Browsing collections, works or card sets"
    },
    "publisher": "Gabriel (@gabriell_lab)",
    "kind": "social-post",
    "designer": "Gabriel",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/0249i0p-art-gallery-flip-cards",
    "post": {
      "id": "2112520073378488501",
      "author": "Gabriel",
      "handle": "gabriell_lab",
      "date": "2026-10-20",
      "lang": "en",
      "text": "Made this with Claude Opus 5.5. A gallery where every piece flips to reveal the artwork on hover.",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-oliverhamrin-965965",
    "name": "First of Kind season 3",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/oliverhamrin/status/2112253989982965965",
    "source": "link-only",
    "focus": {
      "zh": "同一节目的海报系列：手写标题固定，照片处理和图形每张不同",
      "en": "A poster series for one show: the handwritten title stays, the photo treatment and graphics change each time"
    },
    "application": {
      "zh": "系列内容的封面系统",
      "en": "Cover systems for serial content"
    },
    "publisher": "Oliver (@oliverhamrin)",
    "kind": "social-post",
    "designer": "Oliver",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/9nil9bs-first-of-kind-s3-identity",
    "post": {
      "id": "2112253989982965965",
      "author": "Oliver",
      "handle": "oliverhamrin",
      "date": "2026-10-19",
      "lang": "en",
      "text": "Me and @haris_chc had so much fun working on the visual identity for @firstofkind season 3.\n\nHere's a bunch of drafts from the exploration phase:",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-raminnasibov-596460",
    "name": "Dachshund password meter",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/RaminNasibov/status/2111194691303596460",
    "source": "link-only",
    "focus": {
      "zh": "密码越长，腊肠狗身体越长，配一句毒舌评价",
      "en": "The longer the password, the longer the dachshund, with a cheeky line of feedback"
    },
    "application": {
      "zh": "密码强度、进度这类反馈",
      "en": "Feedback for password strength or progress"
    },
    "publisher": "Ramin Nasibov (@RaminNasibov)",
    "kind": "social-post",
    "designer": "Ramin Nasibov",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/40g4zdp-dachshund-password-strength",
    "post": {
      "id": "2111194691303596460",
      "author": "Ramin Nasibov",
      "handle": "RaminNasibov",
      "date": "2026-10-16",
      "lang": "zxx",
      "text": "🌭",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-withanimationui-849625",
    "name": "Action wheel",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/withAnimationUI/status/2110643020890849625",
    "source": "link-only",
    "focus": {
      "zh": "加号展开成一圈快捷操作，带模糊淡入淡出",
      "en": "A plus button opens a ring of quick actions with blurred fade in and out"
    },
    "application": {
      "zh": "移动端或画布上的快捷操作菜单",
      "en": "Quick-action menus on mobile or canvases"
    },
    "publisher": "withAnimation (@withAnimationUI)",
    "kind": "social-post",
    "designer": "withAnimation",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/qnirxwz-action-wheel-interaction",
    "post": {
      "id": "2110643020890849625",
      "author": "withAnimation",
      "handle": "withAnimationUI",
      "date": "2026-10-15",
      "lang": "en",
      "text": "action wheel interaction ⎯⟡°",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-anaarsonist-010370",
    "name": "Pixel skater game",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/AnaArsonist/status/2104900327812010370",
    "source": "link-only",
    "focus": {
      "zh": "手绘像素风的横版滑板小游戏，跳过路障得分",
      "en": "A hand-drawn pixel-art side-scrolling skate game, jumping barriers to score"
    },
    "application": {
      "zh": "像素风插画和网页小游戏",
      "en": "Pixel-art illustration and small web games"
    },
    "publisher": "ana howard (@AnaArsonist)",
    "kind": "social-post",
    "designer": "ana howard",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/0t0c08y-ghost-skater-pixel-game",
    "post": {
      "id": "2104900327812010370",
      "author": "ana howard",
      "handle": "AnaArsonist",
      "date": "2026-09-29",
      "lang": "en",
      "text": "hand-drawn pixel art, a labour of love 💜\n\npost your high scores for a chance to get a ghost pass\n\nhttps://t.co/DRm6rnYc75 👻🛹",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-hayriyeakguller-856876",
    "name": "Team cards on a line",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/hayriyeakguller/status/2109612639231856876",
    "source": "link-only",
    "focus": {
      "zh": "团队成员卡片挂在一根线上，悬停翻面看联系方式和二维码",
      "en": "Team cards hang from a line and flip on hover to show contact details and a QR code"
    },
    "application": {
      "zh": "关于我们、团队介绍页",
      "en": "About and team pages"
    },
    "publisher": "Hayriye (@hayriyeakguller)",
    "kind": "social-post",
    "designer": "Hayriye",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/8c5u6uo-team-profile-card-component",
    "post": {
      "id": "2109612639231856876",
      "author": "Hayriye",
      "handle": "hayriyeakguller",
      "date": "2026-10-12",
      "lang": "en",
      "text": "New component!! 🎉 @framer",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-hollysem-170792",
    "name": "Plasma add money",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/Hollysem/status/2109628383156170792",
    "source": "link-only",
    "focus": {
      "zh": "充值面板顶部一叠旋转的国旗和币种标志，下面是两种入金方式",
      "en": "An add-money sheet topped by a spinning stack of flags and coin logos above two ways to fund"
    },
    "application": {
      "zh": "金融应用的入金和引导流程",
      "en": "Funding and onboarding flows in finance apps"
    },
    "publisher": "Sergei Semenov (@Hollysem)",
    "kind": "social-post",
    "designer": "Sergei Semenov",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/pryi8k6-plasma-wallet-app-ui",
    "post": {
      "id": "2109628383156170792",
      "author": "Sergei Semenov",
      "handle": "Hollysem",
      "date": "2026-10-12",
      "lang": "en",
      "text": "money money money",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-anishfn-995329",
    "name": "Component lab",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/anishfn/status/2107893629775995329",
    "source": "link-only",
    "focus": {
      "zh": "个人组件实验室：网格里点开一张票据卡片，换图案、翻到背面",
      "en": "A personal component lab: open a ticket card from the grid, swap its artwork, turn it over"
    },
    "application": {
      "zh": "个人实验室或组件索引页",
      "en": "Personal labs or component index pages"
    },
    "publisher": "anish. (@anishfn)",
    "kind": "social-post",
    "designer": "anish.",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/1guxmyz-personal-lab-id-card",
    "post": {
      "id": "2107893629775995329",
      "author": "anish.",
      "handle": "anishfn",
      "date": "2026-10-07",
      "lang": "en",
      "text": "should i open source my lab?",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-vanjek-116634",
    "name": "Vibe selector",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/vanjek/status/2107120208964116634",
    "source": "link-only",
    "focus": {
      "zh": "下拉框每个选项对应一团像素粒子，切换时粒子散开再重组",
      "en": "A dropdown where each option has a pixel particle cloud that scatters and regroups on change"
    },
    "application": {
      "zh": "给普通表单控件加一点个性",
      "en": "Adding personality to an ordinary form control"
    },
    "publisher": "George (@vanjek)",
    "kind": "social-post",
    "designer": "George",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/maajesu-vibe-selector-microinteraction",
    "post": {
      "id": "2107120208964116634",
      "author": "George",
      "handle": "vanjek",
      "date": "2026-10-05",
      "lang": "en",
      "text": "Monday shenanigans ✌🏻",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-ozzyxs1a-389677",
    "name": "Effort slider",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/ozzyxs1a/status/2107523169649389677",
    "source": "link-only",
    "focus": {
      "zh": "滑杆滑块是一个大脑，拉到最高档轨道变成闪烁的像素星空",
      "en": "A slider whose thumb is a brain; at the top setting the track turns into twinkling pixel stars"
    },
    "application": {
      "zh": "AI 产品里“思考强度”这类档位设置",
      "en": "Setting levels such as thinking effort in AI products"
    },
    "publisher": "ozzy (@ozzyxs1a)",
    "kind": "social-post",
    "designer": "ozzy",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/x6k4i8j-effort-slider-microinteraction",
    "post": {
      "id": "2107523169649389677",
      "author": "ozzy",
      "handle": "ozzyxs1a",
      "date": "2026-10-06",
      "lang": "en",
      "text": "galaxy brain effort slider",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-jh3yy-626150",
    "name": "Effort dial",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/jh3yy/status/2107540680784626150",
    "source": "link-only",
    "focus": {
      "zh": "旋钮中间的大脑随档位换材质和光晕，最高档向外放光",
      "en": "A knob whose central brain changes material and glow by level, bursting outward at the top"
    },
    "application": {
      "zh": "同上，和滑杆版可以对照着看",
      "en": "As above; worth comparing with the slider version"
    },
    "publisher": "jhey ʕ•ᴥ•ʔ (@jh3yy)",
    "kind": "social-post",
    "designer": "jhey ʕ•ᴥ•ʔ",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/xny36la-brain-effort-dial",
    "post": {
      "id": "2107540680784626150",
      "author": "jhey ʕ•ᴥ•ʔ",
      "handle": "jh3yy",
      "date": "2026-10-06",
      "lang": "en",
      "text": "/effort 🧠⚡",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-johnphamous-040275",
    "name": "Token Pass sleeve",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/JohnPhamous/status/2112955848805040275",
    "source": "link-only",
    "focus": {
      "zh": "皮质卡套里滑出几张模型卡片，后面一张写着“更多模型即将上线”",
      "en": "Model cards slide out of a leather sleeve, with a placeholder card for more models coming"
    },
    "application": {
      "zh": "展示一组可选项或会员权益的入场动画",
      "en": "Intro animation for a set of options or member benefits"
    },
    "publisher": "JohnPhamous (@JohnPhamous)",
    "kind": "social-post",
    "designer": "JohnPhamous",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/poqewfx-token-pass-intro-animation",
    "post": {
      "id": "2112955848805040275",
      "author": "JohnPhamous",
      "handle": "JohnPhamous",
      "date": "2026-10-21",
      "lang": "en",
      "text": "token pass intro\n\ncollab with @kindlaar",
      "hasMedia": true
    },
    "addedAt": "2026-11-02T12:30:25+08:00"
  },
  {
    "id": "x-tanglele0318-961255514378",
    "name": "Hangzhou landmarks in 3D blueprint",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/tanglele0318/status/2119620961255514378",
    "source": "link-only",
    "focus": {
      "zh": "蓝图网格里的六个杭州地标模型，每张卡片都有旋转、平移、复位和展开",
      "en": "Six Hangzhou landmark models on a blueprint grid, each card with rotate, pan, reset and expand"
    },
    "application": {
      "zh": "做可拖动查看的 3D 模型卡片、产品或建筑展示，以及单色蓝图风格的界面",
      "en": "Build draggable 3D model cards, product or architecture showcases, and single-colour blueprint-style interfaces"
    },
    "publisher": "木渡川 (@tanglele0318)",
    "kind": "social-post",
    "designer": "木渡川",
    "checkedAt": "2026-11-09",
    "addedAt": "2026-11-09T04:50:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2119620961255514378",
      "author": "木渡川",
      "handle": "tanglele0318",
      "date": "2026-11-09",
      "lang": "zh",
      "text": "之前这个风格的代码建模演示视频意外获得了不少关注，这两天得空封装成skill开源出来，欢迎体验😆",
      "hasMedia": true
    }
  },
  {
    "id": "x-emilkowalski-406396160540738",
    "name": "/gestures skill: drag, momentum and rubber banding",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/emilkowalski/status/2119406396160540738",
    "source": "link-only",
    "focus": {
      "zh": "手势的手感：拖拽的速度支持、带惯性的滑动、越界时的橡皮筋回弹",
      "en": "How gestures feel: velocity-aware dragging, drags that carry momentum, rubber banding past the edge"
    },
    "application": {
      "zh": "做抽屉、底部弹层、轮播和可拖动卡片的手势；技能本身我们没有试过，这条只是发布帖",
      "en": "Build gestures for drawers, bottom sheets, carousels and draggable cards; we have not tried the skill itself, this is its announcement post"
    },
    "publisher": "Emil Kowalski (@emilkowalski)",
    "kind": "social-post",
    "designer": "Emil Kowalski",
    "checkedAt": "2026-11-09",
    "addedAt": "2026-11-09T14:10:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2119406396160540738",
      "author": "Emil Kowalski",
      "handle": "emilkowalski",
      "date": "2026-11-08",
      "lang": "en",
      "text": "New skill: /gestures\n\nHelps you build beautiful, intuitive gestures for your app.\n\nAdds rubber banding, velocity support for dragging, drags that carry momentum, everything I learned from building Sonner and Vaul, and more.\n\nI’ve been using it a lot recently, you’ll love it.",
      "hasMedia": true
    }
  },
  {
    "id": "x-pontusab-141433",
    "name": "Ramp login screen",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/pontusab/status/2119865335990141433",
    "source": "link-only",
    "focus": {
      "zh": "深色登录窗口里，噪点纹理的背景把视线收向居中的一个登录按钮",
      "en": "A dark login window where a textured backdrop draws the eye to one centred sign-in button"
    },
    "application": {
      "zh": "登录页和欢迎页的第一印象",
      "en": "The first impression on sign-in and welcome screens"
    },
    "publisher": "Pontus Abrahamsson (@pontusab)",
    "kind": "social-post",
    "designer": "Pontus Abrahamsson",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:01:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/ukxeowa-ai-workspace-login-screen",
    "post": {
      "id": "2119865335990141433",
      "author": "Pontus Abrahamsson",
      "handle": "pontusab",
      "date": "2026-11-09",
      "lang": "en",
      "text": "first impressions matter.",
      "hasMedia": true
    }
  },
  {
    "id": "x-kaolti-471067",
    "name": "Liquid stepper",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/kaolti/status/2119797138276471067",
    "source": "link-only",
    "focus": {
      "zh": "Payment、Review、Confirm 三步用胶囊按钮排成一行，作者称之为 liquid（液态）效果",
      "en": "A Payment / Review / Confirm stepper of pill buttons that the author calls “liquid”"
    },
    "application": {
      "zh": "多步流程的步骤指示器",
      "en": "Step indicators for multi-step flows"
    },
    "publisher": "Zsolt Kacso (@kaolti)",
    "kind": "social-post",
    "designer": "Zsolt Kacso",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:02:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/lrtfzrm-liquid-stepper-interaction",
    "post": {
      "id": "2119797138276471067",
      "author": "Zsolt Kacso",
      "handle": "kaolti",
      "date": "2026-11-09",
      "lang": "en",
      "text": "Keep going back to liquid!\nShould I post the link?",
      "hasMedia": true
    }
  },
  {
    "id": "x-nicforey-535604",
    "name": "Rare disease cluster explorer",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/nicforey/status/2119850582907535604",
    "source": "link-only",
    "focus": {
      "zh": "同心圆围着数据点，光标在其间移动，出自一个罕见病聚类的研究项目",
      "en": "Concentric rings around data points with a cursor moving between them, from a rare-disease clustering research project"
    },
    "application": {
      "zh": "数据探索和研究型可视化里的光标反馈",
      "en": "Cursor feedback in data exploration and research visualisations"
    },
    "publisher": "nico frey (@nicforey)",
    "kind": "social-post",
    "designer": "nico frey",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:03:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/k584efx-rare-disease-cluster-explorer",
    "post": {
      "id": "2119850582907535604",
      "author": "nico frey",
      "handle": "nicforey",
      "date": "2026-11-09",
      "lang": "en",
      "text": "playing with interactive cursors in my research project about rare disease clusters",
      "hasMedia": true
    }
  },
  {
    "id": "x-uxuisavitskiy-903540",
    "name": "Spending as work hours",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/uxuisavitskiy/status/2119720404960903540",
    "source": "link-only",
    "focus": {
      "zh": "把花费换算成工作小时，用柔和的光而不是红色数字表达，作者称要“诚实但不让人沮丧”",
      "en": "Spending shown as hours of work, lit softly instead of in red numbers; the author wanted it “honest without being depressing”"
    },
    "application": {
      "zh": "金融和健康类应用里，用不制造焦虑的方式呈现数字",
      "en": "Presenting numbers in finance and health apps without causing anxiety"
    },
    "publisher": "Anton Savitskiy (@uxuisavitskiy)",
    "kind": "social-post",
    "designer": "Anton Savitskiy",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:04:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/xj080k0-banking-app-work-hours",
    "post": {
      "id": "2119720404960903540",
      "author": "Anton Savitskiy",
      "handle": "uxuisavitskiy",
      "date": "2026-11-09",
      "lang": "en",
      "text": "My weekend experiment: what if a banking app showed your spending not only in euros, but in the hours of work it took to earn it?\n\nThe tricky part was making it honest without making it depressing  😅😅😅  So: no guilt, no red numbers. Just your hours, softly lit, one category at",
      "hasMedia": true
    }
  },
  {
    "id": "x-raphaelsalaja-775318",
    "name": "Genie minimise for the web",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/raphaelsalaja/status/2118019816233775318",
    "source": "link-only",
    "focus": {
      "zh": "把 macOS 的 Genie 最小化动画重做到网页上，并说明可配合 Base UI 组件使用",
      "en": "The macOS Genie minimise rebuilt for the web, which the author says also works with Base UI components"
    },
    "application": {
      "zh": "窗口、面板和弹层的收起与恢复动效",
      "en": "Collapse and restore motion for windows, panels and overlays"
    },
    "publisher": "Raphael Salaja (@raphaelsalaja)",
    "kind": "social-post",
    "designer": "Raphael Salaja",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:05:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/nf0rkxb-genie-minimize-for-web",
    "post": {
      "id": "2118019816233775318",
      "author": "Raphael Salaja",
      "handle": "raphaelsalaja",
      "date": "2026-11-04",
      "lang": "en",
      "text": "I rebuilt the macOS Genie minimise for the web.\n\nIt's as close to the real one as I could get, with a bit of my own taste on top so it looks nicer on the web.\n\nIt also works with Base UI's components.",
      "hasMedia": true
    }
  },
  {
    "id": "x-nomandsign-484770",
    "name": "AI spreadsheet fill",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/Nomandsign/status/2117712985804484770",
    "source": "link-only",
    "focus": {
      "zh": "表格下方的输入框里用一句话描述想要的内容，再点 Generate，让 AI 把表格填好",
      "en": "A prompt box under a spreadsheet: describe the rows in one sentence, press Generate, and the sheet is filled in"
    },
    "application": {
      "zh": "在已有界面里嵌入 AI 生成，而不是另开一个对话窗口",
      "en": "Embed AI generation inside an existing interface instead of opening a separate chat"
    },
    "publisher": "Noman (@Nomandsign)",
    "kind": "social-post",
    "designer": "Noman",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:06:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/1pd6afn-ai-spreadsheet-fill-interaction",
    "post": {
      "id": "2117712985804484770",
      "author": "Noman",
      "handle": "Nomandsign",
      "date": "2026-11-03",
      "lang": "en",
      "text": "Polishing details took longer so the release moves to tomorrow. Enjoy another demo in the meantime",
      "hasMedia": true
    }
  },
  {
    "id": "x-alexabraham-625417",
    "name": "Stock ticker card",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/alexabraham/status/2117327926580625417",
    "source": "link-only",
    "focus": {
      "zh": "深色背景上的一张行情小卡片：公司名、价格、涨幅和走势线放在同一行",
      "en": "A small stock card on a dark ground: company name, price, change and a sparkline on one line"
    },
    "application": {
      "zh": "行情、指标和数据卡片的紧凑表达",
      "en": "Compact treatments for quotes, metrics and data cards"
    },
    "publisher": "alex (@alexabraham)",
    "kind": "social-post",
    "designer": "alex",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:07:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/1sr9bt9-stock-ticker-card-interaction",
    "post": {
      "id": "2117327926580625417",
      "author": "alex",
      "handle": "alexabraham",
      "date": "2026-11-02",
      "lang": "en",
      "text": "markets are a conversation,\nthe timeline is an interface",
      "hasMedia": true
    }
  },
  {
    "id": "x-mamunrabbe-307719",
    "name": "Motion inspo 009",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/mamunrabbe/status/2119779316238307719",
    "source": "link-only",
    "focus": {
      "zh": "以涂黑的档案文件为素材的动效习作，是作者系列的第 009 号",
      "en": "A motion study built on a redacted archive document, number 009 in the author’s series"
    },
    "application": {
      "zh": "编辑感强的动态海报、片头和字幕素材",
      "en": "Editorial motion posters, titles and caption material"
    },
    "publisher": "Mamun (@mamunrabbe)",
    "kind": "social-post",
    "designer": "Mamun",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:08:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/gk72os6-kinetic-text-motion-studies",
    "post": {
      "id": "2119779316238307719",
      "author": "Mamun",
      "handle": "mamunrabbe",
      "date": "2026-11-09",
      "lang": "en",
      "text": "Motion inspo 009",
      "hasMedia": true
    }
  },
  {
    "id": "x-hellohex-159441",
    "name": "HEX website opening",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/helloHEX/status/2119927116083159441",
    "source": "link-only",
    "focus": {
      "zh": "新站的开场帧是纯黑底上的一个红色 H，帖子宣布网站上线",
      "en": "The opening frame is a single red H on pure black; the post announces the site is live"
    },
    "application": {
      "zh": "品牌网站的开场动画",
      "en": "Opening animations for brand websites"
    },
    "publisher": "HEX (@helloHEX)",
    "kind": "social-post",
    "designer": "HEX",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:09:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/0hnbtfz-hex-website-motion",
    "post": {
      "id": "2119927116083159441",
      "author": "HEX",
      "handle": "helloHEX",
      "date": "2026-11-09",
      "lang": "en",
      "text": "new hex website is live",
      "hasMedia": true
    }
  },
  {
    "id": "x-dmitrykurash-352663",
    "name": "Embossed holo brand card",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/DmitryKurash/status/2119523315207352663",
    "source": "link-only",
    "focus": {
      "zh": "压纹加全息质感的品牌卡片，画面上有光标，字标和三个药丸标签压在暗底上",
      "en": "An embossed, holographic brand card with a cursor on screen, a wordmark and three pill labels over a dark ground"
    },
    "application": {
      "zh": "品牌卡片、会员卡和登录页上的质感表达",
      "en": "Material treatments for brand cards, membership cards and sign-in pages"
    },
    "publisher": "Dmitry Kurash (@DmitryKurash)",
    "kind": "social-post",
    "designer": "Dmitry Kurash",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:10:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/h1p57fb-axiomai-embossed-holo-brand",
    "post": {
      "id": "2119523315207352663",
      "author": "Dmitry Kurash",
      "handle": "DmitryKurash",
      "date": "2026-11-08",
      "lang": "en",
      "text": "Embossed holo",
      "hasMedia": true
    }
  },
  {
    "id": "x-sethihq-774366",
    "name": "Spider-Verse text reveal",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/sethihq/status/2118550187840774366",
    "source": "link-only",
    "focus": {
      "zh": "文字逐句出现，末尾几个词带 RGB 错位的故障色边，灵感来自《蜘蛛侠：平行宇宙》",
      "en": "Text appears phrase by phrase and the last words carry an RGB-split glitch, inspired by Spider-Verse"
    },
    "application": {
      "zh": "叙事类页面和引言的文字出场",
      "en": "Text entrances for narrative pages and pull quotes"
    },
    "publisher": "Rajat Sethi (@sethihq)",
    "kind": "social-post",
    "designer": "Rajat Sethi",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:11:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/5gqq22v-spider-verse-text-reveal",
    "post": {
      "id": "2118550187840774366",
      "author": "Rajat Sethi",
      "handle": "sethihq",
      "date": "2026-11-06",
      "lang": "en",
      "text": "spider-verse inspired text reveal",
      "hasMedia": true
    }
  },
  {
    "id": "x-alcrego_-022151",
    "name": "Light motion study",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/ALCrego_/status/2116980955525022151",
    "source": "link-only",
    "focus": {
      "zh": "高反差黑白网点颗粒的人群影像，以光与影而不是色彩做画面",
      "en": "A high-contrast black-and-white halftone crowd image where light and shadow replace colour"
    },
    "application": {
      "zh": "品牌片头和专题页的影像质感",
      "en": "Image texture for brand openers and feature pages"
    },
    "publisher": "A. L. Crego (@ALCrego_)",
    "kind": "social-post",
    "designer": "A. L. Crego",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:12:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/tquycvu-light-motion-study",
    "post": {
      "id": "2116980955525022151",
      "author": "A. L. Crego",
      "handle": "ALCrego_",
      "date": "2026-11-01",
      "lang": "en",
      "text": "· Light ·",
      "hasMedia": true
    }
  },
  {
    "id": "x-jakejfried-273610",
    "name": "Animated ink drawing",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/jakejfried/status/2119215525662273610",
    "source": "link-only",
    "focus": {
      "zh": "手绘墨线动画：手、烛火和一只眼睛，配高饱和的红黄蓝色块",
      "en": "A hand-drawn ink animation of hands, candles and an eye, in saturated reds, yellows and blues"
    },
    "application": {
      "zh": "插画驱动的专题页、封面和海报动效",
      "en": "Motion for illustration-led feature pages, covers and posters"
    },
    "publisher": "Jake Fried (@jakejfried)",
    "kind": "social-post",
    "designer": "Jake Fried",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:13:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/4ynavz6-animated-ink-drawing-loop",
    "post": {
      "id": "2119215525662273610",
      "author": "Jake Fried",
      "handle": "jakejfried",
      "date": "2026-11-07",
      "lang": "zxx",
      "text": "",
      "hasMedia": true
    }
  },
  {
    "id": "x-shlok776-509637",
    "name": "Feature section without a screenshot",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/shlok776/status/2118702944694509637",
    "source": "link-only",
    "focus": {
      "zh": "功能介绍区用一块小而精的界面片段代替整屏截图，作者认为这样讲得更清楚",
      "en": "A feature section that uses one small, well-made UI fragment instead of a full screenshot, which the author argues explains more"
    },
    "application": {
      "zh": "产品落地页的功能介绍区",
      "en": "Feature sections on product landing pages"
    },
    "publisher": "Shlok Negi (@shlok776)",
    "kind": "social-post",
    "designer": "Shlok Negi",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:14:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/iw18rhk-doze-feature-section",
    "post": {
      "id": "2118702944694509637",
      "author": "Shlok Negi",
      "handle": "shlok776",
      "date": "2026-11-06",
      "lang": "en",
      "text": "Feature sections don’t need full screenshots of your app.\n\nA small, well-crafted visual explains more than a full screenshot.",
      "hasMedia": true
    }
  },
  {
    "id": "x-eledure-870649",
    "name": "Physical texture on the web",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/eledure/status/2117567527307870649",
    "source": "link-only",
    "focus": {
      "zh": "大字号标题配正文段落和纸张质感，作者说网页“太光滑了”，想让它更有物理感",
      "en": "Large headline type over body paragraphs with a paper-like feel; the author says the web has become “too smooth”"
    },
    "application": {
      "zh": "编辑感强的长文页和品牌故事页",
      "en": "Editorial long reads and brand-story pages"
    },
    "publisher": "Emile (@eledure)",
    "kind": "social-post",
    "designer": "Emile",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:15:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/o5w1k5q-physical-texture-web-experiments",
    "post": {
      "id": "2117567527307870649",
      "author": "Emile",
      "handle": "eledure",
      "date": "2026-11-03",
      "lang": "en",
      "text": "The web has become too smooth.\nWhat if we brought some texture back?\n\nI've been experimenting with ways to make web feel more physical - paper, ink, glass, and all their imperfections.\n\nHere's a sneak peak",
      "hasMedia": true
    }
  },
  {
    "id": "x-ann_nnng-126157",
    "name": "Crumple changelog",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/ann_nnng/status/2112494977637126157",
    "source": "link-only",
    "focus": {
      "zh": "把更新日志做成可以揉皱的纸张，每条更新是一张纸",
      "en": "A changelog turned into sheets of paper you can crumple, one sheet per update"
    },
    "application": {
      "zh": "更新记录和发布说明页",
      "en": "Changelogs and release-notes pages"
    },
    "publisher": "Ann Nguyen (@ann_nnng)",
    "kind": "social-post",
    "designer": "Ann Nguyen",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:16:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/94h2ciu-crumple-changelog",
    "post": {
      "id": "2112494977637126157",
      "author": "Ann Nguyen",
      "handle": "ann_nnng",
      "date": "2026-10-20",
      "lang": "en",
      "text": "i turned a boring changelog into papers you can actually crumple up",
      "hasMedia": true
    }
  },
  {
    "id": "x-imharshin-519708",
    "name": "Ink-drop footer",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/imharshin/status/2118715905815519708",
    "source": "link-only",
    "focus": {
      "zh": "页脚写着“Leave a mark”，提示在页脚区域拖动即可滴下墨迹",
      "en": "A footer that says “Leave a mark” and invites you to drag across it to drop ink"
    },
    "application": {
      "zh": "产品网站页脚的收尾互动",
      "en": "A closing interaction in a product site’s footer"
    },
    "publisher": "Harsh Sharma (@imharshin)",
    "kind": "social-post",
    "designer": "Harsh Sharma",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:17:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/gdt102o-inkwell-ink-drop-footer",
    "post": {
      "id": "2118715905815519708",
      "author": "Harsh Sharma",
      "handle": "imharshin",
      "date": "2026-11-06",
      "lang": "en",
      "text": "Studying color mixing lately",
      "hasMedia": true
    }
  },
  {
    "id": "x-soluna_stensale-941180",
    "name": "Matcha brand pitch page",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/soluna_stensale/status/2120207360173941180",
    "source": "link-only",
    "focus": {
      "zh": "给客户的提案做成可交互的网页：地球仪代表客户的世界，下方放相关电商案例",
      "en": "A client pitch built as an interactive page: a globe stands for the client’s world, with relevant e-commerce work below"
    },
    "application": {
      "zh": "代理商或自由职业者的提案页与案例展示",
      "en": "Pitch pages and case showcases for agencies and freelancers"
    },
    "publisher": "Soluna Stensale (@soluna_stensale)",
    "kind": "social-post",
    "designer": "Soluna Stensale",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:18:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/ri5f5wg-matcha-brand-pitch-page",
    "post": {
      "id": "2120207360173941180",
      "author": "Soluna Stensale",
      "handle": "soluna_stensale",
      "date": "2026-11-10",
      "lang": "en",
      "text": "recently, i was talking with an influencer with over a million followers about her upcoming matcha brand. she was looking for an e-commerce shop.\n\nhere's our pitch.\n\nthe interactive globe represents her world and vision. we also included some of our most relevant e-commerce work,",
      "hasMedia": true
    }
  },
  {
    "id": "x-driceroland-305252",
    "name": "Office Commun opening",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/driceroland/status/2109698741607305252",
    "source": "link-only",
    "focus": {
      "zh": "树林实拍画面上只叠一行字标，是一家品牌与动效工作室的开场",
      "en": "A single wordmark over footage of trees, the opening of a brand and motion studio"
    },
    "application": {
      "zh": "工作室官网和案例的开场",
      "en": "Openers for studio sites and case studies"
    },
    "publisher": "Drice (@driceroland)",
    "kind": "social-post",
    "designer": "Drice",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:19:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/f61iezo-office-commun-brand-identity",
    "post": {
      "id": "2109698741607305252",
      "author": "Drice",
      "handle": "driceroland",
      "date": "2026-10-12",
      "lang": "en",
      "text": "been quietly growing Office Commun over the last few months\n\na brand + motion studio with the most talented team i’ve ever worked with, on the biggest and most exciting projects we’ve done\n\ncase studies otw",
      "hasMedia": true
    }
  },
  {
    "id": "x-thenickpattison-111518",
    "name": "A year in logos",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/thenickpattison/status/2111490729101111518",
    "source": "link-only",
    "focus": {
      "zh": "一年里设计的标志合辑，视频里逐个切换不同品牌的字标，每个都配自己的底色",
      "en": "A collection of a year’s logo work; the video cycles through different brands’ wordmarks, each on its own ground"
    },
    "application": {
      "zh": "年度作品合辑和品牌案例汇总",
      "en": "Year-in-review reels and brand case round-ups"
    },
    "publisher": "Nick Pattison (@thenickpattison)",
    "kind": "social-post",
    "designer": "Nick Pattison",
    "checkedAt": "2026-11-11",
    "addedAt": "2026-11-11T08:20:00Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/s21xh1n-x-com",
    "post": {
      "id": "2111490729101111518",
      "author": "Nick Pattison",
      "handle": "thenickpattison",
      "date": "2026-10-17",
      "lang": "en",
      "text": "A collection of some of the logos we have designed in the last year",
      "hasMedia": true
    }
  },
  {
    "id": "x-jakubkrehel-379386",
    "name": "Interfere charts",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/jakubkrehel/status/2118030760800379386",
    "source": "link-only",
    "focus": {
      "zh": "应用详情页的图表：悬停时弹出黑色提示框，列出时间、时长和与平均值的倍数；图例按系列筛选，堆叠面积图下方用彩色短条和百分比汇总各来源占比",
      "en": "Charts on an app details page: hovering opens a dark tooltip with the time, the duration and the ratio to the average; the legend filters by series, and under the stacked area chart short coloured bars with percentages sum up each source"
    },
    "application": {
      "zh": "监控面板和分析页里的图表悬停、系列筛选与占比汇总",
      "en": "Hover states, series filters and share summaries for monitoring and analytics charts"
    },
    "publisher": "Jakub Krehel (@jakubkrehel)",
    "kind": "social-post",
    "designer": "Jakub Krehel",
    "checkedAt": "2026-11-12",
    "addedAt": "2026-11-12T10:59:00+08:00",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118030760800379386",
      "author": "Jakub Krehel",
      "handle": "jakubkrehel",
      "date": "2026-11-04",
      "lang": "en",
      "text": "Been spending a decent amount of time on charts recently for our new app details page.  \n\nIt's quickly becoming one of my favorite parts of Interfere. https://t.co/68IJqPVfUn",
      "hasMedia": true
    }
  },
  {
    "id": "x-raunofreiberg-797178",
    "name": "Devouring Details mantras",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/raunofreiberg/status/2119856840003797178",
    "source": "link-only",
    "focus": {
      "zh": "灰底上一条斜向的白色长带，字母沿带子排成一列列；带子局部凸出一块，露出一句短句（如 Focus means saying no），句子逐条更换，整页只有这一个元素",
      "en": "A tilted white band across a grey ground, letters laid along it in columns; one stretch of the band bulges out to reveal a short line (such as “Focus means saying no”), the lines change one by one, and the page holds nothing else"
    },
    "application": {
      "zh": "宣言、格言或关于页的字体化呈现，一句话一屏",
      "en": "Typographic treatments for manifesto, mantra or about pages, one line at a time"
    },
    "publisher": "rauno (@raunofreiberg)",
    "kind": "social-post",
    "designer": "Rauno Freiberg",
    "checkedAt": "2026-11-12",
    "addedAt": "2026-11-12T10:55:00+08:00",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2119856840003797178",
      "author": "rauno",
      "handle": "raunofreiberg",
      "date": "2026-11-09",
      "lang": "en",
      "text": "Some things you perhaps needed to hear\n\nhttps://t.co/PYdVj75eEX https://t.co/1sjBmjzHI2",
      "hasMedia": true
    }
  },
  {
    "id": "x-elayadesigns-175174",
    "name": "Illustrated landing heroes",
    "category": "practice",
    "tag": "Web",
    "ai": true,
    "url": "https://x.com/elayadesigns/status/2114049200749175174",
    "source": "link-only",
    "focus": {
      "zh": "六个不同行业的首屏都用一整张叙事插画铺底（青花瓷色的海岸、灯塔照向人群、牵线木偶、飞机驾驶舱），标题、一句说明和一个按钮压在画面上，导航极简；作者说明图像用 Higgsfield、Claude 和 Cursor 生成",
      "en": "Six first screens in different industries each sit on one full-bleed narrative illustration (a blue-and-white coast, a lighthouse over a crowd, a marionette, a cockpit) with a headline, one line and one button over the image and a minimal nav; the author says the imagery was made with Higgsfield, Claude and Cursor"
    },
    "application": {
      "zh": "用生成图像承担首屏时的构图、文字层级和按钮位置",
      "en": "Composition, text hierarchy and button placement when a generated image carries the first screen"
    },
    "publisher": "Elaya (@elayadesigns)",
    "kind": "social-post",
    "designer": "Elaya",
    "checkedAt": "2026-11-12",
    "addedAt": "2026-11-12T10:51:00+08:00",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2114049200749175174",
      "author": "Elaya",
      "handle": "elayadesigns",
      "date": "2026-10-24",
      "lang": "en",
      "text": "I designed all of these landing pages in the last two months, using @higgsfield , Claude, and Cursor with my custom AI designer skill.\n\nThe skill is open source: https://t.co/Gs1RT1BZxi https://t.co/XhWtFFoLNu",
      "hasMedia": true
    }
  },
  {
    "id": "x-rebrandgallery-609336",
    "name": "Onest identity",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/rebrandgallery/status/2117580278608609336",
    "source": "link-only",
    "focus": {
      "zh": "饮料品牌的识别系统：粗圆黑体字标配水果剪影，每种口味一组颜色，字标、瓶身、社交帖和图标在同一网格里逐格切换",
      "en": "A drinks brand identity: a chunky rounded wordmark with fruit silhouettes, one colour set per flavour, and wordmark, bottle, social post and icon cycling cell by cell inside the same grid"
    },
    "application": {
      "zh": "快消品牌的口味色彩系统和社交媒体模板",
      "en": "Flavour colour systems and social templates for consumer brands"
    },
    "publisher": "Rebrand Gallery (@rebrandgallery)",
    "kind": "social-post",
    "designer": "BR*Studio",
    "checkedAt": "2026-11-12",
    "addedAt": "2026-11-12T10:47:00+08:00",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2117580278608609336",
      "author": "Rebrand",
      "handle": "rebrandgallery",
      "date": "2026-11-03",
      "lang": "en",
      "text": "Onest Visual Identity by BR*Studio 🍐 https://t.co/S8yCpj5Jk2",
      "hasMedia": true
    }
  },
  {
    "id": "x-sajon_co-125123",
    "name": "Kyron identity",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/sajon_co/status/2120547427858125123",
    "source": "link-only",
    "focus": {
      "zh": "金融品牌借古典币制讲故事：蜡封印章、邮票、神庙拱门和编号手册，米色、灰蓝与深橄榄三色贯穿整张网格拼贴",
      "en": "A finance brand told through ancient coinage: wax seals, stamps, temple arches and numbered booklets, with beige, grey-blue and dark olive carried across one grid collage"
    },
    "application": {
      "zh": "需要历史感与可信感的金融或加密品牌",
      "en": "Finance or crypto brands that want heritage and credibility"
    },
    "publisher": "Sajon (@sajon_co)",
    "kind": "social-post",
    "designer": "Sajon",
    "checkedAt": "2026-11-12",
    "addedAt": "2026-11-12T10:43:00+08:00",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2120547427858125123",
      "author": "Sajon",
      "handle": "sajon_co",
      "date": "2026-11-11",
      "lang": "en",
      "text": "Kyron - Brand Identity https://t.co/xF3sZseQuu",
      "hasMedia": true
    }
  },
  {
    "id": "x-praveenisomer-310062",
    "name": "Coronal brand exploration",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/praveenisomer/status/2117942434705310062",
    "source": "link-only",
    "focus": {
      "zh": "医疗科技品牌探索：淡蓝水墨状的体积数据图像做主视觉，白底细字标，手机界面只剩一条曲线、一个数字区间和两个按钮",
      "en": "A health-tech brand exploration: pale blue ink-like volumetric data imagery as the key visual, a thin wordmark on white, and a phone screen reduced to one curve, one number range and two buttons"
    },
    "application": {
      "zh": "医疗、科研类品牌的主视觉与界面配色",
      "en": "Key visuals and interface palettes for medical and research brands"
    },
    "publisher": "Praveen Kumar (@praveenisomer)",
    "kind": "social-post",
    "designer": "Praveen Kumar",
    "checkedAt": "2026-11-12",
    "addedAt": "2026-11-12T10:39:00+08:00",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2117942434705310062",
      "author": "Praveen Kumar",
      "handle": "praveenisomer",
      "date": "2026-11-04",
      "lang": "en",
      "text": "New Health Tech Branding Exploration https://t.co/H4wxc7Hv20",
      "hasMedia": true
    }
  },
  {
    "id": "x-stackedlol-625690",
    "name": "Bane research lab concept",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/stackedlol/status/2118198633602625690",
    "source": "link-only",
    "focus": {
      "zh": "研究实验室的概念首页：黑底上一个白色网格状的 3D 形体在旋转，导航词沿圆弧排列，背景穿插代码片段和荧光色块，整页套在彩色流体外框里",
      "en": "A concept homepage for a research lab: a white lattice form rotating on black, nav words set along an arc, code fragments and neon blocks drifting behind, the whole page inside a fluid colour frame"
    },
    "application": {
      "zh": "科研、AI 实验室的概念型首页",
      "en": "Concept homepages for research and AI labs"
    },
    "publisher": "stacked (@stackedlol)",
    "kind": "social-post",
    "designer": "stacked",
    "checkedAt": "2026-11-12",
    "addedAt": "2026-11-12T10:35:00+08:00",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118198633602625690",
      "author": "stacked",
      "handle": "stackedlol",
      "date": "2026-11-05",
      "lang": "en",
      "text": "landing page concept demo for research lab https://t.co/TuM48rrCfG",
      "hasMedia": true
    }
  },
  {
    "id": "x-kirtanlb-639231",
    "name": "Rebuilt interactions reel",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/kirtanlb/status/2117571888398639231",
    "source": "link-only",
    "focus": {
      "zh": "作者重做过的界面动效合辑：输入框、勾选、按钮、价格提交、工具条等几十个小片段拼成网格，一屏对比各种节奏",
      "en": "A reel of interface motions the author rebuilt: dozens of short clips of inputs, checks, buttons, checkout and toolbars tiled in a grid so their rhythms can be compared on one screen"
    },
    "application": {
      "zh": "练习和对比微交互的节奏",
      "en": "Practising and comparing micro-interaction timing"
    },
    "publisher": "Kirtan Limbani (@kirtanlb)",
    "kind": "social-post",
    "designer": "Kirtan Limbani",
    "checkedAt": "2026-11-12",
    "addedAt": "2026-11-12T10:31:00+08:00",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2117571888398639231",
      "author": "Kirtan Limbani",
      "handle": "kirtanlb",
      "date": "2026-11-03",
      "lang": "en",
      "text": "I didn’t get good at motion design by watching tutorials.\n\nmost of what I know came from rebuilding things over and over.\n\nnow you can open the exact files and skip the guessing.\n\nproject files link in the comments ↓ https://t.co/xCDbEdSDzR",
      "hasMedia": true
    }
  },
  {
    "id": "x-abduzeedo-262917",
    "name": "Kinetic type spiral",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/abduzeedo/status/2116971583487262917",
    "source": "link-only",
    "focus": {
      "zh": "竖版画布上一行白字沿螺旋旋入黑色漩涡，两侧是生成这段动态字体的参数面板",
      "en": "On a portrait canvas a line of white type spirals into a black vortex, with the parameter panels that generated the kinetic type on either side"
    },
    "application": {
      "zh": "动态字体海报与短视频开场",
      "en": "Kinetic type posters and short video openers"
    },
    "publisher": "Fabio - abduzeedo (@abduzeedo)",
    "kind": "social-post",
    "designer": "Fabio Sasso",
    "checkedAt": "2026-11-12",
    "addedAt": "2026-11-12T10:27:00+08:00",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2116971583487262917",
      "author": "Fabio - abduzeedo",
      "handle": "abduzeedo",
      "date": "2026-11-01",
      "lang": "en",
      "text": "Fun effects created in just a few clicks with https://t.co/mbr7KhrzqS. I love typography and kinetic type, so why not make them easy to build? https://t.co/WPNJUApd4r",
      "hasMedia": true
    }
  },
  {
    "id": "x-mengto-495303",
    "name": "Apartment as a three.js scene",
    "category": "practice",
    "tag": "Interaction",
    "ai": true,
    "url": "https://x.com/MengTo/status/2119746949121495303",
    "source": "link-only",
    "focus": {
      "zh": "把自己的公寓做成可浏览的 three.js 场景：顶部一排开关切换步行、线框、低角度阳光、傍晚等模式，书架、桌面和显示器都能走近看",
      "en": "The author’s apartment rebuilt as a browsable three.js scene: a row of toggles at the top switches walk, wireframe, low sun and evening modes, and the bookshelf, desk and monitor can be approached"
    },
    "application": {
      "zh": "用 3D 场景做教程背景或作品展示",
      "en": "3D scenes as tutorial backdrops or portfolio stages"
    },
    "publisher": "Meng To (@MengTo)",
    "kind": "social-post",
    "designer": "Meng To",
    "checkedAt": "2026-11-12",
    "addedAt": "2026-11-12T10:23:00+08:00",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2119746949121495303",
      "author": "Meng To",
      "handle": "MengTo",
      "date": "2026-11-09",
      "lang": "en",
      "text": "I turned my apartment into a three.js scene with Opus 5.5 so I can record videos for my tutorials.\n\nIt's fully interactive and you can walk through it in the browser. You can change the lighting and set different render styles. All objects are code using the scoring system. https://t.co/kX575vSOHt",
      "hasMedia": true
    }
  },
  {
    "id": "x-kevserctk-462879",
    "name": "Prompted feature section",
    "category": "practice",
    "tag": "Web",
    "ai": true,
    "url": "https://x.com/kevserctk/status/2118595554674462879",
    "source": "link-only",
    "focus": {
      "zh": "一段用提示词生成的功能区块：左侧两行标题、右侧一段说明和按钮，下面三张同样暖色调的界面截图配编号小标题",
      "en": "A feature section generated from a prompt: a two-line headline left, a paragraph and button right, and three matching warm-toned interface shots below with numbered subheads"
    },
    "application": {
      "zh": "功能介绍区块的基础版式",
      "en": "A baseline layout for feature sections"
    },
    "publisher": "Kevser (@kevserctk)",
    "kind": "social-post",
    "designer": "Kevser",
    "checkedAt": "2026-11-12",
    "addedAt": "2026-11-12T10:20:00+08:00",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118595554674462879",
      "author": "Kevser",
      "handle": "kevserctk",
      "date": "2026-11-06",
      "lang": "en",
      "text": "I Prompted. UI Animation. https://t.co/B32ltAkozR",
      "hasMedia": true
    }
  },
  {
    "id": "vercel",
    "name": "Vercel",
    "category": "landing",
    "tag": "Developer",
    "url": "https://vercel.com/",
    "source": "link-only",
    "focus": {
      "zh": "两行超大标题 + 黑色三角标志 + 右侧三类受众各一行 → 客户标志 → 每个客户案例配一句带数字的说明、一张界面截图和功能清单",
      "en": "A two-line giant headline, the black triangle mark and three audience lines on the right → customer logos → each customer story gets one line with a number, one interface shot and a feature list"
    },
    "application": {
      "zh": "基础设施类产品用客户案例代替功能清单的首页",
      "en": "Infrastructure homepages that lead with customer stories instead of feature lists"
    },
    "publisher": "Vercel",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:58:00+08:00",
    "analysis": {
      "structure": {
        "zh": "三栏式首屏：左边是标题「Agentic Infrastructure」和两个按钮（实心的「Deploy now」、描边的「Talk to sales」），中间是一个带柔和光晕的黑色三角形（品牌标志），右边是三行短句（For coding agents / To ship apps and agents / Automated by agents）；首屏底部是一排客户标志（Meta、DoorDash、OpenAI、SpaceX、The Weather Company、Polymarket）。往下是三段主张：「Build agents on infrastructure that thinks like them」→「Ship apps that scale from zero to millions instantly」→「Host platforms that serve every customer」，然后是 Recently shipped 和「Built by you, or your agents」，最后是按 Agent Stack、Core Platform、Security、Tools、Frameworks、SDKs 分组的链接列表。",
        "en": "A three-column first screen: on the left the headline “Agentic Infrastructure” and two buttons (a solid “Deploy now”, an outlined “Talk to sales”); in the middle a black triangle, the brand mark, with a soft halo; on the right three short lines (For coding agents / To ship apps and agents / Automated by agents). A row of customer logos (Meta, DoorDash, OpenAI, SpaceX, The Weather Company, Polymarket) closes the screen. Below come three claims (“Build agents on infrastructure that thinks like them” → “Ship apps that scale from zero to millions instantly” → “Host platforms that serve every customer”), then Recently shipped and “Built by you, or your agents”, and finally link lists grouped under Agent Stack, Core Platform, Security, Tools, Frameworks and SDKs."
      },
      "measured": {
        "zh": [
          "字体 Geist Sans；标题 64px、字重 400、字距 −3.84px（约 −0.06em）",
          "浅灰底 rgb(250, 250, 250)，正文 rgb(23, 23, 23)，首屏只有黑、白、灰",
          "首屏两个按钮看起来是整圆角，页头 Sign Up 实测圆角 6px",
          "页面里有 2 个 canvas 元素，我们没有核对它们画的是什么"
        ],
        "en": [
          "Font Geist Sans; headline 64px, weight 400, letter-spacing −3.84px (about −0.06em)",
          "Light grey background rgb(250, 250, 250), text rgb(23, 23, 23); the first screen is black, white and grey only",
          "The two hero buttons look fully rounded; Sign Up in the header measures 6px",
          "The page holds 2 canvas elements; we did not check what they draw"
        ]
      },
      "learn": {
        "zh": "字重 400 配很紧的字距：标题不靠加粗，靠大小和紧凑拉出分量，整页因此显得克制。右侧三行短句把一个抽象的标题拆成三个具体的对象，读者一眼知道它为谁服务。",
        "en": "Weight 400 with very tight tracking: the headline gets its weight from size and compactness rather than boldness, which keeps the page restrained. The three short lines on the right turn an abstract headline into three concrete subjects, so a reader sees who it serves at a glance."
      },
      "avoid": {
        "zh": "首屏把三个意思分在三栏，窄屏上必须重排，我们没有在手机上看过它怎么处理。−0.06em 的字距只适合这种大号标题；我们的判断是用在正文上会难读，但没有实测。",
        "en": "The first screen spreads three ideas over three columns, which must reflow on a narrow screen; we did not look at how it does on a phone. −0.06em tracking only suits headlines this large; our reading is that it would be hard to read in body text, which we did not test."
      },
      "checkedAt": "2026-11-20"
    }
  },
  {
    "id": "supabase",
    "name": "Supabase",
    "category": "landing",
    "tag": "Developer",
    "url": "https://supabase.com/",
    "source": "link-only",
    "focus": {
      "zh": "两行标题（第二行绿色）+ 右侧一段说明 → 七张产品卡拼成的便当格，每张一幅线描插图 → 标志墙 → 带标签页的后台演示",
      "en": "A two-line headline with the second line in green and a paragraph on the right → a bento grid of seven product cards, each with a line illustration → logo wall → a tabbed dashboard demo"
    },
    "application": {
      "zh": "多模块开发平台的便当格产品总览",
      "en": "Bento overviews for multi-module developer platforms"
    },
    "publisher": "Supabase",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:57:00+08:00"
  },
  {
    "id": "clerk",
    "name": "Clerk",
    "category": "landing",
    "tag": "Developer",
    "url": "https://clerk.com/",
    "source": "link-only",
    "focus": {
      "zh": "标题下直接嵌入可切换的真实登录组件（用户认证、多租户、企业、代理四个标签）→ 客户标志 → 转入黑色区块的功能卡",
      "en": "A live, tabbed sign-up component sits right under the headline (user, multi-tenant, enterprise and agent auth) → customer logos → feature cards in a black section"
    },
    "application": {
      "zh": "把真实组件当首屏演示的开发者产品",
      "en": "Developer products that demo the real component in the first screen"
    },
    "publisher": "Clerk",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:56:00+08:00"
  },
  {
    "id": "liveblocks",
    "name": "Liveblocks",
    "category": "landing",
    "tag": "Developer",
    "url": "https://liveblocks.io/",
    "source": "link-only",
    "focus": {
      "zh": "黑底居中两行标题 + 一个新功能胶囊 → 客户标志 → 「像 Copilot 的 AI 助手、像 Google Docs 的批注、像 Linear 的收件箱」三张对照卡",
      "en": "A centred two-line headline on black with a new-feature pill → customer logos → three cards framed as “AI companion like Copilot, annotations like Google Docs, inbox like Linear”"
    },
    "application": {
      "zh": "用熟悉产品做类比来解释底层能力",
      "en": "Explaining infrastructure through analogies to familiar products"
    },
    "publisher": "Liveblocks",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:54:00+08:00"
  },
  {
    "id": "railway",
    "name": "Railway",
    "category": "landing",
    "tag": "Developer",
    "url": "https://railway.com/",
    "source": "link-only",
    "focus": {
      "zh": "手绘风的夜空、山脉和新干线做整页背景，衬线标题压在上面，产品界面嵌在画中 → 标志格 → 左侧时间轴串起功能段落",
      "en": "A hand-drawn night sky, mountains and a bullet train as the full-page backdrop, a serif headline on top and the product UI set into the scene → logo grid → a left-hand timeline threading the feature sections"
    },
    "application": {
      "zh": "想用插画氛围区别于同类的开发者工具",
      "en": "Developer tools that want an illustrated mood instead of the usual dark grid"
    },
    "publisher": "Railway",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:53:00+08:00"
  },
  {
    "id": "warp",
    "name": "Warp",
    "category": "landing",
    "tag": "Developer",
    "url": "https://www.warp.dev/",
    "source": "link-only",
    "focus": {
      "zh": "等宽字体大标题 → 「fig. 1 — the factory」实时任务格：小方块按排队、工作、等待、完成四种状态变色并附图例 → 带文件树的 YAML 配置 → 01–08 编号功能",
      "en": "A monospace headline → “fig. 1 — the factory”, a live grid of small squares coloured by queued, working, waiting and shipped with a legend → a YAML config with its file tree → features numbered 01–08"
    },
    "application": {
      "zh": "把系统状态做成图表式首屏的开发者产品",
      "en": "Developer products that turn system state into a figure on the first screen"
    },
    "publisher": "Warp",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:52:00+08:00"
  },
  {
    "id": "zed",
    "name": "Zed",
    "category": "landing",
    "tag": "Developer",
    "url": "https://zed.dev/",
    "source": "link-only",
    "focus": {
      "zh": "像公司年报：衬线「Zed Industries」+ 一句使命 → 两张并排产品卡（各带成立年份、一句话和下载按钮）→ 编辑器截图",
      "en": "Laid out like a company report: a serif “Zed Industries” and a mission line → two product cards side by side, each with an “Est.” year, one line and a download button → an editor screenshot"
    },
    "application": {
      "zh": "一家公司两个产品的并列首页",
      "en": "Homepages that present two products from one company side by side"
    },
    "publisher": "Zed Industries",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:50:00+08:00"
  },
  {
    "id": "granola",
    "name": "Granola",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://www.granola.ai/",
    "source": "link-only",
    "focus": {
      "zh": "衬线大标题占左半屏，右侧是会议窗口和视频通话的拼贴 → 三条带线描图标的功能行 → 一整行巨字「For the doers」→ 深色标志墙",
      "en": "A serif headline fills the left half, a collage of the meeting window and a video call on the right → three feature rows with line icons → one giant line “For the doers” → a dark logo wall"
    },
    "application": {
      "zh": "想显得有编辑感的生产力工具",
      "en": "Productivity tools that want an editorial feel"
    },
    "publisher": "Granola",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:49:00+08:00"
  },
  {
    "id": "clay",
    "name": "Clay",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://www.clay.com/",
    "source": "link-only",
    "focus": {
      "zh": "3D 玩具景观（漏斗、放大镜、跷跷板）铺满首屏 → 标题与两个按钮 → 客户标志、引言和数字混排在一块圆角面板里 → 用例标签切换表格演示",
      "en": "A 3D toy landscape (funnel, magnifier, seesaw) fills the first screen → headline and two buttons → logos, quotes and numbers mixed inside one rounded panel → use-case tabs switching a spreadsheet demo"
    },
    "application": {
      "zh": "销售与数据类 SaaS 的证据面板",
      "en": "Proof panels for sales and data SaaS"
    },
    "publisher": "Clay",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:48:00+08:00"
  },
  {
    "id": "mercury",
    "name": "Mercury",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://mercury.com/",
    "source": "link-only",
    "focus": {
      "zh": "山谷晨雾中一张办公桌的照片做首屏，标题下是邮箱输入和两个按钮，底部一行监管声明 → 深色区块里左侧功能列表、右侧账户界面",
      "en": "A desk standing in a misty valley as the first screen, an email field with two buttons under the headline and a regulatory line at the bottom → a dark section with a feature list on the left and the accounts UI on the right"
    },
    "application": {
      "zh": "金融产品的首屏和合规声明摆放",
      "en": "First screens and compliance lines for finance products"
    },
    "publisher": "Mercury",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:46:00+08:00"
  },
  {
    "id": "family",
    "name": "Family",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://family.co/",
    "source": "link-only",
    "focus": {
      "zh": "两侧散落的卡通角色和贴纸围着居中标题 → 3×2 功能格，每格一个迷你界面（发送、备份、状态时间线）→ 三部手机分别演示发送、接收、兑换",
      "en": "Cartoon characters and stickers scattered on both sides of a centred headline → a 3×2 feature grid with one mini interface per cell (send, back-up, status timeline) → three phones demonstrating send, receive and swap"
    },
    "application": {
      "zh": "想显得友好的钱包或消费金融 App 官网",
      "en": "Wallet and consumer-finance sites that want to feel friendly"
    },
    "publisher": "Family",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:45:00+08:00"
  },
  {
    "id": "craft",
    "name": "Craft",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://www.craft.do/",
    "source": "link-only",
    "focus": {
      "zh": "蓝天、剪纸云和拼贴元素做首屏，衬线标题下是一个圆角产品窗口 → 五个线描图标的用途行 → 「How people use Craft」真人照片卡，每张写职业和用途",
      "en": "Blue sky, paper-cut clouds and collage pieces as the first screen with a rounded product window under the serif headline → five line-icon use cases → “How people use Craft” portrait cards, each with a role and what they use it for"
    },
    "application": {
      "zh": "笔记和个人工具的用户故事区块",
      "en": "User-story blocks for note-taking and personal tools"
    },
    "publisher": "Craft Docs",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:44:00+08:00"
  },
  {
    "id": "amie",
    "name": "Amie",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://amie.so/",
    "source": "link-only",
    "focus": {
      "zh": "Product Hunt 和 App Store 徽章 → 标题 → 一张完整的会议笔记界面 → 「Within 47 seconds:」高亮的一句承诺 → 「Replaces: Fireflies, Otter, Fathom」和一段自问自答的 Why Amie",
      "en": "Product Hunt and App Store badges → headline → one complete meeting-notes screen → a promise with “Within 47 seconds:” highlighted → “Replaces: Fireflies, Otter, Fathom” and a self-questioning “Why Amie?” paragraph"
    },
    "application": {
      "zh": "小团队产品用坦白语气写首页",
      "en": "Small-team products that write the homepage in a candid voice"
    },
    "publisher": "Amie",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:42:00+08:00"
  },
  {
    "id": "superhuman",
    "name": "Superhuman",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://superhuman.com/",
    "source": "link-only",
    "focus": {
      "zh": "紫色晚霞里一个人的背影做首屏，标题和一个按钮 → 标志格 → 「Superhuman Go」小节：标题、一句、两个按钮，再是深绿和深红两张功能卡",
      "en": "A person's back against a purple dusk as the first screen with the headline and one button → logo grid → a “Superhuman Go” section: title, one line, two buttons, then deep-green and deep-red feature cards"
    },
    "application": {
      "zh": "多产品套件的首页",
      "en": "Homepages for multi-product suites"
    },
    "publisher": "Superhuman",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:41:00+08:00"
  },
  {
    "id": "elevenlabs",
    "name": "ElevenLabs",
    "category": "landing",
    "tag": "AI",
    "url": "https://elevenlabs.io/",
    "source": "link-only",
    "focus": {
      "zh": "标题「Bringing technology to life」→ 三个标签页（Creative、Agents、API）里是彩色球体轮播，每个球代表一种声音 → 灰度标志墙 → 两平台并排截图",
      "en": "The headline “Bringing technology to life” → three tabs (Creative, Agents, API) holding a carousel of coloured spheres, one per voice → a greyscale logo wall → two platforms shown side by side"
    },
    "application": {
      "zh": "声音或无形产品的可视化首屏",
      "en": "Visual first screens for voice and other intangible products"
    },
    "publisher": "ElevenLabs",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:40:00+08:00"
  },
  {
    "id": "runway",
    "name": "Runway",
    "category": "landing",
    "tag": "AI",
    "url": "https://runway.com/",
    "source": "link-only",
    "focus": {
      "zh": "圆角框里的整幅影片首屏 → 「Three platforms built on-top of the same Real-World Intelligence models」三栏，每栏一张照片、一段说明和两三个按钮 → 下方用标签页切换三平台",
      "en": "A full-width film in a rounded frame as the first screen → “Three platforms built on-top of the same Real-World Intelligence models” in three columns, each with a photo, a paragraph and two or three buttons → tabs below switch between the three"
    },
    "application": {
      "zh": "一家公司多条产品线的分栏介绍",
      "en": "Column layouts for a company with several product lines"
    },
    "publisher": "Runway",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:38:00+08:00"
  },
  {
    "id": "fal",
    "name": "fal",
    "category": "landing",
    "tag": "AI",
    "url": "https://fal.ai/",
    "source": "link-only",
    "focus": {
      "zh": "橄榄绿底、青色标题、荧光绿按钮，像素碎片和撕纸贴图散在四周 → 标志行 → 三个彩色标签页切换 Model APIs / Serverless / Compute",
      "en": "Olive ground, cyan headline, neon-green buttons, with pixel fragments and torn-paper cut-outs around → logo row → three coloured tabs switching Model APIs / Serverless / Compute"
    },
    "application": {
      "zh": "想用粗粝配色区别于黑白科技风的 AI 平台",
      "en": "AI platforms that want a rough palette instead of black-and-white tech"
    },
    "publisher": "fal",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:37:00+08:00"
  },
  {
    "id": "rapha",
    "name": "Rapha",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://www.rapha.cc/",
    "source": "link-only",
    "focus": {
      "zh": "顶部滚动促销条 → 一张产品堆叠的静物大图 → 全大写粗体「THE GIFT EDIT」和两个方形按钮 → 带色卡和价格的商品轮播 → 三张竖图按品类分流",
      "en": "A scrolling promo bar → one large still life of stacked products → bold caps “THE GIFT EDIT” with two square buttons → a product carousel with colour chips and prices → three tall images splitting by category"
    },
    "application": {
      "zh": "节日礼品导购页",
      "en": "Seasonal gift-guide pages"
    },
    "publisher": "Rapha",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:36:00+08:00"
  },
  {
    "id": "hay",
    "name": "HAY",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://www.hay.com/",
    "source": "link-only",
    "focus": {
      "zh": "细字导航 + 居中标志 → 两张满幅大图并排讲当季故事 → 三张同高的图，各配一行以斜杠收尾的衬线大写说明（「SLOW HOLIDAY MORNINGS /」）→ 再两张并排，说明同样写法",
      "en": "A thin nav with a centred logo → two large images side by side for the season's story → three equal images, each captioned in serif caps ending in a slash (“SLOW HOLIDAY MORNINGS /”) → two more side by side, captioned the same way"
    },
    "application": {
      "zh": "家具与生活方式品牌的编辑式首页",
      "en": "Editorial homepages for furniture and lifestyle brands"
    },
    "publisher": "HAY",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:34:00+08:00"
  },
  {
    "id": "oura",
    "name": "Oura",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://ouraring.com/",
    "source": "link-only",
    "focus": {
      "zh": "衬线标题「Wear your best life」在左，戴着戒指的手从右上伸进来 → 居中一句衬线主张 → 带类别胶囊的照片卡横向排开 → 「86% of Oura Members」衬线大数字",
      "en": "The serif headline “Wear your best life” on the left, a ringed hand reaching in from the top right → a centred serif claim → photo cards with category pills in a horizontal row → “86% of Oura Members” as a serif statistic"
    },
    "application": {
      "zh": "健康硬件的温和、有证据的首页",
      "en": "Calm, evidence-led homepages for health hardware"
    },
    "publisher": "Oura",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:33:00+08:00"
  },
  {
    "id": "playdate",
    "name": "Playdate",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://play.date/",
    "source": "link-only",
    "focus": {
      "zh": "灰底上一台黄色掌机的大图和「Season 3」贴纸 → 三行口语化说明 → 一整屏的黄色巨字「play date」和紫色「Shop Now!!」→ 黄底的「The System.」「The Design.」分段",
      "en": "A yellow handheld on grey with a “Season 3” sticker → three lines of chatty copy → a full-screen yellow wordmark “play date” and a purple “Shop Now!!” → “The System.” and “The Design.” sections on yellow"
    },
    "application": {
      "zh": "单一硬件产品的玩味官网",
      "en": "Playful single-product hardware sites"
    },
    "publisher": "Panic",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:32:00+08:00"
  },
  {
    "id": "analogue",
    "name": "Analogue",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://www.analogue.co/",
    "source": "link-only",
    "focus": {
      "zh": "一屏一个产品：浅灰底居中产品照 + 小标题 + 黑色「Buy Now」胶囊，中间一条滚动公告，接着「Pocket in stock now」同样结构，再到蓝黑对角的两款机器",
      "en": "One product per screen: a centred product photo on pale grey with a small title and a black “Buy Now” pill, a scrolling announcement, then “Pocket in stock now” in the same structure, then two consoles on a blue-black diagonal"
    },
    "application": {
      "zh": "多款硬件的逐屏展示",
      "en": "Screen-by-screen showcases for a hardware line"
    },
    "publisher": "Analogue",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:30:00+08:00"
  },
  {
    "id": "locomotive",
    "name": "Locomotive",
    "category": "landing",
    "tag": "Studio",
    "url": "https://locomotive.ca/",
    "source": "link-only",
    "focus": {
      "zh": "红色像素化人像铺满首屏，青色衬线与黑色无衬线混排标题 → 一枚冠军戒指照片配「Seven Years Running」→ 「Featured work」用整行的巨大衬线客户名做列表",
      "en": "A red pixelated portrait fills the first screen with a headline mixing cyan serif and black sans → a championship ring photo captioned “Seven Years Running” → “Featured work” as a list of giant serif client names"
    },
    "application": {
      "zh": "想靠字体和一张图撑住首屏的工作室",
      "en": "Studios that carry the first screen with type and one image"
    },
    "publisher": "Locomotive",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:29:00+08:00"
  },
  {
    "id": "buck",
    "name": "BUCK",
    "category": "landing",
    "tag": "Studio",
    "url": "https://buck.co/",
    "source": "link-only",
    "focus": {
      "zh": "左上标志、右侧一段自我介绍做页头 → 作品以不等宽的两列排布，每件下面是「Work」+ 项目名 + 一句话",
      "en": "The logo top left and a one-paragraph introduction as the header → work laid out in two uneven columns, each piece captioned “Work” + project name + one line"
    },
    "application": {
      "zh": "动画与品牌工作室的作品首页",
      "en": "Work-first homepages for animation and brand studios"
    },
    "publisher": "BUCK",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:28:00+08:00"
  },
  {
    "id": "collins",
    "name": "COLLINS",
    "category": "landing",
    "tag": "Studio",
    "url": "https://www.wearecollins.com/",
    "source": "link-only",
    "focus": {
      "zh": "衬线一句「Rewrite your worth.」居中，大片留白 → 一张圆角影片 → 「Programs」：Brand Refresh、Reposition 等每行一个名字配一句口号",
      "en": "A single serif line “Rewrite your worth.” centred in white space → one rounded video → “Programs”: Brand Refresh, Reposition and more, one name and one slogan per row"
    },
    "application": {
      "zh": "以服务项目为结构的咨询型工作室",
      "en": "Consultancy-style studios structured by programme"
    },
    "publisher": "COLLINS",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:26:00+08:00"
  },
  {
    "id": "ordinary-folk",
    "name": "Ordinary Folk",
    "category": "landing",
    "tag": "Studio",
    "url": "https://ordinaryfolk.co/",
    "source": "link-only",
    "focus": {
      "zh": "三组两行的导航 → 「Hi. We are Ordinary Folk. We love good work.」带播放按钮 → 作品按不同尺寸错落排列，每件标客户名和项目名",
      "en": "Three two-line nav groups → “Hi. We are Ordinary Folk. We love good work.” with a play button → work staggered in different sizes, each labelled with client and project"
    },
    "application": {
      "zh": "动效工作室的错落作品墙",
      "en": "Staggered work walls for motion studios"
    },
    "publisher": "Ordinary Folk",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:25:00+08:00"
  },
  {
    "id": "darkroom",
    "name": "Darkroom",
    "category": "landing",
    "tag": "Studio",
    "url": "https://darkroom.engineering/",
    "source": "link-only",
    "focus": {
      "zh": "红色像素字体的「WHERE THINGS GET DEVELOPED」横贯黑底，下面是词典式的两条释义和一段等宽说明 → 第一件作品的霓虹街景影片占满宽度",
      "en": "“WHERE THINGS GET DEVELOPED” in red pixel type across black, two dictionary-style definitions and a monospace paragraph beneath → the first project's neon street film at full width"
    },
    "application": {
      "zh": "工程型工作室的硬核首页",
      "en": "Hard-edged homepages for engineering-led studios"
    },
    "publisher": "Darkroom",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:24:00+08:00"
  },
  {
    "id": "koto",
    "name": "Koto",
    "category": "landing",
    "tag": "Studio",
    "url": "https://koto.com/",
    "source": "link-only",
    "focus": {
      "zh": "首屏是整屏影片，左下角两行「We're Koto / The Creative Company」，右上角显示当地时间 → 往下是客户项目的影片卡片",
      "en": "A full-screen film as the first screen, two lines “We're Koto / The Creative Company” bottom left and the local time top right → client project films as cards below"
    },
    "application": {
      "zh": "用影片而不是文字开场的品牌工作室",
      "en": "Brand studios that open with film instead of copy"
    },
    "publisher": "Koto",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:22:00+08:00"
  },
  {
    "id": "devouring-details",
    "name": "Devouring Details",
    "category": "landing",
    "tag": "Creative",
    "url": "https://devouringdetails.com/",
    "source": "link-only",
    "focus": {
      "zh": "左侧一把细刻度尺贯穿页面，顶部一条橙线和「Register now」小标 → 两栏引言（左边提问、右边定义）→ 一段径向时间轴的影片，注明全部影像录自 React 组件 → 正文 → 平台截图",
      "en": "A thin ruler runs down the left edge, an orange line and a small “Register now” tag at the top → a two-column opening (a question on the left, a definition on the right) → a radial-timeline film captioned as recorded from React components → body text → a screenshot of the platform"
    },
    "application": {
      "zh": "课程或手册类产品的长文首页",
      "en": "Long-form homepages for courses and reference manuals"
    },
    "publisher": "Rauno Freiberg",
    "kind": "official-site",
    "designer": "Rauno Freiberg",
    "checkedAt": "2026-11-12",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-12T10:21:00+08:00"
  },
  {
    "id": "x-abu_uiuxdesign-690328",
    "name": "Live Activity widget wall",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/abu_uiuxdesign/status/2120407931837690328",
    "source": "link-only",
    "focus": {
      "zh": "几十个 iOS 实时活动小组件在黑底上成列滚动：咖啡计时、外卖状态和地图、航班进度条、血糖曲线、心率波形、健身房倒计时，每个都在自己的小窗里走动，配色各自成组",
      "en": "Dozens of iOS Live Activity widgets scroll in columns on black: an espresso timer, delivery status with a map, a flight progress bar, a glucose curve, a heart-rate waveform, a gym countdown, each animating inside its own small window with its own colour set"
    },
    "application": {
      "zh": "锁屏和灵动岛类小组件的信息密度与动效",
      "en": "Information density and motion for lock-screen and Dynamic Island widgets"
    },
    "publisher": "Abu : UI/UX Designer (@abu_uiuxdesign)",
    "kind": "social-post",
    "designer": "Abu : UI/UX Designer",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2120407931837690328",
      "author": "Abu : UI/UX Designer",
      "handle": "abu_uiuxdesign",
      "date": "2026-11-11",
      "lang": "en",
      "text": "Live Activity Widgets: Motion Exploration https://t.co/0e48xQC4Nz",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T11:59:00+08:00"
  },
  {
    "id": "neon",
    "name": "Neon",
    "category": "landing",
    "tag": "Developer",
    "url": "https://neon.com/",
    "source": "link-only",
    "focus": {
      "zh": "黑底首屏是一片绿色竖条噪波图 → 一行小等宽字说明归属 → 两行大标题，关键词带虚线下划线 → 两个药丸按钮 → 客户标志 → 编号 01、02 的章节：左侧超大灰色序号，右侧一句黑白双色的标题，五个产品各配一张小界面图错落排开",
      "en": "A field of green vertical noise bars on black → one small monospace line of ownership → a two-line headline with the key term dotted-underlined → two pill buttons → customer logos → chapters numbered 01 and 02: a huge grey numeral on the left, one two-tone sentence on the right, and five products each with a small interface shot staggered below"
    },
    "application": {
      "zh": "产品线很多的开发者平台的章节式首页",
      "en": "Chaptered homepages for developer platforms with many products"
    },
    "publisher": "Neon",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:58:00+08:00"
  },
  {
    "id": "convex",
    "name": "Convex",
    "category": "landing",
    "tag": "Developer",
    "url": "https://www.convex.dev/",
    "source": "link-only",
    "focus": {
      "zh": "黑底上全大写的压缩字体标题「ALL GAS NO BREAKAGES」，右侧一张给 AI 代理用的安装卡（复制提示词、npm 命令）→ 橙、红、紫三道粗条带从右上扫到左下 → 米色区块：客户标志、四条带勾选框的承诺、甘特图式的网格 → 回到黑底的三张组件卡，各带一行 npm install",
      "en": "A compressed all-caps headline “ALL GAS NO BREAKAGES” on black, with a setup card for AI agents (copy the prompt, npm command) on the right → three thick orange, red and purple stripes sweep from top right to bottom left → a cream band with customer logos, a four-item checklist of promises and a Gantt-like grid → back to black for three component cards, each with an npm install line"
    },
    "application": {
      "zh": "面向开发者和代理的后端产品首页，用复古条纹做品牌记忆点",
      "en": "Backend product homepages for developers and agents, with retro stripes as the brand cue"
    },
    "publisher": "Convex",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:57:00+08:00"
  },
  {
    "id": "planetscale",
    "name": "PlanetScale",
    "category": "landing",
    "tag": "Developer",
    "url": "https://planetscale.com/",
    "source": "link-only",
    "focus": {
      "zh": "整页用等宽字体排成一份技术文档：顶部一条黄色通告 → 一段带内链的正文代替大标题 → 「PlanetScale powers Tier 0 databases at:」下面是五列十八行、黑色细边框的客户标志表格 → 一段引用",
      "en": "The whole page set in monospace like a technical document: a yellow notice bar → a paragraph with inline links instead of a hero headline → “PlanetScale powers Tier 0 databases at:” over a five-column, eighteen-row table of customer logos in thin black borders → a pull quote"
    },
    "application": {
      "zh": "用文档体和表格讲可信度的基础设施首页",
      "en": "Infrastructure homepages that argue credibility with document-style text and tables"
    },
    "publisher": "PlanetScale",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:56:00+08:00"
  },
  {
    "id": "x-nono_ai_archive-286698",
    "name": "NONO MARKET soft grocery concept",
    "category": "practice",
    "tag": "Web",
    "ai": true,
    "url": "https://x.com/nono_ai_archive/status/2120448953074286698",
    "source": "link-only",
    "focus": {
      "zh": "一个虚构生鲜店的网站：首屏是几团模糊的水果色块和一个大号「98」，随后桃子、煎蛋、葱和购物袋由虚化渐渐对焦；商品列表悬停时该行放大并浮出商品图，详情页只剩名字、一张大图、价格和「Add to cart」。作者说明布局是自己的，交互由 Claude（Opus 5.5）生成",
      "en": "A website for a make-believe grocery: the first screen is a few blurred fruit-coloured blobs and a big “98”, then a peach, a fried egg, spring onions and a shopping bag come into focus; hovering a row of the product list enlarges it and floats the product image, and a detail page keeps only the name, one big picture, a price and “Add to cart”. The author says the layout is theirs and the interactions were generated by Claude (Opus 5.5)"
    },
    "application": {
      "zh": "小型电商的留白版式和虚化对焦的加载感",
      "en": "White-space layouts and blur-to-focus loading for small shops"
    },
    "publisher": "노노아카이브 (@nono_ai_archive)",
    "kind": "social-post",
    "designer": "노노아카이브",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2120448953074286698",
      "author": "노노아카이브",
      "handle": "nono_ai_archive",
      "date": "2026-11-11",
      "lang": "ko",
      "text": "Opus 5.5\n\n1. 모바일 ui 인터랙션\n2. 레이아웃 디자인 제작 영상\n\n잉여디자인 주고 \n클로드에게 인터랙션 디자인 맡겨봤습니다. https://t.co/doPKmRy1Ig",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T11:55:00+08:00"
  },
  {
    "id": "bun",
    "name": "Bun",
    "category": "landing",
    "tag": "Developer",
    "url": "https://bun.sh/",
    "source": "link-only",
    "focus": {
      "zh": "白底左侧三行粗黑标题（fast 为洋红）和带 macOS/Windows 切换的安装命令框，右侧一张带标签页的基准测试卡，条形上站着 Bun 的吉祥物 → 「USED BY」标志条 → 四张工具卡，各贴一枚「REPLACES …」的彩色爆炸贴纸 → 左侧五步清单、右侧终端回放",
      "en": "On white, a three-line heavy headline on the left (“fast” in magenta) over an install box with a macOS/Windows toggle, and on the right a tabbed benchmark card whose bars carry Bun’s mascot → a “USED BY” logo strip → four tool cards, each with a coloured starburst sticker reading “REPLACES …” → a five-step list on the left and a terminal replay on the right"
    },
    "application": {
      "zh": "以基准对比开场、用贴纸做功能卡的开发者工具首页",
      "en": "Benchmark-led first screens and sticker-style feature cards for developer tools"
    },
    "publisher": "Bun",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:54:00+08:00"
  },
  {
    "id": "tailwind",
    "name": "Tailwind CSS",
    "category": "landing",
    "tag": "Developer",
    "url": "https://tailwindcss.com/",
    "source": "link-only",
    "focus": {
      "zh": "白底上铺着浅灰斜线网格，每段文字上方用小字印出它自己的工具类名（text-8xl text-gray-950 …）→ 三行超大标题 → 左侧代码编辑器、右侧它渲染出的卡片 → 「Supported by the best」下面是四列赞助商标志网格",
      "en": "A pale diagonal-hatched grid on white, and above every block of text the page prints its own utility classes in small type (text-8xl text-gray-950 …) → a three-line giant headline → a code editor on the left and the card it renders on the right → “Supported by the best” over a four-column sponsor grid"
    },
    "application": {
      "zh": "用产品自身的语法做装饰的框架首页",
      "en": "Framework homepages that decorate with the product’s own syntax"
    },
    "publisher": "Tailwind Labs",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:53:00+08:00"
  },
  {
    "id": "trigger",
    "name": "Trigger.dev",
    "category": "landing",
    "tag": "Developer",
    "url": "https://trigger.dev/",
    "source": "link-only",
    "focus": {
      "zh": "深色首屏的背景是一张放大虚化的运行时间线 → 「NEW」胶囊、两行标题、荧光绿主按钮和「Copy setup prompt」次按钮 → 一排用例标签（AI agents、Webhooks、Media processing …）切换左侧代码和右侧说明 → 客户标志 → 整段引用占满一屏",
      "en": "A blurred, enlarged run timeline as the dark hero background → a “NEW” pill, a two-line headline, a neon green primary button and a “Copy setup prompt” secondary → a row of use-case tabs (AI agents, Webhooks, Media processing …) switching the code on the left and the copy on the right → customer logos → one quote filling a screen"
    },
    "application": {
      "zh": "按用例切换代码示例的开发者平台首页",
      "en": "Developer platform homepages that switch code samples by use case"
    },
    "publisher": "Trigger.dev",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:52:00+08:00"
  },
  {
    "id": "x-nahographics-594724",
    "name": "Pencil portrait timelapse",
    "category": "practice",
    "tag": "Illustration",
    "url": "https://x.com/NahoGraphics/status/2120032687658594724",
    "source": "link-only",
    "focus": {
      "zh": "一张少女肖像从铅笔线稿到上色的延时：先定眉眼和鼻梁，再勾手、手表和长发，最后以淡紫灰的发色、红唇和红耳环收尾，纸纹始终可见",
      "en": "A timelapse of a girl’s portrait from pencil lines to colour: eyes, brows and nose first, then the hand, the watch and the long hair, finished with lilac-grey hair, red lips and red earrings, the paper grain visible throughout"
    },
    "application": {
      "zh": "人物插画的起稿顺序和手绘质感",
      "en": "Drawing order and hand-made texture for character illustration"
    },
    "publisher": "ソウノナホ｜Illustrator (@NahoGraphics)",
    "kind": "social-post",
    "designer": "ソウノナホ｜Illustrator",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2120032687658594724",
      "author": "ソウノナホ｜Illustrator",
      "handle": "NahoGraphics",
      "date": "2026-11-10",
      "lang": "en",
      "text": "#illustration #timelapse #drawing https://t.co/4xopm6MONT",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T11:51:00+08:00"
  },
  {
    "id": "mintlify",
    "name": "Mintlify",
    "category": "landing",
    "tag": "Developer",
    "url": "https://mintlify.com/",
    "source": "link-only",
    "focus": {
      "zh": "左上一枚「Agent traffic 77.6561%」的数据小标 → 衬线三行标题 → 右侧文档站截图，背后是黄绿色细线束扫过 → 「Join 20,000+ …」加八格标志 → 一行实时数字条（Agents at work today、API requests …）→ 四张带线束插画的功能卡，第一张嵌着「Ask AI anything…」输入框",
      "en": "A small data chip “Agent traffic 77.6561%” top left → a three-line serif headline → a docs-site screenshot on the right with bundles of yellow-green hairlines sweeping behind it → “Join 20,000+ …” beside an eight-cell logo grid → a live numbers strip (Agents at work today, API requests …) → four feature cards with the same line art, the first holding an “Ask AI anything…” field"
    },
    "application": {
      "zh": "把实时数据当装饰的文档和开发者产品首页",
      "en": "Docs and developer product homepages that use live numbers as ornament"
    },
    "publisher": "Mintlify",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:50:00+08:00"
  },
  {
    "id": "fly",
    "name": "Fly.io",
    "category": "landing",
    "tag": "Developer",
    "url": "https://fly.io/",
    "source": "link-only",
    "focus": {
      "zh": "淡紫渐变的天空里是手绘插画：热气球、火箭和玻璃罩里的小岛 → 衬线标题第二行紫色斜体 → 橙色「Start free」→ 「Work with the agents and tools you already use」配 3×3 的代理工具格 → 浅蓝、浅紫的圆角卡讲用途 → 深紫区块里的框架标志网格",
      "en": "Hand-drawn illustration on a lilac gradient sky: hot-air balloons, a rocket and islands under glass domes → a serif headline whose second line is purple italic → an orange “Start free” → “Work with the agents and tools you already use” beside a 3×3 grid of agent tools → pale blue and lilac rounded cards for use cases → a framework logo grid on deep purple"
    },
    "application": {
      "zh": "用插画软化基础设施产品的首页",
      "en": "Illustration that softens an infrastructure homepage"
    },
    "publisher": "Fly.io",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:49:00+08:00"
  },
  {
    "id": "mistral",
    "name": "Mistral AI",
    "category": "landing",
    "tag": "AI",
    "url": "https://mistral.ai/",
    "source": "link-only",
    "focus": {
      "zh": "米白底，标题中间嵌一面像素旗，四角是橙黄像素方块和像素小猫、城堡这类 8 位装饰 → 一张带链接的通告卡 → 五个客户标志平分一行，细线分隔 → 灰底上「No one else should hold the strings to your」下面是放射状的细线 → 左侧四项标签、中间说明、右侧一面绿色像素贴纸墙",
      "en": "Off-white, with a pixel flag set into the headline and 8-bit ornaments in the corners: orange and yellow pixel blocks, a pixel cat, a castle → an announcement card with a link → five customer logos sharing one row, hairline-divided → on grey, “No one else should hold the strings to your” over radiating thin lines → four tabs on the left, copy in the middle and a wall of green pixel stickers on the right"
    },
    "application": {
      "zh": "用像素装饰做品牌个性的 AI 公司首页",
      "en": "AI company homepages that build personality from pixel ornaments"
    },
    "publisher": "Mistral AI",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:48:00+08:00"
  },
  {
    "id": "x-99kahoy-714325",
    "name": "Refreshing an old illustration",
    "category": "practice",
    "tag": "Illustration",
    "url": "https://x.com/99kahoy/status/2118381501125714325",
    "source": "link-only",
    "focus": {
      "zh": "作者重画两年前的一幅插画：细线稿里一个男人站在帷幕旁，上下边框是一排帆船；先铺上米黄与深蓝的色块，再给皮肤、衬衫和帷幕加上纹理和阴影，最后换成红边框定稿",
      "en": "The author redraws an illustration begun two years earlier: a man beside a curtain in thin linework, with a row of sailing ships as the top and bottom border; flat cream and deep blue blocks go in first, then texture and shading on skin, shirt and curtain, and a red frame finishes it"
    },
    "application": {
      "zh": "编辑插画的线稿到上色流程与装饰边框",
      "en": "Line-to-colour process and decorative borders for editorial illustration"
    },
    "publisher": "kahoy (@99kahoy)",
    "kind": "social-post",
    "designer": "kahoy",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118381501125714325",
      "author": "kahoy",
      "handle": "99kahoy",
      "date": "2026-11-05",
      "lang": "en",
      "text": "the process of refreshing an illustration i began drawing two years ago https://t.co/vw9Jv42Wi3",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T11:47:00+08:00"
  },
  {
    "id": "groq",
    "name": "Groq",
    "category": "landing",
    "tag": "AI",
    "url": "https://groq.com/",
    "source": "link-only",
    "focus": {
      "zh": "米色底、等宽小字导航和橙色描边按钮 → 首屏是一篇宣言：一句一段的浅灰大字从「Every customer served.」排到「Groq makes inference work at scale.」，四角散着橙色小方块 → 页脚之前两行占满宽度的黑色大字「PREMIER NEOCLOUD FOR FAST INFERENCE」",
      "en": "Beige ground, small monospace nav and an orange outlined button → the first screen is a manifesto: one sentence per paragraph in pale grey display type, from “Every customer served.” to “Groq makes inference work at scale.”, with small orange squares scattered in the corners → before the footer two lines of full-width black type, “PREMIER NEOCLOUD FOR FAST INFERENCE”"
    },
    "application": {
      "zh": "以宣言代替功能介绍的首页",
      "en": "Homepages that lead with a manifesto instead of features"
    },
    "publisher": "Groq",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:46:00+08:00"
  },
  {
    "id": "together",
    "name": "Together AI",
    "category": "landing",
    "tag": "AI",
    "url": "https://www.together.ai/",
    "source": "link-only",
    "focus": {
      "zh": "白底左侧两行标题（第二行灰）和两个方角按钮，右侧一组蓝紫橙的玻璃质 3D 形体，带「PRODUCTION INFERENCE」「OPTIMIZED TRAINING」这类标注线 → 「TRUSTED BY」标志条 → 三个大标签（Inference、Compute、Model shaping）切换下方的功能清单和产品截图 → 深蓝区块里四张研究论文卡，各带分类小标",
      "en": "A two-line headline (second line grey) and two square-cornered buttons on the left, and on the right a cluster of blue, purple and orange glassy 3D forms with callout lines such as “PRODUCTION INFERENCE” and “OPTIMIZED TRAINING” → a “TRUSTED BY” strip → three big tabs (Inference, Compute, Model shaping) switching the feature list and product shot below → four research-paper cards with category tags on deep navy"
    },
    "application": {
      "zh": "用标注线把 3D 主视觉和产品线对应起来",
      "en": "Callout lines that tie a 3D key visual to the product lines"
    },
    "publisher": "Together AI",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:45:00+08:00"
  },
  {
    "id": "arcade",
    "name": "Arcade",
    "category": "landing",
    "tag": "AI",
    "url": "https://www.arcade.software/",
    "source": "link-only",
    "focus": {
      "zh": "白底上隐约一条时间轴刻度（00:10、00:15 …）→ 标题里嵌着视频片段和光标两个小图标 → 一个提示输入框和用途小标签 → 「Trusted by 37,000+ teams …」加灰色标志 → 一叠翻开的卡片，最上面写着「The coordination tax」→ 浅灰大字段落里同样嵌着小图标",
      "en": "A faint timeline ruler (00:10, 00:15 …) across white → a headline with a video clip and a cursor set inline as small icons → a prompt box with use-case chips → “Trusted by 37,000+ teams …” over grey logos → a fanned stack of cards, the top one reading “The coordination tax” → pale grey display paragraphs with the same inline icons"
    },
    "application": {
      "zh": "在标题里嵌小图标的 AI 产品首页",
      "en": "AI product homepages with small icons set inline in the headline"
    },
    "publisher": "Arcade",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:44:00+08:00"
  },
  {
    "id": "x-kuvshinov_ilya-883737",
    "name": "Cat-ear girl timelapse",
    "category": "practice",
    "tag": "Illustration",
    "url": "https://x.com/Kuvshinov_Ilya/status/2119623276070883737",
    "source": "link-only",
    "focus": {
      "zh": "洋红色单色的插画延时：先在淡粉网格上画紫线草稿，再描成干净的黑线，最后整张转成洋红底、深紫影的双色画面，配一个猫头对话泡",
      "en": "A magenta monochrome illustration timelapse: a purple-line draft on a pale pink grid, then clean black line art, then the whole image switched to a two-tone of magenta ground and deep purple shadow, with a cat-head speech bubble"
    },
    "application": {
      "zh": "双色插画和社交头图",
      "en": "Two-tone illustration and social avatars"
    },
    "publisher": "イリヤ・クブシノブ (@Kuvshinov_Ilya)",
    "kind": "social-post",
    "designer": "イリヤ・クブシノブ",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2119623276070883737",
      "author": "イリヤ・クブシノブ",
      "handle": "Kuvshinov_Ilya",
      "date": "2026-11-09",
      "lang": "ja",
      "text": "タイムラプス🐈‍⬛💕 https://t.co/XjDyoYLlsL",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T11:43:00+08:00"
  },
  {
    "id": "spline",
    "name": "Spline",
    "category": "landing",
    "tag": "AI",
    "url": "https://spline.design/",
    "source": "link-only",
    "focus": {
      "zh": "黑底居中标题，「3D design tool」外框着一个选区框，「team」「agents」带下划线 → 一个提示输入框和示例标签（Product viewer、Website hero、Island game …）→ 编辑器截图，里面是体素城市 → 客户标志 → 「From prompt to production in one file」下面是 01 PROMPT、02 CONNECT、03 BUILD、04 SHIP 四张编号卡",
      "en": "A centred headline on black with a selection box drawn around “3D design tool” and “team” and “agents” underlined → a prompt box with example chips (Product viewer, Website hero, Island game …) → an editor screenshot holding a voxel city → customer logos → “From prompt to production in one file” over four numbered cards: 01 PROMPT, 02 CONNECT, 03 BUILD, 04 SHIP"
    },
    "application": {
      "zh": "创作工具首页的编号步骤卡",
      "en": "Numbered step cards for creative tool homepages"
    },
    "publisher": "Spline",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:42:00+08:00"
  },
  {
    "id": "miro",
    "name": "Miro",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://miro.com/",
    "source": "link-only",
    "focus": {
      "zh": "顶部一条黑色通告带着光标和名牌 → 点阵画布上居中衬线标题「Human collaboration at the speed of AI」，邮箱框和黑色按钮，两侧浮着带连接线的卡片 → 灰色客户标志 → 一块研究画布的插画：访谈脚本、视频卡、便利贴，带「Andrey」「Brian」这样的协作者名牌和「Research Sidekick」标签 → 黄色高亮的用例标签行",
      "en": "A black notice bar with a cursor and a name tag → on a dotted canvas a centred serif headline “Human collaboration at the speed of AI”, an email field and a black button, with cards on connector lines floating either side → grey customer logos → an illustration of a research canvas: interview script, video cards, sticky notes, collaborator name tags such as “Andrey” and “Brian” and a “Research Sidekick” label → a row of use-case tabs with a yellow highlight"
    },
    "application": {
      "zh": "协作产品用画布和名牌讲多人协作",
      "en": "Collaboration products that show teamwork with a canvas and name tags"
    },
    "publisher": "Miro",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:41:00+08:00"
  },
  {
    "id": "tally",
    "name": "Tally",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://tally.so/",
    "source": "link-only",
    "focus": {
      "zh": "白底粗黑标题，关键词下一道粉色手绘波浪线，四周散着手绘对话泡（「Yes!」「NOP.」）和涂鸦 → 一张表单编辑器截图 → 客户标志 → 「A form builder like no other」→ 粉色描边的特性卡，里面是一幅线描的海浪和人物 → 两栏说明卡，左边嵌着「/」命令菜单",
      "en": "A heavy black headline on white with a pink hand-drawn wave under the key word, and hand-drawn speech bubbles (“Yes!”, “NOP.”) and doodles scattered around → a form-editor screenshot → customer logos → “A form builder like no other” → a pink-outlined feature card holding a line drawing of a wave and figures → two explainer cards, the left one with a “/” command menu inside"
    },
    "application": {
      "zh": "用涂鸦让工具类产品显得轻松",
      "en": "Doodles that make a utility product feel light"
    },
    "publisher": "Tally",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:40:00+08:00"
  },
  {
    "id": "x-jamesjeanart-549951",
    "name": "Hunger Games poster process",
    "category": "practice",
    "tag": "Poster",
    "url": "https://x.com/JamesJeanArt/status/2119812756052549951",
    "source": "link-only",
    "focus": {
      "zh": "一张电影海报的创作过程：铅笔草图里人物抱着孩子，被蝴蝶和藤蔓缠绕；iPad 上用红线勾花朵和朱鹭，参考了日本六十年代的拼贴海报；再到 Photoshop 里铺紫色天空、画金色卷发，字幕一路解释构图意图",
      "en": "The making of a film poster: a pencil sketch of a figure cradling a child, wrapped in butterflies and vines; red linework of flowers and an ibis on the iPad, with a 1960s Japanese collage poster as reference; then a purple sky and golden curls in Photoshop, captions explaining the composition all the way"
    },
    "application": {
      "zh": "叙事型海报的草图、参考与上色",
      "en": "Sketch, reference and colour for narrative posters"
    },
    "publisher": "James Jean (@JamesJeanArt)",
    "kind": "social-post",
    "designer": "James Jean",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2119812756052549951",
      "author": "James Jean",
      "handle": "JamesJeanArt",
      "date": "2026-11-09",
      "lang": "en",
      "text": "The process behind the creation of my poster for The Hunger Games: Sunrise on the Reaping @TheHungerGames https://t.co/UG7o9D93AK",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T11:39:00+08:00"
  },
  {
    "id": "kagi",
    "name": "Kagi",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://kagi.com/",
    "source": "link-only",
    "focus": {
      "zh": "白底，特大的字标旁边是一只画成线稿的狗 → 一个搜索框和三条示例查询 → 一行「100% user funded. 0% advertising.」→ 「Take back control of search …」和五个功能标签 → 灰色图案面板中央一个带开关的「Lenses」大药丸 → 左标题右说明的两栏 → 四个彩色引号开头的用户评价",
      "en": "White, with an oversized wordmark and a line-drawn dog beside it → a search field and three sample queries → one line, “100% user funded. 0% advertising.” → “Take back control of search …” with five feature tabs → a grey patterned panel with a large “Lenses” pill and toggle at its centre → a two-column block, heading left and copy right → four testimonials opening with coloured quotation marks"
    },
    "application": {
      "zh": "以搜索框为首屏的工具型产品首页",
      "en": "Tool homepages whose first screen is the search field itself"
    },
    "publisher": "Kagi",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:38:00+08:00"
  },
  {
    "id": "knock",
    "name": "Knock",
    "category": "landing",
    "tag": "Developer",
    "url": "https://knock.app/",
    "source": "link-only",
    "focus": {
      "zh": "左侧三行标题、一段说明和两个带键盘提示（S、D）的按钮，右侧一棵珊瑚色的点云「树」，枝头用等宽小字标着 build audience、set voice and tone 这样的步骤 → 客户标志下各标一行「Case study」→ 「Orchestrate beautiful, cross-channel messaging」→ 工作流编辑器截图，右侧是代理配置面板 → 四格功能，底部用等宽字列出子项",
      "en": "A three-line headline, a paragraph and two buttons with keyboard hints (S, D) on the left, and on the right a coral point-cloud “tree” whose branches are labelled in small monospace with steps such as build audience and set voice and tone → customer logos each captioned “Case study” → “Orchestrate beautiful, cross-channel messaging” → a workflow-editor screenshot with an agent configuration panel → four feature cells with monospace sub-items along the bottom"
    },
    "application": {
      "zh": "开发者产品用数据可视化代替主视觉",
      "en": "Developer products that use a data visualisation as the key visual"
    },
    "publisher": "Knock",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:37:00+08:00"
  },
  {
    "id": "diabrowser",
    "name": "Dia",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://www.diabrowser.com/",
    "source": "link-only",
    "focus": {
      "zh": "黄色首屏上是树叶的影子，一行衬线小标「More than a browser. A better workday.」和一个占满宽度的花体「DIA」→ 白色区块以弧线切入，黑色药丸按钮「Download Dia for free」→ 「Dia reads between the tabs」：左侧 01、02、03 三步，右侧两张浏览器截图，一张是配油画和竖排日期的「The Friday Brief」，一张是浅蓝的周报",
      "en": "Leaf shadows across a yellow first screen, a small serif line “More than a browser. A better workday.” and a full-width swash-serif “DIA” → the white section cuts in with a curve and a black pill “Download Dia for free” → “Dia reads between the tabs”: steps 01, 02, 03 on the left, and on the right two browser screenshots, one “The Friday Brief” with a painting and vertical dates, one a pale blue weekly recap"
    },
    "application": {
      "zh": "消费类软件用一个字标和一种颜色开场",
      "en": "Consumer software that opens with one wordmark and one colour"
    },
    "publisher": "The Browser Company",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:36:00+08:00"
  },
  {
    "id": "x-posterlad-339220",
    "name": "Lenticular gradient poster",
    "category": "practice",
    "tag": "Poster",
    "url": "https://x.com/posterlad/status/2115772638316339220",
    "source": "link-only",
    "focus": {
      "zh": "作者举着一张正方形海报转动：画面是一个由蓝、橙、黄扇形组成的圆，随着角度变化，色块像棱镜一样错位重组；背景墙上是他的其他海报",
      "en": "The author tilts a square poster: a circle of blue, orange and yellow wedges that shift and recombine like a prism as the angle changes, with his other posters on the wall behind"
    },
    "application": {
      "zh": "印刷海报里的角度变化效果",
      "en": "Angle-dependent effects in printed posters"
    },
    "publisher": "posterlad (@posterlad)",
    "kind": "social-post",
    "designer": "posterlad",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2115772638316339220",
      "author": "posterlad",
      "handle": "posterlad",
      "date": "2026-10-29",
      "lang": "zxx",
      "text": "https://t.co/dJ7z824Hhw",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T11:35:00+08:00"
  },
  {
    "id": "anytype",
    "name": "Anytype",
    "category": "landing",
    "tag": "Knowledge",
    "url": "https://anytype.io/",
    "source": "link-only",
    "focus": {
      "zh": "整屏套在细边框里：左侧黑色无衬线「A safe haven」接珊瑚色衬线斜体「for digital collaboration」，右侧一组黑白像素画的办公物件（日历、文件夹、带笑脸的笔记本）→ 底部四格：三格文字特性，第四格是一个视频按钮，右下角透出暖色渐变 → 中间浮着「WHAT / WHY / WHO」的深色药丸",
      "en": "The whole screen sits inside a thin border: black sans “A safe haven” followed by coral serif italic “for digital collaboration” on the left, and a set of black-and-white pixel-art office objects (a calendar, folders, a laptop with a smiling face) on the right → four cells along the bottom, three text features and a video button, with a warm gradient showing in the corner → a dark “WHAT / WHY / WHO” pill floating in the middle"
    },
    "application": {
      "zh": "混用无衬线与衬线斜体的标题",
      "en": "Headlines that mix sans with serif italic"
    },
    "publisher": "Anytype",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:34:00+08:00"
  },
  {
    "id": "mymind",
    "name": "mymind",
    "category": "landing",
    "tag": "Knowledge",
    "url": "https://mymind.com/",
    "source": "link-only",
    "focus": {
      "zh": "一个橙黄到粉红的巨大光晕圆盘顶着两行衬线标题「Remember everything. Organize nothing.」→ 一句话里嵌着五个彩色描边的词（notes、bookmarks、inspiration …）→ 平台按钮条 → 应用截图配手机 → 「OUR MANIFESTO」：衬线首字下沉的长文",
      "en": "A huge orange-to-pink glowing disc behind a two-line serif headline “Remember everything. Organize nothing.” → one sentence with five words set in coloured outline pills (notes, bookmarks, inspiration …) → a platform button strip → an app screenshot with a phone → “OUR MANIFESTO”: long serif text with a drop cap"
    },
    "application": {
      "zh": "用光晕和宣言体讲产品价值观",
      "en": "A glow and a manifesto to carry a product’s values"
    },
    "publisher": "mymind",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:33:00+08:00"
  },
  {
    "id": "jitter",
    "name": "Jitter",
    "category": "landing",
    "tag": "Creative",
    "url": "https://jitter.video/",
    "source": "link-only",
    "focus": {
      "zh": "白底居中的两行特粗标题「Design in motion. Now with AI.」和一枚淡紫药丸按钮 → 一行客户标志 → 三张灰底模板卡（海报、产品转场、宣传片）各带作者头像 → 一段浅灰色的大字说明 → 编辑器截图",
      "en": "A centred two-line extra-bold headline “Design in motion. Now with AI.” and a lavender pill button on white → one row of customer logos → three grey template cards (a poster, a product transition, a promo reel) each with an author avatar → a paragraph of large pale grey type → an editor screenshot"
    },
    "application": {
      "zh": "用模板卡展示动效工具的产出",
      "en": "Template cards that show what a motion tool produces"
    },
    "publisher": "Jitter",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:32:00+08:00"
  },
  {
    "id": "x-ayushsoni_io-482292",
    "name": "Indent identity, rejected direction",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/ayushsoni_io/status/2120257536557482292",
    "source": "link-only",
    "focus": {
      "zh": "一套被否掉的品牌方案：四个圆形字形标分别代表 Code、Data、Review、Oncall，卡片在米白、荧光绿、橙红和深灰四种底色间切换，点阵式的横条和「Code [1]」「Oncall [4]」的编号做系统感",
      "en": "A rejected identity direction: four circular glyph marks stand for Code, Data, Review and Oncall, cards switch between off-white, lime, orange-red and dark grey grounds, and dotted bars with numbered labels such as “Code [1]” and “Oncall [4]” give it a system feel"
    },
    "application": {
      "zh": "开发者工具的图形标与色卡系统",
      "en": "Glyph marks and colour-card systems for developer tools"
    },
    "publisher": "Ayush Soni (@ayushsoni_io)",
    "kind": "social-post",
    "designer": "Ayush Soni",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2120257536557482292",
      "author": "Ayush Soni",
      "handle": "ayushsoni_io",
      "date": "2026-11-10",
      "lang": "en",
      "text": "rejected brand identity for indent https://t.co/zEEJCiw7n0",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T11:31:00+08:00"
  },
  {
    "id": "sketch",
    "name": "Sketch",
    "category": "landing",
    "tag": "Creative",
    "url": "https://www.sketch.com/",
    "source": "link-only",
    "focus": {
      "zh": "粉紫渐变首屏，左侧衬线「Designers, welcome home.」，右侧说明和一个渐变描边的下载按钮 → 一张带应用图标的测试版通告卡 → 大幅编辑器截图，画布上是电视应用的界面和散落的组件 → 用户评价卡的横向轮播 → 「DESIGN」小标和衬线大标题「Design without distractions」",
      "en": "A pink-to-blue gradient first screen with serif “Designers, welcome home.” on the left and copy with a gradient-bordered download button on the right → a beta notice card with the app icon → a large editor screenshot, a TV app interface and loose components on the canvas → a horizontal carousel of testimonial cards → a “DESIGN” tag and a serif heading “Design without distractions”"
    },
    "application": {
      "zh": "设计工具的渐变首屏和衬线标题",
      "en": "Gradient first screens and serif headings for design tools"
    },
    "publisher": "Sketch",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:30:00+08:00"
  },
  {
    "id": "graza",
    "name": "Graza",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://www.graza.co/",
    "source": "link-only",
    "focus": {
      "zh": "满屏煎炸的影像上压着衬线标题和一枚柠檬绿药丸按钮 → 一条跑马灯「Now Serving Olives from: Alentejo, Portugal」→ 柠檬绿区块：等宽小标、衬线标题「Get The Trio」和三只挤压瓶的照片 → 米色区块：一枚带水龙头的橄榄图标，两行衬线标语一左一右错开",
      "en": "A serif headline and a lime pill button over a full-bleed frying shot → a marquee line “Now Serving Olives from: Alentejo, Portugal” → a lime block with monospace labels, a serif heading “Get The Trio” and a photo of three squeeze bottles → a cream block with an olive-and-tap icon and a two-line serif slogan staggered left and right"
    },
    "application": {
      "zh": "食品品牌的影像首屏和高饱和色块",
      "en": "Food brands with a filmed first screen and saturated colour blocks"
    },
    "publisher": "Graza",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:29:00+08:00"
  },
  {
    "id": "bellroy",
    "name": "Bellroy",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://bellroy.com/",
    "source": "link-only",
    "focus": {
      "zh": "首屏轮播：灰色背景上一只手举着棕色钱包，左侧三行粗体标题和橙色按钮 → 一排圆形分类小图 → 方格纸底上的一句话「We’re committed to moving you through the world with confidence …」和四张照片卡（SMOOTHER TRAVEL、ORGANIZED WORKDAYS …）→ 畅销品标签页和带色点的产品卡",
      "en": "A hero carousel: a hand holding a tan wallet on grey, a three-line bold headline and an orange button on the left → a row of round category thumbnails → on graph paper, one sentence “We’re committed to moving you through the world with confidence …” and four photo cards (SMOOTHER TRAVEL, ORGANIZED WORKDAYS …) → bestseller tabs and product cards with colour dots"
    },
    "application": {
      "zh": "配件品牌按场景分组的商品首页",
      "en": "Accessory stores that group products by scenario"
    },
    "publisher": "Bellroy",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:28:00+08:00"
  },
  {
    "id": "x-specials3241-701099",
    "name": "Bartending game menus",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/SpecialS3241/status/2120410249450701099",
    "source": "link-only",
    "focus": {
      "zh": "一款调酒游戏的界面：暂停菜单是五只贴着 Calendar、Note、Relationship 标签的酒瓶，选中的瓶身变橙；调酒界面左边是基酒和调味的清单，右边一张「MENU」纸记录风味、强度、甜度的数值，倒酒时底部的进度条跟着走",
      "en": "Menus of a bartending game: the pause menu is five bottles labelled Calendar, Note, Relationship and so on, the chosen one turning orange; the mixing screen lists base spirits and mixers on the left and a “MENU” sheet on the right tracks flavour, intensity and sweetness, with a progress bar moving as the drink pours"
    },
    "application": {
      "zh": "把菜单做成实物的游戏界面",
      "en": "Game interfaces that turn menus into objects"
    },
    "publisher": "Tonight's Special (@SpecialS3241)",
    "kind": "social-post",
    "designer": "Tonight's Special",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2120410249450701099",
      "author": "Tonight's Special",
      "handle": "SpecialS3241",
      "date": "2026-11-11",
      "lang": "en",
      "text": "ESC Menu & Bartending UI Animation\npublic playtest is coming Tomorrow! 💖\n#gamedev #indiedev #ui https://t.co/jU4UocyrTK",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T11:27:00+08:00"
  },
  {
    "id": "remarkable",
    "name": "reMarkable",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://remarkable.com/",
    "source": "link-only",
    "focus": {
      "zh": "深绿首屏：左侧衬线标题「The gift of all your notes in one place」和蓝色按钮，右侧三台系着绿丝带的纸质平板 → 一行三项购买保障 → 奶白区块居中衬线「Work better, not busier」（better 为斜体）→ 一张右对齐的高照片，下面一行加粗开头的图注",
      "en": "A deep green first screen: serif “The gift of all your notes in one place” and a blue button on the left, three paper tablets tied with green ribbon on the right → a row of three purchase assurances → on cream, centred serif “Work better, not busier” with “better” in italic → a tall right-aligned photo with a caption that opens in bold"
    },
    "application": {
      "zh": "硬件品牌的衬线标题与留白",
      "en": "Serif headlines and white space for hardware brands"
    },
    "publisher": "reMarkable",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:26:00+08:00"
  },
  {
    "id": "metalab",
    "name": "Metalab",
    "category": "landing",
    "tag": "Studio",
    "url": "https://www.metalab.com/",
    "source": "link-only",
    "focus": {
      "zh": "单屏首页：黑底上一个紫色镀铬质感的巨大星形，左侧一列客户名药丸（Robinhood、Midjourney、Uber …），右上一段自述，右下衬线大字「We make interfaces」，右上角显示伦敦时间",
      "en": "A single-screen homepage: a huge purple chrome star on black, a column of client-name pills on the left (Robinhood, Midjourney, Uber …), a short statement top right, serif display “We make interfaces” bottom right, and the London time in the corner"
    },
    "application": {
      "zh": "工作室用一屏讲完自己",
      "en": "Studios that say it all on one screen"
    },
    "publisher": "Metalab",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:25:00+08:00"
  },
  {
    "id": "dixonbaxi",
    "name": "DixonBaxi",
    "category": "landing",
    "tag": "Studio",
    "url": "https://www.dixonbaxi.com/",
    "source": "link-only",
    "focus": {
      "zh": "奶白底居中字标 → 一句「Ask us anything.」和一条只有下划线的输入框「Even a random thought →」→ 一排横向滚动的作品卡（绿色渐变数字、红底徽章、黑白剧院照、黄绿底吉祥物），各贴「NEW WORK」标签",
      "en": "A centred wordmark on cream → one line, “Ask us anything.”, and an underline-only input “Even a random thought →” → a horizontally scrolling row of work cards (a green gradient numeral, a badge on red, a black-and-white theatre photo, a mascot on yellow-green), each tagged “NEW WORK”"
    },
    "application": {
      "zh": "把提问框当首屏的工作室站",
      "en": "Studio sites that make a question box the first screen"
    },
    "publisher": "DixonBaxi",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:24:00+08:00"
  },
  {
    "id": "x-egorvert-450289",
    "name": "Homepage hero as a rug",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/egorvert/status/2118372794568450289",
    "source": "link-only",
    "focus": {
      "zh": "把官网首屏做成一块会飘动的地毯：标题、说明和按钮都是真实的 HTML，用 canvas 印到 WebGL 模拟的织物上，鼠标掠过时布料卷起、抖动再铺平，绿色的卷草纹理一直在",
      "en": "A homepage hero turned into a rug that moves: the headline, copy and button are real HTML printed through canvas onto WebGL-simulated fabric, which curls, shakes and settles as the pointer passes, the green scroll pattern staying put"
    },
    "application": {
      "zh": "首屏的实体材质化处理",
      "en": "Giving a first screen a physical material"
    },
    "publisher": "Egor (@egorvert)",
    "kind": "social-post",
    "designer": "Egor",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118372794568450289",
      "author": "Egor",
      "handle": "egorvert",
      "date": "2026-11-05",
      "lang": "en",
      "text": "Turned our homepage hero section into a rug with realistic fabric physics.\n\nUsed the HTML in canvas API so all the text and buttons are actual HTML from our website printed onto a fabric texture simulated in WebGL. https://t.co/FzxoCKk0b9",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T11:23:00+08:00"
  },
  {
    "id": "cuberto",
    "name": "Cuberto",
    "category": "landing",
    "tag": "Studio",
    "url": "https://cuberto.com/",
    "source": "link-only",
    "focus": {
      "zh": "白底居中两行标题「Digital design & development agency」→ 一组项目截图围着中央一张「Not another HR tool」的页面拼成拼贴 → 「WHAT WE DO」两栏 → 服务清单做成编号手风琴：01 Digital Product Design 展开为黑色大卡，02 到 05 是灰色折叠行",
      "en": "A centred two-line headline “Digital design & development agency” on white → project screens arranged as a collage around a central “Not another HR tool” page → a two-column “WHAT WE DO” → the services as a numbered accordion: 01 Digital Product Design opened as a large black card, 02 to 05 as grey collapsed rows"
    },
    "application": {
      "zh": "服务列表的手风琴写法",
      "en": "Service lists written as an accordion"
    },
    "publisher": "Cuberto",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:22:00+08:00"
  },
  {
    "id": "lemonsqueezy",
    "name": "Lemon Squeezy",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://www.lemonsqueezy.com/",
    "source": "link-only",
    "focus": {
      "zh": "黄色通告条 → 紫罗兰色首屏：左侧四行白色标题和白色药丸按钮，右侧一台倾斜的平板显示数据面板 → 白色客户标志 → 白底上一整段加大的宣言式正文 → 左侧编号手风琴（01 Global tax compliance …），右侧粉色面板里的「Merchant of Record」勾选清单",
      "en": "A yellow notice bar → a violet first screen: a four-line white headline and a white pill button on the left, a tilted tablet showing a dashboard on the right → white customer logos → one enlarged manifesto-style paragraph on white → a numbered accordion on the left (01 Global tax compliance …) and a pink panel with a “Merchant of Record” checklist on the right"
    },
    "application": {
      "zh": "支付产品的单色首屏与编号清单",
      "en": "Single-colour first screens and numbered lists for payment products"
    },
    "publisher": "Lemon Squeezy",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T11:21:00+08:00"
  },
  {
    "id": "x-motionographer-076189",
    "name": "Food Forest: Ketelbroek",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/motionographer/status/2112916128167076189",
    "source": "link-only",
    "focus": {
      "zh": "一段讲荷兰食物森林的动画：灌木和果树从方格纸上长出来，圆规在草地上画圈，整片森林在木桌上成形，最后缩成餐盘里的一小片林子",
      "en": "An animation about a Dutch food forest: shrubs and fruit trees grow out of graph paper, a compass draws circles in the grass, a whole forest forms on a wooden desk and ends as a small wood on a dinner plate"
    },
    "application": {
      "zh": "用桌面比例讲宏观议题的说明动画",
      "en": "Explainer animation that tells a big subject at desk scale"
    },
    "publisher": "Motionographer (@motionographer)",
    "kind": "social-post",
    "designer": "Freek Freriks",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2112916128167076189",
      "author": "Motionographer®",
      "handle": "motionographer",
      "date": "2026-10-21",
      "lang": "en",
      "text": "Food Forest: Ketelbroek | Freek Freriks\n\nA forest designed to feed us.\n\nFreek Freriks combines animation and VFX in Houdini to introduce Ketelbroek, a food forest in the Netherlands, and its mission in just 33 seconds.\n\nCreated over two months, the film’s visuals are entirely https://t.co/JE3qpVKX7X",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T11:20:00+08:00"
  },
  {
    "id": "x-raphaelschaad-757747",
    "name": "Cron mobile onboarding",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/raphaelschaad/status/2117623764338757747",
    "source": "link-only",
    "focus": {
      "zh": "Cron 手机版的引导页：每页一个日历图标和一行标题，下面是半透明的界面片段，从「1 day」到「Schedule」的视图菜单、「Now / Before」的加载对比、一张「Dinner with Sam · Saved offline」的离线卡片，右下角一只线描小兔子趴在蓝色「Next」按钮上；最后进入十一月的周视图。作者说明这是 2021 年用 React Native 加自定义 Metal 渲染做的",
      "en": "Onboarding of Cron’s phone app: each page has a calendar glyph and one headline over a translucent interface fragment, a view menu from “1 day” to “Schedule”, a “Now / Before” loading comparison, a “Dinner with Sam · Saved offline” card, and a line-drawn rabbit resting on the blue “Next” button in the corner; it ends in November’s week view. The author notes it was built in 2021 with React Native and custom Metal rendering"
    },
    "application": {
      "zh": "工具类应用的引导页和吉祥物",
      "en": "Onboarding pages and a mascot for a utility app"
    },
    "publisher": "Raphael Schaad (@raphaelschaad)",
    "kind": "social-post",
    "designer": "Raphael Schaad",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2117623764338757747",
      "author": "Raphael Schaad",
      "handle": "raphaelschaad",
      "date": "2026-11-03",
      "lang": "en",
      "text": "Calendars apps are incredibly hard to get right. So, with limited resources, in 2021 we had built Cron mobile app for iPhone and Android with React Native. We used custom Metal to get perf and it allowed us to re-use all the time zone math, grid mechanics, etc. from desktop via a https://t.co/Uhj3LX0zU4",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T17:59:00+08:00"
  },
  {
    "id": "render",
    "name": "Render",
    "category": "landing",
    "tag": "Developer",
    "url": "https://render.com/",
    "source": "link-only",
    "focus": {
      "zh": "白底首屏：两行特大黑体标题 → 一句说明 → 紫色主按钮和一个黑色次按钮 → 一张紫色渐变天空上的架构卡片：九个服务小卡（Storefront、API、Agents……）各带 Live 或 Deploying 状态，右侧一块部署日志终端 → 灰色客户标志行 → 「Click, click, done.」三步：编号方块、标题、一句说明和各自的小界面图 → 淡紫渐变上的框架图标墙",
      "en": "A white first screen: a two-line extra-large headline → one sentence → a purple primary button and a black secondary one → an architecture card on a purple gradient sky: nine service tiles (Storefront, API, Agents…) each with a Live or Deploying status and a deploy-log terminal on the right → a grey customer-logo row → “Click, click, done.” in three numbered steps, each with a title, a sentence and its own small interface shot → a wall of framework icons on a lilac gradient"
    },
    "application": {
      "zh": "把部署平台讲成三步的首页",
      "en": "Homepages that explain a deploy platform in three steps"
    },
    "publisher": "Render",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:58:00+08:00"
  },
  {
    "id": "turso",
    "name": "Turso",
    "category": "landing",
    "tag": "Developer",
    "url": "https://turso.tech/",
    "source": "link-only",
    "focus": {
      "zh": "墨黑底、薄荷绿强调：左侧三行大标题，最后一行绿色 → 一句说明和绿色药丸按钮 → 右侧一块 setup.ts 代码卡 → 一条带说明的客户标志栏 → 一张圆角大卡：居中的论点标题、一段灰色正文、一句绿色结论，下面并排画出「集中式」九宫格和「每个租户一个库」的网格对比图 → 「五个属性」：01 到 05 的编号列，各一句",
      "en": "Ink black with a mint accent: a three-line headline on the left, the last line green → one sentence and a green pill button → a setup.ts code card on the right → a customer-logo bar with its own caption → one big rounded card: a centred thesis headline, a grey paragraph, a green conclusion, then side-by-side diagrams of a “centralized” nine-cell grid versus a database-per-tenant grid → “five properties” as numbered columns 01 to 05, one sentence each"
    },
    "application": {
      "zh": "用对比图讲架构主张的开发者首页",
      "en": "Developer homepages that argue an architecture with a side-by-side diagram"
    },
    "publisher": "Turso",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:57:00+08:00"
  },
  {
    "id": "upstash",
    "name": "Upstash",
    "category": "landing",
    "tag": "Developer",
    "url": "https://upstash.com/",
    "source": "link-only",
    "focus": {
      "zh": "浅灰底，两行超大绿到黄渐变的标题 → 一句说明 → 绿色主按钮旁一个「复制 agent 提示词」按钮 → 六个产品 tab（Redis、QStash、Workflow、Vector、Box、Blob）像文件夹标签排在一张白色大卡上，卡内三栏各三条带编号的卖点 → 一块黑色代码面板，左栏是用例列表、右栏 TypeScript 和 Python 切换 → 「Fast Anywhere」整宽渐变大字压在一个点阵地球上，四个大数字",
      "en": "Light grey ground, a two-line oversized headline in a green-to-yellow gradient → one sentence → a green primary button beside a “copy agent prompt” button → six product tabs (Redis, QStash, Workflow, Vector, Box, Blob) sitting like folder tabs on one big white card, three columns of numbered claims inside → a black code panel with a use-case list on the left and a TypeScript/Python switch → “Fast Anywhere” as full-width gradient type over a dotted globe, with four big numbers"
    },
    "application": {
      "zh": "多产品数据平台的标签式首页",
      "en": "Tabbed homepages for a multi-product data platform"
    },
    "publisher": "Upstash",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:56:00+08:00"
  },
  {
    "id": "x-narynorlu-895806",
    "name": "Folded zine in a letter wrap",
    "category": "practice",
    "tag": "Print",
    "url": "https://x.com/narynorlu/status/2109936492084895806",
    "source": "link-only",
    "focus": {
      "zh": "一本对折的小 zine 和一个信封式的包装：封套是洋红和荧光黄双色的粗颗粒影像，像 riso 印出来的；zine 封面是荧光黄底上的像素格子和「SUT」「Sept 09」「23」的拼贴，内页有一张「Happy 21st Birthday」的卡片，都摊在木地板上拍",
      "en": "A folded mini zine with an envelope-style wrap: the sleeve is a coarse-grained magenta-and-fluorescent-yellow image like a riso print; the zine cover collages pixel squares with “SUT”, “Sept 09” and “23” on fluorescent yellow, and inside is a “Happy 21st Birthday” card, all shot on a wooden floor"
    },
    "application": {
      "zh": "小印量 zine 的双色印刷和折页包装",
      "en": "Two-colour printing and folded wraps for small-run zines"
    },
    "publisher": "kartu debit (@narynorlu)",
    "kind": "social-post",
    "designer": "kartu debit",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2109936492084895806",
      "author": "kartu debit",
      "handle": "narynorlu",
      "date": "2026-10-13",
      "lang": "id",
      "text": "dan first time gw buat zine yang di fold + gw bungkus ala2 surat https://t.co/BNBxfLIywU",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T17:55:00+08:00"
  },
  {
    "id": "workos",
    "name": "WorkOS",
    "category": "landing",
    "tag": "Developer",
    "url": "https://workos.com/",
    "source": "link-only",
    "focus": {
      "zh": "白底，两行标题，第二行蓝紫渐变 → 两句说明 → 蓝紫主按钮和文字链接 → 右侧一列堆叠的开关行（Audit Logs、Enterprise SSO、SCIM……），各带 Enabled 或 Ready 标签，背后是细竖线纹 → 一条公告横幅：主题演讲缩略图和三个产品小卡 → 二十四个客户标志的灰色方格墙 → 「Enterprise SSO (and a whole lot more)」：左文右图，一张倾斜的登录卡片，下面六个带图标的功能项",
      "en": "White ground, a two-line headline with the second line in a blue-violet gradient → two sentences → a violet primary button and a text link → a stacked column of toggle rows on the right (Audit Logs, Enterprise SSO, SCIM…), each tagged Enabled or Ready, over fine vertical stripes → an announcement strip with a keynote thumbnail and three product tiles → a grey grid wall of twenty-four customer logos → “Enterprise SSO (and a whole lot more)”: text left, a tilted sign-in card right, six icon features below"
    },
    "application": {
      "zh": "把功能清单做成开关列的 API 产品首页",
      "en": "API product homepages that show the feature list as a column of switches"
    },
    "publisher": "WorkOS",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:54:00+08:00"
  },
  {
    "id": "inngest",
    "name": "Inngest",
    "category": "landing",
    "tag": "Developer",
    "url": "https://www.inngest.com/",
    "source": "link-only",
    "focus": {
      "zh": "深灰底，橙红顶栏：左侧三行大写标题，最后一行「UNBREAKABLE.」只有描边 → 一段说明 → 「npm install inngest」等宽按钮和橙红按钮 → 右侧代码卡，三个 step.run 各连着一枚「COMPLETED | 1.2S」绿色标签 → 带橙点的客户标志行 → 居中的「The DX in durable execution」和两个按钮 → 一段产品界面视频 → 整屏钴蓝色块，右上角散落像素方块，白色大标题",
      "en": "Dark grey ground with a coral top bar: a three-line uppercase headline on the left, the last line “UNBREAKABLE.” in outline only → a paragraph → an “npm install inngest” monospace button and a coral button → a code card on the right where each of three step.run calls connects to a green “COMPLETED | 1.2S” tag → a customer-logo row with coral dots → a centred “The DX in durable execution” with two buttons → a product video → a full-bleed cobalt block with scattered pixel squares in the corner and a big white headline"
    },
    "application": {
      "zh": "等宽字和状态标签构成的后端工具首页",
      "en": "Backend-tool homepages built from monospace type and status tags"
    },
    "publisher": "Inngest",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:53:00+08:00"
  },
  {
    "id": "temporal",
    "name": "Temporal",
    "category": "landing",
    "tag": "Developer",
    "url": "https://temporal.io/",
    "source": "link-only",
    "focus": {
      "zh": "紫色星空网格上的首屏：一行白色大标题，两行灰色说明，紫色主按钮和等宽文字按钮 → 黑底客户标志带 → 「Watch a Workflow recover from failure」：一块可操作的演示面板，左边是带语言 tab 的工作流代码和控制台，右边是事件时间线，顶部有「Pause」「Start Over」和三步进度 → 「Write code as if failure doesn't exist」三行大标题配像素风插画",
      "en": "A first screen on a purple starfield grid: one line of big white headline, two grey lines, a purple primary button and a monospace text button → a black customer-logo band → “Watch a Workflow recover from failure”: a working demo panel with workflow code and a console on the left (language tabs), an event timeline on the right, Pause and Start Over and a three-step progress at the top → “Write code as if failure doesn’t exist” in three lines beside pixel-style art"
    },
    "application": {
      "zh": "把产品演示做进首页的开发者平台",
      "en": "Developer platforms that put a working demo on the homepage"
    },
    "publisher": "Temporal",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:52:00+08:00"
  },
  {
    "id": "x-yone_ru-314726",
    "name": "Blue cat zine",
    "category": "practice",
    "tag": "Print",
    "url": "https://x.com/yone_ru/status/2111786398437314726",
    "source": "link-only",
    "focus": {
      "zh": "一本蓝色调的猫 zine：封面是淡蓝底上一个圆形里的猫；内页用天蓝、白和棕三色画猫，翻页时夹着半透明的硫酸纸，猫的轮廓先从纸下透出来再翻开；作者说是 10 月 22 日起在展览上出售的新 zine",
      "en": "A cat zine in blues: the cover is a cat inside a circle on pale blue; inside, the cats are drawn in sky blue, white and brown, and translucent tracing-paper leaves sit between pages so a cat’s outline shows through before the page turns; the author says it is a new zine sold at an exhibition from 22 October"
    },
    "application": {
      "zh": "插画 zine 的限色和半透明插页",
      "en": "Limited palettes and translucent interleaves for illustration zines"
    },
    "publisher": "よね (Yone) (@yone_ru)",
    "kind": "social-post",
    "designer": "よね (Yone)",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2111786398437314726",
      "author": "よね/Yone COMITIA158 い44a",
      "handle": "yone_ru",
      "date": "2026-10-18",
      "lang": "ja",
      "text": "10/22〜の展示で販売する新しいZINEです！\n\n📌展示のお知らせは固定ポストをご覧ください！ https://t.co/ewJ2tLLDT7",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T17:51:00+08:00"
  },
  {
    "id": "fern",
    "name": "Fern",
    "category": "landing",
    "tag": "Developer",
    "url": "https://buildwithfern.com/",
    "source": "link-only",
    "focus": {
      "zh": "浅灰首屏：左上两行标题和一句说明，右上一排 AI 客户端图标和「用 agent 配置」按钮 → 一整块深蓝到绿的山景油画面板，中央一个「Ask AI a question」输入条，顶部两个产品 tab，底部一句白字 → 灰色客户标志行 → 三张数字卡：20M+、99%、14x 各配客户名和一张文档截图 → 一条滚动计数带 → 居中的「Docs, SDKs, and CLI from one source of truth」和四个协议胶囊、一个终端小窗",
      "en": "A light grey first screen: a two-line headline and one sentence top left, a row of AI-client icons and a “set up with your agent” button top right → a full-bleed painted mountain panel in blue and green with an “Ask AI a question” bar in the middle, two product tabs on top and one white line at the bottom → a grey customer-logo row → three figure cards (20M+, 99%, 14x) each with a customer name and a docs screenshot → a scrolling counter strip → a centred “Docs, SDKs, and CLI from one source of truth” with four protocol pills and a small terminal"
    },
    "application": {
      "zh": "用一幅画面板打破灰白版式的开发者工具首页",
      "en": "Developer-tool homepages that break a grey layout with one painted panel"
    },
    "publisher": "Fern",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:50:00+08:00"
  },
  {
    "id": "speakeasy",
    "name": "Speakeasy",
    "category": "landing",
    "tag": "AI",
    "url": "https://www.speakeasy.com/",
    "source": "link-only",
    "focus": {
      "zh": "白底，顶部一条细彩虹线：左侧两行衬线大标题，一段说明，等宽小字的公告条 → 右侧一只由 ASCII 字符组成的手 → 一张表格式的客户标志墙，左栏是「The biggest companies」「The fastest startups」的衬线标签 → 整行衬线大标题「The missing pieces in your company's AI rollout.」→ 三栏卡：各一个点阵图形、衬线标题、一句说明、三条等宽字的要点和一个下划线链接",
      "en": "White ground with a thin rainbow line on top: a two-line serif headline on the left, a paragraph, a monospace announcement bar → a hand drawn in ASCII characters on the right → a table-like wall of customer logos with serif row labels “The biggest companies” and “The fastest startups” → a full-width serif headline, “The missing pieces in your company’s AI rollout.” → three column cards, each with a dotted glyph, a serif title, one sentence, three monospace points and an underlined link"
    },
    "application": {
      "zh": "衬线加等宽字的企业级产品首页",
      "en": "Enterprise product homepages set in serif plus monospace"
    },
    "publisher": "Speakeasy",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:49:00+08:00"
  },
  {
    "id": "sentry",
    "name": "Sentry",
    "category": "landing",
    "tag": "Developer",
    "url": "https://sentry.io/",
    "source": "link-only",
    "focus": {
      "zh": "深紫星空底：一行大标题，「breaks,」是倾斜的粉色手写体 → 一句自嘲的说明 → 两个白框按钮 → 一个穿宇航服、拿着射线枪的插画角色，两侧是 Errors、Replays、Traces 面板和一块「Root Cause」推理卡 → 一个飞碟打着黄色光束照亮客户标志 → 「Developer first. Always.」和两张带霓虹边的卡：npm install 和 Root Cause",
      "en": "A deep purple starfield: one big headline where “breaks,” is tilted pink script → one self-deprecating sentence → two outlined buttons → an illustrated character in a spacesuit holding a ray gun, flanked by Errors, Replays and Traces panels and a “Root Cause” reasoning card → a flying saucer lighting the customer logos with a yellow beam → “Developer first. Always.” and two neon-edged cards: npm install and Root Cause"
    },
    "application": {
      "zh": "用插画角色和一句玩笑定调的开发者工具首页",
      "en": "Developer-tool homepages that set the tone with a character and a joke"
    },
    "publisher": "Sentry",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:48:00+08:00"
  },
  {
    "id": "axiom",
    "name": "Axiom",
    "category": "landing",
    "tag": "Analytics",
    "url": "https://axiom.co/",
    "source": "link-only",
    "focus": {
      "zh": "黑底，右上角几道橙色斜线：两行大标题、两行说明、橙色主按钮 → 一块深色产品界面：顶部 Query/Stream/Dashboards tab，一个三行查询，下面是数据集列表、字段列表和一个 axiom-agent 终端对话 → 左边一段引语、右边八个客户标志的方格 → 「What worked at terabytes doesn't work at petabytes.」→ 三张深色卡：折线图、一张「Over Budget」的发票、一张架构图",
      "en": "Black ground with a few orange diagonals top right: a two-line headline, two lines of copy, an orange primary button → a dark product interface: Query/Stream/Dashboards tabs, a three-line query, then a dataset list, a field list and an axiom-agent terminal conversation → a quotation on the left and a grid of eight customer logos on the right → “What worked at terabytes doesn’t work at petabytes.” → three dark cards: a line chart, an “Over Budget” invoice and an architecture diagram"
    },
    "application": {
      "zh": "把产品界面当首屏主体的数据平台",
      "en": "Data platforms that make the product interface the first screen"
    },
    "publisher": "Axiom",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:46:00+08:00"
  },
  {
    "id": "honeycomb",
    "name": "Honeycomb",
    "category": "landing",
    "tag": "Analytics",
    "url": "https://www.honeycomb.io/",
    "source": "link-only",
    "focus": {
      "zh": "淡蓝渐变首屏：两行标题，关键词蓝色 → 三行说明 → 蓝色实心和描边两个按钮 → 一个深色终端卡，agent 在里面查 checkout 延迟 → 灰色客户标志行 → 「One unified platform. Built for today's software.」→ 三张圆角大卡，分别是草绿、黄、浅蓝底，各放一张产品截图和一段说明",
      "en": "A pale blue gradient first screen: a two-line headline with the key term in blue → three lines of copy → a solid and an outlined blue button → a dark terminal card where an agent investigates checkout latency → a grey customer-logo row → “One unified platform. Built for today’s software.” → three big rounded cards on grass green, yellow and light blue, each with a product screenshot and a paragraph"
    },
    "application": {
      "zh": "三色大卡分栏的可观测性产品首页",
      "en": "Observability homepages that split features into three coloured cards"
    },
    "publisher": "Honeycomb",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:45:00+08:00"
  },
  {
    "id": "pinecone",
    "name": "Pinecone",
    "category": "landing",
    "tag": "AI",
    "url": "https://www.pinecone.io/",
    "source": "link-only",
    "focus": {
      "zh": "白底带细网格线：左上「Give agents data」，data 是蓝色，一段说明，蓝色方按钮 → 右上一片由小字符组成的蓝色点阵渐变 → 顶部一个「Builder / Business Leader」切换 → 客户标志行 → 「One API key. Every way you build.」：一块代码卡，tab 是 Claude Code、Cursor、Copilot…… → 「Cost-performance at any scale」：两个下拉和一个「Get an estimate」按钮 → Nexus 一节：左边 {lower cost} 这样的等宽标签和一句说明，右边 97%、30x 的大数字",
      "en": "White ground with fine grid lines: “Give agents data” top left with data in blue, a paragraph, a square blue button → a blue dot-gradient of tiny characters top right → a “Builder / Business Leader” switch at the top → a customer-logo row → “One API key. Every way you build.”: a code card whose tabs are Claude Code, Cursor, Copilot… → “Cost-performance at any scale”: two dropdowns and a “Get an estimate” button → a Nexus section with monospace tags like {lower cost} and a sentence on the left, big figures such as 97% and 30x on the right"
    },
    "application": {
      "zh": "按读者身份切换的开发者首页",
      "en": "Developer homepages that switch by who is reading"
    },
    "publisher": "Pinecone",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:44:00+08:00"
  },
  {
    "id": "x-socoloffalex-382665",
    "name": "Trava identity",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/socoloffalex/status/2112509806141382665",
    "source": "link-only",
    "focus": {
      "zh": "一套给 Trava AI（YC26）的品牌识别：衬线字标先以描点的轮廓线出现，再填成实体；一个切角方块里的衬线 T 做图形标，在奶油黄和黑两种底色之间切换；两张逆光的人物侧脸上叠着字标和「The AI safety net for trade」；还有一组由线条和星点变形而来的 T",
      "en": "An identity for Trava AI (YC26): the serif wordmark appears first as a dotted outline, then fills solid; a serif T inside a chamfered square is the mark, switching between cream and black grounds; two backlit profile portraits carry the wordmark and “The AI safety net for trade”; and a set of Ts morphs out of lines and star dots"
    },
    "application": {
      "zh": "金融科技品牌的衬线字标与单一图形标",
      "en": "Serif wordmarks and a single mark for fintech brands"
    },
    "publisher": "Alex Socoloff (@socoloffalex)",
    "kind": "social-post",
    "designer": "Alex Socoloff",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2112509806141382665",
      "author": "Alex Socoloff",
      "handle": "socoloffalex",
      "date": "2026-10-20",
      "lang": "en",
      "text": "Brand identity for the Trava AI (YC26) https://t.co/ABzxya0Mr1",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T17:43:00+08:00"
  },
  {
    "id": "hume",
    "name": "Hume",
    "category": "landing",
    "tag": "AI",
    "url": "https://www.hume.ai/",
    "source": "link-only",
    "focus": {
      "zh": "炭黑首屏：两行衬线标题浮在一片灰色像素点阵上 → 四行说明 → 白色药丸按钮 → 一块白色产品面板：左边淡紫背景上的「Customer Calls」音频卡，右边一张问题表格，每行一个问题和彩色答案格 → 一排统计卡：5 of 7、50+、100M+、10+ years，衬线大数 → 「There is more to voice than words.」左右分栏 → 一行人物照片，中间一张大图叠着 Tone、Expression、Context 三个评分卡",
      "en": "A charcoal first screen: a two-line serif headline floating over a field of grey pixel dots → four lines of copy → a white pill button → a white product panel: a “Customer Calls” audio card on lilac on the left, a question table on the right with a coloured answer cell per row → a row of stat cards (5 of 7, 50+, 100M+, 10+ years) in serif numerals → “There is more to voice than words.” split left and right → a row of portraits, the middle one large with Tone, Expression and Context score cards on top"
    },
    "application": {
      "zh": "语音 AI 产品的衬线加数据面板首页",
      "en": "Voice-AI homepages that pair serif type with data panels"
    },
    "publisher": "Hume AI",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:42:00+08:00"
  },
  {
    "id": "folk",
    "name": "folk",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://www.folk.app/",
    "source": "link-only",
    "focus": {
      "zh": "白底：等宽小字的公告「[ INTRODUCING PHONE CALL RECORDING ]」→ 两行紧排的黑体大标题 → 一句说明 → 一个邮箱输入、团队规模下拉和黑色按钮拼成的一行 → 一张灰色渐变上的产品界面：左侧导航、中间按阶段分列的客户卡、右侧带「Relation summary」的联系人侧栏 → 一张表格式的客户标志墙，左栏是评分 → 两行超大标题「Everything your team needs to manage customer relationships, end-to-end.」",
      "en": "White ground: a small monospace announcement “[ INTRODUCING PHONE CALL RECORDING ]” → a tightly set two-line headline → one sentence → an email field, a team-size dropdown and a black button joined into one row → a product interface on a grey gradient: side navigation, client cards in stage columns, a contact sidebar with a “Relation summary” → a table-like wall of customer logos with ratings in the first column → an oversized two-line headline, “Everything your team needs to manage customer relationships, end-to-end.”"
    },
    "application": {
      "zh": "紧排黑体和表格线的 CRM 首页",
      "en": "CRM homepages with tight grotesk type and table rules"
    },
    "publisher": "folk",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:41:00+08:00"
  },
  {
    "id": "tana",
    "name": "Tana",
    "category": "landing",
    "tag": "AI",
    "url": "https://tana.inc/",
    "source": "link-only",
    "focus": {
      "zh": "米白底：一行衬线大标题「Bring your own agents into the meeting」→ 三行说明 → 一排 agent 胶囊（Claude、ChatGPT、Gemini……）→ 右侧黑色「Download for Mac」按钮 → 一张粉紫到杏色渐变上的视频会议界面，旁边浮着一块深色的 agent 面板 → 七个合规胶囊（SOC 2、GDPR……）→ 居中的四行衬线引语和署名 → 「Your meetings. Minus the homework.」和一排场景 tab，下面是带屏幕共享的会议截图和三个状态胶囊",
      "en": "Off-white ground: one serif headline, “Bring your own agents into the meeting” → three lines of copy → a row of agent pills (Claude, ChatGPT, Gemini…) → a black “Download for Mac” button on the right → a video-call interface on a pink-to-apricot gradient with a dark agent panel floating beside it → seven compliance pills (SOC 2, GDPR…) → a centred four-line serif quotation with attribution → “Your meetings. Minus the homework.” with a row of scenario tabs, a screen-share meeting screenshot and three status pills below"
    },
    "application": {
      "zh": "衬线标题加胶囊标签的 AI 会议工具首页",
      "en": "AI meeting-tool homepages with serif headlines and pill labels"
    },
    "publisher": "Tana",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:40:00+08:00"
  },
  {
    "id": "x-secondeight_-999903",
    "name": "Tessel logo animation",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/secondeight_/status/2119771239182999903",
    "source": "link-only",
    "focus": {
      "zh": "Tessel 的标志动画：一块深灰的圆角形体被细线分成几个泡泡状的格子，各格标着 Prophase、Telophase 这样的细胞分裂阶段；形体转动、收成一个三叶的圆角三角，再变成字标旁的小图形；背景在黑和粉灰的渐变之间切换",
      "en": "A logo animation for Tessel: a dark grey rounded form is divided by thin lines into bubble-like cells labelled with division stages such as Prophase and Telophase; it turns, contracts into a three-lobed rounded triangle, and becomes the small mark beside the wordmark, while the background shifts between black and a pink-grey gradient"
    },
    "application": {
      "zh": "由分割形体生成图形标的动态识别",
      "en": "Motion identities that grow a mark out of a divided form"
    },
    "publisher": "Sam Hox (@secondeight_)",
    "kind": "social-post",
    "designer": "Sam Hox",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2119771239182999903",
      "author": "Sam Hox",
      "handle": "secondeight_",
      "date": "2026-11-09",
      "lang": "en",
      "text": "Tessel logo animation https://t.co/ybf1kGXCmS",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T17:39:00+08:00"
  },
  {
    "id": "hey",
    "name": "HEY",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://www.hey.com/",
    "source": "link-only",
    "focus": {
      "zh": "灰白底上一张白色大卡：三组五星短评 → 两行紫到粉渐变的粗圆体标题 → 两行黑色粗体副标题 → 一个渐变药丸按钮和一句小字 → 一张紫粉渐变的收件箱截图，中央一个「See how HEY works」播放按钮，右侧探出一个「TRY HEY FREE」按钮 → 「People *really* like HEY」→ 三列浅蓝的对话气泡式证言，每条带头像和名字 → 「Screen emails like you screen your calls」渐变标题",
      "en": "A big white card on a grey ground: three five-star blurbs → a two-line headline in a rounded bold face with a purple-to-pink gradient → a two-line bold black subhead → a gradient pill button and a small line → an inbox screenshot on a purple-pink gradient with a “See how HEY works” play button in the middle and a “TRY HEY FREE” button poking in from the right → “People *really* like HEY” → three columns of light-blue speech-bubble testimonials with avatars and names → a gradient headline, “Screen emails like you screen your calls”"
    },
    "application": {
      "zh": "用对话气泡排证言的产品首页",
      "en": "Product homepages that lay testimonials out as speech bubbles"
    },
    "publisher": "37signals",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:38:00+08:00"
  },
  {
    "id": "basecamp",
    "name": "Basecamp",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://basecamp.com/",
    "source": "link-only",
    "focus": {
      "zh": "淡粉底：顶部居中的标志，两侧是登录和注册链接 → 一行蓝色下划线链接（Pricing、Features、Paths……和「105,432 people are using Basecamp right now」）→ 一个三分钟导览的小视频卡 → 两行粗黑标题和一句说明 → 六张项目界面截图叠在城市夜景和树林照片上，一句手写字「This is what Basecamp projects look like」→ 两个蓝色按钮 → 一封信：从「Hey there—」到创始人的签名、头像和邮箱",
      "en": "Pale pink ground: a centred logo with sign-in and sign-up links at the sides → a row of blue underlined links (Pricing, Features, Paths… and “105,432 people are using Basecamp right now”) → a small three-minute tour video card → a two-line bold headline and one sentence → six project screenshots laid over city-night and forest photos, with a handwritten “This is what Basecamp projects look like” → two blue buttons → a letter, from “Hey there—” to the founder’s signature, avatar and email address"
    },
    "application": {
      "zh": "用一封信代替功能列表的首页",
      "en": "Homepages that replace the feature list with a letter"
    },
    "publisher": "37signals",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:37:00+08:00"
  },
  {
    "id": "descript",
    "name": "Descript",
    "category": "landing",
    "tag": "Creative",
    "url": "https://www.descript.com/",
    "source": "link-only",
    "focus": {
      "zh": "酒红底：等宽小字眉标「AI VIDEO EDITOR」→ 两行白色衬线大标题 → 两行说明 → 珊瑚红按钮 → 一张编辑器截图，右侧叠着一块白色「Underlord」对话卡 → 一句带客户名的说明和灰色媒体标志行 → 三张黑色证言卡，各带公司标志 → 「The whole workflow, right here」衬线标题和 Record、Edit、Refine、Share、Multiply 五个 tab",
      "en": "Wine-red ground: a small monospace kicker “AI VIDEO EDITOR” → a two-line white serif headline → two lines of copy → a coral button → an editor screenshot with a white “Underlord” chat card laid over its right side → one sentence naming customers and a grey media-logo row → three black testimonial cards with company logos → a serif “The whole workflow, right here” and five tabs: Record, Edit, Refine, Share, Multiply"
    },
    "application": {
      "zh": "深底衬线的创作工具首页",
      "en": "Creative-tool homepages in serif on a dark ground"
    },
    "publisher": "Descript",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:36:00+08:00"
  },
  {
    "id": "x-nitishkmrk-546145",
    "name": "Playful thumbs feedback",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/nitishkmrk/status/2112156660265546145",
    "source": "link-only",
    "focus": {
      "zh": "一对拇指向上、向下的反馈按钮：灰白胶囊并排，光标按下左边时按钮鼓起、泛出绿色，再松开；按右边时泛出红色，拇指图标跟着轻微翻转；没有文字，只有颜色和弹性",
      "en": "A pair of thumbs-up and thumbs-down feedback buttons: grey-white pills side by side; pressing the left one makes it swell and glow green, then settle; pressing the right one glows red and the thumb icon tilts slightly; no words, only colour and springiness"
    },
    "application": {
      "zh": "反馈按钮的按下反馈",
      "en": "Press feedback for rating buttons"
    },
    "publisher": "Nitish Khagwal (@nitishkmrk)",
    "kind": "social-post",
    "designer": "Nitish Khagwal",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2112156660265546145",
      "author": "Nitish Khagwal",
      "handle": "nitishkmrk",
      "date": "2026-10-19",
      "lang": "en",
      "text": "response feedback interaction, but little playful ⎯⟡° https://t.co/QeWIy9k7lt",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T17:35:00+08:00"
  },
  {
    "id": "lottiefiles",
    "name": "LottieFiles",
    "category": "landing",
    "tag": "Creative",
    "url": "https://lottiefiles.com/",
    "source": "link-only",
    "focus": {
      "zh": "白底：顶部一张「LAUNCH WEEK」公告卡 → 左侧四行特大黑体标题，右侧一群彩色的卡通角色（星星、橙子、三角、机器人）→ 两个按钮 → 四张带彩色图标的小卡（Tiny、Motion Tokens、Interactive、Dev ready）→ 一行客户标志 → 一排作品卡：Walmart、The Washington Post、Canva、CNN 各一张插画 → 黑色区块「Your motion creation, simplified」和五个产品 tab",
      "en": "White ground: a “LAUNCH WEEK” announcement card on top → a four-line extra-large headline on the left and a crowd of colourful cartoon characters (a star, an orange, a triangle, a robot) on the right → two buttons → four small cards with coloured icons (Tiny, Motion Tokens, Interactive, Dev ready) → a customer-logo row → a row of work cards, one illustration each for Walmart, The Washington Post, Canva and CNN → a black block, “Your motion creation, simplified”, with five product tabs"
    },
    "application": {
      "zh": "用角色插画和作品墙介绍动效工具的首页",
      "en": "Motion-tool homepages that lead with character illustration and a work wall"
    },
    "publisher": "LottieFiles",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:34:00+08:00"
  },
  {
    "id": "fillout",
    "name": "Fillout",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://www.fillout.com/",
    "source": "link-only",
    "focus": {
      "zh": "一幅插画城市天空做整屏背景：居中两行白色标题，一句说明，一个「描述你要的表单」输入框和三个示例胶囊 → 六个产品 tab（Forms、Scheduling、PDF……）横排在一张白色大卡顶部，卡内左文右图：预约日历界面叠在粉色面板上 → 灰色客户标志行 → 「100,000+ organizations」和两张评分卡 → 「It all starts with a form」和两张并排的「Build with AI」「Build with drag and drop」卡",
      "en": "An illustrated city sky as the full-screen backdrop: a centred two-line white headline, one sentence, a “describe the form you want” box and three example pills → six product tabs (Forms, Scheduling, PDF…) across the top of a big white card, text left and image right inside, a booking-calendar interface over a pink panel → a grey customer-logo row → “100,000+ organizations” with two rating cards → “It all starts with a form” and two side-by-side cards, “Build with AI” and “Build with drag and drop”"
    },
    "application": {
      "zh": "插画背景上的表单工具首页",
      "en": "Form-tool homepages on an illustrated backdrop"
    },
    "publisher": "Fillout",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:33:00+08:00"
  },
  {
    "id": "brex",
    "name": "Brex",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://www.brex.com/",
    "source": "link-only",
    "focus": {
      "zh": "白底：左侧两行黑体大标题、一句说明、邮箱输入加橙色按钮、一个播放链接 → 右侧一张白色桌面上的黑色卡片和手机照片，橙色细线和十字点缀 → 淡紫灰底的「Trusted by 35,000+ top companies.」和两行灰色标志 → 「The card is just the start.」→ 五张灰色小卡，各带标题、说明和一张小界面图 → 「Solutions for every stage of growth.」三张橙色调人物照片",
      "en": "White ground: a two-line grotesk headline, one sentence, an email field with an orange button and a play link on the left → a photo of a black card and a phone on a white desk on the right, with fine orange lines and crosses → “Trusted by 35,000+ top companies.” on pale lavender with two rows of grey logos → “The card is just the start.” → five grey cards, each a title, a sentence and a small interface image → “Solutions for every stage of growth.” with three orange-toned portraits"
    },
    "application": {
      "zh": "金融产品的白底实物照片首页",
      "en": "Fintech homepages with product photography on white"
    },
    "publisher": "Brex",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:32:00+08:00"
  },
  {
    "id": "x-mrncst-643645",
    "name": "Resize handle on a side panel",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/mrncst/status/2111112939889643645",
    "source": "link-only",
    "focus": {
      "zh": "一个深色的「Brand Context Records」侧栏：左边是一张绿色节点的关系图，侧栏边缘有一个小小的拖拽把手，光标靠近时把手显现，拖动时侧栏变宽变窄，图随之让位；作者说这个把手的做法来自 Jamie Merrill 的一条帖子，自己在 Profound 的新项目里实现了一遍",
      "en": "A dark “Brand Context Records” side panel: a graph of green nodes on the left, and a tiny drag handle on the panel’s edge that appears as the pointer nears and widens or narrows the panel while the graph makes room; the author says the handle comes from a post by Jamie Merrill and was reimplemented in a new project at Profound"
    },
    "application": {
      "zh": "面板边缘的拖拽把手",
      "en": "Drag handles on panel edges"
    },
    "publisher": "Mariana Castilho (@mrncst)",
    "kind": "social-post",
    "designer": "Mariana Castilho",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2111112939889643645",
      "author": "Mariana Castilho",
      "handle": "mrncst",
      "date": "2026-10-16",
      "lang": "en",
      "text": "loved this small handle so much i implemented it in a new project we're shipping soon at @profound https://t.co/rPMCS3JLji",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T17:31:00+08:00"
  },
  {
    "id": "wise",
    "name": "Wise",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://wise.com/",
    "source": "link-only",
    "focus": {
      "zh": "亮绿底：三行深绿、压扁的大写粗体标题 → 两行说明 → 深绿和浅绿两个药丸按钮 → 三张圆角大卡：深绿底的卡片产品、黑底的汇款计算器（输入金额、到账金额、到账时间、费用）、浅蓝底的多币种账户 → 一块更大的绿色圆角面板：「SAVE UP TO 55% COMPARED TO MAJOR BANKS」和一张比较表，Wise 一行绿色高亮，下面是各家银行",
      "en": "Bright green ground: a three-line headline in condensed dark-green uppercase → two lines of copy → a dark and a light green pill button → three big rounded cards: the card product on dark green, a transfer calculator on black (amount, recipient gets, arrival, fees), multi-currency accounts on light blue → an even larger green rounded panel: “SAVE UP TO 55% COMPARED TO MAJOR BANKS” and a comparison table with the Wise row highlighted in green above the banks"
    },
    "application": {
      "zh": "单一品牌色和压扁大写字的金融首页",
      "en": "Fintech homepages built on one brand colour and condensed caps"
    },
    "publisher": "Wise",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:30:00+08:00"
  },
  {
    "id": "arena",
    "name": "Are.na",
    "category": "landing",
    "tag": "Knowledge",
    "url": "https://www.are.na/",
    "source": "link-only",
    "focus": {
      "zh": "白底窄栏，全部左对齐：一个星号标志 → 「Are.na is」后面接 a、b、c 三条定义，c 只是一个加号 → 一句带「15 years and 96 days」的说明 → 深蓝「Sign up」和灰色「Download the app」→ 一条细线 → 「How it works」：一张频道页截图和一部手机，右侧 Capture、Arrange、Search、Connect、Network 的竖排步骤 → 「No ads, no personalized recommendations」三段正文 → 一张带图片、引文和 PDF 的块级示例",
      "en": "A narrow white column, everything left-aligned: an asterisk mark → “Are.na is” followed by definitions a, b and c, where c is just a plus sign → one sentence with “15 years and 96 days” in it → a navy “Sign up” and a grey “Download the app” → a hairline → “How it works”: a channel-page screenshot and a phone, with Capture, Arrange, Search, Connect and Network as a vertical step list on the right → “No ads, no personalized recommendations” in three paragraphs → a block example with an image, a quotation and a PDF"
    },
    "application": {
      "zh": "只用一栏文字和细线的产品首页",
      "en": "Product homepages that use one text column and hairlines only"
    },
    "publisher": "Are.na",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:29:00+08:00"
  },
  {
    "id": "readwise",
    "name": "Readwise",
    "category": "landing",
    "tag": "Knowledge",
    "url": "https://readwise.io/",
    "source": "link-only",
    "focus": {
      "zh": "深绿公告卡「Meet Readwise Books」压在顶部 → 一块杏色渐变的圆角面板：两行衬线标题，「most」是斜体 → 一句说明，关键词黄色高亮 → 黑色药丸按钮 → 平板和手机的应用截图，周围散落着倾斜的高亮卡片 → 三个带彩色图标的步骤：Import Highlights、Review、Remember → 「Revisit your highlights」左文右图：带来源图标的高亮卡堆",
      "en": "A dark green announcement card, “Meet Readwise Books”, pressed against the top → a rounded apricot-gradient panel: a two-line serif headline with “most” in italic → one sentence with the key phrase highlighted yellow → a black pill button → tablet and phone screenshots with tilted highlight cards scattered around → three steps with coloured icons: Import Highlights, Review, Remember → “Revisit your highlights”, text left and a stack of highlight cards with source icons right"
    },
    "application": {
      "zh": "暖色渐变面板和衬线标题的阅读工具首页",
      "en": "Reading-tool homepages with a warm gradient panel and serif headlines"
    },
    "publisher": "Readwise",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:28:00+08:00"
  },
  {
    "id": "x-jsngr-648801",
    "name": "Mainframe designed inside Mainframe",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/jsngr/status/2120181097363648801",
    "source": "link-only",
    "focus": {
      "zh": "在 Mainframe 自己的画布里设计和运行 Mainframe：一个无边框的大画布上放着产品的前端界面（「Today」的待办列表）和一个聊天面板，右侧是 Frame 的属性和一个「Create PR」按钮，底部是一条工具条；对话框里输入后，画布上的界面跟着更新；作者说前端和后端都在这块画布上跑",
      "en": "Designing and running Mainframe inside Mainframe’s own canvas: a borderless canvas holds the product’s front end (a “Today” to-do list) and a chat panel, Frame properties and a “Create PR” button on the right, a toolbar along the bottom; typing in the chat updates the interface on the canvas, and the author says the whole front end and back end run on this canvas"
    },
    "application": {
      "zh": "画布式的设计加运行环境",
      "en": "Canvas-based design-and-run environments"
    },
    "publisher": "Jordan Singer (@jsngr)",
    "kind": "social-post",
    "designer": "Jordan Singer",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2120181097363648801",
      "author": "Jordan Singer",
      "handle": "jsngr",
      "date": "2026-11-10",
      "lang": "en",
      "text": "we design and build @mainframe inside of Mainframe\n\nhere's our full frontend and backend running on our canvas https://t.co/GAFcS5AFZN",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T17:27:00+08:00"
  },
  {
    "id": "ladybird",
    "name": "Ladybird",
    "category": "landing",
    "tag": "Developer",
    "url": "https://ladybird.org/",
    "source": "link-only",
    "focus": {
      "zh": "白底，右上角一团淡紫光晕：两行细黑体标题 → 两句说明，一个紫色链接 → 两个描边按钮 → 一张浏览器截图，窗口里打开着维基百科的瓢虫词条 → 两段大号正文 → 一块深紫到靛蓝渐变的区块「What makes Ladybird different」，三栏各一个标题和一段说明，栏顶一条细线 → 「News」列表",
      "en": "White ground with a lilac glow top right: a two-line light grotesk headline → two sentences with a purple link → two outlined buttons → a browser screenshot showing the Wikipedia article on ladybirds → two paragraphs of large body text → a deep purple-to-indigo gradient block, “What makes Ladybird different”, three columns each with a title and a paragraph under a hairline → a “News” list"
    },
    "application": {
      "zh": "非营利项目的克制首页",
      "en": "Restrained homepages for a non-profit project"
    },
    "publisher": "Ladybird Browser Initiative",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:26:00+08:00"
  },
  {
    "id": "wispr",
    "name": "Wispr Flow",
    "category": "landing",
    "tag": "AI",
    "url": "https://wisprflow.ai/",
    "source": "link-only",
    "focus": {
      "zh": "米黄底：顶部一个「Dictation / Notetaker」切换和淡紫按钮 → 两行衬线大标题，第二行斜体 → 两行说明 → 淡紫按钮和一行小字 → 一条句子的文字带绕成螺旋，另一条黑色文字带从右侧飘进，中央一个声波胶囊和「Grammar corrected」标签 → 黑色圆角区块的客户标志 → 深绿圆角区块：「4x faster than typing」衬线标题，左边「Keyboard 45 wpm」的空框、右边「Flow 220 wpm」的人物视频和飘动的文字带",
      "en": "Cream ground: a “Dictation / Notetaker” switch and a lilac button on top → a two-line serif headline with the second line italic → two lines of copy → a lilac button and a small line → one sentence as a ribbon of text curled into a spiral, another black ribbon sweeping in from the right, a waveform pill and a “Grammar corrected” tag in the middle → customer logos in a black rounded block → a deep green rounded block: a serif “4x faster than typing”, an empty “Keyboard 45 wpm” frame on the left and a “Flow 220 wpm” portrait video with drifting text ribbons on the right"
    },
    "application": {
      "zh": "把文字做成飘带的语音产品首页",
      "en": "Voice-product homepages that turn text into ribbons"
    },
    "publisher": "Wispr",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:25:00+08:00"
  },
  {
    "id": "magicspoon",
    "name": "Magic Spoon",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://magicspoon.com/",
    "source": "link-only",
    "focus": {
      "zh": "紫色星光底：左侧一堆麦片盒和一只紫色碗，一枚「$49」价格贴 → 右侧「THIS WEEK ONLY」和两行白色粗体标题，两个白色药丸按钮 → 一排九个口味的小图和名字 → 淡紫底的订阅区：左边紫色标题和四条带图标的好处，右边一个打开的印花纸箱 → 「SHOP BEST SELLERS」和三张白卡",
      "en": "A purple starlit ground: a pile of cereal boxes and a purple bowl on the left with a “$49” price sticker → “THIS WEEK ONLY” and a two-line bold white headline on the right with two white pill buttons → a row of nine flavour thumbnails with names → a subscription section on pale purple: a purple headline and four icon benefits on the left, an opened printed box on the right → “SHOP BEST SELLERS” with three white cards"
    },
    "application": {
      "zh": "单一品牌色上的促销式电商首页",
      "en": "Promotion-led shop homepages on one brand colour"
    },
    "publisher": "Magic Spoon",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:24:00+08:00"
  },
  {
    "id": "x-akella-999886",
    "name": "Codevember 05: Moss",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/akella/status/2119063950641999886",
    "source": "link-only",
    "focus": {
      "zh": "Codevember 第五天的 three.js 作品「Moss」：深绿背景上一个由石块砌成的不可能三角（致敬 Oscar Reutersvärd），石面长出青苔和小草丛，整组缓缓旋转，角度变化时三角的错位重新接上",
      "en": "Day five of Codevember in three.js, “Moss”: an impossible triangle built from stone blocks on a deep green ground, after Oscar Reutersvärd, with moss and tufts of grass growing on the stones; the whole thing turns slowly and the illusion reconnects as the angle changes"
    },
    "application": {
      "zh": "WebGL 里的材质和视错觉小品",
      "en": "Material and optical-illusion studies in WebGL"
    },
    "publisher": "akella (@akella)",
    "kind": "social-post",
    "designer": "akella",
    "checkedAt": "2026-11-13",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2119063950641999886",
      "author": "akella",
      "handle": "akella",
      "date": "2026-11-07",
      "lang": "en",
      "text": "Codevember 2026 / 05 / Moss  \n\nhttps://t.co/9Qpdof5FjY     \n\n#threejs #OscarReutersvärd https://t.co/Dmst99qXEw",
      "hasMedia": true
    },
    "addedAt": "2026-11-13T17:23:00+08:00"
  },
  {
    "id": "olipop",
    "name": "OLIPOP",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://drinkolipop.com/",
    "source": "link-only",
    "focus": {
      "zh": "米白底，绿色促销条：首屏左半红底「Black Friday came early!」的粗圆体标题和绿色按钮，右半是深绿雪夜里一只装着三罐汽水的购物篮和「50% off」贴纸 → 「Shop our collections」和五个筛选胶囊 → 一排带「Sale」「Out of Stock」贴纸的易拉罐 → 「Why OLIPOP?」天空背景上五罐并排立在冰块上 → 深绿页脚",
      "en": "Off-white ground with a green promo bar: the first screen is split, a red half with a rounded-bold “Black Friday came early!” and a green button, a dark green snowy night on the other half with a shopping basket of three cans and a “50% off” sticker → “Shop our collections” with five filter pills → a row of cans with “Sale” and “Out of Stock” stickers → “Why OLIPOP?” with five cans standing on ice against a sky → a dark green footer"
    },
    "application": {
      "zh": "饮料品牌的插画加产品照首页",
      "en": "Drink-brand homepages that mix illustration with product shots"
    },
    "publisher": "OLIPOP",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:22:00+08:00"
  },
  {
    "id": "fellow",
    "name": "Fellow",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://fellowproducts.com/",
    "source": "link-only",
    "focus": {
      "zh": "深灰顶栏下一张整宽的照片九宫格：浓缩咖啡机、人物、调酒套装、早餐、黑色咖啡机各占一格，左下格是「Holiday Gift Guides」的标题和说明 → 「Shop by category」四张浅灰底的产品图（Mixology Set、Coffee Maker、Kettles、Espresso）→ 左文右图的日历礼盒一节，一只手举着印着「24」的咖啡豆袋 → 整屏的灰墙木桌场景，红黑的浓缩咖啡机和「Espresso, evolved.」",
      "en": "Under a dark grey nav, a full-width photo grid: an espresso machine, a person, a cocktail set, breakfast and a black coffee maker each in a cell, with a “Holiday Gift Guides” title and blurb in the lower-left cell → “Shop by category” with four products on light grey (Mixology Set, Coffee Maker, Kettles, Espresso) → a text-left, image-right advent-calendar section with a hand holding a bean bag printed “24” → a full-screen grey-wall, wooden-table scene with a red-and-black espresso machine and “Espresso, evolved.”"
    },
    "application": {
      "zh": "器物品牌的照片网格首页",
      "en": "Photo-grid homepages for an objects brand"
    },
    "publisher": "Fellow",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:21:00+08:00"
  },
  {
    "id": "poppi",
    "name": "poppi",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://drinkpoppi.com/",
    "source": "link-only",
    "focus": {
      "zh": "洋红顶栏和一条滚动的绿色跑马灯 → 一张樱桃汽水的特写照片，中央是白色「prebiotics」字样，右下角一只「click me」的小罐 → 下面是一整面色块瓷砖墙：天空蓝的「sip. play. win.」、橙黄渐变上的易拉罐和「add to cart」、紫底的「SAVE WATER DRINK SODA」、橙底的「LOOKING juicy」、绿底的笑脸、樱桃和根啤的产品照 → 「we're popping up near you」和零售商标志",
      "en": "A magenta top bar and a scrolling green marquee → a close-up photo of cherry soda with “prebiotics” in white across the middle and a small “click me” can bottom right → then a whole wall of colour tiles: “sip. play. win.” on sky blue, a can with “add to cart” on an orange-yellow gradient, “SAVE WATER DRINK SODA” on purple, “LOOKING juicy” on orange, a smiley on green, product photos of cherries and root beer → “we’re popping up near you” with retailer logos"
    },
    "application": {
      "zh": "瓷砖式色块网格的品牌首页",
      "en": "Brand homepages laid out as a grid of colour tiles"
    },
    "publisher": "poppi",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-13",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "addedAt": "2026-11-13T17:20:00+08:00"
  },
  {
    "id": "x-zarazhangrui-667145",
    "name": "Personal site on a retro Mac",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/zarazhangrui/status/2122743151127667145",
    "source": "link-only",
    "focus": {
      "zh": "把个人网站放进一台红色复古一体机的屏幕里：开机进度条之后，米白底的等宽字体菜单（socials、takes、projects、writings、journey、recs，每项带编号）逐项高亮，背景是开满波斯菊的草地",
      "en": "A personal site shown on the screen of a red retro all-in-one computer: after a boot progress bar, a cream monospaced menu (socials, takes, projects, writings, journey, recs, each numbered) highlights item by item, set in a field of cosmos flowers"
    },
    "application": {
      "zh": "个人主页和作品集的展示与开场动效",
      "en": "Presenting a personal homepage or portfolio, and its opening animation"
    },
    "publisher": "Zara Zhang (@zarazhangrui)",
    "kind": "social-post",
    "designer": "Zara Zhang",
    "checkedAt": "2026-11-18",
    "addedAt": "2026-11-18T07:12:02.465Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2122743151127667145",
      "author": "Zara Zhang",
      "handle": "zarazhangrui",
      "date": "2026-11-17",
      "lang": "en",
      "text": "So pretty 😭 🌸",
      "hasMedia": true
    }
  },
  {
    "id": "x-shuding-479363",
    "name": "A Dashboard layout compiled into a math function",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/shuding/status/2115082810738479363",
    "source": "link-only",
    "focus": {
      "zh": "看如何把 Dashboard 布局写成数学函数：padding 对 UI 的梯度箭头、页面高度随视口宽度跳变的断点图、用 sigmoid 平滑断点，以及卡片网格的完整公式表。",
      "en": "Study how a dashboard layout is written as a math function: arrows for the gradient of the UI with respect to padding, page height jumping at viewport-width breakpoints, a sigmoid that smooths those breakpoints, and a full formula sheet for the card grid."
    },
    "application": {
      "zh": "响应式布局与断点设计",
      "en": "Responsive layout and breakpoint design"
    },
    "publisher": "Shu (@shuding)",
    "kind": "social-post",
    "designer": "Shu",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T01:29:56.997Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2115082810738479363",
      "author": "Shu",
      "handle": "shuding",
      "date": "2026-10-27",
      "lang": "en",
      "text": "UI and math time! UI = f(props) is the most famous line in React. But that f is JavaScript, not math.\n\nInspired by @_chenglou’s Handwired project, I compiled a <Dashboard/> component into a real math function, and asked what becomes possible.https://t.co/HlECebkKCt",
      "hasMedia": true
    }
  },
  {
    "id": "x-kyleanthony-121831",
    "name": "Particle brand identity: striped sphere and color bars",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/kyleanthony/status/2115500002349121831",
    "source": "link-only",
    "focus": {
      "zh": "Kyle Anthony Miller 团队为 Suhail 的新公司 Particle 打造的品牌识别：可研究斜线条纹球体标志，以及橙、绿、粉、青、黄等高饱和色带叠加的扫描故障感。系统配合衬线字标与等宽小字标注，并延展到网站首页、海报、作文本封面和徽章。",
      "en": "Kyle Anthony Miller's team's identity for Suhail's new company, Particle. Study the diagonal-striped sphere mark and the stacked, glitch-like scanline bands in saturated orange, green, pink, cyan and yellow. The system pairs a serif wordmark with small monospace labels and carries across a website homepage, posters, composition-notebook covers and patches."
    },
    "application": {
      "zh": "科技公司品牌系统与官网视觉",
      "en": "Tech brand identity systems and website visuals"
    },
    "publisher": "Kyle Anthony Miller (@kyleanthony)",
    "kind": "social-post",
    "designer": "Kyle Anthony Miller",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T01:29:56.997Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2115500002349121831",
      "author": "Kyle Anthony Miller",
      "handle": "kyleanthony",
      "date": "2026-10-28",
      "lang": "en",
      "text": "We partnered with Suhail to create the brand identity for his new company, Particle. https://t.co/Fw6z9gyL9n",
      "hasMedia": true
    }
  },
  {
    "id": "x-adelineastraos-883731",
    "name": "Fermah iridescent blob hero with dot-grid shading",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/AdelineAstraOS/status/2122328210989883731",
    "source": "link-only",
    "focus": {
      "zh": "研究深色背景下青绿色虹彩透明形体如何持续变形，网点纹理与粉色边缘高光如何营造诡异质感；标语出现后“moon math”被描边框突出，绿色胶囊按钮发光，悬停时顶部出现网点光弧。",
      "en": "Study how a translucent teal iridescent blob keeps morphing on a dark background, with dot-grid texture and pink rim highlights giving it an eerie feel; after the headline appears, 'moon math' gets an outlined highlight box, the green pill CTA glows, and a dotted light arc appears at the top on hover."
    },
    "application": {
      "zh": "科技品牌落地页首屏",
      "en": "Tech brand landing page hero"
    },
    "publisher": "Adeline (@AdelineAstraOS)",
    "kind": "social-post",
    "designer": "Adeline",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T01:29:56.997Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2122328210989883731",
      "author": "Adeline",
      "handle": "AdelineAstraOS",
      "date": "2026-11-16",
      "lang": "en",
      "text": "Brand identity, UI and interactions\n\nTurns out making an iridescent blob look eerie is a real job. Who knew?\n\nHuge thanks to @ElzigAstraOS for reminding me, very gently and only every five minutes, how light and reflections are supposed to work 🪷",
      "hasMedia": true
    }
  },
  {
    "id": "x-nfarina-083943",
    "name": "Kindle iOS page-turn swipe: stock vs. patched",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/nfarina/status/2118420136118083943",
    "source": "link-only",
    "focus": {
      "zh": "对比左右两台设备上的同一阅读页面：左为亚马逊原版 Kindle iOS 应用，右为作者 Nick Farina 修改滑动识别与翻页动画后的版本；观察手指滑动时页面的响应方式与过渡效果（右侧画面中出现文字运动模糊的翻页过渡）。",
      "en": "Compare the same reading page on two devices side by side: Amazon's stock Kindle iOS app on the left and Nick Farina's version on the right, with his changes to swipe detection and the page-turn animation. Watch how each page responds to the finger swipe and how the turn transitions. On the right, the text shows motion blur mid-turn."
    },
    "application": {
      "zh": "电子阅读器翻页手势与过渡动画",
      "en": "E-reader page-turn gestures and transition animation"
    },
    "publisher": "Nick Farina (@nfarina)",
    "kind": "social-post",
    "designer": "Nick Farina",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T01:29:56.997Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118420136118083943",
      "author": "Nick Farina",
      "handle": "nfarina",
      "date": "2026-11-05",
      "lang": "en",
      "text": "So…I was very annoyed with Kindle, then remembered Unfairplay. I asked 6.1 Sol to \"fix\" the iOS app by patching the binary directly and adjusting the swipe detection and animation. And it f*cking DID IT. Shitty Amazon version on left, patched version on right.\n\nI'm scared https://t.co/NTYmjtJCGo",
      "hasMedia": true
    }
  },
  {
    "id": "x-lexnlin-238295",
    "name": "Claude logo animation: 3D book pages fold into the mark",
    "category": "practice",
    "tag": "Motion",
    "ai": true,
    "url": "https://x.com/LexnLin/status/2120167637133238295",
    "source": "link-only",
    "focus": {
      "zh": "研究如何把一本橙色封面的3D书，借助特写的纸页边缘和翻页时的打光，展开成放射状的星形标志，再切到米色底上的平面标志与文字组合。",
      "en": "Study how a 3D book with an orange cover, shown through close-ups of paper edges and lit fanning pages, opens into a radial star mark, then cuts to the flat mark and wordmark on a cream background."
    },
    "application": {
      "zh": "品牌标志动画与片尾标志展示",
      "en": "Brand logo animation and end-card logo reveals"
    },
    "publisher": "Leon Lin (@LexnLin)",
    "kind": "social-post",
    "designer": "Leon Lin",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T01:29:56.997Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2120167637133238295",
      "author": "Leon Lin",
      "handle": "LexnLin",
      "date": "2026-11-10",
      "lang": "en",
      "text": "Claude logo animation made with Fable 5.2 high",
      "hasMedia": true
    }
  },
  {
    "id": "x-dieegosf-331084",
    "name": "Design documentation canvas with UI states and copy specs",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/dieegosf/status/2122721932659331084",
    "source": "link-only",
    "focus": {
      "zh": "研究作者如何在同一画布上把界面文档化：每个组件旁配有说明文字、状态矩阵（默认、悬停、按下、聚焦、禁用）、用量额度卡片的多种状态变体、事件与界面响应对照表，以及逐步提问的表单流程，使界面设计可以被直接复用。",
      "en": "Study how the author documents an interface on a single canvas: each component sits beside written rationale, a state matrix (default, hover, pressed, focus, disabled), usage-credit cards shown in several state variants, a table pairing events with UI responses, and a step-by-step question flow, so the screens can be reused directly."
    },
    "application": {
      "zh": "产品设计系统与界面规格文档",
      "en": "Product design systems and UI spec documentation"
    },
    "publisher": "Diego Fernandes (@dieegosf)",
    "kind": "social-post",
    "designer": "Diego Fernandes",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T01:29:56.997Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2122721932659331084",
      "author": "Diego Fernandes",
      "handle": "dieegosf",
      "date": "2026-11-17",
      "lang": "pt",
      "text": "quando eu falo sobre documentação de design\n\ncom tudo isso aí, as telas que meus agentes desenham no Paper saem 90% sem qualquer tipo de ajuste, eu no máximo mexo em algum fluxo que ficou estranho\n\n(eu nem to mostrando tudo no vídeo)",
      "hasMedia": true
    }
  },
  {
    "id": "x-hamzainstantly-048130",
    "name": "Smot brand identity: playful white blob mascots",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/HamzaInstantly/status/2122363590779048130",
    "source": "link-only",
    "focus": {
      "zh": "研究深绿底上的四个白色圆润剪影角色（一个8字形、一个云朵形、一个戴耳机带音符、一个小幽灵），只用两个椭圆眼睛表情，在动画里眨眼、眯眼、轻微晃动，让科技初创品牌显得不那么严肃。",
      "en": "Study four rounded white silhouette characters on deep green (a figure-8 shape, a cloud shape, one wearing headphones with a music note, a small ghost), each given expression only through two oval eyes, blinking, squinting and bobbing slightly in the animation to make a tech startup brand feel less serious."
    },
    "application": {
      "zh": "科技初创品牌的吉祥物系统与动态标识",
      "en": "Mascot systems and animated logos for tech startup brands"
    },
    "publisher": "Hamza A. (@HamzaInstantly)",
    "kind": "social-post",
    "designer": "Hamza A.",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T01:29:56.997Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2122363590779048130",
      "author": "Hamza A.",
      "handle": "HamzaInstantly",
      "date": "2026-11-16",
      "lang": "en",
      "text": "Brand identity for Smot\n\nWho said a tech startup needs to look serious?",
      "hasMedia": true
    }
  },
  {
    "id": "x-ibelick-734726",
    "name": "Neueface logo stress test across real-world contexts",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/Ibelick/status/2121162309011734726",
    "source": "link-only",
    "focus": {
      "zh": "研究如何在定稿前把一个由竖条组成的黑白标志放进多种真实场景中检验：不同尺寸的缩小测试、与字标的组合、macOS Dock 深浅色背景下的应用图标、名片、贴纸、3D 立体渲染、动效帧，以及彩色底与重复图案，从而判断标志在每种用途下是否依然清晰可辨。",
      "en": "Study how a black-and-white mark made of vertical bars is checked in many real contexts before it is chosen: shrinking it to small sizes, pairing it with the wordmark, app icons in a macOS dock on light and dark backgrounds, business cards, stickers, 3D renders, motion frames, colored tiles and repeat patterns, to see whether the mark stays readable in each use."
    },
    "application": {
      "zh": "新项目的标志筛选与品牌系统验证",
      "en": "Choosing a logo and testing a brand system for a new project"
    },
    "publisher": "Ibelick (@Ibelick)",
    "kind": "social-post",
    "designer": "Ibelick",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T01:29:56.997Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2121162309011734726",
      "author": "Ibelick",
      "handle": "Ibelick",
      "date": "2026-11-13",
      "lang": "en",
      "text": "before choosing a logo for a new project, I like to ask an LLM to stress test it",
      "hasMedia": true
    }
  },
  {
    "id": "x-steveruizok-959007",
    "name": "Question-and-answer card graph for reading a complex plan",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/steveruizok/status/2121276417635959007",
    "source": "link-only",
    "focus": {
      "zh": "研究如何把长文档拆成问答卡片图：每张卡片以问题为标题、一句话回答为摘要，点开某行后新卡片从右侧展开，上一层卡片淡出但仍可见，顶部面包屑显示路径，并有方向键、空格、esc 的键盘提示。",
      "en": "Study how a long document becomes a graph of Q&A cards: each card has a question title and a one-sentence answer. Opening a row slides a new card in from the right while the parent card fades but stays visible. A breadcrumb shows the path, and hints show arrow, space and esc keys."
    },
    "application": {
      "zh": "长文档、技术方案和知识库的分层阅读界面",
      "en": "Layered reading interfaces for long documents, technical plans and knowledge bases"
    },
    "publisher": "Steve Ruiz (@steveruizok)",
    "kind": "social-post",
    "designer": "Steve Ruiz",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T02:04:23.161Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2121276417635959007",
      "author": "Steve Ruiz",
      "handle": "steveruizok",
      "date": "2026-11-13",
      "lang": "en",
      "text": "Suffering from markdown fatigue 😪 and trying something new to understand a complex plan: a graph of cards, organized around questions and answers, with just enough information at every level. Keyboard driven, highlight focused content, gives me something to do while I read",
      "hasMedia": true
    }
  },
  {
    "id": "x-0xcharlota-299354",
    "name": "Dot-ring logo explorer with parametric controls",
    "category": "practice",
    "tag": "Branding",
    "ai": true,
    "url": "https://x.com/0xCharlota/status/2118781184306299354",
    "source": "link-only",
    "focus": {
      "zh": "研究 charlota 如何用一个随手搭建的参数化工具探索点阵标志：深蓝圆点排成同心环，用滑块调整环数、每环点数、半径、间距和扭转角度，再把部分点关闭成浅灰，或把相邻圆点连成胶囊形，并把候选方案存为缩略图来比较。",
      "en": "Study how charlota explores dot-based logo marks with a throwaway parametric tool: navy dots set in concentric rings, sliders for ring count, dots per ring, radius, spacing and twist, some dots switched off to pale grey or joined to their neighbours as capsule shapes, and saved versions kept as thumbnails to compare."
    },
    "application": {
      "zh": "品牌标志早期探索与生成式标志系统",
      "en": "Early logo exploration and generative identity systems"
    },
    "publisher": "charlota (@0xCharlota)",
    "kind": "social-post",
    "designer": "charlota",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T02:04:23.161Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118781184306299354",
      "author": "charlota",
      "handle": "0xCharlota",
      "date": "2026-11-06",
      "lang": "en",
      "text": "in my brand identity design process, I make a lot of vibe-coded, throwaway design tools. \n\nthey're not deliverables. they're tools for thinking.\n\nhere I was exploring logo ideas built from dots arranged in rings and grids, so I spun up a little artifact in Claude with controls…",
      "hasMedia": true
    }
  },
  {
    "id": "x-fafamotion_-820512",
    "name": "Logo animation tests: SUPER Every MOMENT to oppo",
    "category": "practice",
    "tag": "Motion",
    "url": "https://x.com/fafamotion_/status/2117498789900820512",
    "source": "link-only",
    "focus": {
      "zh": "研究一个黑白网格里的多种标志动画测试：“SUPER Every MOMENT”标语在椭圆括号中重新排列、收缩，括号打开露出图片，再变成圆环并组成 oppo 字标。每个变体对比都很克制，只靠时序和图形变化区分。",
      "en": "Study a black-and-white grid of logo animation tests. In each, the \"SUPER Every MOMENT\" tagline rearranges and shrinks inside oval brackets, the brackets open to reveal photos, then close into rings that form the oppo wordmark. Each variant uses minimal contrast and differs only in timing and shape."
    },
    "application": {
      "zh": "品牌标志动画与片尾定版",
      "en": "Brand logo animation and end-card reveals"
    },
    "publisher": "fafa (@fafamotion_)",
    "kind": "social-post",
    "designer": "fafa",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T02:04:23.161Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2117498789900820512",
      "author": "fafa",
      "handle": "fafamotion_",
      "date": "2026-11-03",
      "lang": "en",
      "text": "Earlier this year, I got a logo animation project at the studio and thought, why not try a bunch of different ideas?\n\nSo I ended up making all these little tests 😂\n\nWe actually went with my colleague’s version for the final animation, but I had a lot of fun exploring all the…",
      "hasMedia": true
    }
  },
  {
    "id": "x-meylin_room-214540",
    "name": "Meylin Land freestyle collage ZINE, spiral-bound",
    "category": "practice",
    "tag": "Print",
    "url": "https://x.com/meylin_room/status/2118294715326214540",
    "source": "link-only",
    "focus": {
      "zh": "研究 Meylin Land 自制线圈装订 ZINE 的做法：高饱和粉红与青绿撞色，星形图案、镂空纹样边框与娃娃、玩偶图像层层拼贴，再配上荧光绿标签和彩色线圈；作者说明每一册的构成和收录内容都略有不同。",
      "en": "Study how Meylin Land's handmade spiral-bound ZINEs layer saturated hot pink and teal with star motifs, ornamental cut-pattern borders, and doll and toy imagery. A neon-green label and colored binding rings finish each one, and the author notes that every copy differs slightly in layout and contents."
    },
    "application": {
      "zh": "独立出版 ZINE、拼贴风印刷品与装订设计",
      "en": "Independent zines, collage print pieces and binding design"
    },
    "publisher": "Meylin Land(メイリン ランド) (@meylin_room)",
    "kind": "social-post",
    "designer": "Meylin Land(メイリン ランド)",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T02:04:23.161Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118294715326214540",
      "author": "Meylin Land(メイリン ランド)",
      "handle": "meylin_room",
      "date": "2026-11-05",
      "lang": "ja",
      "text": "文学フリマ東京43\nブースNo. ▶︎ Y-9•10\n\nフリースタイルZINEは一冊ずつ構成や収録内容が少しづつ違います。コラージュしてたりしてなかったり、作品の断片が紛れ込んでいたりします。\n\n《イベント出展のおしらせ》\n\n2026/11/8(日) 12:00〜17:00\n東京ビッグサイト 南1-4ホール\n\n「文学フリマ43東京」",
      "hasMedia": true
    }
  },
  {
    "id": "x-freshnfits-235004",
    "name": "Fresh 'n Fits physical fan zine flip-through",
    "category": "practice",
    "tag": "Print",
    "url": "https://x.com/freshnfits/status/2114332745946235004",
    "source": "link-only",
    "focus": {
      "zh": "研究这本 Fresh 'n Fits 自制 Splatoon 同人杂志如何借用商业杂志的版式：封面刊头配多条栏目标题、目录页、跨页大标题“HOME-COMING”、带描边的鲜艳插画搭配粗体倾斜字体，以及编辑专栏与制作名单页，让同人作品看起来像正式出版物。",
      "en": "Study how Fresh 'n Fits' self-made Splatoon fan zine borrows commercial magazine conventions: a cover masthead stacked with section headlines, a contents page, spread-wide display titles like \"HOME-COMING\", bold outlined illustrations paired with heavy slanted type, and editor's column and credits pages that make a fan project read as a real publication."
    },
    "application": {
      "zh": "同人志、独立杂志与印刷刊物版式设计",
      "en": "Fan zines, indie magazines and print editorial layout"
    },
    "publisher": "Fresh 'n Fits! 🐙 CA12 N21-22 (@freshnfits)",
    "kind": "social-post",
    "designer": "Fresh 'n Fits! 🐙 CA12 N21-22",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T02:04:23.161Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2114332745946235004",
      "author": "Fresh 'n Fits! 🐙 CA12 N21-22",
      "handle": "freshnfits",
      "date": "2026-10-25",
      "lang": "en",
      "text": "🧵(1/2) Hello folks, so this is the sneak peek of our physical zine! Looks like a real magazine right? #cf23 #splatoon",
      "hasMedia": true
    }
  },
  {
    "id": "x-touhubook-733613",
    "name": "Lenticular illustrated card with a figure that moves on tilt",
    "category": "practice",
    "tag": "Print",
    "url": "https://x.com/touhubook/status/2113621316821733613",
    "source": "link-only",
    "focus": {
      "zh": "研究这张由作者自制的光栅卡如何在倾斜时变化：上方的天空、红色山丘和三个白色小角色保持不动，下方青绿色水面中一个黄色角色随卡片倾斜从左侧移到右侧草丛。整张卡采用平涂色块和粗黑描边，构图分为固定的背景带和运动区域。",
      "en": "Study how the author's handmade lenticular card changes as it tilts: the sky, red hills and three small white figures at the top stay fixed, while a yellow figure in the teal water below moves from the left to the grass on the right. The card uses flat colour fills with bold black outlines, and the layout is split into fixed background bands and one area where the motion happens."
    },
    "application": {
      "zh": "光栅印刷卡片与同人或独立出版周边",
      "en": "Lenticular printed cards and zine or indie-publishing extras"
    },
    "publisher": "津村根央:12/13コミティアす79a (@touhubook)",
    "kind": "social-post",
    "designer": "津村根央:12/13コミティアす79a",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T02:04:23.161Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2113621316821733613",
      "author": "津村根央:12/13コミティアす79a",
      "handle": "touhubook",
      "date": "2026-10-23",
      "lang": "ja",
      "text": "レンチキュラーカードを作りました\n\n11/7(土)、ZINEフェス吉祥寺に出ます",
      "hasMedia": true
    }
  },
  {
    "id": "x-tayerexx-188180",
    "name": "Cherry-blossom swing character illustration process",
    "category": "practice",
    "tag": "Illustration",
    "url": "https://x.com/TayeRexx/status/2120695954689188180",
    "source": "link-only",
    "focus": {
      "zh": "观察这幅插画从线稿到完稿的步骤：先铺平涂色块和粉蓝渐变发色，再加入缠绕秋千绳的藤蔓与樱花，最后补上撒满花瓣的草地背景和柔和的光影，让人物与场景融为一体。",
      "en": "Follow how the piece moves from a clean line sketch to flat colour and pink-to-blue gradient hair, then adds vines and cherry blossoms wrapped around the swing ropes, and finishes with a petal-covered grass background and soft lighting that ties the character into the scene."
    },
    "application": {
      "zh": "动漫风角色插画与分步过程展示",
      "en": "Anime-style character illustration and step-by-step process showcases"
    },
    "publisher": "taye ₍ᐢ •̀⩊•́ ᐢ₎ (@TayeRexx)",
    "kind": "social-post",
    "designer": "taye ₍ᐢ •̀⩊•́ ᐢ₎",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T02:04:23.161Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2120695954689188180",
      "author": "taye ₍ᐢ •̀⩊•́ ᐢ₎",
      "handle": "TayeRexx",
      "date": "2026-11-12",
      "lang": "en",
      "text": "snapshot illustration process ‧₊˚🌸",
      "hasMedia": true
    }
  },
  {
    "id": "x-rashedatj-387724",
    "name": "Isometric winding-road lesson map in a mobile app",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/RashedatJ/status/2118795397770387724",
    "source": "link-only",
    "focus": {
      "zh": "研究如何把课程进度做成可滚动的等距视角蜿蜒道路地图：圆形节点代表课时，沿路布置小场景插画，顶部固定深色模块卡片和橙色行动按钮，并与设计稿逐一对照还原。",
      "en": "Study how lesson progress becomes a scrollable isometric winding-road map: round nodes mark lessons, small illustrated scenes sit along the road, and a pinned dark module card with an orange action button stays on top, shown side by side with the design file."
    },
    "application": {
      "zh": "移动学习应用的课程进度地图",
      "en": "Course progress maps in mobile learning apps"
    },
    "publisher": "Engr. Rashedat (@RashedatJ)",
    "kind": "social-post",
    "designer": "Engr. Rashedat",
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T02:04:23.161Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118795397770387724",
      "author": "Engr. Rashedat",
      "handle": "RashedatJ",
      "date": "2026-11-06",
      "lang": "en",
      "text": "When it comes to converting designs to code perfectly, leave it for me. \nMy manger was skeptical about how doable this UI was and I built a perfect implementation regardless. This feature is available to Koyology subscribers on the koyo mobile app. \n\nThe design vs The mobile app https://t.co/HIwDrU586X",
      "hasMedia": true
    }
  },
  {
    "id": "yt-v3tbi0I9xrc",
    "name": "Broadway Magic Hour wordmark animation",
    "category": "practice",
    "tag": "Motion",
    "url": "https://www.youtube.com/watch?v=v3tbi0I9xrc",
    "source": "link-only",
    "focus": {
      "zh": "研究黑底白色高对比衬线字标“BROADWAY MAGIC HOUR”的两行排版，以及画面中第二行只出现一部分、字标在不同帧中大小不同的出现方式。",
      "en": "Study the two-line white high-contrast serif wordmark \"BROADWAY MAGIC HOUR\" on black, and how it appears in the frames: the second line only partly formed in one, and the mark shown at different sizes across frames."
    },
    "application": {
      "zh": "演出或活动品牌的字标片头",
      "en": "Wordmark intros for show or event brands"
    },
    "publisher": "AnimotionsStudio",
    "kind": "youtube-video",
    "designer": null,
    "checkedAt": "2026-11-19",
    "addedAt": "2026-11-19T07:57:29.703Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "youtube",
      "id": "v3tbi0I9xrc",
      "channel": "AnimotionsStudio",
      "channelUrl": "https://www.youtube.com/@AnimotionsStudio"
    }
  },
  {
    "id": "geoform",
    "name": "GEOFORM®",
    "category": "landing",
    "tag": "Studio",
    "url": "https://geoform.co/",
    "source": "link-only",
    "focus": {
      "zh": "整页只用超大黑色无衬线字铺满白底，3D 产品小渲染图（瓶、罐、袋、香蕉、笔记本）嵌在单词中间，把字拆开 → 开场句 \"Geoform® is a multi-disciplinary design studio. Twenty-six years of making the things people pick up, plug in, tap on and take home.\" → 服务清单用同样手法连排成一段：\"Package design. Interface design. … Copywriting.\" → \"Global clients.\" 段落接续，同一节奏贯穿全页",
      "en": "Giant black sans type fills a white page, with small 3D product renders (bottles, jars, pouches, a banana, a laptop) set inside words, splitting them → intro \"Geoform® is a multi-disciplinary design studio. Twenty-six years of making the things people pick up, plug in, tap on and take home.\" → services run as one paragraph, same treatment: \"Package design. Interface design. … Copywriting.\" → \"Global clients.\" continues it"
    },
    "application": {
      "zh": "设计工作室首页，纯文字排版加产品图点缀",
      "en": "Design studio homepages: type-only layout with product-render accents"
    },
    "publisher": "GEOFORM®",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-22",
    "addedAt": "2026-11-22T12:23:03.713Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://onepagelove.com/geoform"
  },
  {
    "id": "fonting",
    "name": "Fonting",
    "category": "landing",
    "tag": "Creative",
    "url": "https://www.fonting.co/",
    "source": "link-only",
    "focus": {
      "zh": "居中的极简首屏：小号副文案“Font manager for Mac.”，下接超大紧排标题“A home for your fonts.”，黑色胶囊按钮“Download for Mac”配“$79. No subscription.” → 一排六张高饱和色块卡片，各用一个字形展示字体分类（Serif、Grotesque、Italic、Display、Monospace、Variable） → “Your fonts, wherever you go.”配简化的应用窗口模型“My font library”，沿用同色图标 → “Your library, in your pocket.”配 App Store 按钮和 iPhone 截图。",
      "en": "Centered minimal hero: small kicker \"Font manager for Mac.\" over a huge tightly tracked \"A home for your fonts.\", black pill \"Download for Mac\" with \"$79. No subscription.\" → row of six saturated color tiles, each showing one glyph per category (Serif, Grotesque, Italic, Display, Monospace, Variable) → \"Your fonts, wherever you go.\" with a simplified \"My font library\" window reusing the tile colors → \"Your library, in your pocket.\" with App Store button and iPhone mockups."
    },
    "application": {
      "zh": "Mac 工具或设计类应用的产品落地页",
      "en": "Landing pages for Mac utilities or design-tool apps"
    },
    "publisher": "Fonting",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-22",
    "addedAt": "2026-11-22T12:23:03.713Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://onepagelove.com/fonting"
  },
  {
    "id": "justinschueler",
    "name": "Justin Schueler",
    "category": "landing",
    "tag": "Creative",
    "url": "https://justinschueler.com/",
    "source": "link-only",
    "focus": {
      "zh": "极简单栏个人站：页眉为姓名与“Founder & Designer”，右侧绿点“Available” → 大号自我介绍，smalltribe 与 tribehouse 用波浪下划线标出链接 → “Now”小节写当前在 SUNRISE 的工作 → “Companies”两张浅灰卡片并排放置标志 → “Alongside, I build my own products”列出四个产品链接 → “Projects”中的 Sonoir 应用界面卡片，另一张卡片从右缘露出 → “Services”编号手风琴列表 01–04 → “Thoughts”",
      "en": "Minimal single-column personal site: header with name, “Founder & Designer” and a green-dot “Available” → large intro with squiggle-underlined links to smalltribe and tribehouse → “Now” note on current work at SUNRISE → “Companies” as two pale grey logo cards → “Alongside, I build my own products” with four linked names → “Projects” showing a Sonoir app UI card, with another card peeking in from the right edge → numbered “Services” accordion 01–04 → “Thoughts”"
    },
    "application": {
      "zh": "设计师或独立创始人的极简作品集与服务页",
      "en": "Minimal portfolio and services page for a designer or solo founder"
    },
    "publisher": "Justin Schueler",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-22",
    "addedAt": "2026-11-22T12:23:03.713Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://onepagelove.com/justin-schuler"
  },
  {
    "id": "x-duckwhocodes-939918",
    "name": "Pop-up book of rooms",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/duckwhocodes/status/2124169434998939918",
    "source": "link-only",
    "focus": {
      "zh": "一本立体书式的房间浏览：点左右箭头翻页，纸页沿折线展开成等距视角的房间（卧室、浴室、厨房、阳台），蓝色手绘描线加淡彩填色，底部用手写体标出房间名；翻到下一间时，上一间折回纸面，下一间从纸里立起来。",
      "en": "A pop-up book of rooms: the left and right arrows turn the page, and the paper unfolds along its creases into an isometric room (bedroom, bathroom, kitchen, balcony) drawn in blue hand-drawn lines with soft colour fills and labelled in handwriting below; moving on folds one room flat as the next rises out of the page."
    },
    "application": {
      "zh": "用折叠和展开做分步浏览或空间介绍的转场",
      "en": "Fold-and-unfold transitions for step-by-step browsing or presenting spaces"
    },
    "publisher": "Dakshie (@duckwhocodes)",
    "kind": "social-post",
    "designer": "Dakshie",
    "checkedAt": "2026-11-22",
    "addedAt": "2026-11-22T13:05:15.162Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2124169434998939918",
      "author": "Dakshie",
      "handle": "duckwhocodes",
      "date": "2026-11-21",
      "lang": "en",
      "text": "playing around with a fun idea https://t.co/KKAesLo1FO",
      "hasMedia": true
    }
  },
  {
    "id": "plastic",
    "name": "Clips",
    "category": "landing",
    "tag": "Creative",
    "url": "https://plastic.audio/clips/",
    "source": "link-only",
    "focus": {
      "zh": "深色背景配荧光绿胶囊导航 → 大号细体标题\"Lyric video maker for Mac and Windows.\"，下方主按钮\"Buy Clips $59\"与次按钮\"Try it free\" → 薰衣草田实景中嵌入应用窗口，演示从\"Drop your song\"开始，依次出现片段缩略图和歌词面板，附\"Play with sound\"按钮 → 五个竖版成片排成一行，黄色粗体单词叠在人像上，分别标注 Verse 1、Pre、Chorus、Verse 2、Bridge",
      "en": "Dark page with lime pill nav → large thin headline \"Lyric video maker for Mac and Windows.\" over a lime \"Buy Clips $59\" and a grey \"Try it free\" → app window set in a lavender-field scene, its demo starting on \"Drop your song\" and moving on to clip thumbnails and a lyrics panel, with a \"Play with sound\" button → row of five vertical clips with bold yellow words over a portrait, labeled Verse 1, Pre, Chorus, Verse 2, Bridge"
    },
    "application": {
      "zh": "桌面创意软件落地页与产品演示",
      "en": "Desktop creative-app landing pages and product demos"
    },
    "publisher": "Clips",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-11-24T08:05:01.938Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://onepagelove.com/clips"
  },
  {
    "id": "kevinhipke",
    "name": "Kevin Hipke",
    "category": "landing",
    "tag": "Creative",
    "url": "https://kevinhipke.com/",
    "source": "link-only",
    "focus": {
      "zh": "超大字号“KEVIN HIPKE”分列两侧，中间夹着胶囊导航（Index/About/Research/Store）→ 黑白人像大图 → 粗体宣言“Simple at the core. Never simplistic.”，下方是 Design、Creative Direction 等标签胶囊 → 一行本地时间与“LIGHT AT 08:00”的细线信息条 → “INDEX / 01 / SELECTED WORK”编号作品卡片，滚动时卡片缩小并错落排布（Kia、Gaggenau 等），全程以深色为底",
      "en": "Oversized \"KEVIN HIPKE\" split across the top, with a pill nav (Index/About/Research/Store) sitting between the two words → large black-and-white portrait → bold manifesto \"Simple at the core. Never simplistic.\" above pill tags like Design and Creative Direction → a thin status line showing local time and \"LIGHT AT 08:00\" → \"INDEX / 01 / SELECTED WORK\" numbered cards that shrink into a staggered grid on scroll (Kia, Gaggenau), all on a dark background"
    },
    "application": {
      "zh": "设计师作品集与创意总监个人网站",
      "en": "Designer portfolios and creative director personal sites"
    },
    "publisher": "Kevin Hipke",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T08:18:40.835Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/kevin-hipke/"
  },
  {
    "id": "openinghours",
    "name": "OPENINGHOURS",
    "category": "landing",
    "tag": "Studio",
    "url": "https://openinghours.studio/",
    "source": "link-only",
    "focus": {
      "zh": "极简白底，仅一行粗体宣言\"OPENINGHOURS is for the dreamers.\"与右上导航\"Work Research About\" → 滚动时宣言逐句替换为\"Those who see the world as it coul…\"\"Together, we craft brands and digital products worth…\"，导航收缩为\"Work\" → 下方案例卡片错落不对称排布，配小号标题如\"Launching a browser revolution with Opera\"\"Moving teamwork forward with Huddly\"，大面积留白衬托作品图。",
      "en": "Stark white page with one bold line, \"OPENINGHOURS is for the dreamers.\", and nav \"Work Research About\" → on scroll the line swaps to \"Those who see the world as it coul…\" then \"Together, we craft brands and digital products worth…\" while nav shrinks to \"Work\" → asymmetric, staggered case cards with small captions like \"Launching a browser revolution with Opera\" and \"Moving teamwork forward with Huddly\", generous whitespace."
    },
    "application": {
      "zh": "设计工作室作品集首页与滚动叙事",
      "en": "Design studio portfolio homepages with scroll-driven statements"
    },
    "publisher": "OPENINGHOURS",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T08:18:40.835Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/openinghours-studio/"
  },
  {
    "id": "furnitureconnect",
    "name": "Furniture Connect",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://furnitureconnect.com/",
    "source": "link-only",
    "focus": {
      "zh": "紫色新闻条与导航 → 超粗无衬线大标题\"SHOW & SELL MORE FURNITURE\"，配一句说明和紫色胶囊按钮\"Start building your catalog\" → \"Trusted by 100+ furniture teams\"浅色 logo 条 → 四张高饱和色块卡片（STUDIO、CATALOG、AI SEARCH、DAM），家具抠图放在有机形状里 → \"FASTER LAUNCHES. MORE SALES\"粉彩数据卡：\"+30%\"\"~50%\"\"10/10\" → 编号功能列表配产品界面截图。右侧悬浮的\"Book your demo\"表单遮住了第三屏一角。",
      "en": "Purple news bar and nav → heavy black display headline \"SHOW & SELL MORE FURNITURE\" with a one-line pitch and purple pill \"Start building your catalog\" → pale \"Trusted by 100+ furniture teams\" logo strip → four bold color-block cards (STUDIO, CATALOG, AI SEARCH, DAM) with furniture cut-outs in organic shapes → \"FASTER LAUNCHES. MORE SALES\" pastel stat cards \"+30%\", \"~50%\", \"10/10\" → numbered feature list beside a product UI screenshot."
    },
    "application": {
      "zh": "面向垂直行业的 B2B SaaS 落地页",
      "en": "Vertical B2B SaaS landing pages"
    },
    "publisher": "Furniture Connect",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T08:18:40.835Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/furniture-connect/"
  },
  {
    "id": "fojcikdominik",
    "name": "Dominik Fojcik",
    "category": "landing",
    "tag": "Creative",
    "url": "https://fojcikdominik.com/",
    "source": "link-only",
    "focus": {
      "zh": "加载条走完后进入暗色 CRT 网格，像素化的人脸在网格里浮现，左侧“DOMINIK FOJCIK // PORTFOLIO”，右侧小号等宽字“Independent design engineer building stunning websites for ambitious startups and worldwide brands” → 向下滚动转入亮白的弧形隧道，左侧固定“SELECTED WORK”编号索引，圆点随滚动标出当前项目 → 每个案例装在一块弯曲、带扫描线和噪点的显像管屏幕里依次推进：“[01] Salesforce AI Trust Map”“[02] Triar”“[03] Catalogue”“[04] Revelium / Milkmaid”，屏幕之间有斜切的面板掠过。研究如何用一个 CRT 隐喻贯穿首屏和全部案例。",
      "en": "After a loading bar, a dark CRT grid where a pixelated face resolves, \"DOMINIK FOJCIK // PORTFOLIO\" at left and small mono \"Independent design engineer building stunning websites for ambitious startups and worldwide brands\" at right → scrolling turns into a bright, curved white tunnel with a fixed \"SELECTED WORK\" numbered index whose bullet tracks the active project → each case advances inside a curved, scanlined, noisy CRT screen: \"[01] Salesforce AI Trust Map\", \"[02] Triar\", \"[03] Catalogue\", \"[04] Revelium / Milkmaid\", with slanted panels sweeping between them. Study how one CRT metaphor carries from the hero through every case."
    },
    "application": {
      "zh": "设计师与开发者作品集的沉浸式案例展示",
      "en": "Immersive case-study scrolling for designer and developer portfolios"
    },
    "publisher": "Dominik Fojcik",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-11-24T08:18:40.835Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://www.csswinner.com/details/dominik-fojcik-portfolio/19569/"
  },
  {
    "id": "danielvignal",
    "name": "Daniel Vignal",
    "category": "landing",
    "tag": "Creative",
    "url": "https://danielvignal.com/",
    "source": "link-only",
    "focus": {
      "zh": "两列错落的电影剧照网格，右侧固定信息栏写着“Daniel Vignal Director of Photography”，配“Work · About · Photo”导航和“All · Commercial · Music Video · Narrative”筛选 → 向下滚动时，左侧竖排大字显示项目与合作者（如“Orebella Elizaveta Porodina”“La Pistola Ramez Silyan”），黑色与灰色字重区分 → 图片高低不一，形成节奏，留白克制。",
      "en": "Staggered two-column grid of film stills; a fixed right rail reads \"Daniel Vignal Director of Photography\" with \"Work About Photo\" nav and \"All · Commercial · Music Video · Narrative\" filters → on scroll, a vertical left-edge label names the project and collaborator (\"Orebella Elizaveta Porodina\", \"La Pistola Ramez Silyan\") in black vs grey → mixed image heights set rhythm amid restrained whitespace."
    },
    "application": {
      "zh": "摄影师、导演作品集的图片网格与固定侧栏",
      "en": "Cinematographer or director portfolio grids with a fixed side rail"
    },
    "publisher": "Daniel Vignal",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T08:18:40.835Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/daniel-vignal/"
  },
  {
    "id": "x-uisabor-296658-01",
    "name": "Nelson CRM: a face tearing through clouds",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/1",
    "source": "link-only",
    "focus": {
      "zh": "首屏是整幅蓝天云海，中间像撕开一张纸，露出古典油画里的一只眼睛和扒着纸边的手 → 白底上衬线大标题“All-in-One CRM for Sales Teams”，上方一行头像和“Used by 1,000+ sales teams” → 通栏 logo 条 → 左侧蓝色分段标签和四项特性，右侧古典雕像群配一张柱状图卡片，继续用撕纸云朵收边。",
      "en": "A full-bleed sky of clouds with a torn hole in the middle, through which an eye and a hand from an old oil painting peer out → a serif headline “All-in-One CRM for Sales Teams” on white, with a row of avatars and “Used by 1,000+ sales teams” above it → a full-width logo strip → blue segmented tabs and four features on the left, a group of classical statues with a bar-chart card on the right, edged with the same torn clouds."
    },
    "application": {
      "zh": "想让 B2B 产品首屏有记忆点时，用撕纸拼贴把古典图像和天空组合",
      "en": "Giving a B2B first screen a memorable image by collaging classical art into sky with torn-paper edges"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 1
    }
  },
  {
    "id": "x-uisabor-296658-02",
    "name": "Opero: a lamp post in a blue swirl",
    "category": "landing",
    "tag": "AI",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/2",
    "source": "link-only",
    "focus": {
      "zh": "首屏是深蓝和米色的旋涡笔触，正中一盏路灯，右上角一弯月亮，悬浮导航条压在画面顶端 → 客户 logo 做成米色小卡片排在主视觉底边 → 标题“The AI integration layer for modern enterprises.”里“integration”换成衬线体 → 深蓝区块里放一张米色的流程图卡片，带头像光标和“nice flow!”气泡。",
      "en": "A first screen of dark-blue and cream swirling brushstrokes with a single lamp post in the centre and a crescent moon top right, under a floating nav bar → customer logos as small cream tiles along the bottom edge of the image → the headline “The AI integration layer for modern enterprises.” sets “integration” in a serif → a dark-blue band holding a cream flowchart card with avatar cursors and a “nice flow!” bubble."
    },
    "application": {
      "zh": "用一幅笔触感强的插画给 AI 基础设施产品定下双色调",
      "en": "Setting a two-colour palette for an AI infrastructure product from one painterly illustration"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 2
    }
  },
  {
    "id": "x-uisabor-296658-03",
    "name": "Opero: a workflow editor sunk into a forest",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/3",
    "source": "link-only",
    "focus": {
      "zh": "暮色山林照片做底，衬线标题“Turn complex processes into reliable automations”和 4.8 评分居中 → 工作流编辑器截图立在林中，下半截被前景的粉色树冠吞没，像从森林里长出来 → 黑底上一排企业 logo → “As Automation Grows, Most Tools Become Hard to Trust”引出深色卡片里的流程图。",
      "en": "A dusk photo of forested hills behind a centred serif headline “Turn complex processes into reliable automations” and a 4.8 rating → a screenshot of the workflow editor stands among the trees, its lower half swallowed by pink-lit canopy in the foreground → a row of enterprise logos on black → “As Automation Grows, Most Tools Become Hard to Trust” leads into a flowchart in a dark card."
    },
    "application": {
      "zh": "让产品截图被风景前景遮住一截，做出纵深而不是平贴",
      "en": "Letting a landscape foreground overlap the product screenshot for depth instead of a flat paste"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 3
    }
  },
  {
    "id": "x-uisabor-296658-04",
    "name": "MeetSense: a dashboard behind green hills",
    "category": "landing",
    "tag": "AI",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/4",
    "source": "link-only",
    "focus": {
      "zh": "浅蓝天空和远山下，衬线标题“Record talks. Stay on track.”配黑白两枚按钮 → 会议报告仪表盘从层层草坡后面露出，只看得到上半部分 → 草地上写“Trusted by 100+ companies”和一排白色 logo → 白底上三张人群卡片，中间那张反成黑底并多一行“3,800+ founders”。",
      "en": "Under a pale sky and distant mountains, the serif headline “Record talks. Stay on track.” with a black and a white button → a meeting-report dashboard rises from behind rolling green hills, only its top half visible → “Trusted by 100+ companies” and white logos laid over the grass → three audience cards on white, the middle one inverted to black with an extra “3,800+ founders” row."
    },
    "application": {
      "zh": "用草坡遮住仪表盘下半部分，把产品图和自然场景接成一张图；三栏卡片用反色突出主推人群",
      "en": "Hiding a dashboard behind hills to merge product and landscape; inverting one of three cards to push the main audience"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 4
    }
  },
  {
    "id": "x-uisabor-296658-05",
    "name": "Orbit CRM: a Roman general in blue halftone",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/5",
    "source": "link-only",
    "focus": {
      "zh": "整屏克莱因蓝单色网点插画：戴月桂冠的统帅背影举手，面对排到地平线的军阵 → 像素等宽字体的大标题“Manage customers and revenue with AI”压在画面左上，按钮是黑白两块直角 → 白底两栏引言后，一排深蓝网点底的卡片，每张中间放一块白色界面（销售助手、权限列表、留存图表）。",
      "en": "A full-screen single-colour Klein-blue halftone illustration: a laurel-crowned general seen from behind, hand raised before an army that runs to the horizon → a pixel monospace headline “Manage customers and revenue with AI” in the top left, with square black and white buttons → after a two-column intro on white, a row of deep-blue halftone cards, each centring one white interface panel (sales assistant, access list, retention chart)."
    },
    "application": {
      "zh": "用单色网点插画和像素等宽字给 CRM 这类常规 SaaS 换一种复古印刷气质",
      "en": "Giving routine SaaS such as a CRM a retro print feel with single-colour halftone art and pixel monospace type"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 5
    }
  },
  {
    "id": "x-uisabor-296658-06",
    "name": "Opero: a translucent dashboard at dusk",
    "category": "landing",
    "tag": "AI",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/6",
    "source": "link-only",
    "focus": {
      "zh": "暮色山脉照片，标题“The AI integration layer for modern enterprises.”后半句转成灰色 → 半透明深色仪表盘（四个指标卡和一条竖线柱状趋势图）压在照片下沿，一路接进纯黑页面 → “Track tokens. Streamline workflows effortlessly.”下面是设备—Logo—云三个方块的连线图 → 四个大数字统计，单位字母（B、M、%）用灰色。",
      "en": "A dusk mountain photo; in the headline “The AI integration layer for modern enterprises.” the second half turns grey → a translucent dark dashboard (four metric cards and a trend chart of thin bars) sits over the photo’s lower edge and runs on into a pure-black page → under “Track tokens. Streamline workflows effortlessly.” a device–logo–cloud diagram of three connected squares → four large statistics with their units (B, M, %) in grey."
    },
    "application": {
      "zh": "从照片首屏过渡到黑底内容区；用灰色区分标题的主次和数字的单位",
      "en": "Moving from a photo first screen to a black page; using grey to rank headline phrases and number units"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 6
    }
  },
  {
    "id": "x-uisabor-296658-07",
    "name": "Sendoq CRM: orange on cream",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/7",
    "source": "link-only",
    "focus": {
      "zh": "米色页面上嵌一块黑色大圆角首屏，衬线标题“All-in-One CRM for Sales Teams”和橙色胶囊按钮 → 按钮下拉出细线，连到三张扇形展开的米色数据卡（线索仪表、销售管道柱状图、交易列表）→ 米色底上大号 logo 一行 → 黑色分段标签配特性列表，右侧人物照片上叠一张柱状图卡片。",
      "en": "A large rounded black first screen set into a cream page, with the serif headline “All-in-One CRM for Sales Teams” and an orange pill button → thin lines run from the button to three fanned cream data cards (a leads gauge, a pipeline bar chart, a deals list) → a row of large logos on cream → black segmented tabs with features, and a portrait photo with a bar-chart card laid over it on the right."
    },
    "application": {
      "zh": "用细线把首屏按钮和下方数据卡连起来，引导视线；米、黑、橙三色的克制配色",
      "en": "Connecting the call to action to the data cards below with thin lines; a restrained cream, black and orange palette"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 7
    }
  },
  {
    "id": "x-uisabor-296658-08",
    "name": "finku: money app with people photos",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/8",
    "source": "link-only",
    "focus": {
      "zh": "整页套一圈薄荷绿边框，白底上淡淡的同心圆，深绿标题“Manage money with confidence everyday”和深绿描边按钮 → 一行银行 logo → 两张大圆角人物照片并排，照片角上叠余额“$48,250.75”和“Recent Transactions”的绿色卡片 → “Manage Your Money Worldwide”下是一个可加减金额的转账组件。",
      "en": "The whole page framed in a mint-green border; faint concentric circles on white behind a dark-green headline “Manage money with confidence everyday” and an outlined dark-green button → a row of bank logos → two large rounded people photos side by side, with green cards for a “$48,250.75” balance and “Recent Transactions” laid on their corners → under “Manage Your Money Worldwide”, a transfer widget with plus and minus buttons around the amount."
    },
    "application": {
      "zh": "消费级理财产品用真人照片配数据浮层，比单放界面更有温度",
      "en": "Consumer finance products pairing real people photos with data overlays, warmer than an interface alone"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 8
    }
  },
  {
    "id": "x-uisabor-296658-09",
    "name": "synais: a glowing device in hand",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/9",
    "source": "link-only",
    "focus": {
      "zh": "浅灰米底上铺满电路板式细线和小芯片，“Backend by Y Combinator”下标题“Smarter Financial Management”里“Financial”是浅棕色，酒红色按钮 → 一只手从下方举起一块边缘发光的灰绿色小设备，右下两张深棕支出 / 收入卡片 → 深棕区块的大段介绍文字从白色渐变成灰色，句中嵌三枚图标小方块 → 三列大数字统计。",
      "en": "A light grey-beige ground covered in circuit-board lines and small chips; under “Backend by Y Combinator” the headline “Smarter Financial Management” sets “Financial” in light brown, with a burgundy button → a hand rises from below holding a small sage device with a glowing edge, beside two dark-brown expense and income cards → in a dark-brown band a long statement fades from white to grey, with three icon tiles set inside the sentence → three columns of large statistics."
    },
    "application": {
      "zh": "用一件实体硬件做首屏主角；长段介绍文字由白渐灰，引导阅读重点",
      "en": "Making a physical device the hero of the first screen; fading a long statement from white to grey to lead the eye"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 9
    }
  },
  {
    "id": "x-uisabor-296658-10",
    "name": "Qredible: a workflow editor in a meadow",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/10",
    "source": "link-only",
    "focus": {
      "zh": "饱和蓝底上衬线标题“Automation that adapts to every team”和黑色按钮 → 工作流编辑器截图下半截被粉色草穗的绿色草坡挡住 → 草地上一排白色 logo → 白底“Automation for every department”后，深蓝卡片的底部继续露出同样的草坡，卡片里放图标和流程节点。",
      "en": "A saturated blue ground with the serif headline “Automation that adapts to every team” and a black button → the lower half of a workflow-editor screenshot hidden by a green slope of pink-tipped grass → white logos across the grass → after “Automation for every department” on white, deep-blue cards whose bottoms show the same grass, holding icons and flow nodes."
    },
    "application": {
      "zh": "把首屏的草坡素材延续到下方卡片，让整页视觉连起来",
      "en": "Carrying the first screen’s grass into the cards below so the page reads as one picture"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 10
    }
  },
  {
    "id": "x-uisabor-296658-11",
    "name": "Fluxyn: sunrise over a sea of clouds",
    "category": "landing",
    "tag": "AI",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/11",
    "source": "link-only",
    "focus": {
      "zh": "日出时的云海山脉照片铺满首屏，衬线标题“Say Goodbye to Email Overwhelm”配黑白两枚按钮和一行五星评分 → 照片底部的松林剪影里压一排白色 logo，画面渐暗接入黑底 → “Built-in Intelligence. Designed for Speed.”下是暗色半透明卡片网格，每张一个图表或洞察面板，卡片背后隐约透出山景。",
      "en": "A sunrise photo of mountains above a sea of clouds fills the first screen, with the serif headline “Say Goodbye to Email Overwhelm”, black and white buttons and a five-star row → white logos over the silhouetted pines at the bottom as the image darkens into black → under “Built-in Intelligence. Designed for Speed.” a grid of dark translucent cards, each with a chart or insight panel and the mountains faintly behind."
    },
    "application": {
      "zh": "风景照首屏渐暗接入暗色功能区，卡片背景透出同一张照片",
      "en": "Fading a landscape first screen into a dark features section whose cards let the same photo show through"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 11
    }
  },
  {
    "id": "x-uisabor-296658-12",
    "name": "Goit: a phone ringed by floating cards",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/12",
    "source": "link-only",
    "focus": {
      "zh": "白底，衬线标题“Empowering your financial future”，黑色实心和描边两枚按钮 → 居中一部手机显示余额和两张银行卡，背后是淡灰同心圆，四周浮着可用率柱图、交易卡片和蓝、黄两枚“Smart Asset Allocation”标签（带指针箭头）→ 一行 logo → 左侧标题，右侧超大衬线“92%”配一排头像 → 01 / 02 / 03 编号分栏。",
      "en": "White ground, the serif headline “Empowering your financial future”, a filled and an outlined button → a phone in the centre showing a balance and two cards, faint grey concentric circles behind it, with an uptime bar chart, a transactions card and blue and yellow “Smart Asset Allocation” tags with pointer arrows floating around → a logo row → a headline on the left and an oversized serif “92%” with avatars on the right → numbered 01 / 02 / 03 columns."
    },
    "application": {
      "zh": "移动 App 落地页的“手机居中 + 浮动卡片”首屏；超大数字配头像做社会证明",
      "en": "A mobile-app landing pattern of a centred phone with floating cards; an oversized figure with avatars as social proof"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 12
    }
  },
  {
    "id": "x-uisabor-296658-13",
    "name": "Metricly: a full dashboard with a warm glow",
    "category": "landing",
    "tag": "Analytics",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/13",
    "source": "link-only",
    "focus": {
      "zh": "暖白底，右侧一团橙紫色弥散光晕，顶部融资公告胶囊，无衬线粗体标题“Automate smarter. grow faster. With AI.”和带价格的黑色试用按钮 → 一整块仪表盘做主视觉：侧栏、收入流、三个指标、目标进度、转化率折线和评分小卡，金额数字全用衬线体 → 一行 logo → 黑色标签“The features”引出下一节标题。",
      "en": "A warm white ground with an orange and violet glow on the right, a funding-news pill at the top, a bold sans headline “Automate smarter. grow faster. With AI.” and a black trial button that states its price → a complete dashboard as the hero: sidebar, revenue stream, three metrics, goal progress, a conversion line chart and a small rating card, with every amount set in a serif → a logo row → a black “The features” tag leading into the next heading."
    },
    "application": {
      "zh": "直接把完整仪表盘当首屏主视觉，用衬线数字给数据界面加一点编辑感",
      "en": "Using the whole dashboard as the hero, with serif figures giving a data interface an editorial touch"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 13
    }
  },
  {
    "id": "x-uisabor-296658-14",
    "name": "fintec: a gold card held up in brown tones",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/14",
    "source": "link-only",
    "focus": {
      "zh": "奶白底和淡赭色雾团、两侧点阵，标题“Make Smarter Use Of Your Money”中嵌一枚箭头小开关，后半句浅棕 → 一只手从底部举起一张金色 VISA 卡，手臂穿过一排赭棕色数据卡（交易、收支折线、柱状图、用户分布地图）→ 赭棕色 logo 格栏 → 整块赭棕色区块放一句大号用户引言和翻页按钮。",
      "en": "A cream ground with soft ochre haze and dot grids on both sides; the headline “Make Smarter Use Of Your Money” has a small arrow toggle set into it and its second half in light brown → a hand rises from the bottom holding a gold VISA card, the arm passing in front of a row of ochre data cards (transactions, an income line chart, a bar chart, a user map) → an ochre grid of logos → a solid ochre band with one large customer quote and paging buttons."
    },
    "application": {
      "zh": "单色系（赭棕）贯穿整页的金融首屏；手持实物卡片做焦点",
      "en": "A finance page held to one colour family (ochre and brown) throughout, with a hand-held card as the focal point"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 14
    }
  },
  {
    "id": "x-uisabor-296658-15",
    "name": "monee: two philosophers and a card",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/15",
    "source": "link-only",
    "focus": {
      "zh": "浅灰底上隐约一张由字符点阵组成的世界地图，衬线标题“Build a Smarter Financial Future”，按钮和顶部胶囊用等宽字 → 两尊对坐交谈的古典哲人雕像分居左右，中间悬一张深灰银色的余额卡 → 白底两栏“Manage every payment with ease and confidence” → 同一张卡片叠成一摞，两侧是各国国旗图标。",
      "en": "A light grey ground with a faint world map made of text characters; the serif headline “Build a Smarter Financial Future”, with buttons and the top pill in monospace → two classical philosopher statues seated in conversation on either side, a dark-grey and silver balance card floating between them → a two-column “Manage every payment with ease and confidence” on white → the same card stacked into a pile, with country-flag icons on either side."
    },
    "application": {
      "zh": "用古典雕像的“对话”构图托住产品；字符点阵地图做低调背景纹理",
      "en": "Framing the product between classical statues in conversation; a character-grid map as a quiet background texture"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 15
    }
  },
  {
    "id": "x-uisabor-296658-16",
    "name": "Opero: split hero over a lavender field",
    "category": "landing",
    "tag": "AI",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/16",
    "source": "link-only",
    "focus": {
      "zh": "整页背后是一张薰衣草山坡照片，只在边缘露出 → 首屏是深墨绿圆角大块左右分栏：左边标题“The AI integration layer for modern enterprises.”、淡紫按钮和一张分支连线到等距方块的示意图；右边淡紫色产品界面（侧栏、指标、柱状趋势和工作流表格）压在照片上 → 左侧一句话，右侧 3×3 logo 格 → 居中“Track tokens. streamline workflows effortlessly.”。",
      "en": "A lavender-hillside photo sits behind the whole page, showing only at its edges → the first screen is a large rounded dark-green block split in two: the headline “The AI integration layer for modern enterprises.”, lilac buttons and a diagram branching to isometric blocks on the left; a lilac product interface (sidebar, metrics, bar trends, a workflow table) laid over the photo on the right → one line of text beside a 3×3 grid of logos → a centred “Track tokens. streamline workflows effortlessly.”"
    },
    "application": {
      "zh": "左文右图的分栏首屏，让产品界面的淡紫色和背景照片的紫色呼应",
      "en": "A split first screen where the interface’s lilac echoes the purple of the background photo"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 16
    }
  },
  {
    "id": "x-uisabor-296658-17",
    "name": "Finance: a card rising between rocks",
    "category": "landing",
    "tag": "Fintech",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/17",
    "source": "link-only",
    "focus": {
      "zh": "米白底和淡淡的同心圆，标题“Manage Business Finances with Ease”第二行浅灰，一行灰色 logo → 两块长着青苔的岩石从左右夹进画面，中间一只手捏着金色卡片向上伸出，后面是淡化的财务仪表盘卡片，底部渐隐 → “Why you should choose us”同样上黑下灰 → 三张白色特性卡。",
      "en": "A cream ground with faint concentric circles; the headline “Manage Business Finances with Ease” with its second line in light grey, and a row of grey logos → two mossy rocks closing in from left and right, a hand between them lifting a gold card, faded finance-dashboard cards behind and a fade at the bottom → “Why you should choose us”, again black over grey → three white feature cards."
    },
    "application": {
      "zh": "用两侧岩石框住中间的手和卡片，形成舞台感；标题上黑下灰的固定写法",
      "en": "Framing a hand and card between two rocks like a stage; a fixed black-over-grey headline style"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 17
    }
  },
  {
    "id": "x-uisabor-296658-18",
    "name": "Veridical: a dashboard between mossy rocks",
    "category": "landing",
    "tag": "AI",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/18",
    "source": "link-only",
    "focus": {
      "zh": "米白首屏，标题“AI agents that boost productivity”第二行浅灰，黑色和文字两枚按钮、一行灰色 logo → 分析仪表盘夹在左右两块青苔岩石之间，被岩石挡住两侧 → 白底上一个 logo 节点向下分出三张 agent 项目卡（带进度条和 Active 状态），四周散落“Created 2 research summaries”这类已完成动作的胶囊 → “How veridical agents handle complex tasks”。",
      "en": "A cream first screen; the headline “AI agents that boost productivity” with its second line in light grey, a black and a text button, a row of grey logos → an analytics dashboard wedged between two mossy rocks that cover its sides → on white, a logo node branching down to three agent project cards (progress bars, Active status), with pills of finished actions such as “Created 2 research summaries” scattered around → “How veridical agents handle complex tasks”."
    },
    "application": {
      "zh": "AI agent 产品用“节点树 + 散落的已完成动作”讲清它替你做了什么",
      "en": "Showing what an AI agent did for you with a node tree and scattered finished-action pills"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 18
    }
  },
  {
    "id": "x-uisabor-296658-19",
    "name": "Calsum: a voice tool among shrubs and stones",
    "category": "landing",
    "tag": "AI",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/19",
    "source": "link-only",
    "focus": {
      "zh": "米色底，“Backend by Y Combinator”下衬线标题“The Future of Ai Conversations”，白黑两枚直角按钮，一行灰色 logo → 一张完整的文字转语音工作台（四个用量指标、输入面板、声波输出、最近项目表、模板列表、用量环图），两侧灌木和白色大石从后面探出 → “Why choose Callium for voice agent automation?”下三张对比卡：传统方案、普通 AI、Callium AI。",
      "en": "A cream ground; under “Backend by Y Combinator” the serif headline “The Future of Ai Conversations”, square white and black buttons, a row of grey logos → a complete text-to-speech workspace (four usage metrics, input panel, waveform output, recent-projects table, templates, usage ring) with shrubs and large white stones peeking out from behind on both sides → under “Why choose Callium for voice agent automation?”, three comparison cards: traditional, conventional AI and Callium AI."
    },
    "application": {
      "zh": "用“传统 / 普通 AI / 我们”三栏卡片讲产品差异；首屏放完整工作台",
      "en": "Explaining the difference with three cards (traditional, conventional AI, ours); a complete workspace on the first screen"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 19
    }
  },
  {
    "id": "x-uisabor-296658-20",
    "name": "Xenora: a workflow canvas under a Greek temple",
    "category": "landing",
    "tag": "SaaS",
    "url": "https://x.com/uisabor/status/2125154776019296658/photo/20",
    "source": "link-only",
    "focus": {
      "zh": "蓝天白云和远处希腊神庙的照片，左对齐无衬线标题“Automation that adapts to every team”，等宽字按钮旁拉出一根细线连到“Across Teams”小标签 → 一整块工作流画布截图（开始、任务、AI 分析节点，右侧配置面板）压在照片下沿 → 白底“Automation for every department”和同样的部门卡片网格。",
      "en": "A photo of blue sky, clouds and a distant Greek temple; a left-aligned sans headline “Automation that adapts to every team”, and beside the monospace button a thin line runs to a small “Across Teams” tag → a full workflow-canvas screenshot (start, tasks and AI-analysis nodes, a settings panel on the right) laid across the photo’s lower edge → “Automation for every department” on white with a grid of department cards."
    },
    "application": {
      "zh": "左对齐标题配风景照，大幅产品截图压住照片下缘，把首屏和内容区接起来",
      "en": "A left-aligned headline over a landscape, with a wide product screenshot across the photo’s lower edge joining the first screen to the content"
    },
    "publisher": "Saboor (@uisabor)",
    "kind": "social-post",
    "designer": "Saboor",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:07:04.015Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125154776019296658",
      "author": "Saboor",
      "handle": "uisabor",
      "date": "2026-11-24",
      "lang": "en",
      "text": "20 landing page designs. Which one would you ship?",
      "hasMedia": true,
      "photo": 20
    }
  },
  {
    "id": "x-nexoxh-829066",
    "name": "AI felt stop-motion: a pirate captain and a giant octopus",
    "category": "practice",
    "tag": "Animation",
    "ai": true,
    "url": "https://x.com/Nexoxh/status/2125528315041829066",
    "source": "link-only",
    "focus": {
      "zh": "一段 AI 生成的定格动画风短片，所有东西都像毛毡和毛线做的：夜里的浪是一圈圈白线绣出的波纹，一只巨大的毛毡章鱼从海里冒出来缠住小帆船；独眼的海盗船长在桅杆上挥刀砍触手、在甲板上指挥船员，船被卷进毛线漩涡；最后章鱼的触手散成一把彩色毛线，织成了船的新帆，小船挂着这面帆继续航行。作者说是用 AI 做的，提示词放在评论里。",
      "en": "An AI-made short in a stop-motion look where everything seems built from felt and yarn: night waves stitched as rows of white thread, a giant felt octopus rising to wrap a small sailboat, a one-eyed pirate captain slashing at tentacles from the rigging and rallying the crew on deck, the ship sucked into a yarn whirlpool. In the end the tentacles unravel into colourful yarn that weaves itself into the ship’s new sail, and the boat sails on. The author says it was made with AI and shares the prompt in the replies."
    },
    "application": {
      "zh": "让怪物散成毛线、再织成船帆，用材质本身讲完结局",
      "en": "Letting the monster unravel into yarn that becomes the sail, so the material itself tells the ending"
    },
    "publisher": "Nexo (@Nexoxh)",
    "kind": "social-post",
    "designer": "Nexo",
    "checkedAt": "2026-11-26",
    "addedAt": "2026-11-26T03:50:29.593Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125528315041829066",
      "author": "Nexo",
      "handle": "Nexoxh",
      "date": "2026-11-25",
      "lang": "en",
      "text": "Stop-motion using AI\n\nPrompt in CS👇",
      "hasMedia": true
    }
  },
  {
    "id": "thebrinkagency",
    "name": "The Brink",
    "category": "landing",
    "tag": "Studio",
    "url": "https://thebrinkagency.com/",
    "source": "link-only",
    "focus": {
      "zh": "全屏微距花卉3D场景主视觉，叠加白色大字标题\"Bold Dutch Design, Engineered for Tomorrow\"与服务简介，右上角为白色胶囊按钮\"Let's talk\" → 白底居中的黑色大字宣言\"Turn your ideas into reality with bold & effective Dutch design.\"，下方小黑点，左下角悬浮\"Watch Our Showreel\"缩略卡片 → 错落双列作品网格：右列为绿色跑车渲染图配标题\"Bringing the Preliator to life.\"与灰色标签\"3D Technology, Ai-Powered content\"，左列为\"THE MORNING\"案例，两列高度错开。",
      "en": "Full-bleed macro 3D flower scene with large white headline \"Bold Dutch Design, Engineered for Tomorrow\" and a services blurb, white pill \"Let's talk\" top right → centered black statement on white, \"Turn your ideas into reality with bold & effective Dutch design.\", small black dot, floating \"Watch Our Showreel\" thumbnail card bottom left → staggered two-column work grid: green sports car render with \"Bringing the Preliator to life.\" and grey tags \"3D Technology, Ai-Powered content\", offset \"THE MORNING\" case."
    },
    "application": {
      "zh": "创意/3D工作室官网首页与错落式作品集网格",
      "en": "Creative/3D studio homepages and staggered portfolio grids"
    },
    "publisher": "The Brink",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-26",
    "addedAt": "2026-11-26T07:00:27.124Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/the-brink-agency/"
  },
  {
    "id": "glebich",
    "name": "Gleb Kuznetsov",
    "category": "landing",
    "tag": "Creative",
    "url": "https://glebich.com/",
    "source": "link-only",
    "focus": {
      "zh": "全宽 3D 柔光场景主视觉 → 底部大字号姓名“Gleb Kuznetsov”配标语“Technology should be a natural extension of your mind.”（红色句点点缀）及右侧职位与“Play reel, 1:15” → “The shift”章节：黑灰渐隐大标题“For decades, people learned the language of machines.”配白色胶囊内的手机渲染 → “Natural OS / An AI-driven operating system”项目区：深色手机图上叠加对话卡片（“Dinner for two on Friday. Somewhere quiet.”→“20:00 Ginza”，Change/Confirm 按钮）",
      "en": "Full-bleed soft-lit 3D hero → oversized \"Gleb Kuznetsov\" with tagline \"Technology should be a natural extension of your mind.\" (red period), titles and \"Play reel, 1:15\" at right → \"The shift\": fading headline \"For decades, people learned the language of machines.\" beside a phone in a white capsule → \"Natural OS\" case: phone shot overlaid with chat cards (\"Dinner for two on Friday…\" → \"20:00 Ginza\", Change/Confirm)"
    },
    "application": {
      "zh": "设计师作品集、AI 产品概念展示",
      "en": "Designer portfolios and AI product concept showcases"
    },
    "publisher": "Gleb Kuznetsov",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-26",
    "addedAt": "2026-11-26T07:00:27.124Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/gleb-kuznetsov/"
  },
  {
    "id": "solea-dj",
    "name": "Solea",
    "category": "landing",
    "tag": "Creative",
    "url": "https://solea-dj.com/",
    "source": "link-only",
    "focus": {
      "zh": "黑底大号细体标题“DJing, reinvented. Live, free, on your Mac.”，下方是全宽像素点阵波形，叠着 Deck A“124.00”、Key“8A”、剩余“-3:39”读数，配橙色“Download for Mac”按钮 → 滚动的功能条（“Live stems on any track”“USB sticks ready for CDJs”）→ “01 Why Solea”宣言，文字随滚动逐渐变亮，“orange”一词标成橙色 → “02 Perform”：“Your set. Nothing else.”，配带倾斜透视的完整应用界面",
      "en": "Black hero with a large thin headline, \"DJing, reinvented. Live, free, on your Mac.\", over full-width pixel-dot waveforms with Deck A \"124.00\", Key \"8A\" and \"-3:39\" readouts, plus an orange \"Download for Mac\" button → scrolling feature strip (\"Live stems on any track\", \"USB sticks ready for CDJs\") → \"01 Why Solea\" statement that brightens as you scroll, with \"orange\" set in orange → \"02 Perform\": \"Your set. Nothing else.\" above a tilted full app UI"
    },
    "application": {
      "zh": "音频/创意工具类产品落地页，单一强调色",
      "en": "Landing pages for audio or creative tools with a single accent colour"
    },
    "publisher": "Solea",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-26",
    "addedAt": "2026-11-26T07:00:27.124Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://onepagelove.com/solea"
  },
  {
    "id": "x-ayushsoni_io-884760",
    "name": "Second: a painted-landscape identity for a personal AI model",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/ayushsoni_io/status/2125586059727884760",
    "source": "link-only",
    "focus": {
      "zh": "一个 6 秒的品牌整理视频，给个人 AI 模型「Second」做的识别：画面主体是粗笔刷画的天空、草坡和沙滩，几个小人在坡上散步、看书、放风筝；文字都是细的白色或黑色衬线体，一两行短句压在插画上或放在白卡片里，讲的是帮你开始做事、记住你的习惯和在意的东西。同一套画和字铺到海报、发布会邀请函、户外广告牌、黑色笔记本、带黑色火漆封口的白信封和黑色信封、徽章贴纸上；还有一页黑底上只刷了一道草地，配一句短标语。这条帖子引用了作者早 4 天发的深色版本：黑底上的手写日程、整幅绿色草地上的一句白字，以及铅笔、风筝、椅子、树等一组同样笔触的小图标。",
      "en": "A 6-second roundup of an identity for “Second”, a personal AI model. The core is loose, brushy paintings of sky, grassy slopes and beach, with small figures walking, reading and flying a kite. Type is a thin serif in white or black: one or two short lines set over the paintings or on white cards, about getting started on things and remembering your habits and what you care about. The same paintings and type carry onto posters, a launch-party invite, a street billboard, a black notebook, a white envelope with a black wax seal and a black envelope, and pin badges; one frame is a single stroke of grass on black with a short tagline. The post quotes a dark-mode take the author shared four days before it: handwritten schedule notes on black, one white line over a full field of green, and a set of small icons (pencil, kite, chair, tree) in the same brushwork."
    },
    "application": {
      "zh": "让一种手绘笔触和一款细衬线字撑起整套品牌，从海报到信封都认得出来",
      "en": "Letting one painted brushstroke and one thin serif carry a whole identity, recognisable from poster to envelope"
    },
    "publisher": "Ayush Soni (@ayushsoni_io)",
    "kind": "social-post",
    "designer": "Ayush Soni",
    "checkedAt": "2026-11-26",
    "addedAt": "2026-11-26T09:55:29.437Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125586059727884760",
      "author": "Ayush Soni",
      "handle": "ayushsoni_io",
      "date": "2026-11-25",
      "lang": "en",
      "text": "documenting the brand\nfirst person labs https://t.co/Q6hmERFLU8",
      "hasMedia": true
    }
  },
  {
    "id": "x-dmiiiitrii-045957",
    "name": "Character app icons with two dot eyes",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/dmiiiitrii/status/2066491158164045957",
    "source": "link-only",
    "focus": {
      "zh": "一段循环的动图，八个 App 图标一个接一个换上来，每个都是一只只有两点眼睛的小角色：浅蓝渐变里鼓起的一团、黑底上彩虹色的炸毛球、紫色底上的小幽灵、荧光绿底上带速度线的白色刺团、蓝底上咧嘴笑的纸片、白底上紫色的软团、蓝底上像云又像花的白色笑脸、红底上一滴带尖角的白色水滴。每个角色只用一个外形加两点眼睛就有了表情，底色、渐变和阴影按 iOS 图标的圆角方块做。作者 Dmitri 是图标设计师，这是作者置顶的帖子；@morrre_dsgn 转发过作者的作品。",
      "en": "A looping animation that swaps through eight app icons, each a small character with nothing but two dot eyes: a soft blob rising out of a light-blue gradient, a rainbow spiky puff on black, a little ghost on purple, a white spiky burst with speed lines on neon green, a grinning card on blue, a lilac squish on white, a white cloud-like flower smiling on blue, and a white pointed droplet on red. Each character gets its expression from a single silhouette plus two dots, set in an iOS rounded square with its own ground, gradient and shadow. Dmitri is an icon designer and this is the pinned post on that account; @morrre_dsgn has shared the work."
    },
    "application": {
      "zh": "用一个外形加两点眼睛给图标一个性格",
      "en": "Giving an icon a personality with one silhouette and two dot eyes"
    },
    "publisher": "Dmitri (@dmiiiitrii)",
    "kind": "social-post",
    "designer": "Dmitri",
    "checkedAt": "2026-11-26",
    "addedAt": "2026-11-26T10:12:45.875Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2066491158164045957",
      "author": "Dmitri",
      "handle": "dmiiiitrii",
      "date": "2026-06-15",
      "lang": "en",
      "text": "this is truly insane https://t.co/Uijr6MOyj9",
      "hasMedia": true
    }
  },
  {
    "id": "x-sdymoondesign-237413",
    "name": "Mascot and symbol app icons, one per frame",
    "category": "practice",
    "tag": "Branding",
    "url": "https://x.com/Sdymoondesign/status/2124449261853237413",
    "source": "link-only",
    "focus": {
      "zh": "一段 5 秒的方形视频，每一帧换一个 App 图标，放在和它配色一致的整幅背景上：一半是脸一半是骷髅的卡通头像、深蓝发光方块里的两只眼睛、绿色原子轨道围着的发光图标、红白条纹遮阳篷下张大嘴的方脸、一片绿色的抽象字形、黑底上的线框多面体、横条绿色里的半圆、粉色底上的黑色小怪兽。帖子另外三张图把这些图标整理成「吉祥物」和「图标」两组网格，排进 iPhone 主屏幕，再单独放大一只黑白的刺猬角色。作者 Moon 是产品和品牌设计师，@morrre_dsgn 转发过作者的作品。",
      "en": "A 5-second square video that changes app icon every frame, each on a full background in its own colours: a cartoon head that is half face and half skull, two eyes in a glowing dark-blue square, a glowing icon ringed by green atom orbits, a wide-mouthed square face under a red-and-white awning, an abstract green glyph, a wireframe polyhedron on black, a half circle in bands of green, and a small black monster on pink. Three more images in the post sort the icons into “mascot” and “icon” grids, place them on an iPhone home screen, and zoom in on a black-and-white hedgehog character. Moon is a product and brand designer; @morrre_dsgn has shared the work."
    },
    "application": {
      "zh": "给每个图标配一整幅同色背景，单独看和放进主屏幕都成立",
      "en": "Pairing each icon with a full background in its colours, so it works alone and on a home screen"
    },
    "publisher": "Moon (@Sdymoondesign)",
    "kind": "social-post",
    "designer": "Moon",
    "checkedAt": "2026-11-26",
    "addedAt": "2026-11-26T10:12:45.875Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2124449261853237413",
      "author": "Moon",
      "handle": "Sdymoondesign",
      "date": "2026-11-22",
      "lang": "en",
      "text": "Designing icons that make people wanna tap https://t.co/C5rBQ53Fbj",
      "hasMedia": true
    }
  },
  {
    "id": "x-aura_uniiiii-234774",
    "name": "One scene made with Claude in Python, Motion Canvas, Three.js and Blender",
    "category": "practice",
    "tag": "Motion",
    "ai": true,
    "url": "https://x.com/aura_uniiiii/status/2126107363191234774",
    "source": "link-only",
    "focus": {
      "zh": "一段 10 秒的横屏对比视频，画面竖着分成四栏，分别标着 Python、Motion Canvas、Three.js 和 Blender，四栏放的是同一个场景：一架驮着小纸箱的纸飞机掠过绿色山坡，天上有大朵的云，坡上有风车、小房子和蒲公英。Python 那栏像带颗粒的手绘水彩；Motion Canvas 那栏是描边的扁平插画，旁边浮着一张 easeOutElastic 缓动曲线小卡，还蹦出 WHOOSH! 这样的漫画字；Three.js 那栏是通透的实时 3D，飞机拖出一道蓝色光圈；Blender 那栏是完整渲染的 3D，云更厚、草更密，飞机拖着长长的白色烟迹。片尾四栏的分界消失，拼成一整片连续的风景。作者说视频是她用 Claude 做的，Blender 每次迭代要等三四十分钟。",
      "en": "A 10-second landscape comparison split into four vertical panels labelled Python, Motion Canvas, Three.js and Blender, each showing the same scene: a paper plane carrying a small parcel over green hills, with big clouds, a windmill, a small house and dandelions. The Python panel looks like grainy hand-painted watercolour; the Motion Canvas panel is outlined flat illustration with a floating easeOutElastic easing-curve card and comic words like WHOOSH!; the Three.js panel is airy real-time 3D, the plane trailing a blue glowing ring; the Blender panel is fully rendered 3D with thicker clouds, denser grass and a long white smoke trail. At the end the panel borders vanish and the four strips join into one continuous landscape. The author says she made it with Claude, and that each Blender iteration took thirty to forty minutes to render."
    },
    "application": {
      "zh": "让同一个镜头在四种工具里并排跑，再把分栏拼成一幅画，差别不用解释就看得出",
      "en": "Running one shot side by side in four tools, then merging the panels into one picture, so the differences need no explanation"
    },
    "publisher": "Mimo🍀 (@aura_uniiiii)",
    "kind": "social-post",
    "designer": "Mimo",
    "checkedAt": "2026-11-27",
    "addedAt": "2026-11-27T06:48:41.238Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2126107363191234774",
      "author": "Mimo🍀",
      "handle": "aura_uniiiii",
      "date": "2026-11-27",
      "lang": "zh",
      "text": "同样是用 Claude 做视频，为什么有人做出来像动画电影，有人做出来却像 PPT？🥹\n\n下面用同一个场景展示四种常见的制作方案，从左到右，效果差异一目了然👻\n\n1. Python：风格自由，可实现手绘质感，适合艺术动画、数学演示和数据可视化\n\n2. Motion Canvas：画面干净、动画流畅，适合知识科普和技术教程；同类的Remotion 基于 React，更适合批量生成模板化视频\n\n3. Three.js：网页实时渲染，擅长交互式 3D 场景和沉浸式视觉效果\n\n4. Blender：完整的 3D 建模与渲染能力，擅长电影级光影、运镜和产品展示，但渲染时间最长\n\n想让 Claude 做出真正惊艳的视频，除了提示词，选对工具也很重要！！\n\n你们最喜欢哪种风格呀？",
      "hasMedia": true
    }
  },
  {
    "id": "x-jaimintf-959134",
    "name": "Ten Claude-made designs for one diary app, shown in one artifact",
    "category": "practice",
    "tag": "Interaction",
    "ai": true,
    "url": "https://x.com/jaimintf/status/2126326014271959134",
    "source": "link-only",
    "focus": {
      "zh": "给 Claude 参考，让它出 10 个设计放进一个 artifact，再挑最好的。录屏里是同一个记日子 App 的十个方案，如一笔画、一窗一天的楼。提示词见后续帖子。",
      "en": "Give Claude references, ask for ten designs in an artifact, pick the winner. The recording shows ten takes on one day-logging app, such as a day in one line or a window per day. The prompt is in the follow-up post."
    },
    "application": {
      "zh": "十个方向并排挑，比反复改一个快",
      "en": "Ten directions side by side beat revising one"
    },
    "publisher": "jaimin (@jaimintf)",
    "kind": "social-post",
    "designer": "jaimin",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T01:15:49.289Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2126326014271959134",
      "author": "jaimin",
      "handle": "jaimintf",
      "date": "2026-11-27",
      "lang": "en",
      "text": "people overcomplicate designing apps.\n\n> give claude references\n> ask it for 10 inspired designs\n> tell it to present it in an artifact\n> choose the winner\n\nprompt & artifact example ↓ https://t.co/5XKCc5pWok",
      "hasMedia": true
    }
  },
  {
    "id": "uxcrunch-co",
    "name": "UX Crunch",
    "category": "landing",
    "tag": "Creative",
    "url": "https://uxcrunch.co.uk/",
    "source": "link-only",
    "focus": {
      "zh": "首屏为橙红满版，左上角是品牌标志，右侧是巨大的黑色“100%”加载数字 → 黑底中央是胶囊式导航（Event、Idea、Values、Archive、About、Contact），当前项以橙色高亮；“(IDEA)”标签下是一段低对比度的大字宣言，其中“thinkers”“speakers”“leaders”分别着蓝、黄、红色 → 滚动后宣言转为高亮，字母围绕中心标志呈旋涡状散开、旋转，属于滚动驱动的动态排版。",
      "en": "Full-bleed orange-red opener with the logo top left and a giant black \"100%\" loading counter → black section with a centred pill nav (Event, Idea, Values, Archive, About, Contact), the active item in orange; a dim oversized statement sits under an \"(IDEA)\" label, with \"thinkers\", \"speakers\" and \"leaders\" in blue, yellow and red → on scroll the statement lights up and its letters swirl around the central logo mark as scroll-driven kinetic type."
    },
    "application": {
      "zh": "活动或品牌官网的宣言区与滚动动态排版",
      "en": "Manifesto sections and scroll-driven kinetic type for event or brand sites"
    },
    "publisher": "UX Crunch",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T07:00:33.455Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://www.csswinner.com/details/ux-crunch/19581/"
  },
  {
    "id": "dontmatter",
    "name": "DontMatter",
    "category": "landing",
    "tag": "Studio",
    "url": "https://dontmatter.eu/",
    "source": "link-only",
    "focus": {
      "zh": "顶部：Logo“//Don't Matter//”后半段倒置，旁边是实时时钟“(GMT+9)”和“ENGLISH / GREEK”语言切换 → 全屏黑红宇航员星球主视觉，底部一排项目缩略图，下方是悬浮胶囊导航“About Services Work Clients Blog Jobs Archive Contact”，角落有“click me!”圆形按钮 → 米白底“About Us”大字宣言，“matters”“development”“direction”三个词加下划线 → 底部“Works View All”胶囊按钮 → 第三屏几乎留空，只有一个黑色小方块，底部是“Our Clients View All”。",
      "en": "Top: logo \"//Don't Matter//\" with the second word flipped, a live \"(GMT+9)\" clock and an \"ENGLISH / GREEK\" switch → full-screen black-and-red astronaut-on-planet hero, a strip of project thumbnails along the bottom, a floating pill nav \"About Services Work Clients Blog Jobs Archive Contact\" and a round \"click me!\" orb → off-white \"About Us\" statement with \"matters\", \"development\" and \"direction\" underlined → \"Works View All\" pill → near-empty screen with one black square and \"Our Clients View All\"."
    },
    "application": {
      "zh": "设计工作室官网首页与品牌宣言区",
      "en": "Agency homepages and studio manifesto sections"
    },
    "publisher": "DontMatter",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T07:00:33.455Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/dontmatter/"
  },
  {
    "id": "farmminerals",
    "name": "Farm Minerals",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://www.farmminerals.com/",
    "source": "link-only",
    "focus": {
      "zh": "首屏：深绿光影中的3D基座上悬浮着压印叶形标志的黑色肥料片，左上大标题\"Fertilizer, Reinvented.\"，右下\"For Your Crops. For the Planet.\"与描边按钮\"EXPLORE PRODUCTS\" → 深色条带陈列媒体与投资方标志 → 左右分屏：左侧玉米特写，右侧米色底上的绿色大字数据\"67% of nitrogen applied to cereals never reaches the crop.\"，附文献出处和线描作物插画 → 浅绿渐变屏提问\"How much could you grow — if nothing was wasted?\"，产品片居中，右下\"We found a better way\"引出CROPTAB™。",
      "en": "Hero: a dark tablet embossed with the leaf logo floats over 3D plinths in moody green light, with \"Fertilizer, Reinvented.\" top left and \"For Your Crops. For the Planet.\" plus an outlined \"EXPLORE PRODUCTS\" button bottom right → dark strip of press and investor logos → split screen: macro corn photo beside a cream panel with \"67% of nitrogen applied to cereals never reaches the crop.\", a cited source and line-art plant → soft green screen asks \"How much could you grow — if nothing was wasted?\", tablet centred, \"We found a better way\" introduces CROPTAB™."
    },
    "application": {
      "zh": "实体产品发布页、农业与气候科技品牌的产品叙事",
      "en": "Physical product launches and agri or climate-tech brand storytelling"
    },
    "publisher": "Farm Minerals",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T07:00:33.455Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://mindsparklemag.com/website/farm-minerals"
  },
  {
    "id": "psychoactive-co",
    "name": "Psychoactive Studios",
    "category": "landing",
    "tag": "Studio",
    "url": "https://www.psychoactive.co.nz/",
    "source": "link-only",
    "focus": {
      "zh": "近黑色首屏：左上 \"PSYCHOACTIVE®\"，右侧等宽小字 \"CREATIVE WEB AGENCY FOR AMBITIOUS BRANDS\"，配大字 \"redefine\" 和描边胶囊按钮 \"START A PROJECT\"；中间横线标出坐标 \"-41.2925°\" / \"174.7783°\"，线上嵌一个带角点的小视频窗，标着 \"PLAY REEL\" 和秒数；左下是轮换的大字组合 \"Imagine scale\"、\"Venture shape\"，文字带乱码切换效果 → 继续滚动，小视频窗放大成圆角的全宽彩色流体视频，中间是 \"PLAY REEL\" 播放控件和 \"01:07 SEC\"",
      "en": "Near-black hero: \"PSYCHOACTIVE®\" top left; on the right, small mono text \"CREATIVE WEB AGENCY FOR AMBITIOUS BRANDS\" over a big word, \"redefine\", and an outlined pill button, \"START A PROJECT\". A thin line across the middle shows the coordinates \"-41.2925°\" / \"174.7783°\" and holds a small video window with corner marks, \"PLAY REEL\" and a seconds count. Bottom left, big word pairs rotate (\"Imagine scale\", \"Venture shape\") with a scrambled-text swap → on scroll, the video grows into a wide, rounded fluid-colour reel with \"PLAY REEL\" and \"01:07 SEC\""
    },
    "application": {
      "zh": "工作室或代理公司首屏：滚动时展开作品视频",
      "en": "Studio or agency hero that expands a showreel on scroll"
    },
    "publisher": "Psychoactive Studios",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T07:00:33.455Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://www.csswinner.com/details/psychoactive-studios/19580/"
  },
  {
    "id": "mannadesign",
    "name": "Manna",
    "category": "landing",
    "tag": "Studio",
    "url": "https://www.mannadesign.net/",
    "source": "link-only",
    "focus": {
      "zh": "米灰底上的超大无衬线标题\"Be seen for the business you have become.\"，末词\"become\"用灰色，右侧短介绍配黑色\"Book an Intro Call\"箭头按钮 → 灰度客户Logo条 → 带暂停键的横向项目图片带 → 深色区块：等宽小标签\"WHERE YOU ARE NOW\"，大段陈述由白渐变为灰；右栏\"ABOUT MANNA\"，含\"20+ Years of expertise\"和创始人卡片 → 浅色底大字客户引言。",
      "en": "Oversized sans headline \"Be seen for the business you have become.\" on warm off-white, last word \"become\" in grey, short intro and black \"Book an Intro Call\" arrow button → greyscale client logo strip → sliding project image band with a pause control → dark section: mono labels \"WHERE YOU ARE NOW\", statement text fading from white to grey, \"ABOUT MANNA\" column with \"20+ Years of expertise\" and a founder card → large client quote on a light background."
    },
    "application": {
      "zh": "品牌与网站设计工作室官网首页",
      "en": "Branding and web design studio homepages"
    },
    "publisher": "Manna",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T07:00:33.455Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://onepagelove.com/manna"
  },
  {
    "id": "slowrat",
    "name": "SLOWRAT",
    "category": "landing",
    "tag": "Studio",
    "url": "https://slowrat.com/",
    "source": "link-only",
    "focus": {
      "zh": "首屏左侧衬线体问句“Your company has evolved, but your brand hasn't?”，搭配下划线链接“We should talk.”，右侧是粗黑无衬线大标题，下方有 ENG/POL/CZE 胶囊标签和 Red Dot、Awwwards 奖项 → “Selected work”板块，每个项目先写一行成果说明，再接三联图片 → NETCRAFT SOLUTIONS 用条纹标志、FAQ 屏幕样机和团队合影 → OH MY BEAN 用云朵插画包装，图上悬浮“CASE STUDY”贴纸 → FOXDELI 是紫色品牌板，配“92% OF CUSTOMERS WON'T SHOP”海报。",
      "en": "Hero pairs a serif question, \"Your company has evolved, but your brand hasn't?\", and the underlined link \"We should talk.\" with a heavy sans headline, ENG/POL/CZE pill tags and Red Dot and Awwwards credits → \"Selected work\": each project gets a one-line result blurb above a three-image row → NETCRAFT SOLUTIONS: striped mark, FAQ screen mockup, team photo → OH MY BEAN: cloud-illustration packaging with a floating \"CASE STUDY\" sticker → FOXDELI: purple brand board and a \"92% OF CUSTOMERS WON'T SHOP\" poster."
    },
    "application": {
      "zh": "设计工作室作品集首页，以成果说明配三联图展示项目",
      "en": "Studio portfolio homepage: results blurb over a three-image case grid"
    },
    "publisher": "SLOWRAT",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T07:00:33.455Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/slowrat/"
  },
  {
    "id": "muesli",
    "name": "Muesli",
    "category": "landing",
    "tag": "AI",
    "url": "https://www.muesli.ing/",
    "source": "link-only",
    "focus": {
      "zh": "居中大标题“Talk to your books. Keep what you learn.”配黑色“Start reading”按钮 → “At your desk / On the bus / In bed”分段切换，下方是浏览器框产品演示，带橙色引文竖线、录音条“…um”和“Esc to cancel”，背景有渐变橙色圆点 → 月桂叶装饰的“#3 Project of the Week”徽章 → “Turn reading into doing.”便当格卡片，每张上半是界面片段、下半是标题加说明，如“The point, before you start”",
      "en": "Large centered headline \"Talk to your books. Keep what you learn.\" with a black \"Start reading\" button → \"At your desk / On the bus / In bed\" segmented toggle above a browser-frame demo: orange quote rule, \"…um\" recording bar with \"Esc to cancel\", and a fading orange dot pattern behind → laurel-framed \"#3 Project of the Week\" badge → \"Turn reading into doing.\" bento cards, each with a UI snippet on top and a title plus caption below, e.g. \"The point, before you start\""
    },
    "application": {
      "zh": "AI 阅读或消费类应用落地页，用界面片段展示功能",
      "en": "Landing pages for AI reading or consumer apps that show features as UI snippets"
    },
    "publisher": "Muesli",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T07:00:33.455Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://onepagelove.com/muesli"
  },
  {
    "id": "seeingdouble",
    "name": "Seeing Double",
    "category": "landing",
    "tag": "Creative",
    "url": "https://seeingdouble.beer/",
    "source": "link-only",
    "focus": {
      "zh": "奶油色首屏：黑线与琥珀线错位叠印的眼睛插画和\"SEEING DOUBLE\"双层标题 → 泡沫波浪边进入琥珀色区块\"NOW POURING: IPA\"，\"EACH BEER HIDES ITS OWN COLOR.\"，插画只剩黑线 → 再一道波浪边进入黑色区块\"NOW POURING: STOUT\"，\"I HAVE NO IDEA WHAT THIS IS YET.\"，只剩琥珀线条的星星，右侧圆点导航随区块变色。",
      "en": "Cream hero: an eye drawn in offset black and amber lines over a doubled \"SEEING DOUBLE\" title → foamy wave edge into amber \"NOW POURING: IPA\", \"EACH BEER HIDES ITS OWN COLOR.\", only the black lines remain → wave into black \"NOW POURING: STOUT\", \"I HAVE NO IDEA WHAT THIS IS YET.\", only amber stars remain; the side dot nav changes colour with each section."
    },
    "application": {
      "zh": "双色插画叙事、产品对比页、饮品与包装品牌站",
      "en": "Two-ink illustration stories, product comparison pages, drink and packaging brand sites"
    },
    "publisher": "Seeing Double",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-29",
    "addedAt": "2026-11-29T07:00:32.976Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://www.csswinner.com/details/seeing-double/19590/"
  },
  {
    "id": "netcraft",
    "name": "Netcraft Solutions",
    "category": "landing",
    "tag": "Developer",
    "url": "https://netcraft.solutions/",
    "source": "link-only",
    "focus": {
      "zh": "全宽字标「Netcraft Solutions」，S 由像素块拼成 → 大写标语「CYBERSECURITY & NETWORK ARCHITECTURE THAT OUTSMARTS COMPLEXITY」配等宽正文，奶油色条纹线图像网络走线般错位重排 → 奶油底「WHY COMPANIES CHOOSE」五栏 USP，每栏带「1://B-FD」式编号 → 客户与技术 logo 网格 → 深蓝「OUR SERVICES」编号列表，每项配一幅条纹图形。全程网格线外露，珊瑚色按钮是唯一强调色。",
      "en": "Full-width wordmark 'Netcraft Solutions' with a pixel-block S → caps tagline 'CYBERSECURITY & NETWORK ARCHITECTURE THAT OUTSMARTS COMPLEXITY' over mono body text, with cream striped line art shifting like routed cables → cream 'WHY COMPANIES CHOOSE' row of five USPs, each tagged '1://B-FD' style → client and technology logo grid → blue 'OUR SERVICES' numbered list, each with its own stripe graphic. Grid lines stay visible; coral buttons are the only accent."
    },
    "application": {
      "zh": "B2B 技术服务、基础设施与安全类官网",
      "en": "B2B tech services, infrastructure and security sites"
    },
    "publisher": "Netcraft Solutions",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-29",
    "addedAt": "2026-11-29T07:00:32.976Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/netcraft-solutions/"
  },
  {
    "id": "anekdotestudio",
    "name": "Anekdote Studio",
    "category": "landing",
    "tag": "Studio",
    "url": "https://anekdotestudio.dk/",
    "source": "link-only",
    "focus": {
      "zh": "首屏：3D角色的头部是一条弧形作品带，展示Generator、Resonator、Autor等项目 → 滚动后作品带缩小，露出完整角色和“Small studio. Serious systems.”、大标题“I make Identity systems for growing brands.”及说明文案 → 第三屏换成蓝色渐变网格面板，标题“A mark, a language and the rules behind them, built as one.”，右上角为SPRINT、EXECUTION、ALWAYS ON三张服务卡片。导航栏始终显示实时时钟“CPH”和“Schedule a call”。",
      "en": "Hero: a 3D character whose head is a curved band of client work (Generator, Resonator, Autor) → on scroll the band shrinks to reveal the full figure, 'Small studio. Serious systems.' and 'I make Identity systems for growing brands.' → a blue gradient grid panel: 'A mark, a language and the rules behind them, built as one.' with SPRINT / EXECUTION / ALWAYS ON cards. The nav keeps a live 'CPH' clock and 'Schedule a call'."
    },
    "application": {
      "zh": "设计工作室作品集首屏、带人物形象的品牌开场",
      "en": "Studio portfolio heroes and character-led brand intros"
    },
    "publisher": "Anekdote Studio",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-29",
    "addedAt": "2026-11-29T07:00:32.976Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/anekdote-studio/"
  },
  {
    "id": "x-niceaunties-685124",
    "name": "Nice Shower: a jelly-faced bathroom",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/niceaunties/status/2121622857008685124",
    "source": "link-only",
    "focus": {
      "zh": "玻璃糖果般的浴室里，香蕉有笑脸，洗护瓶长着鱼嘴，透明的脸像软膜一样被拉开。日常洗澡变成了一段有触感的怪趣味。",
      "en": "In a glassy bathroom, a banana smiles, a wash bottle has fish lips, and a translucent face stretches like a soft membrane. An everyday shower turns into a strange, tactile little scene."
    },
    "application": {
      "zh": "先让材质可信，再用一个小动作打破物体的常识；结尾回到同一张脸，让短片收束。",
      "en": "Make the material convincing before one action breaks the object’s logic; return to the same face for a finish."
    },
    "publisher": "niceaunties (@niceaunties)",
    "kind": "social-post",
    "designer": "niceaunties",
    "checkedAt": "2026-11-29",
    "addedAt": "2026-11-29T12:08:32.296Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2121622857008685124",
      "author": "niceaunties",
      "handle": "niceaunties",
      "date": "2026-11-14",
      "lang": "en",
      "text": "“Nice shower” 🚿",
      "hasMedia": true
    },
    "ai": true,
    "via": "https://www.threads.com/@niceaunties/post/DfugEc0jLH1"
  },
  {
    "id": "yt-IvUHYgDjSl4",
    "name": "Come Find Me: across a glass bridge",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.youtube.com/watch?v=IvUHYgDjSl4",
    "source": "link-only",
    "focus": {
      "zh": "母亲寻找女儿的路变成熔岩峡谷间的玻璃桥。脚下蔓延的裂纹、俯视脚步与眼神近景，把焦虑变成一段能看见的旅程，最后落回新生与重逢。",
      "en": "A mother’s search for her daughter becomes a glass bridge over a lava-filled chasm. Cracking glass, footstep POV shots and close-ups turn anxiety into a physical journey that returns to birth and reunion."
    },
    "application": {
      "zh": "把情绪变成地形：脚下一步就裂的玻璃，比解释危险更直观。",
      "en": "Turn emotion into terrain: glass cracking underfoot makes fear visible without an explanation."
    },
    "publisher": "Zoe Teo",
    "kind": "youtube-video",
    "designer": "Zoe Teo",
    "checkedAt": "2026-11-29",
    "addedAt": "2026-11-29T12:19:43.802Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "youtube",
      "id": "IvUHYgDjSl4",
      "channel": "Zoe Teo",
      "channelUrl": "https://www.youtube.com/@thezoeteo",
      "date": "2026-11-27",
      "seconds": 193
    },
    "via": "https://www.threads.com/@thezoeteo/post/DgNmatZkkQ3"
  },
  {
    "id": "threads-Dd_6-p_GLtF",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Brainrot went intergalactic: an alien pickup",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.threads.com/@ota.visual/post/Dd_6-p_GLtF",
    "source": "link-only",
    "focus": {
      "zh": "银色羽绒服的外星人来到普通民宅，把星际接人拍成一次尴尬串门。少年上了飞船，仍继续玩手里的木球。",
      "en": "An alien in a silver puffer jacket arrives at an ordinary house, turning an interstellar pickup into an awkward doorstep visit. Aboard the spaceship, the boy keeps playing with his wooden ball."
    },
    "application": {
      "zh": "把宏大题材落到日常细节上：一件羽绒服、一扇家门和一只玩具，就能制造反差。",
      "en": "Let an enormous premise play out through ordinary details: a puffer jacket, a front door and a toy."
    },
    "publisher": "Katsumi Ota (@ota.visual)",
    "kind": "threads-post",
    "designer": "Katsumi Ota",
    "checkedAt": "2026-11-29",
    "addedAt": "2026-11-29T15:07:06.871Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "thread": {
      "id": "Dd_6-p_GLtF",
      "author": "Katsumi Ota",
      "handle": "ota.visual",
      "date": "2026-10-02",
      "lang": "en",
      "text": "Brainrot went intergalactic. Ep.2. Made with AI.",
      "seconds": 52,
      "embedHeight": 798
    }
  },
  {
    "id": "yt--87zR06PkOc",
    "name": "JAILBIRD: prison through a chicken’s eyes",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.youtube.com/watch?v=-87zR06PkOc",
    "source": "link-only",
    "focus": {
      "zh": "一只鸡被送进人类监狱，鸡眼特写、低机位和铁窗先带来荒诞感，结尾却转向照顾与新的生活。片尾把手绘分镜和 AI 镜头并排展示。",
      "en": "A chicken enters a human prison. Eye close-ups, low viewpoints and barred windows make the premise strange before it turns toward care and a new life. The ending places drawn storyboards beside the AI shots."
    },
    "application": {
      "zh": "换一个主角，就能改变同一场景的含义：对人是禁闭的地方，对从笼养农场转移来的鸡却可能是新的开始。",
      "en": "Change the protagonist to change what a place means: a prison can become a fresh start for a chicken rescued from a battery farm."
    },
    "publisher": "Andrew Salter",
    "kind": "youtube-video",
    "designer": "Andrew Salter",
    "checkedAt": "2026-11-29",
    "addedAt": "2026-11-29T15:16:41.213Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "youtube",
      "id": "-87zR06PkOc",
      "channel": "Andrew Salter",
      "channelUrl": "https://www.youtube.com/@andrewsalter7932",
      "date": "2025-06-09",
      "seconds": 219
    },
    "via": "https://www.threads.com/@aiposthub/post/DLG9ka9h6Jx",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "threads-DgVXKOoEql8",
    "name": "Marcel: the wrong kind of kitchen cleanup",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.threads.com/@monsieur.marcel.cat/post/DgVXKOoEql8",
    "source": "link-only",
    "focus": {
      "zh": "橘猫在水槽边洗碗，旁边的白猫放下削土豆的刀扑进他怀里，他就抱着白猫离开了厨房。“清理厨房”被理解成先把同伴请出去，笑点落在一句话的两种解释上。",
      "en": "An orange cat washes dishes while the white cat beside him peels a potato; she drops the knife and leaps into his arms, and he carries her out of the kitchen. Cleaning up the kitchen becomes removing his companion from it: one instruction, two interpretations."
    },
    "application": {
      "zh": "先让观众认同一句普通指令，再用动作兑现另一种字面解释；同一机位也能讲完一个反转。",
      "en": "Establish an ordinary instruction, then act out a different literal reading. A single camera setup can carry the reversal."
    },
    "publisher": "Monsieur Marcel (@monsieur.marcel.cat)",
    "kind": "threads-post",
    "designer": "Monsieur Marcel",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T02:08:30.558Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "thread": {
      "id": "DgVXKOoEql8",
      "handle": "monsieur.marcel.cat",
      "author": "Monsieur Marcel",
      "date": "2026-11-29",
      "lang": "en",
      "text": "Melissa asked Marcel to clean up the kitchen…",
      "seconds": 10,
      "embedHeight": 756
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "threads-DfbnELCjhJ4",
    "name": "Ziela: superhuman reflexes, ordinary lunch problems",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.threads.com/@0xkurtverism/post/DfbnELCjhJ4",
    "source": "link-only",
    "focus": {
      "zh": "食阁里飞起一整盘饭菜，实习生靠超人般的反应一一接住。刚摆好英雄架势，自己的饮料却倒了，片尾“我很正常”的宣言又补了一层自嘲。",
      "en": "An intern catches a whole tray of flying food with superhuman reflexes in a hawker centre. Once she settles into her heroic pose, her own drink spills. A closing claim of normality adds one more self-deprecating beat."
    },
    "application": {
      "zh": "先用慢动作和旁人的反应把主角捧高，再用一杯小饮料打破姿态，让反差在同一个人物身上成立。",
      "en": "Use slow motion and onlookers to build up the hero, then let one small drink undo the pose. Keep both sides of the contrast in the same character."
    },
    "publisher": "Kurt Loy (@0xkurtverism)",
    "kind": "threads-post",
    "designer": "Kurt Loy",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T02:08:30.558Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "thread": {
      "id": "DfbnELCjhJ4",
      "handle": "0xkurtverism",
      "author": "Kurt Loy",
      "date": "2026-11-06",
      "lang": "en",
      "text": "Meet Ziela, my new intern.",
      "seconds": 27,
      "embedHeight": 674
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "x-antrofrog-948917",
    "name": "Long Day: a giraffe’s neck versus the city",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/antrofrog/status/2125956284767948917",
    "source": "link-only",
    "focus": {
      "zh": "戴眼镜、穿条纹毛衣的长颈鹿过城市里的一天，麻烦全出在脖子太长：办公室里脖子横穿整排工位去够显示器，站在公交车旁头比车顶还高；泳池里躺在充气垫上，脖子穿过一串彩色泳圈；淋浴间里和一排男人一起排队，过马路时脖子横成一道栏杆。晚上在阳台烛光约会，回家后脖子穿过整套房间，头枕在厨房一摞书上睡着。",
      "en": "A giraffe in glasses and a striped jumper gets through a city day with a neck far too long: it stretches across the office to reach his monitor, rises above the bus, threads through swim rings as he floats in the pool and becomes a barrier at a crosswalk. After a candlelit date on a balcony, his neck runs across the flat so his head can sleep on a pile of books in the kitchen."
    },
    "application": {
      "zh": "抓住一个身体特征，把它放进一天里每个普通场景",
      "en": "Take one physical trait and run it through every ordinary place in a day"
    },
    "publisher": "antrofrog (@antrofrog)",
    "kind": "social-post",
    "designer": "antrofrog",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T08:27:37.939Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125956284767948917",
      "author": "antrofrog",
      "handle": "antrofrog",
      "date": "2026-11-26",
      "lang": "en",
      "text": "Long Day",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "x-mxvdxn-120624",
    "name": "Debut at 83: a photocopy-shop owner shoots his album cover",
    "category": "practice",
    "tag": "Live-action style",
    "url": "https://x.com/mxvdxn/status/2107486727791120624",
    "source": "link-only",
    "focus": {
      "zh": "雅加达的商场里，83 岁的复印店老板请路过的女学生帮个忙：给他的出道专辑拍封面。他在街边、扶梯前摆出一本正经又僵硬的姿势；两人回到店里的电脑前看照片、听他的歌，他说自己的音乐“像 koplo 混 breakcore 和工业乐”，对话停在一句“我想当第一个听到的人”。",
      "en": "In Jakarta, an 83-year-old photocopy-shop owner asks a passing schoolgirl to shoot the cover of his debut album. He strikes stiff, deadly serious poses on the pavement and by the escalators; back at his shop computer they look through the shots and play his track, ‘like koplo mixed with breakcore and industrial’, and it ends on ‘I want to be the very first to hear it.’"
    },
    "application": {
      "zh": "让老人一本正经地做年轻人的事，僵硬的姿势本身就是笑点",
      "en": "Let an old man take a young person’s pastime completely seriously; the stiff poses carry the joke"
    },
    "publisher": "MXVDXN // DAN (@mxvdxn)",
    "kind": "social-post",
    "designer": "MXVDXN // DAN",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T08:27:37.939Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2107486727791120624",
      "author": "MXVDXN // DAN",
      "handle": "mxvdxn",
      "date": "2026-10-06",
      "lang": "en",
      "text": "At 83 years old, a Jakarta photocopy shop owner is ready for his musical debut. He recruits a passing student to photograph the album cover, striking awkward poses with the confidence of a veteran music producer.\n\nDEBUT AT 83 // AI Short Film by Dan Pradana\nKling 4.0 Flash ·…",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "x-henrydaubrez-058599",
    "name": "The Cycle: victims grow into the next bullies",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/henrydaubrez/status/2104650612009058599",
    "source": "link-only",
    "focus": {
      "zh": "黄昏的学校走廊，机位固定得像一个舞台：红头发的小男孩蹲着捡被打翻的书；背书包的少年走过，把一个黑头发小孩的书撞掉；高个的大男孩又把红发小孩按在储物柜上。每次镜头掠过柜子，年纪就互换一次，看到后来才明白：被欺负的孩子长大后成了下一轮的欺负者，循环又从头开始。",
      "en": "A school corridor at dusk, framed like a fixed stage: a red-haired boy picks up books knocked to the floor; a teenager strolls past and knocks a dark-haired boy’s books down; a tall older boy pins the red-haired kid to the lockers. Each wipe past a locker swaps who is young and who is grown, until it is clear the bullied children become the next round’s bullies, and the loop begins again."
    },
    "application": {
      "zh": "把片子做成无缝循环，让结构本身说出主题",
      "en": "Build the film as a seamless loop so the structure itself makes the point"
    },
    "publisher": "Henry Daubrez 🌸💀 (@henrydaubrez)",
    "kind": "social-post",
    "designer": "Henry Daubrez 🌸💀",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T08:27:37.939Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2104650612009058599",
      "author": "Henry Daubrez 🌸💀",
      "handle": "henrydaubrez",
      "date": "2026-09-28",
      "lang": "en",
      "text": "THE CYCLE 👊\n\nHurt people hurt people...and around we go.",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "x-kellyeld-166036",
    "name": "The Girl in The Boat: a song rowed across a quiet sea",
    "category": "practice",
    "tag": "Music video",
    "url": "https://x.com/kellyeld/status/2126319076050166036",
    "source": "link-only",
    "focus": {
      "zh": "作者给自己写的歌配的音乐短片：黑色短发、穿蓬松奶白外套的女孩划着小木船穿过灰绿色的海，经过长着一棵树的浮岛、白鲸和海龟；在水上小木屋里和白发老人喝茶，顶着风雨划船，最后船舷上立着一只瓶子，远处灯塔亮起。中间有一个镜头，把整段航程绣在一块手帕上。",
      "en": "A music video for the author’s own song: a girl with a black bob and a puffed cream coat rows a wooden boat across a grey-green sea, past a floating island, white whales and a sea turtle. She takes tea with an old man in a shack on the water, rows through wind and rain, and ends by a bottle as a lighthouse shines. One shot shows the voyage stitched on a handkerchief."
    },
    "application": {
      "zh": "同一个人物、一条船、一套色调，让一串超现实的相遇连成一段旅程",
      "en": "Keep one character, one boat and one palette so surreal encounters read as one journey"
    },
    "publisher": "Kelly Boesch🏳️‍🌈 (@kellyeld)",
    "kind": "social-post",
    "designer": "Kelly Boesch🏳️‍🌈",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T08:27:37.939Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2126319076050166036",
      "author": "Kelly Boesch🏳️‍🌈",
      "handle": "kellyeld",
      "date": "2026-11-27",
      "lang": "en",
      "text": "Another short story today made using #Seedance 2.5 in #dreamina. I love this little story and I love that I have the ability to tell them now. The song is called “The Girl in The Boat”. Lyrics by me and made using #Suno #ai #aiart #aivideo #shortstory",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "x-lordofacca-106938",
    "name": "A cone-headed creature dances ballet in the snow",
    "category": "practice",
    "tag": "Live-action style",
    "url": "https://x.com/Lordofacca/status/2083147360910106938",
    "source": "link-only",
    "focus": {
      "zh": "像一段老胶片纪录：灰白的雪原上，一个头顶尖锥、手指细长的黑色怪物独自跳舞，旋转、大跳劈叉、翻滚，动作出奇地轻盈优雅，最后又蜷成一团伏在雪地里。吓人的造型配上芭蕾，让人又发毛又想笑。",
      "en": "Like old documentary film: on a grey snowfield, a black creature with a cone for a head and long clawed fingers dances alone, spinning, leaping into splits and tumbling, surprisingly light and graceful, then folds into a crouch in the snow. A frightening design doing ballet is eerie and funny at once."
    },
    "application": {
      "zh": "让一个吓人的造型做最优雅的事，反差本身就是看点",
      "en": "Give a frightening design the most graceful thing to do; the contrast is the show"
    },
    "publisher": "LoA (@Lordofacca)",
    "kind": "social-post",
    "designer": "LoA",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T10:00:03.746Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2083147360910106938",
      "author": "LoA",
      "handle": "Lordofacca",
      "date": "2026-07-31",
      "lang": "en",
      "text": "Have a weird and wonderful day 👊",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "x-anuragteewari-249110",
    "name": "Prakash Bharati: an 80s news bulletin on today’s problems",
    "category": "practice",
    "tag": "Live-action style",
    "url": "https://x.com/anuragteewari/status/2097923791234249110",
    "source": "link-only",
    "focus": {
      "zh": "仿八十年代印度国营电视台的虚构新闻节目《प्रकाश भारती》：泛黄的录像画质、地球台标和口号“国家在看，我们也在看”，主播一本正经地播报；记者站在满是水坑的马路边采访路人，塌掉的桥旁有人骑车经过，中间还插播一条“马路伙伴”鞋子的广告，只要 311 卢比。",
      "en": "A fictional 1980s Indian state-TV bulletin, Prakash Bharati: washed-out tape, a globe ident and the slogan ‘the country is watching, so are we’. Deadpan anchors read the news, a reporter interviews passers-by beside potholes and a collapsed bridge, and an ad break sells ‘Road Companion’ shoes for ₹311."
    },
    "application": {
      "zh": "把今天的烦心事装进一档老电视节目的格式里，格式本身就是笑点",
      "en": "Put today’s everyday problems into an old TV format; the format carries the joke"
    },
    "publisher": "Anurag (@anuragteewari)",
    "kind": "social-post",
    "designer": "Anurag",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T10:00:03.746Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2097923791234249110",
      "author": "Anurag",
      "handle": "anuragteewari",
      "date": "2026-09-10",
      "lang": "en",
      "text": "Here is the first episode of my new IP series, PRAKASH BHARATI.\n\nOur first bulletin crossed 300K views on Instagram in under 12 hours.\n\nA fictional 80s-style Indian news network reporting on things that feel a little too familiar.#PrakashBharati #Satire #aifilm…",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "x-agonyframe-619743",
    "name": "ŌMONO: thirty-six small fish against one giant catch",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/Agonyframe/status/2118579430939619743",
    "source": "link-only",
    "focus": {
      "zh": "热带小岛的木栈桥上，戴泳镜的男孩一条接一条钓起小鱼，得意地数到三十六，旁边粉头发的女孩一条也没有。她咬牙死扛一根被拽弯的鱼竿，最后拉上来一条比栈桥还大的鱼，男孩捧着一桶小鱼，眼泪汪汪地说“我的……三十六条”。",
      "en": "On a wooden pier, a boy in swim goggles counts his catch up to thirty-six small fish while the pink-haired girl beside him has none. She hangs on to a rod bent double and hauls up a fish bigger than the pier, leaving him tearfully holding his bucket: ‘my… thirty-six.’"
    },
    "application": {
      "zh": "让两个角色比同一件事，用一个夸张的反转收尾",
      "en": "Set two characters competing at the same thing and end on one outsized reversal"
    },
    "publisher": "Agony (@Agonyframe)",
    "kind": "social-post",
    "designer": "Agony",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T10:00:03.746Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118579430939619743",
      "author": "Agony",
      "handle": "Agonyframe",
      "date": "2026-11-06",
      "lang": "en",
      "text": "ŌMONO a short animation movie \n\nIt’s our brand new style, extremely happy with this short movie, enjoy it guys!\nWe are gonna do more animation with this style with @KodogaAnimation \n\nFeel free to check our other work: https://t.co/gGA9OxaeKg 🐟",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "x-haileyailabs-007302",
    "name": "The Girl Who Stole the Sun",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/HaileyAILabs/status/2126887400656007302",
    "source": "link-only",
    "focus": {
      "zh": "纸上画的剪纸小女孩嫌太阳太热，把画里的太阳撕了下来，太阳滚出纸面，掉到真实的书桌上。她追着这团发光的纸太阳穿过夜色和树林，在下雨的窗边把它抱在怀里；最后那只握铅笔的手在桌上给她画出几朵花，窗外的雨天里挂着那轮太阳。",
      "en": "A paper-cut girl in a drawing finds the sun too hot, tears it off the page, and it rolls out onto a real desk. She chases the glowing paper sun through night and woods and hugs it by a rainy window; in the end the hand holding the pencil draws her some flowers while the sun hangs over the rain outside."
    },
    "application": {
      "zh": "让画里的角色和画画的那只手同处一个画面，打破纸面的边界",
      "en": "Put the drawn character and the hand drawing it in one frame, and let things cross the edge of the page"
    },
    "publisher": "Hailey (@HaileyAILabs)",
    "kind": "social-post",
    "designer": "Hailey",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T10:00:03.746Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2126887400656007302",
      "author": "Hailey",
      "handle": "HaileyAILabs",
      "date": "2026-11-29",
      "lang": "zh",
      "text": "用 AI 把一个脑洞做成了动画：《偷太阳的女孩》☀️\n\n画里的小女孩嫌太阳太热，直接把太阳撕了下来，结果太阳竟然滚进了现实世界……\n\n这次尝试了真人实拍与二维剪纸动画融合的风格。\n\n很喜欢这种不遵循现实物理规则、有点离奇又有点治愈的艺术表达。\n\nAI… https://t.co/2TGt0Dhsh8",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "x-jaiostds-550873",
    "name": "What’s the Job? A man waits to be told his work",
    "category": "practice",
    "tag": "Live-action style",
    "url": "https://x.com/jaiostds/status/2115146370713550873",
    "source": "link-only",
    "focus": {
      "zh": "复古色调的官僚寓言：穿灰西装的男人从办公桌前、荒原上的一扇木门、坐满人的大厅，一路走到夜里的树林，和长胡子的老人蹲着交谈，想找人告诉他自己的工作是什么；最后他独自坐在夕阳下的草原上。作者的话就是题眼：没人会告诉你你的工作是什么，直到你自己决定。",
      "en": "A retro-toned bureaucratic fable: a man in a grey suit goes from an office desk to a wooden door on open grassland, a packed hall and a night wood where he crouches beside a bearded old man, looking for someone to tell him his job, and ends alone in a field at sunset. As the author puts it: nobody tells you your job until you decide."
    },
    "application": {
      "zh": "用一连串互不相干的场景追问一个问题，结尾把答案交还给主人公",
      "en": "Walk one question through a chain of unrelated places and hand the answer back to the hero"
    },
    "publisher": "Jaiostudios (@jaiostds)",
    "kind": "social-post",
    "designer": "Jaiostudios",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T10:00:03.746Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2115146370713550873",
      "author": "Jaiostudios",
      "handle": "jaiostds",
      "date": "2026-10-27",
      "lang": "en",
      "text": "What's the Job | AAIFF Best Visual Award\n\n50.000 $ prize at Astana AI Film festival, they'll go straight into my next project.\n\nNobody's going to tell you what your job is. Not until you decide.\n\nWritten & directed by Jacopo Zanetti",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "x-artedeingenio-000564",
    "name": "The Little Cloud Mender",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/Artedeingenio/status/2125971760504000564",
    "source": "link-only",
    "focus": {
      "zh": "戴大圆护目镜、红头巾的小女孩看见天上一朵云裂了道口子，正往下漏雨。她在阁楼里把缝纫机改成带拼布翅膀的飞行器，飞到屋顶上空，用一大轴黄线把云缝好；补好的云在她头顶笑起来，她驾着缝纫机飞过一片红屋顶的小镇。",
      "en": "A girl in big round goggles and a red headscarf spots a cloud with a crack in it, leaking rain. In the attic she turns a sewing machine into a flying machine with patchwork wings, flies above the roofs and stitches the cloud shut with a spool of yellow thread; the mended cloud smiles and she flies on over a town of red roofs."
    },
    "application": {
      "zh": "把天上的事当成家里的小修小补来办，一个动作就讲清楚故事",
      "en": "Treat a problem in the sky like a household repair; one action tells the whole story"
    },
    "publisher": "OscarAI (@Artedeingenio)",
    "kind": "social-post",
    "designer": "OscarAI",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T10:00:03.746Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125971760504000564",
      "author": "OscarAI",
      "handle": "Artedeingenio",
      "date": "2026-11-26",
      "lang": "en",
      "text": "The Little Cloud Mender\n\nA Whimsical Handcrafted Animated Short Film",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "x-seiiiiiiiiiiru-880697",
    "name": "Let’s repaint the world",
    "category": "practice",
    "tag": "Live-action style",
    "url": "https://x.com/seiiiiiiiiiiru/status/2084250412836880697",
    "source": "link-only",
    "focus": {
      "zh": "第一人称走在晴天的城市街道上：手指一碰，靠墙的自行车被描成彩色蜡笔线稿，盆栽小苗长高后也变成手绘；双手一推，彩色粉笔漩涡铺满路面、爬上楼墙；双手一合，街道瞬间复原，只剩一只手绘蝴蝶停在指尖。",
      "en": "Walking a sunny city street in first person, a fingertip turns a parked bicycle into a coloured crayon drawing and a potted seedling grows and turns hand-drawn too; the hands push out and chalk swirls cover the road and climb the walls; they clap together, the street snaps back, and one drawn butterfly lands on a fingertip."
    },
    "application": {
      "zh": "一个手势把现实画成蜡笔画，再一个手势还原，留下一处痕迹",
      "en": "One gesture redraws reality in crayon, another undoes it and leaves one trace behind"
    },
    "publisher": "SEIIIRU😈AIを使う映像クリエイター (@seiiiiiiiiiiru)",
    "kind": "social-post",
    "designer": "SEIIIRU😈AIを使う映像クリエイター",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T10:32:56.105Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2084250412836880697",
      "author": "SEIIIRU😈AIを使う映像クリエイター",
      "handle": "seiiiiiiiiiiru",
      "date": "2026-08-03",
      "lang": "en",
      "text": "Let's repaint the world🎨#AIanimation #AIVFX https://t.co/BRwXFwX3ia",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "dada-montreal",
    "name": "DADA",
    "category": "landing",
    "tag": "Creative",
    "url": "https://dada-montreal.ca/",
    "source": "link-only",
    "focus": {
      "zh": "首屏：黑白混凝土建筑摄影上，绿色和洋红方块各放一个楔形衬线字母，D 横躺、A 直立，D-A-D-A 沿对角线逐格下行出画；右上角衬线导航，「Billets」是紫色锯齿边的黄色票签 → 第二屏：方块走完，接主要合作伙伴 BARIL，大号衬线「De retour en 2027」「4415 St-Antoine O.」，细线分隔 → 第三屏：深灰底上蓝色与珊瑚红色块交叠，「DADA c'est quoi ?」和三行衬线宣言「Une expérience à habiter.」",
      "en": "Screen 1: over black-and-white photos of concrete architecture, green and magenta tiles each hold one wedge-serif letter, the D lying on its side and the A upright, and D-A-D-A steps down diagonally out of frame; serif nav top right, with 'Billets' as a yellow ticket label with a violet zigzag edge → Screen 2: the tiles end, then partner BARIL and big serif 'De retour en 2027' and '4415 St-Antoine O.' between hairline rules → Screen 3: overlapping blue and coral blocks on dark grey, 'DADA c'est quoi ?' and a three-line serif manifesto, 'Une expérience à habiter.'"
    },
    "application": {
      "zh": "活动/展览首屏：把字标拆成沿对角线下行的彩色方块，压在建筑摄影上",
      "en": "Event or exhibition heroes: a wordmark split into colour tiles stepping diagonally over architectural photography"
    },
    "publisher": "DADA",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T10:32:56.230Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/dada-2026/"
  },
  {
    "id": "bilibili-BV19iLv6bEKh",
    "name": "Forever World: when nobody can die",
    "category": "practice",
    "tag": "Animation",
    "ai": true,
    "url": "https://www.bilibili.com/video/BV19iLv6bEKh/",
    "source": "link-only",
    "focus": {
      "zh": "《永生世界》的片名就是设定：全世界的人都不会死了。画面里是层层叠叠望不到顶的城市、挤满职员的大公司“万事通”和冒着绿烟的工厂；暗巷里一个人说“如果你们想再揍我一顿的话”——死不了，挨打也就没有尽头。漫画风的人物从头到尾长相一致。",
      "en": "The title is the premise: nobody in the world can die any more. The frames show a city stacked out of sight, a megacorp called Wanshitong packed with staff and a factory venting green smoke; in a back alley a man says “if you want to beat me up again”. When no one can die, a beating never has to end. The comic-style characters keep the same faces throughout."
    },
    "application": {
      "zh": "把一个美好的愿望推到极端，再从电梯、工位、挨打这些日常细节里找它的代价。",
      "en": "Push a wish to its extreme, then find its cost in everyday details: a lift, a desk, a beating."
    },
    "publisher": "胡搞瞎搞MessAround",
    "kind": "platform-video",
    "designer": "胡搞瞎搞MessAround",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T12:00:00.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "bilibili",
      "id": "BV19iLv6bEKh",
      "channel": "胡搞瞎搞MessAround",
      "channelUrl": "https://space.bilibili.com/80230166",
      "date": "2026-05-22",
      "seconds": 415,
      "poster": {
        "url": "https://i0.hdslb.com/bfs/archive/72fa2be708c48ca3e74b471c4ad0b4504268721e.jpg@640w_360h_1c.webp",
        "width": 640,
        "height": 360
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "bilibili-BV1KTwCzsEqR",
    "name": "One in Billions: a feeling dad, a reasoning daughter",
    "category": "practice",
    "tag": "Animation",
    "ai": true,
    "url": "https://www.bilibili.com/video/BV1KTwCzsEqR/",
    "source": "link-only",
    "focus": {
      "zh": "黏土质感的父女在帐篷里过夜：爸爸讲露营的浪漫，女儿一本正经地用原始人怕黑、催产素这类科学解释接话，画面跟着跳到篝火边的原始人和星空里相撞的天体，最后落在片名《几十亿分之一》上。",
      "en": "A clay-look father and daughter spend the night in a tent. He talks up the romance of camping; she answers, deadpan, with science about early humans fearing the dark and about oxytocin, and the film cuts to a cave-man campfire and colliding planets before landing on the title, “one in billions”."
    },
    "application": {
      "zh": "让一对性格相反的人物把同一件事讲两遍：一个讲感受，一个讲原理，温度落在两人之间。",
      "en": "Tell one moment twice through opposite characters, one by feeling and one by reasoning, and let the warmth sit between them."
    },
    "publisher": "拓星研究所",
    "kind": "platform-video",
    "designer": "拓星研究所",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T12:00:00.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "bilibili",
      "id": "BV1KTwCzsEqR",
      "channel": "拓星研究所",
      "channelUrl": "https://space.bilibili.com/10465620",
      "date": "2026-03-19",
      "seconds": 356,
      "poster": {
        "url": "https://i0.hdslb.com/bfs/archive/02af70de20342e3025b419d3e04c87be7b859522.jpg@640w_360h_1c.webp",
        "width": 640,
        "height": 360
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "bilibili-BV1grgf61Ejx",
    "name": "Little Meng: the goddess of forgetting retires",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.bilibili.com/video/BV1grgf61Ejx/",
    "source": "link-only",
    "focus": {
      "zh": "《小孟来了》：管遗忘的孟婆要退休了，年轻的小孟来接班。冥界像一间档案柜林立的普通办公室，一个年轻人在病床边和家人告别；简介说小孟以为孟婆只负责让人忘记，后来才明白有些人得先好好告别。结尾老孟婆的嘱托却是：“帮我把电脑上的浏览记录删掉。”",
      "en": "Meng Po, the goddess who makes the dead forget, is retiring, and young Xiao Meng takes over. The underworld is an ordinary office lined with filing cabinets, and a young man says goodbye to his family from a hospital bed. The description says Xiao Meng thought the job was only about forgetting, then learned some people must first say a proper goodbye. Old Meng Po's last request: “delete the browsing history on my computer.”"
    },
    "application": {
      "zh": "把神话角色放进上班族的日常（交接、档案、电脑），庄重和好笑可以在一句台词里切换。",
      "en": "Drop a mythic figure into office routine (a handover, files, a computer) so one line can switch from solemn to funny."
    },
    "publisher": "艺类分子",
    "kind": "platform-video",
    "designer": "艺类分子",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T12:00:00.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "bilibili",
      "id": "BV1grgf61Ejx",
      "channel": "艺类分子",
      "channelUrl": "https://space.bilibili.com/3707001943100300",
      "date": "2026-07-27",
      "seconds": 386,
      "poster": {
        "url": "https://i2.hdslb.com/bfs/archive/d74c0025ee93641c533fafdd64f0ad00164a6c95.jpg@640w_480h_1c.webp",
        "width": 640,
        "height": 480
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "douyin-7636435487360634483",
    "name": "Lu You and his cat: a Song poet stays in",
    "category": "practice",
    "tag": "Animation",
    "ai": true,
    "url": "https://www.douyin.com/video/7636435487360634483",
    "source": "link-only",
    "focus": {
      "zh": "《南宋第一猫奴》：水墨风的陆游带着书童去集市买回一只黑白猫，喂它、给它起名，雪后的田埂上一人一童一猫回家，最后落在“铁马冰河入梦来”。简介点出笑点：同题两首诗里，这句之前那首写的是“溪柴火软蛮毡暖，我与狸奴不出门”。",
      "en": "In ink-wash style, the poet Lu You and a young servant buy a black-and-white cat at the market, feed it and name it, and walk home along snowy field paths, ending on his famous line about armoured horses and frozen rivers in his dreams. The description supplies the joke: the companion poem written just before it says he and his cat would not leave the house."
    },
    "application": {
      "zh": "在人人会背的名句旁边，找一句没人注意的，把历史人物写成可亲的普通人。",
      "en": "Beside a line everyone knows, find the one nobody notices, and make the historical figure an ordinary, likeable person."
    },
    "publisher": "寥若ˇ晨星",
    "kind": "platform-video",
    "designer": "寥若ˇ晨星",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T12:00:00.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "douyin",
      "id": "7636435487360634483",
      "channel": "寥若ˇ晨星",
      "channelUrl": "https://www.douyin.com/user/MS4wLjABAAAAIiHECadgxOjfR_YKK3vR1Q8NoadoJ_bnngKL7DiPxbo",
      "date": "2026-05-06",
      "seconds": 146
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "bilibili-BV1kBNm6nEVG",
    "name": "Odd Pet Shop: the takoyaki octopus fears the menu",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.bilibili.com/video/BV1kBNm6nEVG/",
    "source": "link-only",
    "focus": {
      "zh": "《神奇异宠店》上新：店里的“宠物”全是食物成了精——虾仁做身子的鸡、章鱼小丸子长出八条腿、草莓河马和草莓犀牛、烤串孔雀。顾客边逛边逗，转头就举着烤串干杯，章鱼小丸子哭着问：我会不会也被你们吃掉？",
      "en": "New arrivals at the Odd Pet Shop are all food come to life: a chicken made of shrimp, a takoyaki ball with octopus legs, strawberry hippos and rhinos, a skewer peacock. Customers coo over them, then raise skewers in a toast, and the takoyaki asks in tears whether it will be eaten too."
    },
    "application": {
      "zh": "把两个毫不相干的类别（宠物和小吃）硬拼在一起，笑点自己就出来了；结尾让角色意识到这层关系。",
      "en": "Force two unrelated categories together (pets and snacks) and the joke writes itself; end with a character realising what that means."
    },
    "publisher": "怪老板日记",
    "kind": "platform-video",
    "designer": "怪老板日记",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T12:00:00.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "bilibili",
      "id": "BV1kBNm6nEVG",
      "channel": "怪老板日记",
      "channelUrl": "https://space.bilibili.com/3546752661588376",
      "date": "2026-07-13",
      "seconds": 62,
      "poster": {
        "url": "https://i2.hdslb.com/bfs/archive/8c0cc13c56bb68f0a6321398142a47447b2431f3.jpg@640w_360h_1c.webp",
        "width": 640,
        "height": 360
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "vimeo-1249430057",
    "name": "Mateo & Pip: the lost boy on the poster",
    "category": "practice",
    "tag": "Animation",
    "ai": true,
    "url": "https://vimeo.com/1249430057",
    "source": "link-only",
    "focus": {
      "zh": "无对白。流落街头的男孩抱着兔子玩偶，被一只边境牧羊犬领着走过地中海小城：杂货店给吃的、巷子里有水、广场上有人注意到他。直到他在栏杆上看到一张写着 MISSING 的寻人启事，上面是他自己的脸。",
      "en": "Wordless. A boy sleeping rough with a toy rabbit is led through a Mediterranean town by a border collie: food from a grocer, water in an alley, a glance from the playground. Then, on a railing, he finds a MISSING poster with his own face on it."
    },
    "application": {
      "zh": "把转折藏在一个道具里：一张寻人启事就把“被遗忘”翻成“一直有人在找”，不用一句台词。",
      "en": "Hide the turn in one prop: a missing-person poster flips “forgotten” into “someone has been looking”, with no dialogue."
    },
    "publisher": "ARCANEWIZ | DANIEL ATZIL",
    "kind": "platform-video",
    "designer": "Daniel Atzil",
    "checkedAt": "2026-11-30",
    "addedAt": "2026-11-30T12:00:00.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "vimeo",
      "id": "1249430057",
      "channel": "ARCANEWIZ | DANIEL ATZIL",
      "channelUrl": "https://vimeo.com/arcanewiz",
      "date": "2026-11-23",
      "seconds": 83,
      "poster": {
        "url": "https://i.vimeocdn.com/video/2229795973-24a0660691f720d946ef2f1bd72ab8c13570bcec8bdb375e4b36ac7c7b9e555b-d_640?region=us",
        "width": 640,
        "height": 357
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "x-japan_nobunaga-559624",
    "name": "My Dad Hated Getting Wet",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/japan_nobunaga/status/2126427090677559624",
    "source": "link-only",
    "focus": {
      "zh": "父亲声称讨厌被淋湿，总穿着黄雨衣、撑着破了洞的伞守在女儿的泳池边；从童年到婚礼再到她成为母亲，结尾她也穿上同样的雨衣、撑起破伞，陪着自己的孩子。",
      "en": "A father who claims to hate getting wet stands by his daughter's pool in a yellow raincoat under an umbrella with a hole in it, from her childhood through her wedding to her own motherhood, and at the end she wears the same raincoat and holds the same holed umbrella beside her child."
    },
    "application": {
      "zh": "用一个反复出现的道具讲述跨越一生、代代相传的爱",
      "en": "A recurring prop that carries a lifetime of love across generations"
    },
    "publisher": "NOBUNAGA🇯🇵🏯 (@japan_nobunaga)",
    "kind": "social-post",
    "designer": "NOBUNAGA🇯🇵🏯",
    "checkedAt": "2026-12-01",
    "addedAt": "2026-12-01T01:01:18.746Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2126427090677559624",
      "author": "NOBUNAGA🇯🇵🏯",
      "handle": "japan_nobunaga",
      "date": "2026-11-27",
      "lang": "en",
      "text": "My dad hated getting wet.\n\nThat's what he let me believe.",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "x-chetaslua-954771",
    "name": "A penguin chick and a fallen star, made by AI in Blender",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/chetaslua/status/2127470136512954771",
    "source": "link-only",
    "focus": {
      "zh": "一只毛茸茸的小企鹅独自站在夜里的暴风雪中，远处雪地里亮起一点光：是一颗落下的橙色星星。它走过去、低头看着星星、垂下眼睛，最后捧起发光的星星，极光在天上亮起，它背着身朝远处走去，画面淡出。这不是视频生成模型直接出的画面：作者说是由一个 AI 模型（作者称之为 Opus 5.6/Next）操作 Blender 搭场景、做角色和渲染的，皮毛、飞雪和暖光都是三维渲染出来的。",
      "en": "A fluffy penguin chick stands alone in a night blizzard until a light appears in the snow: a fallen orange star. It walks over, stares at it, lowers its eyes, then picks up the glowing star as an aurora lights the sky, and walks off into the distance before the fade. These are not frames from a video generation model: the author says an AI model (the author calls it Opus 5.6/Next) operated Blender to build the scene and character and render it, so the fur, blowing snow and warm glow are 3D renders."
    },
    "application": {
      "zh": "一颗会发光的星星就是全片唯一的暖色，孤独和温暖靠它一个道具讲完",
      "en": "The glowing star is the only warm colour in the film, so one prop carries both the loneliness and the comfort"
    },
    "publisher": "Chetaslua (@chetaslua)",
    "kind": "social-post",
    "designer": "Chetaslua",
    "checkedAt": "2026-12-01",
    "addedAt": "2026-12-01T05:49:56.365Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2127470136512954771",
      "author": "Chetaslua",
      "handle": "chetaslua",
      "date": "2026-11-30",
      "lang": "en",
      "text": "Opus 5.6/Next, using Blender. \n\nIt's over for video/image gen models.",
      "hasMedia": true
    },
    "ai": true
  },
  {
    "id": "bilibili-BV1a3th65EQb",
    "name": "Sisyphus's boulder hatches Sun Wukong",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.bilibili.com/video/BV1a3th65EQb/",
    "source": "link-only",
    "focus": {
      "zh": "西西弗斯推了一辈子的石头，竟是孙悟空要蹦出来的那块。山洞里的猴子和他互相吐槽（“你也好意思说我”），唐僧赶来自报家门，金甲悟空站在他身边；夕阳下他笑着说“所以更得试试”，最后又是一个人。两个神话里的石头，被一句话接上了。",
      "en": "The boulder Sisyphus pushes for eternity turns out to be the stone Sun Wukong is waiting to burst from. A monkey in a cave trades jabs with him (“You're one to talk”), Tang Sanzang arrives to introduce himself, Wukong appears in golden armour at his side; at sunset Sisyphus smiles, “all the more reason to try”, and ends alone again. Two myths' stones, joined in one line."
    },
    "application": {
      "zh": "找两个故事里同一样东西（一块石头），把它们接成一个新故事。",
      "en": "Find the same object in two old stories (a stone) and splice them into a new one."
    },
    "publisher": "张拉灯",
    "kind": "platform-video",
    "designer": "张拉灯",
    "checkedAt": "2026-12-01",
    "addedAt": "2026-12-01T10:00:00.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "bilibili",
      "id": "BV1a3th65EQb",
      "channel": "张拉灯",
      "channelUrl": "https://space.bilibili.com/38823497",
      "date": "2026-08-31",
      "seconds": 295,
      "poster": {
        "url": "https://i0.hdslb.com/bfs/archive/f6deea4b2be71c9cb7bba80264abcaed8b33c318.jpg@640w_360h_1c.webp",
        "width": 640,
        "height": 360
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "bilibili-BV1fZJ26mEiY",
    "name": "Physicists play hide-and-seek in units",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.bilibili.com/video/BV1fZJ26mEiY/",
    "source": "link-only",
    "focus": {
      "zh": "一群物理学家在花园里玩捉迷藏，爱因斯坦当鬼。伏特和安培抱在一起躲：“我俩就是伏特除以安培”——被抓到时成了欧姆；牛顿乘米，“所以我现在是焦耳了”。最后一个人说“我不在这里”，旁边有只箱子——薛定谔的箱子。每一次被抓都是一个单位换算的谐音梗。",
      "en": "Physicists play hide-and-seek in a garden with Einstein as seeker. Volta and Ampère hide in a hug, “we are volts divided by amperes”, so the catch is Ohm; newton times metre, “so now I'm a Joule”. Last, a man says “I'm not here” beside a box: Schrödinger's. Every catch is a unit-conversion pun."
    },
    "application": {
      "zh": "把课本里的公式当成游戏规则，知识本身就是笑点。",
      "en": "Use textbook formulas as the rules of a game; the knowledge itself is the punchline."
    },
    "publisher": "言吾言_",
    "kind": "platform-video",
    "designer": "言吾言_",
    "checkedAt": "2026-12-01",
    "addedAt": "2026-12-01T10:00:01.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "bilibili",
      "id": "BV1fZJ26mEiY",
      "channel": "言吾言_",
      "channelUrl": "https://space.bilibili.com/1157901692",
      "date": "2026-10-15",
      "seconds": 138,
      "poster": {
        "url": "https://i2.hdslb.com/bfs/archive/64a0dad83048850dfbf41640201ebf85c2e5b6af.jpg@640w_360h_1c.webp",
        "width": 640,
        "height": 360
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "bilibili-BV1VKwSzJEhC",
    "name": "Heaven Affairs Office: leave to see her wed",
    "category": "practice",
    "tag": "Animation",
    "ai": true,
    "url": "https://www.bilibili.com/video/BV1VKwSzJEhC/",
    "source": "link-only",
    "focus": {
      "zh": "《天堂办事处》是专管人死后事务的办公室。一位戴眼镜的爸爸坐着天梯下凡请假，去参加女儿的婚礼：从广州骑楼街的童年、天台上问“哪颗星星是妈妈”，到婚礼上他头顶光环说“我该走了，小公主，祝你新婚快乐”。粤语对白，作者说放进了自己对这座城市和对女儿的感情。",
      "en": "Heaven Affairs Office handles business after death. A bespectacled dad rides the sky elevator down on leave for his daughter's wedding: from a childhood in Guangzhou's arcade streets and a rooftop question, “which star is Mommy?”, to the banquet where, halo on, he says “I have to go now, my little princess.” In Cantonese; the author says it carries his city and his love for his daughter."
    },
    "application": {
      "zh": "给死亡安排一个办公室和请假条，悲伤就能讲得温柔又好笑。",
      "en": "Give death an office and a leave slip, and grief can be told gently and with a smile."
    },
    "publisher": "柔树特效",
    "kind": "platform-video",
    "designer": "柔树特效",
    "checkedAt": "2026-12-01",
    "addedAt": "2026-12-01T10:00:02.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "bilibili",
      "id": "BV1VKwSzJEhC",
      "channel": "柔树特效",
      "channelUrl": "https://space.bilibili.com/19644135",
      "date": "2026-03-17",
      "seconds": 459,
      "poster": {
        "url": "https://i0.hdslb.com/bfs/archive/15d5cfc419bb1df8466c82cc05bb2f12e0c55ffb.jpg@640w_360h_1c.webp",
        "width": 640,
        "height": 360
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "bilibili-BV1CTApzoEVd",
    "name": "Centenarian Kindergarten: a care-home breakout",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.bilibili.com/video/BV1CTApzoEVd/",
    "source": "link-only",
    "focus": {
      "zh": "《百岁幼儿园》：养老院由幼儿园改造，白色机器人护工给老人打“今日多巴胺评分”，个人档案上写着“亲情体验卡”“明日可用时长”。老人们被放进海洋球池——“他们只是被改造过的幼儿园”。于是这群百岁老人开始越狱。片尾一张字卡：中国60岁以上人口3.5亿，其中独居老人约1.2亿。",
      "en": "Centenarian Kindergarten: a kindergarten converted into a care home, where white robot carers give residents a daily “dopamine score” and files list “family-visit cards” and “screen time for tomorrow”. The old are put in a ball pit, “just a retrofitted kindergarten”. So the centenarians plan a breakout. A closing card: 350 million people over 60 in China, about 120 million living alone."
    },
    "application": {
      "zh": "把“为你好”的系统推到荒诞，让观众自己看出它哪里不对。",
      "en": "Push a system built ‘for your own good’ to absurdity and let viewers see what is wrong with it."
    },
    "publisher": "2xLabs",
    "kind": "platform-video",
    "designer": "2xLabs",
    "checkedAt": "2026-12-01",
    "addedAt": "2026-12-01T10:00:03.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "bilibili",
      "id": "BV1CTApzoEVd",
      "channel": "2xLabs",
      "channelUrl": "https://space.bilibili.com/393130760",
      "date": "2026-03-20",
      "seconds": 486,
      "poster": {
        "url": "https://i2.hdslb.com/bfs/archive/4518cb378e0c6e2bfbc83e83be2f95bf3e1e4cb1.jpg@640w_360h_1c.webp",
        "width": 640,
        "height": 360
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "bilibili-BV1yxr9B8EjY",
    "name": "Night Watchman's Lullaby: who answers at night",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.bilibili.com/video/BV1yxr9B8EjY/",
    "source": "link-only",
    "focus": {
      "zh": "《守夜人与摇篮曲》：一个上了年纪的保安在岗亭里一边啃馒头，一边对手机里的“小爱老师”说话；另一头，一位抱着孩子的年轻母亲在挤满工位的厂房里通宵做标注——屏幕提示“标注员手动回复语料”。他收到的安慰，原来是另一个睡不够的人一字一字打的。最后裂屏上亮起“生命本身就是答案”。",
      "en": "Night Watchman's Lullaby: an older security guard eats a steamed bun in his booth and talks to “Teacher Xiao’ai” on his phone. Elsewhere a young mother, baby on her lap, labels data all night in a packed warehouse; the screen reads “annotator replies manually”. His comfort is typed word by word by another person short of sleep. His cracked screen ends on “life itself is the answer”."
    },
    "application": {
      "zh": "把“机器在陪你”翻过来：屏幕那头其实也是一个人。",
      "en": "Flip ‘the machine keeps you company’: there is a person on the other side of the screen too."
    },
    "publisher": "疯四娘",
    "kind": "platform-video",
    "designer": "疯四娘",
    "checkedAt": "2026-12-01",
    "addedAt": "2026-12-01T10:00:04.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "bilibili",
      "id": "BV1yxr9B8EjY",
      "channel": "疯四娘",
      "channelUrl": "https://space.bilibili.com/8600611",
      "date": "2026-01-17",
      "seconds": 472,
      "poster": {
        "url": "https://i0.hdslb.com/bfs/archive/ac3ffee2f3eadf8208f6e6007c7cad7f95e92bb4.jpg@640w_360h_1c.webp",
        "width": 640,
        "height": 360
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "bilibili-BV1tFApzYEPb",
    "name": "Paper Phone: a call to grandma",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://www.bilibili.com/video/BV1tFApzYEPb/",
    "source": "link-only",
    "focus": {
      "zh": "《纸手机》：一个连“去世”是什么都不懂的男孩，攥着攒下的15块钱去纸扎店，要买一部“纸手机”烧给带大他的奶奶。老板随手画了一个打发他，知道真相后追出去，给了他一部真正的纸手机。片尾男孩坐在车里捧着它，字幕是“我会思念你”。",
      "en": "Paper Phone: a boy who does not yet know what dying means takes the 15 yuan he saved to a paper-offerings shop to buy a “paper phone” to burn for the grandmother who raised him. The owner fobs him off with a drawing, then learns why and runs after him with a real one. The boy ends in a car holding it, and the subtitle reads “I will miss you”."
    },
    "application": {
      "zh": "用一个孩子能理解的物件去讲他还不懂的告别。",
      "en": "Tell a goodbye a child cannot yet understand through an object he can."
    },
    "publisher": "WAI-你听",
    "kind": "platform-video",
    "designer": "WAI-你听",
    "checkedAt": "2026-12-01",
    "addedAt": "2026-12-01T10:00:05.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "bilibili",
      "id": "BV1tFApzYEPb",
      "channel": "WAI-你听",
      "channelUrl": "https://space.bilibili.com/312741666",
      "date": "2026-03-20",
      "seconds": 301,
      "poster": {
        "url": "https://i2.hdslb.com/bfs/archive/14195a512da4d1b75d6b976b5c80efe93ac53e99.jpg@640w_360h_1c.webp",
        "width": 640,
        "height": 360
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "vimeo-1179385160",
    "name": "All swipe. No fight: the Astro Ninja team",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://vimeo.com/1179385160",
    "source": "link-only",
    "focus": {
      "zh": "一部假的六十年代特摄片预告：“太空忍者调查队”要拯救银河，冰洞、毛线丛林、金属巨龙轮番登场——可队员们一直在低头刷手机，连被怪兽爪子围住时也在滑屏。结尾一个红衣忍者捧着一只拿花的仓鼠。作者说这是一部关于注意力和无限滚动的预告片恶搞。",
      "en": "A mock 1960s tokusatsu trailer: the Astro Ninja Investigation Team sets out to save the galaxy through ice caves, a yarn jungle and a metal dragon, but the members keep scrolling their phones, even with monster claws closing in. It ends on a red ninja holding a hamster with a bunch of flowers. The author calls it a trailer parody about attention and the infinite scroll."
    },
    "application": {
      "zh": "用一种复古的类型片外壳，讲一个今天的毛病。",
      "en": "Wrap a present-day habit in a retro genre shell."
    },
    "publisher": "Danny Sangra",
    "kind": "platform-video",
    "designer": "Danny Sangra",
    "checkedAt": "2026-12-01",
    "addedAt": "2026-12-01T10:00:00.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "vimeo",
      "id": "1179385160",
      "channel": "Danny Sangra",
      "channelUrl": "https://vimeo.com/dannysangra",
      "date": "2026-04-01",
      "seconds": 77,
      "poster": {
        "url": "https://i.vimeocdn.com/video/2141218494-7ac7a290daef85fd5864a9ee2283fb2cea94073e7ab4644b023a5b3da64f6092-d_640?region=us",
        "width": 640,
        "height": 360
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "vimeo-1148656480",
    "name": "The Giant Search: across São Paulo",
    "category": "practice",
    "tag": "Live-action style",
    "ai": true,
    "url": "https://vimeo.com/1148656480",
    "source": "link-only",
    "focus": {
      "zh": "一个穿酒红色连帽衫的巨人走过圣保罗：把车流里的汽车像玩具一样拿起、坐在圣保罗美术馆的红色支架上、端详一整面墙的涂鸦，擦窗工人和路人抬头看他。最后他俯身贴近一扇公寓窗户，屋里站着一个穿同样连帽衫的普通年轻人，寻找到此为止。",
      "en": "A giant in a maroon hoodie crosses São Paulo: he lifts cars out of traffic like toys, sits on the red frame of the MASP museum and studies a mural the height of a tower while a window cleaner and passers-by look up. At last he leans to an apartment window; inside stands an ordinary young man in the same hoodie, and the search ends."
    },
    "application": {
      "zh": "把城市缩成巨人手里的尺寸，让熟悉的街景重新变得陌生。",
      "en": "Shrink a city to a giant's scale and familiar streets turn strange again."
    },
    "publisher": "MAGU",
    "kind": "platform-video",
    "designer": "MAGU",
    "checkedAt": "2026-12-01",
    "addedAt": "2026-12-01T10:00:00.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "vimeo",
      "id": "1148656480",
      "channel": "MAGU",
      "channelUrl": "https://vimeo.com/magudirectors",
      "date": "2025-12-22",
      "seconds": 73,
      "poster": {
        "url": "https://i.vimeocdn.com/video/2098935234-47e167386f1236c800dd3caf9484d0453cd4c4befcf1a09ab069f7125534a2c7-d_640?region=us",
        "width": 640,
        "height": 360
      }
    },
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "kometatype",
    "name": "KOMETA",
    "category": "landing",
    "tag": "Creative",
    "url": "https://kometatype.com/",
    "source": "link-only",
    "focus": {
      "zh": "「KOMETA」与一句「We make fonts that AI couldn't invent. Singular. Expressive. Human.」→ 两幅斜阳下的印刷品照片：Attila 字重样张与橙红海报 → 灰字标签「KOMETA  Attila  1.3 Update」引出新版说明 →「KOMETA Retail Collection.」两张大字样张卡，卡下小号「Buy from €80」。",
      "en": "'KOMETA' and one line, 'We make fonts that AI couldn't invent. Singular. Expressive. Human.' → two photographs of print in raking sunlight: an Attila weight specimen and an orange poster → grey tabs 'KOMETA  Attila  1.3 Update' introduce the release → 'KOMETA Retail Collection.' with two big specimen cards, each with a small 'Buy from €80'."
    },
    "application": {
      "zh": "字体铸造厂官网、字体发布页、以印刷实物展示产品",
      "en": "Type foundry sites, font release pages, showing a product through print"
    },
    "publisher": "KOMETA",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/kometa-typefaces/"
  },
  {
    "id": "hemstacks-antikythera",
    "name": "Hemispherical Stacks",
    "category": "landing",
    "tag": "Knowledge",
    "url": "https://hemstacks.antikythera.org/",
    "source": "link-only",
    "focus": {
      "zh": "左上固定黑卡：「antikythera journal / HEMISPHERICAL STACKS」、DOI 与「More Info」→ 全屏模糊三维城市，中部衬线摘要，右侧等宽作者 × 篇名索引只亮一行（「IRIS CARVER — THE TELOS PROJECT」）→ 每滚一步亮起下一行，整屏换成紫色、玫红色的另一座场景 → 底部箭头与「START READING」。",
      "en": "A black card fixed top left: 'antikythera journal / HEMISPHERICAL STACKS', a DOI and 'More Info' → a full-screen blurred 3D city, a serif excerpt in the middle and a mono author × title index on the right with one row lit ('IRIS CARVER — THE TELOS PROJECT') → each scroll step lights the next row and swaps the screen to another scene in violet or rose → arrows and 'START READING' at the bottom."
    },
    "application": {
      "zh": "期刊与文集目录页、研究机构专题、多篇章叙事入口",
      "en": "Journal and anthology contents pages, research features, entry pages for multi-chapter stories"
    },
    "publisher": "Hemispherical Stacks",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/hemispherical-stacks/"
  },
  {
    "id": "ajournalon",
    "name": "A Journal on How to Wow People",
    "category": "landing",
    "tag": "Knowledge",
    "url": "https://ajournalon.co/",
    "source": "link-only",
    "focus": {
      "zh": "黑底，左上「A piece of inspiration from EY Doberman」→ 杂志在画面中央快速翻页，下方白色衬线标题「A JOURNAL ON HOW TO WOW PEOPLE」→ 同一衬线居中宣言：「This is a design, business and everything in between magazine…」，主题 Audacity，点名 Volvo、Nothing、Vipps 等 → 摊开内页的平拍照片。",
      "en": "Black ground, 'A piece of inspiration from EY Doberman' top left → a magazine riffles open in the centre above the white serif title 'A JOURNAL ON HOW TO WOW PEOPLE' → the same serif, centred: 'This is a design, business and everything in between magazine…', on the theme of Audacity, naming Volvo, Nothing, Vipps and others → an open spread photographed flat."
    },
    "application": {
      "zh": "印刷杂志与书籍的产品页、代理商出版物推广",
      "en": "Product pages for print magazines and books, agency publications"
    },
    "publisher": "A Journal on How to Wow People",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/a-journal-on-how-to-wow-people/"
  },
  {
    "id": "philipphafner",
    "name": "Philipp Hafner",
    "category": "landing",
    "tag": "Creative",
    "url": "https://philipphafner.com/",
    "source": "link-only",
    "focus": {
      "zh": "米白底，正中字距拉开的衬线名字「PHILIPP HAFNER」，左上 FILM / PHOTO、右上 INFO → 页面中部一条横向电影剧照胶片带，下方小号大写「SELECTED WORKS」→ 滚动时胶片带横移，移到中央的那一帧放大成带「PLAY」的画面，下方换成片名与类型「WALLS AND WAVES / NARRATIVE」「BEFORE YOU LEAVE / NARRATIVE」。整页只有剧照和几行小字。",
      "en": "Off-white ground, a letterspaced serif 'PHILIPP HAFNER' centred, FILM / PHOTO top left, INFO top right → a horizontal strip of film stills across the middle, small caps 'SELECTED WORKS' below → scrolling slides the strip sideways; the still that reaches the centre grows into a larger frame marked 'PLAY', and the caption becomes its title and genre, 'WALLS AND WAVES / NARRATIVE', 'BEFORE YOU LEAVE / NARRATIVE'. Nothing on the page but stills and a few lines of small type."
    },
    "application": {
      "zh": "导演与摄影师作品集、视频作品列表",
      "en": "Director and cinematographer portfolios, film reels"
    },
    "publisher": "Philipp Hafner",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/philipp-hafner/"
  },
  {
    "id": "samthies",
    "name": "Sam Thies",
    "category": "landing",
    "tag": "Creative",
    "url": "https://samthies.com/",
    "source": "link-only",
    "focus": {
      "zh": "米白底中央一张小图，滚动后放大成全宽视频：车窗前方的澳洲内陆土路 → 浅灰底六栏网格，等宽字体的项目说明本身占一格，按帧号编排：「1.1–1.4 VIEL OBSCURA Photography, Motion — documents the 2025 filling of Kati Thanda – Lake Eyre」、「2.1–2.4 TRAVEL ASSOCIATES」、「3.1–3.3 OWN THE UNKNOWN」、「4.1–4.4 GULF COUNTRY」、「5.1–5.7 BUSH」→ 其余格子是对应照片：湖面航拍、水下潜水者、牛仔剪影、老人肖像。",
      "en": "A small image in the middle of an off-white screen grows on scroll into a full-width film: an outback dirt road through a car windscreen → a six-column grid on light grey where each project's mono caption takes one cell, numbered by frame range: '1.1–1.4 VIEL OBSCURA Photography, Motion — documents the 2025 filling of Kati Thanda – Lake Eyre', '2.1–2.4 TRAVEL ASSOCIATES', '3.1–3.3 OWN THE UNKNOWN', '4.1–4.4 GULF COUNTRY', '5.1–5.7 BUSH' → the other cells hold the photographs: aerial lake views, a free diver, a horse rider in silhouette, a stockman's portrait."
    },
    "application": {
      "zh": "摄影师作品索引、纪实项目归档页",
      "en": "Photographer indexes, documentary project archives"
    },
    "publisher": "Sam Thies",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/sam-thies/"
  },
  {
    "id": "theblackdial",
    "name": "The Black Dial",
    "category": "landing",
    "tag": "Creative",
    "url": "https://theblackdial.com/",
    "source": "link-only",
    "focus": {
      "zh": "近黑底，左上表盘图标与「THE BLACK DIAL」，右上 ABOUT → 一整屏 112 张缩略图排成网格：手表、威士忌瓶、相机与器材 → 底部左侧筛选「WATCHES / STILL LIFE / GEAR」，右侧计数「112 IMAGES」→ 选中 WATCHES 后其余图片变暗，计数变为「46 / 72」；指针下的图片像放大镜一样膨胀，周围几张随之变大，中央出现「VIEW」。页面本身不滚动。",
      "en": "Near-black ground, a dial icon and 'THE BLACK DIAL' top left, ABOUT top right → one screen of 112 thumbnails in a grid: watches, whisky bottles, cameras and kit → filters 'WATCHES / STILL LIFE / GEAR' bottom left and a '112 IMAGES' count bottom right → with WATCHES chosen the other tiles dim and the count reads '46 / 72'; the tile under the pointer swells like a magnifier, its neighbours grow with it, and 'VIEW' appears. The page itself does not scroll."
    },
    "application": {
      "zh": "产品摄影作品集、大型图片档案的单屏浏览",
      "en": "Product photography portfolios, single-screen browsing of large image archives"
    },
    "publisher": "The Black Dial",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/the-black-dial/"
  },
  {
    "id": "equipo-exe",
    "name": "EXE",
    "category": "landing",
    "tag": "Studio",
    "url": "https://equipo-exe.com/",
    "source": "link-only",
    "focus": {
      "zh": "黑屏上散布白点与各语言的「团队」：Equipo、Squadra、команда、Ομάδα、팀……像星图 → 白底衬线宣言「We perceive architecture as a deeply collaborative process…」，句中嵌灰色小标签「See Also · Work」→ 影棚灯下的团队合影 →「Team」：六人抠像半身像与职责，下列全部「other collaborators」。",
      "en": "A black screen scattered with dots and the word for team in many languages, Equipo, Squadra, команда, Ομάδα, 팀, like a star map → on white, a serif manifesto 'We perceive architecture as a deeply collaborative process…' with small grey tags 'See Also · Work' inside the sentence → group photos under studio lights → 'Team': six cut-out busts with roles, then every 'other collaborator'."
    },
    "application": {
      "zh": "建筑与设计事务所的关于页、团队页、强调协作的工作室官网",
      "en": "About and team pages for architecture and design practices, collaborative studios"
    },
    "publisher": "EXE",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/equipo-exe/"
  },
  {
    "id": "incommonwith",
    "name": "In Common With",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://www.incommonwith.com/",
    "source": "link-only",
    "focus": {
      "zh": "分割首屏：左边吊灯下的餐厅与字标「In Common With」，右边工坊里的玻璃工匠，一句「Old-world craft reimagined for contemporary spaces.」→「Our Catalog」横向卡片「Floor Lamps⁵」「Surface Mounts⁵⁰」「Chandeliers³」，悬停变酒红 → 深绿底「Murano Glass Up Down Sconce」，旁栏斜体写 goti de fornasa 等工艺，配「From $2,750.00」。",
      "en": "A split hero: a dining room under a pendant with the wordmark 'In Common With', a glassmaker in the workshop beside it, and 'Old-world craft reimagined for contemporary spaces.' → 'Our Catalog' cards 'Floor Lamps⁵', 'Surface Mounts⁵⁰', 'Chandeliers³', turning oxblood on hover → the 'Murano Glass Up Down Sconce' on dark green, a side column naming techniques such as goti de fornasa in italics, 'From $2,750.00'."
    },
    "application": {
      "zh": "家居与灯具电商、手工艺品牌的商品与系列页",
      "en": "Furniture and lighting shops, product and collection pages for craft brands"
    },
    "publisher": "In Common With",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/in-common-with/"
  },
  {
    "id": "gt-standard",
    "name": "GT Standard",
    "category": "landing",
    "tag": "Creative",
    "url": "https://gt-standard.com/",
    "source": "link-only",
    "focus": {
      "zh": "整页信号橙红底，左上灰色文件夹式标签「standard」，右上「try / buy」→ 巨大黑色小写字标「gt standard」→「① design ② system ③ platform」三栏下各放一个小写 a：带贝塞尔锚点的轮廓、错位叠层的轮廓、完成的字形 →「about」：大号粗体「gt standard is a contemporary response to the pursuit of typographic standardization…」，下面两栏小字说明三种视觉尺寸、六种宽度和可变字体 → 黑色「design」标签页引出「Concept」段落。",
      "en": "A signal red-orange page with a grey folder tab 'standard' top left and 'try / buy' top right → a huge black lowercase wordmark 'gt standard' → '① design ② system ③ platform', each above a lowercase a: an outline with bezier points, a layered offset outline, the finished glyph → 'about': large bold 'gt standard is a contemporary response to the pursuit of typographic standardization…' with two small columns on three optical sizes, six widths and variable fonts → a black 'design' tab opening the 'Concept' section."
    },
    "application": {
      "zh": "字体发布小站、单一产品介绍页、用三步讲清构造的说明页",
      "en": "Typeface launch minisites, single-product pages, three-step explainers"
    },
    "publisher": "GT Standard",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/gt-standard-minisite/"
  },
  {
    "id": "kaiblamey",
    "name": "Kai Blamey Nguyen",
    "category": "landing",
    "tag": "Creative",
    "url": "https://kaiblamey.com/",
    "source": "link-only",
    "focus": {
      "zh": "整屏播放影片片段：舞蹈教室里的足球少年、船舱里倚栏的男人、黑底中的头盔人物 → 左侧项目列表像滚筒随滚动转动，两端渐隐，当前项亮白（「Magliano: Magliano」「Prada: Cass」）→ 右侧显示「Director / Production」署名 → 底部分类「Selected / Branded / Music / Special / Beauty」。",
      "en": "Full-screen film clips: a footballer in a dance studio, a man at a rail in a ship's hold, a helmeted figure on black → the project list on the left turns like a drum as you scroll, fading at both ends, the current title in white ('Magliano: Magliano', 'Prada: Cass') → 'Director / Production' credits on the right → categories 'Selected / Branded / Music / Special / Beauty' at the bottom."
    },
    "application": {
      "zh": "摄影指导与导演作品集、视频作品全屏浏览",
      "en": "Cinematographer and director portfolios, full-screen video reels"
    },
    "publisher": "Kai Blamey Nguyen",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/kai-blamey/"
  },
  {
    "id": "2025-driftime",
    "name": "Driftime Impact Report 2025",
    "category": "landing",
    "tag": "Knowledge",
    "url": "https://2025.driftime.com/",
    "source": "link-only",
    "focus": {
      "zh": "颗粒日落渐变底上巨大窄体字「IMPACT / 2025 / REPORT」，年份装在两个相扣的椭圆里 → 暖灰底超大黑字「A QUICK LOOK AT」，带轻微色差 → 一张折过的信纸升起盖住大字，顶部创始人头像，正文「Reading isn't dead. The panic is mostly vibes…」。左上「Sound on for the best experience」，右上「Introduction」与进度点。",
      "en": "Huge condensed 'IMPACT / 2025 / REPORT' over a grainy sunset gradient, the year inside two linked ovals → giant black 'A QUICK LOOK AT' on warm grey with faint colour fringing → a folded letter rises over the type, the founder's portrait at its head: 'Reading isn't dead. The panic is mostly vibes…'. 'Sound on for the best experience' top left, 'Introduction' and progress dots top right."
    },
    "application": {
      "zh": "年度报告与影响力报告、创始人信、长篇品牌叙事",
      "en": "Annual and impact reports, founder letters, long brand stories"
    },
    "publisher": "Driftime Impact Report 2025",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/driftime-impact-report/"
  },
  {
    "id": "waterworksproject",
    "name": "Waterworks",
    "category": "landing",
    "tag": "Creative",
    "url": "https://waterworksproject.nl/",
    "source": "link-only",
    "focus": {
      "zh": "点开「( ENTER )」后：整屏电光蓝底上一幅灰色日本地图，54 个录音地点画成白色圆圈，大小不一 → 左上「WATERWORKS ( ABOUT ) / JP」，右上「54 LOCATIONS」「( SEE ALL )」→ 左下半透明播放条：缩略图、正在播放的「夜の虫 INSECTS CHIRPING AT NIGHT」、「LINK」，下一行「PREV / PAUSE / 0:08 / 02:25 / NEXT」→ 右下点阵小地图标出当前视野，配指北、放大、缩小与「OFF」按钮。全站只有蓝、灰、白与一种等宽字体。",
      "en": "After '( ENTER )': a grey map of Japan on an electric blue screen, 54 recording locations drawn as white circles of different sizes → 'WATERWORKS ( ABOUT ) / JP' top left, '54 LOCATIONS' and '( SEE ALL )' top right → a translucent player bottom left: a thumbnail, the recording now playing, '夜の虫 INSECTS CHIRPING AT NIGHT', and 'LINK', then 'PREV / PAUSE / 0:08 / 02:25 / NEXT' → a dot-grid minimap bottom right marking the current view, with north, zoom in, zoom out and 'OFF'. Only blue, grey, white and one mono face throughout."
    },
    "application": {
      "zh": "声音与影像档案、以地图为索引的文化项目、录音与播客合集",
      "en": "Sound and image archives, cultural projects indexed by a map, field-recording and podcast collections"
    },
    "publisher": "Waterworks",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/waterworks/"
  },
  {
    "id": "uff-cfda",
    "name": "United Flags of Fashion",
    "category": "landing",
    "tag": "Creative",
    "url": "https://uff.cfda.com/",
    "source": "link-only",
    "focus": {
      "zh": "首屏是第五大道的街景影片：圣帕特里克大教堂与旁边的楼群，中央小号大写衬线「UNITED FLAGS of FASHION」与「SCROLL」→ 下方是十栏的旗帜网格，每面旗都拍出布料褶皱：「IDAHO」、加州熊旗的改写「CALIFAZTLAN」、「RI 13」、「MOUNTAIN MOMMAS」等 → 顶部细框标签「GRID / STATES / INDEX / MAP / SEARCH」，左上「ABOUT」，右上项目名。",
      "en": "A hero film of Fifth Avenue, St Patrick's Cathedral and the buildings beside it, with small caps serif 'UNITED FLAGS of FASHION' and 'SCROLL' in the centre → a ten-column grid of flags, each shot with real fabric folds: 'IDAHO', a reworked California bear flag 'CALIFAZTLAN', 'RI 13', 'MOUNTAIN MOMMAS' and more → thin framed tabs 'GRID / STATES / INDEX / MAP / SEARCH' on top, 'ABOUT' top left, the project name top right."
    },
    "application": {
      "zh": "文化机构项目档案、作品征集展示、多种视图切换的合集页",
      "en": "Archives for cultural institution projects, open-call showcases, collections with several views"
    },
    "publisher": "United Flags of Fashion",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:06.757Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/united-flags-of-fashion/"
  },
  {
    "id": "unionboulangerie",
    "name": "Union Boulangerie",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://unionboulangerie.com/",
    "source": "link-only",
    "focus": {
      "zh": "黑白首屏视频：面包师从层架取下面团，三段窄体大字「UNE BOULANGERIE DE QUARTIER / POUR / LE QUARTIER」，底部两个门店按钮 → 整屏亮蓝：手写体旁注、橙色「À PROPOS」标签、大标题「PARISIENS, NOUS AVONS GRANDI EN ALLANT À LA BOULANGERIE TOUS LES JOURS.」与打字机字体的创立故事 → 白线法棍与黄油涂鸦 → 闪光灯拍摄的烤炉与可颂拼贴。",
      "en": "Black-and-white hero film of a baker lifting dough, three condensed lines 'UNE BOULANGERIE DE QUARTIER / POUR / LE QUARTIER' and two shop buttons → bright blue: a handwritten aside, an orange 'À PROPOS' tag, the headline 'PARISIENS, NOUS AVONS GRANDI EN ALLANT À LA BOULANGERIE TOUS LES JOURS.' and the founding story in a typewriter face → white line doodles of a baguette and butter → a flash-lit collage of ovens and croissants."
    },
    "application": {
      "zh": "餐饮与面包店官网、多门店本地商家、手写元素点缀的品牌页",
      "en": "Bakery and restaurant sites, local shops with several locations, brand pages with handwritten touches"
    },
    "publisher": "Union Boulangerie",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:58.704Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/union-boulangerie/"
  },
  {
    "id": "2020isasong",
    "name": "2020 Is a Song",
    "category": "landing",
    "tag": "Creative",
    "url": "https://2020isasong.com/",
    "source": "link-only",
    "focus": {
      "zh": "白底深蓝单色：大标题「2020 IS A SONG」与一行打字机字体「A time capsule of music that got us through 2020, as remembered by you.」→ 两段说明与「listen to the playlist」→ 一张长表：SONG TITLE / ARTIST / SUBMITTED BY / LOCATION / FILE UNDER，每行有展开加号和播放三角，如「Free — SAULT — Marisa — NYC — Joy」，FILE UNDER 可筛选。",
      "en": "Dark blue on white only: the title '2020 IS A SONG' and one typewriter line 'A time capsule of music that got us through 2020, as remembered by you.' → two short paragraphs and 'listen to the playlist' → one long table: SONG TITLE / ARTIST / SUBMITTED BY / LOCATION / FILE UNDER, each row with a plus to expand and a play triangle, such as 'Free — SAULT — Marisa — NYC — Joy'; FILE UNDER is a filter."
    },
    "application": {
      "zh": "用户投稿合集、播放列表与年度回顾页、以表格为主体的编辑型页面",
      "en": "Collections of submissions, playlist and year-in-review pages, editorial pages built on a table"
    },
    "publisher": "2020 Is a Song",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:23:58.704Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/2020-is-a-song/"
  },
  {
    "id": "trulytype",
    "name": "Truly Type",
    "category": "landing",
    "tag": "Creative",
    "url": "https://trulytype.com/",
    "source": "link-only",
    "focus": {
      "zh": "浅灰底，Afrika Sans 六个字重两栏排开，一只绿底黑点的箭毒蛙趴在字上 →「Introducing Afrika Sans and 12 other fonts made for stories, titles and everything in between.」配 Learn More / License Now → 「Discover our collection」两栏字体卡：「10Years SMBA WeShow Art」「HANS ULRICH OBRIST」「Ordinary…2017」上又爬着另一只箭毒蛙，每张卡下「X Sans available in N weights」，按钮颜色各不相同。顶部灰色标签导航，Commission 为绿色。",
      "en": "Light grey ground, Afrika Sans in six weights across two columns with a green, black-spotted dart frog sitting on the letters → 'Introducing Afrika Sans and 12 other fonts made for stories, titles and everything in between.' with Learn More / License Now → 'Discover our collection' as two-column font cards: '10Years SMBA WeShow Art', 'HANS ULRICH OBRIST', 'Ordinary…2017' with a second frog crossing it, each captioned 'X Sans available in N weights' with its own button colour. Grey tab nav on top, Commission in green."
    },
    "application": {
      "zh": "字体铸造厂首页、需要吉祥物打破目录感的产品列表",
      "en": "Type foundry homepages, catalogues that need a mascot to break the grid"
    },
    "publisher": "Truly Type",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:53:20.575Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/trulytype/"
  },
  {
    "id": "albumcolors",
    "name": "Album Colors of the Year 2020",
    "category": "landing",
    "tag": "Creative",
    "url": "https://albumcolors.com/",
    "source": "link-only",
    "focus": {
      "zh": "整页染成一张专辑封面的颜色（这一次是灰蓝），左上大号无衬线「ALBUM COLORS OF THE YEAR」，右侧「2020」→ 细线框内一句「A COLLECTION OF 150 ALBUM COVERS TO CELEBRATE THE COLORS IN MUSIC IN 2020.」→ 框中央是封面「ANNIVERSARY」，上面压着一个同色圆点 → 右侧竖排「REFRESH TO CHANGE COLOR」，左下竖排「© ALBUM COLORS 2020」，右上方形按钮。每次刷新换一张封面与整页颜色。",
      "en": "The whole page tinted with one album cover's colour (slate blue this time), a large sans 'ALBUM COLORS OF THE YEAR' top left and '2020' on the right → in a thin frame, 'A COLLECTION OF 150 ALBUM COVERS TO CELEBRATE THE COLORS IN MUSIC IN 2020.' → the cover 'ANNIVERSARY' in the middle with a flat circle of the same tint over it → 'REFRESH TO CHANGE COLOR' running down the right, '© ALBUM COLORS 2020' down the left, a square button top right. Each reload deals another cover and recolours the page."
    },
    "application": {
      "zh": "年度盘点与合集页、按图片取色的主题化界面",
      "en": "Year-in-review and collection pages, interfaces themed from an image"
    },
    "publisher": "Album Colors of the Year 2020",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T03:53:20.700Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://minimal.gallery/album-colors/"
  },
  {
    "id": "linear-insights",
    "name": "Linear Insights",
    "category": "product",
    "tag": "Analytics",
    "url": "https://linear.app/insights",
    "source": "link-only",
    "focus": {
      "zh": "黑底首屏是一片红色光点散布的数据场，下面居中「Instant insights. Durable dashboards.」→ 左对齐的「Instant analytics for any stream of work」，配两块半透明的界面切片：一张可点到单元格的透视表、一张按状态着色的散点图（「Drill down on any data point」「Zoom out to narrow in」）→ 「Combine insights into dashboards」后是一整块仪表盘：红灰堆叠的问题量柱状图、按优先级列出的未关 bug、一个大号「58m」中位分诊时长",
      "en": "Black first screen: a field of scattered red data points over \"Instant insights. Durable dashboards.\" → left-aligned \"Instant analytics for any stream of work\" with two translucent slices of the interface, a pivot table you can click into one cell and a status-coloured scatter plot (\"Drill down on any data point\", \"Zoom out to narrow in\") → \"Combine insights into dashboards\", then a whole dashboard: red-and-grey stacked bars of issue volume, open bugs by priority, and one big \"58m\" median triage time"
    },
    "application": {
      "zh": "仪表盘和分析功能页：先用数据本身做氛围，再把表格、散点和单个大数字分开讲，每块只回答一个问题",
      "en": "Dashboard and analytics feature pages: let the data set the mood first, then show table, scatter and one big number separately, each answering one question"
    },
    "publisher": "Linear",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:00:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "things",
    "name": "Things",
    "category": "product",
    "tag": "Tasks",
    "url": "https://culturedcode.com/things/",
    "source": "link-only",
    "focus": {
      "zh": "浅灰底居中一枚蓝色勾选框应用图标和「Things」，一段说明加一个蓝色「Watch Introduction Video」→ 斜放的大窗口特写：左侧 Inbox、Today（黄星）、Upcoming、Anytime、Someday 各带自己的彩色图标，右侧一条「Prepare Presentation」待办和手写感的说明 →「Simply Powerful」后 iPhone、Mac 窗口、iPad 和手表并排，同一份 Today 列表在每种屏幕上的排法",
      "en": "A blue checkbox app icon and \"Things\" centred on light grey, one paragraph and a blue \"Watch Introduction Video\" → a tilted close-up of the window: Inbox, Today (yellow star), Upcoming, Anytime and Someday on the left, each with its own coloured icon, and one to-do, \"Prepare Presentation\", on the right → after \"Simply Powerful\", iPhone, a Mac window, iPad and a watch side by side, showing how the same Today list is laid out on each screen"
    },
    "application": {
      "zh": "任务和清单类应用：每个视图一个固定颜色的图标，用同一份列表展示它在各种屏幕上怎么排",
      "en": "Task and list apps: one fixed-colour icon per view, and the same list shown across every screen size"
    },
    "publisher": "Cultured Code",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:01:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "flighty",
    "name": "Flighty",
    "category": "product",
    "tag": "Travel",
    "url": "https://flighty.com/",
    "source": "link-only",
    "focus": {
      "zh": "白底大标题「Get the truth when you travel」，下面两枚奖项（Apple Design Award 获奖、App of the Year 入围）→ 手握 iPhone 显示航线地图和「My Flights」，四周散着「Check in is now open」这样的状态卡，底部一条分段标签 Preflight / At the airport / After landing 切换整屏 → 切到深紫底的「My Flight Passport」：世界地图、454 次航班、93 931 km 等累计数字 → 媒体标志墙 →「See why you’re delayed. Finally!」用闪电夜景配一张「Delayed 30m」的红色状态卡",
      "en": "Big headline on white, \"Get the truth when you travel\", with two awards (Apple Design Award winner, App of the Year finalist) → a hand holding an iPhone with a route map and \"My Flights\", status cards such as \"Check in is now open\" scattered around it, and a segmented row at the bottom, Preflight / At the airport / After landing, that switches the whole screen → the deep-purple \"My Flight Passport\": a world map and running totals such as 454 flights and 93,931 km → a press logo wall → \"See why you’re delayed. Finally!\" over a lightning-lit night scene with a red \"Delayed 30m\" status card"
    },
    "application": {
      "zh": "移动应用官网：按使用阶段（出发前、在机场、落地后）切换整屏，用真实的状态通知讲功能",
      "en": "Mobile app sites: switch the whole screen by stage of use (before, at the airport, after landing) and explain features through real status notifications"
    },
    "publisher": "Flighty",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:02:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "raycast-ios",
    "name": "Raycast for iOS",
    "category": "product",
    "tag": "Mobile",
    "url": "https://www.raycast.com/ios",
    "source": "link-only",
    "focus": {
      "zh": "近黑底上一部斜放的手机，屏幕边缘透出红光，下面「Power of Raycast, now on iOS.」和一行小字「AI, Notes, Snippets and Quicklinks always with you.」，右侧固定一个扫码下载的二维码 →「Your home away from home」：居中一块手机界面，顶部搜索框，下面 AI、Notes、Quicklinks、Snippets 四个图标和收藏列表 → 继续下滑，同一块屏幕滚到「Create Note」「iOS Dashboard」和底部的 Raycast AI 输入框",
      "en": "A tilted phone on near-black with red light leaking from its edge, then \"Power of Raycast, now on iOS.\" and one small line, \"AI, Notes, Snippets and Quicklinks always with you.\", with a scan-to-download QR code pinned on the right → \"Your home away from home\": one phone screen in the centre, a search field at the top, AI, Notes, Quicklinks and Snippets icons and a favourites list below → scrolling on, the same screen moves to \"Create Note\", \"iOS Dashboard\" and the Raycast AI field at the bottom"
    },
    "application": {
      "zh": "桌面工具的移动版介绍页：只放一块手机屏，让它随滚动换内容，把桌面端的条目淡化在两侧做背景",
      "en": "Mobile companion pages for desktop tools: keep one phone screen and change its content as you scroll, with the desktop items faded on either side"
    },
    "publisher": "Raycast",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:03:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "linear-changelog",
    "name": "Linear Changelog",
    "category": "landing",
    "tag": "Changelog",
    "url": "https://linear.app/changelog",
    "source": "link-only",
    "focus": {
      "zh": "黑底左上角一个大字「Now」，下面一行筛选：All、Changelog、Product launches、From the team、From the community、Press，右侧搜索框和订阅铃铛 → 每条更新左边一列小字日期（当前条前有红点），右边是标题、一张深色的产品图、几段说明 → 说明之后 Fixes、Improvements、Keyboard shortcuts、API、MCP server 各收成一行，可以展开 → 下一条照同样的格式排下去",
      "en": "A big \"Now\" top left on black, with one row of filters below (All, Changelog, Product launches, From the team, From the community, Press) and a search field and subscribe bell on the right → each update has a narrow column of small dates on the left (a red dot on the current one) and on the right a title, one dark product image and a few paragraphs → after the text, Fixes, Improvements, Keyboard shortcuts, API and MCP server each fold into one expandable row → the next update repeats the same format"
    },
    "application": {
      "zh": "更新日志页：日期单独一列、正文一列，次要的修复和改进收成可展开的行，长页面也好扫读",
      "en": "Changelog pages: dates in their own column, the story in another, and minor fixes and improvements folded into expandable rows so a long page stays scannable"
    },
    "publisher": "Linear",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:04:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "screen-studio",
    "name": "Screen Studio",
    "category": "product",
    "tag": "Editor",
    "url": "https://screen.studio/",
    "source": "link-only",
    "focus": {
      "zh": "黑底居中渐变紫的应用图标和 Product Hunt「#1 Product of the Day」徽章，大标题「Beautiful screen recordings, in minutes.」，一句点出 zooms、motion、sound、framing 的说明和紫色「Download for Mac」→ 往下是编辑器本身：录下的表格操作画面带圆角人像画中画，底部一条黄色缩放轨和一条紫色剪辑轨，右侧面板是背景壁纸和边距滑块 → 播放时画面跟着光标放大，时间轴上的缩放段落和画面同步",
      "en": "A violet gradient app icon and a Product Hunt \"#1 Product of the Day\" badge centred on black, the headline \"Beautiful screen recordings, in minutes.\", one line naming zooms, motion, sound and framing, and a violet \"Download for Mac\" → below, the editor itself: a recorded spreadsheet session with a rounded webcam bubble, a yellow zoom track and a violet clip track along the bottom, and a right panel of backdrop wallpapers and padding sliders → as it plays the frame zooms after the cursor, in step with the zoom segments on the timeline"
    },
    "application": {
      "zh": "编辑器类产品首页：直接放能播放的编辑器，让时间轴上的轨道和画面变化对得上",
      "en": "Editor product homepages: show the editor playing, with the timeline tracks matching what happens in the frame"
    },
    "publisher": "Screen Studio",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:05:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "cosmos",
    "name": "Cosmos",
    "category": "product",
    "tag": "Gallery",
    "url": "https://www.cosmos.so/",
    "source": "link-only",
    "focus": {
      "zh": "米白底上漂着一圈倾斜的小图块（色卡、相片、物件），中间「Find your next art obsession」，标题里嵌一张小图，下面一个搜索框写着「Search for art」和一个黑色「Join Cosmos for free」，右下角是带二维码的应用下载卡 →「Build your world, your way」四张功能卡：按颜色搜（#C0110F）、整理收藏、Hide AI（显示、模糊或隐藏 AI 图片）、以图找图 → 创作者卡片一排带 Follow 按钮，最后是标志墙",
      "en": "A ring of small tilted tiles (colour chips, photos, objects) floats on off-white around \"Find your next art obsession\", with a small image set into the headline, a search field reading \"Search for art\" and a black \"Join Cosmos for free\", and an app card with a QR code bottom right → \"Build your world, your way\": four feature cards, search by colour (#C0110F), organise collections, Hide AI (show, blur or hide AI images) and find similar → a row of creator cards with Follow buttons, then a logo wall"
    },
    "application": {
      "zh": "图片收藏和灵感类产品：首屏只给一个搜索框，功能卡里各放一个最小的界面片段",
      "en": "Image collection and inspiration products: one search field in the first screen, and a minimal slice of interface inside each feature card"
    },
    "publisher": "Cosmos",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:06:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "linear-pricing",
    "name": "Linear Pricing",
    "category": "landing",
    "tag": "Pricing",
    "url": "https://linear.app/pricing",
    "source": "link-only",
    "focus": {
      "zh": "黑底左上一个「Pricing」，下面四列 Free、Basic、Business、Enterprise 平铺，没有卡片边框，只用细线和对勾列出功能，Basic 和 Business 各带一个「Billed yearly」开关，只有 Business 的「Get started」是浅色实心 → 「Trusted by more than 50,000 companies」和一排白色标志 → 对比表：顶部四个方案名吸顶跟随，左列功能名，悬停时整行变亮并弹出说明（如 Pulse），Business 才有的功能用灰叉区分",
      "en": "\"Pricing\" top left on black, then four columns, Free, Basic, Business and Enterprise, laid out flat with no card borders, features listed with hairlines and ticks; Basic and Business each carry a \"Billed yearly\" toggle, and only Business has a light solid \"Get started\" → \"Trusted by more than 50,000 companies\" with a row of white logos → the comparison table: the four plan names stick to the top as you scroll, features down the left, a hovered row brightens and shows a note (for example Pulse), and grey crosses mark what only higher plans include"
    },
    "application": {
      "zh": "定价页：方案列去掉卡片框，只靠对齐和一个实心按钮标出推荐方案；对比表的表头吸顶",
      "en": "Pricing pages: drop the card frames from plan columns and mark the recommended plan with alignment and one solid button; keep the comparison header sticky"
    },
    "publisher": "Linear",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:07:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "raycast-pricing",
    "name": "Raycast Pricing",
    "category": "landing",
    "tag": "Pricing",
    "url": "https://www.raycast.com/pricing",
    "source": "link-only",
    "focus": {
      "zh": "黑底顶部一道红色斜纹光，居中 Monthly / Yearly 分段开关（Yearly 带「-20%」）→ 三张深色卡：Raycast Free、Raycast Pro+、Teams Pro+；后两张卡里还各有一条 Pro / Plus / Max 的小分段，切换后价格和功能就地变化，中间那张卡更高、按钮是白色 → 每条功能下面一行灰字解释（如 Bring Your Own Key）→ Enterprise 单独一块，左边两列管理功能、右边「Custom Pricing」",
      "en": "A red diagonal light streak across the top of a black page and a centred Monthly / Yearly switch (Yearly marked \"-20%\") → three dark cards, Raycast Free, Raycast Pro+ and Teams Pro+; the last two each hold a small Pro / Plus / Max switch that changes price and features in place, and the middle card stands taller with a white button → every feature has one grey line of explanation below it (for example Bring Your Own Key) → Enterprise sits in its own block, two columns of admin controls on the left and \"Custom Pricing\" on the right"
    },
    "application": {
      "zh": "档位多的定价页：把子档位做成卡片里的小开关，主卡片数量保持三张",
      "en": "Pricing pages with many tiers: put sub-tiers in a small switch inside each card so the main cards stay at three"
    },
    "publisher": "Raycast",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:08:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "vercel-pricing",
    "name": "Vercel Pricing",
    "category": "landing",
    "tag": "Pricing",
    "url": "https://vercel.com/pricing",
    "source": "link-only",
    "focus": {
      "zh": "浅灰底左对齐大标题「Scale your app, control your costs」→ 三列 Hobby $0、Pro $20（带「Popular」小标，背景是白色）、Enterprise Custom，每条功能前一个线性图标 → 对比表的吸顶表头里，方案名左边放了一个「Search feature...」搜索框，下面按 Vercel Network、Configurable Routing、Vercel Firewall 分组，用量写成具体数字和单价",
      "en": "A left-aligned headline on light grey, \"Scale your app, control your costs\" → three columns, Hobby $0, Pro $20 (with a small \"Popular\" tag on a white background) and Enterprise Custom, each feature led by a line icon → in the sticky header of the comparison table, a \"Search feature...\" field sits left of the plan names; below, groups such as Vercel Network, Configurable Routing and Vercel Firewall, with usage written as exact numbers and unit prices"
    },
    "application": {
      "zh": "功能项很多的对比表：把搜索框放进吸顶表头，按产品分组，用量写成具体数字",
      "en": "Comparison tables with many rows: put a search field in the sticky header, group rows by product, and write usage as exact numbers"
    },
    "publisher": "Vercel",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:09:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "figma-pricing",
    "name": "Figma Pricing",
    "category": "landing",
    "tag": "Pricing",
    "url": "https://www.figma.com/pricing/",
    "source": "link-only",
    "focus": {
      "zh": "白底左上一条绿色「NEW」提示，大标题「Pick your plan, choose your seats」，下面一排带彩色小图标的产品名，右侧货币选择器 → 四列方案，每个付费方案里再分 Full seat、Dev seat、Collab seat 三行价格，每种席位后面跟一串它包含的产品小图标 →「Choose Professional if you:」这样的适用人群清单 →「Compare all features」：可切换席位类型和「All features / Key features」，按产品分组、每行可展开",
      "en": "A green \"NEW\" notice top left on white, the headline \"Pick your plan, choose your seats\", a row of product names with small coloured icons below and a currency picker on the right → four plan columns; inside each paid plan, three price rows for Full seat, Dev seat and Collab seat, each followed by a string of icons for the products that seat includes → \"Choose Professional if you:\" lists of who each plan suits → \"Compare all features\", with a seat-type picker and an \"All features / Key features\" switch, grouped by product with expandable rows"
    },
    "application": {
      "zh": "按席位计费的定价页：用产品小图标说明每种席位包含什么，比文字清单更快",
      "en": "Per-seat pricing pages: show what each seat includes with small product icons, faster to read than a text list"
    },
    "publisher": "Figma",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:10:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "attio-pricing",
    "name": "Attio Pricing",
    "category": "landing",
    "tag": "Pricing",
    "url": "https://attio.com/pricing",
    "source": "link-only",
    "focus": {
      "zh": "白底居中「Revenue around the clock.」和 Monthly / Annual 分段开关（「Save 20%」）→ 四张圆角卡 Free、Plus、Pro、Ultra，每张左上一个小图标，Pro 卡描蓝边并带「Most popular」→ 「Compare plans and features ↓」后一面细线格子的客户标志墙 →「Compare plans」：吸顶表头在滚动后压缩成一行「Free $0 / Plus $40/mo / Pro $100/mo / Ultra $1,000/mo」，Pro 整列浅蓝底，按钮只有 Pro 是蓝色实心、Ultra 是黑色",
      "en": "\"Revenue around the clock.\" centred on white with a Monthly / Annual switch (\"Save 20%\") → four rounded cards, Free, Plus, Pro and Ultra, each with a small icon top left; Pro has a blue outline and \"Most popular\" → after \"Compare plans and features ↓\", a customer logo wall in a hairline grid → \"Compare plans\": the sticky header compresses on scroll into one line, \"Free $0 / Plus $40/mo / Pro $100/mo / Ultra $1,000/mo\", the whole Pro column is tinted pale blue, and only Pro has a solid blue button, Ultra a black one"
    },
    "application": {
      "zh": "定价对比表：推荐方案整列铺浅色底，滚动后表头压成一行价格",
      "en": "Pricing comparison tables: tint the whole recommended column and compress the header into one line of prices on scroll"
    },
    "publisher": "Attio",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:11:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "notion-pricing",
    "name": "Notion Pricing",
    "category": "landing",
    "tag": "Pricing",
    "url": "https://www.notion.com/pricing",
    "source": "link-only",
    "focus": {
      "zh": "白底左对齐大标题「One tool to run your company.」，同一行接一排客户标志 → Pay monthly / Pay yearly 开关和右侧货币选择 → 四个方案分成两组：浅色底的「Essentials for staying organized.」（Free、Plus）和米色底、配 Notion 风格线描插画的「The AI workspace for work that matters.」（Business 带「Recommended」、Enterprise），Business 才有黑色实心按钮 → 一段 OpenAI 的衬线引语 → 对比表按 Content、Sharing & collaboration、Notion AI 分组，表头吸顶",
      "en": "A left-aligned headline on white, \"One tool to run your company.\", with a row of customer logos on the same line → a Pay monthly / Pay yearly switch and a currency picker on the right → the four plans split into two groups: \"Essentials for staying organized.\" on a light ground (Free, Plus) and \"The AI workspace for work that matters.\" on beige with a Notion-style line illustration (Business, marked \"Recommended\", and Enterprise); only Business has a solid black button → a serif quote from OpenAI → a comparison table grouped into Content, Sharing & collaboration and Notion AI, with a sticky header"
    },
    "application": {
      "zh": "方案多时的定价页：按用途把方案分成两组底色，让访客先选组、再选档",
      "en": "Pricing pages with many plans: split plans into two tinted groups by purpose, so visitors pick a group before a tier"
    },
    "publisher": "Notion",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T12:12:00+08:00",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "translations": {
      "en": {
        "status": "draft"
      }
    }
  },
  {
    "id": "danielyesung",
    "name": "Daniel In",
    "category": "landing",
    "tag": "Creative",
    "url": "https://www.danielyesung.com/",
    "source": "link-only",
    "focus": {
      "zh": "加载屏：柔和渐变背景上的白模等距地图，首尔→西雅图→奥斯汀→纽约串成一条路，下方写着“Building a small world of the cities I've lived in…” → 进入有完整材质的首尔小岛（宫殿、南山塔、“서울 SEOUL”牌匾）→ 介绍卡“Hi, I'm Daniel”，提示“Click anywhere to walk. The red pins are my work”，两个按钮“Look around / See my work” → 右上导航 About me / Work / Résumé，左下作品计数“0/14”。",
      "en": "Loading screen: an untextured isometric map on a soft gradient, Seoul→Seattle→Austin→New York joined into one path, under \"Building a small world of the cities I've lived in…\" → the fully textured Seoul island (palace, Namsan tower, a \"서울 SEOUL\" sign) → intro card \"Hi, I'm Daniel\" with \"Click anywhere to walk. The red pins are my work\" and the buttons \"Look around / See my work\" → nav top right (About me / Work / Résumé) and a \"0/14\" pin counter bottom left."
    },
    "application": {
      "zh": "把作品集做成可探索的世界：个人作品集、叙事型品牌网站",
      "en": "Portfolios built as worlds to explore: personal portfolios and story-led brand sites"
    },
    "publisher": "Daniel In",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T07:00:42.474Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://onepagelove.com/daniel-in"
  },
  {
    "id": "pre-stealth",
    "name": "Pre-stealth",
    "category": "landing",
    "tag": "Analytics",
    "url": "https://pre-stealth.com/",
    "source": "link-only",
    "focus": {
      "zh": "像素风街景主视觉，标题“One of these people just decided to start a company. Can you spot them?”配“Hover over anyone”提示 → 悬停某个路人，弹出“91%”提示卡，列出离职信号和“Likely to start a company in the next six months”，标题换成“We can. That’s pre-stealth.”（红色斜体） → 词典词条式排版：“pre-stealth / prē·stĕlth' adjective, noun”，释义“Has decided to start a company. Hasn’t told the world.”，右侧是像素风房间窗景。",
      "en": "Pixel-art street hero with \"One of these people just decided to start a company. Can you spot them?\" and a \"Hover over anyone\" pill → hovering a passer-by opens a \"91%\" card listing signals and \"Likely to start a company in the next six months\"; the headline changes to \"We can. That's pre-stealth.\" in red italic → dictionary-entry layout \"pre-stealth / prē·stĕlth' adjective, noun\" with \"Has decided to start a company. Hasn't told the world.\" beside a pixel-art room with a window view."
    },
    "application": {
      "zh": "数据产品活动页、新概念造词微站、互动式主视觉",
      "en": "Data-product campaign pages, microsites coining a term, interactive heroes"
    },
    "publisher": "Pre-stealth",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T07:00:42.474Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://onepagelove.com/pre-stealth"
  },
  {
    "id": "x-yanliudesign-611902",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Peel. Cut. Uncover.: a die-cut collage made in Claude Design",
    "category": "practice",
    "tag": "Interaction",
    "ai": true,
    "url": "https://x.com/yanliudesign/status/2087010786430611902",
    "source": "link-only",
    "focus": {
      "zh": "作者说是在 Claude Design 里做的：夹子夹着一页报纸版式，照片拼贴被剪成鸟、鱼、手形，可以一块块揭开；点 peel all，纸像模切卡一样整张翻走，露出底下的风景照。",
      "en": "The maker says it was made in Claude Design: a binder clip holds a newspaper-style page whose photo collage is cut into birds, fish and hands you peel off piece by piece; peel all flips the sheet away like a die-cut card to show the landscape photos beneath."
    },
    "application": {
      "zh": "把纸张手感当交互：一个揭开动作，配两个按钮就够",
      "en": "Paper as the interaction: one peel gesture and two buttons"
    },
    "publisher": "Yan Liu (@yanliudesign)",
    "kind": "social-post",
    "designer": "Yan Liu",
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T09:09:49.820Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2087010786430611902",
      "author": "Yan Liu",
      "handle": "yanliudesign",
      "date": "2026-08-11",
      "lang": "en",
      "text": "Peel. Cut. Uncover. (Made in Claude Design) \n\nꕤ Peel back the paper. \nꕤ Cut through the layers. \nꕤ Find what’s hiding beneath. \n♡ And making a mess in the best way. \n\nA mini video collage that tastes like summer afternoons 🏔️ https://t.co/FydXd1TpMF",
      "hasMedia": true
    }
  },
  {
    "id": "x-soontiago-287739",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A designer portfolio rebuilt as the iOS App Store",
    "category": "practice",
    "tag": "Interaction",
    "ai": true,
    "url": "https://x.com/soontiago/status/1945217285574287739",
    "source": "link-only",
    "focus": {
      "zh": "作者把作品集改成 iOS App Store：每个项目是一张 Today 式大卡片和一个带 Play 按钮的 App 详情页，评分区放的是真实评论，About 页是开发者信息。作者说用 Cursor 做的 vibe design，细到每个微交互。",
      "en": "The maker remade a portfolio as the iOS App Store: each project is a Today-style story card and an app page with a Play button, the ratings section holds real comments, and About is the developer page. Vibe-designed with Cursor, the maker says, down to each micro-interaction."
    },
    "application": {
      "zh": "借一个人人熟悉的界面当作品集框架，读者不用学怎么看",
      "en": "Borrowing an interface everyone knows as the portfolio frame"
    },
    "publisher": "Soontiago (@soontiago)",
    "kind": "social-post",
    "designer": "Soontiago",
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T09:09:49.820Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1945217285574287739",
      "author": "Soontiago",
      "handle": "soontiago",
      "date": "2025-07-15",
      "lang": "en",
      "text": "Designers are creating apps now, and it's important to have a portfolio that reflects that change. \n\nNaturally, I remade my portfolio into the iOS App Store, down to the last micro-interaction. Vibe-designed with @Cursor https://t.co/aO5azr0BBk",
      "hasMedia": true
    }
  },
  {
    "id": "x-saragordic-798589",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Eight garden fruits as risograph cards, made in Claude Design",
    "category": "practice",
    "tag": "Interaction",
    "ai": true,
    "url": "https://x.com/saragordic/status/2083646483073798589",
    "source": "link-only",
    "focus": {
      "zh": "作者在 Claude Design 里做的八张水果卡：无花果、西瓜、橘子、樱桃等，先是深蓝单色的版画网点，鼠标经过时换成各自的颜色，底下一段打字机字体的小回忆，写的是作者在黑山家里的园子。",
      "en": "Eight fruit cards the maker made in Claude Design (fig, watermelon, mandarin, cherries and more), first printed in one navy halftone, each turning its own colour on hover, with a short typewriter-set memory of the maker's garden in Montenegro."
    },
    "application": {
      "zh": "单色起手、悬停才上色，让一组卡片有节奏",
      "en": "Start in one ink and colour only on hover to give a set rhythm"
    },
    "publisher": "Sara Gordić (@saragordic)",
    "kind": "social-post",
    "designer": "Sara Gordić",
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T09:09:49.820Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2083646483073798589",
      "author": "Sara Gordić",
      "handle": "saragordic",
      "date": "2026-08-01",
      "lang": "en",
      "text": "Got inspired to play with some memories in Claude Design.\n8 fruits from my garden in Montenegro. 🍊 https://t.co/a9Dme3jVoK",
      "hasMedia": true
    }
  },
  {
    "id": "x-dari_designs-460083",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "ARMEO: a foil-pouch nutrient shot, Midjourney to Seedance",
    "category": "practice",
    "tag": "Branding",
    "ai": true,
    "url": "https://x.com/Dari_Designs/status/1958832144169460083",
    "source": "link-only",
    "focus": {
      "zh": "一个 5 秒的包装转台：ARMEO 营养饮料装在压扁的铝箔软瓶里，正面只有品牌字、细框小字和 №1，背面是营养成分表和条码。作者写明流程：Midjourney 出图、Photoshop 修字和标签、Seedance 做成转动视频。",
      "en": "A 5-second packaging turntable: the ARMEO nutrient shot comes in a crumpled foil flask, the front carrying only the wordmark, small boxed type and №1, the back a nutrition panel and barcode. The maker gives the pipeline: Midjourney for the image, Photoshop for type and label, Seedance for the spin."
    },
    "application": {
      "zh": "生成图之后用 Photoshop 补真实可读的标签，再让视频模型转起来",
      "en": "Fix readable labels in Photoshop before a video model spins it"
    },
    "publisher": "Daria_Surkova (@Dari_Designs)",
    "kind": "social-post",
    "designer": "Daria Surkova",
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T09:09:49.820Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1958832144169460083",
      "author": "Daria_Surkova",
      "handle": "Dari_Designs",
      "date": "2025-08-22",
      "lang": "en",
      "text": "Packaging Design Animation\n\nMidjourney → Photoshop → Seedance https://t.co/l0qxjekr7o",
      "hasMedia": true
    }
  },
  {
    "id": "x-oluwaphilemon1-018438",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Silencio: an agency site of 3D shelf products, built with Claude",
    "category": "practice",
    "tag": "Web",
    "ai": true,
    "url": "https://x.com/Oluwaphilemon1/status/2055889315801018438",
    "source": "link-only",
    "focus": {
      "zh": "作者让 Claude 设计一个设计工作室网站，把每项服务做成超市包装：白底上漂浮的饮料罐、软袋、牙膏管，滚动后逐个停在编号框里，配条码和侧边竖排小字。帖子附了提示词，并说包装在 Blender 建模，用 Three.js 实时渲染。",
      "en": "The maker asked Claude for a studio site that presents each service as supermarket packaging: cans, pouches and tubes float on white, then stop one by one in numbered frames with barcodes and vertical side labels. The post shares the prompt; packaging was modelled in Blender and rendered live with Three.js."
    },
    "application": {
      "zh": "提示词里给一个具体隐喻，再说清建模和渲染各用什么",
      "en": "Give the prompt one concrete metaphor and name the modelling and rendering tools"
    },
    "publisher": "FHILY👑 (@Oluwaphilemon1)",
    "kind": "social-post",
    "designer": "FHILY",
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T09:09:49.820Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2055889315801018438",
      "author": "FHILY👑",
      "handle": "Oluwaphilemon1",
      "date": "2026-05-17",
      "lang": "en",
      "text": "How I built with Claude 👇\n\nPrompt: \"Design an agency site where services are presented as supermarket product packaging in 3D\"\n\nUse Three.js with WebGL to render all products in real time in the browser\n\nUse Blender to model the packaging then export as GLTF to load in Three.js https://t.co/0iXjgFDCOe",
      "hasMedia": true
    }
  },
  {
    "id": "x-gaanasrini-859194",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Sol & Structure: a personal site with a working turntable",
    "category": "practice",
    "tag": "Web",
    "ai": true,
    "url": "https://x.com/gaanasrini/status/2040760404255859194",
    "source": "link-only",
    "focus": {
      "zh": "作者周末用 Cursor 和 Claude 做的个人站：左边是磨砂灰的系统侧栏，分 Gallery、Vinyl、Viewfinder、Sketchbook；Vinyl 里是一台唱机，换歌时背景跟着封面变黑、粉、蓝，Gallery 是一堆可拖的照片。要开声音看。",
      "en": "A personal site the maker vibe-designed and coded over a weekend in Cursor and Claude: a frosted grey sidebar holds Gallery, Vinyl, Viewfinder and Sketchbook; Vinyl is a turntable whose backdrop turns black, pink or blue with each record, and Gallery is a pile of photos to drag. Sound on."
    },
    "application": {
      "zh": "用一件实物（唱机）装下个人趣味，背景跟着内容换色",
      "en": "One physical object holds the personal taste; the backdrop follows the content"
    },
    "publisher": "gaana! ✨ (@gaanasrini)",
    "kind": "social-post",
    "designer": "gaana",
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T09:09:49.820Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2040760404255859194",
      "author": "gaana! ✨",
      "handle": "gaanasrini",
      "date": "2026-04-05",
      "lang": "en",
      "text": "Fun personal site, done over the weekend ✨\n\nFully vibe designed and coded in Cursor + Claude, hosted on Vercel.  Sound on! 🔊\n\nGod it feels good to be a designer today. 2 years ago I'd never be able to deploy something like this myself. https://t.co/EnJ9dkcV4w",
      "hasMedia": true
    }
  },
  {
    "id": "x-emishonowayi-284884",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A portfolio as a draggable cloud, built with Codex and Claude",
    "category": "practice",
    "tag": "Web",
    "ai": true,
    "url": "https://x.com/Emishonowayi/status/2107781166212284884",
    "source": "link-only",
    "focus": {
      "zh": "一位金融科技产品设计师重做的作品集，作者说这次是用 Codex 和 Claude 自己搭的：首页一句介绍加按 Case Studies、Projects、Explorations 筛选的网格，切到空间模式后，几十张作品图散成一片可以拖动的云，点开一张就放大到中间。",
      "en": "A fintech product designer's rebuilt portfolio, made this time with Codex and Claude, the maker says: one line of intro and a grid filtered by Case Studies, Projects and Explorations; switch to the spatial mode and dozens of pieces scatter into a cloud you drag around, any one opening large in the centre."
    },
    "application": {
      "zh": "同一批作品给两种看法：网格给找东西的人，空间云给逛的人",
      "en": "Two views of one body of work: a grid for finding, a cloud for wandering"
    },
    "publisher": "Emisho (@Emishonowayi)",
    "kind": "social-post",
    "designer": "Emisho",
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T09:09:49.820Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2107781166212284884",
      "author": "Emisho",
      "handle": "Emishonowayi",
      "date": "2026-10-07",
      "lang": "en",
      "text": "[L1nk in Thread]\nEarlier this year, I launched a new creative portfolio with a developer. It was elaborate, heavily designed, animated, and I genuinely loved what we made.\n\nThen I decided to build another one from scratch 😅\n\nThis time, I built it with Codex, Claude, and https://t.co/IIIiQ5GVog",
      "hasMedia": true
    }
  },
  {
    "id": "x-dannpetty-913262",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Reframe: post images from a screenshot, built in Figma Make",
    "category": "practice",
    "tag": "Interaction",
    "ai": true,
    "url": "https://x.com/DannPetty/status/2028702483585913262",
    "source": "link-only",
    "focus": {
      "zh": "作者做完项目不想再开 Figma 做配图，就在 Figma Make 里做了 Reframe：贴进一张网页截图，自动出一整排排版方案，背景可以换木纹、像素、网点，调完按 1x 或 2x 下载。视频里作者边讲边演示。",
      "en": "Not wanting to reopen Figma for a post image after each project, the maker built Reframe in Figma Make: paste a site screenshot and a grid of layout options appears, backgrounds switch between wood grain, pixels and halftone, then download at 1x or 2x. The maker talks through it on camera."
    },
    "application": {
      "zh": "设计师用 AI 先给自己做小工具，解决一个重复动作",
      "en": "A designer using AI to build a small tool for one chore they repeat"
    },
    "publisher": "DANN© (@DannPetty)",
    "kind": "social-post",
    "designer": "Dann Petty",
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T09:09:49.820Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2028702483585913262",
      "author": "DANN©",
      "handle": "DannPetty",
      "date": "2026-03-03",
      "lang": "en",
      "text": "After I finish a design project,\nthe last thing I want to do is open Figma again just to make a post image.\n\nI usually default to a plain screenshot.\n\nThat’s why I built Reframe.\n(Entirely in @Figma Make!)\n\nPaste any image — and an entire grid of layout options generates https://t.co/fvUA85w0LM",
      "hasMedia": true
    }
  },
  {
    "id": "x-dari_designs-568987-02",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "bloom: a face-serum bottle with one painted flower",
    "category": "practice",
    "tag": "Branding",
    "ai": true,
    "url": "https://x.com/Dari_Designs/status/2013232145217568987/photo/2",
    "source": "link-only",
    "focus": {
      "zh": "一个面部精华的包装概念：钴蓝方瓶上压一朵手绘感的白色大花，花心一个红点，和胖胖的红色滴管帽同色；正面只有小写的 bloom 字标、三行粗体的 Calming Face Serum 和三行功效小字。帖子另一张是穿同色蓝白毛衣的模特在滴精华。作者写明流程：Midjourney、Photoshop、Nano Banana Pro。",
      "en": "A packaging concept for a face serum: one big hand-painted white flower on a cobalt square bottle, its red centre matching the chunky red dropper cap; the front carries only a lowercase bloom wordmark, Calming Face Serum in three bold lines and three small lines of benefits. The post’s other picture is a model in a matching blue-and-white jumper using the serum. The maker gives the pipeline: Midjourney, Photoshop and Nano Banana Pro."
    },
    "application": {
      "zh": "一个图形加两种颜色撑起整个包装，瓶盖也算进配色",
      "en": "Let one shape and two colours carry the pack, the cap included"
    },
    "publisher": "Daria_Surkova (@Dari_Designs)",
    "kind": "social-post",
    "designer": "Daria Surkova",
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T10:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2013232145217568987",
      "author": "Daria_Surkova",
      "handle": "Dari_Designs",
      "date": "2026-01-19",
      "lang": "en",
      "text": "Design Concept of the Day \nPackaging for a face serum. Designed for people who want their bathroom shelf to look like a gallery corner.\n\nMidjourney + PS + NanoBanana Pro",
      "hasMedia": true,
      "photo": 2
    }
  },
  {
    "id": "x-jameygannon-101747-03",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Logo explorations for an AI start-up over blurred photos",
    "category": "practice",
    "tag": "Branding",
    "ai": true,
    "url": "https://x.com/jameygannon/status/1932899293314101747/photo/3",
    "source": "link-only",
    "focus": {
      "zh": "给一家 AI 创业公司做的标志探索，四张图都是一个白色标志压在一张虚焦、带颗粒的照片上：草叶上的同心圆旋涡、跑步的腿上的 RUNNERS high（粗黑体配手写体）、云层上带弧线的圆环和 HURRICANE 字标、草丛里的墨点星形。作者说是用 Midjourney 和 Figma 做的。这里是云层上的 HURRICANE。",
      "en": "Logo explorations for an AI start-up, each picture one white mark over a blurred, grainy photograph: concentric swirls over leaves, RUNNERS high (bold sans with a script word) over running legs, a ringed circle and HURRICANE wordmark over clouds, an ink-splat star in a flower bed. The maker says they were made in Midjourney and Figma. This one is HURRICANE over clouds."
    },
    "application": {
      "zh": "先生成一组有情绪的照片，再把白色标志放上去看哪个方向站得住",
      "en": "Generate a set of moody photos, then test each mark on them in white"
    },
    "publisher": "techbimbo (@jameygannon)",
    "kind": "social-post",
    "designer": "Jamey Gannon",
    "checkedAt": "2026-12-02",
    "addedAt": "2026-12-02T10:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1932899293314101747",
      "author": "techbimbo",
      "handle": "jameygannon",
      "date": "2025-06-11",
      "lang": "en",
      "text": "logo exploration for a new AI start-up turned into some fun experiments in midjourney + figma 🌫️",
      "hasMedia": true,
      "photo": 3
    }
  },
  {
    "id": "x-gizakdag-914922-02",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Bloomhead, a lily-headed brand",
    "category": "practice",
    "tag": "Branding",
    "ai": true,
    "url": "https://x.com/gizakdag/status/2109369476705914922/photo/2",
    "source": "link-only",
    "focus": {
      "zh": "作者说标志用 Midjourney V8.2 生成、整套延展交给 Opus 5.5：一朵橙色百合从侧脸人头里长出来，边缘像喷漆一样发毛；橙黑两色铺到黑色易拉罐、公交站灯箱海报「LET YOUR HEAD BLOOM.」、帆布袋和刺绣棒球帽上。这里是第 2 张，手握的黑罐。",
      "en": "The maker says the mark came from Midjourney V8.2 and the whole rollout from Opus 5.5: an orange lily growing out of a head in profile, its edges fuzzy like spray paint, carried in orange and black onto a black can, a bus-shelter poster reading 'LET YOUR HEAD BLOOM.', a tote and an embroidered cap. This is picture 2, the can held in a hand."
    },
    "application": {
      "zh": "图像模型只出标志，延展交给另一个模型，一橙一黑撑起整套",
      "en": "One model for the mark, another for the rollout; orange and black hold it together"
    },
    "publisher": "Gizem Akdag (@gizakdag)",
    "kind": "social-post",
    "designer": "Gizem Akdag",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T08:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2109369476705914922",
      "author": "Gizem Akdag",
      "handle": "gizakdag",
      "date": "2026-10-11",
      "lang": "en",
      "text": "Branding explorations with the latest AI models. As a brand designer, I was curious to see how far they've come. Thoughts?\n\nBloomhead\nLogo: Midjourney V8.2\nBranding: Opus 5.5",
      "hasMedia": true,
      "photo": 2
    }
  },
  {
    "id": "x-rushilshah_life-264202-01",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "SÉLEN perfume in a blur of light",
    "category": "practice",
    "tag": "Poster",
    "ai": true,
    "url": "https://x.com/rushilshah_life/status/1936042041760264202/photo/1",
    "source": "link-only",
    "focus": {
      "zh": "作者用 Midjourney 探索的香水品牌方向 SÉLEN：人像被拉成橙色和蓝紫色的光痕，五官都化开，只有手里那只竖纹玻璃瓶是清楚的；顶上一行细衬线品牌字，底部一句「Unseen • Yet unforgettable.」，四周留着圆角黑边。",
      "en": "SÉLEN, a perfume direction the maker explored in Midjourney: the figure smears into streaks of orange and blue-violet light until the face dissolves, and only the ribbed glass bottle in the hand stays sharp; a thin serif wordmark at the top, one line at the bottom, 'Unseen • Yet unforgettable.', inside a rounded black frame."
    },
    "application": {
      "zh": "只让产品清楚，模糊本身就在说“看不见的香味”",
      "en": "Keep only the product sharp; the blur itself says scent"
    },
    "publisher": "Rushil Shah (@rushilshah_life)",
    "kind": "social-post",
    "designer": "Rushil Shah",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T08:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1936042041760264202",
      "author": "Rushil Shah",
      "handle": "rushilshah_life",
      "date": "2025-06-20",
      "lang": "en",
      "text": "Exploring branding directions using Midjourney.",
      "hasMedia": true,
      "photo": 1
    }
  },
  {
    "id": "x-wozu_co-101043",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A pixel dog on a portfolio hero",
    "category": "practice",
    "tag": "Web",
    "ai": true,
    "url": "https://x.com/wozu_co/status/2042171413407101043",
    "source": "link-only",
    "focus": {
      "zh": "白底首屏只有两行斜体衬线大标题、一段说明和两个按钮，底部一条像素画场景：沙发、绿植、坐在台灯下敲电脑的人；点沙发上的黑狗，它跳下来去闻绿植再跑回原位。作者说 Claude Code 写需求，Nano Banana 画像素图，Firefly 做动画。",
      "en": "A white hero with only two lines of big italic serif, a short paragraph and two buttons, above a strip of pixel art: a sofa, a plant and a man typing under a desk lamp; click the black dog on the sofa and it hops down, sniffs the plant and runs back. The maker says Claude Code wrote the spec, Nano Banana drew the pixels and Firefly animated them."
    },
    "application": {
      "zh": "干净的首屏留一个可点的小角色，图和动画分给不同的 AI 工具",
      "en": "Leave one clickable character in a plain hero; split drawing and animation across AI tools"
    },
    "publisher": "wozu (@wozu_co)",
    "kind": "social-post",
    "designer": "wozu",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T08:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2042171413407101043",
      "author": "wozu",
      "handle": "wozu_co",
      "date": "2026-04-09",
      "lang": "en",
      "text": "vibecoded animation on my website\n\nNow you can click the dog, and it'll go sniff the plant - totally important roi feature.\n\nStack:\n- Obisdian - to describe, note, keep context\n- Claude Code - write spec \n- Nano Banana - generate intial graphic\n- Firefly - animate the assate\n-",
      "hasMedia": true
    }
  },
  {
    "id": "x-designerdaniyel-414535",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A portfolio of four folders",
    "category": "practice",
    "tag": "Web",
    "ai": true,
    "url": "https://x.com/designerdaniyel/status/2108100551892414535",
    "source": "link-only",
    "focus": {
      "zh": "作者说是对 Claude（Opus 5.5）描述着做的作品集：浅灰底中央一句「I'm Dan / Product designer」，四周散着 About、Projects、Playground 三个彩色文件夹和一张黑色 Contact me 卡；打开 Playground 是一面可拖动、可缩放的作品墙，Projects 是三张大卡，About 页的人像线稿下有 Short、Long 等按钮切换造型。",
      "en": "A portfolio the maker built by describing it to Claude (Opus 5.5): 'I'm Dan / Product designer' centred on light grey, with three coloured folders, About, Projects and Playground, and a black Contact me card scattered around it; Playground opens onto a wall of work you can drag and zoom, Projects onto three big cards, and buttons such as Short and Long restyle the line portrait on the About page."
    },
    "application": {
      "zh": "用桌面文件夹当导航，作品多的部分做成可拖动的画布",
      "en": "Desktop folders as navigation, a draggable canvas for the bulk of the work"
    },
    "publisher": "Dan | D33 (@designerdaniyel)",
    "kind": "social-post",
    "designer": "Dan",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T08:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2108100551892414535",
      "author": "Dan | D33",
      "handle": "designerdaniyel",
      "date": "2026-10-08",
      "lang": "en",
      "text": "Really happy with how my portfolio turned out.  \n\nIf it can be imagined, it can be built just by describing it. Made with Claude (opus 5.5)",
      "hasMedia": true
    }
  },
  {
    "id": "x-hayashimon1-406859",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A rainy-night coin laundry in Blender",
    "category": "practice",
    "tag": "Motion",
    "ai": true,
    "url": "https://x.com/hayashimon1/status/2108913484805406859",
    "source": "link-only",
    "focus": {
      "zh": "作者只给 Claude Opus 5.5 下指令、自己不碰 Blender，搭出一间雨夜里的投币洗衣店：日光灯管、叠放的不锈钢烘干机和洗衣机、编号牌和价签、蓝色水桶、窗外斜落的雨；镜头慢慢推进。串里写了完整流程：先给目标图，再逐处指出哪里不像让它改。",
      "en": "A coin laundry on a rainy night that the maker built only by instructing Claude Opus 5.5, never touching Blender: strip lights, stacked steel dryers and washers with number plates and price tags, a blue bucket, rain slanting past the window, the camera slowly pushing in. The thread lays out the process: give it a target image, then point out what doesn't match until it fixes each part."
    },
    "application": {
      "zh": "先给模型一张目标图，再一层层指出哪里不像，让它逐处改",
      "en": "Give the model a target image, then point out what looks wrong, layer by layer"
    },
    "publisher": "ハヤシモン (@hayashimon1)",
    "kind": "social-post",
    "designer": "Hayashimon",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T08:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2108913484805406859",
      "author": "ハヤシモン AI×3Dクリエイター",
      "handle": "hayashimon1",
      "date": "2026-10-10",
      "lang": "ja",
      "text": "Claude Opus 5.5への指示でBlenderで雰囲気あるコインランドリーの3DCGを作成しました。\nBlenderを手動で操作することなく、すべてプロンプトだけで構築してみました。\n基本的な制作の流れはリプで⬇️",
      "hasMedia": true
    }
  },
  {
    "id": "onceagain",
    "name": "Once Again",
    "category": "landing",
    "tag": "Commerce",
    "url": "https://www.onceagain.au/",
    "source": "link-only",
    "focus": {
      "zh": "模糊的钴蓝色“ONCE AGAIN”大字叠在空旷办公室中的蓝色沙发上，下方标注“99.1% Waste”与“plus 8 bolts and 56 screws” → 材料清单式文案“Fifty two t-shirts. 364 Ocean-bound PET bottles…”，在衬线与无衬线之间逐词切换 → “Waste, reimagined.”铺在回收毡特写背景上，配“Australian Made”等胶囊标签 → 横向材料卡片（Frame / Foam），用实物照片配等宽字体说明来源",
      "en": "Blurred cobalt \"ONCE AGAIN\" over a blue sofa in an empty office, with \"99.1% Waste\" and \"plus 8 bolts and 56 screws\" below → a parts-list paragraph, \"Fifty two t-shirts. 364 Ocean-bound PET bottles…\", switching between serif and sans word by word → \"Waste, reimagined.\" on a recycled-felt close-up, with pill tags like \"Australian Made\" → a row of material cards (Frame / Foam) pairing real-material photos with mono captions"
    },
    "application": {
      "zh": "可持续产品发布页、材料溯源叙事",
      "en": "Sustainable product launches and pages that tell a material's origin story"
    },
    "publisher": "Once Again",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T07:01:11.076Z",
    "verification": "official-public-source",
    "mobile": "not-tested",
    "via": "https://onepagelove.com/once-again"
  },
  {
    "id": "x-pacocoursey-323202",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Components that draw their own placeholder",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/pacocoursey/status/1428057307670323202",
    "source": "link-only",
    "focus": {
      "zh": "一个开关让每个组件按自己的尺寸画出占位，数据回来时布局不跳。",
      "en": "One switch makes every component draw a placeholder at its own size, so nothing jumps when data arrives."
    },
    "application": {
      "zh": "让组件自己负责加载态，骨架屏不用另画一套，也不会和真实布局对不上",
      "en": "Let each component own its loading state, so the skeleton never drifts from the real layout"
    },
    "publisher": "Paco (@pacocoursey)",
    "kind": "social-post",
    "designer": "Paco",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1428057307670323202",
      "author": "Paco",
      "handle": "pacocoursey",
      "date": "2021-08-18",
      "lang": "en",
      "text": "Components that placeholder themselves",
      "hasMedia": true
    }
  },
  {
    "id": "x-jordienr-983854",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Type a number, get a time range",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/jordienr/status/2012005055373983854",
    "source": "link-only",
    "focus": {
      "zh": "敲“12”就给出最近 12 分钟、小时、天，超出套餐的那项挂 TEAM 标。",
      "en": "Type “12” and get the last 12 minutes, hours or days, with a TEAM badge on the range your plan lacks."
    },
    "application": {
      "zh": "预设之外接受随手敲的数字，按几种单位解释给人挑；套餐限制写在选项上，而不是点了才报错",
      "en": "Beside the presets, accept a bare number and offer it in several units; mark plan limits on the option instead of erroring after the click"
    },
    "publisher": "jordi (@jordienr)",
    "kind": "social-post",
    "designer": "jordi",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2012005055373983854",
      "author": "jordi",
      "handle": "jordienr",
      "date": "2026-01-16",
      "lang": "en",
      "text": "add dynamic helpers to your date picker",
      "hasMedia": true
    }
  },
  {
    "id": "x-nonzeroexitcode-976190",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Hover that keeps up while you scroll",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/nonzeroexitcode/status/2060458318619976190",
    "source": "link-only",
    "focus": {
      "zh": "浏览器滚动时不更新悬停，这个库每帧检查光标下是哪一行，高亮跟着滚。",
      "en": "Browsers skip hover updates while scrolling; this library checks the row under the cursor every frame."
    },
    "application": {
      "zh": "长列表和表格里有悬停预览时，滚动中也让悬停跟上，否则看到的不是指着的那一行",
      "en": "In long lists with hover previews, keep hover in step while scrolling, or what shows is not the row you point at"
    },
    "publisher": "daniel petho (@nonzeroexitcode)",
    "kind": "social-post",
    "designer": "daniel petho",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2060458318619976190",
      "author": "daniel petho",
      "handle": "nonzeroexitcode",
      "date": "2026-05-29",
      "lang": "en",
      "text": "browsers mostly skip updating hover state while you scroll\n\nso I made super-hover, a tiny utility library that checks what's under your cursor every frame!\n\n`pnpm add super-hover`",
      "hasMedia": true
    }
  },
  {
    "id": "x-mitchellh-112947",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A lock cursor at the password prompt",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/mitchellh/status/1836916194286112947",
    "source": "link-only",
    "focus": {
      "zh": "终端在问密码时光标变成小锁，打开安全输入，点盾牌图标看原因。",
      "en": "At a password prompt the cursor becomes a lock, Secure Input turns on, and a shield icon explains why."
    },
    "application": {
      "zh": "安全状态变了就给一个看得见的标记，并在原地解释它，而不是悄悄开关",
      "en": "When a security state changes, show a visible sign and explain it in place instead of switching silently"
    },
    "publisher": "Mitchell Hashimoto (@mitchellh)",
    "kind": "social-post",
    "designer": "Mitchell Hashimoto",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1836916194286112947",
      "author": "Mitchell Hashimoto",
      "handle": "mitchellh",
      "date": "2024-09-19",
      "lang": "en",
      "text": "When Ghostty detects a password input prompt, it now changes the cursor to a lock and on macOS enables the secure input API. When the secure input API is enabled, we show a neat, animated icon that explains what's going on when clicked. Another example of native UI wins (imo).",
      "hasMedia": true
    }
  },
  {
    "id": "x-shadcn-330858",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A command menu that says what Enter does",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/shadcn/status/1923070905204330858",
    "source": "link-only",
    "focus": {
      "zh": "命令菜单底栏随选中项改写：颜色是 Enter 复制 OKLCH，组件是 ⌘C 复制安装命令。",
      "en": "The footer changes with the selection: Enter copies OKLCH on a colour, ⌘C the install command on a component."
    },
    "application": {
      "zh": "底栏随选中项改写快捷键说明，同一个列表里不同类型的结果就能各有各的主操作",
      "en": "Rewrite the shortcut hints for the selected item, so each kind of result in one list gets its own main action"
    },
    "publisher": "shadcn (@shadcn)",
    "kind": "social-post",
    "designer": "shadcn",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1923070905204330858",
      "author": "shadcn",
      "handle": "shadcn",
      "date": "2025-05-15",
      "lang": "en",
      "text": "Working on a new Command Menu to surface more context where you need it:\n\n- Colors in all formats. Enter to copy oklch or cmd+c for other format\n- Shortcut to copy cli command for components\n- Remembers your color format & package manager\n\nSmall UX wins. Huge impact for docs.",
      "hasMedia": true
    }
  },
  {
    "id": "x-flornkm-503257",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Avatar upload that removes the background",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/flornkm/status/1991577785601503257",
    "source": "link-only",
    "focus": {
      "zh": "上传头像时外圈刻度转着抠掉背景，再切到会员卡预览成品。",
      "en": "A ring of ticks spins while the avatar’s background is removed, then a tab previews it on the member card."
    },
    "application": {
      "zh": "处理要几秒时，把进度放在结果会出现的位置，再顺手预览这张图会用在哪里",
      "en": "When processing takes seconds, show progress where the result will appear, then preview where the image will be used"
    },
    "publisher": "Florian (@flornkm)",
    "kind": "social-post",
    "designer": "Florian",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1991577785601503257",
      "author": "Florian",
      "handle": "flornkm",
      "date": "2025-11-20",
      "lang": "en",
      "text": "This avatar upload interaction with automatic background removal remains one of my favorites",
      "hasMedia": true
    }
  },
  {
    "id": "x-dev_ya-738364",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A code input from typo to verified",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/dev_ya/status/2119614657371738364",
    "source": "link-only",
    "focus": {
      "zh": "验证码可从邮件一键填入；填错整排变红，写明还剩 2 次。",
      "en": "The code fills from Mail in one tap; a wrong one turns the row red and says 2 attempts are left."
    },
    "application": {
      "zh": "错误提示写剩几次和下一步，不只说“错了”；能代填的就给出来源",
      "en": "An error should say how many tries remain and what to do next, not just that it failed; when the code can be filled for the user, show where it came from"
    },
    "publisher": "Yanis Lebzar (@dev_ya)",
    "kind": "social-post",
    "designer": "Yanis Lebzar",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2119614657371738364",
      "author": "Yanis Lebzar",
      "handle": "dev_ya",
      "date": "2026-11-09",
      "lang": "en",
      "text": "OTP input, from typo to verified ✨\n\nUsed @motiondotdev",
      "hasMedia": true
    }
  },
  {
    "id": "x-obsdmd-239950",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Markdown Gamepad",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/obsdmd/status/2128198168366239950",
    "source": "link-only",
    "focus": {
      "zh": "键盘区换成格式面板和方向键手柄，手机上移光标、选字、缩进不用离开拇指区。",
      "en": "The keyboard area swaps to a format panel and a d-pad for moving, selecting and indenting on a phone."
    },
    "application": {
      "zh": "手机上难的是选中和移动，不是打字；把这些操作做成键盘位置的专用面板，拇指不用离开原处",
      "en": "On a phone the hard part is selecting and moving, not typing; give those actions a panel where the keyboard sits so the thumb stays put"
    },
    "publisher": "Obsidian (@obsdmd)",
    "kind": "social-post",
    "designer": "Obsidian",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2128198168366239950",
      "author": "Obsidian",
      "handle": "obsdmd",
      "date": "2026-12-02",
      "lang": "en",
      "text": "Obsidian 1.16.0 is now available for early access, introducing a beautiful native interface for iOS and Android!\n\nThis update features a unique new input we call the Markdown Gamepad. The most efficient way to write, edit, and format Markdown on mobile.",
      "hasMedia": true
    }
  },
  {
    "id": "x-0xnichy-651948",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Show the first frame before it moves",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/0xnichy/status/2121646368284651948",
    "source": "link-only",
    "focus": {
      "zh": "先用 HTML 画出第一帧，再让脚本接着动，加载时不会是一块灰。",
      "en": "Draw the first frame in HTML and let the script take over, so loading never shows a grey block."
    },
    "application": {
      "zh": "视频先挂海报图，动画先在 HTML 里渲染初始状态，动起来之前就有东西可看",
      "en": "Give video a poster and render an animation’s initial state in HTML, so there is something to see before it moves"
    },
    "publisher": "nichy (@0xnichy)",
    "kind": "social-post",
    "designer": "nichy",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2121646368284651948",
      "author": "nichy",
      "handle": "0xnichy",
      "date": "2026-11-14",
      "lang": "en",
      "text": "design eng tip for loading visual content. show the first frame before the motion is ready.\n\ni learned this the hard way and had an anxiety inducing janky website for 2 days.\n\nfor video, use a poster image until the video has a frame ready to play. for a javascript composition, render its initial state in html, then let react take over.",
      "hasMedia": true
    }
  },
  {
    "id": "x-kvnkld-109241",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "An empty state that previews its agents",
    "category": "practice",
    "tag": "Interaction",
    "ai": true,
    "url": "https://x.com/kvnkld/status/2041514329439109241",
    "source": "link-only",
    "focus": {
      "zh": "空状态后面一排半透明卡片轮流亮起示例，先让人看到填满后的样子。",
      "en": "Faded cards behind the empty state light up one example at a time, showing what will fill it."
    },
    "application": {
      "zh": "空状态里放“填满之后的样子”，人先看到结果，再去点添加；作者说是用 Claude Code 做的",
      "en": "Show the empty state what will fill it, so people see the result before they add the first one; the maker says it was built with Claude Code"
    },
    "publisher": "Kevin (@kvnkld)",
    "kind": "social-post",
    "designer": "Kevin",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2041514329439109241",
      "author": "Kevin",
      "handle": "kvnkld",
      "date": "2026-04-07",
      "lang": "en",
      "text": "Empty State & Navigation - built with Claude Code",
      "hasMedia": true
    }
  },
  {
    "id": "x-mbarvian-333605",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "NumberFlow",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/mbarvian/status/1846234563695333605",
    "source": "link-only",
    "focus": {
      "zh": "只滚动变了的那几位数字，格式交给 Intl.NumberFormat。",
      "en": "Only the digits that change roll, and Intl.NumberFormat handles the formatting."
    },
    "application": {
      "zh": "数字变化时让人看出哪几位变了、往哪个方向变，格式交给本地化规则",
      "en": "When a number changes, show which digits moved and which way, and leave the formatting to the locale"
    },
    "publisher": "Max Barvian (@mbarvian)",
    "kind": "social-post",
    "designer": "Max Barvian",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1846234563695333605",
      "author": "Max Barvian",
      "handle": "mbarvian",
      "date": "2024-10-15",
      "lang": "en",
      "text": "Introducing <NumberFlow/> for React:\nTransition, format, and localize numbers.\n\nBuilt on Intl.NumberFormat and Web Animations. Dependency-free. Accessible. Customizable.",
      "hasMedia": true
    }
  },
  {
    "id": "x-colmtuite-373562",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A switch whose colour travels with the thumb",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/colmtuite/status/1876362488440373562",
    "source": "link-only",
    "focus": {
      "zh": "开关底色放进伪元素和圆钮一起走，颜色不会先于圆钮到位。",
      "en": "The switch fill lives in a pseudo-element that slides with the thumb, so colour never arrives first."
    },
    "application": {
      "zh": "状态色绑在会动的部件上，开关和分段控件就不会出现“颜色先到、位置后到”",
      "en": "Tie the state colour to the moving part, so switches and segmented controls never show the colour before the position"
    },
    "publisher": "Colm Tuite (@colmtuite)",
    "kind": "social-post",
    "designer": "Colm Tuite",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1876362488440373562",
      "author": "Colm Tuite",
      "handle": "colmtuite",
      "date": "2025-01-06",
      "lang": "en",
      "text": "Pro tip: use a pseudo element for your Switch component background, so it transitions with the thumb, rather than changing color before the thumb settles.",
      "hasMedia": true
    }
  },
  {
    "id": "x-maybepratikk-033684",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A tooltip that flips when there is no room",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/maybepratikk/status/2124777974235033684",
    "source": "link-only",
    "focus": {
      "zh": "一行 CSS 让提示气泡上方放不下时自动开到下方，不用 JavaScript 量位置。",
      "en": "One line of CSS flips the tooltip below when there is no room above, with no JavaScript measuring."
    },
    "application": {
      "zh": "贴着窗口边缘的按钮最容易让提示被裁掉，翻转交给浏览器",
      "en": "Buttons at the window edge are where tooltips get clipped; let the browser do the flip"
    },
    "publisher": "Pratik (@maybepratikk)",
    "kind": "social-post",
    "designer": "Pratik",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2124777974235033684",
      "author": "Pratik",
      "handle": "maybepratikk",
      "date": "2026-11-23",
      "lang": "en",
      "text": "design tip:\n\nanchor your tooltip with CSS and add:\nposition-try-fallbacks: flip-block;\n\nwhen there's no room above, the browser opens it below for you, with no JavaScript to do the measuring.",
      "hasMedia": true
    }
  },
  {
    "id": "x-nicolvsmvrx-483644",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Notifications that stretch like gum",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/nicolvsmvrx/status/2085390634475483644",
    "source": "link-only",
    "focus": {
      "zh": "通知叠成一串，往下拉像口香糖一样拉长，松手全部收起。",
      "en": "Stacked notifications stretch like gum when pulled down and all close on release."
    },
    "application": {
      "zh": "一次关掉一堆通知用一个手势，拉伸本身告诉人“再拉就关”；弹性和黏度做成可调参数",
      "en": "One gesture dismisses the whole stack, and the stretch itself says a little further will close it; stiffness and goo are tunable"
    },
    "publisher": "Nicolas (@nicolvsmvrx)",
    "kind": "social-post",
    "designer": "Nicolas",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2085390634475483644",
      "author": "Nicolas",
      "handle": "nicolvsmvrx",
      "date": "2026-08-06",
      "lang": "en",
      "text": "Notifications stack, stretch like gum, and close by pulling them down.",
      "hasMedia": true
    }
  },
  {
    "id": "x-sebjvidal-512197",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A tint picker that previews the app",
    "category": "practice",
    "tag": "Interaction",
    "url": "https://x.com/SebJVidal/status/1678100030165512197",
    "source": "link-only",
    "focus": {
      "zh": "选主题色时，上方用真实组件拼的应用小样跟着换色。",
      "en": "As you pick a tint, an app preview built from real components changes colour with it."
    },
    "application": {
      "zh": "外观设置别只给色块，让人在真实界面上看到颜色会落在哪里",
      "en": "Do not offer bare swatches in appearance settings; show where the colour lands in the real interface"
    },
    "publisher": "Seb Vidal (@SebJVidal)",
    "kind": "social-post",
    "designer": "Seb Vidal",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T09:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1678100030165512197",
      "author": "Seb Vidal",
      "handle": "SebJVidal",
      "date": "2023-07-09",
      "lang": "en",
      "text": "Took some time, but here’s a Tint Colour settings screen for an upcoming app I’m working on 🌈👀\n\nThe animation comprises of _actual_ UIKit components, so dark mode, dynamic type, etc. are fully supported. Also, couldn’t resists using the private variableBlur CAFilter! 😁",
      "hasMedia": true
    }
  },
  {
    "id": "x-dilumsanjaya-582082",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Strawberry Corner, a café you can wander",
    "category": "practice",
    "tag": "Web",
    "ai": true,
    "url": "https://x.com/DilumSanjaya/status/2111864428010582082",
    "source": "link-only",
    "focus": {
      "zh": "用 Opus 5.5 做的小咖啡店网站概念：左边一栋手绘感的三维街角小楼，右边是菜单、单品详情、活动日历和购物袋，衬线斜体标题、草莓红按钮和便签纸贴条把每一页都包成同一家店。作者先画了一张店的插画，再一页页和 Opus 来回商量、给设计意见。",
      "en": "A small coffee-shop site concept made with Opus 5.5: a hand-drawn-looking 3D corner building on the left, and on the right a menu, product details, an events calendar and a basket, with italic serif titles, strawberry-red buttons and paper-tape labels wrapping every page in the same shop. The maker drew the shop first, then went page by page with Opus, giving design feedback."
    },
    "application": {
      "zh": "先画一张定调的插画，再逐页和模型商量，整站跟着那张图走",
      "en": "Draw one illustration that sets the tone, then work page by page with the model so the site follows it"
    },
    "publisher": "Dilum Sanjaya (@DilumSanjaya)",
    "kind": "social-post",
    "designer": "Dilum Sanjaya",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T12:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2111864428010582082",
      "author": "Dilum Sanjaya",
      "handle": "DilumSanjaya",
      "date": "2026-10-18",
      "lang": "en",
      "text": "A cozy website concept for a small coffee shop. \n\nDesigned to give customers a warm, unique experience they’ll love and keep coming back to.\n\nMade with Opus 5.5",
      "hasMedia": true
    }
  },
  {
    "id": "x-devxnuj-581717-01",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Polished Snow in dithered sunlight",
    "category": "practice",
    "tag": "Illustration",
    "ai": true,
    "url": "https://x.com/devxnuj/status/2081344559389581717/photo/1",
    "source": "link-only",
    "focus": {
      "zh": "品牌设计师用 Midjourney 给 Polished Snow 做的品牌图片：希腊神庙、橄榄树、白屋和远山，全部做成点阵抖动的像素质感，色调是暖粉、赭石和淡蓝。这一张是神庙。",
      "en": "Brand imagery a brand designer made with Midjourney for Polished Snow: a Greek temple, olive trees, white houses and distant mountains, all rendered as dithered pixel texture in warm pink, ochre and pale blue. This picture is the temple."
    },
    "application": {
      "zh": "整套图统一成一种抖动点阵质感，题材再多也像同一个品牌",
      "en": "Give every image the same dithered texture, and varied subjects still read as one brand"
    },
    "publisher": "Dev Nath (@devxnuj)",
    "kind": "social-post",
    "designer": "Dev Nath",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T12:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2081344559389581717",
      "author": "Dev Nath",
      "handle": "devxnuj",
      "date": "2026-07-26",
      "lang": "en",
      "text": "Brand imagery made with Midjourney for Polished Snow",
      "hasMedia": true,
      "photo": 1
    }
  },
  {
    "id": "x-marcelkargul-049121-01",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Stellar on two red stamps",
    "category": "practice",
    "tag": "Print",
    "ai": true,
    "url": "https://x.com/marcelkargul/status/2046963422756049121/photo/1",
    "source": "link-only",
    "focus": {
      "zh": "用 Figma 和 Midjourney 做的品牌延展，做成两枚邮票：一枚是橙红单色线描的地铁站台，压着大号无衬线小写字“stellar”；另一枚一半留白写一句标语，一半是车厢里看窗外的女孩。编号 01、02 让它像一套。",
      "en": "Branding work in progress made with Figma and Midjourney, shown as two stamps: one is a single-colour orange-red line drawing of a metro platform under a big lowercase sans “stellar”; the other is half blank space with a tagline and half a girl looking out of a train window. Numbers 01 and 02 make them a set."
    },
    "application": {
      "zh": "AI 只出单色插图，排版、齿孔边和编号在 Figma 里收成一套",
      "en": "Let the AI make only single-colour drawings; type, perforated edges and numbering are set in Figma"
    },
    "publisher": "Marcel (@marcelkargul)",
    "kind": "social-post",
    "designer": "Marcel Kargul",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T12:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2046963422756049121",
      "author": "Marcel",
      "handle": "marcelkargul",
      "date": "2026-04-22",
      "lang": "en",
      "text": "branding work in progress…\n\nmade with Figma and Midjourney",
      "hasMedia": true,
      "photo": 1
    }
  },
  {
    "id": "x-designbyaron-322602-01",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A race car on a red band",
    "category": "practice",
    "tag": "Poster",
    "ai": true,
    "url": "https://x.com/designbyaron/status/1985427160891322602/photo/1",
    "source": "link-only",
    "focus": {
      "zh": "设计工作室负责人用 Midjourney 给一个未公开客户做的品牌视觉探索：黑底上一条红色横带，一辆赛车的侧影压在红白交界处，背景是速度拉出的细横线。同组还有弯道俯视和低角度跟拍。",
      "en": "A brand visual exploration a studio founder made with Midjourney for an undisclosed client: a red band across black, a race car silhouette sitting on the line where red meets white, fine speed lines behind. The same set has a bird’s-eye curve and a low tracking shot."
    },
    "application": {
      "zh": "只用黑、白、一抹红，一组图靠同一种色块切分保持一致",
      "en": "Black, white and one red; the same colour split keeps the set consistent"
    },
    "publisher": "aron (@designbyaron)",
    "kind": "social-post",
    "designer": "Aron",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T12:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1985427160891322602",
      "author": "aron",
      "handle": "designbyaron",
      "date": "2025-11-03",
      "lang": "en",
      "text": "branding visual exploration for [redacted] with midjourney",
      "hasMedia": true,
      "photo": 1
    }
  },
  {
    "id": "x-the_sycomore-451004-01",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Kido, a brand from three models",
    "category": "practice",
    "tag": "Branding",
    "ai": true,
    "url": "https://x.com/The_Sycomore/status/2047741485219451004/photo/1",
    "source": "link-only",
    "focus": {
      "zh": "作者试着让每个模型只做它最擅长的：Recraft V4 出软糖一样的“Kido”字标，Midjourney 出彩色花瓣的视觉语言，GPT-Image-2 把两者拼成整套品牌手册（标志变体、图标、标语页、周边、户外广告、App 界面）。一张图把流程和成品都摆了出来。",
      "en": "The maker tried giving each model only what it does best: Recraft V4 for the gummy “Kido” wordmark, Midjourney for the colourful petal language, and GPT-Image-2 to combine them into a full kit (logo variants, icons, a tagline page, merch, outdoor ads, app screens). One image shows both the process and the result."
    },
    "application": {
      "zh": "按模型分工：一个出标志、一个出视觉语言、一个拼成整套延展",
      "en": "Split the work by model: one for the mark, one for the visual language, one to build the kit"
    },
    "publisher": "Sycomore (@The_Sycomore)",
    "kind": "social-post",
    "designer": "Sycomore",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T12:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2047741485219451004",
      "author": "Sycomore",
      "handle": "The_Sycomore",
      "date": "2026-04-24",
      "lang": "en",
      "text": "Inspired by @jameygannon's post, I tried to see if it was possible to create a brand by using different models only for what they’re best at.\n\nRecraft V4 for the logo, Midjourney for the aesthetic, GPT-Image-2 for the kit .\n\nAnd… it’s surprising.",
      "hasMedia": true,
      "photo": 1
    }
  },
  {
    "id": "x-grinkevych-900523-01",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "Fifty tea-note icons",
    "category": "practice",
    "tag": "Illustration",
    "ai": true,
    "url": "https://x.com/grinkevych/status/1902779435280900523/photo/1",
    "source": "link-only",
    "focus": {
      "zh": "作者为一家日本茶店用 Midjourney 做了 50 多个茶味图标：花、果、坚果、木头、冰糖、矿石，白底、同样的角度和光线，像一组悬浮的产品照。串里写了做法：每个都保持一致的光和角度，糖和盐这类就拉近到微距，有些东西不写原名才画得对。",
      "en": "Fifty-plus tea tasting-note icons the maker made with Midjourney for a Japanese tea shop: flowers, fruit, nuts, wood, rock sugar, minerals, on white with the same angle and light, like floating product shots. The thread explains the method: keep light and angle consistent, go macro for things like sugar and salt, and describe some things without their names to get them right."
    },
    "application": {
      "zh": "整套图标先定死角度、光线和背景，再一个个生成",
      "en": "Fix angle, light and background for the whole set before generating each icon"
    },
    "publisher": "dmytro (@grinkevych)",
    "kind": "social-post",
    "designer": "Dmytro Grinkevych",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T12:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "1902779435280900523",
      "author": "dmytro",
      "handle": "grinkevych",
      "date": "2025-03-20",
      "lang": "en",
      "text": "Last year, I made 50+ realistic tea tasting notes icons with Midjourney for a client managing a Japanese tea shop.\n\nThe whole thing turned out pretty fun, so here is a quick breakdown with close-ups.\n\n1/🧵",
      "hasMedia": true,
      "photo": 1
    }
  },
  {
    "id": "bilibili-BV1dGJQ69EfM",
    "translations": {
      "en": {
        "status": "draft"
      }
    },
    "name": "A hilltop shop that holds a portfolio",
    "category": "practice",
    "tag": "Web",
    "ai": true,
    "url": "https://www.bilibili.com/video/BV1dGJQ69EfM/",
    "source": "link-only",
    "focus": {
      "zh": "作者和 Claude 一起做的个人网站，从建模到宣传片都是：先是一块方块小岛，点进去就第一人称沿着溪水爬山，有晴雨、黄昏和星空，林子里有宝箱和僵尸；山顶一家白色便利店，货架上的每张唱片就是一件作品，点开看视频。",
      "en": "A personal site the maker built with Claude, from the modelling to this promo: a block-built island you click into, then a first-person hike up a stream through sun, rain, dusk and stars, with chests and zombies in the woods; at the top a white convenience store whose shelf of records is the portfolio, each one opening a video."
    },
    "application": {
      "zh": "把作品集变成一个地方：作品是货架上的东西，浏览就是走过去拿",
      "en": "Make the portfolio a place: the work sits on shelves and browsing means walking up to it"
    },
    "publisher": "王师傅有1说1",
    "kind": "platform-video",
    "designer": "王师傅有1说1",
    "checkedAt": "2026-12-03",
    "addedAt": "2026-12-03T12:00:00.000Z",
    "verification": "public-video",
    "mobile": "not-tested",
    "video": {
      "platform": "bilibili",
      "id": "BV1dGJQ69EfM",
      "channel": "王师傅有1说1",
      "channelUrl": "https://space.bilibili.com/267661950",
      "date": "2026-10-16",
      "seconds": 62,
      "poster": {
        "url": "https://i1.hdslb.com/bfs/archive/ab286b6bdeea2337879c970157f97ace3af24f03.jpg@640w_360h_1c.webp",
        "width": 640,
        "height": 360
      }
    }
  }
];

// RFC-003: task-scoped topics. linksCheckedAt records that each link answered HTTP 200;
// each item's checkedAt is when its note was compared with the live page. Lovable serves a bot
// challenge to scripted and automated-browser requests and stays out until someone checks it by hand.
export const inspirationTopics = [
  {
    "id": "saas-home",
    "title": { "zh": "SaaS 首页", "en": "SaaS homepages" },
    "task": { "zh": "为一个数字产品的首页找结构参考：主张、产品画面和行动入口如何排序。", "en": "Find structure for a digital product's homepage: how the claim, product view and call to action are ordered." },
    "items": ["linear", "notion", "raycast", "resend", "cursor", "v0", "impeccable", "framer", "obsidian", "plausible"],
    "linksCheckedAt": "2026-10-29"
  },
  {
    "id": "startup-home",
    "title": { "zh": "初创公司首页", "en": "Startup homepages" },
    "task": { "zh": "看初创公司怎样在一屏内讲清产品，并用产品画面、数字或代码建立信任。", "en": "See how startups explain the product in one screen and earn trust with product views, numbers or code." },
    "items": ["attio", "ramp", "cal-com", "rive", "tldraw", "pitch", "linear", "resend", "raycast", "cursor", "v0"],
    "linksCheckedAt": "2026-11-01"
  }
];

// Outside directories, linked only. `kind` groups them on the home page; listing one is not an endorsement.
export const inspirationSources = [
  { "name": "Lapa Ninja", "url": "https://www.lapa.ninja/", "kind": "references", "type": { "zh": "落地页合集", "en": "Landing galleries" } },
  { "name": "Curated", "url": "https://curated.design/", "kind": "references", "type": { "zh": "视觉参考", "en": "Visual references" } },
  { "name": "Mobbin", "url": "https://mobbin.com/", "kind": "references", "type": { "zh": "产品界面参考", "en": "Product references" } },
  { "name": "Landingfolio", "url": "https://www.landingfolio.com/", "kind": "references", "type": { "zh": "落地页与区块", "en": "Landing & sections" } },
  { "name": "Framer Templates", "url": "https://www.framer.com/marketplace/templates/", "kind": "code", "type": { "zh": "网站模板", "en": "Site templates" } },
  { "name": "21st.dev", "url": "https://21st.dev/community/components", "kind": "code", "type": { "zh": "React 组件", "en": "React components" } },
  { "name": "shadcn/ui", "url": "https://ui.shadcn.com/blocks", "kind": "code", "type": { "zh": "应用区块", "en": "Application blocks" } },
  { "name": "recent.design Skills", "url": "https://recent.design/skills", "kind": "skills", "type": { "zh": "人工精选的设计技能目录", "en": "Curated design skill directory" } },
  { "name": "skills.sh", "url": "https://skills.sh/", "kind": "skills", "type": { "zh": "技能目录与安装", "en": "Skill directory and installer" } }
];
