# Collections in English, SEO batch 2 (2026-12-27)

The owner approved this batch on 2026-12-27. Before it, the collections existed only in Chinese: `/collections` served the Chinese page, `noindex`, with its canonical at `/zh/collections`. This note does not claim any effect on ranking or traffic; nobody has measured that yet.

Counts are from a production build (`VERCEL_ENV=production`) of this branch on 2026-12-27. The sitemap goes from 921 to 943 addresses: `/collections` and the 21 collections below.

## Published in English

| Page | Title | English | Chinese |
|---|---|---|---|
| `/collections/dark-websites` | Dark website design examples | 28 | 31 |
| `/collections/developer-tool-websites` | Developer tool website examples | 20 | 21 |
| `/collections/ai-product-websites` | AI product website examples | 12 | 12 |
| `/collections/fintech-design` | Fintech website and app design examples | 9 | 11 |
| `/collections/design-studio-websites` | Design studio website examples | 22 | 22 |
| `/collections/product-ui-hero` | Product UI hero section examples | 21 | 26 |
| `/collections/tabbed-feature-sections` | Tabbed feature section examples | 12 | 12 |
| `/collections/testimonial-sections` | Testimonial section examples | 27 | 29 |
| `/collections/micro-interactions` | Micro-interaction examples | 17 | 37 |
| `/collections/grain-texture` | Grain and texture design examples | 29 | 69 |
| `/collections/illustrated-design` | Illustrated website and brand design examples | 35 | 66 |
| `/collections/productivity-websites` | Productivity app website examples | 14 | 19 |
| `/collections/mobile-app-interfaces` | Mobile app UI design examples | 9 | 23 |
| `/collections/brand-identity-design` | Brand identity design examples | 16 | 55 |
| `/collections/bento-grid-layouts` | Bento grid layout examples | 10 | 10 |
| `/collections/big-type-layouts` | Big typography website and layout examples | 45 | 87 |
| `/collections/gesture-interactions` | Drag and gesture interaction examples | 9 | 18 |
| `/collections/playful-design` | Playful website and interface design examples | 31 | 67 |
| `/collections/form-inputs` | Form and input design examples | 12 | 19 |
| `/collections/monochrome-design` | Black and white website and design examples | 16 | 38 |
| `/collections/retro-design` | Retro website and design examples | 14 | 29 |

The heading is the title. The browser title adds the count from the batch 1 template: "20 developer tool website examples — Variant Design".

## Not published in English

| Collection | Prepared title | English | Chinese | Why |
|---|---|---|---|---|
| `pricing-pages` | Pricing page examples | 0 | 6 | all six notes are drafts |
| `editor-interfaces` | Editor UI design examples | 5 | 7 | one short of six |
| `desktop-app-interfaces` | Desktop app UI design examples | 3 | 7 | four drafts |
| `loading-states` | Loading state and loader examples | 4 | 10 | six drafts |
| `still-life` | Still life and product staging examples | 0 | 28 | all 28 notes are drafts |

These five keep their Chinese page, without `hreflang`. Their English address behaves as before: the Chinese page, `noindex`, canonical to `/zh`. They are absent from the English index, search and links. Their English copy is written, so each goes live by itself once six of its references have reviewed English notes.

The decision topic `/collections/saas-pricing-page-examples` is not published in English either. It matches "SaaS pricing page examples" better than any collection does, but its English body is still marked as a draft and all six of its examples have draft English notes. Reviewing those six notes and that page would publish both it and "Pricing page examples".

## Rules

- **Drafts.** Production gives a reference with draft English no English page, so an English collection leaves it out completely rather than showing a card that leads nowhere in English. The count is what the page lists.
- **Six or more.** The existing minimum of six reviewed references now applies to each language separately.
- **Copy.** Each collection has an English title in the words people search for, an intro of two or three sentences and one line that says what is included. The Chinese pages got the same line in Chinese. The wording was chosen without search volume data. An agent wrote the English; the owner asked for it to be published.
- **Pairs.** A page in both languages has `hreflang` for `en`, `zh-CN` and `x-default` on both sides and in the sitemap, and `CollectionPage`, `ItemList` and `BreadcrumbList` data.

## Links

- A reference's page has an "In collections" list (所在合集) in both languages, holding only the collections published in that language.
- The section pages (not Videos) and the footer on every page link to the collections index in both languages. The task said to do this the way the Chinese site does, but the Chinese site had no such links, so both languages got them.

## Script size

Gzipped scripts the home loads to render, measured in Chrome with `measure()` from `tests/perf-lab.mjs`, accounts on. The limit is 120 KB.

| | en | zh |
|---|---|---|
| Batch 1, as recorded in its note | 116.3 KB | 119.5 KB |
| This branch | 116.1 KB | 119.3 KB |

The collection pages were already their own route chunk and still are. The new link lists load with the code of an opened reference, which grows by 6.7 KB (3.5 to 10.2 KB) and is not part of the home. Moving the decision topic link there too is what pays for the footer and section links.

## Screenshots

`/collections/developer-tool-websites`, production build, Chrome, light mode.

![1440 px wide](2026-12-27-seo-collections-en/collection-1440.jpg)

![390 px wide](2026-12-27-seo-collections-en/collection-390.jpg)
