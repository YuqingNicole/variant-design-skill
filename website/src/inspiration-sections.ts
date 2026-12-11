// One reference belongs to exactly one section, and each section is its own page (/browse/<id>). Videos split in two by their tag:
// design work (interaction, motion, brand, illustration, poster, print) is `design-motion`, filtered by design type; a fun,
// creative video that is not design work (maintainer's definition, 2026-11-20; AI creative only since 2026-11-30) is `videos`, filtered by how it was made.
// Sections are derived from the stored `category`, `tag` and `kind`, so records stay as they are. A section with no
// reference has no tab and no page; the first record that maps to it makes both appear.
type Copy = { zh: string; en: string };
export type VideoType = { id: string; name: Copy };
// `work` is the kind of work a section holds, as a searcher would name it; it goes into each detail page's title.
// `types` is the filter row inside a video section; each type is read from the reference's tag. A section with `ownPage` stands
// apart from Inspiration (2026-11-20): its references are not in the Inspiration feed, counts or tabs, and its page shows only its types.
export type Section = { id: string; name: Copy; work: Copy; title: Copy; intro: Copy; videoGrid: boolean; types?: VideoType[]; ownPage?: boolean };

const designTypes: VideoType[] = [
  { id: 'interaction', name: { zh: '交互', en: 'Interaction' } }, { id: 'motion', name: { zh: '动效', en: 'Motion' } }, { id: 'web', name: { zh: '网页', en: 'Web' } },
  { id: 'branding', name: { zh: '品牌', en: 'Branding' } }, { id: 'illustration', name: { zh: '插画', en: 'Illustration' } }, { id: 'posters', name: { zh: '海报', en: 'Posters' } }, { id: 'print', name: { zh: '印刷', en: 'Print' } },
];
// Videos is AI creative work only (owner, 2026-11-30), filtered by form; the tags and their rules are x-publish.mjs TAGS and TAG_GUIDE.
const creativeTypes: VideoType[] = [
  { id: 'animation', name: { zh: '动画短片', en: 'Animation' } }, { id: 'live-action-style', name: { zh: '真人风格', en: 'Live-action style' } },
  { id: 'music-video', name: { zh: '音乐短片', en: 'Music video' } }, { id: 'vfx', name: { zh: '特效合成', en: 'VFX' } },
  // Films an AI rendered from code it wrote, with no image or video model (owner, 2026-12-08): x-publish.mjs CODE_TAG.
  { id: 'code-to-video', name: { zh: '代码成片', en: 'Code to video' } },
];

export const sections: Section[] = [
  { id: 'web', name: { zh: '网站', en: 'Web' }, work: { zh: '网站设计', en: 'Website design' }, videoGrid: false,
    title: { zh: '网站与落地页灵感', en: 'Website and landing page inspiration' },
    intro: { zh: '真实上线的官网、产品落地页和网站作品，看版面、叙事和转化路径怎么组织。', en: 'Live sites, product landing pages and web work: how layout, narrative and conversion paths are put together.' } },
  { id: 'interface', name: { zh: '产品界面', en: 'Interface' }, work: { zh: '产品界面设计', en: 'Product interface design' }, videoGrid: false,
    title: { zh: '产品界面与关键流程灵感', en: 'Product interface and key flow inspiration' },
    intro: { zh: '编辑器、知识库、项目和分析类产品的界面，以及引导、创建、历史和交付这些关键流程。', en: 'Interfaces for editors, knowledge bases, projects and analytics, plus the onboarding, creation, history and delivery flows.' } },
  { id: 'design-motion', name: { zh: '动态设计', en: 'Design in motion' }, work: { zh: '动态设计', en: 'Design in motion' }, videoGrid: true, types: designTypes,
    title: { zh: '动态设计灵感', en: 'Design in motion inspiration' },
    intro: { zh: '来自 X、YouTube、Vimeo、Dribbble、Behance 和 Figma 社区的设计作品：交互、动效、品牌、插画、海报和印刷。多数是短视频，看它怎么动、怎么响应；也有图片作品，看构图、质感和品牌细节。', en: 'Design work from X, YouTube, Vimeo, Dribbble, Behance and Figma Community: interaction, motion, brand, illustration, poster and print. Most are short videos showing how the work moves and responds; some are still images of composition, texture and brand detail.' } },
  { id: 'videos', name: { zh: '视频', en: 'Videos' }, work: { zh: '创意视频', en: 'Creative video' }, videoGrid: true, types: creativeTypes, ownPage: true,
    title: { zh: '创意视频', en: 'Creative videos' },
    intro: { zh: '来自 X、YouTube、Threads、哔哩哔哩、抖音和 Vimeo 的 AI 创意短视频，和设计无关：用生成式 AI 做出来的动画短片、段子和奇思妙想，也有 AI 写代码渲染出来的片子。', en: 'AI creative short videos from X, YouTube, Threads, Bilibili, Douyin and Vimeo that have nothing to do with design: animated shorts, gags and odd ideas made with generative AI, plus films rendered from code that AI wrote.' } },
];

// `landing` is a website; `product` and `flow` are interface work; a social post or a YouTube video is a video, creative when
// its tag is a creative type and design work otherwise. Inside a video section the type is the tag. A social post filed as
// `landing`, `product` or `flow` is a still of that work (one picture of a photo post), so it follows its category instead; a
// picture of brand, illustration, poster or print work stays `practice` and files under its design type here (owner, 2026-12-02).
const designByTag: Record<string, string> = { motion: 'motion', interaction: 'interaction', branding: 'branding', brand: 'branding', illustration: 'illustration', poster: 'posters', posters: 'posters', print: 'print' };
// Tags retired with the human-made videos (Humor on 2026-11-28; Craft, Generative, Real-time and Live action on 2026-11-30) still file
// a record under Videos, in the nearest current type, so nothing that carries one is lost to design.
const creativeByTag: Record<string, string> = { animation: 'animation', 'live-action style': 'live-action-style', 'music video': 'music-video', vfx: 'vfx', 'code to video': 'code-to-video',
  craft: 'animation', generative: 'animation', 'real-time': 'animation', 'live action': 'live-action-style', humor: 'live-action-style' };
export function sectionOf(item: { category: string; tag: string; kind?: string }): string {
  // A portfolio post (Dribbble, Behance, Figma Community; portfolio-post.ts) is a still of design work, never a creative video.
  if (item.kind === 'portfolio-post') return 'design-motion';
  if (((item.kind === 'social-post' || item.kind === 'threads-post') && item.category === 'practice') || item.kind === 'youtube-video' || item.kind === 'platform-video') return creativeByTag[item.tag.toLowerCase()] ? 'videos' : 'design-motion';
  if (item.category === 'product' || item.category === 'flow') return 'interface';
  return 'web';
}
// The type of a video inside its own section; an unknown design tag is a web video.
export const videoTypeOf = (item: { tag: string }) => creativeByTag[item.tag.toLowerCase()] ?? designByTag[item.tag.toLowerCase()] ?? 'web';
// Design types that used to filter `videos`; links that still carry one belong to `design-motion`.
export const designTypeIds = designTypes.map(v => v.id);
// The document title of a reference's detail page: its name, then the kind of work, so the title answers a search like
// "Linear website design". The prerender and the client both use this, so the two never drift.
export function detailTitle(item: { name: string; category: string; tag: string; kind?: string }, language: 'zh' | 'en'): string {
  const work = sections.find(s => s.id === sectionOf(item))!.work;
  return language === 'en' ? `${item.name} — ${work.en} inspiration — Variant Design` : `${item.name} — ${work.zh}灵感 — Variant Design`;
}
export const sectionPath = (id: string) => (id ? `/browse/${id}` : '/');
export const sectionById = (id: string) => sections.find(s => s.id === id);
// The page a reference is listed on: its own-page section (Videos), or '' for Inspiration.
export const pageOf = (item: { category: string; tag: string; kind?: string }) => { const id = sectionOf(item); return sectionById(id)?.ownPage ? id : ''; };
// Only sections that have at least one reference get a tab and a page.
export const activeSections = (items: { category: string; tag: string; kind?: string }[]) => {
  const used = new Set(items.map(sectionOf));
  return sections.filter(s => used.has(s.id));
};

// Up to five other references of the same kind (same section; in Videos, same type), the same tag first, starting after this one so every page links to different neighbours.
export function relatedReferences<T extends { id: string; category: string; tag: string; kind?: string }>(item: { id: string; category: string; tag: string; kind?: string }, rows: T[]): { list: T[]; total: number } {
  const same = (r: T) => sectionOf(r) === sectionOf(item) && (sectionOf(item) !== 'videos' || videoTypeOf(r) === videoTypeOf(item));
  const group = rows.filter(same), at = group.findIndex(r => r.id === item.id);
  const around = [...group.slice(at + 1), ...group.slice(0, Math.max(at, 0))];
  return { list: [...around.filter(r => r.tag === item.tag), ...around.filter(r => r.tag !== item.tag)].slice(0, 5), total: group.length };
}
