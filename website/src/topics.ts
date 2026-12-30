// Decision topics (/collections/<slug>, "one design decision, one page"): a facet collection answers "show me pricing pages",
// a topic answers "which way should I build mine". Each names the decision, sorts existing library entries into approaches with
// a "use when / avoid when" line and a structure diagram each, compares them in a small table of design observations (never conversion claims) and ends
// with a brief to hand an agent. A topic is published only when a person sets `status: 'ready'` AND it passes `topicGate`; the
// prerender refuses to build a ready topic that fails the gate. Drafts render only in local builds and Vercel previews, noindex,
// without a canonical link and linked from nowhere. Near-duplicate searches share one topic through `keywords`, never a second URL.
// Plain data and functions only: the prerender imports this without a TS loader for JSX. Only the lazy collection page imports
// it in the browser, so it adds nothing to the home bundle.
import type { FacetName, ReferenceFacets } from './reference-facets';
import { matches } from './collections';
import type { Translations } from './i18n/translations';
type Copy = { zh: string; en: string };
export type Approach = { id: string; name: Copy; summary: Copy };
// The example's picture: a schematic of the page's structure that TopicDiagram.tsx draws in the site's own tokens. Third-party
// screenshots are ruled out (RFC-008 §5) and these sites' share images do not show their pricing layout, so the topic draws
// what we observed: where the billing toggle sits, how plans are framed, sub-tier switches, seat rows and the comparison table.
// Words are limited to plan names and short badges; `alt` describes the structure for screen readers and says it is our drawing.
export type DiagramPlan = { name: string; badge?: string; lead?: 'solid' | 'outline' | 'tall'; solid?: boolean; custom?: boolean; toggle?: boolean; tiers?: string[]; seats?: string[]; group?: 0 | 1 };
export type DiagramTable = { columns?: string[]; sticky?: boolean; prices?: boolean; search?: boolean; filters?: boolean; groups?: boolean; tint?: number; stacked?: boolean; hover?: boolean; expand?: boolean };
export type Diagram = { checkedAt: string; alt: Copy; toggle?: 'center' | 'left'; toggleLabels?: string[]; picker?: boolean; chips?: boolean;
  frame: 'none' | 'cards' | 'joined' | 'groups'; plans: DiagramPlan[]; extra?: string; table: DiagramTable };
export type TopicExample = { id: string; approach: string; useWhen: Copy; avoidWhen: Copy; diagram: Diagram };
export type Comparison = { note: Copy; columns: { key: string; label: Copy }[]; rows: { id: string; cells: Record<string, Copy> }[] };
export type Topic = {
  slug: string; status: 'draft' | 'ready'; translations?: Translations; keywords: string[];
  // Every example must be a reviewed library entry matching these facets, so the topic cannot drift from its subject.
  where: Partial<Record<FacetName, string>>;
  // `metaTitle` is the browser title without the site name, `description` the hand-written meta description, `updatedAt` the sitemap's date.
  short: Copy; metaTitle: Copy; description: Copy; updatedAt: string; title: Copy; intent: Copy; intro: Copy;
  approaches: Approach[]; examples: TopicExample[]; comparison: Comparison; brief: Copy; guides: string[];
  // `also`: further entries of the same facets, one line each, without a diagram or a table row. In `alsoNote` and `faq`, [name](/path) is a
  // link; the prerender writes `faq` as FAQPage data.
  also: { id: string; line: Copy }[]; alsoNote: Copy; faq: [Copy, Copy][];
};
export const topicRules = { minimumExamples: 5, minimumApproaches: 3 };
// The date the observations and diagrams were last checked against the live pricing pages.
const checked = '2026-12-10';

export const topics: Topic[] = [
  { slug: 'saas-pricing-page-examples', status: 'ready', where: { pageTypes: 'pricing' },
    keywords: ['saas pricing page examples', 'saas pricing page', 'pricing page examples', 'pricing page design', 'pricing page inspiration', 'SaaS 定价页', '定价页设计', '定价页案例', '价格页设计'],
    short: { zh: 'SaaS 定价页', en: 'SaaS pricing pages' }, updatedAt: '2026-12-30',
    metaTitle: { zh: 'SaaS 定价页怎么做：四种信息结构对比', en: 'SaaS pricing page examples: 4 structures' },
    description: { zh: 'SaaS 定价页的四种信息结构：并排、分组、按席位、对比表。六个真实案例写明什么时候用，附对比表和可复制的需求。', en: 'Four ways to structure a SaaS pricing page, compared on six real examples: when to use each, how limits are shown, and a brief to copy.' },
    title: { zh: 'SaaS 定价页怎么做：四种信息结构和六个真实案例', en: 'SaaS pricing page examples: four information structures, six real pages' },
    intent: { zh: '帮你决定定价页用哪种信息结构：方案并排、先分组再选档、按席位拆价格，还是以对比表为主。', en: 'Helps you decide which information structure your pricing page uses: plans side by side, groups before tiers, prices split by seat, or a table-first page.' },
    intro: { zh: 'SaaS 定价页要决定的不是好不好看，而是访客要走几步才能找到适合自己的那一档，以及价格和用量限制在哪里第一次出现。这一页把六个产品自己的定价页按信息结构分成四种做法，每个案例写明什么时候用、什么时候别用，再给一段可以直接交给 agent 的需求。', en: 'The decision on a SaaS pricing page is not whether it looks good but how many steps a visitor takes to find their plan, and where price and usage limits first appear. This page sorts six products’ own pricing pages into four information structures, says when to use and when to avoid each, and ends with a brief you can hand straight to an agent.' },
    approaches: [
      { id: 'plan-columns', name: { zh: '方案并排', en: 'Plans side by side' }, summary: { zh: '三到四个方案横排，一个推荐档用按钮或底色标出来，下面接一张对比表。', en: 'Three or four plans in a row, one recommended tier marked by its button or tint, a comparison table below.' } },
      { id: 'nested-tiers', name: { zh: '先选组，再选档', en: 'Group first, then tier' }, summary: { zh: '顶层只留少数几个选择，子档位收进卡片里的小开关，或按用途分成两组底色。', en: 'Only a few choices at the top level; sub-tiers go into a small switch inside a card, or plans split into two tinted groups by purpose.' } },
      { id: 'seat-matrix', name: { zh: '按席位拆价格', en: 'Prices split by seat' }, summary: { zh: '每个方案里再按席位类型列价格，并说明每种席位能用哪些产品。', en: 'Inside each plan, a price per seat type, with what each seat can use.' } },
      { id: 'table-first', name: { zh: '以对比表为主', en: 'Table first' }, summary: { zh: '方案少、功能多：把精力放在能搜索、按产品分组的对比表和具体的用量单价上。', en: 'Few plans, many features: the work goes into a searchable comparison table grouped by product, with exact usage prices.' } },
    ],
    examples: [
      { id: 'linear-pricing', approach: 'plan-columns',
        useWhen: { zh: '方案不多，差别靠一列功能清单就说得清；想让页面安静，只用一个实心按钮指出推荐档。', en: 'Few plans whose differences one feature list can carry, and you want a quiet page where one solid button points at the recommended tier.' },
        avoidWhen: { zh: '价格随用量变化、需要解释单价时，平铺的列和对勾讲不清用量。', en: 'Price moves with usage and needs unit prices explained: flat columns and ticks cannot carry that.' },
        diagram: { checkedAt: checked, frame: 'none', plans: [{ name: 'Free' }, { name: 'Basic', toggle: true }, { name: 'Business', toggle: true, lead: 'solid' }, { name: 'Enterprise', custom: true }],
          table: { sticky: true, hover: true, groups: true },
          alt: { zh: '我们画的 Linear 定价页结构示意图：四列方案没有卡片框，用细线隔开；Basic 和 Business 各有一个按年计费开关，只有 Business 的按钮是实心；下面的对比表按功能分组，表头吸顶，悬停的一行整行变亮。', en: 'Our diagram of the Linear pricing page structure: four plan columns with no card frames, split by hairlines; Basic and Business each have a yearly-billing toggle and only Business has a solid button; below, a comparison table grouped by feature area with a sticky header, where a hovered row brightens.' } } },
      { id: 'attio-pricing', approach: 'plan-columns',
        useWhen: { zh: '有一个明确想推的方案，对比表很长，滚动时需要一直看得到各档价格。', en: 'There is one plan you clearly lead with and a long comparison table where every price must stay in view while scrolling.' },
        avoidWhen: { zh: '没有真正的推荐档时，整列铺底色会把访客推向不一定适合他的方案。', en: 'There is no genuine recommended tier: tinting a whole column then pushes visitors toward a plan that may not fit them.' },
        diagram: { checkedAt: checked, toggle: 'center', toggleLabels: ['Monthly', 'Annual'], frame: 'cards',
          plans: [{ name: 'Free' }, { name: 'Plus' }, { name: 'Pro', badge: 'Most popular', lead: 'outline' }, { name: 'Ultra', solid: true }],
          table: { sticky: true, prices: true, groups: true, tint: 2 },
          alt: { zh: '我们画的 Attio 定价页结构示意图：页顶居中一个月付 / 年付开关；四张圆角卡，Pro 描边并带「Most popular」；对比表表头吸顶，带各档价格，按功能分组，Pro 整列铺底色。', en: 'Our diagram of the Attio pricing page structure: a centred monthly / annual switch at the top; four rounded cards, Pro outlined with “Most popular”; a comparison table whose sticky header carries each plan’s price, grouped by feature area, with the Pro column tinted.' } } },
      { id: 'raycast-pricing', approach: 'nested-tiers',
        useWhen: { zh: '档位多（个人和团队各有几档），但想让主卡片保持三张，子档位在卡片里就地切换。', en: 'Many tiers (several each for individuals and teams), but you want the main cards to stay at three, switching sub-tiers inside the card.' },
        avoidWhen: { zh: '子档位之间差别大到需要并排比较时，藏进开关反而要来回点。', en: 'Sub-tiers differ enough to need a side-by-side look: hidden in a switch, they make people click back and forth.' },
        diagram: { checkedAt: checked, toggle: 'center', toggleLabels: ['Monthly', 'Yearly'], frame: 'cards',
          plans: [{ name: 'Free' }, { name: 'Pro+', lead: 'tall', tiers: ['Pro', 'Plus', 'Max'] }, { name: 'Teams Pro+', tiers: ['Free', 'Pro', 'Plus', 'Max'] }], extra: 'Enterprise · Custom Pricing',
          table: { columns: ['Free', 'Pro', 'Teams Free', 'Teams Pro', 'Enterprise'], stacked: true },
          alt: { zh: '我们画的 Raycast 定价页结构示意图：页顶居中一个月付 / 年付开关；三张主卡，中间那张更高，后两张卡里各有一个切换子档位的小开关；Enterprise 单独一条；对比表五列，按子档位不同的格子里上下列出 Pro、Plus、Max 三行。', en: 'Our diagram of the Raycast pricing page structure: a centred monthly / yearly switch at the top; three main cards, the middle one taller, the last two each with a small switch for sub-tiers; Enterprise on its own strip; a five-column comparison table where cells that differ by sub-tier stack Pro, Plus and Max lines.' } } },
      { id: 'notion-pricing', approach: 'nested-tiers',
        useWhen: { zh: '方案明显分成两类用途（基础的整理和协作，和带 AI 的企业工作空间），每组用一句标题说清，先让访客选组再选档。', en: 'The plans clearly serve two purposes (essentials for organising and working together, versus an AI workspace for businesses), each group named in one headline, so visitors pick a group before a tier.' },
        avoidWhen: { zh: '方案之间只是额度多少的差别、没有用途之分时，分组只会多一层判断。', en: 'The plans differ only in how much you get, not in purpose: grouping then adds one more decision.' },
        diagram: { checkedAt: checked, toggle: 'left', toggleLabels: ['Pay monthly', 'Pay yearly'], picker: true, frame: 'groups',
          plans: [{ name: 'Free', group: 0 }, { name: 'Plus', group: 0 }, { name: 'Business', group: 1, badge: 'Recommended', lead: 'solid' }, { name: 'Enterprise', group: 1, custom: true }],
          table: { sticky: true, prices: true, groups: true },
          alt: { zh: '我们画的 Notion 定价页结构示意图：左上月付 / 年付开关，右上货币选择；四个方案分成两组，左组描边、右组铺底色，每组有自己的标题；Business 标「Recommended」、按钮实心；对比表表头吸顶带价格，按功能分组。', en: 'Our diagram of the Notion pricing page structure: a monthly / yearly switch top left and a currency picker top right; four plans in two groups, the left outlined and the right tinted, each group with its own headline; Business marked “Recommended” with a solid button; a comparison table with a sticky header carrying prices, grouped by feature area.' } } },
      { id: 'figma-pricing', approach: 'seat-matrix',
        useWhen: { zh: '同一个方案里不同角色付不同的价钱，需要说清每种席位能用哪些产品。', en: 'Different roles pay different prices within one plan, and you must show which products each seat includes.' },
        avoidWhen: { zh: '只有一种席位或者按用量计费时，席位矩阵会把简单的价格变复杂。', en: 'There is only one seat type or billing is by usage: a seat matrix makes a simple price complicated.' },
        diagram: { checkedAt: checked, chips: true, picker: true, frame: 'none',
          plans: [{ name: 'Starter' }, { name: 'Professional', seats: ['Full', 'Dev', 'Collab'], solid: true }, { name: 'Organization', seats: ['Full', 'Dev', 'Collab'], solid: true }, { name: 'Enterprise', seats: ['Full', 'Dev', 'Collab'], solid: true }],
          table: { sticky: true, filters: true, groups: true, expand: true },
          alt: { zh: '我们画的 Figma 定价页结构示意图：页顶一排产品小标签和货币选择；四列方案用细线隔开，三个付费方案里各有 Full、Dev、Collab 三行席位价格，每行带一串产品小图标；对比表表头吸顶，上方有席位选择和「只看关键功能」开关，按产品分组，每行可展开。', en: 'Our diagram of the Figma pricing page structure: a row of product chips and a currency picker at the top; four plan columns split by hairlines, each paid plan with Full, Dev and Collab seat price rows, each row with product icons; a comparison table with a sticky header, a seat picker and a key-features switch above it, grouped by product, with expandable rows.' } } },
      { id: 'vercel-pricing', approach: 'table-first',
        useWhen: { zh: '功能行数很多、按用量计费，访客带着具体问题来查某一行（某个额度、某个单价）。', en: 'Many feature rows and usage-based billing, with visitors arriving to look up one row (a limit, a unit price).' },
        avoidWhen: { zh: '功能不多、看方案卡就能做决定时，搜索框和分组表是多余的。', en: 'Few features, where the plan cards are enough to decide: the search field and grouped table are overhead.' },
        diagram: { checkedAt: checked, frame: 'joined', plans: [{ name: 'Hobby' }, { name: 'Pro', badge: 'Popular', lead: 'solid' }, { name: 'Enterprise', custom: true }],
          table: { sticky: true, search: true, groups: true },
          alt: { zh: '我们画的 Vercel 定价页结构示意图：没有计费开关，三列方案拼在一个框里，Pro 标「Popular」、按钮实心，Enterprise 是定制价；对比表表头吸顶，左边是搜索功能的输入框，表格按产品分组。', en: 'Our diagram of the Vercel pricing page structure: no billing toggle, three plan columns joined in one frame, Pro marked “Popular” with a solid button, Enterprise priced as custom; a comparison table with a sticky header holding a feature search field on the left, grouped by product.' } } },
    ],
    comparison: {
      note: { zh: '下表是我们 2026-12-10 在桌面宽度重新打开这些页面时记下的设计观察（第一次记录是 2026-12-02），不是转化率或效果结论。2026-12-30 又打开了其中五个（没有重看 Raycast），结构没变，只有 Vercel 的 Pro 卡片上当天挂的是节日优惠，不是「Popular」。价格和文案会变，以原页为准。', en: 'These are design observations we noted when we reopened the pages at desktop width on 2026-12-10 (first recorded on 2026-12-02), not conversion or performance claims. On 2026-12-30 we opened five of them again (all but Raycast): the structures had not changed, only Vercel’s Pro card carried a holiday offer that day instead of “Popular”. Prices and wording change; the live page is the authority.' },
      columns: [
        { key: 'price', label: { zh: '价格怎么出现', en: 'How price appears' } },
        { key: 'tiers', label: { zh: '档位怎么区分', en: 'How tiers differ' } },
        { key: 'limits', label: { zh: '限制和用量怎么讲', en: 'How limits are explained' } },
        { key: 'finding', label: { zh: '对比表怎么帮人找', en: 'How the table helps you find a row' } },
      ],
      rows: [
        { id: 'linear-pricing', cells: {
          price: { zh: '价格在每列顶部；Basic 和 Business 各带一个「Billed yearly」开关', en: 'Price at the top of each column; Basic and Business each carry a “Billed yearly” toggle' },
          tiers: { zh: '四列平铺、没有卡片框，只有 Business 的「Get started」是浅色实心', en: 'Four flat columns with no card frames; only Business has a light solid “Get started”' },
          limits: { zh: '功能用细线和对勾列出；对比表里更高档才有的功能用灰叉标出，用量另计的几行（如云端编码 agent）只写「Usage-based」，旁边有「Full pricing details」链接', en: 'Features listed with hairlines and ticks; in the table grey crosses mark what only higher plans include, and the few rows billed by usage (the cloud coding agent, for example) just say “Usage-based”, next to a “Full pricing details” link' },
          finding: { zh: '四个方案名吸顶，滚动时一直跟着；表格按 Core、Code 等分组，悬停一行整行变亮，带 ⓘ 的行有说明', en: 'The four plan names stick to the top while you scroll; the table is grouped (Core, Code and so on), a hovered row brightens, and rows with an ⓘ carry a note' } } },
        { id: 'attio-pricing', cells: {
          price: { zh: '页顶居中 Monthly / Annual 开关，下面写「Save 20% with annual billing」；价格按 workspace 计，写明含几个席位', en: 'A centred Monthly / Annual switch with “Save 20% with annual billing” under it; prices are per workspace and say how many seats they include' },
          tiers: { zh: '四张圆角卡，Pro 描蓝边、带「Most popular」；对比表里 Pro 整列铺浅蓝底', en: 'Four rounded cards; Pro has a blue outline and “Most popular”, and its whole column is tinted pale blue in the table' },
          limits: { zh: '卡片上写「Includes 1 seat. Add seats for $35/mo each.」这样的加席位价；对比表列出各档的 records、credits 额度和超出后的单价（如「$240/mo per 1M records」）', en: 'Cards give the extra-seat price (“Includes 1 seat. Add seats for $35/mo each.”); the table lists each plan’s records and credits and the price beyond them (“$240/mo per 1M records”)' },
          finding: { zh: '吸顶表头一行里放计费开关和四档的名称、价格、按钮；Agents and AI、Automation 等分组标题也吸顶', en: 'The sticky header holds the billing switch and all four plans’ names, prices and buttons in one row; group headings such as Agents and AI and Automation stick too' } } },
        { id: 'raycast-pricing', cells: {
          price: { zh: '页顶 Monthly / Yearly 开关，Yearly 标「-20%」，按年时划掉原价再写年付总价；卡片里切 Pro / Plus / Max，价格就地变化', en: 'A Monthly / Yearly switch at the top, Yearly marked “-20%”, and on yearly the full price is struck through beside the annual total; switching Pro / Plus / Max inside a card changes the price in place' },
          tiers: { zh: '三张主卡，中间那张更高、按钮是白色；Enterprise 单独一块，写「Custom Pricing」', en: 'Three main cards, the middle one taller with a white button; Enterprise in its own block with “Custom Pricing”' },
          limits: { zh: '每条功能下面一行灰字解释（如 Bring Your Own Key）', en: 'One grey line of explanation under every feature (for example Bring Your Own Key)' },
          finding: { zh: '对比表五列（Free、Pro、Teams Free、Teams Pro、Enterprise），按子档位不同的格子里上下列出 Pro、Plus、Max 三行；我们滚动时表头没有吸顶', en: 'A five-column table (Free, Pro, Teams Free, Teams Pro, Enterprise); cells that differ by sub-tier stack Pro, Plus and Max lines; the header did not stick when we scrolled' } } },
        { id: 'notion-pricing', cells: {
          price: { zh: '左上 Pay monthly / Pay yearly 开关，旁边写「Save up to 20% with yearly」，右侧可选货币', en: 'A Pay monthly / Pay yearly switch top left with “Save up to 20% with yearly”, and a currency picker on the right' },
          tiers: { zh: '四个方案分成两组，各有一句标题：Free、Plus 在描边的「Essentials for staying organized.」里，Business、Enterprise 在灰底的「The AI workspace for work that matters.」里；Business 标「Recommended」，是唯一的黑色实心按钮', en: 'Four plans in two groups, each with a headline: Free and Plus in an outlined “Essentials for staying organized.”, Business and Enterprise in a grey “The AI workspace for work that matters.”; Business is marked “Recommended” and has the only solid black button' },
          limits: { zh: 'Business 卡片写明每月的 Standard、Select 两种 AI 额度，卡片下方另有一段说明可加购 Notion credits；对比表逐项写存储、页面历史天数等上限', en: 'The Business card states its monthly Standard and Select AI credits, a paragraph below the cards says more Notion credits can be bought, and the table gives limits such as storage and days of page history' },
          finding: { zh: '吸顶表头带四档价格和按钮；对比表按 Content、Sharing & collaboration、Notion AI 等分组，分组标题也吸顶', en: 'The sticky header carries all four prices and buttons; the table is grouped into Content, Sharing & collaboration, Notion AI and more, and the group headings stick too' } } },
        { id: 'figma-pricing', cells: {
          price: { zh: '每个付费方案里分 Full seat、Dev seat、Collab seat 三行价格，每行写附带的 AI 额度；只有 Professional 有 Monthly / Annual 开关，另两档写「Billed annually」；右上可选货币', en: 'Inside each paid plan, three price rows for Full, Dev and Collab seats, each with the AI credits it includes; only Professional has a Monthly / Annual switch, the other two say “Billed annually”; a currency picker top right' },
          tiers: { zh: '四列方案，每列下面有「Choose Professional if you:」这样的适用人群清单', en: 'Four plan columns, each followed by a “Choose Professional if you:” list of who it suits' },
          limits: { zh: '每种席位后面跟一串产品小图标，说明这种席位包含什么；页顶先列出全部产品名', en: 'Each seat type is followed by a string of product icons showing what it includes; the top of the page lists every product first' },
          finding: { zh: '表格上方可切换席位类型和「All features / Key features」，按产品分组，表头吸顶，每行可展开', en: 'A seat-type picker and an “All features / Key features” switch above the table, grouped by product, with a sticky header and expandable rows' } } },
        { id: 'vercel-pricing', cells: {
          price: { zh: 'Hobby、Pro、Enterprise 三列拼在一个框里，没有计费开关，Enterprise 写「Custom」；Pro 卡片写明含 $20 用量额度', en: 'Hobby, Pro and Enterprise joined in one frame with no billing switch, Enterprise reading “Custom”; the Pro card states its $20 of included usage' },
          tiers: { zh: 'Pro 标「Popular」，是唯一的实心按钮', en: 'Pro is marked “Popular” and has the only solid button' },
          limits: { zh: '每行写 Hobby 的每月包含量和 Pro 超出后的单价（如「Starting at $0.50 per 1M allowed requests」），部分分组带「Regional pricing」链接', en: 'Each row gives Hobby’s monthly allowance and Pro’s price beyond it (“Starting at $0.50 per 1M allowed requests”), and some groups link to “Regional pricing”' },
          finding: { zh: '吸顶表头里放「Search feature...」搜索框，对比表按产品分组', en: 'A “Search feature...” field in the sticky header, and the table grouped by product' } } },
      ],
    },
    brief: { zh: '保留现在的方案、价格和功能清单，一个字都不改。做三个信息结构不同的定价页方向：A 方案并排，只标一个推荐档；B 先按用途分组，再在组里选档；C 以能搜索、按产品分组的对比表为主。每个方向写清楚两件事：价格和用量限制分别在哪里第一次出现；访客从进入页面到找到适合自己的方案要几步。最后用同三种访客（个人试用、五人团队、按用量付费的大客户）比较三个方向各需要几步。', en: 'Keep the current plans, prices and feature list exactly as they are. Make three pricing page directions with different information structures: A, plans side by side with one recommended tier; B, plans grouped by purpose first, then a tier within the group; C, a searchable comparison table grouped by product. For each direction, state where price and usage limits first appear, and how many steps a visitor takes from landing to finding the right plan. Then compare the three directions on the same three visitors (a solo trial, a five-person team, a large usage-based customer): how many steps each needs.' },
    guides: ['/guides/write-a-design-brief-for-ai', '/guides/compare-design-directions', '/docs/check-a-design-reference-is-still-true'],
    alsoNote: { zh: '下面这些没有画结构图，也没有进对比表，只写一句值得看的地方。带封面和筛选的完整列表在[SaaS 定价页设计灵感](/collections/pricing-pages)。', en: 'These have no diagram and no row in the table, only one line on what to look at. The full list with covers is in [SaaS pricing page examples](/collections/pricing-pages).' },
    also: [
      { id: 'supabase-pricing', line: { zh: '四档方案共用一个细线框，下面接一个算力计算器，把订阅费、算力费和抵扣额逐行列成一张月账单。', en: 'Four plans share one thin frame, followed by a compute calculator that lists subscription, compute and credits as a monthly bill.' } },
      { id: 'clerk-pricing', line: { zh: '月付年付开关放在 Pro 和 Business 卡片里，超额单价就写在对应额度下面，阶梯折扣收进链接。', en: 'Monthly and annual switches sit inside the Pro and Business cards; the overage price is right under each limit, with volume tiers behind a link.' } },
      { id: 'planetscale-pricing', line: { zh: '没有方案卡，整页是一张配置单：选区域、引擎和规格，最后一行给出每月估算。', en: 'No plan cards: the page is an order form. Pick region, engine and size, and the last row gives a monthly estimate.' } },
      { id: 'neon-pricing', line: { zh: '按量计费的两档旁边写着估算月费，用“副业项目”这样的下拉选项说明估算的前提。', en: 'The two usage-based plans show an estimated monthly cost, with a dropdown such as “Side project or MVP” stating what it assumes.' } },
      { id: 'stripe-pricing', line: { zh: '每个产品一行，价格固定在右侧浅底栏里：数字加粗，单位另起一行，细则放进链接。', en: 'One row per product with the fee fixed in a tinted right column: bold number, unit on its own line, fine print behind a link.' } },
      { id: 'dub-pricing', line: { zh: '一条付款额滑杆横穿三档方案，额度不够的那一档整栏变淡。', en: 'One payout slider runs across all three plans, and a plan too small for the amount fades.' } },
      { id: 'workos-pricing', line: { zh: '每个产品各有一个计算器，滑杆刻度正好落在降价的数量上，单价表放在旁边。', en: 'Each product has its own calculator; slider ticks fall where the unit price drops, with the rate table beside it.' } },
      { id: 'posthog-pricing', line: { zh: '两张卡按先后编号：先免费用，碰到上限再加银行卡，中间写明触发条件。', en: 'Two numbered cards in order: start free, then add a card when you hit a limit, with the trigger written between them.' } },
    ],
    faq: [
      [{ zh: '四种结构该选哪一种？', en: 'Which of the four structures should I choose?' }, { zh: '看访客最难回答的问题是什么。「哪一档适合我」用方案并排；「我属于哪一类」先分组；「我的团队要付多少」按席位拆；「某个额度是多少」以对比表为主。', en: 'Look at the question visitors find hardest. “Which plan fits me?” suits plans side by side; “which kind of customer am I?” suits groups first; “what will my team pay?” suits prices by seat; “what is the limit on this?” suits a table-first page.' }],
      [{ zh: '一定要标出推荐档吗？', en: 'Do I need to highlight a recommended plan?' }, { zh: '只有你真能说出它适合谁时才标，而且只标一个。这六个页面里，Linear 只靠一个实心按钮，Attio 加了描边、标签和整列底色，分量差很多。没有推荐理由时，四档一样重也可以。', en: 'Only when you can say who it is for, and only one. Among these six pages Linear uses a single solid button, while Attio adds an outline, a badge and a tinted column, which is far louder. With no reason to recommend one, four equal plans are fine.' }],
      [{ zh: '免费版和企业版放在哪里？', en: 'Where do the free and enterprise plans go?' }, { zh: '免费版放在第一列，六个页面都是这样。企业版没有公开价格时，写明是定制价，可以放最后一列，也可以像 Raycast 那样单独放一条，把主要位置留给能直接购买的方案。', en: 'Free goes in the first column, as on all six pages. When enterprise has no public price, say it is custom; it can take the last column or, as Raycast does, a strip of its own, leaving the main space to plans people can buy at once.' }],
      [{ zh: '每个定价页都需要对比表吗？', en: 'Does every pricing page need a comparison table?' }, { zh: '不需要。方案卡上的清单就能说清差别时，表格只会重复。有几十行功能、或者各档额度不同时再加，并让表头吸顶、按功能分组。', en: 'No. If the list on each card already explains the difference, a table only repeats it. Add one when there are dozens of features or different limits per plan, and give it a sticky header and groups.' }],
    ] },
];

// What the gate checks against: the published library ids, their facets, whether each has a picture to show, and the site's routes.
export type TopicContext = { ids: Set<string>; facets: Record<string, ReferenceFacets>; hasCover: (id: string) => boolean; routes: Set<string> };
const filled = (c?: Copy) => !!c?.zh?.trim() && !!c?.en?.trim();
// The publishing gate. `ok` says the content is complete; publishing also needs a person to set `status: 'ready'`.
export function topicGate(t: Topic, { ids, facets, hasCover, routes }: TopicContext) {
  const problems: string[] = [], declared = new Set(t.approaches.map(a => a.id)), seen = new Set<string>();
  if (!filled(t.intent)) problems.push('intent is missing');
  const valid = t.examples.filter(e => {
    const why = seen.has(e.id) ? 'listed twice' : !ids.has(e.id) ? 'not a published library entry' : !facets[e.id] ? 'has no facets'
      : facets[e.id].status !== 'reviewed' ? 'facets not reviewed' : !matches(t, facets[e.id]) ? `does not match ${JSON.stringify(t.where)}`
      : !hasCover(e.id) ? 'has no cover image' : !e.diagram || !e.diagram.plans?.length || !filled(e.diagram.alt) ? 'has no structure diagram' : !declared.has(e.approach) ? `unknown approach ${e.approach}` : !filled(e.useWhen) || !filled(e.avoidWhen) ? 'use / avoid line missing' : '';
    seen.add(e.id); if (why) problems.push(`${e.id}: ${why}`); return !why;
  }).map(e => e.id);
  const approaches = [...new Set(t.examples.filter(e => valid.includes(e.id)).map(e => e.approach))];
  if (valid.length < topicRules.minimumExamples) problems.push(`${valid.length} valid examples, ${topicRules.minimumExamples} needed`);
  if (approaches.length < topicRules.minimumApproaches) problems.push(`${approaches.length} approaches covered, ${topicRules.minimumApproaches} needed`);
  const c = t.comparison;
  if (!filled(c?.note) || (c?.columns.length ?? 0) < 2) problems.push('comparison needs a note and at least two columns');
  else for (const id of valid) { const row = c.rows.find(r => r.id === id);
    if (!row) problems.push(`comparison has no row for ${id}`); else for (const col of c.columns) if (!filled(row.cells[col.key])) problems.push(`comparison ${id}.${col.key} is empty`); }
  for (const r of c?.rows ?? []) if (!valid.includes(r.id)) problems.push(`comparison row ${r.id} is not a valid example`);
  if (!filled(t.brief)) problems.push('brief is missing');
  const listed = new Set<string>();
  for (const e of t.also) { if (listed.has(e.id) || seen.has(e.id) || !ids.has(e.id) || !facets[e.id] || !matches(t, facets[e.id]) || !filled(e.line)) problems.push(`also ${e.id}: listed twice, unpublished, off-topic or without a line`); listed.add(e.id); }
  if (![t.metaTitle, t.description, t.alsoNote, ...t.faq.flat()].every(filled) || t.faq.length < 3) problems.push('browser title, description, note or questions missing');
  for (const g of t.guides) if (!routes.has(g)) problems.push(`guide link ${g} does not resolve`);
  return { ok: problems.length === 0, valid, approaches, problems };
}
// What a build shows: production only topics a person marked ready and the gate passes; previews every topic, flagged.
export function visibleTopics(context: TopicContext, showDrafts: boolean) {
  return topics.flatMap(t => { const gate = topicGate(t, context), ready = t.status === 'ready' && gate.ok;
    return showDrafts || ready ? [{ ...t, ready, gate }] : []; });
}
// A topic marked ready that fails the gate stops the build instead of quietly staying unpublished.
export function assertReadyTopics(context: TopicContext) {
  const broken = topics.filter(t => t.status === 'ready').map(t => [t.slug, topicGate(t, context).problems] as const).filter(([, p]) => p.length);
  if (broken.length) throw new Error(`Topics marked ready fail the gate:\n${broken.map(([s, p]) => `${s}: ${p.join('; ')}`).join('\n')}`);
}
export const topicBySlug = (slug: string) => topics.find(t => t.slug === slug);
// One search intent, one URL: keywords compare case- and space-insensitively.
export const keywordKey = (k: string) => k.toLowerCase().replace(/\s+/g, '');
