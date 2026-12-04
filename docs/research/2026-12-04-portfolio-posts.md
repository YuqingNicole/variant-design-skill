# Portfolio posts: Dribbble, Behance and Figma Community (2026-12-04)

Owner-approved 2026-12-04. Until now the library's entry types were X posts, websites and platform videos (#380), so AI design batches could only draw on X. This adds a `portfolio-post` kind for design work posted on Dribbble, Behance and Figma Community.

## What an entry holds

`kind: "portfolio-post"`, `category: "practice"`, a design tag (Branding, Illustration, Poster, Print, Interaction, Motion, Web), and a `portfolio` record (`website/src/portfolio-post.ts`):

| Field | Meaning |
|---|---|
| `platform` | `dribbble`, `behance` or `figma-community` |
| `id` | the shot, gallery or file id; the entry's `url` must carry it, and the entry id is `<platform>-<id>` |
| `maker`, `makerUrl` | the maker's name and their profile on the same platform (both required) |
| `date` | optional publication date |
| `cover` | the cover the platform publishes for the post (its og:image), with its real width and height |

Entries are link-only and may carry `ai: true` under the #395 rule (the maker says AI made the work). A portfolio post always files under Design in motion, by its design tag, never under Videos.

## Rendering

- **Card.** The platform's own smaller copy of the cover, loaded from its CDN with no referrer, lazy, not through Vercel's image service (its host list is full, `link-preview.mjs` `imageHostCap`). Dribbble: `?format=webp&resize=800x600&vertical=center` on `cdn.dribbble.com` (a 1600×1200 PNG of 728 KB becomes about 12 KB). Behance: the `1400_webp` copy of the module on `mir-s3-cdn-cf.behance.net` (80–130 KB instead of 380–530 KB). Figma serves no smaller copy of a file cover on `s3-alpha.figma.com` (one cover measured 2.1 MB), so a Figma entry should store a `cdn-cgi` carousel address, which `portfolioCard` resizes to 800 px. The card's small line is `maker · platform`.
- **Detail.** `PortfolioShot.tsx`, loaded with the detail (not in the home script): the cover at its own proportions, capped to the viewport height, linked to the post; a caption that the cover is served by the platform, the maker's name linking to their profile, the date, and "View on Behance". Nothing is embedded. The source line reads "Behance post" / "Behance 作品".
- **Home budget.** The card carries `portfolio` (about 0.3 KB raw per entry). The home unit line measured zh 21.94 KB and en 20.78 KB after merging #409 locally on arm64 (limit 24).

## Each platform's terms (read 2026-12-04)

Read from the public pages; summaries, not legal advice.

- **Dribbble** ([terms](https://dribbble.com/terms), updated 2025-03-17). §7.1 forbids "scraping" by "any automated or non-automated" means; §7.2 forbids automated systems that send more requests than a person in a browser would. §9: makers keep "all rights, including copyrights". There is no embed or oEmbed offering and no clause about linking. `robots.txt` leaves shot pages open. In practice dribbble.com rate-limited an ordinary browser after about eight page loads in a few minutes, and its CDN then answered 403 for a while.
- **Behance** ([community guidelines](https://www.behance.net/misc/community), [Adobe General Terms](https://www.adobe.com/legal/terms.html)). Adobe §4.2: users "retain all rights and ownership of your Content". A summary of Adobe §6 reports bans on data mining and on framing; that section was not read word for word. `robots.txt` disallows named AI crawlers (ClaudeBot, GPTBot and others) everywhere but leaves project pages open to other agents. A plain HTTP fetch of a project page answered 403.
- **Figma Community** ([community terms](https://www.figma.com/legal/community-terms/), updated 2025-06-18). The terms say nothing about scraping, linking or embedding; resources are licensed by their creators. `robots.txt` disallows named AI crawlers. A plain fetch of a file page returns its og tags; the cover host refuses requests without a browser user agent.

What follows for us:

1. Posts are found and recorded by a person in an ordinary browser, one page at a time. No script loads post pages: `threads-publish.mjs` refuses to screen a portfolio lead that does not carry its recorded `portfolio` fields.
2. We store only the link, the maker's name and profile, the date, the cover's address and our notes. The cover is shown from the platform's CDN, in the copy the platform itself serves, the way a link preview shows it; nothing is downloaded into the repository or rehosted. The only fetch of the cover outside a visitor's browser is the single download a screening run makes so the model can read it.
3. The maker is credited and linked on the card, the detail and in `designer`. A maker who wants their work removed can open an issue (privacy page).
4. No embeds. None of the three platforms documents an embed for these pages.

## Screening

`threads-publish.mjs` now takes a lead whose link is a Dribbble, Behance or Figma Community post and which carries `portfolio` and the maker's `description`. It downloads the cover once, asks the model to score it on the design rubric with `STILL_INPUT` (`screening-rubric.mjs`: one still picture, "page" read as "the work", hierarchy as how the picture reads), and writes a `portfolio-post` entry with `ai` set from the maker's own words. Thresholds, vetoes and the review band are the design rubric's, unchanged. It never adds a link preview. Because these modules load only for a portfolio lead, a run of ordinary sites still does not need the TypeScript transpiler.

## The first examples

The run used the real code path (`run()` with `claude -p`) on a scratch inbox. The model saw only the cover and the maker's description.

| Entry | Maker | Screening | Band |
|---|---|---|---|
| `behance-245685841` Bizarre: wooden art-toy brand, Midjourney art direction | Anastasiia Galagan | 35/45 (concept 4, craft 4, originality 4, extensibility 3, consistency 4, learnability 4) | accept |
| `behance-246592531` Siren's Secret: jewellery brand, Midjourney and Nano Banana | Viktoryia Shashura | 36/45 (all six at 4) | accept |
| Dribbble `27695917` Auren: fragrance brand, "AI Art Direction" on the cover | Ina Basholli | 30/45 (concept 3, originality 3) | review, not added |

Both entries are the makers' own work, posted under their own accounts. The makers credit the AI tools in the project's tools list and description, so both carry `ai: true`. I wrote the notes against the covers and several project images, with the model's draft as a starting point; the English is marked draft. The scores are in `content/library-scores.json`.

Not added, with reasons:

- **MʼYASO** (Behance, Oleksandra Holovko): strong craft, but the cover shows blood running from a mouth biting raw steak, which risks the `shock` veto.
- **SENNA** (Behance): a generic beauty presentation.
- **Interactive Eye-Following Card** (Figma Community): Cookie Monster, a borrowed character, credited to another designer's original (`not-original` and fan work).
- **Fortune Cookie** and other featured Figma Make files: several featured makers appear to be Figma staff or Figma's brand studio (`promo` risk). Not screened.
- A Dribbble example could not be finished: the one candidate screened scored 30, and the rate limit stopped further reading. The Dribbble path is covered by unit tests (address, card and large copies, link recognition) but has no live entry yet.

## Checks

- `node --test` (website): portfolio entries hold together (id, link, maker, profile, cover host and size), malformed records are refused, the card and large copies are correct for each platform, a portfolio post always files under Design in motion, the jev medium follows the tag, and a portfolio lead is screened on its cover without loading the post page, publishes, is held for review, or waits when its record is missing.
- Playwright (`landing.spec.mjs`): the card's cover, credit, AI label and out-link, and the detail's cover, maker link, "在 Behance 上查看", source line and no iframe, at 1440 and 390 in light and dark, with no sideways scroll. Covers are stubbed in the test. I checked screenshots with the real Behance covers by eye: Branding feed at 1440 and 390, and the Bizarre detail at 1440 dark and 390 light.
- Not covered: Safari, Firefox and a real phone, and a live Dribbble or Figma entry.
