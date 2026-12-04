# Product-UI rubric and re-score (2026-12-04)

Owner request, 2026-12-04 (approved in advance): functional product pages scored low on the design rubric's concept and originality (mostly 2/5). The library re-score of 2026-12-03 (`2026-12-03-library-scores.md`) put Linear, Figma, Attio and Raycast pricing at 26–29, Linear · Projects at 26, Notion · First page at 21 and Screen Studio at 29. Hand curation had scored them 35–42. The originality and concept floors put several of them in the reject band. These pages are valuable for clarity, hierarchy, interaction craft and patterns done exceptionally well, not for novelty.

## What changed

- `website/scripts/screening-rubric.mjs` adds `RUBRICS.product`: clarity and hierarchy ×2, craft and detail ×2, interaction and usability ×2, consistency ×1, learnability ×1, originality ×1. Max 45, accept ≥ 34, review 27–33, reject < 27, the same as design, so library percentages compare. The floors are clarity ≥ 3 and craft ≥ 3; originality has no floor. The vetoes are the design vetoes. `PRODUCT_INPUT` tells the model that a layout usual for its type is no fault, that a familiar layout done exceptionally well scores originality 3, and that a product's own pricing, feature, changelog or docs page is not `promo`.
- `rubricFor(entry, facets)` picks the rubric for a library entry. Product covers the interface section (category product or flow), a site's functional page (tag Pricing or Changelog, or page type pricing, changelog, docs, settings or dashboard) and a UI detail. A UI detail is an Interaction post whose facets name a UI control (not only card, gallery, carousel or map) and that is not 3D, motion graphics, a rendered-3D style, a homepage or an about section. Everything else stays on design.
- `CALIBRATION.product` has eight items. Four are owner-kept pages: Linear Pricing 37, Linear · Projects 36, Screen Studio 39 and Raycast Pricing 39. Two are owner-accepted UI details: jeetnirnejak's date range picker 36 and samselikoff's spinner 34. Two are owner-rejected UI details: the download-to-progress button 26 and the nurse-station sidebar 26. Totals are the hand-curation scores; the split across dimensions is ours.
- `benchmark.json` now holds 154 items. The 13 UI-details review-band decisions were moved to the product rubric. Added: the 13 pages of #389, plus Linear · Projects and Notion · First page, as confirmed accepts (`owner 2026-12-04 (keep product UI)`), and the 15 published UI details of #402 as draft accepts. `benchmark.mjs` and `threads-publish.mjs buildPrompt` accept the product rubric. Weekly gallery sites are homepages and stay on design.
- `library-rank.mjs` reads the record through `scoreRecords`. The Curated order (#409) is still the percentage of the maximum as a percentile within the section. A test checks that every product-UI entry is ranked on a product-rubric record.

## How the re-score was run

- 72 published entries that `rubricFor` sends to the product rubric (Videos tab excluded). They were scored one at a time with `claude -p`, and `weekly-guard.mjs waitForMemory` ran before each entry. The guard paused twice while swap sat at the 12 GB line, then the run continued. No entry failed.
- Sites (23) had a fresh `site-capture.mjs` capture (three 1280×800 screens) and the `threads-publish.mjs` prompt on the product rubric. X posts (49) had a 6-frame contact sheet from the `x-media.json` video plus the post text from oEmbed. The previous run used a 12-frame sheet. Each prompt says the entry is already published and is being re-scored, and card notes were not asked for.
- Records replace `libraryScore` on the entry's inbox rows, or the entry in `library-scores.json`. The design record that counted before is kept as `previous` (rubric, band, total, vetoes, by). `by` is `product-UI re-score 2026-12-04 (product rubric)`.
- Each entry got one model reading, as in a weekly run, and a single score has a few points of noise. Linear · Projects, a calibration item at 36, scored 33 in this run.

## Results

All 72 were scored. While the run was going, #411 (owner takedown of entries below the bar, revised to keep product UI) merged and removed six of them: the three `promo` vetoes (Reframe, Mainframe, the Grok deck, vetoed again here), Action wheel (review 28), Resize handle (review 28) and the design-documentation canvas (review 27). Their records were not written. The counts below cover the 66 that are still published.

| | accept | review | reject on score | veto | unscored |
|---|---|---|---|---|---|
| before (design rubric) | 24 | 14 | 11 | 0 | 17 |
| now (product rubric) | 32 | 31 | 2 | 1 | 0 |

By kind, now: pricing 5 accept and 1 review (Figma 33); changelog 1 accept (Linear 40); interface section 5 accept, 10 review and 1 reject; UI details 21 accept, 20 review, 1 reject and 1 veto.

Moves: unscored → accept 13, unscored → review 4, reject → accept 5, reject → review 5, reject → reject 1, review → accept 6, review → review 8, accept → accept 8, accept → review 14, accept → reject 1, accept → veto 1.

- **What the change fixed.** No pricing page is in the reject band now. Linear 27 → 37, Raycast 29 → 37, Attio 26 → 34, Vercel 32 → 39, Notion 32 → 37, Figma 31 → 33. Screen Studio went 29 → 39 and Plausible 23 → 34. The 17 UI details that had no score (#402 and its review band) are all scored: 13 accept and 4 review.
- **What scored lower.** 14 entries accepted on the design rubric are in review on the product rubric. Eleven are expressive UI details whose design score came from concept and originality (Buttons with feelings, Effort slider and Effort dial, Dachshund password meter, Vibe selector, Ramp login). Their interaction and learnability scored 2–3. Flighty, Raycast for iOS and Cosmos are homepage-style product pages that dropped from 34–36 to 32. These are honest product-rubric readings, not errors, but the owner may prefer to keep expressive UI details on the design rubric. That would need a narrower `rubricFor`.
- **Probably wrong, check by hand.**
  - `x-yanliudesign-611902` (Peel. Cut. Uncover.) was rejected at 27 on the clarity floor. The model called it "an interactive collage toy, not a product screen". `rubricFor` picked it because its facets list a button. It belongs on the design rubric, where it was 35.
  - `x-sumitxbravo-781327` (garden onboarding, 39 on design) got a `promo` veto because the post ends "Available now! 👇". Earlier readings did not veto it.
  - `first-page` (Notion · First page) was rejected at 25 even on the product rubric (interaction 2, learnability 2: "a standard help-article layout"), although the owner kept it.
- Nothing was removed: scores are data for the owner. In the Curated order the 66 entries now rank on these scores, as a percentile within their section.

## Every entry

| id | title | kind | design (before) | product (now) | weakest |
|---|---|---|---|---|---|
| `figma` | Figma Design | interface | review 31 | review 32 | interaction 3, learnability 3 |
| `framer` | Framer | interface | reject 28 | review 32 | interaction 3, learnability 3 |
| `wiki` | Notion Wikis | interface | review 31 | review 32 | interaction 3, learnability 3 |
| `obsidian` | Obsidian | interface | reject 29 | review 29 | interaction 2, originality 2 |
| `linear-features` | Linear Features | interface | accept 38 | accept 34 | interaction 3, learnability 3 |
| `asana` | Asana | interface | reject 25 | review 28 | interaction 2, learnability 2 |
| `posthog` | PostHog Analytics | interface | accept 35 | accept 38 | clarity 4, craft 4 |
| `plausible` | Plausible | interface | reject 23 | accept 34 | interaction 3, consistency 3 |
| `first-page` | Notion · First page | interface | reject 21 | reject 25 | interaction 2, learnability 2 |
| `new-project` | Linear · Projects | interface | reject 26 | review 33 | originality 2, interaction 3 |
| `x-keviduk-256843` | Controls that morph | ui-detail | accept 37 | accept 36 | originality 3, clarity 4 |
| `x-val_soonafter-171837` | Liquid button | ui-detail | review 33 | review 27 | interaction 2, learnability 2 |
| `x-kushsolitary-495682` | Look-away orb | ui-detail | accept 34 | review 30 | clarity 3, interaction 3 |
| `x-michaelfilipiuk-855524` | Sidebar cleanup | ui-detail | accept 35 | review 33 | interaction 3, originality 3 |
| `x-aleksksaa-344552` | Buttons with feelings | ui-detail | accept 37 | review 33 | interaction 3, learnability 3 |
| `x-24qwapp-741468` | Core Pack widgets | ui-detail | review 32 | review 27 | learnability 2, clarity 3 |
| `x-heysatya_-378573` | Step tracker | ui-detail | review 31 | review 29 | originality 2, craft 3 |
| `x-raminnasibov-596460` | Dachshund password meter | ui-detail | accept 36 | review 30 | craft 3, interaction 3 |
| `x-hollysem-170792` | Plasma add money | ui-detail | accept 36 | review 33 | interaction 3, originality 3 |
| `x-vanjek-116634` | Vibe selector | ui-detail | accept 35 | review 27 | interaction 2, learnability 2 |
| `x-ozzyxs1a-389677` | Effort slider | ui-detail | accept 36 | review 33 | interaction 3, learnability 3 |
| `x-jh3yy-626150` | Effort dial | ui-detail | accept 36 | review 33 | interaction 3, learnability 3 |
| `x-emilkowalski-406396160540738` | /gestures skill: drag, momentum and rubber bandi | ui-detail | accept 35 | accept 38 | originality 3, clarity 4 |
| `x-pontusab-141433` | Ramp login screen | ui-detail | accept 34 | review 28 | interaction 2, learnability 2 |
| `x-kaolti-471067` | Liquid stepper | ui-detail | accept 35 | review 32 | clarity 3, consistency 3 |
| `x-nicforey-535604` | Rare disease cluster explorer | ui-detail | accept 35 | review 33 | clarity 3, learnability 3 |
| `x-raphaelsalaja-775318` | Genie minimise for the web | ui-detail | accept 35 | accept 34 | originality 2, clarity 4 |
| `x-nomandsign-484770` | AI spreadsheet fill | ui-detail | review 32 | accept 35 | originality 3, clarity 4 |
| `x-alexabraham-625417` | Stock ticker card | ui-detail | review 32 | accept 35 | originality 3, clarity 4 |
| `x-jakubkrehel-379386` | Interfere charts | ui-detail | review 32 | accept 35 | originality 3, clarity 4 |
| `x-specials3241-701099` | Bartending game menus | ui-detail | accept 35 | accept 36 | learnability 3, clarity 4 |
| `x-raphaelschaad-757747` | Cron mobile onboarding | ui-detail | review 31 | review 32 | interaction 3, learnability 3 |
| `x-steveruizok-959007` | Question-and-answer card graph for reading a com | ui-detail | accept 36 | accept 36 | clarity 4, craft 4 |
| `linear-insights` | Linear Insights | interface | review 31 | review 31 | originality 2, interaction 3 |
| `things` | Things | interface | accept 35 | accept 37 | interaction 3, originality 3 |
| `flighty` | Flighty | interface | accept 34 | review 32 | interaction 3, learnability 3 |
| `raycast-ios` | Raycast for iOS | interface | accept 36 | review 32 | interaction 3, learnability 3 |
| `linear-changelog` | Linear Changelog | changelog | review 33 | accept 40 | originality 3, interaction 4 |
| `screen-studio` | Screen Studio | interface | reject 29 | accept 39 | originality 3, interaction 4 |
| `cosmos` | Cosmos | interface | accept 34 | review 32 | interaction 3, learnability 3 |
| `linear-pricing` | Linear Pricing | pricing | reject 27 | accept 37 | originality 2, learnability 3 |
| `raycast-pricing` | Raycast Pricing | pricing | reject 29 | accept 37 | originality 3, clarity 4 |
| `vercel-pricing` | Vercel Pricing | pricing | review 32 | accept 39 | originality 3, interaction 4 |
| `figma-pricing` | Figma Pricing | pricing | reject 27 | review 33 | interaction 3, originality 3 |
| `attio-pricing` | Attio Pricing | pricing | reject 26 | accept 34 | originality 2, clarity 4 |
| `notion-pricing` | Notion Pricing | pricing | review 32 | accept 37 | originality 3, craft 4 |
| `x-yanliudesign-611902` | Peel. Cut. Uncover.: a die-cut collage made in C | ui-detail | accept 35 | reject 27 | clarity 2, learnability 2 |
| `x-soontiago-287739` | A designer portfolio rebuilt as the iOS App Stor | ui-detail | review 33 | review 30 | learnability 2, originality 2 |
| `x-pacocoursey-323202` | Components that draw their own placeholder | ui-detail | unscored | accept 38 | clarity 4, craft 4 |
| `x-jordienr-983854` | Type a number, get a time range | ui-detail | unscored | accept 36 | originality 3, clarity 4 |
| `x-nonzeroexitcode-976190` | Hover that keeps up while you scroll | ui-detail | unscored | accept 35 | originality 3, clarity 4 |
| `x-mitchellh-112947` | A lock cursor at the password prompt | ui-detail | unscored | review 33 | craft 3, consistency 3 |
| `x-shadcn-330858` | A command menu that says what Enter does | ui-detail | unscored | accept 35 | originality 3, clarity 4 |
| `x-flornkm-503257` | Avatar upload that removes the background | ui-detail | unscored | accept 35 | originality 3, clarity 4 |
| `x-dev_ya-738364` | A code input from typo to verified | ui-detail | unscored | accept 39 | originality 3, craft 4 |
| `x-obsdmd-239950` | Markdown Gamepad | ui-detail | unscored | accept 38 | clarity 4, craft 4 |
| `x-0xnichy-651948` | Show the first frame before it moves | ui-detail | unscored | review 33 | originality 2, consistency 3 |
| `x-kvnkld-109241` | An empty state that previews its agents | ui-detail | unscored | review 31 | originality 2, interaction 3 |
| `x-mbarvian-333605` | NumberFlow | ui-detail | unscored | accept 42 | clarity 4, originality 4 |
| `x-colmtuite-373562` | A switch whose colour travels with the thumb | ui-detail | unscored | accept 35 | consistency 3, originality 3 |
| `x-maybepratikk-033684` | A tooltip that flips when there is no room | ui-detail | unscored | accept 36 | originality 3, clarity 4 |
| `x-nicolvsmvrx-483644` | Notifications that stretch like gum | ui-detail | unscored | review 32 | interaction 3, learnability 3 |
| `x-sebjvidal-512197` | A tint picker that previews the app | ui-detail | unscored | accept 36 | clarity 4, craft 4 |
| `x-jeetnirnejak-591984` | Date range picker on a spring | ui-detail | unscored | accept 36 | consistency 3, originality 3 |
| `x-samselikoff-101208` | One spinner for buttons, inputs and text | ui-detail | unscored | accept 34 | originality 2, clarity 4 |
| `x-sumitxbravo-781327` | A garden behind glass: a four-screen onboarding  | ui-detail | accept 39 | veto promo |  |

## Follow-ups (owner, 2026-12-04)

The owner settled the three entries listed above under "Probably wrong".

- **Peel. Cut. Uncover.** (`x-yanliudesign-611902`) is an expressive piece, not a UI detail. `rubricFor` now keeps Interaction posts with a print- or photo-led style (`EXPRESSIVE_STYLES`: `rendered-3d`, `editorial`, `photographic`) on the design rubric; their buttons only trigger the piece. Among published entries this moves only Peel (43 → 42 UI details on the product rubric). It was re-scored on the design rubric from the same 6-frame contact sheet and the post text: **accept 35** (concept 4, craft 4, originality 4, hierarchy 3, consistency 4, learnability 4), the same total as the 2026-12-03 design reading. The product record (reject 27) is kept as `previous`.
- **sumitXbravo's garden onboarding** (`x-sumitxbravo-781327`, owner-added) is not promo. The post reads "A garden behind glass. 🌼✨ ✦ Built with React Native, @expo, and WebGPU / Available now! 👇", and the link is the post's own video (`t.co` resolves to `/status/2128390151860781327/video/1`). `NOT_PROMO` now quotes it as a maker showing their own app's screens, and `screening-rubric.test.mjs` holds the verbatim text on the not-promo side. Re-scored on the product rubric: **no veto, review 33** (clarity 4, craft 4, interaction 3, consistency 4, learnability 3, originality 4). It stays published; the score only places it in the Curated order.
- **Notion · First page** stays published at 25: a low score ranks it lower and takes nothing down.

Both re-scores are single model readings, as in the main run.
