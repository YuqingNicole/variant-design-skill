<!-- Sub-workflow of the variant-design skill, reached through the route table in ../../SKILL.md. It is named ROUTE.md and has no skill frontmatter on purpose: agents that scan for SKILL.md files (Codex, `npx skills`, Claude Code plugins) must not register it as a standalone skill, because its paths are relative to the skill root. -->

> **variant-generate**: Generate three distinct design directions from a brief, each with a distinct product trade-off; locked brand tokens stay identical. Then refine them with variation actions, zone edits, undo and export. Triggers on: design options for X, show me variations, give me UI directions, vary this design, change the style, remix colors, shuffle layout, design a dashboard/landing page/app/editorial

# Generate

## Load map

Read files only at the step that names them, and only the section you need. Do not read ahead: the first generation needs the files in the first block, later turns load the second block on demand.

| When | Read |
|---|---|
| Existing project, before generating | `references/workflow/project-discovery.md` |
| A new page or new directions, before writing them (§3, one library lookup); an inspiration link or pasted reference pack | `references/sources/inspiration-library.md` |
| The user points to a direction card | `references/sources/direction-cards.md` |
| Writing code | `skills/shared/code-output.md` |
| Vue, Astro or Svelte output | `skills/shared/frameworks.md` |
| Recording `.variant-context.json` | `references/workflow/project-context.md` |
| Building the comparison and previews for React or another framework (plain HTML needs only the command in §6) | `references/workflow/preview.md` |
| The brief rests on a quality adjective (premium, 高级, cleaner, polished, techy) | `references/workflow/adjective-translation.md` |
| Before coding | `references/workflow/quality-baseline.md` → Generator habits, Typography, Color and surfaces |
| Money, privacy, permissions, deletion, health, safety or AI-derived conclusions | `references/workflow/design-declaration.md`, then `references/workflow/product-integrity-gate.md` |

| Later turn | Example | Read |
|---|---|---|
| Variation action | `A vary strong`, `B remix colors`, `Mix A + B`, `Polish C`, `Refine premium B`, `Critique B`, `tokens A`, `C → mobile` | `skills/variant-generate/actions.md`, then `references/workflow/history.md` |
| Reopen a decision, record feedback or explain a pick | Why did I pick B? | `references/workflow/design-feedback.md` |
| Zone edit | `B vary subtle — hero`, `zones A` | `skills/variant-generate/zones.md`, then `references/workflow/history.md` |
| Undo, recover | `undo B`, `recover` | `references/workflow/history.md` |
| Pick | `pick B` | `references/workflow/history.md` (select), then the full check (§6) with `references/workflow/quality-baseline.md` → Behavioral evidence, then `skills/variant-design-system/ROUTE.md` → Design system from a picked direction |
| Reopen, compare or clean previews | `open B`, `compare`, `clean previews` | `references/workflow/preview.md` |
| Export, integrate or recover (prepare target baseline before staging; preserve interrupted backups; seal actual handoff before rollback) | `react B`, `export to next`, `integrate B`, interrupted integration/rollback, `copy` | `skills/shared/export.md`; at integration handoff, `references/workflow/delivery-receipt.md` |
| Context | `show context`, `reset context` | `references/workflow/project-context.md` |

## 1. Context and fast path

Read `variant-output/.variant-context.json` when it exists and apply its known values as soft constraints; the current request overrides them. In an existing project, run the discovery in `references/workflow/project-discovery.md` before generating.

When resuming a project with feedbackIds or selectionHistory, consult the project-local next review in `references/workflow/design-feedback.md` before proposing changes. Apply only still-relevant choices consistent with this brief.

**An existing page keeps its job.** When the project already has the page (a members screen, a billing page, a dashboard), every direction is still that page inside that product: its noun title, the project's own description and copy, the app's navigation around it. Directions change how the page does its job, not what kind of page it is: no marketing hero, tagline or promotional card on a product page.

Use the fast path when the brief or repository already reveals the product, audience, tone and constraints: state consequential assumptions in one line and generate. Ask at most two questions, only when the answers would materially change the result. An explicit request to build or generate needs no separate confirmation turn. If the user says "surprise me", choose three maximally different directions and proceed.

For a Variant Design inspiration link or pack, follow `references/sources/inspiration-library.md`. Use the existing project's constraints to choose what transfers.

If the user points to a direction card (a library `/d/<slug>` page or its `.json`), follow `references/sources/direction-cards.md` and add the card to the task brief before generating.

## 2. Lock or explore, then load one domain reference

**Design system confirmed** (`designSystem.confirmed: true`, or a brand file the project marks as locked): read `designSystem.file` relative to the project root and use its tokens. Print `✦ DS locked: [palette] · [fonts] · fonts, colors and components stay the same`. Skip palette and font selection; the domain reference supplies layout and interaction patterns only. When the lock comes from a project file (such as `src/tokens.css` or `app/globals.css`), record that file in place as `designSystem.file`. Do not copy it into `variant-output/` or add tokens to it: a copy goes stale when the brand changes, and edits are checked against the registered file. When `variant-output/DESIGN.md` exists, read it before building on the system; it says which tokens go where. Read the files in `designSystem.extensions` too: they hold the confirmed layers the brand leaves open (spacing, radius, elevation, motion, component states). Put only tokens neither file defines in the variants' own files.

**No confirmed system:** identify the scenario, then pick three starter prompts and palettes from the domain reference and `references/palettes.md`.

Load the one domain reference that best matches the request. A settings or management page inside an app (members, billing, preferences) uses the dashboard reference for layout patterns only: no KPI header or large metric numbers unless the page's job is monitoring.

| Domain | Reference |
|---|---|
| Dashboard, analytics, admin, CRM | `references/domains/dashboard.md` |
| Landing page, SaaS, B2B, product site | `references/domains/saas.md` |
| Editorial, report, article, newsletter | `references/domains/editorial.md` |
| E-commerce, marketplace, checkout | `references/domains/ecommerce.md` |
| Education, course, quiz, training | `references/domains/education.md` |
| Creative tool, music, 3D, generative art | `references/domains/creative.md` |
| Mobile app or mobile-first flow | `references/domains/mobile.md` |
| Portfolio or case study | `references/domains/portfolio.md` |
| Food, beverage, restaurant, recipe | `references/domains/food-beverage.md` |
| Fashion, beauty, furniture, lifestyle | `references/domains/fashion.md` |

Read a design-system reference only when a direction depends on it, and only the relevant section: type scale → `references/design-system/typography.md`; Chinese or mixed Chinese and Latin text (line breaks, justification, CJK spacing) → `references/design-system/typography-cjk.md`; palette and contrast → `references/design-system/color-and-contrast.md`; grid and spacing → `references/design-system/spatial-design.md`; motion → `references/design-system/motion-design.md` for durations and curves and `references/design-system/motion-rules.md` for whether to animate at all, budgets, press feedback, hover gating and reduced motion; feedback animation → `references/design-system/micro-interactions.md`; forms and states → `references/design-system/interaction-design.md`; responsive behavior → `references/design-system/responsive-design.md`; interface copy → `references/design-system/ux-writing.md`; a working filter, chart, lightbox or multi-step form → its section of `references/interactive-patterns.md`.

## 3. Task contract and three directions

First define a shared task contract: primary job, identical input data, necessary functions and success criteria. Give each direction a distinct optimization, an explicit cost and a suitable scenario. For a dashboard: A prioritizes anomaly detection, B comparison across objects, C evidence tracing. All three support the same core task and functions. Differences must be visible in layout and interaction, not only described.

**Write the brand lock first.** In one sentence, from the project's own tokens and pages: the real values of the primary and accent colors, the fonts, the layout habit, the texture (radius, lines, shadow) and the tone, for example `#8b4a24 accent on #f8f1e5, Songti SC, one narrow column, square corners and hairlines, plain and local`. Record it as `brandLock`. Every direction must still fit it. Without a brand, write what the brief fixes, or leave it out.

**Look up the reference library once, before writing the three directions.** Do this by default for a new page or new directions, following `references/sources/inspiration-library.md`:

1. Search for the problem to solve ("plan comparison", "empty first run"), not for a look ("nice pricing page"). One lookup is at most two searches in total, for the whole page and not per direction; then work with what you found. With the bundled helper, search text stays on the user's machine.
2. Open the one to three most relevant entries. Give a direction at most one main reference, and do not lean on the same one in all three. A direction may have none.
3. Record each used reference in `brief.designReferences` (what was borrowed, why it fits, what was not borrowed, source) and as `comparison.reference` of its direction (§4).

Skip the lookup when the request is a small scoped edit, the user already gave enough references, the user asked to stay offline, or a locked design system leaves no open design question (a lock on fonts and colors alone still leaves structure open). If nothing fits or the library cannot be reached, say so in one line and go on without a reference; never force one.

**Give each direction one main axis**, the thing it changes most, and use three different ones:

| Axis | The direction mainly changes |
|---|---|
| `hierarchy` | what comes first and gets the most weight |
| `layout` | how the same blocks are arranged on the page |
| `type` | the role and scale of text; under a lock, sizes and weights of the locked fonts |
| `color` | where color works and how much of it; under a lock, the placement of the locked colors |
| `density` | how much is visible at once |
| `structure` | how the task is split into steps, groups or views |

Choose the axes from the task, not from the order of this table. Other things may change as a consequence, but if two directions would be described by the same axis, replace one.

- **Design system confirmed:** each direction is a different structural arrangement: grid and layout, information hierarchy, density and rhythm (DS spacing tokens only), and which components lead. Colors, fonts and components do not change between A, B and C.
- **No confirmed system:** start from structure, as above: each direction arranges the task differently (for a members page: a dense table with inline role edits; members grouped under role descriptions; invitations and pending changes first, with an audit trail). Then give each a visual language that serves its trade-off, so no two share an aesthetic. A palette swap on one skeleton is not three directions. On marketing, editorial and brand surfaces, style may lead; the table below is for those.

| Direction | Feel | Signature |
|---|---|---|
| Minimal / Editorial | Type-driven, generous space | One strong font, minimal color |
| Bold / Expressive | High contrast, graphic | Dominant color block |
| Dark / Atmospheric | Moody, cinematic | Deep background, elevated surfaces |
| Warm / Human | Rounded, approachable | Soft palette, organic forms |
| Data / Technical | Dense, systematic | Grid, monospace, tight |
| Neo-brutalist | Raw, unconventional | Bold outlines, broken grid |
| Luxury / Silence | Maximum negative space | One image, sparse text |

These are styles for marketing, editorial and brand surfaces; on product UI they follow the structure. "Premium" or "高级" in a brief is not one of them: translate it with `references/workflow/adjective-translation.md` before choosing.

Before coding, define for each direction: starter prompt, palette (OKLCH where possible), display and body fonts (guidance and banned defaults in `references/workflow/quality-baseline.md`), layout pattern, motion strategy, the interactions that serve the task (no motion quota), and one signature detail that serves the task (a consequence line beside a role change, an inline undo), not a decoration. Check each direction against the Generator habits list in `references/workflow/quality-baseline.md` before coding.

## 4. Implement and record

Follow `skills/shared/code-output.md` for format detection, file paths and the output spec. Write each direction to its own files in `variant-output/` with real content; never paste full code into the chat. Put shared data in one file all three import, so they compare the same content.

Mark the major sections so later zone edits are possible: `data-zone="hero"` on the element, and `<!-- zone:hero:start -->` / `<!-- zone:hero:end -->` around it (TSX: `{/* zone:hero:start */}` / `{/* zone:hero:end */}`), plus `/* zone:hero:start */` / `/* zone:hero:end */` around its styles.

Register A, B and C in `.variant-context.json` following `references/workflow/project-context.md`: owned files, tokens, version 1, a short `name`, its `axis`, and `comparison` with three sentences each (optimizes, tradeoff, bestFor), plus `comparison.reference` for a direction that really used one. Set `language` to the language of the conversation (`zh` for Chinese) and write names, comparisons and the recommendation reason in it. Record the `taskContract` and a `recommendation: {variant, reason}` that separates hypotheses from tested evidence. Leave `selectedVariant` empty: a recommendation is not a selection.

"Do not pick for me" keeps `selectedVariant: null`; it does not suppress advice. Give a tentative recommendation grounded in the shared criteria, label untested advantages as hypotheses, and leave the user's decision open. If the user explicitly declines recommendations too, honor that request and disclose the missing recommendation instead of inventing advice to pass a check.

## 5. Preview

For plain HTML the light check in §6 builds the comparison page; no separate preview step or reference is needed. For React and other frameworks, build it with A/B/C direct links and the recommendation, following `references/workflow/preview.md`. Open the page for the user (`scripts/open-preview.mjs`) and show the actual URL or `file://` path. For portable React without Vite, use the isolated `--vite-root` path in that reference; native framework features still need their adapter.

Use the preview reference's ownership protocol before creating native adapters; preserve the receipts returned by native or bundled helpers. Rebuild only from an unchanged ownership baseline. On explicit cleanup, stop the owned process and use receipts to preserve user-edited adapters and original files.

## 6. Check

For borrowed decisions in A, B and C, look in the light check's picture for what each direction took and what it had to leave out. Run the scoped desktop and mobile checks in `references/sources/reference-checks.md` for the direction the user picks or integrates, or when the user asks; report evidence separately for each target and exclusion, and say when they have not run. Save the used references and check outcomes once via `references/workflow/design-feedback.md` unless the user declines local records. Use the same guide after a pick, feedback, export or integration. Never infer adoption.

```bash
node <skill-root>/scripts/variant-check.mjs light variant-output
```

Three directions are candidates, and two of them will be dropped, so they get the light check only: the record is complete, each page opens, the locked brand is kept, and nothing scrolls sideways at phone width. The command also rebuilds the comparison page, which lists per direction what has run and what has not. Do what its `next` says. Fix every line in `failed`: missing or shared files, empty or repeated comparisons, a missing task contract or recommendation, a changed locked font or color, a page that does not open. Under a confirmed system, explain or replace values the warnings name. Then look at the one `sheet` picture. **Squint test:** the small blurred gray copies must differ in shape, and each page must still fit the brand lock. Redo a direction that fails; do not explain it away. Fix overlap and cut-off text.

Do not write your own browser probe, open single screenshots or run the strict gate at this step, unless the user asks or the brief itself is about behavior (motion, a form flow); then test that one thing. Without an installed browser the rendered checks stay "not run": say so.

**After `pick B`, or before integrating:** run `variant-check.mjs full variant-output B`. It adds the strict quality gate. Fix confirmed errors and warnings through the history helper; for each `review` finding (a generator habit), remove it or say why this product needs it. Then exercise interactions, keyboard use and reduced motion as in `references/workflow/quality-baseline.md` → Behavioral evidence, and record each one with the commands in `next`. Use `references/workflow/runtime-plans.md` when the result must be kept as version-bound evidence, such as for an integration.

When recording version-bound runtime checks, use `references/workflow/artifact-verification.md`: fill expectations from the task, register actual native wrapper/alias/config facts, and retain unknowns explicitly. For edits, compare pre-edit and post-edit observations. Registered systems/bindings and supported transitive local dependencies automatically invalidate old evidence/plans when changed. Dynamic/data-driven roots still need review. Prepare a new integration plan before staging after tracked source, config or dependency facts change.

For product-critical UI, run `references/workflow/product-integrity-gate.md` and report it separately from visual quality; do not present a P0 result as complete. Report only checks that ran; never claim WCAG compliance, browser coverage or "no AI slop" from self-assessment.

## 7. Present

Report the result, not the work: no recap of the brief, the project or the steps, no lesson on how to compare. Give the comparison path, then a compact card per direction:

> **A — [Name]** · mainly changes [axis] · [Palette] · [Fonts]
> Layout: [pattern] · Signature: [detail] · Interactions: [list]
> Optimizes: [task advantage]. Trade-off: [specific cost]. Best for: [scenario].
> Reference: [source title](original URL) (publisher), notes on [Variant Design](our page), checked on YYYY-MM-DD. Borrowed: […]. Not borrowed: […].

The reference line appears only for a direction that used one. Keep every part of it, publisher included, also when the directions are presented as a table or list. Copy it from `references` in the light check's output (or `build-preview.mjs`), or from `reference-library.mjs cite variant-output`; the comparison page shows the same line. The date is when the library looked at the page, not today and not your visit: leave it out when there is none, and never say you viewed the original unless you opened it in this run.

Then the recommendation with its reason in one or two sentences, what you could not do or assumed, which checks have not run, and the next commands that fit this result, at most three, from:

> **Reshape** — Vary strong · Distill · Shuffle layout · Change style
> **Tune** — Vary subtle · Remix colors · Mix (e.g. "Mix A + B")
> **Animate** — Add motion · Dramatize · Make interactive
> **Refine** — Polish · Refine premium · Critique · See other views
> **Deliver** — pick B (then its design system) · react B · integrate B · tokens A

The generated comparison shows previews before expandable direction details. Keep the full optimization, trade-off and suitable-scenario text in the manifest; rebuilding the comparison preserves it.

When reporting failed project checks, preserve actual structured diagnostics and compare them individually using `references/workflow/artifact-verification.md`. Keep original logs and old/new classifications; an observed-before failure still fails and never establishes delivery acceptance.
