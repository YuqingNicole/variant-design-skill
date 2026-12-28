import { sectionById, type Section } from './inspiration-sections';
// The words only the Videos page shows: its title, its intro and its filter row. Visitors never see them (owner, 2026-12-28), so they
// come with the owner's file (videos-part.ts) and the build's quick-jump data, not with every page's script. Importing this fills them in.
// Videos is AI creative work only (owner, 2026-11-30), filtered by form; the tags and their rules are x-publish.mjs TAGS and TAG_GUIDE.
Object.assign(sectionById('videos')!, {
  title: { zh: '创意视频', en: 'Creative videos' },
  intro: { zh: '来自 X、YouTube、Threads、哔哩哔哩、抖音和 Vimeo 的 AI 创意短视频，和设计无关：用生成式 AI 做出来的动画短片、段子和奇思妙想，也有 AI 写代码渲染出来的片子。', en: 'AI creative short videos from X, YouTube, Threads, Bilibili, Douyin and Vimeo that have nothing to do with design: animated shorts, gags and odd ideas made with generative AI, plus films rendered from code that AI wrote.' },
  types: [
    { id: 'animation', name: { zh: '动画短片', en: 'Animation' } }, { id: 'live-action-style', name: { zh: '真人风格', en: 'Live-action style' } },
    { id: 'music-video', name: { zh: '音乐短片', en: 'Music video' } }, { id: 'vfx', name: { zh: '特效合成', en: 'VFX' } },
    // Films an AI rendered from code it wrote, with no image or video model (owner, 2026-12-08): x-publish.mjs CODE_TAG.
    { id: 'code-to-video', name: { zh: '代码成片', en: 'Code to video' } },
  ],
} satisfies Partial<Section>);
export const videosSection = sectionById('videos')!;
