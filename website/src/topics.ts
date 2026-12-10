// Decision topics (/collections/<slug>, "one design decision, one page"): a facet collection answers "show me pricing pages",
// a topic answers "which way should I build mine". Each names the decision, sorts existing library entries into approaches with
// a "use when / avoid when" line each, compares them in a small table of design observations (never conversion claims) and ends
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
export type TopicExample = { id: string; approach: string; useWhen: Copy; avoidWhen: Copy };
export type Comparison = { note: Copy; columns: { key: string; label: Copy }[]; rows: { id: string; cells: Record<string, Copy> }[] };
export type Topic = {
  slug: string; status: 'draft' | 'ready'; translations?: Translations; keywords: string[];
  // Every example must be a reviewed library entry matching these facets, so the topic cannot drift from its subject.
  where: Partial<Record<FacetName, string>>;
  short: Copy; title: Copy; intent: Copy; intro: Copy;
  approaches: Approach[]; examples: TopicExample[]; comparison: Comparison; brief: Copy; guides: string[];
};
export const topicRules = { minimumExamples: 5, minimumApproaches: 3 };
const enDraft: Translations = { en: { status: 'draft' } };
// What the observations rest on: our notes on each entry, last checked against the live pages on this date.
const unrecorded = { zh: '笔记未记录', en: 'Not in our notes' };

export const topics: Topic[] = [
  { slug: 'saas-pricing-page-examples', status: 'draft', translations: enDraft, where: { pageTypes: 'pricing' },
    keywords: ['saas pricing page examples', 'saas pricing page', 'pricing page examples', 'pricing page design', 'pricing page inspiration', 'SaaS 定价页', '定价页设计', '定价页案例', '价格页设计'],
    short: { zh: 'SaaS 定价页', en: 'SaaS pricing pages' },
    title: { zh: 'SaaS 定价页怎么做：四种信息结构和六个真实案例', en: 'SaaS pricing page examples: four information structures, six real pages' },
    intent: { zh: '帮你决定定价页用哪种信息结构：方案并排、先分组再选档、按席位拆价格，还是以对比表为主。', en: 'Helps you decide which information structure your pricing page uses: plans side by side, groups before tiers, prices split by seat, or a table-first page.' },
    intro: { zh: '定价页要决定的不是好不好看，而是访客要走几步才能找到适合自己的那一档，以及价格和用量限制在哪里第一次出现。这一页把六个产品自己的定价页按信息结构分成四种做法，每个案例写明什么时候用、什么时候别用，再给一段可以直接交给 agent 的需求。', en: 'The decision on a pricing page is not whether it looks good but how many steps a visitor takes to find their plan, and where price and usage limits first appear. This page sorts six products’ own pricing pages into four information structures, says when to use and when to avoid each, and ends with a brief you can hand straight to an agent.' },
    approaches: [
      { id: 'plan-columns', name: { zh: '方案并排', en: 'Plans side by side' }, summary: { zh: '三到四个方案横排，一个推荐档用按钮或底色标出来，下面接一张对比表。', en: 'Three or four plans in a row, one recommended tier marked by its button or tint, a comparison table below.' } },
      { id: 'nested-tiers', name: { zh: '先选组，再选档', en: 'Group first, then tier' }, summary: { zh: '顶层只留少数几个选择，子档位收进卡片里的小开关，或按用途分成两组底色。', en: 'Only a few choices at the top level; sub-tiers go into a small switch inside a card, or plans split into two tinted groups by purpose.' } },
      { id: 'seat-matrix', name: { zh: '按席位拆价格', en: 'Prices split by seat' }, summary: { zh: '每个方案里再按席位类型列价格，并说明每种席位能用哪些产品。', en: 'Inside each plan, a price per seat type, with what each seat can use.' } },
      { id: 'table-first', name: { zh: '以对比表为主', en: 'Table first' }, summary: { zh: '方案少、功能多：把精力放在能搜索、按产品分组的对比表和具体的用量单价上。', en: 'Few plans, many features: the work goes into a searchable comparison table grouped by product, with exact usage prices.' } },
    ],
    examples: [
      { id: 'linear-pricing', approach: 'plan-columns',
        useWhen: { zh: '方案不多，差别靠一列功能清单就说得清；想让页面安静，只用一个实心按钮指出推荐档。', en: 'Few plans whose differences one feature list can carry, and you want a quiet page where one solid button points at the recommended tier.' },
        avoidWhen: { zh: '价格随用量变化、需要解释单价时，平铺的列和对勾讲不清用量。', en: 'Price moves with usage and needs unit prices explained: flat columns and ticks cannot carry that.' } },
      { id: 'attio-pricing', approach: 'plan-columns',
        useWhen: { zh: '有一个明确想推的方案，对比表很长，滚动时需要一直看得到各档价格。', en: 'There is one plan you clearly lead with and a long comparison table where every price must stay in view while scrolling.' },
        avoidWhen: { zh: '没有真正的推荐档时，整列铺底色会把访客推向不一定适合他的方案。', en: 'There is no genuine recommended tier: tinting a whole column then pushes visitors toward a plan that may not fit them.' } },
      { id: 'raycast-pricing', approach: 'nested-tiers',
        useWhen: { zh: '档位多（个人和团队各有几档），但想让主卡片保持三张，子档位在卡片里就地切换。', en: 'Many tiers (several each for individuals and teams), but you want the main cards to stay at three, switching sub-tiers inside the card.' },
        avoidWhen: { zh: '子档位之间差别大到需要并排比较时，藏进开关反而要来回点。', en: 'Sub-tiers differ enough to need a side-by-side look: hidden in a switch, they make people click back and forth.' } },
      { id: 'notion-pricing', approach: 'nested-tiers',
        useWhen: { zh: '方案明显分成两类用途（个人整理和团队、AI），先让访客选组再选档。', en: 'The plans clearly serve two purposes (personal organising versus teams and AI), so visitors pick a group before a tier.' },
        avoidWhen: { zh: '方案之间只是额度多少的差别、没有用途之分时，分组只会多一层判断。', en: 'The plans differ only in how much you get, not in purpose: grouping then adds one more decision.' } },
      { id: 'figma-pricing', approach: 'seat-matrix',
        useWhen: { zh: '同一个方案里不同角色付不同的价钱，需要说清每种席位能用哪些产品。', en: 'Different roles pay different prices within one plan, and you must show which products each seat includes.' },
        avoidWhen: { zh: '只有一种席位或者按用量计费时，席位矩阵会把简单的价格变复杂。', en: 'There is only one seat type or billing is by usage: a seat matrix makes a simple price complicated.' } },
      { id: 'vercel-pricing', approach: 'table-first',
        useWhen: { zh: '功能行数很多、按用量计费，访客带着具体问题来查某一行（某个额度、某个单价）。', en: 'Many feature rows and usage-based billing, with visitors arriving to look up one row (a limit, a unit price).' },
        avoidWhen: { zh: '功能不多、看方案卡就能做决定时，搜索框和分组表是多余的。', en: 'Few features, where the plan cards are enough to decide: the search field and grouped table are overhead.' } },
    ],
    comparison: {
      note: { zh: '下表是我们 2026-12-02 打开这些页面时记下的设计观察，不是转化率或效果结论。“笔记未记录”只表示我们没有记下这一项，不代表页面上没有。', en: 'These are design observations we noted when we opened the pages on 2026-12-02, not conversion or performance claims. “Not in our notes” means only that we did not record it, not that the page lacks it.' },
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
          limits: { zh: '功能用细线和对勾列出；对比表里悬停一行会弹出说明，更高档才有的功能用灰叉标出', en: 'Features listed with hairlines and ticks; hovering a table row shows a note, and grey crosses mark what only higher plans include' },
          finding: { zh: '四个方案名吸顶，滚动时一直跟着', en: 'The four plan names stick to the top while you scroll' } } },
        { id: 'attio-pricing', cells: {
          price: { zh: '页顶 Monthly / Annual 开关，标「Save 20%」', en: 'A Monthly / Annual switch at the top, marked “Save 20%”' },
          tiers: { zh: '四张圆角卡，Pro 描蓝边、带「Most popular」；对比表里 Pro 整列铺浅蓝底', en: 'Four rounded cards; Pro has a blue outline and “Most popular”, and its whole column is tinted pale blue in the table' },
          limits: unrecorded,
          finding: { zh: '吸顶表头滚动后压成一行「Free $0 / Plus $40/mo / Pro $100/mo / Ultra $1,000/mo」', en: 'On scroll the sticky header compresses into one line, “Free $0 / Plus $40/mo / Pro $100/mo / Ultra $1,000/mo”' } } },
        { id: 'raycast-pricing', cells: {
          price: { zh: '页顶 Monthly / Yearly 开关，Yearly 标「-20%」；卡片里切 Pro / Plus / Max，价格就地变化', en: 'A Monthly / Yearly switch at the top, Yearly marked “-20%”; switching Pro / Plus / Max inside a card changes the price in place' },
          tiers: { zh: '三张主卡，中间那张更高、按钮是白色；Enterprise 单独一块，写「Custom Pricing」', en: 'Three main cards, the middle one taller with a white button; Enterprise in its own block with “Custom Pricing”' },
          limits: { zh: '每条功能下面一行灰字解释（如 Bring Your Own Key）', en: 'One grey line of explanation under every feature (for example Bring Your Own Key)' },
          finding: unrecorded } },
        { id: 'notion-pricing', cells: {
          price: { zh: 'Pay monthly / Pay yearly 开关，右侧可选货币', en: 'A Pay monthly / Pay yearly switch, with a currency picker on the right' },
          tiers: { zh: '四个方案分成两组底色（Free、Plus 和 Business、Enterprise）；Business 标「Recommended」，是唯一的黑色实心按钮', en: 'Four plans in two tinted groups (Free and Plus; Business and Enterprise); Business is marked “Recommended” and has the only solid black button' },
          limits: unrecorded,
          finding: { zh: '对比表按 Content、Sharing & collaboration、Notion AI 分组，表头吸顶', en: 'The table is grouped into Content, Sharing & collaboration and Notion AI, with a sticky header' } } },
        { id: 'figma-pricing', cells: {
          price: { zh: '每个付费方案里分 Full seat、Dev seat、Collab seat 三行价格；右上可选货币', en: 'Inside each paid plan, three price rows for Full, Dev and Collab seats; a currency picker top right' },
          tiers: { zh: '四列方案，每列下面有「Choose Professional if you:」这样的适用人群清单', en: 'Four plan columns, each followed by a “Choose Professional if you:” list of who it suits' },
          limits: { zh: '每种席位后面跟一串产品小图标，说明这种席位包含什么', en: 'Each seat type is followed by a string of product icons showing what it includes' },
          finding: { zh: '可切换席位类型和「All features / Key features」，按产品分组，每行可展开', en: 'A seat-type picker and an “All features / Key features” switch, grouped by product, with expandable rows' } } },
        { id: 'vercel-pricing', cells: {
          price: { zh: 'Hobby、Pro、Enterprise 三列', en: 'Three columns: Hobby, Pro and Enterprise' },
          tiers: { zh: 'Pro 标「Popular」', en: 'Pro is marked “Popular”' },
          limits: { zh: '用量写成具体数字和单价', en: 'Usage given as exact numbers and unit prices' },
          finding: { zh: '吸顶表头里放「Search feature...」搜索框，对比表按产品分组', en: 'A “Search feature...” field in the sticky header, and the table grouped by product' } } },
      ],
    },
    brief: { zh: '保留现在的方案、价格和功能清单，一个字都不改。做三个信息结构不同的定价页方向：A 方案并排，只标一个推荐档；B 先按用途分组，再在组里选档；C 以能搜索、按产品分组的对比表为主。每个方向写清楚两件事：价格和用量限制分别在哪里第一次出现；访客从进入页面到找到适合自己的方案要几步。最后用同三种访客（个人试用、五人团队、按用量付费的大客户）比较三个方向各需要几步。', en: 'Keep the current plans, prices and feature list exactly as they are. Make three pricing page directions with different information structures: A, plans side by side with one recommended tier; B, plans grouped by purpose first, then a tier within the group; C, a searchable comparison table grouped by product. For each direction, state where price and usage limits first appear, and how many steps a visitor takes from landing to finding the right plan. Then compare the three directions on the same three visitors (a solo trial, a five-person team, a large usage-based customer): how many steps each needs.' },
    guides: ['/guides/write-a-design-brief-for-ai', '/guides/compare-design-directions', '/docs/check-a-design-reference-is-still-true'] },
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
      : !hasCover(e.id) ? 'has no cover image' : !declared.has(e.approach) ? `unknown approach ${e.approach}` : !filled(e.useWhen) || !filled(e.avoidWhen) ? 'use / avoid line missing' : '';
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
