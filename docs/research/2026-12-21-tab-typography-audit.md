# Tab typography audit (2026-12-21)

On 2026-12-21 the owner asked: "不同 tab 页面字体大小同步更新一下". The same kind of text looked different from one tab page to the next. This audit measured every tab page, picked one value per role, and moved each role onto shared tokens. The change is on branch `codex/tab-typography`.

## Method

- **Build.** A local production build (`npm run build --prefix website`) served by `website/server.mjs`. Base: `origin/master` at f4fe7a5.
- **Browser.** Playwright with system Chrome. Viewports 1440×900 and 390×844, light mode. Each page loaded, then 1.2 s wait.
- **Tabs.** Inspiration (`/`) and its section tabs (Web, Interface, Design in motion), Videos, Collections, Skills, Docs, Guides, Submit, Lab and Cases. Each was measured in English and in Chinese (`/zh…`).
  - Cases is hidden in production builds but shown locally and on dev.
  - The Lab has no Chinese page: `/zh/lab` is a 404, so its zh rows measure the not-found page. Ignore them.
- **Measure.** For each role, the probe takes the first visible element matching that role's selectors and reads its computed `font-size`/`line-height` ratio and weight. Cells read `size/line-height weight`. The probe script is kept with the contact sheet, not in the repo.
- **Roles.**
  - **page title:** `.insp-title h1`, `.content-hero h1`. The 96 px tagline on Inspiration and its section tabs is a separate role (the home tagline, design-system §3), so it is not compared with the 48 px page titles.
  - **hero intro:** the line under the title.
  - **header tab:** `.site-nav-links a`, or the bottom tab bar on phones. Weight is left out because it only marks the current tab.
  - **filter chip:** category and type pills.
  - **card title**, **card meta**, **card note:** feed, collection, library, docs and guide list entries.
  - **section heading:** `h2`.
  - **body text:** reading column.
  - **fine print:** rights line and counts.
  - **closing heading:** `.content-closing h2` or the footer `.site-footer-cta h2`.
  - **footer link.**
- **Reference value.** For each role, the reference is the Inspiration (home) tab's value. Where the home tab has no such text, it is the most common value. **Bold ⚠** marks a cell that differs from the reference at that width and language.
- **Exclusions.**
  - On Skills, the probe's "card title" is the skill's section `h2`, and on Submit it is a fieldset legend. Both are compared as section headings.
  - On Docs and Guides, "section heading" hit the list-entry titles again.
  - The Skills "card meta" is a mono version tag.
  - These cells are shown as —.

## What differed (before)

### en, 1440px

| Tab | page title | hero intro | header tab | filter chip | card title | card meta | card note | section heading | body text | fine print | closing heading | footer link |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Inspiration (`/`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Web (`/browse/web`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Interface (`/browse/interface`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Design in motion (`/browse/design-motion`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Videos (`/browse/videos`) | 48/1.08 200 | — | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | **13/1.65 400** ⚠ | 48/1.10 200 | 16/1.50 400 |
| Collections (`/collections`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | — | 24/1.20 400 | 13/1.65 400 | — | 32/1.30 200 | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |
| Skills (`/skills`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | — | — | — | 16/1.65 400 | **48/1.08 200** ⚠ | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |
| Docs (`/docs`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | — | **24/1.25 400** ⚠ | **12/1.65 400** ⚠ | **14/1.70 400** ⚠ | — | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |
| Guides (`/guides`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | — | **24/1.30 400** ⚠ | — | 16/1.65 400 | — | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |
| Submit (`/submit`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | — | — | — | — | **48/1.10 200** ⚠ | 16/1.80 400 | 13/1.60 400 | **48/1.30 200** ⚠ | 16/1.50 400 |
| Lab (`/lab`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | — | 24/1.20 400 | — | **16/1.60 400** ⚠ | — | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |
| Cases (`/cases`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | **14/1.65 400** ⚠ | 24/1.20 400 | 13/1.65 400 | **16/1.60 400** ⚠ | — | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |

### en, 390px

| Tab | page title | hero intro | header tab | filter chip | card title | card meta | card note | section heading | body text | fine print | closing heading | footer link |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Inspiration (`/`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Web (`/browse/web`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Interface (`/browse/interface`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Design in motion (`/browse/design-motion`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Videos (`/browse/videos`) | 32/1.12 200 | — | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | **14/1.65 400** ⚠ | 32/1.10 200 | 16/1.50 400 |
| Collections (`/collections`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | — | **17/1.20 400** ⚠ | **12/1.65 400** ⚠ | — | 32/1.30 200 | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |
| Skills (`/skills`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | — | — | — | 16/1.65 400 | **32/1.12 200** ⚠ | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |
| Docs (`/docs`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | — | **24/1.25 400** ⚠ | **12/1.65 400** ⚠ | **14/1.70 400** ⚠ | — | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |
| Guides (`/guides`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | — | **24/1.30 400** ⚠ | — | 16/1.65 400 | — | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |
| Submit (`/submit`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | — | — | — | — | **32/1.10 200** ⚠ | 16/1.80 400 | **13/1.60 400** ⚠ | **32/1.30 200** ⚠ | 16/1.50 400 |
| Lab (`/lab`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | — | **17/1.20 400** ⚠ | — | **16/1.60 400** ⚠ | — | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |
| Cases (`/cases`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | **14/1.65 400** ⚠ | **17/1.20 400** ⚠ | **13/1.65 400** ⚠ | **16/1.60 400** ⚠ | — | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |

### zh, 1440px

| Tab | page title | hero intro | header tab | filter chip | card title | card meta | card note | section heading | body text | fine print | closing heading | footer link |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Inspiration (`/`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Web (`/browse/web`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Interface (`/browse/interface`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Design in motion (`/browse/design-motion`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Videos (`/browse/videos`) | 48/1.08 200 | — | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | **13/1.65 400** ⚠ | 48/1.10 200 | 16/1.50 400 |
| Collections (`/collections`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | — | 24/1.20 400 | 13/1.65 400 | — | 32/1.30 200 | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |
| Skills (`/skills`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | — | — | — | 16/1.65 400 | **48/1.08 200** ⚠ | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |
| Docs (`/docs`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | — | **24/1.25 400** ⚠ | **12/1.65 400** ⚠ | **14/1.70 400** ⚠ | — | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |
| Guides (`/guides`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | — | **24/1.30 400** ⚠ | — | 16/1.65 400 | — | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |
| Submit (`/submit`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | — | — | — | — | **48/1.10 200** ⚠ | 16/1.80 400 | 13/1.60 400 | **48/1.30 200** ⚠ | 16/1.50 400 |
| Lab (`/lab`) | 48/1.08 200 | **16/1.65 400** ⚠ | 16/1.65 | — | — | — | — | — | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |
| Cases (`/cases`) | 48/1.08 200 | **16/1.75 400** ⚠ | 16/1.65 | **14/1.65 400** ⚠ | 24/1.20 400 | 13/1.65 400 | **16/1.60 400** ⚠ | — | — | — | **48/1.30 200** ⚠ | 16/1.50 400 |

### zh, 390px

| Tab | page title | hero intro | header tab | filter chip | card title | card meta | card note | section heading | body text | fine print | closing heading | footer link |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Inspiration (`/`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Web (`/browse/web`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Interface (`/browse/interface`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Design in motion (`/browse/design-motion`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Videos (`/browse/videos`) | 32/1.12 200 | — | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | **14/1.65 400** ⚠ | 32/1.10 200 | 16/1.50 400 |
| Collections (`/collections`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | — | **17/1.20 400** ⚠ | **12/1.65 400** ⚠ | — | 32/1.30 200 | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |
| Skills (`/skills`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | — | — | — | 16/1.65 400 | **32/1.12 200** ⚠ | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |
| Docs (`/docs`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | — | **24/1.25 400** ⚠ | **12/1.65 400** ⚠ | **14/1.70 400** ⚠ | — | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |
| Guides (`/guides`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | — | **24/1.30 400** ⚠ | — | 16/1.65 400 | — | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |
| Submit (`/submit`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | — | — | — | — | **32/1.10 200** ⚠ | 16/1.80 400 | **13/1.60 400** ⚠ | **32/1.30 200** ⚠ | 16/1.50 400 |
| Lab (`/lab`) | 32/1.12 200 | **16/1.65 400** ⚠ | 13/1.65 | — | — | — | — | — | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |
| Cases (`/cases`) | 32/1.12 200 | **15/1.75 400** ⚠ | 13/1.65 | **14/1.65 400** ⚠ | **17/1.20 400** ⚠ | **13/1.65 400** ⚠ | **16/1.60 400** ⚠ | — | — | — | **32/1.30 200** ⚠ | 16/1.50 400 |

### Summary of the differences

| Role | Where it differed | Before | Reference | After |
|---|---|---|---|---|
| Closing heading | Every tab except Inspiration, its sections and Videos (footer `.site-footer-cta h2`) | 48/1.3 (390: 32/1.3) | 48/1.1 (32/1.1), home `.content-closing h2` | 48/1.1 (32/1.1) |
| Hero intro | Collections, Skills, Docs, Guides, Submit, Lab, Cases (`.content-hero p`) | 16/1.75; 390: 15/1.75 | 16/1.7; 390: 16/1.6 (home `.insp-title p`) | same as reference |
| Section heading | Collections `.collection-topics h2` | 32/1.3 (390: 32/1.3) | 48/1.1 (32/1.1) | 48/1.1 (32/1.1) |
| Section heading | Skills `.skills-entry h2` (also the Lab/Cases detail `.library-run h2`, `.library-related h2`) | 48/1.08; 390: 32/1.12 | 48/1.1; 390: 32/1.1 | same as reference |
| Card title | Docs (`.docs-hub article h2`), Guides (`.guide-list h2`) | 24/1.25 and 24/1.3; 390: unchanged 24 | 24/1.2; 390: 17/1.25 (home feed card) | same as reference |
| Card title | Collections, Lab, Cases at 390 | 17/1.2 | 17/1.25 | 17/1.25 |
| Card meta | Docs (`.docs-hub article small`) | 12 | 13 (390: 12) | 13 (390: 12) |
| Card meta | Cases at 390 (`.library-card-meta`) | 13 | 12 | 12 |
| Card note | Docs (`.docs-hub article p`) | 14/1.7 | 16/1.65 (most common: Guides, Skills) | 16/1.65 |
| Card note | Lab, Cases (`.library-card-summary`), Collections card description (`.collection-title`; 16/1.5, 390: 14/1.5) | 16/1.6 | 16/1.65 | 16/1.65 |
| Filter chip | Cases (`.content-filters a`) | 14 | 16 | 16 |
| Fine print | Videos result count at 390 | 14 | 13 | 13 |

Unchanged on purpose:

- **Page titles.** The 96 px tagline belongs to the Inspiration tab and its sections. Every other tab uses the 48 px title (32 px on phones). The two were already consistent within their role.
- **Long-form body.** The Submit reading column (16/1.8) is the only body text of its kind, so it has nothing to differ from.
- **Footer.** The footer was already identical everywhere.

zh and en use the same values. No role needed its own Chinese line-height: the home already runs Chinese at the reference values.

## Fix

The roles now read shared tokens, defined once in `website/src/site-system.css` next to the paper colours. They switch to phone values at 650 px in the same place:

- `--type-section-size` / `--type-section-lh`
- `--type-card-title-size` / `--type-card-title-lh`
- `--type-meta-size`
- `--type-note-lh`
- `--type-intro-lh`

These style sheets now reference the tokens, and the per-page phone overrides they replace are deleted:

- `inspiration.css`
- `collections.css`
- `library.css`
- `content-pages.css`
- `videos.css`

The footer closing heading had been 1.3 on every content page. The cause: `.content-page :is(h1,h2,h3){line-height:1.3}` is in the `page` cascade layer, so it beat the footer rule in the `site` layer. One rule in `content-pages.css` now gives it the section line-height. The token table is in `docs/design-system.md` §3.

## After

### en, 1440px

| Tab | page title | hero intro | header tab | filter chip | card title | card meta | card note | section heading | body text | fine print | closing heading | footer link |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Inspiration (`/`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Web (`/browse/web`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Interface (`/browse/interface`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Design in motion (`/browse/design-motion`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Videos (`/browse/videos`) | 48/1.08 200 | — | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | **13/1.65 400** ⚠ | 48/1.10 200 | 16/1.50 400 |
| Collections (`/collections`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | — | 24/1.20 400 | 13/1.65 400 | — | 48/1.10 200 | — | — | 48/1.10 200 | 16/1.50 400 |
| Skills (`/skills`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | — | — | — | 16/1.65 400 | 48/1.10 200 | — | — | 48/1.10 200 | 16/1.50 400 |
| Docs (`/docs`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | — | 24/1.20 400 | 13/1.65 400 | 16/1.65 400 | — | — | — | 48/1.10 200 | 16/1.50 400 |
| Guides (`/guides`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | — | 24/1.20 400 | — | 16/1.65 400 | — | — | — | 48/1.10 200 | 16/1.50 400 |
| Submit (`/submit`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | — | — | — | — | 48/1.10 200 | 16/1.80 400 | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Lab (`/lab`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | — | 24/1.20 400 | — | 16/1.65 400 | — | — | — | 48/1.10 200 | 16/1.50 400 |
| Cases (`/cases`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | 16/1.65 400 | — | — | — | 48/1.10 200 | 16/1.50 400 |

### en, 390px

| Tab | page title | hero intro | header tab | filter chip | card title | card meta | card note | section heading | body text | fine print | closing heading | footer link |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Inspiration (`/`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Web (`/browse/web`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Interface (`/browse/interface`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Design in motion (`/browse/design-motion`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Videos (`/browse/videos`) | 32/1.12 200 | — | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Collections (`/collections`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | — | 17/1.25 400 | **12/1.65 400** ⚠ | — | 32/1.10 200 | — | — | 32/1.10 200 | 16/1.50 400 |
| Skills (`/skills`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | — | — | — | 16/1.65 400 | 32/1.10 200 | — | — | 32/1.10 200 | 16/1.50 400 |
| Docs (`/docs`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | — | 17/1.25 400 | **12/1.65 400** ⚠ | 16/1.65 400 | — | — | — | 32/1.10 200 | 16/1.50 400 |
| Guides (`/guides`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | — | 17/1.25 400 | — | 16/1.65 400 | — | — | — | 32/1.10 200 | 16/1.50 400 |
| Submit (`/submit`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | — | — | — | — | 32/1.10 200 | 16/1.80 400 | **13/1.60 400** ⚠ | 32/1.10 200 | 16/1.50 400 |
| Lab (`/lab`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | — | 17/1.25 400 | — | 16/1.65 400 | — | — | — | 32/1.10 200 | 16/1.50 400 |
| Cases (`/cases`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | **12/1.65 400** ⚠ | 16/1.65 400 | — | — | — | 32/1.10 200 | 16/1.50 400 |

### zh, 1440px

| Tab | page title | hero intro | header tab | filter chip | card title | card meta | card note | section heading | body text | fine print | closing heading | footer link |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Inspiration (`/`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Web (`/browse/web`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Interface (`/browse/interface`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Design in motion (`/browse/design-motion`) | 96/1.02 200 (tagline) | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Videos (`/browse/videos`) | 48/1.08 200 | — | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | — | — | — | **13/1.65 400** ⚠ | 48/1.10 200 | 16/1.50 400 |
| Collections (`/collections`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | — | 24/1.20 400 | 13/1.65 400 | — | 48/1.10 200 | — | — | 48/1.10 200 | 16/1.50 400 |
| Skills (`/skills`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | — | — | — | 16/1.65 400 | 48/1.10 200 | — | — | 48/1.10 200 | 16/1.50 400 |
| Docs (`/docs`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | — | 24/1.20 400 | 13/1.65 400 | 16/1.65 400 | — | — | — | 48/1.10 200 | 16/1.50 400 |
| Guides (`/guides`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | — | 24/1.20 400 | — | 16/1.65 400 | — | — | — | 48/1.10 200 | 16/1.50 400 |
| Submit (`/submit`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | — | — | — | — | 48/1.10 200 | 16/1.80 400 | 13/1.60 400 | 48/1.10 200 | 16/1.50 400 |
| Lab (`/lab`) | 48/1.08 200 | **16/1.65 400** ⚠ | 16/1.65 | — | — | — | — | — | — | — | 48/1.10 200 | 16/1.50 400 |
| Cases (`/cases`) | 48/1.08 200 | 16/1.70 400 | 16/1.65 | 16/1.65 400 | 24/1.20 400 | 13/1.65 400 | 16/1.65 400 | — | — | — | 48/1.10 200 | 16/1.50 400 |

### zh, 390px

| Tab | page title | hero intro | header tab | filter chip | card title | card meta | card note | section heading | body text | fine print | closing heading | footer link |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Inspiration (`/`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Web (`/browse/web`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Interface (`/browse/interface`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Design in motion (`/browse/design-motion`) | 44/1.08 200 (tagline) | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Videos (`/browse/videos`) | 32/1.12 200 | — | 13/1.65 | 16/1.65 400 | 17/1.25 400 | 12/1.67 400 | — | — | — | 13/1.65 400 | 32/1.10 200 | 16/1.50 400 |
| Collections (`/collections`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | — | 17/1.25 400 | **12/1.65 400** ⚠ | — | 32/1.10 200 | — | — | 32/1.10 200 | 16/1.50 400 |
| Skills (`/skills`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | — | — | — | 16/1.65 400 | 32/1.10 200 | — | — | 32/1.10 200 | 16/1.50 400 |
| Docs (`/docs`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | — | 17/1.25 400 | **12/1.65 400** ⚠ | 16/1.65 400 | — | — | — | 32/1.10 200 | 16/1.50 400 |
| Guides (`/guides`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | — | 17/1.25 400 | — | 16/1.65 400 | — | — | — | 32/1.10 200 | 16/1.50 400 |
| Submit (`/submit`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | — | — | — | — | 32/1.10 200 | 16/1.80 400 | **13/1.60 400** ⚠ | 32/1.10 200 | 16/1.50 400 |
| Lab (`/lab`) | 32/1.12 200 | **16/1.65 400** ⚠ | 13/1.65 | — | — | — | — | — | — | — | 32/1.10 200 | 16/1.50 400 |
| Cases (`/cases`) | 32/1.12 200 | 16/1.60 400 | 13/1.65 | 16/1.65 400 | 17/1.25 400 | **12/1.65 400** ⚠ | 16/1.65 400 | — | — | — | 32/1.10 200 | 16/1.50 400 |

Remaining ⚠ cells are sub-pixel:

- The home feed meta at 390 has a fixed 20 px line box (1.67). The other tabs are at 1.65.
- The single-line count and rights text differ between 1.6 and 1.65.
- The zh Lab rows are the 404 page.

## Checks

Before and after screenshots of every tab (1440 and 390, en and zh; top of the page, first list, closing heading) are in a contact sheet outside the repo. Its path is given in the PR.
