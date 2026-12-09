<!-- Written for Variant Design. The rules come from vibedesign.tips tip 007 (https://vibedesign.tips/007-type-switches/, Kubai, @kubai087; checked 2026-12-09); the text is original. Companion to typography.md, which is unchanged. -->
# Chinese and Mixed-Script Text

Read this with `typography.md` when the interface copy is Chinese, or mixes Chinese with Latin words and numbers. The rules are CSS progressive enhancements: they need no polyfill and fall back to the browser's default where unsupported. Scope the Chinese-only rules with `:lang(zh)`, and set `lang` on `<html>` or on the element.

## Rules

1. **Headings:** `text-wrap: balance` on h1–h3, card titles and hero lines, so a single word is not left alone on the last line. It works on short text only; Chrome balances up to six lines.
2. **Body copy and list items:** `text-wrap: pretty`. Bind short phrases with non-breaking spaces. Keep a number and its unit together with U+00A0.
3. **Measure:** set a paragraph's width to a whole number of characters, for example `max-width: 26em` at the paragraph's own font size.
4. **Justification:** `text-align: justify` only for long Chinese paragraphs. Do not justify captions, buttons, short text, mostly-English text, or columns narrower than about 15 characters; the gaps look uneven there.
5. **Chinese and Latin spacing:** `text-autospace: normal` on Chinese text. Do not also type spaces into the copy. Leave code, inputs and monospaced text alone.
6. **Opening brackets at a line start:** `text-spacing-trim: trim-start` on Chinese UI text without a first-line indent. Long-form text that uses indents should keep the space-first behaviour instead. This property is Chrome-only for now.
7. **Chinese headings with no spaces:** insert word-boundary markers with a segmenter such as BudouX, then apply `word-break: keep-all`, `overflow-wrap: anywhere` and `text-wrap: balance`. Never use `keep-all` without break points, and never on body text.
8. **Do not set `line-break: anywhere`.** It disables the browser's rules for punctuation at a line start or end. Use `overflow-wrap: anywhere` for unbroken strings. Canvas, SVG and hand-wrapped JavaScript text need manual line handling.
9. **Translations:** CSS cannot stop a longer translation from overflowing. Where several phrasings mean the same thing, pick the one that fits its container.

Source: vibedesign.tips tip 007 (https://vibedesign.tips/007-type-switches/).
