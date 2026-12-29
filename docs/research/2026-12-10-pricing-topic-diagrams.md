# Pricing topic: structure diagrams and a re-check (2026-12-10)

Follow-up to #454. The draft topic `/collections/saas-pricing-page-examples` used each entry's share image as its picture. None of the six showed a pricing layout: Linear's is a generic title card, Raycast's is its homepage card, Vercel's says "Scale your app, control your costs", Figma's is a "Figma Pricing" illustration, and Attio's and Notion's are default brand cards. The topic stays `draft`.

## Which picture is allowed

- RFC-008 §1 and §5: images come only from official embeds, author-licensed captures and analysis cards we draw. We do not take screenshots of third-party sites.
- `docs/design-system.md` → link previews: a site thumbnail is the site's own published og:image. We don't capture or record it ourselves.
- RFC-008 §6 (text cards): screening captures are used only for scoring and palette measurement, are deleted after the run, and are never committed or published.

So a self-hosted capture of the pricing pages is not allowed, and the og:images do not show pricing. Each example therefore gets **a schematic we draw** (`website/src/TopicDiagram.tsx`, data in `topics.ts` → `diagram`):

- Inline SVG in the site's own tokens, in the lazy collection chunk. It makes no request, adds no file and follows dark mode. The home bundle is unchanged (lab budget: home 124.1 KB).
- Prices are drawn as bars and features as lines. The only original words are plan names and short badges ("Most popular", "Recommended", "Popular") plus the toggle labels.
- A "示意图 / Diagram" tag sits on every picture. Every aria-label starts with 「我们画的…示意图」 / "Our diagram of…". A line under the Examples heading says these are our diagrams, not screenshots.
- The topic gate now refuses an example without a diagram and its description (`has no structure diagram`).

## How the pages were read

On 2026-12-10, headless Chrome (Playwright, 1440×900, en-US) opened each public pricing page. We read the page text, listed sticky and fixed elements after scrolling to the comparison table, and listed inputs and switches. Linear also got one row hover. The screenshots were viewed only to check the structure, stayed in the session scratchpad, and are not committed. Ego Lite was tried first. Raycast's page raised a local-network permission prompt there, so that browser space was closed and the read moved to Playwright.

## What changed in the table and notes

| Page | Before | Now |
|---|---|---|
| Linear | Hovering a row "shows a note" | The row brightens; rows with an ⓘ carry the note. New: the table is grouped (Core, Code…), and rows billed by usage say "Usage-based", with a "Full pricing details" link |
| Attio | Limits: not in our notes. Header "compresses into one line" | Cards give the extra-seat price ("Includes 1 seat. Add seats for $35/mo each."). The table lists records, credits and over-limit unit prices. The sticky header holds the billing switch plus each plan's name, price and button, and group headings stick too |
| Raycast | Table: not in our notes | Five columns (Free, Pro, Teams Free, Teams Pro, Enterprise). Cells that differ by sub-tier stack Pro / Plus / Max lines. No sticky header was observed. Yearly shows the struck-through price |
| Notion | "Two tinted groups"; use-when "personal organising versus teams and AI" | Each group has its own headline ("Essentials for staying organized." outlined, "The AI workspace for work that matters." grey). Plus is "for small teams and professionals", so the use-when line now says "essentials versus an AI workspace for businesses". Limits: Business states its Standard and Select AI credits, and there is a note on buying more credits |
| Figma | Seat rows, currency picker | Each seat row also states its AI credits. Only Professional has a Monthly / Annual switch; the others say "Billed annually". Product chips sit at the top of the page, and the table header is sticky |
| Vercel | "Three columns"; "Popular" | One joined frame with no billing switch, Enterprise "Custom", and Pro states $20 of included usage and has the only solid button. Rows pair Hobby's allowance with Pro's "Starting at $… per 1M" price. "Search feature…" in the sticky header was confirmed |

The comparison note now gives 2026-12-10 as the check date and says prices and wording change. The "笔记未记录 / Not in our notes" cells are gone, because every cell was observed this time.

## Not checked

- Phone layouts of the six pricing pages: every observation is at desktop width.
- Logged-in or regional variants. Notion and Figma showed JPY prices from this machine's region. The topic quotes only a few prices as examples of how limits are written: Attio's $35 extra seat and $240 per 1M records, and Vercel's $20 included usage and $0.50 per 1M requests.
- The library entries' own `focus` notes in `inspiration-data.ts` were not edited. A few of them (Notion's groups) are now less precise than the topic.
