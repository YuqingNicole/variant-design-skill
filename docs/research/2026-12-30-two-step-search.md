# Search in two steps: names first, notes after (audit item M3)

2026-12-30, Chrome on one Mac. Lab figures, not what readers experience. Follows [one batch of cards per section, one file per reference](2026-12-30-one-batch-one-file.md) (M1 and M2).

## What changed

- **A small file answers first.** `search/names.json` holds names, makers, tags and section of every reference, plus the titles of articles, in the page's language. The site-wide search and the search inside a section both read it, and show results as soon as it is here.
- **Notes and articles come after, in the background.** One file of notes per section and one of articles, again in the page's language only. The other language's files are not requested unless the reader switches language.
- **What is on screen stays where it is.** Results from names keep their place and order. Results found only in notes go below them: in their section's group when it has nothing yet, otherwise in a part of their own marked "more". Typing again gives the usual ranking over everything.
- **Search inside a section no longer loads whole sections.** It finds the matches in the index and then asks for the batches of cards that hold them. A match whose card has not arrived keeps its place with an empty card.
- The files are in `/assets/library-<hash>/<language>/search/`, cached for good like the other library files. Articles are no longer part of the search dialog's script.

## Size of the index (gzip)

| | Before, both languages | After, Chinese | After, English |
|---|---|---|---|
| Needed for the first result | 287 KB index + 52 KB dialog | 33.3 KB names + 4.4 KB dialog | 23.4 KB names + 4.4 KB dialog |
| Loaded after it | nothing | 155 KB notes and articles | 88 KB notes and articles |

These are the files of a production build with 500 references. Production leaves out 110 English entries whose translation is still a draft; with them the English names are 33.1 KB. The target was about 36 KB.

## Phone figures

Method of the audit: 390 × 844, 150 ms, 1.6 Mbps, CPU slowed four times, a local HTTP/2 server with gzip, production builds, five interleaved runs, medians. Before is master at `11116a1`; after is this change on it. The documentation redesign (#572) was merged in afterwards and was not measured again. "KB" is the scripts and library files transferred since the reader tapped search, gzipped.

### Site-wide search, from the tap to the first work

| Page, query | First work | KB for the first work | KB in all |
|---|---|---|---|
| `/zh`, 深色 | 2.42 → 0.64 s | 375 → 64 | 375 → 220 |
| `/zh`, 定价 | 2.42 → 0.64 s | 375 → 64 | 375 → 220 |
| `/zh`, linear | 2.42 → 0.63 s | 375 → 64 | 375 → 220 |
| `/`, dark | 2.42 → 0.63 s | 375 → 55 | 375 → 142 |
| `/`, pricing | 2.42 → 0.63 s | 375 → 55 | 375 → 142 |
| `/`, linear | 2.41 → 0.63 s | 375 → 55 | 375 → 142 |

The runs of the two sides do not overlap (2.40 to 2.47 s against 0.62 to 0.74 s). The dialog itself opens at about 0.36 s instead of 0.74 s.

### Search inside a section, phone sheet

| Page, query | First result, from opening the sheet | First result, from submitting | Everything in place, from opening | KB for the first result | KB in all |
|---|---|---|---|---|---|
| `/zh/browse/design-motion`, 滚动 | 2.71 → 1.43 s | 1.61 → 0.31 s | 2.71 → 3.04 s | 287 → 91 | 287 → 250 |
| `/zh/browse/web`, 深色 | 1.95 → 1.24 s | 0.90 → 0.25 s | 1.95 → 2.50 s | 162 → 91 | 162 → 155 |
| `/browse/design-motion`, scroll | 1.37 → 1.19 s | 0.42 → 0.24 s | 2.70 → 2.09 s | 47 → 59 | 279 → 132 |
| `/browse/web`, dark | 1.24 → 1.18 s | 0.31 → 0.24 s | 1.88 → 2.31 s | 59 → 82 | 165 → 133 |
| `/browse/web`, linear | 1.20 → 1.27 s | 0.26 → 0.28 s | 1.92 → 1.86 s | 57 → 82 | 166 → 124 |

- **Chinese pages gain most**, 0.7 and 1.3 s. English pages could already show some results from the names of the cards they had, so their first result gains little or nothing.
- **In three of the five cases the last result arrives 0.3 to 0.55 s later than before**, because the notes and the cards now follow the names instead of coming as one file.
- On `/browse/design-motion` the first result is an empty card holding its place; the first real card is there at 1.39 s, against 1.37 s before.

### Page load

| Page | Ready before → after | Script before → after |
|---|---|---|
| `/` | 3.03 → 2.96 s | 117 → 117 KB |
| `/zh` | 3.54 → 3.29 s | 119 → 119 KB |
| `/browse/web` | 3.12 → 3.06 s | 115 → 115 KB |
| `/zh/browse/design-motion` | 2.91 → 3.11 s | 122 → 122 KB |
| `/inspiration/linear` | 2.77 → 2.66 s | 132 → 132 KB |
| `/docs` | 2.44 → 2.40 s | 95 → 95 KB |

Pages load the same script as before; no search file is requested until the reader goes for search. The differences in time are noise: the runs overlap on every page.

## What readers lose

- **Notes in the other language are no longer searched.** A Chinese word that appears only in a Chinese note finds nothing on an English page. Names, makers and tags still work in both: the tags are some 130 short words, so both languages of them stay in the small file.
- The search inside a section now also matches makers, style labels and the text of posts, so a word can find more there than it did.
- If the notes cannot be loaded, the results from names stay and the dialog offers to try again.

## Kept from growing back

- Unit tests hold the names file to 4.5 KB plus 0.0625 KB per reference (35.8 KB at 500), and notes with articles to 340 bytes per reference, for each language. The limits follow the size of the library so that weekly additions do not break them, while a new field would.
- Unit tests also fail if a file contains the other language's notes or an owner-only video.
- `tests/global-search.spec.mjs` holds the notes back and checks that works are listed without them, then lets them through and checks that no row moved, in both languages. It does the same for a section at 1440 and 390, and fails if a whole section or the other language is requested.
- `tests/landing.spec.mjs` fails if a page loads a search file by itself. The script budgets are unchanged.

## Not checked

Safari, Firefox, real phones, or the figures on the deployed site.
