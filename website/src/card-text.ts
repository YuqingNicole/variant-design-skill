// How much of a long text a grid card draws (2026-12-14, front-end review H3). A card shows two lines of the focus note and four
// of a post; the rest is for the detail. The home's cards chunk ships the text already cut (scripts/inspiration-split.mjs), and
// the grid cuts the full record the same way, so the prerendered page and the browser draw the same card. Both cuts are
// idempotent: cutting a cut text changes nothing.
export const focusMax=140,postMax=280;
// Cut at the last word boundary that fits, with an ellipsis; CJK text has no spaces, so it is cut at the character.
export const clip=(text:string,max:number)=>{if(text.length<=max)return text;const cut=text.slice(0,max-1).replace(/[\uD800-\uDBFF]$/,''),at=cut.search(/\s\S*$/);return (at>max*.6?cut.slice(0,at):cut).trimEnd()+'…'};
// The focus note's first sentence ("Idea: …", 「想法：…。」), at most `focusMax` characters.
export const cardFocus=(text:string)=>clip(/^.{12,}?(?:[。！？]|[.!?](?=\s|$))/su.exec(text)?.[0]??text,focusMax);
export const cardPost=(text:string)=>clip(text,postMax);
