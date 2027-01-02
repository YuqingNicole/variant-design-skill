---
name: variant-design
description: Create, vary, review, or extend product interfaces. Use when the user wants three directions or several options for a page, asks to compare versions, wants only one part of a design changed or an edit undone, or wants design references or real examples of pages and flows with their sources, in words such as "make three directions", "compare the options", "change only the hero", "find references", "find two real pricing pages", 做三个方向, 出几版方案, 对比一下, 只改这一块, 撤回上一步, 找参考, 找几个真实的例子. Also for design systems, components, existing-site analysis, UX review, presentations, WeChat layouts, brand color, anti-AI copywriting, design decisions and feedback, and Variant Design inspiration links and reference packs. Preserves project context and produces runnable code when requested. Not for code changes that leave the interface as it is.
license: MIT
metadata:
  author: Yuqing Nicole
  version: "1.12.0"
---

# Variant Design

Turn one brief into deliberate design options, compare them on shared criteria, and carry the strongest direction into working code.

`<skill-root>` means the directory containing this `SKILL.md`. Run bundled scripts from there; the user's project does not contain them. Work in the user's project, keep all output there, and treat the installed skill as read-only. The scripts need Node.js 22 or later: if it is missing, say so, keep any generated candidate, and do not claim snapshots or preview checks ran. Use the project's existing stack.

## Route, then load as you go

Choose one route and read its file. Each route file has a load map: read the other files it names at the step that needs them, not before. Load a second route only when its workflow is actually needed.

| File | Read when |
|---|---|
| `references/sources/inspiration-library.md` | Find design references or explain an inspiration link or reference pack without building UI |
| `skills/variant-generate/ROUTE.md` | Three directions, a new page, including one based on reference links or a pack, variation actions, undo, pick, export, integration recovery, or preview cleanup |
| `skills/variant-design-system/ROUTE.md` | Tokens, `ds`, design-system confirmation, or page composition |
| `skills/variant-component/ROUTE.md` | A button, form, card, modal, navigation, or component library |
| `skills/variant-analyze/ROUTE.md` | Audit existing code, extract tokens, match a site, or plan migration |
| `skills/variant-ux/ROUTE.md` | UX, accessibility, cognitive load, heuristics, research, or conversion review |
| `references/tasks/presentation.md` | Pitch deck or slides |
| `references/tasks/wechat.md` | WeChat article layout |
| `references/tasks/wuxing-colors.md` | Chinese cultural or Wu Xing brand color |
| `references/tasks/voice.md` | Copywriting or removing AI tone |
| `references/workflow/design-feedback.md` | Record feedback, confirm or withdraw adoption, review previous design decisions, or get a local decision report |
| `scripts/check-update.mjs` (run it, do not read it) | Checking for skill updates: run `node <skill-root>/scripts/check-update.mjs --quiet` (contacts GitHub) and give the command it prints; plugin installs update through their plugin manager. Never edit the installed files |

## Rules for every route

- **Look at references before drawing.** For a new page or new directions, look up real references first, once, as `references/sources/inspiration-library.md` describes, and cite the ones you use. Skip it for a small edit, an offline request, references the user already gave, or a locked system with no open question. If nothing fits or the library is unreachable, say so and go on without one.
- **Precedence:** user constraints → product task and existing or confirmed design system → accessibility → style suggestions. When a higher rule blocks an accessibility fix, report the conflict and an accessible alternative.
- **Two modes:** exploration varies strategy and visual direction; brand-locked keeps fonts, colors, components and token scales and varies hierarchy, layout and density. Both keep the same core task, data and functions. A confirmed design system constrains all later visual output until `ds reset`; it locks tokens, not content hierarchy or product judgment. In an existing site, extract and respect its patterns before inventing new ones.
- **Fast path:** infer what the brief and repository already answer, state consequential assumptions in one line, and proceed. At most two clarifying questions for the whole request, only when the answer changes the deliverable.
- **Existing project:** before changing its interfaces, follow `references/workflow/project-discovery.md`.
- **Saved context:** read `variant-output/.variant-context.json` when it exists; the current request overrides it. Its rules are in `references/workflow/project-context.md`.
- **Never overwrite unseen work:** change existing variant source only through the history helper, which snapshots first. Preview adapters use the ownership helper in the preview workflow. Editing is not selecting; only the user's explicit pick selects a direction.
- **Product-critical work** (money, privacy, permissions, deletion, health, safety, AI-derived conclusions): follow `references/workflow/design-declaration.md` and `references/workflow/product-integrity-gate.md`, and report integrity separately from visual quality.
- **Code:** read `skills/shared/code-output.md` before writing interface code. Write complete, runnable files with real content and the relevant loading, empty, error and success states; no `TODO` or omitted code. Keyboard use, visible focus and reduced motion are baseline. A static interface is valid when animation adds no information.
- **Before presenting UI:** check in two depths. A fresh or edited A/B/C direction gets the light check, `node <skill-root>/scripts/variant-check.mjs light variant-output`; the strict quality gate and browser behavior wait for the direction the user picks or integrates (`references/workflow/quality-baseline.md`). Any other interface you deliver gets `node <skill-root>/scripts/quality-gate.mjs <files> --strict` and a look at desktop and mobile widths when a browser is available. Say which checks have not run.
- **Helper output:** when a helper's JSON has `next`, do what it says: its paths, ids and commands are real for this project. Do not reopen a workflow file to find the step after it.
- **Talk less:** do not retell the request, the project or your steps, and do not explain the workflow or write a tutorial-style summary. Report the result, what was not done or not checked, and the next command.
- **Honesty:** report only checks that ran, and separate what was verified from what is assumed. Never claim WCAG compliance, cross-browser support or a quality score from inspection alone.

## Definition of done

Check the list before you report. Name every line that is open or does not apply; never tick one from memory.

**Three directions**

- [ ] A, B and C each have a different main axis and state what they optimize, give up and suit. `variant-check.mjs light` runs `delivery-check.mjs`, which fails on a repeated axis, an empty or repeated comparison and a missing task contract or recommendation.
- [ ] Each reference used is cited with its source, what was borrowed and what was not. An incomplete citation fails the same check. The check day comes from the library: leave it out when there is none.
- [ ] You looked at the `sheet` picture, which shows every direction at desktop and phone width, and nothing overlaps or is cut off.
- [ ] No winner was picked for the user.

**The picked direction, or any other interface you deliver**

- [ ] You looked at the page at desktop and phone width, not only at the code.
- [ ] If the project has a dark mode or the brief asks for one, you looked at it too. No script checks this.
- [ ] The strict checks for its depth ran: `variant-check.mjs full` for a picked direction, `quality-gate.mjs --strict` for anything else.
- [ ] There is a way back: `undo` for a recorded edit, and the `rollback` command with its backup for an integration. Give the user that command.
