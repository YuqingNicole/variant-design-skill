import type { Localized } from './i18n/localized';
import slots from './sponsor-slots.json';
// Paid placements (RFC-003 step 7): one place on the home feed and one in the cases grid. Until one is booked, the home shows its house
// card, which points to /sponsor, and the cases grid shows nothing. A booked placement is a record in sponsor-slots.json with the dates it runs; it is always
// labelled "Sponsored" and linked with rel="sponsored" (see the rules on /sponsor). It never changes which works or cases
// are listed or in what order, and it carries no reader data, so its picture is a file of ours, not one on the sponsor's server.
// `placement` says which place it books; a record without one is for the cases grid.
export type Placement = 'cases' | 'home';
export type SponsorSlot = { id: string; placement?: Placement; brand: string; title: Localized; text: Localized; url: string; from: string; until: string; image?: { src: string; width: number; height: number; alt: Localized } };
export const sponsorSlots = slots as SponsorSlot[];
// Dates are ISO days (UTC), `from` inclusive and `until` exclusive; the first running record for the place wins.
export const activeSponsorSlot = (placement: Placement = 'cases', day = new Date().toISOString().slice(0, 10), list = sponsorSlots) => list.find(s => (s.placement ?? 'cases') === placement && s.from <= day && day < s.until);
// A library entry can be sponsored too: `"sponsored": { "until": "2027-02-01" }` on its record (inspiration-data.ts; the day is ISO, UTC and
// exclusive, checked by scripts/sponsor-slots.test.mjs). Until that day its card is two columns wide in the feed and in collections and is
// labelled "Sponsored"; it keeps its place in the order. It is the only way a card may be larger than the others (owner, 2026-12-31). No
// entry has it now.
export type Sponsored = { sponsored?: { until: string } };
export const sponsoredNow = (item: object, day = new Date().toISOString().slice(0, 10)) => { const paid = (item as Sponsored).sponsored; return Boolean(paid && day < paid.until); };
