// How much of a long text a grid card draws (2026-12-14, front-end review H3). A card shows two lines of the focus note, and the start
// of a post only where its picture fails (100 characters since 2027-01-02, as the home now leads with posts); the rest is for the detail. The home's cards chunk ships the text already cut (scripts/inspiration-split.mjs), and
// the grid cuts the full record the same way, so the prerendered page and the browser draw the same card. Both cuts are
// idempotent: cutting a cut text changes nothing.
import {sectionById,sectionOf} from './inspiration-sections';
export const focusMax=140,postMax=100;
// Cut at the last word boundary that fits, with an ellipsis; CJK text has no spaces, so it is cut at the character.
export const clip=(text:string,max:number)=>{if(text.length<=max)return text;const cut=text.slice(0,max-1).replace(/[\uD800-\uDBFF]$/,''),at=cut.search(/\s\S*$/);return (at>max*.6?cut.slice(0,at):cut).trimEnd()+'…'};
// The focus note's first sentence ("Idea: …", 「想法：…。」), at most `focusMax` characters.
// A full stop inside a “quotation” does not end the sentence around it, but the next label does.
export const cardFocus=(text:string)=>{const plain=text.replace(/“[^”]*”/g,q=>'x'.repeat(q.length)),end=/^.{12,}?(?:[。！？]|[.!?](?=\s|$)|(?=\s*(?:素材|Elements)\s*[：:]))/su.exec(plain);return clip(text.slice(0,end?.[0].length),focusMax)};
export const cardPost=(text:string)=>clip(text,postMax);
// The note as the feed shows it: the first sentence without its "Idea:" / 「想法：」 label, which only the three-part form carries.
const ideaLabel=/^(?:想法|Idea)\s*[：:]\s*/;
export const cardNote=(text:string)=>{const note=cardFocus(text).replace(ideaLabel,'');return note.charAt(0).toUpperCase()+note.slice(1)};
// A creative video's notes come as "想法：… 素材：… 手法：…" in one paragraph (Chinese) or "Idea: … Elements: … Technique: …" (English).
// They are split into three labelled blocks only when all three labels appear in order with text after each; otherwise the text stays as it was.
export function noteBlocks(text:string,locale:string):{label:string;body:string}[]|null{const labels=locale==='zh'?['想法','素材','手法']:['Idea','Elements','Technique'];
 const hits=labels.map(label=>{for(const sep of ['：',': ']){const at=text.indexOf(label+sep);if(at>=0)return {label,at,start:at+label.length+sep.length}}return null});
 if(hits.some(h=>h===null))return null;const found=hits as {label:string;at:number;start:number}[];
 if(found.some((h,i)=>i>0&&h.at<=found[i-1].at))return null;
 const blocks=found.map((h,i)=>({label:h.label,body:text.slice(h.start,found[i+1]?found[i+1].at:undefined).trim()}));
 return blocks.every(b=>b.body)?blocks:null}
// A picture's alt text, from fields a card already has: "<name> — <kind of work>: <what the note says first>". `focus` is the text
// the page shows, already in its language.
export const altMax=125;
export const coverAlt=(item:{name:string;category:string;tag:string;kind?:string;official?:boolean},focus:string,locale:'zh'|'en')=>clip(`${item.name} — ${sectionById(sectionOf(item))!.work[locale]}${locale==='zh'?'：':': '}${cardNote(focus)}`,altMax);
