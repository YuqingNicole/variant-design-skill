// The material benchmark (owner-approved 2026-11-28; docs/benchmark.md): what every screening prompt scores, and the
// thresholds that turn the model's per-dimension scores into accept, review or reject. The model only scores and names vetoes;
// the weighted total, the floors and the band are computed here, so the bar is the same whatever the model's arithmetic.
// Used by threads-publish.mjs (sites, and Dribbble, Behance or Figma Community posts screened on their cover), x-publish.mjs and
// youtube-publish.mjs (Videos tab), and benchmark.mjs.

// `accept` and `review` were set from the owner's decisions on 2026-12-26 (docs/research/2026-12-26-screening-thresholds.md): below
// `review` the owner accepted almost nothing, from `accept` up they rarely took an entry down. They were 75% and 60% of the maximum before.
// `stillReview` is the review line for design judged from one still cover (portfolio posts): the owner took several at 30–31.
// Weighted dimensions, scored 1–5. `alt` is a dimension that may stand in for this one (brands score extensibility, not hierarchy).
export const RUBRICS = {
  design: {
    name: 'design', max: 45, accept: 34, review: 32, stillReview: 30, floors: { concept: 3, craft: 3, originality: 3 },
    dims: [
      { key: 'concept', weight: 2, label: 'concept and memorability', high: 'one idea you can say in a sentence runs through the whole page and stays with you after it closes', low: "any brand's logo could be swapped in without anything feeling off" },
      { key: 'craft', weight: 2, label: 'craft and detail', high: 'type weights, spacing, alignment and transitions are deliberate everywhere and hold up close', low: 'uneven spacing, compressed images, components that clash' },
      { key: 'originality', weight: 2, label: 'originality', high: 'a treatment we have not seen (layout, interaction, type use, illustration language)', low: 'recognisably a template, a UI kit or default AI output (purple-blue gradient, centred headline with two buttons and three cards)' },
      { key: 'hierarchy', weight: 1, label: 'information and hierarchy', high: 'you know at once what to look at first and what you can do; copy and visuals say the same thing', low: 'it takes a long read to work out what it is', alt: { key: 'extensibility', label: 'extensibility (brands and identities only, instead of hierarchy)', high: 'the same language carries onto posters, packaging and interfaces', low: 'a mark that only works in one place' } },
      { key: 'consistency', weight: 1, label: 'consistency', high: 'colour, type and motion form one system; the second screen is clearly by the same hand as the first', low: 'a polished first screen, then a template below it' },
      { key: 'learnability', weight: 1, label: 'learnability', high: 'you can point to one or two techniques worth taking away', low: 'all you can say is that it looks nice' },
    ],
  },
  // Product UI (owner, 2026-12-04): in-product screens, dashboards, editors, settings, pricing, changelogs, docs-like product pages and
  // UI details. They earn their place by clarity, hierarchy and interaction craft, not novelty: on the design rubric the 2026-12-03
  // library re-score gave them concept and originality 2 and pushed owner-kept pages (Linear, Figma, Attio, Raycast pricing 26–29/45)
  // into the reject band through the originality floor. Same maximum as design, so library scores stay comparable; the
  // floors sit on clarity and craft, and originality counts once with no floor. `rubricFor` says which entries use it.
  product: {
    name: 'product', family: 'design', max: 45, accept: 36, review: 33, floors: { clarity: 3, craft: 3 },
    dims: [
      { key: 'clarity', weight: 2, label: 'clarity and hierarchy', high: 'you know at once what the screen is for, what matters most and what you can do; grouping, labels and density make a complex thing read easily', low: 'you hunt for the main action or the number that matters; everything has the same weight' },
      { key: 'craft', weight: 2, label: 'craft and detail', high: 'type, spacing, alignment, icons, states and transitions are deliberate everywhere and hold up close (table rules, empty, hover and loading states)', low: 'uneven spacing, misaligned columns, default components that clash' },
      { key: 'interaction', weight: 2, label: 'interaction and usability', high: 'controls, states and feedback solve a real usage problem well (a switch that changes the price in place, a comparison header that stays in view, a zoom that follows the cursor, an error that says how to fix it); motion explains what changed', low: 'controls are default or confusing, feedback is missing, or motion is decoration that slows use' },
      { key: 'consistency', weight: 1, label: 'consistency', high: 'one system across screens, states and components; the second screen is clearly by the same hand as the first', low: 'a polished first screen, then default components below it' },
      { key: 'learnability', weight: 1, label: 'learnability', high: 'a pattern a product designer can name and reuse in their own product', low: 'all you can say is that it looks clean' },
      { key: 'originality', weight: 1, label: 'originality', high: 'a treatment we have not seen for this kind of screen', low: 'a template or UI kit with nothing of its own; a familiar layout for its type (plan columns, a comparison table, a sidebar app) done exceptionally well scores 3, not 1–2' },
    ],
  },
  // The Videos tab collects AI creative video only (owner, 2026-11-30): `aiOnly` makes the code reject any answer with "ai": false
  // as out of scope before a score counts, so a well-made human video is turned away for scope, never for quality.
  video: {
    name: 'video', max: 40, accept: 32, review: 29, floors: { idea: 3, completeness: 3 }, aiOnly: true,
    dims: [
      { key: 'idea', weight: 2, label: 'idea', high: 'a fun idea you can say in a sentence, with a twist, a contrast or a payoff ending (prison seen through a chicken\'s eyes)', low: 'only a model test, a style reel, one prompt\'s raw output or empty footage' },
      { key: 'completeness', weight: 2, label: 'completeness', high: 'it has a beginning and an end and the pacing lands, as a short; shots are cut and ordered by someone', low: 'an excerpt or a later episode of a running series that only makes sense with the others (an episode number alone is not the fault: a part whose own scene sets up and pays off scores like any short), a trailer or teaser, a single generated clip, a montage of unrelated clips, a model or style test, an unfinished WIP, a tool showcase' },
      { key: 'craft', weight: 2, label: 'craft and texture', high: 'characters, light and motion stay consistent from shot to shot and the style holds; sound and edit fit the picture', low: 'AI warping, morphing faces, extra limbs, garbled text, characters that change between shots, frames that do not follow on' },
      { key: 'originality', weight: 1, label: 'originality', high: "the characters, world and style are the author's own and do not look like a model's default output", low: "borrowed characters or art style from an existing work (fan work is a veto, below), or a model's stock look" },
      { key: 'shareability', weight: 1, label: 'shareability', high: 'someone outside the field gets it and laughs or is amazed', low: 'only insiders get it (fandom jokes, AI-community in-jokes, model news)' },
    ],
  },
};

// Crediting or explaining the AI or tool used in one's own finished work is not promotion (owner, 2026-12-03): the 2026-12-03 library
// run vetoed owner adds such as Mimo's four-tool comparison (a calibration accept), jaimin's Claude designs and Bloomhead as `promo`
// because the post named the model. Promotion is selling or launching something; the examples are real posts from that run.
export const NOT_PROMO = 'Not promo: saying which AI model or tool made your own finished work, or explaining how you made it, even when the model is the first word of the post or the subject of the comparison. "Made with Claude (opus 5.5)" under a finished design, "Logo: Midjourney V8.2 / Branding: Opus 5.5" under a brand exploration, "Claude logo animation made with Fable 5.2 high", "How I built with Claude 👇" followed by the prompt and the Three.js and Blender stack, a rainy-night coin laundry built in Blender only by prompting Claude ("すべてプロンプトだけで構築してみました"), with the steps in the replies, leftover designs handed to Claude for the interaction design ("클로드에게 인터랙션 디자인 맡겨봤습니다"), ten Claude-made designs with "prompt & artifact example ↓", and one scene made in four tools side by side ("下面用同一个场景展示四种常见的制作方案") are all work to score, not promotions; a link to your own example or process is not bait. A maker showing the screens of their own app is work to score too, even when the post says it is out: "A garden behind glass. 🌼✨ ✦ Built with React Native, @expo, and WebGPU  Available now! 👇" over the four onboarding screens of the author\'s own app (the link is the post\'s own video) shows design, not a sale; it is a launch only when the post pitches what the product does for you';
export const PROMO_DESIGN = `the post or page exists to sell or launch something rather than to show work: a tool or repo list, a money-making post, a course, a sponsored post or a discount, affiliate or referral link, files, templates or prompts for sale ("project files link in the comments"), a site that mainly sells NFTs, tokens or avatar drops, a prompt giveaway used as the hook ("Free prompt here ↓", "comment X and I will send it"), or a product launch or ad whose point is what the tool does for you. A maker launching their own product is promo when the post is mainly the launch, with the work only as its demo: "That's why I built Reframe … paste any image and a grid of layout options generates" over a talking head, "Fun effects created in just a few clicks with <link>" over one preset of the author's tool, a founder's tour of their own app running on its canvas ("we design and build @mainframe inside of Mainframe"), "packaged it as a skill and open-sourced it, come and try it" ("封装成skill开源出来，欢迎体验"), a tool company's staff showing what their own product makes (a v0 design lead's v0 shaders). A model output showcase is promo too: the post is a boast plus the model's name and says nothing about the work, so the model is the point ("I made the most magical dark mode toggle you'll see today / Model: GPT-6.3 Astra", "Its all code, LITERALLY / Made with Opus 5.5"). It is not promo when the post mainly shows craft a designer can learn from and the tool is the vehicle: "New skill: /gestures" over a before-and-after of rubber banding and drag momentum, "I designed all of these landing pages" with the open-source skill they used linked at the end. ${NOT_PROMO}`;
export const PROMO_VIDEO = `a tool or repo list, a money-making post, a course, or a tool, product or sponsor promotion. For AI video this also covers a model or tool showcase whose point is the model, not a story ("X is the king of animation", "testing the new model", "it's over for video models"), a model comparison ("X vs Y", "which model is best"), a sponsored or creator-programme post (#ad, "thanks to X for early access"), an entry in a tool company's campaign (the tool's own account tagged together with its campaign hashtag: "CapCut AIで制作🎬 … @capcutapp_jp #CapCutAllinOne"), a post that opens by crediting a platform's account as the partner it was created with ("Created with @FishCreativeHQ using Seedance 2.5"), a prompt sale or prompt bait ("comment X and I will send the prompt") and a tutorial or workflow breakdown. Naming the models in the credits of a finished short, or saying the short was made with AI, is not a promotion. A maker's own entry to a tool company's festival or contest is not a promotion either when the post is about the film, not about selling the tool (owner, 2026-12-06): "This is the piece I submitted to the Higgsfield Talent Contest. It's the story of a girl who impulsively tries to destroy the sun", "Made for the Higgsfield Global Film Festival 2026" under the film's logline and credits, and a post about "a story I carried in my head for eleven years" that thanks the festival in one line and tags #HiggsfieldGFF are films to score; the entry is promo only when the post mainly pushes the tool or the festival (vote links, "try it now", the tool's features)`;
// A post with several pictures is judged on whether the poster made them (owner, 2026-12-03): @uisabor's uncredited "20 landing page
// designs" roundup is a true `not-original`; a maker's own carousel is not, however many pictures it has.
export const NOT_ORIGINAL = 'a repost, a curation or aggregator account, or an original author you cannot confirm ("who made this", "via", "by @someone", credited to someone else, a reaction to someone else\'s work such as "this is truly insane", or pictures someone else made that the poster only animated, restyled or remixed, as in a quote post of another account\'s generated images). For a post with several pictures (a carousel or a set), ask whether the poster is the maker: a set the poster presents as their own (their explorations or project, "I designed", "my", process shots, one consistent hand) is original; a numbered roundup of uncredited pieces in many different hands with no claim of authorship ("20 landing page designs. Which one would you ship?") is not. Having many pictures is not by itself a reason';

// No Chinese-language video on the Videos tab (owner, 2026-12-07). The rule is about what the video says and shows, not about the
// platform or the maker: Bilibili, Douyin and Xiaohongshu stay sources, and a wordless piece by a Chinese maker is welcome.
export const CHINESE_VIDEO = 'a video mainly in Chinese (Mandarin, Cantonese or another Chinese language): Chinese voice-over, narration, dialogue or sung lyrics, Chinese subtitles, or Chinese as the main on-screen text (title cards, captions, signs the story turns on). A wordless video, one whose only words are in another language, or one made by a Chinese maker whose pictures and sound carry no Chinese is not vetoed. Japanese text (kana mixed with kanji) is not Chinese. The title, description or post text is not the video: a Chinese caption alone is not this veto, but Chinese subtitles or title cards in the frames are';
// No filmed footage as material (owner, 2026-12-16: "有一些明显是拍出来的视频 就不要作为素材加入了"). A design-family veto only: on the
// AI-only Videos tab, filmed footage without generated work is already out of scope, and AI VFX over the maker's own footage is collected.
export const FILMED = "the video is footage shot with a phone or camera, not the work's own output: a phone or camera pointed at a monitor, laptop, tablet or phone screen (moiré, glare, tilted screen edges, a hand or desk in view); hands holding, tilting or flipping a printed piece (poster, card, zine, book, package); a maker or other real people filmed with the work; camera footage of a physical object, installation, event or room; behind-the-scenes or vlog clips of the process. Not this veto: screen recordings (a cursor or a recorded phone screen is fine), rendered or exported motion, 3D renders and product shots on a seamless background, generated (AI) video even when it looks filmed, WebGL or creative-coding output, animation, and still images. A rendered or recorded piece with a short filmed insert is scored, not vetoed, and so is screen content made for a building, when a steady shot of the installed screen is the only way to show it (motion graphics on an office lobby's LED column)";
// Profile-type material is no longer collected (owner, 2026-12-30): personal sites, personal portfolios and posts about them. Studio and
// agency homepages stay in, because they mostly show client work. What was published before that day stays. The label is what a rejected
// list prints, so the reason reads without knowing the code.
export const PROFILE = "the main subject of the page or post is one individual introducing themselves, however good the design: a personal site, a person's own portfolio, an about-me page or CV, or a post, video or case study whose subject is such a personal site (the poster's own, or one made for someone). Not this veto: the homepage of a studio or agency, which is collected because it mostly shows client work (Pentagram, BUCK, FIGARO, Il Capo), even when it is small, named after its founder or mainly a reel, or a post showing such a homepage; a site for a product, brand, shop, publication, event, campaign, typeface or foundry; the page of one project; a post that shows one specific piece of work, even with a portfolio link; one control or transition shown as a pattern of its own. When you cannot tell a studio from one person, go by how the page speaks: a person's name with 'I' and a CV is an individual, 'we', services and clients is a studio";
// Not a veto: what keeps a site off the front of the home (owner, 2027-01-02: INGE and Dub Pricing "do not belong on the home").
// Such pages are useful references and stay in the library. Judged by eye, not by tag, into content/issue.json `productPages`.
export const PRODUCT_PAGE = "the page's main job is to sell one company's software, service or goods, and it is built the way such pages usually are: a headline with a button, product shots or screenshots, customer logos, feature rows, plans, a shop grid. Every pricing page and changelog is one. Good typography, a mascot or a strong hero picture does not change that; take the brand away and the layout would serve the next product as well. Not this: a page carried by one creative idea you would show to a designer who will never buy the thing (Allo's variable font, Pre-stealth's street of founders to guess from); the homepage of a studio or agency; a typeface or foundry; a publication, event, exhibition, report, cultural project, restaurant or hotel";
// Official product material has its own tab (owner, 2026-12-30; inspiration-sections.ts), so every accepted design card answers this once.
// `site` is the reading for a page, `post` for a post or a portfolio project. The Videos tab takes no company's own film, so it never asks.
export const OFFICIAL = {
  post: `"official" is true when a company or product shows its own product or its own brand: the post is from the product's or company's own account, or from its founder or an employee, and shows that company's product. It is false for a designer's or studio's work, client work included, for a concept or an unasked redesign of someone's product, and for a maker's own independent project. When the text and the account do not say, answer false.`,
  site: `"official" is true when what the screens mainly show is the inside of the company's own product: real product screens or a key flow (a feature or product tour, an app's own page built around its interface, docs, a changelog). It is false for a homepage, landing or pricing page that mainly sells or tells a story, and for anything that is not a product.`,
};
export const OFFICIAL_FIELD = '"official": <true or false>';
export function officialOf(v) { if (typeof v.official !== 'boolean') throw new Error('"official" must be true or false'); return v.official; }
// The tab an accepted entry lands in, for the report's list when it is not the source's usual one.
export const tagLine = entry => (entry.official ? `${entry.tag}, official product` : entry.tag);
// Hit any veto and the candidate is rejected whatever it scores. Most are mistakes the library has already made once.
export const VETOES = [
  { code: 'fan-work', kinds: ['video'], text: "the main characters are someone else's existing characters (the fan-work rule above spells it out)" },
  { code: 'not-original', kinds: ['design', 'video'], text: NOT_ORIGINAL },
  { code: 'promo', kinds: ['design'], text: PROMO_DESIGN },
  { code: 'promo', kinds: ['video'], text: PROMO_VIDEO },
  { code: 'merch', kinds: ['video'], text: 'game assets or merchandise for sale: avatar, emote or animation packs (#robloxugc), commissions, pre-sales, shop links (an original effect made in the Roblox engine is not a game asset)' },
  { code: 'chinese', kinds: ['video'], text: CHINESE_VIDEO },
  { code: 'news', kinds: ['video'], text: 'news, politics or sports broadcast footage' },
  { code: 'template', kinds: ['design'], text: "a template demo, theme showcase or link-in-bio page, or a site on a site-builder's subdomain (for example *.framer.website, *.webflow.io, *.sites.uprock.pro), rather than a real brand's or studio's own site" },
  { code: 'shock', kinds: ['design', 'video'], text: 'sexual or suggestive, gory, or shock content (jumpscares, kill animations). Suggestive includes sexualised framing or innuendo without any nudity: an oiled, shirtless hero posed with a woman\'s hand on his chest under a double-entendre line ("Quit counting and keep swinging boy!") is vetoed however well made; the owner took exactly that short down on 2026-11-30' },
  { code: 'profile', label: 'profile / portfolio', kinds: ['design', 'video'], text: PROFILE },
  { code: 'broken', kinds: ['design'], text: 'the page itself fails: a block page, a verification, age or subscription gate, a pop-up covering the content, an error or empty page, a shutdown or farewell notice, a redirect to an unrelated site. A page that shows one screen because it is designed that way (the capture notes when the page stayed put) is not broken; a capture fault is retried, not vetoed' },
  { code: 'filmed', kinds: ['design'], text: FILMED },
  { code: 'out-of-scope', kinds: ['design', 'video'], text: 'outside what this library collects (the source lists what that means below)' },
];
// A rubric's family decides which vetoes and prompt rules apply: product UI is design work and shares design's vetoes.
export const familyOf = kind => RUBRICS[kind]?.family ?? kind;
export const vetoLabel = code => VETOES.find(v => v.code === code)?.label ?? code;
export const vetoesFor = kind => VETOES.filter(v => v.kinds.includes(familyOf(kind)));

// Which rubric a published library entry is scored on (owner, 2026-12-04). `facets` is its reference-facets.json record. Product UI:
// the interface section (category product or flow); a functional page (pricing, changelog, docs, settings, dashboard) of a site; and a
// UI detail, an Interaction post that shows a named UI control in an app or on a site, not a 3D scene and not a homepage or about
// section (those are expressive work and stay on the design rubric). Videos-tab entries are scored on the video rubric by the caller.
export const PRODUCT_PAGES = ['pricing', 'changelog', 'docs', 'settings', 'dashboard'];
// Components that frame content rather than being a control: a post that shows only these (a card gallery, a map) is not a UI detail.
export const SHOWCASE = ['card', 'gallery', 'carousel', 'map'];
// Print- and photo-led treatments: an Interaction post styled like this is an expressive piece whose buttons only trigger it (Yan Liu's
// Peel. Cut. Uncover., a die-cut newspaper collage with a peel-all button), so it stays on design (owner, 2026-12-04, after #412).
export const EXPRESSIVE_STYLES = ['rendered-3d', 'editorial', 'photographic'];
export function rubricFor(entry, facets = {}) {
  const pages = facets.pageTypes ?? [], is = list => pages.some(p => list.includes(p));
  if (entry.category === 'product' || entry.category === 'flow') return 'product';
  if (entry.category === 'landing' && (['Pricing', 'Changelog'].includes(entry.tag) || is(PRODUCT_PAGES))) return 'product';
  const control = (facets.components ?? []).some(c => !SHOWCASE.includes(c));
  if (entry.tag === 'Interaction' && control && !['3d', 'motion-graphics'].includes(facets.medium) && !(facets.styles ?? []).some(s => EXPRESSIVE_STYLES.includes(s)) && !is(['homepage', 'about'])) return 'product';
  return 'design';
}

// Real items scored against this standard in the owner-approved document; the model calibrates its 1–5 scale on them.
// Design totals are the document's; the split across dimensions is ours, chosen to add up to them. The video list was rewritten for
// the AI-only scope on 2026-11-30 (see below).
export const CALIBRATION = {
  design: [
    { name: "Mimo's one scene in four tools (motion design video)", scores: { concept: 5, craft: 4, originality: 4, hierarchy: 3, consistency: 4, learnability: 5 }, band: 'accept', why: 'a clear concept and very learnable; the four columns merge into one landscape at the end; comparing the tools that made it is the subject, not a promotion' },
    { name: "Ayush Soni's Second identity (brand)", scores: { concept: 4, craft: 5, originality: 4, extensibility: 4, consistency: 4, learnability: 3 }, band: 'accept', why: 'hand-painted illustration and a fine serif form one system that carries onto envelopes and sleeves' },
    // An accept at 36/45 until the owner stopped collecting profile-type material on 2026-12-30: high craft does not lift the veto.
    { name: "Gleb Kuznetsov's personal site", vetoes: ['profile'], band: 'reject', why: 'high craft and strong originality, but the page is a designer introducing themselves; not collected since 2026-12-30, not a quality reject' },
    { name: 'A post showing the author\'s own portfolio homepage, a meadow whose grass parts under the cursor (video frames)', vetoes: ['profile'], band: 'reject', why: 'the subject is a personal site; the owner named it as an example on 2026-12-30' },
    // Owner-confirmed accepts from the review band (benchmark.json, labelStatus confirmed): the run that held them scored 33–36, and AI
    // work in particular came in a band low, so the scale is anchored on what the owner took. Added 2026-12-03.
    { name: "Jamey Gannon's logo explorations for an AI start-up, made in Midjourney and Figma (image post)", scores: { concept: 4, craft: 4, originality: 4, extensibility: 4, consistency: 4, learnability: 3 }, band: 'accept', why: 'owner-accepted 2026-12-02: AI-made marks scored on what they show; naming Midjourney is credit, not promotion, and not a reason to lower originality' },
    { name: "Dari_Designs' bloom face-serum packaging, Midjourney + Photoshop + Nano Banana (image post)", scores: { concept: 4, craft: 4, originality: 4, extensibility: 4, consistency: 4, learnability: 4 }, band: 'accept', why: 'owner-accepted 2026-12-02: a sculptural dropper and a flower cropped off the box edges; the tools are credited, the idea is the designer\'s' },
    { name: 'Truly Type (type foundry site)', scores: { concept: 4, craft: 4, originality: 4, hierarchy: 3, consistency: 3, learnability: 4 }, band: 'accept', why: 'owner-accepted 2026-12-02 from the review band (screened 33/45): frog mascots and big specimens give it a voice of its own; some default-looking UI does not outweigh that' },
    { name: 'Snapa (a site-builder demo for a fictional camera, snapa.sites.uprock.pro)', vetoes: ['template'], band: 'reject', why: 'a template demo site' },
    { name: 'A lenticular gradient poster its maker holds up and tilts in his living room (phone video)', vetoes: ['filmed'], band: 'reject', why: 'filmed footage, not the work\'s own output; the owner took it down with the other filmed videos on 2026-12-16' },
  ],
  // Owner-kept product UI (owner, 2026-12-04: keep product UI; #389 pricing pages and product pages, #402 UI details). Totals are the
  // hand-curation scores the entries were added on (#389 from four captured screens, #402 from frames); the split across the product
  // dimensions is ours, chosen to add up to them. The library re-score of 2026-12-03 had put the first three at 27, 26 and 29 on the
  // design rubric. The two owner rejects are from the UI details review band: well made, but familiar or concept work.
  product: [
    { name: 'Linear Pricing (plan columns and comparison table)', scores: { clarity: 5, craft: 5, interaction: 4, consistency: 4, learnability: 3, originality: 2 }, band: 'accept', why: 'owner-kept 2026-12-04: plan columns without card frames, one solid button marks the recommended plan, and the comparison header stays in view; a familiar page type, so originality is low and that is not a reason to reject' },
    { name: 'Linear · Projects (a docs page on creating a project)', scores: { clarity: 5, craft: 4, interaction: 4, consistency: 4, learnability: 4, originality: 2 }, band: 'accept', why: 'owner-kept 2026-12-04: each step pairs one sentence with the real screen it describes; a docs layout, done with care' },
    { name: 'Screen Studio (an editor shown playing on its own homepage)', scores: { clarity: 5, craft: 5, interaction: 4, consistency: 4, learnability: 4, originality: 3 }, band: 'accept', why: 'owner-kept 2026-12-04: the zoom and clip tracks on the timeline move in step with the frame, so the editor explains itself' },
    { name: 'Raycast Pricing', scores: { clarity: 4, craft: 5, interaction: 5, consistency: 4, learnability: 4, originality: 3 }, band: 'accept', why: 'owner-kept 2026-12-04: a Pro / Plus / Max switch inside each card changes price and features in place, and every feature has one line explaining it' },
    { name: "jeetnirnejak's booking date range picker (UI detail, video frames)", scores: { clarity: 4, craft: 4, interaction: 5, consistency: 3, learnability: 4, originality: 3 }, band: 'accept', why: 'owner-accepted 2026-12-03: the fill and knobs move on a spring with the colour a beat behind, so a preset switch reads as one motion' },
    { name: "samselikoff's one spinner for buttons, inputs and text (UI detail, video frames)", scores: { clarity: 4, craft: 4, interaction: 4, consistency: 4, learnability: 4, originality: 2 }, band: 'review', why: 'the owner accepted it from the review band 2026-12-03: one loader sized by the font, so it fits a button, an input or a line of text; small and reusable' },
    { name: 'A download button that morphs into a progress bar with percent and time left (UI detail, video frames)', scores: { clarity: 4, craft: 3, interaction: 3, consistency: 2, learnability: 2, originality: 2 }, band: 'reject', why: 'owner-rejected 2026-12-03: tidy, but a pattern seen many times, with nothing a designer would take away' },
    { name: 'A nurse-station dashboard sidebar that drags wider or collapses to an icon rail, on synthetic data (UI detail, video frames)', scores: { clarity: 3, craft: 3, interaction: 3, consistency: 3, learnability: 3, originality: 2 }, band: 'reject', why: 'owner-rejected 2026-12-03: concept work on made-up data; the resize itself is ordinary' },
  ],
  // Rewritten 2026-11-30 when the tab became AI-only: the accepted items are AI shorts in the library with the scores their screening
  // recorded; the two human-made items that used to be accepted are now out-of-scope examples, not quality rejects.
  video: [
    { name: "Andrew Salter's JAILBIRD: prison through a chicken's eyes (AI short)", scores: { idea: 5, completeness: 4, craft: 4, originality: 4, shareability: 3 }, band: 'accept', ai: { generated: true, humanChoices: true }, why: 'a clear premise carried through cut, ordered scenes with consistent characters' },
    { name: "Kurt Loy's Ziela: superhuman reflexes, ordinary lunch problems (AI short)", scores: { idea: 4, completeness: 4, craft: 4, originality: 4, shareability: 4 }, band: 'accept', ai: { generated: true, humanChoices: true }, why: 'an original character and a gag with a payoff' },
    { name: "niceaunties' Nice Shower: a jelly-faced bathroom (AI short)", scores: { idea: 4, completeness: 3, craft: 4, originality: 5, shareability: 4 }, band: 'review', ai: { generated: true, humanChoices: true }, why: "the author's own recurring world, unmistakably theirs; the owner keeps it" },
    { name: 'AI felt-look pirate short', scores: { idea: 3, completeness: 4, craft: 4, originality: 3, shareability: 3 }, band: 'reject', ai: { generated: true, humanChoices: false }, why: 'a consistent style, but no choices by a person can be seen' },
    { name: 'A "this model is the king of animation" reel of style tests', vetoes: ['promo'], band: 'reject', why: 'a model showcase, not a short' },
    { name: 'An AI short whose ending feeds a courtier to a shredding machine', vetoes: ['shock'], band: 'reject', why: 'a violent ending; the weekly X run rejected it' },
    { name: "A Five Nights at Freddy's purple rabbit animatronic", vetoes: ['fan-work'], band: 'reject', why: 'fan work of an existing franchise' },
    { name: 'A Bilibili AI short with Chinese dialogue and Chinese subtitles (a myth retold in an office)', vetoes: ['chinese'], band: 'reject', why: 'mainly in Chinese; the owner took the Chinese-language videos down on 2026-12-07, whatever their craft' },
    { name: 'A crosswalk turns into a staircase in the sky (CG composited into filmed footage, no generative AI)', vetoes: ['out-of-scope'], band: 'reject', why: 'well made and once in the library, but not AI-made: out of scope since 2026-11-30, not a quality reject' },
  ],
};

export const BANDS = ['accept', 'review', 'reject'];
// The reason an AI-only rubric gives when the model finds no generative AI in the piece.
export const NOT_AI = 'not AI-made, or no evidence of generative AI in the text or frames (the Videos tab collects AI creative video only, owner 2026-11-30)';
const dimKeys = d => [d.key, ...(d.alt ? [d.alt.key] : [])];

// The total a candidate needs to reach a person; lower for design judged from one still cover.
export const reviewLine = (kind, still = false) => (still && RUBRICS[kind].stillReview) || RUBRICS[kind].review;
// The weighted total, floors and band for a set of scores. An AI-generated video with no visible human choices is held for review at most;
// on an AI-only rubric a piece that is not AI-made is out of scope before any score counts.
export function bandFor(kind, scores, { vetoes = [], ai = null, still = false } = {}) {
  const rubric = RUBRICS[kind];
  if (vetoes.length) return { band: 'reject', total: null, max: rubric.max, below: [], capped: false };
  if (rubric.aiOnly && ai?.generated === false) return { band: 'reject', total: null, max: rubric.max, below: [], capped: false, outOfScope: true };
  let total = 0;
  for (const d of rubric.dims) total += d.weight * (scores[dimKeys(d).find(k => scores[k] != null)] ?? 0);
  const below = Object.entries(rubric.floors).filter(([k, min]) => (scores[k] ?? 0) < min).map(([k]) => k);
  let band = below.length || total < reviewLine(kind, still) ? 'reject' : total >= rubric.accept ? 'accept' : 'review';
  const capped = band === 'accept' && kind === 'video' && ai?.generated === true && ai.humanChoices !== true;
  if (capped) band = 'review';
  return { band, total, max: rubric.max, below, capped };
}

const scoreLine = (kind, s) => RUBRICS[kind].dims.map(d => { const k = dimKeys(d).find(x => s[x] != null); return `${k} ${s[k]}`; }).join(', ');
function calibrationText(kind) {
  return CALIBRATION[kind].map(c => {
    if (c.vetoes) return `- ${c.name}: veto ${c.vetoes.join(', ')} → reject (${c.why}).`;
    const { total, max } = bandFor(kind, c.scores, { ai: c.ai });
    return `- ${c.name}: ${scoreLine(kind, c.scores)} = ${total}/${max} → ${c.band} (${c.why}${c.ai ? `; ai ${c.ai.generated}, humanChoices ${c.ai.humanChoices}` : ''}).`;
  }).join('\n');
}

// Design work judged from one still picture (a portfolio post's cover, owner 2026-12-04) rather than a page: the dimensions are written for
// sites, so the prompt says how to read them, and that a single picture leaves some of them unproven.
export const STILL_INPUT = 'This is one still picture of design work (brand, illustration, poster, print, interface or motion), not a website: read "page" in the dimensions as "the work", score hierarchy as how the picture reads (or extensibility for a brand or identity), and judge consistency from what this picture shows. The rest of the project is not in front of you; do not reward or punish what you cannot see.';

// Product UI (RUBRICS.product): what it is and why a conventional layout is not a fault, so the model does not fall back on novelty.
export const PRODUCT_INPUT = 'This is product UI: an in-product screen, dashboard, editor, settings, a pricing page, a changelog, a docs-like product page or a UI detail (one control, state or transition). It is collected for clarity, hierarchy, interaction craft and patterns done exceptionally well, not for novelty: a familiar pattern executed better than most is a strong entry. Do not lower a score because the layout is the usual one for its type (plan columns, a comparison table, a sidebar app, a settings list); lower it for what is unclear, careless or hard to use. A product\'s own pricing, feature, changelog or docs page is not `promo`: it shows the product\'s interface, so judge that, not the fact that the company sells something.';
const BARS = {
  design: '"a designer learns something from it", not "it looks fine"',
  product: '"a product designer learns how to make a screen clearer or easier to use from it", not "it is new"',
  video: '"a viewer enjoys it and wants to pass it on", not "the model rendered it cleanly"',
};

// How every card note is written (owner, 2026-12-06; docs/benchmark.md "笔记写法"), learned from a still-life studio that explains
// each piece as idea → objects and materials → technique and comments a series frame by frame. The three parts map onto the two
// card fields, so the detail page needs nothing new: "focus" (研究什么 / Study) carries the idea, the elements and the technique,
// each led by its label; "application" (用在哪里 / Apply) is where it fits, then the one move a designer can take away.
// `elements` is the source's own way to list what the piece is made of (a site walks its screens); `focusMax` its length limit.
export const NOTE_LABELS = { zh: ['想法：', '素材：', '手法：'], en: ['Idea:', 'Elements:', 'Technique:'] };
// `focusMaxEn` is for sources whose English runs longer than their cap allows (videos): English is two to three times the Chinese.
export function noteRule({ elements, focusMax, focusMaxEn = focusMax, applicationMax = 160 }) {
  return `Write the notes in three parts, as a studio explains its own piece: "focus" is "想法：<what it is trying to express or do, one sentence> 素材：<${elements}> 手法：<the concrete technique: how it is built, drawn, timed or laid out>" in Chinese, and "Idea: … Elements: … Technique: …" in English, the same three labels in that order, the two languages translations of each other. For AI-made work, the technique names the key prompt, model or workflow choice the maker shows (their own words or the frames); when they show none, describe the visible choice instead and never guess a model. For a series, carousel or multi-screen piece, when it adds something, give the elements a short line per frame or screen ("①… ②… ③…"). Keep "focus" within ${focusMaxEn === focusMax ? `${focusMax} characters per language` : `${focusMax} characters in Chinese and ${focusMaxEn} in English`}. "application" is "<where it fits>: <one move a designer or maker can learn from it>", within ${applicationMax} characters, so it still reads after "use it for". Describe only what you were shown.`;
}
// The card fields in an answer shape, shared by every source.
export const NOTE_FIELDS = `"focus": {"zh": "<想法：… 素材：… 手法：…>", "en": "<Idea: … Elements: … Technique: …>"}, "application": {"zh": "<适用场景：可以学的一招>", "en": "<where it fits: the move to learn>"}`;

// The scoring part of a screening prompt. `outOfScope` is the source's own list of what the library does not collect. `still` marks
// design work judged from one picture (STILL_INPUT).
export function rubricBlock(kind, { outOfScope, aiEvidence = null, still = false }) {
  const rubric = RUBRICS[kind];
  const dims = rubric.dims.map(d => `- ${d.key} (${d.label}, weight ×${d.weight}): 5 = ${d.high}; 1–2 = ${d.low}.${d.alt ? `\n- ${d.alt.key} (${d.alt.label}, weight ×${d.weight}): 5 = ${d.alt.high}; 1–2 = ${d.alt.low}. Score either ${d.key} or ${d.alt.key}, not both.` : ''}`).join('\n');
  const vetoes = vetoesFor(kind).map(v => `- ${v.code}: ${v.code === 'out-of-scope' ? outOfScope : v.text}`).join('\n');
  const floors = Object.entries(rubric.floors).map(([k, n]) => `${k} ≥ ${n}`).join(', ');
  const design = familyOf(kind) === 'design', bar = BARS[kind];
  return `How to judge it. The bar is ${bar}: quality over quantity, original work by an author you can confirm, a reason it is good that you can say in one sentence, nothing that looks like ${kind === 'product' ? 'a template or a UI kit with nothing of its own' : 'a template or default AI output'}.
${kind === 'product' ? `${PRODUCT_INPUT}\n` : ''}${still && design ? `${STILL_INPUT}\n` : ''}First check the vetoes. Any hit rejects it whatever it would score:
${vetoes}
Then score each dimension from 1 to 5, with one line saying why. Score only what you can see; when you are unsure, give the lower score.
${dims}
${design ? `AI-made work is scored like any other: that the author used a model or a tool, or says so, lowers nothing. ${kind === 'product' ? 'Originality goes' : 'Concept and originality go'} down only for what you can see, such as a stock AI look (purple-blue gradients, glossy default renders, generic SaaS sections), never for the credit line.\n` : ''}${rubric.aiOnly ? `This library collects AI-made video only: always answer "ai" (the AI rule above), and an answer with "ai": false is rejected as out of scope whatever it scores. When "ai" is true, also answer "humanChoices": true only when you can see a person's choices (a storyboard, editing or cuts to music, a consistent art direction), false for a single prompt's raw output or when you cannot tell; an AI piece with no visible human choices is held for review at most. AI warping, extra limbs and garbled text lower the craft score unless clearly used as a style.\n` : ''}${rubric.aiOnly && aiEvidence ? `${aiEvidenceNote(aiEvidence)}\n` : ''}The weighted total is out of ${rubric.max}. ${rubric.accept} or more is collected, ${reviewLine(kind, still)}–${rubric.accept - 1} goes to a person for review, below ${reviewLine(kind, still)} is rejected; ${floors} are needed for anything but a rejection. The code adds this up from your scores, so just score honestly.
Calibration, real items scored against this standard:
${calibrationText(kind)}`;
}

// The answer shape. `notes` is the source's own JSON fields for the card (name, tag, focus, application...).
export function answerBlock(kind, notes, { still = false } = {}) {
  const dims = RUBRICS[kind].dims.map(d => `"${d.key}": {"score": <1-5>, "reason": "<one line>"}`).join(', ');
  return `Answer with one JSON object and nothing else:
{"vetoes": [], "scores": {${dims}}${kind === 'video' ? ', "ai": <true or false>, "humanChoices": <true or false>' : ''}, ${notes}}
Leave the card fields out when the weighted total is below ${reviewLine(kind, still)} or a floor is missed.
Or, when a veto applies: {"vetoes": ["<code>"], "reason": "<one sentence in English>"}`;
}

const line = (value, max) => typeof value === 'string' && value.trim() && value.trim().length <= max;

// Reads the model's answer into scores, vetoes and a band. `parseNotes` is the source's own card validator (its parseVerdict),
// run only when the band is not a rejection, so a rejection never fails over a missing note.
// Evidence of generative AI that a person or the author's own words recorded when the video was found or added (a Vimeo description
// that says "made with AI", the Bilibili tags a person read, the x-discovery author note). A platform video is scored from one poster
// or a few small frames, which cannot show that AI made it, so the scope question is settled by the record (owner, 2026-12-03).
export const aiEvidenceNote = evidence => `AI evidence recorded for this video: ${evidence}. The scope question is settled by that record: answer "ai": true, and do not use the out-of-scope veto because the pictures alone do not show AI (use it only for the other things the out-of-scope list names).`;

// `aiEvidence`: the recorded evidence above. With it an AI-only rubric does not reject "ai": false as out of scope; the pictures could not show it.
export function parseScreening(output, kind, parseNotes, { aiEvidence = null, still = false } = {}) {
  const match = /\{[\s\S]*\}/.exec(String(output ?? ''));
  if (!match) throw new Error('no JSON object in the model answer');
  let v;
  try { v = JSON.parse(match[0]); } catch { throw new Error('the model answer is not valid JSON'); }
  const allowed = vetoesFor(kind).map(x => x.code);
  if (!Array.isArray(v.vetoes)) throw new Error('"vetoes" must be a list (empty when none applies)');
  const unknown = v.vetoes.filter(c => !allowed.includes(c));
  if (unknown.length) throw new Error(`unknown veto ${unknown.join(', ')}; use one of ${allowed.join(', ')}`);
  if (v.vetoes.length) {
    if (!line(v.reason, 400)) throw new Error('a veto needs a one-sentence "reason"');
    return { band: 'reject', vetoes: [...v.vetoes], total: null, max: RUBRICS[kind].max, scores: {}, reason: `Veto ${v.vetoes.map(vetoLabel).join(', ')}: ${v.reason.trim()}` };
  }
  // `ai` is the card's AI marker (x-publish.mjs AI_RULE), asked for every video so the scope gate and the cap apply before any card is written.
  if (RUBRICS[kind].aiOnly) {
    if (aiEvidence && v.ai === false) v.ai = true;
    if (typeof v.ai !== 'boolean') throw new Error('"ai" must be true or false');
    if (!v.ai) return { band: 'reject', vetoes: ['out-of-scope'], total: null, max: RUBRICS[kind].max, scores: {}, ai: { generated: false }, reason: `Veto out-of-scope: ${NOT_AI}` };
  }
  const scores = {}, reasons = {};
  for (const d of RUBRICS[kind].dims) {
    const key = dimKeys(d).find(k => v.scores?.[k] != null);
    const s = v.scores?.[key];
    if (!key || !Number.isInteger(s?.score) || s.score < 1 || s.score > 5) throw new Error(`"scores.${d.key}" needs an integer "score" from 1 to 5`);
    if (!line(s.reason, 300)) throw new Error(`"scores.${key}" needs a one-line "reason"`);
    scores[key] = s.score; reasons[key] = s.reason.trim();
  }
  const ai = kind === 'video' ? { generated: v.ai, ...(v.ai ? { humanChoices: v.humanChoices === true } : {}) } : null;
  const result = bandFor(kind, scores, { ai, still });
  const out = { band: result.band, vetoes: [], total: result.total, max: result.max, scores: Object.fromEntries(Object.keys(scores).map(k => [k, { score: scores[k], reason: reasons[k] }])), ...(ai ? { ai } : {}), ...(result.below.length ? { below: result.below } : {}), ...(result.capped ? { capped: true } : {}) };
  out.reason = summarize(out);
  if (out.band !== 'reject') out.notes = parseNotes(JSON.stringify({ ...v, accept: true }));
  return out;
}

// One line for the inbox `reason` and the pull request: the total and the weakest dimensions with their reasons.
function summarize(s) {
  const weakest = Object.entries(s.scores).sort((a, b) => a[1].score - b[1].score).slice(0, 2).map(([k, x]) => `${k} ${x.score} (${x.reason})`).join('; ');
  const why = s.below?.length ? `, below the floor on ${s.below.join(', ')}` : s.capped ? ', AI-generated with no visible human choices' : '';
  return `Score ${s.total}/${s.max} → ${s.band}${why}. Weakest: ${weakest}`;
}

// What the inbox row keeps (not shown on the site): enough to calibrate the standard later.
export const record = (kind, s, at) => ({ rubric: kind, band: s.band, total: s.total, max: s.max, vetoes: s.vetoes, scores: s.scores, ...(s.ai ? { ai: s.ai } : {}), ...(s.below ? { below: s.below } : {}), ...(s.capped ? { capped: true } : {}), ...(s.chineseText ? { chineseText: true } : {}), at });

// Whether a title, description or post text is mostly Chinese: at least two Han characters, more of them than Latin words, and no
// kana (Japanese) or Hangul. Links, @handles and #tags are not counted. A short Chinese-only caption (新作《敕勒川》) counts.
export function mostlyChinese(text) {
  const t = String(text ?? '').replace(/https?:\/\/\S+|[@#][\p{L}\p{N}_]+/gu, ' ');
  if (/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(t)) return false;
  const han = (t.match(/\p{Script=Han}/gu) ?? []).length, words = (t.match(/[A-Za-z]{2,}/g) ?? []).length;
  return han >= 2 && han > words;
}
// The frames show subtitles and title cards but not the sound, so a video whose own text is mostly Chinese cannot be accepted
// unseen: it is held for review, where a person checks for Chinese voice-over or dialogue (the chinese veto, owner 2026-12-07).
export const CHINESE_TEXT_HOLD = 'the title or post text is mostly Chinese, and the frames cannot show whether the sound is Chinese voice-over or dialogue (no Chinese-language videos, owner 2026-12-07)';
// The rule is for the Videos tab only (owner, 2026-12-11): design work with Chinese text, a Xiaohongshu poster or site among
// it, is fine. A card files under Videos by its tag; these are the tags that do (inspiration-sections.ts creativeByTag, retired
// tags included), so a card with a design tag (Motion, Web, Poster…) or no card at all is never held for its language.
export const VIDEOS_TAB_TAGS = ['animation', 'live-action style', 'music video', 'vfx', 'code to video', 'craft', 'generative', 'real-time', 'live action', 'humor'];
export const onVideosTab = tag => VIDEOS_TAB_TAGS.includes(String(tag ?? '').toLowerCase());
// Each text (a title, a description, a post) is checked on its own, so an English description cannot outweigh a Chinese title.
export function holdChineseText(scored, ...texts) {
  if (scored.band !== 'accept' || !onVideosTab(scored.notes?.tag) || !texts.some(mostlyChinese)) return scored;
  return { ...scored, band: 'review', chineseText: true, reason: `${scored.reason.replace('→ accept', '→ review')}; ${CHINESE_TEXT_HOLD}` };
}

// An answer that fails validation is sent back once with the reason, as the card validators already do.
export async function screen(ask, prompt, dir, kind, parseNotes, options = {}) {
  const first = await ask(prompt, dir);
  try { return parseScreening(first, kind, parseNotes, options); } catch (error) {
    return parseScreening(await ask(`${prompt}\n\nYour previous answer was rejected: ${error.message}. Answer again with the corrected JSON object only.`, dir), kind, parseNotes, options);
  }
}

// Site-builder and template hosts: a site there is a template demo (the `template` veto) before any page is opened.
export const BUILDER_HOSTS = ['framer.website', 'framer.app', 'framer.ai', 'webflow.io', 'wixsite.com', 'carrd.co', 'uprock.pro', 'notion.site', 'super.site', 'tilda.ws', 'myshopify.com', 'squarespace.com'];
export function builderHost(url) {
  let host;
  try { host = new URL(url).hostname.toLowerCase(); } catch { return null; }
  return BUILDER_HOSTS.find(h => host.endsWith(`.${h}`)) ?? null;
}

// The review band in a weekly report: one line each, so the owner can answer 收 or 拒 per id.
export function reviewLines(review) {
  if (!review.length) return [];
  return ['', `Held for review (${review.length}): not published. Reply 收 or 拒 with the id; node website/scripts/review-queue.mjs accept|reject <id> applies it.`,
    ...review.map(([label, id, s, name]) => `~ ${id} ${s.total}/${s.max} ${name} (${label}). ${s.reason}`)];
}
