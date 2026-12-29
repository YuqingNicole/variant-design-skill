// The reference library as the browser sees it (TODO §6, 2026-11-13). `references` is a light row per published reference:
// enough for the tabs, counts, sort orders, topics, the pack and the prev/next order. Those rows (the index) are the one part
// that grows with the library, so the home renders without them (2026-12-10): until `loadIndex()` brings them, `references`
// holds only the home's first page and `homeSummary` has the counts and tabs, both from the page's cards chunk (they depend on
// the language: a draft translation is not listed where drafts are hidden); the reader's first interaction, `ensure()` and
// every view that lists rows load the index first. The SSR build has it from the start. Full records sit in a store that fills
// one section at a time from hashed chunks (every record is there from the start in the SSR build, so the prerendered HTML is
// complete). The home's first page arrives first as cards: a row plus what its card draws, in the page's language
// (`useCards`, 2026-11-28); a card's full record, notes included, comes when it is opened or searched.
// scripts/inspiration-split.mjs serves all of it from inspiration-data.ts.
import type { inspirationItems as links, inspirationTopics as topicList } from './inspiration-data';
import { index as ssrIndex, loadIndex as importIndex, all as libraryTotal, topics } from 'virtual:inspiration/home';
import * as initial from 'virtual:inspiration/initial';
import { loadSection } from 'virtual:inspiration/loader';
import { loadCards } from 'virtual:inspiration/cards';
import records from './authorized-references.json';
import { parseRegistry, type Authorized, type RegistryRecord, type Withdrawn } from './submission-model';
import { isDraft, showDrafts, type Translations } from './i18n/translations';
import { sectionOf } from './inspiration-sections';
import { joinLibrary } from './videos-access';
import type { Locale } from './i18n/locales';
import type { XMedia } from './XVideo';
export type Link=typeof links[number];
export type Reference=Link|Authorized;
// `rank`, `by` and `gallery` feed the default Curated order (src/curated-order.ts); an authorized submission has none of them.
export type Row=Pick<Link,'id'|'name'|'category'|'tag'|'source'|'addedAt'|'checkedAt'>&Partial<Pick<Link,'kind'>>&{translations?:Translations;rank?:number;by?:number;gallery?:number;fx?:string[]};
// What a card draws: its row, its link, its focus line (only the page's language, under the source key) and a post's or video's fields.
export type Card=Row&Pick<Link,'url'|'focus'>&{post?:unknown;video?:unknown;thread?:unknown;portfolio?:unknown;ai?:boolean;technique?:string};
// The preview a site publishes for shared links (scripts/link-preview.mjs).
// width and height are the image's own, read when the preview was stored (scripts/image-size.mjs); older entries may lack them.
// `capture`: the picture is our screenshot of the first screen, taken that day, because the site's own preview is dead or shows nothing
// of the page; `source` is the address the site published (scripts/covers.mjs --capture).
export type Preview={image:string;title:string;description:string;lang:string;fetchedAt:string;width?:number;height?:number;capture?:string;source?:string};
export const inspirationTopics:typeof topicList=topics;
// The SSR build checks the registry (a bad record fails the build); the browser trusts the file that check passed, so the
// home's script does not carry the checker (2026-11-28).
const registry=import.meta.env.SSR?parseRegistry(records):records as RegistryRecord[];
export const authorizedReferences=registry.filter((r):r is Authorized=>r.status==='published');
export const withdrawnReferences=registry.filter((r):r is Withdrawn=>r.status==='withdrawn');
const withIndex=(index:Row[])=>{const ids=new Set(index.map(r=>r.id));for(const r of registry){if(ids.has(r.id))throw new Error(`Reference id already exists: ${r.id}`);ids.add(r.id)}return [...index,...authorizedReferences]};
// The home's first render without the index: its first page's rows in order, how many references it lists and how many each tab holds.
export type HomeSummary={first:Row[];total:number;counts:Record<string,number>};
export let homeSummary:HomeSummary={first:[],total:0,counts:{}};
// The public index as it arrived; `extend` puts the owner's Videos rows back among it while they are here (videos-part.ts).
let publicIndex:Row[]=[],extend=(index:Row[])=>index;
export let references:Row[]=ssrIndex?withIndex(ssrIndex):[...authorizedReferences];
let ready=Boolean(ssrIndex);
// False only in the browser before the index arrives; then `references` is the home's first page, nothing more.
export const indexReady=()=>ready;
// How many references the library has, without the index.
export const referenceCount=()=>ready?references.length:libraryTotal+authorizedReferences.length;
export const referencesFor=(locale:Locale)=>references.filter(r=>showDrafts||!isDraft(r,locale));
export const permissionOf=(item:{source:string})=>item.source==='permission'?(item as Authorized):undefined;

const store=new Map<string,Reference>(),previews:Record<string,Preview>={},media:Record<string,XMedia>={};
const take=(part:{items:Link[];previews:Record<string,Preview>;media:Record<string,XMedia>})=>{for(const r of part.items)store.set(r.id,r);Object.assign(previews,part.previews);Object.assign(media,part.media)};
take(initial);for(const r of authorizedReferences)store.set(r.id,r);
export const referenceOf=(id:string)=>store.get(id);
const cards=new Map<string,Card>();
// The full record when it is here, else the card; enough to draw a grid card, never a detail, a brief or a search.
export const cardOf=(id:string):Reference|Card|undefined=>store.get(id)??cards.get(id);
// The home's first page as cards, fetched once; main.tsx starts it beside the page's script so it is not a second round trip.
let cardsLoading:Promise<void>|undefined;
// A card's preview is only its picture (scripts/inspiration-split.mjs), so it never replaces one a full record brought.
// Without the index, the cards bring the home's rows and summary first; a failed fetch falls back to the index.
export const useCards=(locale:Locale)=>cardsLoading??=loadCards(locale).then(part=>{const summary=(part as {summary?:HomeSummary|null}).summary;if(summary&&!ready){homeSummary=summary;references=[...summary.first,...authorizedReferences];rows=new Map(references.map(r=>[r.id,r]))}for(const c of part.items as unknown as Card[]){const row=rows.get(c.id);if(row)cards.set(c.id,{...row,...c});if(store.has(c.id))continue;if(part.previews[c.id])previews[c.id]=part.previews[c.id];if(part.media[c.id])media[c.id]=part.media[c.id]}told()},()=>{cardsLoading=undefined;return loadIndex().catch(()=>{})});
// Pictures for a page that draws works it carries itself (CollectionsIndex.tsx); a loaded record's own are never replaced.
export const lendPictures=(part:{previews:Record<string,Preview>;media:Record<string,XMedia>})=>{for(const [id,p] of Object.entries(part.previews))previews[id]??=p;for(const [id,m] of Object.entries(part.media))media[id]??=m};
export const previewOf=(id:string):Preview|undefined=>previews[id];
export const mediaOf=(id:string):XMedia|undefined=>media[id];
export const loadedReferences=()=>references.flatMap(r=>store.get(r.id)??[]);
export const loaded=(ids:Iterable<string>)=>{for(const id of ids)if(rows.has(id)&&!store.has(id))return false;return true};
let rows=new Map(references.map(r=>[r.id,r]));const loading=new Map<string,Promise<void>>(),listeners=new Set<()=>void>();
let version=0;const told=()=>{version++;listeners.forEach(fn=>fn())};
// Fetched once; a failure is forgotten so the next call tries again, and shows as a failed chunk until then.
let indexLoading:Promise<void>|undefined;
export const loadIndex=():Promise<void>=>ready?Promise.resolve():indexLoading??=importIndex().then(m=>{publicIndex=m.index;ready=true;listRows();failed.delete('index');told()},error=>{indexLoading=undefined;failed.add('index');console.error('Reference index failed to load');told();throw error});
const listRows=()=>{references=withIndex(extend(publicIndex));rows=new Map(references.map(r=>[r.id,r]))};
// Adds records only this visitor is shown to the library, or takes them away again (videos-part.ts).
export const extendLibrary=(fn:typeof extend,part:Parameters<typeof take>[0],on:boolean)=>{extend=fn;if(on)take(part);else for(const r of part.items)store.delete(r.id);if(ready)listRows();told()};
joinLibrary(extendLibrary);
// Whether an address under /inspiration/ has a page anyone may open (main.tsx); without the index nothing can be ruled out.
export const hasPublicPage=(id:string)=>!ready||[...publicIndex,...registry].some(r=>r.id===id);
export const subscribe=(fn:()=>void)=>{listeners.add(fn);return()=>{listeners.delete(fn)}};
export const snapshot=()=>version;
// A section is fetched once; a failed fetch is forgotten so the next request tries again, and nothing renders for its records until then.
// The failure is kept in `failed` (the page shows it with a retry) and logged with the section name only: no record or URL.
const failed=new Set<string>();
function load(section:string){let p=loading.get(section);if(!p){p=loadSection(section).then(part=>{take(part);failed.delete(section);told()},()=>{loading.delete(section);failed.add(section);console.error(`Reference section failed to load: ${section}`);told()});loading.set(section,p)}return p}
// True while some chunk the browser asked for has failed and not yet loaded on a retry.
export const chunkFailed=()=>failed.size>0;
// Resolves once every listed id that has a row has its record. A first-page card whose section is not otherwise asked for
// fetches the first page's records (one small chunk) rather than its whole section.
export function ensure(ids:Iterable<string>):Promise<void>{if(!ready){const list=[...ids];return loadIndex().then(()=>ensure(list),()=>{})}const sections=new Set<string>(),first:Row[]=[];
 for(const id of ids){const row=rows.get(id);if(!row||store.has(id))continue;if(cards.has(id))first.push(row);else sections.add(sectionOf(row))}
 const covered=(r:Row)=>sections.has(sectionOf(r))||loading.has(sectionOf(r));
 if(first.every(covered))for(const r of first)sections.add(sectionOf(r));else sections.add('first');
 // Failures resolve rather than reject: callers read `chunkFailed()` and the store re-renders, so no caller is left waiting on a rejected promise.
 return Promise.all([...sections].map(load)).then(()=>{},()=>{})}
export const ensureAll=():Promise<void>=>ready?ensure(rows.keys()):loadIndex().then(ensureAll,()=>{});
