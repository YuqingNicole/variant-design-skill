// Collection pages (/collections/<slug>): references that share facet values (reference-facets.ts), each page with a
// hand-written intro. A collection goes public only when at least `minimumReviewed` of its references have reviewed
// facets: production leaves the others out entirely (no page, no link, no sitemap line), while local builds and Vercel
// previews build every collection, list draft members too and mark the page noindex, so it can be read before review.
// Plain data and functions only: the prerender imports this without a TS loader for JSX.
import type { FacetName, ReferenceFacets } from './reference-facets';
import { sectionOf } from './inspiration-sections';
import { curatedOrder, type Ranked } from './curated-order';
import type { Translations } from './i18n/translations';
import { branded } from './page-meta';
type Copy = { zh: string; en: string };
// `section` narrows a collection to one library section (inspiration-sections.ts), e.g. sites only for a "websites" page.
export type Collection = { slug: string; where: Partial<Record<FacetName, string>>; section?: string; short: Copy; title: Copy; intro: Copy; translations?: Translations };
type Row = Ranked;
// The browser title says how many examples the page lists and of what: "24 dark website design examples". `count` is always what
// the page shows. A title that does not end in "inspiration" already names its things and only takes the number.
export const examplesTitle = (count: number, topic: string, lang: 'zh' | 'en') => branded(lang === 'en' ? `${count} ${topic} examples` : `${count} 个${/^[A-Za-z]/.test(topic) ? ' ' : ''}${topic}案例`);
export const collectionTitle = (c: Pick<Collection, 'title'>, count: number, lang: 'zh' | 'en') => { const title = c.title[lang], topic = title.replace(lang === 'en' ? / inspiration$/ : /灵感$/, '');
  const inner = /^[A-Z][a-z]/.test(topic) ? topic[0].toLowerCase() + topic.slice(1) : topic;
  return topic === title ? branded(lang === 'en' ? `${count} ${inner}` : `${count} 个${topic}`) : examplesTitle(count, inner, lang); };
export const minimumReviewed = 6;
// The English titles and intros were written by an agent and nobody has reviewed them (RFC-005 §3.5): production leaves the
// English collection pages out until a collection's `translations` is removed; the index follows `indexTranslations`.
const enDraft: Translations = { en: { status: 'draft' } };
export const indexTranslations: Translations = enDraft;

export const collections: Collection[] = [
  { slug: 'dark-websites', translations: enDraft, where: { medium: 'website', styles: 'dark' }, section: 'web',
    short: { zh: '深色网站', en: 'Dark sites' },
    title: { zh: '深色网站设计灵感', en: 'Dark website design inspiration' },
    intro: { zh: '深色背景把注意力交给产品截图、代码和少量强调色，但也更考验层级：灰阶要分出三到四档，正文对比度不能为了“高级感”牺牲。看这些网站时，留意它们怎么在深色上区分卡片、分隔线和可点击元素。', en: 'A dark ground hands attention to product screenshots, code and a few accent colours, but it is harder on hierarchy: the greys need three or four distinct steps, and body text cannot trade contrast for mood. As you look, notice how each site separates cards, dividers and clickable elements on dark.' } },
  { slug: 'developer-tool-websites', translations: enDraft, where: { industry: 'dev-tools', medium: 'website' }, section: 'web',
    short: { zh: '开发者工具', en: 'Dev tools' },
    title: { zh: '开发者工具网站设计灵感', en: 'Developer tool website design inspiration' },
    intro: { zh: '开发者先看能不能用、怎么接入，再看口号。这一组网站多数在首屏或紧接着放出安装命令、代码片段或真实界面，用文档式的克制排版建立信任。看它们怎么在“一句话说清价值”和“马上能试”之间排先后。', en: 'Developers look for whether it works and how to integrate it before they read the slogan. Most of these sites put an install command, a code sample or the real interface in or right after the first screen, and earn trust with restrained, documentation-like layout. Notice how each orders “say the value in one line” against “try it now”.' } },
  { slug: 'ai-product-websites', translations: enDraft, where: { industry: 'ai', medium: 'website' }, section: 'web',
    short: { zh: 'AI 产品', en: 'AI products' },
    title: { zh: 'AI 产品网站设计灵感', en: 'AI product website design inspiration' },
    intro: { zh: 'AI 产品最难讲的是“它到底会做什么”。好的落地页不堆形容词，而是给一个具体任务、一个输入框或一段真实输出。看这一组怎么把抽象能力落到可感知的例子上，以及在哪里交代限制和价格。', en: 'The hardest thing for an AI product to say is what it actually does. Good landing pages skip the adjectives and show one concrete task, an input box or a real output. Notice how these sites turn an abstract capability into a tangible example, and where they state limits and pricing.' } },
  { slug: 'fintech-design', translations: enDraft, where: { industry: 'fintech' },
    short: { zh: '金融科技', en: 'Fintech' },
    title: { zh: '金融科技设计灵感', en: 'Fintech design inspiration' },
    intro: { zh: '涉及钱的界面，信任先于惊艳：数字要对齐、状态要明确、每一步操作都要能确认和撤回。这一组包括官网和应用里的交互细节，看它们怎么用动效交代金额变化，而不是制造焦虑。', en: 'When money is involved, trust comes before spectacle: numbers align, states are explicit, and every step can be confirmed or undone. This collection covers both marketing sites and in-app interactions; notice how motion explains a change in amount instead of creating anxiety.' } },
  { slug: 'design-studio-websites', translations: enDraft, where: { industry: 'studio' }, section: 'web',
    short: { zh: '设计工作室', en: 'Studios' },
    title: { zh: '设计工作室网站灵感', en: 'Design studio website inspiration' },
    intro: { zh: '工作室官网本身就是作品集的第一件作品。这一组在“展示案例”和“说明我们是谁”之间做了不同取舍：有的用可筛选的索引，有的让一个大案例占满首屏。看案例怎么被组织、怎么被找到。', en: 'A studio’s site is the first piece in its portfolio. These sites weigh showing work against explaining who they are in different ways: some use a filterable index, others let one large project fill the first screen. Notice how the work is organised and how a visitor finds it.' } },
  { slug: 'product-ui-hero', translations: enDraft, where: { patterns: 'product-ui-hero' },
    short: { zh: '首屏产品界面', en: 'Product UI hero' },
    title: { zh: '首屏放产品界面的落地页', en: 'Landing pages with the product UI in the hero' },
    intro: { zh: '把真实产品界面直接放进首屏，等于用交付物代替承诺。难点是截图要足够大能看清、又不能压过标题。看这一组怎么裁切界面、怎么在截图上加标注或动效，以及截图之后第一段讲什么。', en: 'Putting the real product interface in the first screen replaces a promise with the deliverable. The hard part is making the screenshot large enough to read without drowning the headline. Notice how these pages crop the interface, how they annotate or animate it, and what the first section after it says.' } },
  { slug: 'tabbed-feature-sections', translations: enDraft, where: { patterns: 'tabbed-features' },
    short: { zh: '分标签功能', en: 'Tabbed features' },
    title: { zh: '分标签讲功能的设计灵感', en: 'Tabbed feature section inspiration' },
    intro: { zh: '功能多、阶段多的产品常用标签页把介绍切成几段，每段配一张对应的界面。它省空间，但被折叠的内容很多人不会点开。看这一组怎么命名标签、默认停在哪一页、切换时界面怎么跟着变。', en: 'Products with many features or stages often split the explanation into tabs, each paired with its own view. It saves space, but many visitors never open the hidden tabs. Notice how these sites name the tabs, which one is open by default, and how the view changes on switch.' } },
  { slug: 'testimonial-sections', translations: enDraft, where: { patterns: 'testimonials' },
    short: { zh: '用户评价', en: 'Testimonials' },
    title: { zh: '用户评价区块设计灵感', en: 'Testimonial section design inspiration' },
    intro: { zh: '评价区块有用的前提是可信：真实姓名、职位和公司，具体的结果胜过泛泛的夸奖。看这一组把评价放在页面哪里、配不配头像和标志、一屏放几条，以及怎么避免它变成没人读的轮播。', en: 'A testimonial section only helps if it is believable: a real name, role and company, and a specific result rather than generic praise. Notice where these pages place testimonials, whether they add photos and logos, how many fit on a screen, and how they avoid a carousel nobody reads.' } },
  { slug: 'micro-interactions', translations: enDraft, where: { techniques: 'micro-interaction' },
    short: { zh: '微交互', en: 'Micro-interactions' },
    title: { zh: '微交互设计灵感', en: 'Micro-interaction design inspiration' },
    intro: { zh: '微交互是一次操作的反馈：按下、切换、完成、出错。好的微交互短、可预期、能被关掉，并且告诉用户刚才发生了什么。这一组多是设计师发布的短视频，看节奏、缓动和状态之间怎么衔接，再想想放进你的产品里是否会拖慢操作。', en: 'A micro-interaction is the feedback for one action: a press, a toggle, a completion, an error. Good ones are short, predictable, can be turned off, and tell you what just happened. Most of these are short videos from designers; watch the timing, easing and how states connect, then ask whether it would slow your product down.' } },
  { slug: 'grain-texture', translations: enDraft, where: { styles: 'texture' },
    short: { zh: '颗粒肌理', en: 'Grain' },
    title: { zh: '颗粒与肌理风格设计灵感', en: 'Grain and texture design inspiration' },
    intro: { zh: '颗粒、噪点和纸张肌理让平面的数字界面有了材质感，也最容易做脏。看这一组肌理的强度、只用在背景还是也用在图形上，以及在小屏幕和深色模式下是否还清楚。', en: 'Grain, noise and paper texture give flat digital surfaces a sense of material, and they are also the easiest way to make a design look dirty. Notice how strong the texture is, whether it stays in the background or reaches the graphics, and whether it still reads on small screens and dark mode.' } },
  { slug: 'illustrated-design', translations: enDraft, where: { styles: 'illustrated' },
    short: { zh: '插画风', en: 'Illustrated' },
    title: { zh: '插画风设计灵感', en: 'Illustrated design inspiration' },
    intro: { zh: '插画能给产品一个别人抄不走的声音，但它需要一整套规则：线条、配色、人物比例和使用场合。这一组横跨网站、品牌和动效，看插画承担的是装饰、解释还是情绪，以及它和界面文字怎么分工。', en: 'Illustration can give a product a voice nobody else can copy, but it needs a full system: line, palette, figure proportions and where it is used. This collection spans websites, brands and motion; notice whether the illustration decorates, explains or sets a mood, and how it shares the work with interface text.' } },
  { slug: 'productivity-websites', translations: enDraft, where: { industry: 'productivity', medium: 'website' }, section: 'web',
    short: { zh: '效率工具', en: 'Productivity' },
    title: { zh: '协作与效率工具网站设计灵感', en: 'Productivity tool website design inspiration' },
    intro: { zh: '效率工具卖的是每天省下的时间，可它的界面往往又密又满。这一组官网里，有的直接把真实界面放进首屏，有的用一封信或一页宣言讲态度。看它们怎么在信息密度和第一眼的清楚之间取舍，以及截图之后先讲功能还是先讲人。', en: 'Productivity tools sell the time you save every day, yet their interfaces are often dense. Some of these sites put the real interface in the first screen; others make their case with a letter or a manifesto. Notice how each trades information density against first-glance clarity, and whether the section after the screenshot talks about features or people.' } },
  { slug: 'mobile-app-interfaces', translations: enDraft, where: { medium: 'mobile-app' },
    short: { zh: '移动应用', en: 'Mobile apps' },
    title: { zh: '移动应用界面设计灵感', en: 'Mobile app interface inspiration' },
    intro: { zh: '手机屏幕小，拇指是主要的输入。这一组是设计师发布的应用界面和交互片段：引导页、弹出层、手势和小组件。看它们怎么把一次操作的反馈做清楚又不挡住内容，再想想单手、弱网和系统字体放大时是否还成立。', en: 'The screen is small and the thumb is the main input. These are app screens and interaction clips posted by designers: onboarding, sheets, gestures and widgets. Notice how each makes the feedback for one action clear without covering the content, then ask whether it still holds one-handed, on a slow network and with large system text.' } },
  { slug: 'brand-identity-design', translations: enDraft, where: { medium: 'brand-identity' },
    short: { zh: '品牌识别', en: 'Identity' },
    title: { zh: '品牌识别设计灵感', en: 'Brand identity design inspiration' },
    intro: { zh: '一个标志不是一套品牌。这一组展示的是系统：标志在不同底色、尺寸和物料上的样子，配套的图标、字体和版式规则。看它们怎么让同一套元素在名片、贴纸、网页和动效里都认得出来，以及哪里留出了变化的余地。', en: 'A logo is not a brand. These pieces show the system: the mark on different grounds, sizes and materials, with its icons, type and layout rules. Notice how the same elements stay recognisable on cards, stickers, web pages and in motion, and where each system leaves room to vary.' } },
  { slug: 'bento-grid-layouts', translations: enDraft, where: { patterns: 'bento-grid' },
    short: { zh: '便当格', en: 'Bento grids' },
    title: { zh: '便当格布局设计灵感', en: 'Bento grid layout inspiration' },
    intro: { zh: '便当格把功能切成大小不一的卡片拼在一起，一屏讲完好几件事。它的风险是每一格都想抢眼，最后没有重点。看这一组怎么分配格子大小、哪一格放真实界面、哪一格只放一句话，以及在手机上怎么重新排列。', en: 'A bento grid cuts features into cards of different sizes and fits them together, so one screen covers several things. The risk is that every cell competes and nothing leads. Notice how these pages size the cells, which cell gets the real interface and which only a sentence, and how the grid reflows on a phone.' } },
  { slug: 'big-type-layouts', translations: enDraft, where: { patterns: 'editorial-type' },
    short: { zh: '大字号', en: 'Big type' },
    title: { zh: '大字号排版设计灵感', en: 'Big type layout inspiration' },
    intro: { zh: '把字放大到占满半屏，文字本身就成了画面。这种做法省掉了配图，却要求字体、字距和断行都经得起细看。看这一组用的是衬线还是无衬线、标题和正文差了几级，以及大字之后怎么把读者带到下一段。', en: 'Set type large enough to fill half the screen and the words become the picture. It saves an image, but the typeface, spacing and line breaks have to survive close reading. Notice whether each uses a serif or a sans, how many steps separate the headline from the body, and how the page leads you on after the big type.' } },
  { slug: 'documentation-pages', translations: enDraft, where: { pageTypes: 'docs' },
    short: { zh: '文档页', en: 'Docs' },
    title: { zh: '文档与帮助页设计灵感', en: 'Documentation and help page inspiration' },
    intro: { zh: '文档页是用户卡住时才来的地方，要能很快找到答案。这一组来自产品的帮助中心和开发文档：侧栏目录、本页大纲、提示框和嵌入视频。看它们怎么分层级、怎么标出谁能用这个功能，以及长页面里怎么让人不迷路。', en: 'People come to documentation when they are stuck, so the answer has to be quick to find. These pages come from product help centres and developer docs: sidebar navigation, an on-page outline, callouts and embedded video. Notice how each sets up its hierarchy, how it says who can use a feature, and how it keeps you oriented on a long page.' } },
  { slug: 'gesture-interactions', translations: enDraft, where: { techniques: 'drag-gesture' },
    short: { zh: '拖拽手势', en: 'Gestures' },
    title: { zh: '拖拽与手势交互设计灵感', en: 'Drag and gesture interaction inspiration' },
    intro: { zh: '拖拽、滑动和拉伸让界面像实物一样有手感，但手势是看不见的，用户得先发现它。这一组多是设计师发布的短视频，看速度、回弹和松手后的落点怎么交代，再想想有没有给不方便用手势的人留一个按钮。', en: 'Dragging, swiping and stretching make an interface feel physical, but a gesture is invisible until someone discovers it. Most of these are short videos from designers; watch how speed, rubber-banding and where things land after release are handled, then ask whether there is a button for people who cannot use the gesture.' } },
  { slug: 'playful-design', translations: enDraft, where: { styles: 'playful' },
    short: { zh: '俏皮', en: 'Playful' },
    title: { zh: '俏皮风格设计灵感', en: 'Playful design inspiration' },
    intro: { zh: '俏皮靠的是意外：一个会眨眼的角色、一段夸张的回弹、一种不按常理的配色。这一组横跨网站、品牌、界面和短片，看它们把玩心放在哪里，又在哪里收住，免得耽误用户完成正事。', en: 'Playfulness comes from surprise: a character that blinks, an exaggerated bounce, a colour scheme that breaks the rules. This collection spans websites, brands, interfaces and short films; notice where each puts the fun and where it holds back so it does not get in the way of the task.' } },
  { slug: 'pricing-pages', translations: enDraft, where: { pageTypes: 'pricing' },
    short: { zh: '定价页', en: 'Pricing' },
    title: { zh: '定价页设计灵感', en: 'Pricing page design inspiration' },
    intro: { zh: '定价页要让人在几秒内找到适合自己的那一档，再放心地点下去。这一组来自产品自己的定价页：方案怎么分组、推荐档怎么标、按月和按年怎么切换，以及几十行的对比表怎么做到滚动时还看得清表头。看它们把限制和额外费用写在哪里，而不是藏起来。', en: 'A pricing page has to let someone find their tier in seconds and click with confidence. These are products’ own pricing pages: how plans are grouped, how the recommended tier is marked, how monthly and yearly billing switch, and how a comparison table dozens of rows long keeps its header readable as you scroll. Notice where each states limits and extra costs instead of hiding them.' } },
  { slug: 'editor-interfaces', translations: enDraft, where: { pageTypes: 'editor' },
    short: { zh: '编辑器', en: 'Editors' },
    title: { zh: '编辑器界面设计灵感', en: 'Editor interface inspiration' },
    intro: { zh: '编辑器是用户待得最久的界面：画布、时间轴、属性面板和工具栏都要放下，又不能挤走作品本身。这一组有产品官网里的编辑器，也有设计师发布的编辑器交互片段。看它们怎么让面板退到一边、怎么让操作和画面变化对得上，以及新手第一次打开时先看到什么。', en: 'An editor is where people spend the longest: the canvas, timeline, property panel and toolbar all have to fit without crowding out the work itself. This collection has editors from product sites and editor interactions posted by designers. Notice how panels step aside, how each action lines up with what changes on screen, and what a newcomer sees the first time it opens.' } },
  { slug: 'desktop-app-interfaces', translations: enDraft, where: { medium: 'desktop-app' },
    short: { zh: '桌面应用', en: 'Desktop apps' },
    title: { zh: '桌面应用界面设计灵感', en: 'Desktop app interface inspiration' },
    intro: { zh: '桌面应用有大屏幕、键盘和多窗口，可以比网页更密，也更容易做乱。这一组是 Mac 和桌面端的应用界面：侧栏、列表、编辑器和菜单栏小工具。看它们怎么用快捷键和侧栏减少点击，怎么在一个窗口里分出主次，以及窗口变窄时还剩下什么。', en: 'A desktop app has a large screen, a keyboard and several windows, so it can be denser than a web page, and messier. These are Mac and desktop app interfaces: sidebars, lists, editors and menu-bar tools. Notice how shortcuts and sidebars cut down on clicks, how one window separates primary from secondary, and what is left when the window gets narrow.' } },
  { slug: 'loading-states', translations: enDraft, where: { components: 'loader' },
    short: { zh: '加载状态', en: 'Loading states' },
    title: { zh: '加载状态设计灵感', en: 'Loading state design inspiration' },
    intro: { zh: '加载是用户在等，界面要回答三件事：在做什么、还要多久、做完长什么样。这一组有组件自己画出的占位、先渲染第一帧再动的画面、在结果位置上转的进度圈。看它们怎么让等待时的布局和加载完的一致，免得内容到了整页一跳。', en: 'Loading is the user waiting, and the interface has to answer three questions: what is happening, how long it will take and what the result will look like. This collection has components that draw their own placeholders, pages that render the first frame before they move, and progress shown where the result will appear. Notice how each keeps the waiting layout identical to the loaded one, so nothing jumps when the content arrives.' } },
  { slug: 'form-inputs', translations: enDraft, where: { components: 'input' },
    short: { zh: '输入与表单', en: 'Inputs and forms' },
    title: { zh: '输入框与表单设计灵感', en: 'Input and form design inspiration' },
    intro: { zh: '输入框是用户亲手给产品数据的地方，出错最多，也最能看出细心。这一组有验证码、字数上限、搜索框和 AI 输入框，以及会随输入改变提示的选择器。看它们在什么时候提示、错误怎么说清楚还能做什么，以及能替用户填的地方有没有替他填。', en: 'An input is where people hand data to a product themselves, so it is where most errors happen and where care shows most. This collection has code inputs, length limits, search fields and AI prompt boxes, plus pickers whose suggestions change as you type. Notice when each one gives feedback, how an error says what you can still do, and whether it fills in what it could fill in for you.' } },
  { slug: 'still-life', translations: enDraft, where: { styles: 'still-life' },
    short: { zh: '静物陈列', en: 'Still life' },
    title: { zh: '静物与产品陈列设计灵感', en: 'Still life and product staging inspiration' },
    intro: { zh: '静物不只是把产品摆正拍清楚，而是让产品、道具和台面一起说一件事：凉鞋放在哪种地面上就说明它从哪里来，戒指插在海胆上就有了海妖的故事，草本茶盒做成木刻，护理品干脆裹一层绒毛。这一组多是设计师用 Midjourney、Nano Banana 等工具做的产品静物和包装陈列，作者都写明了用 AI。看每一张的主意落在哪件道具上、光和底色怎么让一整组成套，再留意作者在 AI 流程里守住了哪一步，比如先生成空场景、再放进真实的产品。', en: 'A still life is more than a product placed straight and shot clearly: the product, the props and the surface say one thing together. The ground under a sandal says where it comes from, a ring set on a sea urchin tells a siren story, a herbal tea box becomes a woodcut, and a body-care pack is simply wrapped in fur. Most of these are product still lifes and packaging sets that designers made with Midjourney, Nano Banana and similar tools, and every maker says AI was used. Notice which prop carries each idea and how light and ground make a whole series match, then look at which step of the AI workflow the maker kept control of, such as generating the empty set first and placing the real product in it.' } },
  { slug: 'monochrome-design', translations: enDraft, where: { styles: 'monochrome' },
    short: { zh: '黑白单色', en: 'Monochrome' },
    title: { zh: '黑白与单色设计灵感', en: 'Black-and-white and monochrome design inspiration' },
    intro: { zh: '拿掉颜色，剩下的只有明暗、形状和节奏，做得好不好一眼就看得出来。这一组横跨字体样张、标志测试、工作室官网、动效和短片，全部只用一种颜色或黑白灰。看它们靠什么分出层级：字号和字重、留白、照片的明暗，还是运动本身；再想想加回一个强调色时，该放在哪里。', en: 'Take colour away and what is left is value, shape and rhythm, so whether the work holds up shows at a glance. This collection spans type specimens, logo tests, studio sites, motion and short films, all in one colour or in black, white and grey. Notice what each relies on for hierarchy: size and weight, space, the light and dark of a photograph, or the motion itself; then ask where a single accent colour would go if you added one back.' } },
  { slug: 'retro-design', translations: enDraft, where: { styles: 'retro' },
    short: { zh: '复古', en: 'Retro' },
    title: { zh: '复古风格设计灵感', en: 'Retro design inspiration' },
    intro: { zh: '复古好看的前提是借得准：借一个年代的字体、颜色、印刷瑕疵或者老界面，再把它用在今天的内容上。这一组有像素游戏、旧 Mac 桌面式的个人网站、条纹色块的品牌、抖动网点的插画和八十年代新闻片式的短片。看它们借的是哪个年代的哪一样东西，哪里保留了现在的可用性，免得只剩怀旧。', en: 'Retro works when the borrowing is precise: the type, colour, print flaws or old interface of one era, applied to today’s content. This collection has pixel games, a personal site set on an old Mac desktop, a brand of striped colour bars, dithered illustration and a short film shot like an 80s news bulletin. Notice which thing from which decade each one borrows, and where it keeps present-day usability so it is more than nostalgia.' } },
];

export const matches = (c: Pick<Collection, 'where'>, f: ReferenceFacets) => (Object.entries(c.where) as [FacetName, string][])
  .every(([facet, value]) => Array.isArray(f[facet]) ? (f[facet] as string[]).includes(value) : f[facet] === value);
// Members in the default Curated order (src/curated-order.ts), as the home and section pages list them, split by review status.
export function collectionState(c: Collection, facets: Record<string, ReferenceFacets>, rows: Row[]) {
  const members = curatedOrder(rows.filter(r => facets[r.id] && matches(c, facets[r.id]) && (!c.section || sectionOf(r) === c.section)), sectionOf).map(r => r.id);
  const reviewed = members.filter(id => facets[id].status === 'reviewed');
  return { members, reviewed, ready: reviewed.length >= minimumReviewed };
}
// What a build shows: production only ready collections with their reviewed members; previews everything.
export function visibleCollections(facets: Record<string, ReferenceFacets>, rows: Row[], showDrafts: boolean) {
  return collections.flatMap(c => { const s = collectionState(c, facets, rows);
    return showDrafts || s.ready ? [{ ...c, ready: s.ready, items: showDrafts ? s.members : s.reviewed, reviewed: s.reviewed.length }] : []; });
}
export const collectionBySlug = (slug: string) => collections.find(c => c.slug === slug);
// Routes whose English production leaves out (scripts/prerender.mjs passes them with the other draft routes).
export const englishDraftRoutes = (list: { slug: string; translations?: Translations }[]) =>
  [...(list.length && indexTranslations.en?.status === 'draft' ? ['/collections'] : []), ...list.filter(c => c.translations?.en?.status === 'draft').map(c => `/collections/${c.slug}`)];
