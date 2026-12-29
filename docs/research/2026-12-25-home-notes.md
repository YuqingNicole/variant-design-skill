# Home redesign: the note speaks (2026-12-25)

The owner chose direction A. The line we write about each piece is now what a reader sees on the home page and on the Web, Interface and Design in motion tabs. The rules are in `docs/design-system.md` §12.20.

In every picture, the left side is the live site on 2026-12-25 and the right side is this change, built with production settings.

| | First screen | Scrolled |
|---|---|---|
| `/` at 1440 | ![](2026-12-25-home-notes/en-1440-top.jpg) | ![](2026-12-25-home-notes/en-1440-scrolled.jpg) |
| `/zh` at 1440 | ![](2026-12-25-home-notes/zh-1440-top.jpg) | ![](2026-12-25-home-notes/zh-1440-scrolled.jpg) |
| `/` at 390 | ![](2026-12-25-home-notes/en-390-top.jpg) | ![](2026-12-25-home-notes/en-390-scrolled.jpg) |
| `/zh` at 390 | ![](2026-12-25-home-notes/zh-390-top.jpg) | ![](2026-12-25-home-notes/zh-390-scrolled.jpg) |

Dark mode at 1440 and 390, and the tablet width of 820 (this change only):

![](2026-12-25-home-notes/dark-and-tablet.jpg)

## Limits

- Checked in Chrome only, not in Safari or Firefox.
- In production English, 57 of 278 notes have all three parts, against 222 of 488 in Chinese. Only those can be a lead, so many groups on later English pages have none.
- The header is wider than the screen at 820px in English. The live site has the same fault, and this change does not touch it.
