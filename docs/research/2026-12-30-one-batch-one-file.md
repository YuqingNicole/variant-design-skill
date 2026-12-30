# One batch of cards per section, one file per reference (audit items M1 and M2)

2026-12-30, Chrome on one Mac. Lab figures, not what readers experience. Follows [the hydration change](2026-12-29-hydrate-prerendered.md) (M4), which made pages visible sooner but not usable sooner.

## What changed

- **M2.** Every section's page starts from its first screen of cards and a small summary (counts, types), as the home already did. The index, a light row per reference, comes with the reader's first interaction. Later cards come in batches of 30, by section, whichever scroll, sort or filter asked for them.
- **M1.** The build writes one JSON file per reference and language: the record in that language, the cards of "more like this", its neighbours in the home's feed and in its section's, and its collections. A reference's page and the sheet over a feed load only that file. A collection's page loads one file with its own works.
- The files are in `/assets/library-<hash>/`, named by their content, so they are cached for good like the scripts. There are 500 per language, about 2.1 KB (English) and 2.4 KB (Chinese) gzipped at the median and 4 KB at most. A batch of cards is about 6 to 7 KB.
- Sections are taken from `inspiration-sections.ts`; a new one needs no code here. The Official products tab (#570) landed during this work and needed none.

## Phone figures

Method of the audit: 390 × 844, 150 ms, 1.6 Mbps, CPU slowed four times, a local HTTP/2 server with gzip, five interleaved runs, medians. "Ready" is when the first render's listeners are in place (the bottom tab bar appears). Before is master at `7940233`; after is this change on it. "Script" is the scripts and library files transferred in the same runs, gzipped, up to 0.7 s after the page was ready.

| Page | Ready before → after | LCP before → after | FCP before → after | Script before → after |
|---|---|---|---|---|
| `/` | 3.43 → 2.90 s | 2.61 → 1.78 s | 2.32 → 1.68 s | 119 → 120 KB |
| `/zh` | 2.85 → 2.90 s | 1.83 → 1.77 s | 1.72 → 1.65 s | 120 → 121 KB |
| `/browse/web` | 4.10 → 2.99 s | 2.03 → 1.98 s | 1.43 → 1.58 s | 253 → 118 KB |
| `/browse/design-motion` | 4.45 → 2.78 s | 1.56 → 2.18 s | 1.46 → 1.76 s | 375 → 146 KB |
| `/zh/browse/design-motion` | 4.47 → 2.81 s | 1.64 → 1.79 s | 1.59 → 1.69 s | 375 → 124 KB |
| `/inspiration/linear` | 3.48 → 2.39 s | 1.40 → 1.42 s | 1.40 → 1.42 s | 278 → 134 KB |

- **Sections and reference pages respond 1.1 to 1.7 s sooner.** The five runs of the two sides do not overlap on any of these four pages. An earlier round on the previous master gave the same result (1.0 to 1.7 s).
- **The home did not change.** It already worked this way, and it gained 1.3 KB. The English home's better figures are noise: its earlier round read 3.21 → 3.21 s ready and 2.41 → 2.29 s LCP.
- **The later LCP on Design in motion was looked into and is not caused by the change.** It showed in both rounds, so the page was run ten more times on each side with its requests logged. The HTML of the two builds is the same but for file hashes, the picture had arrived at about 1.26 s on both, and the median LCP was 1.53 s before and 1.56 s after. Runs fall in two groups, about 1.5 s and 2.1 s or later, on both sides: Chrome either paints when the styles arrive or runs the script first. Five runs are too few to rank two builds on LCP here.
- English Design in motion transfers more than Chinese because its page starts the index (23 KB) by itself; most likely its shorter cards leave the end of the feed within reach.

## What it costs

- The first scroll near the end, filter or sort now waits for the index (about 23 KB) and a batch of cards, where a section used to have everything already.
- **A search inside the page still needs every note**, so it loads the whole sections it covers on first use, and says it is loading until they are here. A smaller search file is audit item M3 and is not part of this change.
- A deploy writes about 1,100 more files. A tab left open across a deploy can ask for a batch that is gone; it reloads once, as it does for a missing script.

## Checked

- Unit tests: every reference has a file in each language, no owner-only video has one, and what a file holds matches the whole library.
- `tests/hydration.spec.mjs`: no difference between the prerendered and the rendered page, signed out and as the owner.
- Script budgets in `tests/landing.spec.mjs` now cover every section that is built, both languages, and fail if a page loads a whole section, or more than one library file. They no longer grow with the library, except a collection's page.
- Not checked: Safari, Firefox, real phones, or the figures on the deployed site.
