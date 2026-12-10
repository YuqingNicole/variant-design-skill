import { t, type Localized } from './i18n/localized';
import { useEffect, useState } from 'react';
import type { Language } from './direction-engine';
import { SiteHeader, SiteFooter } from './SiteChrome';
import { repository } from './library-data';
import './content-pages.css';
import './library.css';
import { useLocale } from './i18n/LocaleProvider';
import { localePath } from './i18n/locale-route';
const m={designSkillsVariantDesign:{zh:'Claude Code 和 Codex 的前端设计技能 — Variant Design',en:'Frontend design skills for Claude Code and Codex — Variant Design'},
 designSkills:{zh:'设计技能',en:'Design skills'},
 onlyDesignDeliverySkills:{zh:'只收录我们在一次性项目里实际跑过、并公开了记录的设计交付技能。目前有四个通过：Variant Design 自己，加上三个第三方技能。没试过的技能，不会因为热门就列在这里。',en:'Only design-delivery skills we have actually run in throwaway projects, with public records. Four qualify so far: Variant Design itself and three third-party skills. Popularity alone does not get a skill listed here.'},
 howWeTriedIt:{zh:'我们怎么试的',en:'How we tried it'},
 install:{zh:'安装',en:'Install'},
 installsIntoThisProjects:{zh:'装到当前项目的 .agents/skills，并为 Claude Code 建软链接。也可以用 git clone 完整仓库，见',en:'Installs into this project’s .agents/skills and links it for Claude Code. A full git clone also works; see'},
 theDocs:{zh:'安装说明',en:'the docs'},
 msg:{zh:'。',en:'.'},
 fromItsReadme:{zh:'安装命令照抄自该技能的 README。',en:'Install command as given in the skill’s README.'},
 publicRecords:{zh:'公开记录',en:'Public records'},
 suggestASkillWe:{zh:'推荐一个技能：我们实测后再决定是否收录 →',en:'Suggest a skill: we list it only after trying it →'}} satisfies Record<string,Localized>;
const trials = `${repository}/blob/master/docs/research/2026-12-10-skill-trials`;
// Skills directory (RFC-002 P4). Only skills we actually ran in throwaway projects, with public records.
export const skills: { id: string; name: string; source: string; summary: Localized; tried: Localized; install: string; installNote?: boolean; records: { label: Localized; href: string }[] }[] = [
  { id: 'variant-design', name: 'variant-design', source: 'YuqingNicole/variant-design-skill',
    summary: {zh:'把一个任务做成 A/B/C 三个可比较的方向，支持局部修改、快照撤回和可回滚的接入；可以从方向库的方向卡开始。',en:'Turns one brief into three comparable directions in your project, with scoped edits, undo snapshots and integration you can roll back; can start from a direction card in this library.'},
    tried: {zh:'在 Claude Code 和 Codex 的一次性项目里跑过完整流程（生成、局部修改、撤回、接入），以及从方向卡出三版；品牌锁定的项目都守住了字体和颜色。Codex 沙箱里浏览器检查受限，记录中已注明。',en:'Run end to end in throwaway projects with Claude Code and Codex (generate, scoped edit, undo, integrate) and from a direction card; brand-locked projects kept their fonts and colors. Codex sandboxes limit browser checks, as the records note.'},
    install: 'npx skills add YuqingNicole/variant-design-skill -a claude-code -a codex', installNote: true,
    records: [
      { label: {zh:'CLI 实测（2026-10-26）',en:'CLI dogfood (2026-10-26)'}, href: `${repository}/blob/master/docs/research/2026-10-26-cli-dogfood.md` },
      { label: {zh:'方向库作品实测',en:'Direction library runs'}, href: `${repository}/blob/master/docs/research/2026-10-27-direction-library-dogfood.md` },
      { label: {zh:'方向卡实测',en:'Direction card runs'}, href: `${repository}/blob/master/docs/research/2026-10-27-direction-card-dogfood.md` },
    ] },
  { id: 'hallmark', name: 'hallmark', source: 'Nutlope/hallmark',
    summary: {zh:'从主题库和版式库里抽一套方向来做页面，用随附的开放许可照片并在页面上署名，再用自带的检查脚本去掉模板味。',en:'Builds pages from a dealt theme and layout, uses its bundled openly licensed photos with on-page credits, and runs its own checks to strip out template habits.'},
    tried: {zh:'在一次性项目里用 Claude Code 做了一张修车铺落地页，和不装技能的对照组比较：有明确的版式立场和真实照片，对照组是常见的卡片模板。用量是对照组的 4 倍多；照片和字体是外链，离线时会缺图。',en:'Built a bike-repair landing page in a throwaway project with Claude Code and compared it with a run without the skill: a clear visual stance and real photographs, where the baseline was a familiar card template. It cost over four times the baseline, and photos and fonts load from the web, so they are missing offline.'},
    install: 'npx skills add nutlope/hallmark -g',
    records: [
      { label: {zh:'试跑记录（2026-12-10）',en:'Trial record (2026-12-10)'}, href: `${trials}/hallmark.md` },
      { label: {zh:'方法与对照组',en:'Method and baselines'}, href: `${trials}/README.md` },
    ] },
  { id: 'frontend-slides', name: 'frontend-slides', source: 'zarazhangrui/frontend-slides',
    summary: {zh:'用单个 HTML 文件做演示文稿，从零开始或转换 PowerPoint；带风格预设和适配视口的基础样式。',en:'Makes presentations as a single HTML file, from scratch or by converting PowerPoint, with style presets and viewport-safe base styles.'},
    tried: {zh:'在一次性项目里用 Claude Code 做了一套 8 页的社区会议幻灯片，和对照组比较：它从主题里提炼出一个贯穿整套的视觉概念，对照组整洁但通用。无人值守时跳过了它的风格挑选环节。',en:'Made an 8-slide deck for a neighbourhood meeting in a throwaway project with Claude Code and compared it with a baseline: it drew one visual idea from the topic and carried it through every slide, where the baseline was tidy but generic. The unattended run skipped its style-picking step.'},
    install: 'git clone https://github.com/zarazhangrui/frontend-slides.git ~/.claude/skills/frontend-slides',
    records: [
      { label: {zh:'试跑记录（2026-12-10）',en:'Trial record (2026-12-10)'}, href: `${trials}/frontend-slides.md` },
      { label: {zh:'方法与对照组',en:'Method and baselines'}, href: `${trials}/README.md` },
    ] },
  { id: 'diagram-design', name: 'diagram-design', source: 'cathrynlavery/diagram-design',
    summary: {zh:'做排版讲究的技术图表（架构图、时序图、流程图等），输出带内联 SVG 的单个 HTML，可以导出图片，也能按品牌调整。',en:'Draws carefully typeset technical diagrams (architecture, sequence, flow and more) as a single HTML file with inline SVG, with image export and brand matching.'},
    tried: {zh:'在一次性项目里用 Claude Code 画了一张给新工程师看的架构图，和对照组比较：连线干净、焦点明确、层级清楚，对照组的连线绕远。它最多 9 个节点，所以把两个客户端合成了一个。',en:'Drew an architecture diagram for new engineers in a throwaway project with Claude Code and compared it with a baseline: clean routing, a clear focal service and hierarchy, where the baseline’s lines took long detours. It caps a diagram at nine boxes, so it merged the two clients into one.'},
    install: 'npx skills add cathrynlavery/diagram-design',
    records: [
      { label: {zh:'试跑记录（2026-12-10）',en:'Trial record (2026-12-10)'}, href: `${trials}/diagram-design.md` },
      { label: {zh:'方法与对照组',en:'Method and baselines'}, href: `${trials}/README.md` },
    ] },
];
export function SkillsPage() {
  const language = useLocale();
  const zh = language === 'zh';
  useEffect(() => { document.title = t(m.designSkillsVariantDesign,language); document.documentElement.lang = t({zh:'zh-CN',en:'en'},language); }, [language, zh]);
  return <main className="content-page library-page"><SiteHeader language={language}/>
    <header className="content-hero site-shell"><h1>{t(m.designSkills,language)}</h1>
      <p>{t(m.onlyDesignDeliverySkills,language)}</p></header>
    <section className="site-shell library-feed skills-list">{skills.map(s => <article key={s.id} className="skills-entry">
      <div className="skills-main"><h2>{s.name}<small>{s.source}</small></h2><p>{t(s.summary,language)}</p>
      <dl><dt>{t(m.howWeTriedIt,language)}</dt><dd>{t(s.tried,language)}</dd></dl></div>
      <dl className="skills-aside"><dt>{t(m.install,language)}</dt><dd><code>{s.install}</code>{s.installNote ? <span>{t(m.installsIntoThisProjects,language)} <a href={localePath('/docs/install',language)}>{t(m.theDocs,language)}</a>{t(m.msg,language)}</span> : <span>{t(m.fromItsReadme,language)}</span>}</dd>
        <dt>{t(m.publicRecords,language)}</dt><dd className="skills-records">{s.records.map(r => <a key={r.href} href={r.href} target="_blank" rel="noreferrer">{t(r.label,language)} ↗</a>)}</dd></dl></article>)}
      <p className="library-more"><a href={localePath('/submit',language)}>{t(m.suggestASkillWe,language)}</a></p></section>
    <SiteFooter language={language}/></main>;
}
