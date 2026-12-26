# Page-level SEO fixes, batch 1 (2026-12-27)

The owner approved this batch on 2026-12-27 after a spot check of the live site. This note records each item before and after. It does not claim any effect on ranking or traffic; nobody has measured that yet.

"Before" is master at `33ede94`. "After" is this branch. Both are production builds (`VERCEL_ENV=production`) read as static HTML, indexable pages only: 921 pages.

## 1. Alt text

| Page type | Pictures | Empty alt before | Empty alt after |
|---|---|---|---|
| Home, en and zh | 37 | 37 | 0 |
| `/browse/*`, en and zh | 93 | 93 | 0 |
| `/zh/collections` | 18 | 18 | 0 |
| `/zh/collections/*` | 470 | 470 | 0 |
| `/inspiration/*`, en | 161 | 0 (they repeated the source's own page title) | 0 |

```html
<!-- before, /inspiration/linear -->
<img … alt="Linear – The system for product development" lang="en">
<!-- after -->
<img … alt="Linear — Website design: The product is the hero: you see what it looks like without clicking.">
```

- The text is the name, the kind of work and the first sentence of our note, at most 125 characters. It comes from fields the card already has, so no text ships twice (`coverAlt` in `website/src/card-text.ts`).
- In grids the picture has `aria-hidden="true"`: the card is one link whose text already gives the name and the note, and a screen reader would otherwise read both twice. On the detail page the alt text is read normally.
- Logos and avatars keep `alt=""`, apart from the author pictures on Videos, which already named the author.
- A card whose media is a video has a `<video>` with a poster, and HTML gives `<video>` no alt. The detail player got an `aria-label` with the same text; the looping cards did not.
- The hand-written static HTML of the Chinese detail pages has no pictures; they appear, with alt text, once the script runs.
- The home feed is included. Its script cost is in the last section.

## 2. Sign-in dialog

```html
<!-- before, live /zh/browse/web, first headings -->
<h2 id="account-title">登录 Variant Design</h2> … <h1>网站与落地页灵感</h1>
<!-- after -->
<h1>网站与落地页灵感</h1>
```

The build used to render the closed dialog into every page. It is no longer in the static HTML; the browser adds it the first time someone asks to sign in, as it already did. A build without account keys never had the dialog, so the test renders the site with accounts on.

## 3. Structured data

| Pages | Before | After |
|---|---|---|
| Docs articles and guides | `Article`, author a person, no `dateModified`, no publisher | `Article` with author and publisher "Variant Design" and `dateModified`, plus `BreadcrumbList` |
| `compare-design-directions`, `frontend-design-in-codex` | same as above | the above plus `HowTo` |
| `/docs/install` | `HowTo`, `FAQPage` | the same plus `BreadcrumbList` |
| `/docs`, `/guides` | none | `CollectionPage` with an `ItemList` of what the page lists in that language |

The spot check said articles had no structured data. They had a bare `Article`; only the two index pages had none.

- `HowTo` is only on the two guides whose numbered sections are steps done in order. Other guides use numbers for a list of points, so they stay `Article` only.
- `dateModified` is the publish date, because no guide records a later edit. A guide can now carry `updatedAt`.

```json
{"@type":"Article","headline":"Motion rules for AI-generated interfaces","datePublished":"2026-11-09","dateModified":"2026-11-09","inLanguage":"en",
 "author":{"@type":"Organization","name":"Variant Design","url":"https://variantdesign.xyz/"},"publisher":{"@type":"Organization","name":"Variant Design","url":"https://variantdesign.xyz/"}}
```

`website/scripts/page-check.mjs` checks the required fields of every type the site emits, positions, list lengths and dates, and also items 1 and 2. The tests run it on the whole rendered site, and the build stops if an indexable page fails. These are our own rules; Google's Rich Results Test was not run.

## 4. Titles and descriptions

| Page | Before | After |
|---|---|---|
| `/zh/collections/dark-websites` | 深色网站设计灵感 — Variant Design | 31 个深色网站设计案例 — Variant Design |
| `/zh/collections/saas-pricing-page-examples` | SaaS 定价页怎么做：四种信息结构和六个真实案例 — Variant Design | 6 个 SaaS 定价页案例 — Variant Design |
| `/browse/web` | Website and landing page inspiration — Variant Design | Website and landing page inspiration (167) — Variant Design |
| `/inspiration/linear` | Linear — Website design inspiration — Variant Design | Linear — Website design inspiration and notes |
| `/docs` | Docs — Variant Design | How to design interfaces with AI: docs — Variant Design |
| `/docs/check-ai-generated-ui-before-you-ship` | How to check AI-generated UI before you ship: a three-layer design audit — Variant Design | How to check AI-generated UI before you ship |

- Length is counted as display width, where a Chinese character counts as two: 60 for titles, 155 for descriptions. Before, 369 pages of the types changed here had a longer title and 749 a longer description. After, none do.
- "— Variant Design" is dropped where it does not fit. A long reference name first loses "and notes", then "inspiration", and only then is cut with "…" (117 of 828 detail pages).
- Counts are what the page lists, checked against the rendered page in the tests.
- The browser sets the same titles as the static HTML, from the same code (`website/src/page-meta.ts`).
- Page headings did not change. `/docs/install` used to replace its description with its heading once the script ran; that is fixed.
- The English collection pages are still unreviewed drafts, so production does not publish them. Their titles ("24 dark website design examples") are ready for when it does.
- Unchanged: the home, `/collections`, `/about`, `/skills` and the other single pages.

## Script size

Gzipped scripts the home loads to render, measured in Chrome with `measure()` from `tests/perf-lab.mjs`. The limit is 120 KB.

| Build | en | zh |
|---|---|---|
| Production, accounts on, as deployed: after | 116.3 KB | 119.5 KB |
| Production, accounts off: before | 115.1 KB | 118.3 KB |

The two rows differ by the account code as well as by this change. Comparing the script files of two builds with accounts off, this change alone adds about 0.5 KB. The first version added 0.8 KB; the title and description rules now load only when a detail or section needs them. About 0.5 KB is left for zh, so the next addition to the home has to save something first.

## Found on the way

A link to a release on `/changelog` (the version pill's, for example) never scrolled to it once the script had replaced the static page. It went unnoticed while that release sat on the first screen; this batch's changelog entry pushed it below. The page now scrolls to the release itself.
