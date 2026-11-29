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
    "id": "x-mike_andreuzza-200682",
    "name": "Halden app site",
    "category": "practice",
    "tag": "Web",
    "url": "https://x.com/Mike_Andreuzza/status/2114698829803200682",
    "source": "link-only",
    "focus": {
      "zh": "应用官网里手机画面横向滑入，同一台手机配不同的功能标题和要点",
      "en": "An app site where phone screens slide in sideways, the same phone paired with each feature's heading and points"
    },
    "application": {
      "zh": "移动应用的产品页，用同一屏幕依次讲功能",
      "en": "Mobile app product pages that walk through features on one screen"
    },
    "publisher": "Michael Andreuzza (@Mike_Andreuzza)",
    "kind": "social-post",
    "designer": "Michael Andreuzza",
    "checkedAt": "2026-11-02",
    "verification": "public-post",
    "mobile": "not-tested",
    "via": "https://recent.design/i/1u0n947-halden-app-website",
    "post": {
      "id": "2114698829803200682",
      "author": "Michael Andreuzza",
      "handle": "Mike_Andreuzza",
      "date": "2026-10-26",
      "lang": "en",
      "text": "They see me slidin'....",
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
    "url": "https://runwayml.com/",
    "source": "link-only",
    "focus": {
      "zh": "深色影像首屏 → 「Three platforms built on-top of the same models」三栏，每栏一张照片、一段说明和两三个按钮 → 下方用标签页切换三平台",
      "en": "A dark film still as the first screen → “Three platforms built on-top of the same models” in three columns, each with a photo, a paragraph and two or three buttons → tabs below switch between the three"
    },
    "application": {
      "zh": "一家公司多条产品线的分栏介绍",
      "en": "Column layouts for a company with several product lines"
    },
    "publisher": "Runway",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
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
    "url": "https://www.hay.dk/",
    "source": "link-only",
    "focus": {
      "zh": "细字导航 + 居中标志 → 一张大图配衬线大写说明「LIVING ROOM UPDATE /」→ 三张同高的小图，各带设计师署名 → 两张并排",
      "en": "A thin nav with a centred logo → one large image captioned in serif caps “LIVING ROOM UPDATE /” → three equal images, each crediting its designer → two side by side"
    },
    "application": {
      "zh": "家具与生活方式品牌的编辑式首页",
      "en": "Editorial homepages for furniture and lifestyle brands"
    },
    "publisher": "HAY",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-12",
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
    "url": "https://koto.studio/",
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
    "checkedAt": "2026-11-12",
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
    "id": "x-kuro_40-017411",
    "name": "Crosswalk Turns Into a Staircase in the Sky",
    "category": "practice",
    "tag": "VFX",
    "url": "https://x.com/kuro_40/status/2121906990889017411",
    "source": "link-only",
    "focus": {
      "zh": "第一人称视角走向斑马线，路面碎裂坠落，白色条纹升起变成悬浮在云海之上的台阶，人继续一步步往上走，把日常过马路变成超现实的登天之路。",
      "en": "A first-person walk toward a crosswalk turns surreal as the asphalt shatters and falls away, and the white stripes rise into stone steps hanging above the clouds, which the walker keeps climbing."
    },
    "application": {
      "zh": "把日常场景的图形元素变成立体结构",
      "en": "Turning a pattern in an everyday scene into a 3D structure"
    },
    "publisher": "きむらえいじゅん[.mov] (@kuro_40)",
    "kind": "social-post",
    "designer": "きむらえいじゅん[.mov]",
    "checkedAt": "2026-11-20",
    "addedAt": "2026-11-20T03:50:07.114Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2121906990889017411",
      "author": "きむらえいじゅん[.mov]",
      "handle": "kuro_40",
      "date": "2026-11-15",
      "lang": "ja",
      "text": "「日常×VFX」の動画を作っています",
      "hasMedia": true
    }
  },
  {
    "id": "x-worldofio-344364",
    "name": "Unfortunate Allergy – D&D Animated Short",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/worldofio/status/2117724045483344364",
    "source": "link-only",
    "focus": {
      "zh": "World of Io 的手绘 2D 跑团动画短片：一个小地精热情地分享红色药水，结果药水让同伴过敏发作；一本写着“药水不好”的书和一句“掷一个中毒效果”的吐槽，把 D&D 桌游里熟悉的规则笑点变成了一出表情夸张、配有台词字幕的小喜剧。",
      "en": "World of Io's hand-drawn 2D D&D short: a little goblin happily shares red potions, and they set off an allergy in a companion. A book reading \"Potion BAD\" and a cry of \"Roll a POISON effect\" turn a familiar tabletop-rules joke into a small comedy with big expressions and on-screen dialogue."
    },
    "application": {
      "zh": "把跑团规则笑点做成角色表情夸张的短动画",
      "en": "Turning tabletop-game rule jokes into expressive character animation"
    },
    "publisher": "🌏World of Io/IOverse (@worldofio)",
    "kind": "social-post",
    "designer": "🌏World of Io/IOverse",
    "checkedAt": "2026-11-20",
    "addedAt": "2026-11-20T03:50:07.114Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2117724045483344364",
      "author": "🌏World of Io/IOverse",
      "handle": "worldofio",
      "date": "2026-11-03",
      "lang": "en",
      "text": "New D&D Animated Short! Unfortunate Allergy 🤢 #ttrpg #dnd #dnd5e",
      "hasMedia": true
    }
  },
  {
    "id": "x-mizumiya_su-466126",
    "name": "Mini Mizumiya: Munch Time",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/mizumiya_su/status/2118901251060466126",
    "source": "link-only",
    "focus": {
      "zh": "Q版水宫枢面对巨大的汉堡和薯条吃得满脸幸福，镜头外一只手不停递来薯条，她嘴角沾着酱汁、眯眼大嚼，最后又抱上一桶爆米花，夸张的比例和表情让贪吃的可爱感十足。",
      "en": "A chibi Mizumiya Su happily stuffs herself with a giant burger and fries while an off-screen hand keeps feeding her more fries; sauce on her cheek, squinting mid-chew, she ends up hugging a bucket of popcorn, and the oversized food and big expressions make her greed adorable."
    },
    "application": {
      "zh": "用夸张的食物比例和Q版表情放大可爱感",
      "en": "Oversized props and chibi expressions to amplify cuteness"
    },
    "publisher": "水宮枢💬🔁💙FLOW GLOW (@mizumiya_su)",
    "kind": "social-post",
    "designer": "水宮枢💬🔁💙FLOW GLOW",
    "checkedAt": "2026-11-20",
    "addedAt": "2026-11-20T03:50:07.114Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2118901251060466126",
      "author": "水宮枢💬🔁💙FLOW GLOW",
      "handle": "mizumiya_su",
      "date": "2026-11-07",
      "lang": "ja",
      "text": "【みにみや】もぐもぐタイム #hololive #funny #animation https://t.co/jianrzEKN5 @YouTubeより\n\n感想はYouTubeに💬まってます！💙",
      "hasMedia": true
    }
  },
  {
    "id": "x-r4nm4_64-527084",
    "name": "Interactive swirling fog shader",
    "category": "practice",
    "tag": "Generative",
    "url": "https://x.com/r4nM4_64/status/2119862967441527084",
    "source": "link-only",
    "focus": {
      "zh": "rAnMA 自制的雾气着色器：一个白色胶囊角色和鼠标光标在地面上移动时，会搅动厚厚的雾层，划出旋涡和通道，下面的青草地随之露出来，之后雾又慢慢合拢。",
      "en": "rAnMA's own fog shader: as a white capsule character and the mouse cursor move over the ground, they stir the thick fog into swirls and open channels that show the grassy ground below, and then the fog slowly closes back in."
    },
    "application": {
      "zh": "让雾气这种环境元素跟着动作即时流动",
      "en": "Fog and other surroundings that react to movement in real time"
    },
    "publisher": "rAnMA (@r4nM4_64)",
    "kind": "social-post",
    "designer": "rAnMA",
    "checkedAt": "2026-11-20",
    "addedAt": "2026-11-20T03:50:07.114Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2119862967441527084",
      "author": "rAnMA",
      "handle": "r4nM4_64",
      "date": "2026-11-09",
      "lang": "en",
      "text": "Been a bit busy so I almost missed the hype about the fog in the Zelda Ocarina of Time remake.#gamedev #shaders #vfx #ZeldaOcarinaofTimeRemake",
      "hasMedia": true
    }
  },
  {
    "id": "x-jammyjanmo-236023",
    "name": "Bigdude Eats Stuff",
    "category": "practice",
    "tag": "Craft",
    "url": "https://x.com/jammyjanmo/status/2120068254794236023",
    "source": "link-only",
    "focus": {
      "zh": "用积木拍的定格动画：笑眯眯的大块头积木人 Bigdude 在绿色底板上一口吞下真的曲奇，接着是一个糖霜甜甜圈，最后连旁边的小人仔也吃了，只剩一地红色碎块，用最简单的玩具拍出贪吃的喜感。",
      "en": "A brick-built stop-motion: Bigdude, a grinning chunky brick figure on a green baseplate, gulps down a real cookie, then a powdered doughnut, and finally the minifigure standing next to him, leaving red bits behind. Simple toys turned into a funny gluttony gag."
    },
    "application": {
      "zh": "用真实食物配合玩具定格，制造“被吃掉”的错觉",
      "en": "Mix real food with toys in stop-motion to fake an eating effect"
    },
    "publisher": "jammyjanmo (@jammyjanmo)",
    "kind": "social-post",
    "designer": "jammyjanmo",
    "checkedAt": "2026-11-20",
    "addedAt": "2026-11-20T03:50:07.114Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2120068254794236023",
      "author": "jammyjanmo",
      "handle": "jammyjanmo",
      "date": "2026-11-10",
      "lang": "en",
      "text": "Bigdude eats stuff♥️#stopmotion #animation",
      "hasMedia": true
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
    "id": "x-xikhar-997818",
    "name": "Ink-wash platformer made in 24 hours",
    "category": "practice",
    "tag": "Real-time",
    "ai": true,
    "url": "https://x.com/xikhar/status/2117776295534997818",
    "source": "link-only",
    "focus": {
      "zh": "一款 24 小时做出的原创游戏，画面像一幅会动的水墨画：戴斗笠的旅人站在云海边的松树崖顶，攀爬墨色石壁、站上吊台、乘木筏过黑水，红色的门架点缀灰白山崖。作者写明的做法是 AI 生成角色和贴图、Blender 处理模型、three.js 跑在浏览器里。",
      "en": "An original game made in 24 hours that plays like a moving ink-wash painting: a traveller in a straw hat stands on a pine-topped cliff above a sea of clouds, climbs inky rock faces, rides a hanging platform and crosses black water on a raft, with red gate frames against grey cliffs. The stated stack is AI-generated characters and textures, Blender for models and three.js in the browser."
    },
    "application": {
      "zh": "把水墨画风延伸成可探索的三维场景",
      "en": "Carrying an ink-wash look into an explorable 3D world"
    },
    "publisher": "Shikhar (@xikhar)",
    "kind": "social-post",
    "designer": "Shikhar",
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T02:15:37.803Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2117776295534997818",
      "author": "Shikhar",
      "handle": "xikhar",
      "date": "2026-11-04",
      "lang": "en",
      "text": "I made a full original game in 24 hours using AI\n\nStack: Opus 5.5 + Flux 3 Max + GPT Image + Tripo + Blender + Three.js\n\nAnyone can make games now. Full workflow thread and prompt below:\n\n(1/7) https://t.co/peyaAUwZPs",
      "hasMedia": true
    }
  },
  {
    "id": "x-xikhar-122403",
    "name": "Papertrails: an endless papercraft world",
    "category": "practice",
    "tag": "Generative",
    "ai": true,
    "url": "https://x.com/xikhar/status/2122682962647122403",
    "source": "link-only",
    "focus": {
      "zh": "一个无限延伸的纸艺世界：角色走到哪里，纸片做的针叶林、秋天的红叶树、风车村庄和沙漠仙人掌就在周围立起来，像翻开的立体书，季节和地形一路变化。作者说明跑在浏览器里（three.js），完整的提示词和流程也公开了。",
      "en": "An endless papercraft world: wherever the character walks, paper pines, red autumn trees, a windmill village and desert cacti pop up around it like a pop-up book, changing season and terrain as it goes. The author says it runs in the browser with three.js and shares the full prompt and workflow."
    },
    "application": {
      "zh": "用立体书式的出现动画生成无限场景",
      "en": "Pop-up-book entrances for an endless generated scene"
    },
    "publisher": "Shikhar (@xikhar)",
    "kind": "social-post",
    "designer": "Shikhar",
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T02:15:37.803Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2122682962647122403",
      "author": "Shikhar",
      "handle": "xikhar",
      "date": "2026-11-17",
      "lang": "en",
      "text": "Papertrails: an endless papercraft world that pops up around you.\n\nBuilt with Fable 5.2 and Opus 5.5, runs in the browser with three.js\n\nFull prompt and workflow steps below. https://t.co/u4594XQyle",
      "hasMedia": true
    }
  },
  {
    "id": "x-xikhar-353617",
    "name": "A whole medieval town built in Unreal Engine with AI",
    "category": "practice",
    "tag": "Real-time",
    "ai": true,
    "url": "https://x.com/xikhar/status/2114567234857353617",
    "source": "link-only",
    "focus": {
      "zh": "作者让 AI 在 Unreal Engine 里搭出一整座中世纪小城，资产都用 Blender 做：先是红瓦屋顶、广场和葡萄园的鸟瞰，再切到银发角色走过石板广场、木筋墙房屋和挂着招牌的小巷。",
      "en": "The author had AI build an entire medieval town in Unreal Engine, with every asset made in Blender: first aerial views of red-tiled roofs, squares and vineyards, then a silver-haired character walking across a stone plaza, past timber-framed houses and down a lane of hanging signs."
    },
    "application": {
      "zh": "从城市鸟瞰无缝切到第三人称漫游",
      "en": "Cutting from a city flyover to a third-person walk"
    },
    "publisher": "Shikhar (@xikhar)",
    "kind": "social-post",
    "designer": "Shikhar",
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T02:15:37.803Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2114567234857353617",
      "author": "Shikhar",
      "handle": "xikhar",
      "date": "2026-10-26",
      "lang": "en",
      "text": "Opus 5.5 created this entire city in unreal engine.\n\nAll assets are made with blender.\n\nThis is the worst it will ever be. https://t.co/cggVPnczSH",
      "hasMedia": true
    }
  },
  {
    "id": "x-crazykaomei-351374",
    "name": "Ghibli-style stick-figure music video",
    "category": "practice",
    "tag": "Animation",
    "ai": true,
    "url": "https://x.com/CrazyKaomei/status/2124821277563351374",
    "source": "link-only",
    "focus": {
      "zh": "火柴人技能的新风格：吉卜力式的夏日画面里，几个火柴人在海边草坡上放风筝、在挂着彩旗的黄昏露台上跳舞，配日文字幕。作者说用 Codex 实测了“音乐到日系 MV”的整条流程，分镜、画面、卡点和字幕都由 AI 自动完成，创意来自 @AveryRunsAI。",
      "en": "A new style for a stick-figure skill: in Ghibli-like summer scenes, stick figures fly a kite on a seaside meadow and dance on a terrace strung with bunting at dusk, with Japanese subtitles. The author says they ran the whole music-to-MV loop in Codex, with storyboard, images, beat sync and subtitles done by AI; the idea came from @AveryRunsAI."
    },
    "application": {
      "zh": "简笔角色叠在手绘质感背景上做音乐短片",
      "en": "Stick figures over painterly backgrounds for music shorts"
    },
    "publisher": "疯狂的烤妹儿 (@CrazyKaomei)",
    "kind": "social-post",
    "designer": "疯狂的烤妹儿",
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T02:15:37.803Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2124821277563351374",
      "author": "疯狂的烤妹儿",
      "handle": "CrazyKaomei",
      "date": "2026-11-23",
      "lang": "zh",
      "text": "火柴人 Skill 新风格来袭：A8 - 吉卜力风 ☁️ 🚲\n\n感谢 @AveryRunsAI 的浪漫创意，把宫崎骏动画的夏日美学完美移植到了火柴人宇宙！\n\n我直接用 Codex 实测了 “音乐 ➡️ 全自动日系 MV” 闭环：AI 自动分镜、生成画面、精准卡点并生成日文字幕～\n\n起号绝配赛道：日系治愈漫才、Lofi https://t.co/NaaiXTNRM3",
      "hasMedia": true
    }
  },
  {
    "id": "plastic",
    "name": "Clips",
    "category": "landing",
    "tag": "Creative",
    "url": "https://plastic.audio/clips",
    "source": "link-only",
    "focus": {
      "zh": "深色背景配荧光绿胶囊导航 → 大号细体标题\"Lyric video maker for Mac and Windows.\"，下方主按钮\"Buy Clips $59\"与次按钮\"Try it free\" → 薰衣草田实景中嵌入应用窗口，展示\"Separating the vocals 85%\"进度、Backdrops 缩略图和歌词面板，附\"Play with sound\"按钮 → 五个竖版成片排成一行，黄色粗体单词叠在人像上，分别标注 Verse 1、Pre、Chorus、Verse 2、Bridge",
      "en": "Dark page with lime pill nav → large thin headline \"Lyric video maker for Mac and Windows.\" over a lime \"Buy Clips $59\" and a grey \"Try it free\" → app window set in a lavender-field scene, showing \"Separating the vocals 85%\", Backdrops thumbnails, a lyrics panel and a \"Play with sound\" button → row of five vertical clips with bold yellow words over a portrait, labeled Verse 1, Pre, Chorus, Verse 2, Bridge"
    },
    "application": {
      "zh": "桌面创意软件落地页与产品演示",
      "en": "Desktop creative-app landing pages and product demos"
    },
    "publisher": "Clips",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-24",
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
      "zh": "全黑背景上的窄居中单栏 → 圆形黑白头像，像素等宽字体名字“DOMINIK FOJCIK”，小字简介“I build websites for founders, artists and worldwide brands” → 一个浅色实心按钮“Book a meeting”配一个带图标的纯文字链接“Send me Email” → “RECENT PROJECTS”纵向排列六张缩略图，下方左侧为编号“01–06”、右侧为项目名，如“SALESFORCE AI TRUST MAP”“SPATIAL BLOCKS” → “ARTICLES”沿用同样的卡片格式。研究克制的等宽字体外框如何把鲜艳的作品图衬托出来。",
      "en": "Narrow centred column on pure black → round black-and-white portrait, pixel-mono name \"DOMINIK FOJCIK\", tiny bio \"I build websites for founders, artists and worldwide brands\" → light solid \"Book a meeting\" button next to an icon text link \"Send me Email\" → \"RECENT PROJECTS\": six stacked thumbnails, number \"01–06\" at left and name at right below each, e.g. \"SALESFORCE AI TRUST MAP\", \"SPATIAL BLOCKS\" → \"ARTICLES\" in the same card format. Study how a quiet mono frame sets off vivid work."
    },
    "application": {
      "zh": "个人作品集、自由职业开发者主页",
      "en": "Personal portfolios and freelance developer sites"
    },
    "publisher": "Dominik Fojcik",
    "kind": "official-site",
    "designer": null,
    "checkedAt": "2026-11-24",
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
    "id": "x-jvl3djp-980695",
    "name": "Low-poly cat walk cycle in Blender",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/jvl3djp/status/2122526144125980695",
    "source": "link-only",
    "focus": {
      "zh": "JVL 在 Blender 中制作了一只低多边形橘白猫，并在视口中同时展示正面和侧面两个视角的行走循环：四条腿交替迈步，尾巴高高翘起，几何感的造型配上自然的猫步，简单又讨喜。",
      "en": "JVL built a low-poly orange-and-white cat in Blender and shows its walk cycle from front and side views at once: the legs step in turn and the tail stays raised, so a blocky, faceted model still walks like a real cat."
    },
    "application": {
      "zh": "用极简低多边形造型呈现真实的动物步态",
      "en": "Real animal movement on a minimal low-poly model"
    },
    "publisher": "JVL (@jvl3djp)",
    "kind": "social-post",
    "designer": "JVL",
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T08:47:53.243Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2122526144125980695",
      "author": "JVL",
      "handle": "jvl3djp",
      "date": "2026-11-17",
      "lang": "en",
      "text": "I made a low-poly cat and animated its walk cycle in Blender.\n\nI'm still new to animating animal locomotion, so this was quite a challenge. Still got a lot to learn! Huge respect for animal animators!#b3d #3DAnimation",
      "hasMedia": true
    }
  },
  {
    "id": "x-rivka_huehhh-958240",
    "name": "Beethoven animation test",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/rivka_huehhh/status/2124524949427958240",
    "source": "link-only",
    "focus": {
      "zh": "一段手绘铅笔线稿动画测试：贝多芬皱着眉头削羽毛笔，然后从小桌上拿起本子翻看，神情从专注变成疲惫。角落里放着那幅经典肖像画作参考，能直接看到名画如何被画成一个有表情、有动作的角色。",
      "en": "A rough pencil-line animation test in which Beethoven scowls while trimming his quill, then picks a notebook up off a small table and looks through it, his face going from focused to weary. The classic portrait sits in the corner as reference, so you can see a famous painting turned into a character who acts and emotes."
    },
    "application": {
      "zh": "让名画人物动起来，演一个日常小动作",
      "en": "Bring a figure from a famous painting to life through small everyday actions"
    },
    "publisher": "Rivka (@rivka_huehhh)",
    "kind": "social-post",
    "designer": "Rivka",
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T08:47:53.243Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2124524949427958240",
      "author": "Rivka",
      "handle": "rivka_huehhh",
      "date": "2026-11-22",
      "lang": "en",
      "text": "Beethoven animation test",
      "hasMedia": true
    }
  },
  {
    "id": "x-thomasma_labs-829114",
    "name": "Pickup truck crash tests in a real-time sand simulation",
    "category": "practice",
    "tag": "Generative",
    "url": "https://x.com/thomasma_labs/status/2123139134134829114",
    "source": "link-only",
    "focus": {
      "zh": "一辆红色皮卡在沙丘上飞驰、翻滚、撞毁，车轮在沙地上留下车辙，沙尘四溅，最后四轮朝天陷在沙里；作者说这一切都是实时物理模拟，没有预制动画，而且直接在浏览器里运行。",
      "en": "A red pickup tears across desert dunes, carving tyre tracks and kicking up sand, then rolls, breaks apart and ends upside down in the sand. The author says all of it is real-time physics running in a browser, with no canned animations."
    },
    "application": {
      "zh": "用实时物理模拟做出可信的破坏和地形痕迹",
      "en": "Real-time physics that makes destruction and terrain marks look believable"
    },
    "publisher": "invalidUsername.x (@thomasma_labs)",
    "kind": "social-post",
    "designer": "invalidUsername.x",
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T08:47:53.243Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2123139134134829114",
      "author": "invalidUsername.x",
      "handle": "thomasma_labs",
      "date": "2026-11-18",
      "lang": "en",
      "text": "Real-time sand simulation & terramechanics in the browser (WebGPU + three.js)  \n\nStudy #3\n\nCrashtests...\n\nNot GTA 6 – but the destruction-model is getting real. All physics, no canned animations. Runs in the browser.\n\nWIP@threejs@WebGL_WebGPU@WebGPU@80Level#destruction…",
      "hasMedia": true
    }
  },
  {
    "id": "x-gen_xcx-902642",
    "name": "Real-time black hole VFX in Roblox",
    "category": "practice",
    "tag": "VFX",
    "url": "https://x.com/gen_xcx/status/2123249742519902642",
    "source": "link-only",
    "focus": {
      "zh": "Gen 在 Roblox Studio 里实时制作的黑洞特效（使用 rocca 的贴图）：灰色地面上空的一个小橙色光点膨胀成黑洞，火红的吸积环旋转着把岩石碎块卷进去，伴随红色光束，最后爆发成一团紫白色星云和闪烁星光。作者说为岩石写的数学花了很多时间。",
      "en": "Gen's real-time black hole effect built in Roblox Studio with rocca's textures: a tiny orange spark above grey ground swells into a black hole whose fiery spinning ring drags in chunks of rock under red beams, then bursts into a purple-white nebula full of twinkling stars; the author says the rock math took the most time."
    },
    "application": {
      "zh": "用逐步升级的节奏，让一个微小光点演变成宏大爆发",
      "en": "Escalating a tiny spark into a huge cosmic payoff, one beat at a time"
    },
    "publisher": "Gen (@gen_xcx)",
    "kind": "social-post",
    "designer": "Gen",
    "checkedAt": "2026-11-24",
    "addedAt": "2026-11-24T08:47:53.243Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2123249742519902642",
      "author": "Gen",
      "handle": "gen_xcx",
      "date": "2026-11-19",
      "lang": "en",
      "text": "black hole i made with rocca's textures, the math for the rocks took me too much time 🥀\nbetter quality in my port#Roblox #RobloxVFX #RobloxDev #VFX #realtimevfx",
      "hasMedia": true
    }
  },
  {
    "id": "x-chetaslua-275008",
    "name": "Illustrated market town as a three.js flythrough",
    "category": "practice",
    "tag": "Real-time",
    "ai": true,
    "url": "https://x.com/chetaslua/status/2125253343480275008",
    "source": "link-only",
    "focus": {
      "zh": "一段 three.js 镜头漫游：先给出一张平面插画（彩旗、条纹遮阳棚的集市街，骑鹈鹕的人），随后同一条街变成可穿行的 3D 场景，镜头跟着骑鹈鹕的人走过水果摊和蓝色犀牛，飞上湖面，天色从白天转到黄昏和夜晚，热气球和孔明灯升满天空。作者说是 Opus 5.6 写的、没有用任何素材文件。",
      "en": "A three.js camera flythrough: it opens on a flat illustration (a market street of bunting and striped awnings, a man riding a pelican), then the same street becomes a 3D scene the camera follows the rider through, past fruit stalls and a blue rhino, out over a lake as day turns to dusk and night and hot-air balloons and sky lanterns fill the sky. The author says Opus 5.6 wrote it with no asset files."
    },
    "application": {
      "zh": "把一张插画的配色和造型延伸成可穿行的 3D 场景",
      "en": "Extending one illustration’s palette and shapes into a 3D scene you can move through"
    },
    "publisher": "Chetaslua (@chetaslua)",
    "kind": "social-post",
    "designer": "Chetaslua",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T01:39:19.239Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125253343480275008",
      "author": "Chetaslua",
      "handle": "chetaslua",
      "date": "2026-11-24",
      "lang": "en",
      "text": "Opus 5.6 is peak @threejs, no assets.\n\nCan you feel the AGI, son?",
      "hasMedia": true
    }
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
    "id": "x-spicklenuts-478917",
    "name": "Friend group animated into a show intro",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/SPicklenuts/status/2123513509455478917",
    "source": "link-only",
    "focus": {
      "zh": "作者把自己的朋友们画成粗线条的2D卡通角色，放进真实照片背景里：便利店门口、电梯里、夕阳下的公寓阳台站满了人，最后一个角色坐在屋顶喝饮料，画面打出\"DEAD SEASON\"字样，像一部动画剧集的片头，既有氛围感又很有私人趣味。",
      "en": "The author draws their friends as bold-outlined 2D cartoon characters over real photo backgrounds: a convenience store at night, an elevator, a sunset apartment block with friends on every balcony. It ends with one character sipping a drink on a rooftop under a \"DEAD SEASON\" title, like the opening of an animated series, moody and personal at once."
    },
    "application": {
      "zh": "把手绘角色叠在真实照片场景上，做成私人剧集片头",
      "en": "Hand-drawn characters over real photo backdrops, framed as a personal series intro"
    },
    "publisher": "SPickleNuts_ (@SPicklenuts)",
    "kind": "social-post",
    "designer": "SPickleNuts_",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:56:47.815Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2123513509455478917",
      "author": "SPickleNuts_",
      "handle": "SPicklenuts",
      "date": "2026-11-19",
      "lang": "en",
      "text": "I animated my friend group into a small little intro! #animation",
      "hasMedia": true
    }
  },
  {
    "id": "x-toomuchliving-827214",
    "name": "Beaver Moon Mixed-Media Stop Motion",
    "category": "practice",
    "tag": "Craft",
    "url": "https://x.com/toomuchliving/status/2125402094173827214",
    "source": "link-only",
    "focus": {
      "zh": "Mia 把 50 张十一月海狸满月的照片打印出来，叠在星空纸上逐张翻拍；旁边的手账拼贴里有剪贴的森林、星空和两只手绘海狸，把一次真实的赏月观测做成了温暖的手工定格动画。",
      "en": "Mia printed 50 photos of November's full beaver moon and shot them one by one as a stack on starry paper, next to a sketchbook collage of cut-out forest, night sky and two hand-drawn beavers, turning a real moon-watching session into a cosy handmade stop-motion."
    },
    "application": {
      "zh": "用一叠打印照片做定格动画的帧",
      "en": "Using a stack of printed photos as stop-motion frames"
    },
    "publisher": "Mia (@toomuchliving)",
    "kind": "social-post",
    "designer": "Mia",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:56:47.815Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125402094173827214",
      "author": "Mia",
      "handle": "toomuchliving",
      "date": "2026-11-25",
      "lang": "en",
      "text": "Mixed media stop motion I made using 50 pics of Novembers full beaver moon 🔭🦫",
      "hasMedia": true
    }
  },
  {
    "id": "x-zhuwei030430-156163",
    "name": "Handmade fursuit debut with a golden retriever",
    "category": "practice",
    "tag": "Craft",
    "url": "https://x.com/zhuwei030430/status/2125384575950156163",
    "source": "link-only",
    "focus": {
      "zh": "烛尾展示自己亲手做完的灰蓝色兽装：大眼睛、蓝色肉垫爪子、毛茸茸的耳朵，穿着水墨纹斗篷挥手亮相，一只金毛犬不停扑上来抢戏，手工角色和真狗同框，又可爱又好笑。",
      "en": "Maker 烛尾 shows off a finished handmade grey-and-blue fursuit with big glossy eyes, blue paw-pad gloves and fluffy ears, waving in an ink-print poncho while a golden retriever keeps jumping up to steal the scene. The handmade character next to a real dog is both cute and funny."
    },
    "application": {
      "zh": "让真实动物和手工角色同框互动",
      "en": "Put a handmade character in the same shot as a real animal"
    },
    "publisher": "烛尾zhuwei (@zhuwei030430)",
    "kind": "social-post",
    "designer": "烛尾zhuwei",
    "checkedAt": "2026-11-25",
    "addedAt": "2026-11-25T09:56:47.815Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125384575950156163",
      "author": "烛尾zhuwei",
      "handle": "zhuwei030430",
      "date": "2026-11-25",
      "lang": "en",
      "text": "Finished!💙🩶 It’s me～#fursuit #fursuitmaker #kemono #handmade",
      "hasMedia": true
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
    "id": "x-yokohara_h-342816",
    "name": "Worm-swarm monster in UE5",
    "category": "practice",
    "tag": "Real-time",
    "url": "https://x.com/Yokohara_h/status/2116401242591342816",
    "source": "link-only",
    "focus": {
      "zh": "Unreal Engine 5 里的怪物测试：昏黄的地下走廊里，一个由成百上千条蚯蚓缠成的人形一步步逼近第一人称镜头，虫子一路散落又被拖着走，最后整团扑到眼前。",
      "en": "A monster test in Unreal Engine 5: in a dim yellow corridor, a figure made of hundreds of tangled worms walks toward the first-person camera, shedding and dragging worms as it goes, until the whole mass lunges at the lens."
    },
    "application": {
      "zh": "用一大群小个体组成一个角色",
      "en": "Building one character out of a swarm of small parts"
    },
    "publisher": "Hirokazu Yokohara (@Yokohara_h)",
    "kind": "social-post",
    "designer": "Hirokazu Yokohara",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2116401242591342816",
      "author": "Hirokazu Yokohara",
      "handle": "Yokohara_h",
      "date": "2026-10-31",
      "lang": "ja",
      "text": "UE5で試しに作ってる歩いて迫ってくるミミズの大群のような化け物",
      "hasMedia": true
    }
  },
  {
    "id": "x-rj5telf-518104",
    "name": "The mall after closing",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/rj5telf/status/2098354362443518104",
    "source": "link-only",
    "focus": {
      "zh": "Blender 做的 3DCG 短片：闭店后昏暗的商场里，一块紫色兔子立牌每次镜头转开再转回来都离得更近，最后贴到镜头前，再一看只剩它平摊在纸箱上。",
      "en": "A Blender 3DCG short: in a dark mall after closing, a purple bunny standee is a little closer each time the camera looks away and back, ends up filling the lens, then is found lying flat on a cardboard box."
    },
    "application": {
      "zh": "用镜头移开再移回制造“它动了”的惊吓",
      "en": "Look-away-and-back framing that makes a still object seem to move"
    },
    "publisher": "Natsuki (@rj5telf)",
    "kind": "social-post",
    "designer": "Natsuki",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2098354362443518104",
      "author": "Natsuki",
      "handle": "rj5telf",
      "date": "2026-09-11",
      "lang": "ja",
      "text": "閉店後のショッピングモールに何かいた\n\n3DCGで作りました。",
      "hasMedia": true
    }
  },
  {
    "id": "x-lucknknock-498686",
    "name": "Cubic Living Things",
    "category": "practice",
    "tag": "Generative",
    "url": "https://x.com/lucknknock/status/2108513110445498686",
    "source": "link-only",
    "focus": {
      "zh": "平井龍之介的人工生态系统：立方体的各个面上，绿色群落和黑白小生物实时成群、繁殖、死亡，画面一直在变；最后一幕是它在玉川高岛屋 S.C. 的 LED 立方屏上展出。",
      "en": "Ryunosuke Hirai's artificial ecosystem: across the faces of a cube, green colonies and small black-and-white creatures flock, breed and die in a real-time simulation, and the last shot shows it running on the LED cube at Tamagawa Takashimaya S.C."
    },
    "application": {
      "zh": "让一套生命规则在实体屏幕上一直演下去",
      "en": "Letting a set of life rules play out on a physical screen"
    },
    "publisher": "避雷/ 平井龍之介 (@lucknknock)",
    "kind": "social-post",
    "designer": "避雷/ 平井龍之介",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2108513110445498686",
      "author": "避雷/ 平井龍之介",
      "handle": "lucknknock",
      "date": "2026-10-09",
      "lang": "ja",
      "text": "立方体の中で生きる人工生態系を作りました。\n\n人工生命が群れを作り、子孫を残し、死んでいく様子がリアルタイムでシミュレートされ、絶え間なく生態系が変化していきます。\n\n玉川髙島屋S.C.にて展示中です。ぜひ！\nミニ生態系を持ち帰り、その変化を眺めることもできます。",
      "hasMedia": true
    }
  },
  {
    "id": "x-kanetaaaaa-263840",
    "name": "Dynamiting a dam in VRChat",
    "category": "practice",
    "tag": "Real-time",
    "url": "https://x.com/kanetaaaaa/status/2114677419525263840",
    "source": "link-only",
    "focus": {
      "zh": "在自己做的 VRChat 森林河流世界里：第一人称拿起一根红色炸药，点燃后放到土坝上，爆炸把坝炸开，蓄着的水冲出来顺着河道穿过蕨类和树林。",
      "en": "In their own VRChat forest-and-river world: in first person you pick up a red stick of dynamite, light it and set it on an earth dam; the blast breaks it open and the held-back water rushes down the riverbed through ferns and trees."
    },
    "application": {
      "zh": "让玩家亲手改变水流",
      "en": "Letting the player change how the water flows"
    },
    "publisher": "かねた (@kanetaaaaa)",
    "kind": "social-post",
    "designer": "かねた",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2114677419525263840",
      "author": "かねた",
      "handle": "kanetaaaaa",
      "date": "2026-10-26",
      "lang": "ja",
      "text": "せき止めた水をダイナマイトで爆破できるようにした💥#VRChat",
      "hasMedia": true
    }
  },
  {
    "id": "x-kanizo_cg_vfx-634349",
    "name": "Spaceships collide above Earth",
    "category": "practice",
    "tag": "VFX",
    "url": "https://x.com/Kanizo_CG_VFX/status/2099061764197634349",
    "source": "link-only",
    "focus": {
      "zh": "カニ蔵用 Houdini 做的特效镜头：两艘灰色战舰在地球轨道上缓缓相向靠近，船头撞在一起，船体一节节压碎，碎片和烟雾散开，最后远处炸成一团火球。",
      "en": "Kanizo's Houdini shot: two grey battleships drift toward each other in orbit above Earth, their bows meet and the hulls crumple section by section in debris and smoke, ending in a distant fireball."
    },
    "application": {
      "zh": "用慢速碰撞表现巨大的体量",
      "en": "Showing huge scale through a slow collision"
    },
    "publisher": "カニ蔵 (@Kanizo_CG_VFX)",
    "kind": "social-post",
    "designer": "カニ蔵",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2099061764197634349",
      "author": "カニ蔵",
      "handle": "Kanizo_CG_VFX",
      "date": "2026-09-13",
      "lang": "ja",
      "text": "衝突する宇宙船#Houdini #3DCG",
      "hasMedia": true
    }
  },
  {
    "id": "x-treasurebooru-241147",
    "name": "Gaming Stick Arts",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/TreasureBooru/status/2116528228496241147",
    "source": "link-only",
    "focus": {
      "zh": "宝丼自己导演的动画《NinjaSkooler》里的一段：夜晚城市前，忍者少年把棍子转得飞快，棍子像电竞外设一样不停变换黄、青、粉色的光，夹着夸张的大头表情，标题“游戏棒术”就是笑点。",
      "en": "A clip from NinjaSkooler, the animated pilot TreasureBooru directed: against a night city, a ninja kid twirls a staff that keeps cycling yellow, cyan and pink like RGB gaming gear, cut with big-faced close-ups; the title, \"Gaming Stick Arts\", is the joke."
    },
    "application": {
      "zh": "把一个网络梗做成动作招式",
      "en": "Turning an internet joke into a fighting move"
    },
    "publisher": "宝丼 (@TreasureBooru)",
    "kind": "social-post",
    "designer": "宝丼",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:00:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2116528228496241147",
      "author": "宝丼",
      "handle": "TreasureBooru",
      "date": "2026-10-31",
      "lang": "ja",
      "text": "ゲーミング棒術",
      "hasMedia": true
    }
  },
  {
    "id": "x-kevinbparry-506120",
    "name": "A ball that grows as it changes hands",
    "category": "practice",
    "tag": "Live action",
    "url": "https://x.com/kevinbparry/status/2087142461835506120",
    "source": "link-only",
    "focus": {
      "zh": "Kevin Parry 对着镜头把一颗小白球在两只手之间来回传，每传一次球就大一圈，最后捧着一个和脑袋差不多大的球；镜头内完成的把戏，他说这条 2018 年的视频是他做网络视频的起点。",
      "en": "Kevin Parry passes a small white ball from hand to hand toward the camera, and with every pass it is a size bigger, until he holds one about as big as his head. A trick done in camera; he says this 2018 clip started his video career."
    },
    "application": {
      "zh": "借手挡住的一瞬换道具，假装是连续的变化",
      "en": "Swapping props behind a passing hand to fake one continuous change"
    },
    "publisher": "Kevin Parry (@kevinbparry)",
    "kind": "social-post",
    "designer": "Kevin Parry",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:15:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2087142461835506120",
      "author": "Kevin Parry",
      "handle": "kevinbparry",
      "date": "2026-08-11",
      "lang": "en",
      "text": "The trick that kicked off my internet video-making career back in 2018",
      "hasMedia": true
    }
  },
  {
    "id": "x-seevua-590484",
    "name": "The T-Shirt Flapper",
    "category": "practice",
    "tag": "Craft",
    "url": "https://x.com/seevua/status/2078349268394590484",
    "source": "link-only",
    "focus": {
      "zh": "发明家柴田和也的“T恤啪嗒啪嗒”：夹在裤腰上的白色小盒子伸出一根橙色摆臂，一下下替你掀动 T 恤下摆扇风，他站在绿篱前笑得很满足，最后在假人身上展示机关。",
      "en": "Inventor Kazuya Shibata's T-Shirt Flapper: a small white box clipped to the waistband swings an orange arm that keeps flapping his T-shirt hem to cool him, while he grins in front of a hedge; the end shows the mechanism on a mannequin."
    },
    "application": {
      "zh": "把夏天的一个小动作做成一台机器",
      "en": "Turning a small summer habit into a machine"
    },
    "publisher": "カズヤシバタ(KAZUYA SHIBATA) (@seevua)",
    "kind": "social-post",
    "designer": "Kazuya Shibata",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:15:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2078349268394590484",
      "author": "カズヤシバタ(KAZUYA SHIBATA)",
      "handle": "seevua",
      "date": "2026-07-18",
      "lang": "ja",
      "text": "Tシャツパタパタの季節がやってきましたね！",
      "hasMedia": true
    }
  },
  {
    "id": "x-measure_plan-374257",
    "name": "Trance music written on a graphing calculator",
    "category": "practice",
    "tag": "Generative",
    "url": "https://x.com/measure_plan/status/2107497388919374257",
    "source": "link-only",
    "focus": {
      "zh": "在图形计算器里用一长串分段函数写出一首 trance：红底上的曲线就是音符，播放点沿着 x 轴走，公式一行行变长，鼓点和旋律也一层层叠上去。",
      "en": "A trance track written as piecewise functions in a graphing calculator: the curves on the red background are the notes, a playhead runs along the x-axis, and as the formula grows line by line the beat and melody stack up."
    },
    "application": {
      "zh": "让一条公式变成能听的音乐",
      "en": "Making an equation something you can hear"
    },
    "publisher": "AA (@measure_plan)",
    "kind": "social-post",
    "designer": "AA",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:15:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2107497388919374257",
      "author": "AA",
      "handle": "measure_plan",
      "date": "2026-10-06",
      "lang": "en",
      "text": "attempting to write trance music on my graphing calculator",
      "hasMedia": true
    }
  },
  {
    "id": "x-dustman_tips-355354",
    "name": "An AR rescue for a boar stuck in a ditch",
    "category": "practice",
    "tag": "VFX",
    "url": "https://x.com/dustman_tips/status/2112447070502355354",
    "source": "link-only",
    "focus": {
      "zh": "一头真野猪卡在路边水沟里，联系业者之后，ダストマン 觉得它可怜，把它做成 3DCG 放进 AR：手机镜头里，野猪从同一条水沟走上来，站在人行道上看着你。",
      "en": "A real wild boar got stuck in a roadside gutter; after calling a contractor, Dustman felt sorry for it and made it a 3DCG boar in AR. Through the phone camera it climbs out of the same ditch and stands on the pavement looking at you."
    },
    "application": {
      "zh": "用 AR 给真实发生的事补一个好结局",
      "en": "Giving a real incident a happy ending in AR"
    },
    "publisher": "ダストマン (@dustman_tips)",
    "kind": "social-post",
    "designer": "Dustman",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:15:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2112447070502355354",
      "author": "ダストマン",
      "handle": "dustman_tips",
      "date": "2026-10-20",
      "lang": "ja",
      "text": "業者には連絡しましたが、かわいそうだったので3DCG化して溝から救出できるARを作りました…ごめんな。",
      "hasMedia": true
    }
  },
  {
    "id": "x-jdge180112-218571",
    "name": "Cold hands and dragon breath",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/JDGE180112/status/2126262732727218571",
    "source": "link-only",
    "focus": {
      "zh": "雪中神社前，长着龙角的少女往手里哈气，身边的龙也跟着学着吹，最后她一口气吹出来的却是一团火，烧得自己灰头土脸，画面停在“谨贺新年”的贺卡上。",
      "en": "At a snowy shrine a girl with dragon horns blows into her cold hands and the dragon beside her copies her; then her own breath comes out as a blast of fire that singes her, and it ends on a New Year card."
    },
    "application": {
      "zh": "用一个误会式的小笑点做贺卡",
      "en": "A New Year card built on one small gag"
    },
    "publisher": "ＪＤＧＥ (@JDGE180112)",
    "kind": "social-post",
    "designer": "JDGE",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:15:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2126262732727218571",
      "author": "ＪＤＧＥ",
      "handle": "JDGE180112",
      "date": "2026-11-27",
      "lang": "ja",
      "text": "なぜか消えてたので再掲…",
      "hasMedia": true
    }
  },
  {
    "id": "x-studiony3-289494",
    "name": "A VRChat world for perfectly loose fried rice",
    "category": "practice",
    "tag": "Real-time",
    "url": "https://x.com/studioNY3/status/2115451938691289494",
    "source": "link-only",
    "focus": {
      "zh": "VRChat 世界“能做出粒粒分明炒饭的世界”：第一人称站在中华炒锅前，下蛋、下饭、颠锅，米粒在火焰里翻飞，连击数一路往上涨，炒得越散分数越高。",
      "en": "A VRChat world for making perfectly loose fried rice: in first person at a wok stove you add egg and rice and toss, the grains fly through the flames, a combo counter climbs, and the looser the rice the higher your score."
    },
    "application": {
      "zh": "把一道菜的手感做成能打分的游戏",
      "en": "Turning the feel of cooking one dish into a scored game"
    },
    "publisher": "NY studio（ゆうじろー） (@studioNY3)",
    "kind": "social-post",
    "designer": "NY studio",
    "checkedAt": "2026-11-28",
    "addedAt": "2026-11-28T15:15:00.000Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2115451938691289494",
      "author": "NY studio（ゆうじろー）",
      "handle": "studioNY3",
      "date": "2026-10-28",
      "lang": "ja",
      "text": "ワールド「パッラパラのチャーハンが作れるワールド」を公開しました！\n\nパッラパラのチャーハンを作りましょう。出来具合で点数が付きますよ！\n\n#VRChat\n#VRChatワールド紹介\n\n👇ワールドリンク👇\nhttps://t.co/wrlTPhDYlE",
      "hasMedia": true
    }
  },
  {
    "id": "x-beigesthetic_-342738",
    "name": "FAITH: winged girl and soldier in a misty city",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/beigesthetic_/status/2125722454723342738",
    "source": "link-only",
    "focus": {
      "zh": "动漫风三维短片《FAITH》：赤脚的白发白裙少女与戴头盔、持枪的黑色剪影士兵，穿过雾气弥漫、飘着细雪的混凝土城市，她最后长出翅膀，镜头转入霓虹夜城。柔光、胶片颗粒和逆光剪影让它像一段电影预告。",
      "en": "FAITH, an anime-style 3D short: a barefoot white-haired girl in a white dress and a helmeted, armed soldier seen in dark silhouette cross a foggy concrete city in light snow; she grows wings and the film cuts to a neon city at night. Soft bloom, film grain and backlit silhouettes make it feel like a film trailer."
    },
    "application": {
      "zh": "用一明一暗两个剪影讲两个角色的关系",
      "en": "One light and one dark silhouette to tell a two-character story"
    },
    "publisher": "Beige (@beigesthetic_)",
    "kind": "social-post",
    "designer": "Beige",
    "checkedAt": "2026-11-29",
    "addedAt": "2026-11-29T02:41:29.623Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125722454723342738",
      "author": "Beige",
      "handle": "beigesthetic_",
      "date": "2026-11-25",
      "lang": "ja",
      "text": "動画の画質を最高に設定してみて〜",
      "hasMedia": true
    }
  },
  {
    "id": "x-picassotrigger8-728741",
    "name": "Lollipop dance: scribbly hand-drawn girls",
    "category": "practice",
    "tag": "Animation",
    "url": "https://x.com/picassotrigger8/status/2125080482035728741",
    "source": "link-only",
    "focus": {
      "zh": "潦草手绘的动画：板着脸的蓝发女孩被粉发女孩递上一根棒棒糖，一舔之后眼睛发亮，两人在迷幻渐变背景前手舞足蹈，最后贴脸大笑。荧光撞色和抖动的线条让情绪转折很有感染力。",
      "en": "A scribbly hand-drawn animation: a scowling blue-haired girl is handed a lollipop by a pink-haired girl, lights up after one lick, and the two dance against psychedelic gradients before ending cheek to cheek, laughing. Neon clashing colour and jittery lines make the mood swing infectious."
    },
    "application": {
      "zh": "用粗糙笔触和饱和撞色放大情绪转折",
      "en": "Rough linework and clashing saturated colour to amplify a mood shift"
    },
    "publisher": "✨内田清輝・グ弍✨ (@picassotrigger8)",
    "kind": "social-post",
    "designer": "✨内田清輝・グ弍✨",
    "checkedAt": "2026-11-29",
    "addedAt": "2026-11-29T02:41:29.737Z",
    "verification": "public-post",
    "mobile": "not-tested",
    "post": {
      "id": "2125080482035728741",
      "author": "✨内田清輝・グ弍✨",
      "handle": "picassotrigger8",
      "date": "2026-11-24",
      "lang": "zxx",
      "text": "",
      "hasMedia": true
    }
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
