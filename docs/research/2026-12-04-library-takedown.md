# Library takedown by calibrated score (2026-12-04)

Owner decision, 2026-12-04 (approved in advance to merge): take down the published entries that the calibrated library re-score (#405, `docs/research/2026-12-03-library-scores.md`) put in the veto group or the reject band. Owner-added entries are never taken down.

## Rule, recomputed on current master

The groups were recomputed on master at `96739fe` (after #406–#410), from each entry's stored score: the inbox row's `libraryScore` first, then `website/content/library-scores.json`. The counts match the report: 16 veto, 68 reject on score.

- **Veto group (16):** take down all except Aesop, Lovable and Nothing (capture blocked by a bot wall or a pop-up) and `bilibili-BV1tFApzYEPb` Paper Phone (the repost claim is unverified). Two more are owner-added and stay, leaving **10** taken down.
- **Reject band (68):** take down all except the one owner-added entry, leaving **67** taken down.
- **Owner-added** means listed in `website/content/owner-picks.json`, or an inbox row with `decidedBy: "owner"` or a query that starts with "maintainer". Lucky Air Balloon (restored and owner-confirmed in #408) currently has no score below accept, so it is not touched.

**Total taken down: 77.** The library goes from 397 to 320 entries.

| section | veto | reject band | total |
|---|---|---|---|
| web | 0 | 46 | 46 |
| interface | 0 | 7 | 7 |
| design-motion | 9 | 14 | 23 |
| videos | 1 | 0 | 1 |
| **all** | **10** | **67** | **77** |

### Kept although they fall in these groups

| id | title | group | why kept |
|---|---|---|---|
| `albumcolors` | Album Colors of the Year 2020 | reject 20/45 | owner-added (#390) |
| `x-dmiiiitrii-045957` | Character app icons with two dot eyes | veto `not-original` | owner-added (#343) |
| `x-chetaslua-954771` | A penguin chick and a fallen star, made by AI in Blender | veto `promo, out-of-scope` | owner-added (#383) |
| `aesop`, `lovable`, `nothing` | Aesop, Lovable, Nothing | veto `broken` | capture fault (owner, 2026-12-03) |
| `bilibili-BV1tFApzYEPb` | Paper Phone: a call to grandma | veto `not-original` | repost claim unverified |

## What was changed for each entry

- Removed: the entry in `website/src/inspiration-data.ts`, and its records in `x-media.json`, `reference-facets.json` and `link-previews.json` where it had them.
- The inbox row is now `rejected`, with `decidedBy: "owner"`, `reviewedAt: 2026-12-04`, no `entry`, and the reason `owner takedown 2026-12-04 (library score below bar (2026-12-03 calibrated): <score> <two weakest dimensions>)`. A veto gives the veto names and the model's first sentence instead. The `libraryScore` (and any publish-time `screening`) is kept on the row.
- Entries that had no inbox row got one, so the score is kept and discovery does not suggest the same post or site again:
  - 10 X posts: a row in `x-post-inbox.json` built from the entry's post fields.
  - 48 hand-curated sites: a row in `site-inbox.json` with `source: "library"`. Site discovery skips any host already in that inbox.
  - Bilibili has no inbox, so the score of `bilibili-BV1yxr9B8EjY` moved to a new `takenDown` map in `library-scores.json`.
- Not added to `website/content/benchmark.json`: these scores are model readings, not owner labels.
- Topics: `saas-home` loses Notion, v0, Framer, Obsidian and Plausible (now 5 items). `startup-home` loses Attio, tldraw, Pitch and v0 (now 7 items).
- Notion's hand-written breakdown (`analysis`) went with its entry. Four breakdowns remain: Linear, Raycast, Figma and Vercel.

## Collections

`minimumReviewed` is 6, and a collection under it unpublishes in production by itself (no code change). Public collections go from 23 to 21 (`npm run build`: "21 public, 3 preview-only").

| collection | reviewed before → after | status |
|---|---|---|
| `pricing-pages` | 6 → 2 | **unpublishes** (Figma, Linear, Raycast and Attio pricing taken down) |
| `editor-interfaces` | 9 → 4 | **unpublishes** |
| `documentation-pages` | 5 → 3 | already unpublished since #403 |
| `desktop-app-interfaces` | 8 → 6 | stays, exactly at the line |
| `bento-grid-layouts` | 10 → 8 | stays |
| `product-ui-hero` | 40 → 21 | stays |
| `tabbed-feature-sections` | 24 → 12 | stays |
| `productivity-websites` | 27 → 16 | stays |
| `ai-product-websites` | 19 → 11 | stays |
| `developer-tool-websites` | 31 → 21 | stays |
| `dark-websites` | 35 → 26 | stays |
| `testimonial-sections` | 43 → 28 | stays |
| `form-inputs` | 23 → 16 | stays |

The other collections lose 0 to 7 members each and stay well above 6.

## Home checks

- Home script, gzip (index plus first page of cards, `inspiration-split.test.mjs`): zh 23.15 → 21.22 KB, en 22.24 → 20.33 KB. The limit is 24.
- Page 1 of the Curated order (#409), 30 cards without Videos: before, web 16, design in motion 12, interface 2; after, web 17, design in motion 11, interface 2. None of the removed entries was on page 1. 29 of the 30 cards are the same, in a slightly different order: one design card (`x-jamesjeanart-549951`) moves off the page and one web card (`shopify-editions-winter-26`) comes on. No section runs longer than before.

## How to restore an entry

Everything removed is at `96739fe` (master before this change). To restore one entry:

1. Copy its object back into `website/src/inspiration-data.ts`, and its records back into `x-media.json`, `reference-facets.json` and `link-previews.json`.
2. Set its inbox row back to `published` with `entry: "<id>"`. A row this change added (query starting "library entry", or `source: "library"`) can be deleted instead, after moving its `libraryScore` back to `library-scores.json` `entries`.
3. Add its id to `owner-picks.json` if the owner is re-adding it.

## Removed entries (77)

Lowest score first within each section. "Record kept in" names where the score and the reason now live.

### Veto (10)

**design-motion** (9)

| id | title | score | veto reason | added | record kept in |
|---|---|---|---|---|---|
| `paper-widgets` | Paper widgets | veto promo | The post's hook is a prompt giveaway ("Free prompt here ↓"), and the card designs are there to promote the free prompt rather than to show the auth… | 2026-10-31 | x-post-inbox.json (new row) |
| `x-benjitaylor-585048` | Deck from chat | veto promo | A tool company's staff member shows what their own product (an in-house Grok brand bot) does for the team, so the work is only a demo of the tool: … | 2026-11-02 | x-post-inbox.json (new row) |
| `x-tanglele0318-961255514378` | Hangzhou landmarks in 3D blueprint | veto promo | The post's main purpose is to announce that the author has packaged this blueprint-style code-modelling demo as an open-source skill and to invite … | 2026-11-09 | x-post-inbox.json (new row) |
| `x-alcrego_-022151` | Light motion study | veto out-of-scope | The frames show a high-contrast black-and-white art clip of a crowd reaching toward a burst of light, a creative video with no type, interface, bra… | 2026-11-11 | x-post-inbox.json (new row) |
| `x-kirtanlb-639231` | Rebuilt interactions reel | veto promo | The post exists to push the author's motion project files ("now you can open the exact files… project files link in the comments ↓"), which is the … | 2026-11-12 | x-post-inbox.json |
| `x-abduzeedo-262917` | Kinetic type spiral | veto promo | The author is launching their own tool (ascente.design): the post says "Fun effects created in just a few clicks with <link>", and every frame show… | 2026-11-12 | x-post-inbox.json |
| `x-kuvshinov_ilya-883737` | Cat-ear girl timelapse | veto out-of-scope | This is a timelapse of a personal character illustration (a cat-eared girl, drawn from sketch to a flat two-tone fill), which is fine-art illustrat… | 2026-11-13 | x-post-inbox.json |
| `x-jsngr-648801` | Mainframe designed inside Mainframe | veto promo | A founder's tour of their own product running on its canvas ('we design and build @mainframe inside of Mainframe'); the post mainly promotes the to… | 2026-11-13 | x-post-inbox.json |
| `x-dannpetty-913262` | Reframe: post images from a screenshot, built in Figma Make | veto promo | The post mainly launches the author's own tool, Reframe ("That's why I built Reframe … paste any image and a grid of layout options generates"), an… | 2026-12-02 | x-post-inbox.json |

**videos** (1)

| id | title | score | veto reason | added | record kept in |
|---|---|---|---|---|---|
| `bilibili-BV1yxr9B8EjY` | Night Watchman's Lullaby: who answers at night | veto promo | The short is built around a branded AI voice assistant: the frames show its phone interface, its waveform and a '小爱' reply card, and it closes on a… | 2026-12-01 | library-scores.json takenDown |

### Reject band (67)

**web** (46)

| id | title | score | weakest | added | record kept in |
|---|---|---|---|---|---|
| `thebrinkagency` | The Brink | 22/45 | concept 2, originality 2 | 2026-11-26 | site-inbox.json |
| `pitch` | Pitch | 23/45 | concept 2, originality 2 | 2026-11-01 | site-inbox.json (new row) |
| `miro` | Miro | 23/45 | concept 2, originality 2 | 2026-11-13 | site-inbox.json (new row) |
| `honeycomb` | Honeycomb | 23/45 | concept 2, originality 2 | 2026-11-13 | site-inbox.json (new row) |
| `nothing-to-watch` | There’s nothing to watch | 24/45 | originality 2, learnability 2 | 2026-11-11 | site-inbox.json (new row) |
| `pinecone` | Pinecone | 24/45 | concept 2, originality 2 | 2026-11-13 | site-inbox.json (new row) |
| `together` | Together AI | 25/45 | concept 2, originality 2 | 2026-11-13 | site-inbox.json (new row) |
| `lottiefiles` | LottieFiles | 25/45 | originality 2, learnability 2 | 2026-11-13 | site-inbox.json (new row) |
| `ladybird` | Ladybird | 25/45 | originality 2, learnability 2 | 2026-11-13 | site-inbox.json (new row) |
| `v0` | v0 | 26/45 | concept 2, originality 2 | 2026-10-07 | site-inbox.json (new row) |
| `tldraw` | tldraw SDK | 26/45 | originality 2, concept 3 | 2026-11-01 | site-inbox.json (new row) |
| `astro-dither` | Astro Dither | 26/45 | hierarchy 2, concept 3 | 2026-11-11 | site-inbox.json (new row) |
| `amie` | Amie | 26/45 | concept 2, originality 2 | 2026-11-12 | site-inbox.json (new row) |
| `runway` | Runway | 26/45 | concept 2, originality 2 | 2026-11-12 | site-inbox.json (new row) |
| `spline` | Spline | 26/45 | concept 2, originality 2 | 2026-11-13 | site-inbox.json (new row) |
| `cuberto` | Cuberto | 26/45 | concept 2, originality 2 | 2026-11-13 | site-inbox.json (new row) |
| `turso` | Turso | 26/45 | originality 2, learnability 2 | 2026-11-13 | site-inbox.json (new row) |
| `upstash` | Upstash | 26/45 | concept 2, originality 2 | 2026-11-13 | site-inbox.json (new row) |
| `fillout` | Fillout | 26/45 | originality 2, consistency 2 | 2026-11-13 | site-inbox.json (new row) |
| `brex` | Brex | 26/45 | concept 2, originality 2 | 2026-11-13 | site-inbox.json (new row) |
| `dontmatter` | DontMatter | 26/45 | consistency 2, concept 3 | 2026-11-28 | site-inbox.json |
| `attio-pricing` | Attio Pricing | 26/45 | concept 2, originality 2 | 2026-12-02 | site-inbox.json (new row) |
| `displace` | Displace | 27/45 | concept 2, originality 2 | 2026-11-11 | site-inbox.json (new row) |
| `bellroy` | Bellroy | 27/45 | originality 2, learnability 2 | 2026-11-13 | site-inbox.json (new row) |
| `folk` | folk | 27/45 | concept 2, originality 2 | 2026-11-13 | site-inbox.json (new row) |
| `linear-pricing` | Linear Pricing | 27/45 | concept 2, originality 2 | 2026-12-02 | site-inbox.json (new row) |
| `figma-pricing` | Figma Pricing | 27/45 | concept 2, originality 2 | 2026-12-02 | site-inbox.json (new row) |
| `superhuman` | Superhuman | 28/45 | originality 2, concept 3 | 2026-11-12 | site-inbox.json (new row) |
| `trigger` | Trigger.dev | 28/45 | originality 2, learnability 2 | 2026-11-13 | site-inbox.json (new row) |
| `arcade` | Arcade | 28/45 | originality 2, learnability 2 | 2026-11-13 | site-inbox.json (new row) |
| `jitter` | Jitter | 28/45 | originality 2, learnability 2 | 2026-11-13 | site-inbox.json (new row) |
| `sketch` | Sketch | 28/45 | originality 2, learnability 2 | 2026-11-13 | site-inbox.json (new row) |
| `tana` | Tana | 28/45 | originality 2, learnability 2 | 2026-11-13 | site-inbox.json (new row) |
| `descript` | Descript | 28/45 | originality 2, learnability 2 | 2026-11-13 | site-inbox.json (new row) |
| `fellow` | Fellow | 28/45 | originality 2, learnability 2 | 2026-11-13 | site-inbox.json (new row) |
| `fonting` | Fonting | 28/45 | originality 2, learnability 2 | 2026-11-22 | site-inbox.json |
| `mannadesign` | Manna | 28/45 | originality 2, learnability 2 | 2026-11-28 | site-inbox.json |
| `notion` | Notion | 29/45 | originality 2, concept 3 | 2026-10-07 | site-inbox.json (new row) |
| `attio` | Attio | 29/45 | originality 2, concept 3 | 2026-11-01 | site-inbox.json (new row) |
| `mintlify` | Mintlify | 29/45 | originality 2, concept 3 | 2026-11-13 | site-inbox.json (new row) |
| `render` | Render | 29/45 | originality 2, concept 3 | 2026-11-13 | site-inbox.json (new row) |
| `workos` | WorkOS | 29/45 | originality 2, concept 3 | 2026-11-13 | site-inbox.json (new row) |
| `fern` | Fern | 29/45 | originality 2, concept 3 | 2026-11-13 | site-inbox.json (new row) |
| `axiom` | Axiom | 29/45 | originality 2, concept 3 | 2026-11-13 | site-inbox.json (new row) |
| `muesli` | Muesli | 29/45 | originality 2, concept 3 | 2026-11-28 | site-inbox.json |
| `raycast-pricing` | Raycast Pricing | 29/45 | originality 2, concept 3 | 2026-12-02 | site-inbox.json (new row) |

**interface** (7)

| id | title | score | weakest | added | record kept in |
|---|---|---|---|---|---|
| `first-page` | Notion · First page | 21/45 | originality 1, concept 2 | 2026-10-07 | site-inbox.json (new row) |
| `plausible` | Plausible | 23/45 | concept 2, originality 2 | 2026-10-07 | site-inbox.json (new row) |
| `asana` | Asana | 25/45 | concept 2, originality 2 | 2026-10-07 | site-inbox.json (new row) |
| `new-project` | Linear · Projects | 26/45 | concept 2, originality 2 | 2026-10-07 | site-inbox.json (new row) |
| `framer` | Framer | 28/45 | originality 2, learnability 2 | 2026-10-07 | site-inbox.json (new row) |
| `obsidian` | Obsidian | 29/45 | originality 2, concept 3 | 2026-10-07 | site-inbox.json (new row) |
| `screen-studio` | Screen Studio | 29/45 | originality 2, concept 3 | 2026-12-02 | site-inbox.json (new row) |

**design-motion** (14)

| id | title | score | weakest | added | record kept in |
|---|---|---|---|---|---|
| `x-mamunrabbe-307719` | Motion inspo 009 | 17/45 | hierarchy 1, learnability 1 | 2026-11-11 | x-post-inbox.json (new row) |
| `x-nfarina-083943` | Kindle iOS page-turn swipe: stock vs. patched | 20/45 | concept 2, craft 2 | 2026-11-19 | x-post-inbox.json |
| `x-luciebajgart-600400` | Butterfly brand concept | 21/45 | concept 2, originality 2 | 2026-11-05 | x-post-inbox.json (new row) |
| `yt-v3tbi0I9xrc` | Broadway Magic Hour wordmark animation | 21/45 | concept 2, originality 2 | 2026-11-19 | youtube-video-inbox.json |
| `x-jckhlry-859376` | Art Input shapes | 22/45 | concept 2, originality 2 | 2026-11-02 | x-post-inbox.json (new row) |
| `x-rickyretouch-841352` | Sphere clusters | 22/45 | concept 2, originality 2 | 2026-11-02 | x-post-inbox.json (new row) |
| `x-mrncst-643645` | Resize handle on a side panel | 22/45 | concept 2, originality 2 | 2026-11-13 | x-post-inbox.json |
| `x-kevserctk-462879` | Prompted feature section | 23/45 | concept 2, originality 2 | 2026-11-12 | x-post-inbox.json |
| `x-dieegosf-331084` | Design documentation canvas with UI states and copy specs | 25/45 | originality 2, concept 3 | 2026-11-19 | x-post-inbox.json |
| `x-thenickpattison-111518` | A year in logos | 26/45 | originality 2, learnability 2 | 2026-11-11 | x-post-inbox.json (new row) |
| `x-narynorlu-895806` | Folded zine in a letter wrap | 26/45 | craft 2, concept 3 | 2026-11-13 | x-post-inbox.json |
| `x-rashedatj-387724` | Isometric winding-road lesson map in a mobile app | 26/45 | learnability 2, concept 3 | 2026-11-19 | x-post-inbox.json |
| `x-nahographics-594724` | Pencil portrait timelapse | 28/45 | concept 2, originality 3 | 2026-11-13 | x-post-inbox.json |
| `x-withanimationui-849625` | Action wheel | 29/45 | originality 2, concept 3 | 2026-11-02 | x-post-inbox.json (new row) |
