// Collection pages (/collections/<slug>): references that share facet values (reference-facets.ts), each page with a
// hand-written intro. A collection goes public only when at least `minimumReviewed` of its references have reviewed
// facets: production leaves the others out entirely (no page, no link, no sitemap line), while local builds and Vercel
// previews build every collection, list draft members too and mark the page noindex, so it can be read before review.
// Plain data and functions only: the prerender imports this without a TS loader for JSX.
import type { FacetName, ReferenceFacets } from './reference-facets';
import { sectionOf } from './inspiration-sections';
import { curatedOrder, type Ranked } from './curated-order';
import type { Translations } from './i18n/translations';
import { branded } from './title-width';
type Copy = { zh: string; en: string };
// `section` narrows a collection to one library section or several (inspiration-sections.ts), e.g. sites only for a "websites" page.
// The longer introduction, groups and questions some collections have are in collection-guides.ts.
// `cover` is the work whose picture stands for the collection on the index, chosen by eye: a wide picture that shows the work,
// not only a logo. Without one the index takes the first work whose picture is free.
// `criteria` says in one line what `where` and `section` select. The page shows it under the intro.
export type Collection = { slug: string; where: Partial<Record<FacetName, string>>; section?: string | string[]; cover?: string; short: Copy; title: Copy; intro: Copy; criteria: Copy };
type Row = Ranked;
// The browser title says how many examples the page lists and of what: "24 dark website design examples". `count` is always what
// the page shows. A title that ends in neither "examples" nor "inspiration" already names its things and only takes the number.
export const examplesTitle = (count: number, topic: string, lang: 'zh' | 'en') => branded(lang === 'en' ? `${count} ${topic} examples` : `${count} 个${/^[A-Za-z]/.test(topic) ? ' ' : ''}${topic}案例`);
export const collectionTitle = (c: Pick<Collection, 'title'>, count: number, lang: 'zh' | 'en') => { const title = c.title[lang], topic = title.replace(lang === 'en' ? / (?:examples|inspiration)$/ : /灵感$/, '');
  const inner = /^[A-Z][a-z]+\b/.test(topic) ? topic[0].toLowerCase() + topic.slice(1) : topic;
  return topic === title ? branded(lang === 'en' ? `${count} ${inner}` : `${count} 个${topic}`) : examplesTitle(count, inner, lang); };
export const minimumReviewed = 6;

export const collections: Collection[] = [
  { slug: 'dark-websites', where: { medium: 'website', styles: 'dark' }, section: 'web', cover: 'theblackdial',
    short: { zh: '深色网站', en: 'Dark sites' },
    title: { zh: '深色网站设计灵感', en: 'Dark website design examples' },
    intro: { zh: '这一组深色网站设计来自开发者工具、工作室和产品发布页。深色背景把注意力交给产品截图、代码和少量强调色，但更考验层级：灰阶要分出三到四档，正文要看得清。留意它们不只靠明暗，怎么区分卡片、分隔线和链接。', en: 'Dark website design examples from developer tools, studios and product launches. A dark page puts screenshots, code and a single accent up front, but it needs three or four clearly separate greys and body text that stays readable. Look at how each site tells cards, dividers and links apart without relying on brightness alone.' },
    criteria: { zh: '网站，且主要页面以深色为底。', en: 'Websites whose main pages sit on a dark background.' } },
  { slug: 'developer-tool-websites', where: { industry: 'dev-tools', medium: 'website' }, section: 'web', cover: 'fly',
    short: { zh: '开发者工具', en: 'Dev tools' },
    title: { zh: '开发者工具网站设计灵感', en: 'Developer tool website examples' },
    intro: { zh: '开发者先看能不能用、怎么接入，再看口号。这一组网站多数在首屏或紧接着放出安装命令、代码片段或真实界面，用文档式的克制排版建立信任。看它们怎么在“一句话说清价值”和“马上能试”之间排先后。', en: 'Homepages of tools made for developers: editors, hosting, databases, APIs. Developers check whether it works and how it plugs in before they read the slogan, so many of these sites show a code sample, an install command or the real interface early. Look at what each one puts first: the one-line value or the thing you can try.' },
    criteria: { zh: '网站，且产品主要面向开发者。', en: 'Websites for products made mainly for developers.' } },
  { slug: 'ai-product-websites', where: { industry: 'ai', medium: 'website' }, section: ['web', 'interface'],
    short: { zh: 'AI 产品', en: 'AI products' },
    title: { zh: 'AI 产品官网设计灵感', en: 'AI product website examples' },
    intro: { zh: '这一组 AI 产品官网设计涵盖语音和写作工具、编程助手和模型服务。最难讲清的是产品到底会做什么，好懂的页面不堆形容词，而是给一个具体任务、一个输入框或一段真实输出。看它们的首屏先让你看到什么、试到什么。', en: 'AI product website examples, from voice and writing tools to coding assistants and model providers. The hard part is saying what the product actually does, and the clearest pages show one concrete task, an input box or a real output instead of adjectives. Look at what each first screen lets you see or try.' },
    criteria: { zh: '网站，且产品本身是 AI 产品。', en: 'Websites whose product is itself an AI product.' } },
  { slug: 'fintech-design', where: { industry: 'fintech' },
    short: { zh: '金融科技', en: 'Fintech' },
    title: { zh: '金融科技设计灵感', en: 'Fintech website and app design examples' },
    intro: { zh: '涉及钱的界面，信任先于惊艳：数字要对齐、状态要明确、每一步操作都要能确认和撤回。这一组包括官网和应用里的交互细节，看它们怎么用动效交代金额变化，而不是制造焦虑。', en: 'Fintech design from both sides: public websites, and the cards, sheets and brand work around the product. With money on screen, trust comes first, so numbers line up, states are explicit and each step can be checked or undone. Look at how motion is used to explain a changing amount rather than to add pressure.' },
    criteria: { zh: '金融和支付类产品的网站、界面和品牌作品。', en: 'Websites, interfaces and brand work for finance and payment products.' } },
  { slug: 'design-studio-websites', where: { industry: 'studio' }, section: 'web',
    short: { zh: '设计工作室', en: 'Studios' },
    title: { zh: '设计工作室网站灵感', en: 'Design studio website examples' },
    intro: { zh: '工作室官网本身就是作品集的第一件作品。这一组在“展示案例”和“说明我们是谁”之间做了不同取舍：有的用可筛选的索引，有的让一个大案例占满首屏。看案例怎么被组织、怎么被找到。', en: 'Websites of design studios and agencies, where the site is the first piece in the portfolio. Some open with a filterable index, others give the whole first screen to one project or one sentence. Look at how the work is organized, how quickly you can find a case, and how much the studio says about itself.' },
    criteria: { zh: '设计工作室或设计公司的官网。', en: 'The official websites of design studios and agencies.' } },
  { slug: 'product-ui-hero', where: { patterns: 'product-ui-hero' },
    short: { zh: '首屏设计', en: 'Hero section' },
    title: { zh: '落地页首屏设计灵感', en: 'Hero section examples' },
    intro: { zh: '这一组落地页首屏设计都把真实的产品界面放进首屏，用产品本身代替承诺。难点是截图要大到能看清，又不能压过标题。看它们怎么裁切界面，以及首屏之后第一段讲什么。', en: 'Hero section examples from landing pages that put the real product interface in the first screen instead of a promise about it. The screenshot has to be big enough to read without drowning the headline. Look at how each page crops the interface and what the first section after the hero explains.' },
    criteria: { zh: '首屏直接出现真实产品界面的页面。', en: 'Pages that show the real product interface in the first screen.' } },
  { slug: 'tabbed-feature-sections', where: { patterns: 'tabbed-features' },
    short: { zh: '分标签功能', en: 'Tabbed features' },
    title: { zh: '分标签讲功能的设计灵感', en: 'Tabbed feature section examples' },
    intro: { zh: '功能多、阶段多的产品常用标签页把介绍切成几段，每段配一张对应的界面。它省空间，但被折叠的内容很多人不会点开。看这一组怎么命名标签、默认停在哪一页、切换时界面怎么跟着变。', en: 'Product pages that split a long feature list into tabs, each with its own view. Tabs save space, but many visitors never open the ones that are hidden. Look at how the tabs are named, which one is open by default, and how the picture changes when you switch.' },
    criteria: { zh: '用标签页切换来介绍功能的页面或区块。', en: 'Pages or sections that explain features through switchable tabs.' } },
  { slug: 'testimonial-sections', where: { patterns: 'testimonials' }, cover: 'ramp',
    short: { zh: '用户评价', en: 'Testimonials' },
    title: { zh: '用户评价区块设计灵感', en: 'Testimonial section examples' },
    intro: { zh: '评价区块有用的前提是可信：真实姓名、职位和公司，具体的结果胜过泛泛的夸奖。看这一组把评价放在页面哪里、配不配头像和标志、一屏放几条，以及怎么避免它变成没人读的轮播。', en: 'How real websites show what customers say. A testimonial helps only when it is believable: a name, a role, a company and a specific result beat general praise. Look at where the section sits on the page, how many quotes fit on one screen, and how it avoids becoming a carousel nobody reads.' },
    criteria: { zh: '页面里有用户或客户评价区块。', en: 'Pages that include a section of customer or user quotes.' } },
  { slug: 'micro-interactions', where: { techniques: 'micro-interaction' }, cover: 'x-kimrebeccaa-506732',
    short: { zh: '微交互', en: 'Micro-interactions' },
    title: { zh: '微交互设计灵感', en: 'Micro-interaction examples' },
    intro: { zh: '这一组微交互设计按类型分好了组：按钮、开关、输入、加载、拖动等。微交互是一次操作的反馈：按下、切换、完成、出错。多数是设计师发布的短视频，看节奏、缓动，以及一个状态怎么接到下一个。', en: 'Micro-interaction examples sorted by type: buttons, toggles, inputs, loading, drag and more. A micro-interaction is the feedback for one action: a press, a switch, a finished task, an error. Most are short videos posted by designers, so look at the timing, the easing and how one state leads to the next.' },
    criteria: { zh: '以单次操作的反馈动效为重点的作品。', en: 'Work whose point is the feedback for a single action.' } },
  { slug: 'grain-texture', where: { styles: 'texture' }, cover: 'seeingdouble',
    short: { zh: '颗粒肌理', en: 'Grain' },
    title: { zh: '颗粒与肌理风格设计灵感', en: 'Grain and texture design examples' },
    intro: { zh: '颗粒、噪点和纸张肌理让平面的数字界面有了材质感，也最容易做脏。看这一组肌理的强度、只用在背景还是也用在图形上，以及在小屏幕和深色模式下是否还清楚。', en: 'Websites, films and brand work that use grain, noise, paper or fabric to give a flat screen some material. Texture is also the quickest way to make a design look dirty. Look at how strong it is, whether it stays in the background or reaches the graphics, and whether text on top is still easy to read.' },
    criteria: { zh: '颗粒、噪点、纸张或织物肌理是画面主要特征的作品。', en: 'Work where grain, noise, paper or fabric texture is a main visual feature.' } },
  { slug: 'illustrated-design', where: { styles: 'illustrated' }, cover: 'pre-stealth',
    short: { zh: '插画风', en: 'Illustrated' },
    title: { zh: '插画风设计灵感', en: 'Illustrated website and brand design examples' },
    intro: { zh: '插画能给产品一个别人抄不走的声音，但它需要一整套规则：线条、配色、人物比例和使用场合。这一组横跨网站、品牌和动效，看插画承担的是装饰、解释还是情绪，以及它和界面文字怎么分工。', en: 'Websites, brand work and animation led by illustration rather than photos or screenshots. Illustration can give a product a voice that is hard to copy, but only with consistent rules for line, color and figures. Look at whether the drawing explains, decorates or sets a mood, and how it shares the page with the text.' },
    criteria: { zh: '以插画为主要画面的网站、品牌和动效作品。', en: 'Websites, brand work and motion where illustration carries the picture.' } },
  { slug: 'productivity-websites', where: { industry: 'productivity', medium: 'website' }, section: 'web', cover: 'readwise',
    short: { zh: '效率工具', en: 'Productivity' },
    title: { zh: '协作与效率工具网站设计灵感', en: 'Productivity app website examples' },
    intro: { zh: '效率工具卖的是每天省下的时间，可它的界面往往又密又满。这一组官网里，有的直接把真实界面放进首屏，有的用一封信或一页宣言讲态度。看它们怎么在信息密度和第一眼的清楚之间取舍，以及截图之后先讲功能还是先讲人。', en: 'Websites for note-taking, planning, scheduling and teamwork tools. These products are often dense inside, so each homepage has to choose between showing the full interface and staying clear at first glance. Look at whether the hero uses the real product, a letter or a statement, and whether features or people come next.' },
    criteria: { zh: '网站，且产品是协作或效率工具。', en: 'Websites for collaboration and productivity tools.' } },
  { slug: 'mobile-app-interfaces', where: { medium: 'mobile-app' }, cover: 'flighty',
    short: { zh: '移动应用', en: 'Mobile apps' },
    title: { zh: '移动应用界面设计灵感', en: 'Mobile app UI design examples' },
    intro: { zh: '手机屏幕小，拇指是主要的输入。这一组是设计师发布的应用界面和交互片段：引导页、弹出层、手势和小组件。看它们怎么把一次操作的反馈做清楚又不挡住内容，再想想单手、弱网和系统字体放大时是否还成立。', en: 'Mobile app screens and interaction clips posted by designers: onboarding, sheets, gestures and widgets. The screen is small and the thumb does most of the work. Look at how each one gives clear feedback without covering the content, then check whether it would still hold up one-handed or with larger system text.' },
    criteria: { zh: '为手机应用设计的界面或交互。', en: 'Interfaces and interactions designed for phone apps.' } },
  { slug: 'brand-identity-design', where: { medium: 'brand-identity' }, cover: 'behance-258648347',
    short: { zh: '品牌识别', en: 'Identity' },
    title: { zh: '品牌识别设计灵感', en: 'Brand identity design examples' },
    intro: { zh: '一个标志不是一套品牌。这一组展示的是系统：标志在不同底色、尺寸和物料上的样子，配套的图标、字体和版式规则。看它们怎么让同一套元素在名片、贴纸、网页和动效里都认得出来，以及哪里留出了变化的余地。', en: 'Brand identities shown as systems, not single logos: marks, app icons, type, color and layout rules on real materials. Look at how the same few elements stay recognizable on cards, stickers, web pages and in motion, and where each system leaves room to change.' },
    criteria: { zh: '以标志、图标、字体等识别系统为主体的作品。', en: 'Work whose subject is an identity system: logo, icons, type and their use.' } },
  { slug: 'bento-grid-layouts', where: { patterns: 'bento-grid' }, cover: 'poppi',
    short: { zh: '便当格', en: 'Bento grids' },
    title: { zh: '便当格布局设计灵感', en: 'Bento grid examples' },
    intro: { zh: '这一组便当格布局来自产品首页和功能页。便当格（bento grid）把几个功能切成大小不一的卡片，一屏讲完。风险是每一格都想抢眼，最后没有重点。看它们怎么分配大小、哪一格放真实界面、哪一格只放一句话。', en: 'Bento grid examples from product homepages and feature pages. A bento grid fits several features into one screen as cards of different sizes, and the risk is that every cell competes and nothing leads. Look at how the cells are sized, which one gets the real interface and which only a sentence.' },
    criteria: { zh: '用大小不一的卡片拼成便当格布局的页面。', en: 'Pages that use a bento grid: cards of different sizes fitted together.' } },
  { slug: 'big-type-layouts', where: { patterns: 'editorial-type' }, cover: 'mymind',
    short: { zh: '大字号', en: 'Big type' },
    title: { zh: '大字号排版设计灵感', en: 'Big typography website and layout examples' },
    intro: { zh: '把字放大到占满半屏，文字本身就成了画面。这种做法省掉了配图，却要求字体、字距和断行都经得起细看。看这一组用的是衬线还是无衬线、标题和正文差了几级，以及大字之后怎么把读者带到下一段。', en: 'Layouts where the words are the picture, with type large enough to fill much of the screen. That saves an image, but the typeface, spacing and line breaks have to survive a close look. Look at the choice of serif or sans, the size gap between headline and body, and how the page leads you on after the big type.' },
    criteria: { zh: '以超大字号文字作为主要画面的网站和版式。', en: 'Websites and layouts where oversized type is the main visual.' } },
  { slug: 'documentation-pages', where: { pageTypes: 'docs' }, cover: 'x-shadcn-330858',
    short: { zh: '文档页', en: 'Docs' },
    title: { zh: '文档与帮助页设计灵感', en: 'Documentation page design examples' },
    intro: { zh: '文档页是用户卡住时才来的地方，要能很快找到答案。这一组来自产品的帮助中心和开发文档：侧栏目录、本页大纲、提示框和嵌入视频。看它们怎么分层级、怎么标出谁能用这个功能，以及长页面里怎么让人不迷路。', en: 'Help centers and developer docs from real products. People arrive here when they are stuck, so the answer has to be quick to find. Look at the sidebar, the on-page outline and the callouts, how a page says who can use a feature, and how it keeps you oriented when it gets long.' },
    criteria: { zh: '产品的帮助中心或开发文档页面。', en: 'Help center and developer documentation pages of real products.' } },
  { slug: 'gesture-interactions', where: { techniques: 'drag-gesture' },
    short: { zh: '拖拽手势', en: 'Gestures' },
    title: { zh: '拖拽与手势交互设计灵感', en: 'Drag and gesture interaction examples' },
    intro: { zh: '拖拽、滑动和拉伸让界面像实物一样有手感，但手势是看不见的，用户得先发现它。这一组多是设计师发布的短视频，看速度、回弹和松手后的落点怎么交代，再想想有没有给不方便用手势的人留一个按钮。', en: 'Interfaces you drag, swipe, stretch or scrub, most of them short videos from designers. Gestures make a screen feel physical, but nobody can see one until they discover it. Look at the speed, the bounce and where things land on release, then ask whether there is also a button for people who cannot use the gesture.' },
    criteria: { zh: '以拖拽、滑动或其他手势为主要操作的作品。', en: 'Work where dragging, swiping or another gesture is the main input.' } },
  { slug: 'playful-design', where: { styles: 'playful' }, cover: 'x-agonyframe-619743',
    short: { zh: '俏皮', en: 'Playful' },
    title: { zh: '俏皮风格设计灵感', en: 'Playful website and interface design examples' },
    intro: { zh: '俏皮靠的是意外：一个会眨眼的角色、一段夸张的回弹、一种不按常理的配色。这一组横跨网站、品牌、界面和短片，看它们把玩心放在哪里，又在哪里收住，免得耽误用户完成正事。', en: 'Websites, interfaces and animation with a sense of humor: mascots, toys, jokes and small surprises. Playfulness makes a product easier to remember, but it gets in the way when a task is urgent. Look at where the fun appears, how often it repeats, and whether the main action is still clear without it.' },
    criteria: { zh: '用幽默、角色或玩具感来表达的作品。', en: 'Work that speaks through humor, characters or a toy-like feel.' } },
  { slug: 'pricing-pages', where: { pageTypes: 'pricing' }, cover: 'figma-pricing',
    short: { zh: '定价页', en: 'Pricing' },
    title: { zh: 'SaaS 定价页设计灵感', en: 'SaaS pricing page examples' },
    intro: { zh: '这一组 SaaS 定价页都来自真实产品，看的是访客能不能在几秒内找到适合自己的那一档。留意方案怎么分组、推荐档怎么标、按月和按年怎么切换，以及很长的对比表滚动时还看不看得到表头。', en: 'SaaS pricing page examples from real products, chosen for how they help someone find the right plan in seconds. Look at how plans are grouped, how the recommended one is marked, how monthly and yearly billing switch, and whether a long comparison table keeps its header in view.' },
    criteria: { zh: '产品的定价页。', en: 'Pricing pages of real products.' } },
  { slug: 'editor-interfaces', where: { pageTypes: 'editor' }, cover: 'framer',
    short: { zh: '编辑器', en: 'Editors' },
    title: { zh: '编辑器界面设计灵感', en: 'Editor UI design examples' },
    intro: { zh: '编辑器是用户待得最久的界面：画布、时间轴、属性面板和工具栏都要放下，又不能挤走作品本身。这一组有产品官网里的编辑器，也有设计师发布的编辑器交互片段。看它们怎么让面板退到一边、怎么让操作和画面变化对得上，以及新手第一次打开时先看到什么。', en: 'Editors are where people spend the longest: canvas, timeline, property panel and toolbar all have to fit without crowding out the work. These come from product sites and from interaction clips posted by designers. Look at how panels step aside, how each action matches what changes on screen, and what a first-time user sees.' },
    criteria: { zh: '以编辑器或画布为主体的界面。', en: 'Interfaces built around an editor or a canvas.' } },
  { slug: 'desktop-app-interfaces', where: { medium: 'desktop-app' },
    short: { zh: '桌面应用', en: 'Desktop apps' },
    title: { zh: '桌面应用界面设计灵感', en: 'Desktop app UI design examples' },
    intro: { zh: '桌面应用有大屏幕、键盘和多窗口，可以比网页更密，也更容易做乱。这一组是 Mac 和桌面端的应用界面：侧栏、列表、编辑器和菜单栏小工具。看它们怎么用快捷键和侧栏减少点击，怎么在一个窗口里分出主次，以及窗口变窄时还剩下什么。', en: 'App interfaces for Mac and other desktops: sidebars, lists, editors and menu bar tools. A desktop app has a large screen, a keyboard and several windows, so it can be denser than a web page, and messier too. Look at how shortcuts and sidebars save clicks, how one window separates primary from secondary, and what is left when it gets narrow.' },
    criteria: { zh: '为桌面应用设计的界面。', en: 'Interfaces designed for desktop apps.' } },
  { slug: 'loading-states', where: { components: 'loader' }, cover: 'x-benlgordon-958075',
    short: { zh: '加载状态', en: 'Loading states' },
    title: { zh: '加载状态设计灵感', en: 'Loading state and loader examples' },
    intro: { zh: '加载是用户在等，界面要回答三件事：在做什么、还要多久、做完长什么样。这一组有组件自己画出的占位、先渲染第一帧再动的画面、在结果位置上转的进度圈。看它们怎么让等待时的布局和加载完的一致，免得内容到了整页一跳。', en: 'Loading screens, placeholders and progress indicators. A good one answers three questions: what is happening, how long it will take and what the result will look like. Look at whether the waiting layout matches the loaded one, so nothing jumps when the content arrives.' },
    criteria: { zh: '包含加载过程或等待状态设计的作品。', en: 'Work that includes a designed loading or waiting state.' } },
  { slug: 'form-inputs', where: { components: 'input' },
    short: { zh: '输入与表单', en: 'Inputs and forms' },
    title: { zh: '输入框与表单设计灵感', en: 'Form and input design examples' },
    intro: { zh: '输入框是用户亲手给产品数据的地方，出错最多，也最能看出细心。这一组有验证码、字数上限、搜索框和 AI 输入框，以及会随输入改变提示的选择器。看它们在什么时候提示、错误怎么说清楚还能做什么，以及能替用户填的地方有没有替他填。', en: 'Text fields, sign-up forms, search boxes and AI prompt boxes. This is where people type things into a product themselves, so it is where most mistakes happen and where care shows most. Look at when each one gives feedback, whether an error says what to do next, and whether the form fills in what it already knows.' },
    criteria: { zh: '输入框、表单或提示词输入是重要组成部分的作品。', en: 'Work where an input, a form or a prompt box is an important part.' } },
  { slug: 'still-life', where: { styles: 'still-life' }, cover: 'behance-256664547',
    short: { zh: '静物陈列', en: 'Still life' },
    title: { zh: '静物与产品陈列设计灵感', en: 'Still life and product staging examples' },
    intro: { zh: '静物不只是把产品摆正拍清楚，而是让产品、道具和台面一起说一件事：凉鞋放在哪种地面上就说明它从哪里来，戒指插在海胆上就有了海妖的故事，草本茶盒做成木刻，护理品干脆裹一层绒毛。这一组多是设计师用 Midjourney、Nano Banana 等工具做的产品静物和包装陈列，作者都写明了用 AI。看每一张的主意落在哪件道具上、光和底色怎么让一整组成套，再留意作者在 AI 流程里守住了哪一步，比如先生成空场景、再放进真实的产品。', en: 'Product still lifes and packaging sets where the product, the props and the surface tell one story. Many were made by designers with Midjourney, Nano Banana and similar tools, and every maker says so. Look at which prop carries the idea, how light and background tie a series together, and which step of the AI workflow the maker kept under control.' },
    criteria: { zh: '以静物或产品陈列为主要画面的作品。', en: 'Work whose main picture is a still life or a staged product.' } },
  { slug: 'monochrome-design', where: { styles: 'monochrome' }, cover: 'equipo-exe',
    short: { zh: '黑白单色', en: 'Monochrome' },
    title: { zh: '黑白与单色设计灵感', en: 'Black and white website and design examples' },
    intro: { zh: '拿掉颜色，剩下的只有明暗、形状和节奏，做得好不好一眼就看得出来。这一组横跨字体样张、标志测试、工作室官网、动效和短片，全部只用一种颜色或黑白灰。看它们靠什么分出层级：字号和字重、留白、照片的明暗，还是运动本身；再想想加回一个强调色时，该放在哪里。', en: 'Websites, type specimens, logos and motion made in black and white or a single color. Without color, only contrast, shape and rhythm are left, so weak hierarchy shows at once. Look at what does the work instead: size and weight, empty space, the light in a photograph or the motion itself.' },
    criteria: { zh: '以黑白或单一颜色为主的作品。', en: 'Work built mainly from black and white or a single color.' } },
  { slug: 'retro-design', where: { styles: 'retro' }, cover: 'behance-258637447',
    short: { zh: '复古', en: 'Retro' },
    title: { zh: '复古风格设计灵感', en: 'Retro website and design examples' },
    intro: { zh: '复古好看的前提是借得准：借一个年代的字体、颜色、印刷瑕疵或者老界面，再把它用在今天的内容上。这一组有像素游戏、旧 Mac 桌面式的个人网站、条纹色块的品牌、抖动网点的插画和八十年代新闻片式的短片。看它们借的是哪个年代的哪一样东西，哪里保留了现在的可用性，免得只剩怀旧。', en: 'Websites, brands and films that borrow from an earlier decade: pixel graphics, old computer desktops, striped color, dithering, 80s television. Retro works when the borrowing is precise and the content is from today. Look at which era each one quotes, what exactly it takes, and where it keeps modern usability.' },
    criteria: { zh: '明显借用过去年代的字体、材质或界面的作品。', en: 'Work that clearly borrows type, materials or interfaces from an earlier era.' } },
];

export const matches = (c: Pick<Collection, 'where'>, f: ReferenceFacets) => (Object.entries(c.where) as [FacetName, string][])
  .every(([facet, value]) => Array.isArray(f[facet]) ? (f[facet] as string[]).includes(value) : f[facet] === value);
// Members in the default Curated order (src/curated-order.ts), as the home and section pages list them, split by review status.
export function collectionState(c: Collection, facets: Record<string, ReferenceFacets>, rows: Row[]) {
  const members = curatedOrder(rows.filter(r => facets[r.id] && matches(c, facets[r.id]) && (!c.section || [c.section].flat().includes(sectionOf(r)))), sectionOf).map(r => r.id);
  const reviewed = members.filter(id => facets[id].status === 'reviewed');
  return { members, reviewed, ready: reviewed.length >= minimumReviewed };
}
// What a build shows: production only ready collections with their reviewed members; previews everything.
export function visibleCollections(facets: Record<string, ReferenceFacets>, rows: Row[], showDrafts: boolean) {
  return collections.flatMap(c => { const s = collectionState(c, facets, rows);
    return showDrafts || s.ready ? [{ ...c, ready: s.ready, items: showDrafts ? s.members : s.reviewed, reviewed: s.reviewed.length }] : []; });
}
export const collectionBySlug = (slug: string) => collections.find(c => c.slug === slug);
// Every language applies the rule to the references it publishes, so a reference whose English is a draft (RFC-005 §3.5) counts
// for the Chinese collection only. These are the /collections addresses with a Chinese page and no English one: `english` is
// visibleCollections over the English rows, `topics` are the decision topics, whose own copy can still be a draft.
export const englishDraftRoutes = (list: { slug: string }[], english: { slug: string }[], topics: { slug: string; translations?: Translations }[] = []) => {
  const shown = new Set(english.map(c => c.slug));
  return [...((list.length || topics.length) && !english.length ? ['/collections'] : []), ...list.filter(c => !shown.has(c.slug)).map(c => `/collections/${c.slug}`), ...topics.filter(c => c.translations?.en?.status === 'draft').map(c => `/collections/${c.slug}`)];
};
