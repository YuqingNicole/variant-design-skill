// One reference belongs to exactly one section, and each section is its own page (/browse/<id>). Videos split in two by their tag:
// design work (interaction, motion, brand, illustration, poster, print) is `design-motion`, filtered by design type; a fun,
// creative video that is not design work (maintainer's definition, 2026-11-20; AI creative only since 2026-11-30) is `videos`, filtered by how it was made.
// `interface` is the Official products tab (owner, 2026-12-30): design a product shows of itself, a product page or a post by its own
// account or team. Such an entry carries `official: true`, set when it is added, and that field alone puts it here; `design-motion` keeps
// work by designers, studios and makers. The id and address stayed `interface`, so every older link still works.
// Sections are derived from the stored `official`, `category`, `tag` and `kind`. A section with no
// reference has no tab and no page; the first record that maps to it makes both appear.
type Copy = { zh: string; en: string };
export type VideoType = { id: string; name: Copy };
// `work` is the kind of work a section holds, as a searcher would name it; it goes into each detail page's title and each picture's alt text (page-meta.ts, card-text.ts).
// `types` is the filter row inside a video section; each type is read from the reference's tag. A section with `ownPage` stands
// apart from Inspiration (2026-11-20): its references are not in the Inspiration feed, counts or tabs, and its page shows only its types.
// `ownerOnly` (owner, 2026-12-28): the section is shown to the signed-in owner alone (videos-access.ts). The build leaves its references
// out of every public page, count, index and file, and ships them in one chunk the browser asks for after the owner check.
export type Section = { id: string; name: Copy; work: Copy; title: Copy; intro: Copy; videoGrid: boolean; types?: VideoType[]; ownPage?: boolean; ownerOnly?: boolean };

const designTypes: VideoType[] = [
  { id: 'interaction', name: { zh: '交互', en: 'Interaction' } }, { id: 'motion', name: { zh: '动效', en: 'Motion' } }, { id: 'web', name: { zh: '网页', en: 'Web' } },
  { id: 'branding', name: { zh: '品牌', en: 'Branding' } }, { id: 'illustration', name: { zh: '插画', en: 'Illustration' } }, { id: 'posters', name: { zh: '海报', en: 'Posters' } }, { id: 'print', name: { zh: '印刷', en: 'Print' } },
];

export const sections: Section[] = [
  { id: 'web', name: { zh: '网站', en: 'Web' }, work: { zh: '网站设计', en: 'Website design' }, videoGrid: false,
    title: { zh: '网站与落地页灵感', en: 'Website and landing page inspiration' },
    intro: { zh: '真实上线的官网、产品落地页和网站作品，看版面、叙事和转化路径怎么组织。', en: 'Live sites, product landing pages and web work: how layout, narrative and conversion paths are put together.' } },
  { id: 'interface', name: { zh: '官方产品', en: 'Official products' }, work: { zh: '官方产品设计', en: 'Official product design' }, videoGrid: false,
    title: { zh: '官方产品设计灵感', en: 'Official product design inspiration' },
    intro: { zh: '产品自己展示的设计：产品页、界面，以及引导、创建、分析这些关键流程，还有官方账号和产品团队发布的作品。', en: 'Design that products show of themselves: product pages, interfaces and key flows such as onboarding, creation and analytics, plus work posted by official accounts and product teams.' } },
  { id: 'design-motion', name: { zh: '动态设计', en: 'Design in motion' }, work: { zh: '动态设计', en: 'Design in motion' }, videoGrid: true, types: designTypes,
    title: { zh: '动态设计灵感', en: 'Design in motion inspiration' },
    intro: { zh: '设计师、工作室和独立创作者的作品，来自 X、YouTube、Vimeo、Dribbble、Behance 和 Figma 社区：交互、动效、品牌、插画、海报和印刷。多数是短视频，看它怎么动、怎么响应；也有图片作品，看构图、质感和品牌细节。', en: 'Work by designers, studios and makers from X, YouTube, Vimeo, Dribbble, Behance and Figma Community: interaction, motion, brand, illustration, poster and print. Most are short videos showing how the work moves and responds; some are still images of composition, texture and brand detail.' } },
  // Its title, intro and types are in videos-section.ts, which only the owner's file loads.
  { id: 'videos', name: { zh: '视频', en: 'Videos' }, work: { zh: '创意视频', en: 'Creative video' }, videoGrid: true, ownPage: true, ownerOnly: true, title: { zh: '', en: '' }, intro: { zh: '', en: '' } },
];

// `landing` is a website; `product` and `flow` are a product's own pages and always `official`; a social post or a YouTube video is a video, creative when
// its tag is a creative type and design work otherwise. Inside a video section the type is the tag. A social post filed as
// `landing` is a still of a website (one picture of a photo post), so it follows its category instead; a
// picture of brand, illustration, poster or print work stays `practice` and files under its design type here (owner, 2026-12-02).
const designByTag: Record<string, string> = { motion: 'motion', interaction: 'interaction', branding: 'branding', brand: 'branding', illustration: 'illustration', poster: 'posters', posters: 'posters', print: 'print' };
// Tags retired with the human-made videos (Humor on 2026-11-28; Craft, Generative, Real-time and Live action on 2026-11-30) still file
// a record under Videos, in the nearest current type, so nothing that carries one is lost to design.
const creativeByTag: Record<string, string> = { animation: 'animation', 'live-action style': 'live-action-style', 'music video': 'music-video', vfx: 'vfx', 'code to video': 'code-to-video',
  craft: 'animation', generative: 'animation', 'real-time': 'animation', 'live action': 'live-action-style', humor: 'live-action-style' };
type Filed = { category: string; tag: string; kind?: string; official?: boolean };
export function sectionOf(item: Filed): string {
  const video = ((item.kind === 'social-post' || item.kind === 'threads-post') && item.category === 'practice') || item.kind === 'youtube-video' || item.kind === 'platform-video';
  // Creative videos come first: Videos is the owner's alone, so no other field may bring one out of it.
  if (video && creativeByTag[item.tag.toLowerCase()]) return 'videos';
  if (item.official === true) return 'interface';
  // A portfolio post (Dribbble, Behance, Figma Community; portfolio-post.ts) is a still of design work, never a creative video. Interface
  // work that is not the product's own is a designer's, whatever it was filed as.
  if (video || item.kind === 'portfolio-post' || item.category === 'product' || item.category === 'flow') return 'design-motion';
  return 'web';
}
// The type of a video inside its own section; an unknown design tag is a web video.
export const videoTypeOf = (item: { tag: string }) => creativeByTag[item.tag.toLowerCase()] ?? designByTag[item.tag.toLowerCase()] ?? 'web';
// Design types that used to filter `videos`; links that still carry one belong to `design-motion`.
export const designTypeIds = designTypes.map(v => v.id);
export const sectionPath = (id: string) => (id ? `/browse/${id}` : '/');
export const sectionById = (id: string) => sections.find(s => s.id === id);
// The page a reference is listed on: its own-page section (Videos), or '' for Inspiration.
export const pageOf = (item: Filed) => { const id = sectionOf(item); return sectionById(id)?.ownPage ? id : ''; };
// Whether only the owner may see a reference.
export const isOwnerOnly = (item: Filed) => Boolean(sectionById(sectionOf(item))?.ownerOnly);
// Only sections that have at least one reference get a tab and a page.
export const activeSections = (items: Filed[]) => {
  const used = new Set(items.map(sectionOf));
  return sections.filter(s => used.has(s.id));
};

// Up to four other references of the same kind (same section; in Videos, same type), the same tag first, starting after this one so every page links to different neighbours.
export function relatedReferences<T extends Filed & { id: string }>(item: Filed & { id: string }, rows: T[]): { list: T[]; total: number } {
  const same = (r: T) => sectionOf(r) === sectionOf(item) && (sectionOf(item) !== 'videos' || videoTypeOf(r) === videoTypeOf(item));
  const group = rows.filter(same), at = group.findIndex(r => r.id === item.id);
  const around = [...group.slice(at + 1), ...group.slice(0, Math.max(at, 0))];
  return { list: [...around.filter(r => r.tag === item.tag), ...around.filter(r => r.tag !== item.tag)].slice(0, 4), total: group.length };
}
