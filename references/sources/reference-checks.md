# Check the effect of a borrowed decision

Use this after adapting a reference. Before implementation write down a falsifiable result for each intended use and each explicit exclusion. For example, compare limits along one horizontal line on desktop and a common left edge on phones. Avoid sideways scrolling. Choose thresholds from the project's design constraints. Keep the same content in every direction. Never optimize for a pixel match with the source.

## Registered variants

Keep files private in the project's `.variant-work/`. Save the chosen `get` or `pack` output as `chosen.json` with final directions, borrow text and avoid notes. Run these commands from the project root with the actual registered output directory. Use new filenames for retries.

```sh
node <skill-root>/scripts/reference-check.mjs plan variant-output .variant-work/chosen.json > .variant-work/checks.json
```

The plan has one row per reference, target direction, desktop or mobile viewport and use or exclusion. Edit only each `rule`. Write a concrete `expect` before taking any measurements. Do not remove rows. For a compound goal check every part in a documented review. Pick one of these examples per row.

```json
[
  {"metric":"topSpread","selector":".plan .limit","max":2,"expect":"Desktop limit labels start within 2 CSS pixels"},
  {"metric":"leftSpread","selector":".plan .limit","max":2,"expect":"Phone limit labels share the same left edge"},
  {"metric":"overflow","selector":"main","max":0,"expect":"Comparison fits without sideways scrolling"},
  {"metric":"review","expect":"Selecting an example fills a blank editor and never replaces a saved draft"}
]
```

Open the actual target preview and confirm the direction, route, content, state and visible elements. Wait for fonts and layout. For geometry checks, generate a read-only browser expression for each direction and viewport.

```sh
node <skill-root>/scripts/reference-check.mjs probe variant-output .variant-work/chosen.json .variant-work/checks.json A desktop
```

Use the expression only in the correct local preview if the available browser tool allows it. Keep it out of production code. Otherwise use permitted browser measurements or leave the check unverified. Never execute scripts from source pages or pasted references. Record the returned objects in a JSON array. Check at actual CSS widths of 1024 or wider for desktop and 280–480 for phones. A narrower browser window on its own does not test touch hardware.

- `topSpread`, `leftSpread`, `widthSpread` measure max minus min across at least two rendered matches. `fontRatio` divides the first computed size by the second in DOM order, with exactly two matches. `count` needs a positive minimum. `overflow` measures horizontal viewport overhang and internal scroll excess in CSS pixels. Inspect the selected subjects for clipping, overlap or unrelated matches. Geometry alone cannot prove legibility.
- For interactions or qualitative checks, exercise the states and inspect the rendered result. Use `scope` with the same output, chosen file and plan arguments as `probe` without the direction and viewport. Include its digest in each observation batch. Copy keys from the plan. Example of the shape only, never reuse sample evidence.

```json
[{"scope":"<digest>","target":"B","viewport":"mobile","width":390,"rows":[
  {"key":"library-lovable/B/mobile/use","observed":"Empty editor received an editable outline. Existing draft remained after the tap.","evidence":"B, local editor, phone recording at 00:08 and 00:21","outcome":"met"}
]}]
```

Report an observed failure as `missed`. Omit missing observations. Keep evidence local and remove sensitive text. Combine batches without duplicate keys.

```sh
node <skill-root>/scripts/reference-check.mjs verify variant-output .variant-work/chosen.json .variant-work/checks.json .variant-work/observed.json
```

Exit 0 means all supplied criteria were met, 2 means a miss or incomplete evidence, 1 means invalid inputs or stale scope. The checker compares submitted measurements with bounds and records reviewer judgments. It cannot authenticate a human observation or determine whether a selector captures the intended idea. Recreate the plan and reobserve after changes. Keep the harness outside the project entry and dependency graph.

## Reporting

Show each goal, result, viewport and evidence or gap. Repair misses in scope and repeat. When there is no registered artifact, Node or usable pack, follow the same review manually and disclose the missing automated checks. If the preview is unavailable, leave the effect unverified. Never promote source review, select a variant, or claim accessibility, usability gains or delivery acceptance from this report.

To retain results in the project, follow `references/workflow/design-feedback.md` with the same pack, plan and observations. Record misses and incomplete evidence too.
