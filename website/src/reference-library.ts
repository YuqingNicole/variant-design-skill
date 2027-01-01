// The reference library as the browser sees it (TODO §6, 2026-11-13; audit items M1 and M2, 2026-12-30). It arrives in four parts, each
// when something needs it, and none of the first three grows a page as the library grows:
// - A feed page (the home, a section) starts from its first batch as cards, a row plus what the card draws in the page's language, and a
//   summary with its counts and tabs (`useCards`). They depend on the language: a draft translation is not listed where drafts are hidden.
// - A reference's page or sheet, and a brief, need full records: one small file each (`ensure`), with the related cards, the neighbours
//   and the collections the page shows (`fileOf`).
// - Further cards come a batch at a time, whatever filter or sort asked for them (`ensureCards`).
// - `references` is a light row per published reference (the index): sort orders, filters, topics, the pack. It loads with the reader's
//   first interaction, or before the first render of a view that needs it; until then `references` holds only the rows that came with
//   the parts above. A search reads its own two files (global-search-index.ts).
// The SSR build has the whole library from the start, so the prerendered HTML is complete. scripts/inspiration-split.mjs serves all of it
// from inspiration-data.ts.
import type { inspirationItems as links, inspirationTopics as topicList } from './inspiration-data';
import { index as ssrIndex, loadIndex as importIndex, all as libraryTotal, topics, fronts } from 'virtual:inspiration/home';
import * as initial from 'virtual:inspiration/initial';
import { loadCards } from 'virtual:inspiration/cards';
import { libraryFile, NoFile } from './library-files';
import { cardPacks } from './feed-view';
import { parseLocale } from './i18n/locale-route';
import records from './authorized-references.json';
import { parseRegistry, type Authorized, type RegistryRecord, type Withdrawn } from './submission-model';
import { isDraft, showDrafts, type Translations } from './i18n/translations';
import { isOwnerOnly, sectionOf } from './inspiration-sections';
import { joinLibrary } from './videos-access';
import type { Locale } from './i18n/locales';
import type { XMedia } from './XVideo';
import type { GuidePart } from './collection-guides';
export type Link=typeof links[number];
export type Reference=Link|Authorized;
// `rank`, `by` and `gallery` feed the default Curated order (src/curated-order.ts); an authorized submission has none of them.
export type Row=Pick<Link,'id'|'name'|'category'|'tag'|'source'|'addedAt'|'checkedAt'>&Partial<Pick<Link,'kind'>>&{official?:boolean;translations?:Translations;rank?:number;by?:number;gallery?:number;fx?:string[];zhAt?:number};
// What a card draws: its row, its link, its focus line (only the page's language, under the source key) and a post's or video's fields.
export type Card=Row&Pick<Link,'url'|'focus'>&{post?:unknown;video?:unknown;thread?:unknown;portfolio?:unknown;ai?:boolean;titleZh?:string};
// The preview a site publishes for shared links (scripts/link-preview.mjs).
// width and height are the image's own, read when the preview was stored (scripts/image-size.mjs); older entries may lack them.
// `capture`: the picture is our screenshot of the first screen, taken that day, because the site's own preview is dead or shows nothing
// of the page; the original URL stays in link-previews.json.
export type Preview={image:string;fetchedAt?:string;width?:number;height?:number;capture?:string};
export const inspirationTopics:typeof topicList=topics;
// The SSR build checks the registry (a bad record fails the build); the browser trusts the file that check passed, so the
// home's script does not carry the checker (2026-11-28).
const registry=import.meta.env.SSR?parseRegistry(records):records as RegistryRecord[];
export const authorizedReferences=registry.filter((r):r is Authorized=>r.status==='published');
export const withdrawnReferences=registry.filter((r):r is Withdrawn=>r.status==='withdrawn');
const withIndex=(index:Row[])=>{const ids=new Set(index.map(r=>r.id));for(const r of registry){if(ids.has(r.id))throw new Error(`Reference id already exists: ${r.id}`);ids.add(r.id)}return [...index,...authorizedReferences]};
// A feed page's first render without the index: its first batch's rows in order, how many references the page lists, how many each tab
// holds and, in a section with types, each type.
export type Summary={first:Row[];total:number;counts:Record<string,number>;types?:Record<string,number>;front?:Front};
// What the home shows before its grid (scripts/home-front.mjs).
// `ids` are the issue's picks and `lead` the works that start the grid; `from` and `to` are the days its picks come from, `note` the owner's line.
export type Front={ids:string[];lead:string[];no:number;from:string;to:string;note?:string};
let homeFront:Front|undefined;
export const frontOf=(locale:Locale)=>fronts?.[locale]??homeFront;
export let summary:Summary={first:[],total:0,counts:{}};
// The public index as it arrived; `extend` puts the owner's Videos rows back among it while they are here (videos-part.ts).
let publicIndex:Row[]=[],extend=(index:Row[])=>index;
export let references:Row[]=ssrIndex?withIndex(ssrIndex):[...authorizedReferences];
let ready=Boolean(ssrIndex);
// False only in the browser before the index arrives; then `references` is what the page's own files brought, nothing more.
export const indexReady=()=>ready;
// How many references the library has, without the index.
export const referenceCount=()=>ready?references.length:libraryTotal+authorizedReferences.length;
export const referencesFor=(locale:Locale)=>references.filter(r=>showDrafts||!isDraft(r,locale));
export const permissionOf=(item:{source:string})=>item.source==='permission'?(item as Authorized):undefined;

const store=new Map<string,Reference>(),previews:Record<string,Preview>={},media:Record<string,XMedia>={};
const take=(part:{items:Link[];previews:Record<string,Preview>;media:Record<string,XMedia>})=>{for(const r of part.items)store.set(r.id,r);Object.assign(previews,part.previews);Object.assign(media,part.media)};
take(initial);for(const r of authorizedReferences)store.set(r.id,r);
// One reference's file (libraryJson in scripts/inspiration-split.mjs): the record in the page's language, its row, and what its page adds.
type Pictures={previews:Record<string,Preview>;media:Record<string,XMedia>};
export type ReferenceFile={item:Reference;row:Row;preview?:Preview;media?:XMedia;related:{ids:string[];total:number;items:Card[]}&Pictures;near:Record<string,[previous:string,next:string]>;links:[slug:string,title:string][]};
const files=new Map<string,ReferenceFile>();
export const fileOf=(id:string)=>files.get(id);
// The owner's videos have every language; a record from its file has the page's, which is all that a detail or a brief shows.
export const referenceOf=(id:string)=>store.get(id)??files.get(id)?.item;
const cards=new Map<string,Card>();
// The full record when it is here, else the card; enough to draw a grid card, never a detail, a brief or a search.
export const cardOf=(id:string):Reference|Card|undefined=>referenceOf(id)??cards.get(id);
// A card's preview is only its picture, so it never replaces one a full record brought.
const takeCards=(part:{items:Partial<Card>[]}&Pictures)=>{for(const c of part.items){const id=c.id!,row=rows.get(id);cards.set(id,{...cards.get(id),...row,...c} as Card)}lendPictures(part)};
const pageLocale=()=>parseLocale(location.pathname).locale;
// A feed page's first batch, fetched once; main.tsx starts it beside the page's script so it is not a second round trip.
// Without the index, the batch brings the page's rows and summary first; a failed fetch falls back to the index.
const firstBatches=new Map<string,Promise<void>>();
export const useCards=(locale:Locale,view='')=>{const key=`${locale}/${view}`;let p=firstBatches.get(key);if(!p){p=loadCards(locale,view).then(part=>{if(!part)return loadIndex();const s=part.summary;homeFront=s?.front??homeFront;if(s&&!ready){summary=s;references=[...s.first,...authorizedReferences];listed()}takeCards(part as unknown as Parameters<typeof takeCards>[0]);told()}).catch(()=>{firstBatches.delete(key);return loadIndex().catch(()=>{})});firstBatches.set(key,p)}return p};
// Pictures for a page that draws works it carries itself (CollectionsIndex.tsx); a loaded record's own are never replaced.
export const lendPictures=(part:{previews:Record<string,Preview>;media:Record<string,XMedia>})=>{for(const [id,p] of Object.entries(part.previews))previews[id]??=p;for(const [id,m] of Object.entries(part.media))media[id]??=m};
export const previewOf=(id:string):Preview|undefined=>previews[id];
export const mediaOf=(id:string):XMedia|undefined=>media[id];
let rows=new Map(references.map(r=>[r.id,r]));const listed=()=>{rows=new Map(references.map(r=>[r.id,r]));for(const [id,c] of cards)if(rows.has(id))cards.set(id,{...rows.get(id)!,...c})};
const loading=new Map<string,Promise<void>>(),listeners=new Set<()=>void>();
let version=0;const told=()=>{version++;listeners.forEach(fn=>fn())};
// Fetched once; a failure is forgotten so the next call tries again, and shows as a failed chunk until then.
let indexLoading:Promise<void>|undefined;
export const loadIndex=():Promise<void>=>ready?Promise.resolve():indexLoading??=importIndex().then(m=>{publicIndex=m.index;ready=true;listRows();failed.delete('index');told()},error=>{indexLoading=undefined;failed.add('index');console.error('Reference index failed to load');told();throw error});
const listRows=()=>{references=withIndex(extend(publicIndex));listed()};
// Adds records only this visitor is shown to the library, or takes them away again (videos-part.ts).
export const extendLibrary=(fn:typeof extend,part:Parameters<typeof take>[0],on:boolean)=>{extend=fn;if(on)take(part);else for(const r of part.items)store.delete(r.id);if(ready)listRows();told()};
joinLibrary(extendLibrary);
// Whether an address under /inspiration/ has a page anyone may open (main.tsx): it has a file, or the index or the registry names it.
export const hasPublicPage=(id:string)=>files.has(id)||!ready||[...publicIndex,...registry].some(r=>r.id===id);
export const subscribe=(fn:()=>void)=>{listeners.add(fn);return()=>{listeners.delete(fn)}};
export const snapshot=()=>version;
// Each part is fetched once; a failed fetch is forgotten so the next request tries again, and nothing renders for its records until then.
// The failure is kept in `failed` (the page shows it with a retry) and logged. Failures resolve rather than reject: callers read
// `chunkFailed()` and the store re-renders, so no caller is left waiting on a rejected promise.
const failed=new Set<string>();
// True while some part the browser asked for has failed and not yet loaded on a retry.
export const chunkFailed=()=>failed.size>0;
const once=<T,>(name:string,get:()=>Promise<T>,put:(part:T)=>void):Promise<void>=>{let p=loading.get(name);if(!p){p=get().then(part=>{put(part);failed.delete(name);told()},error=>{loading.delete(name);
 // A reference without a file is not a failure but an address nobody may open. Any other missing file means that a deploy replaced this
 // page's files: the page reloads once, as for a missing script (main.tsx).
 const gone=error instanceof NoFile;if(gone&&!name.includes('/'))return;failed.add(name);console.error(`Reference library failed to load: ${name}`);if(gone)dispatchEvent(new Event('vite:preloadError',{cancelable:true}));told()});loading.set(name,p)}return p};
const all=(list:Iterable<Promise<void>>)=>Promise.all(list).then(()=>{});
// The full record of each id, with what its page shows. The owner's videos have no file; they came whole (videos-part.ts).
export const ensure=(ids:Iterable<string>,locale=pageLocale())=>all([...new Set(ids)].filter(id=>!files.has(id)&&!(store.has(id)&&isOwnerOnly(store.get(id)!))).map(id=>once(id,()=>libraryFile<ReferenceFile>(locale,id),file=>{files.set(id,file);
 if(file.preview)previews[id]=file.preview;if(file.media)media[id]=file.media;if(!rows.has(id)&&!ready){references=[...references,file.row];listed()}takeCards(file.related)})));
// The card of each id, from its section's batches.
let packs:{locale:Locale;of:Map<string,string>}|undefined;
export async function ensureCards(ids:Iterable<string>,locale=pageLocale()):Promise<void>{const list=[...ids];try{await loadIndex()}catch{return}
 if(packs?.locale!==locale)packs={locale,of:cardPacks(publicIndex.filter(r=>showDrafts||!isDraft(r,locale)))};
 return all([...new Set(list.flatMap(id=>cardOf(id)?[]:packs!.of.get(id)??[]))].map(name=>once(name,()=>libraryFile<Parameters<typeof takeCards>[0]>(locale,name),takeCards)))}
// A collection page's works; unlike the rest it rejects, because without them there is no page.
// Its longer introduction, groups and questions (src/collection-guides.ts) come in the same file, in the page's language.
let guides:(slug:string,locale:Locale)=>GuidePart|undefined=(slug,locale)=>guideParts.get(`${locale}/${slug}`);
const guideParts=new Map<string,GuidePart>();
export const guideFor=(slug:string,locale:Locale)=>guides(slug,locale);
// The SSR build has no file to read them from (ssr-pages.tsx).
export const provideGuides=(from:typeof guides)=>{guides=from};
export const loadCollection=(slug:string,locale:Locale)=>libraryFile<Parameters<typeof takeCards>[0]&{guide?:GuidePart}>(locale,`collection/${slug}`).then(part=>{if(part.guide)guideParts.set(`${locale}/${slug}`,part.guide);takeCards(part);told()});
