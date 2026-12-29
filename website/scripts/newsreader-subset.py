#!/usr/bin/env python3
"""Cut the Newsreader files the site serves from @fontsource-variable/newsreader (Latin subset, variable wght and opsz).

The Latin file is 129 KB and the italic 144 KB, yet the public pages use the italic for one headline word. This writes
three smaller files into src/fonts/ (src/newsreader.css declares them):

- newsreader-core-normal.woff2: printable ASCII, common punctuation and a few marks, both axes kept, so every size and weight renders
  exactly as before. Almost every page needs only this file.
- newsreader-rest-normal.woff2: the rest of fontsource's Latin range. The browser fetches it only for a character in it.
- newsreader-headline-italic.woff2: the italic glyphs of the marked word in the English home headline (InspirationPage.tsx,
  titleMark), and the space, served as a face of the same family that wins for those characters. Other italic text
  keeps fontsource's full italic files.

Run after upgrading @fontsource-variable/newsreader or changing the headline word; `npm test` checks the files cover it.
Needs fonttools and brotli (pip install fonttools brotli). Usage: python3 scripts/newsreader-subset.py
"""
import io
import pathlib
from fontTools import subset
from fontTools.ttLib import TTFont

root = pathlib.Path(__file__).resolve().parent.parent
files = root / 'node_modules/@fontsource-variable/newsreader/files'
out = root / 'src/fonts'

# fontsource's Latin unicode-range for this font (newsreader/opsz.css).
LATIN = [(0x0000, 0x00FF), 0x0131, (0x0152, 0x0153), (0x02BB, 0x02BC), 0x02C6, 0x02DA, 0x02DC, 0x0304, 0x0308, 0x0329,
         (0x2000, 0x206F), 0x20AC, 0x2122, 0x2191, 0x2193, 0x2212, 0x2215, 0xFEFF, 0xFFFD]
# Must match the unicode-range of the core face in src/newsreader.css.
# ASCII, the punctuation the copy uses, and the marks and letter reference titles use most (GEOFORM® is on the home). Other accented
# letters cost about 300 bytes each, 18 KB for all of Latin-1, so a page that shows one fetches the rest file instead.
CORE = [(0x0020, 0x007E), 0x00A0, 0x00A9, 0x00AE, 0x00B0, 0x00B7, 0x00C9, 0x00D7, 0x00E9, (0x2013, 0x2014), (0x2018, 0x2019),
        (0x201C, 0x201D), 0x2022, 0x2026, 0x2122]
HEADLINE = 'best'


def expand(ranges):
    return {c for r in ranges for c in (range(r[0], r[1] + 1) if isinstance(r, tuple) else [r])}


def cut(source, codepoints, target):
    font = TTFont(files / source)
    options = subset.Options()
    options.layout_features = ['*']  # keep kerning, ligatures and the variable-font substitutions (rvrn)
    options.name_IDs = ['*']
    options.notdef_outline = True
    options.flavor = 'woff2'
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=sorted(codepoints))
    subsetter.subset(font)
    buffer = io.BytesIO()
    font.save(buffer)
    (out / target).write_bytes(buffer.getvalue())
    print(f'{target}: {len(buffer.getvalue())} bytes, {len(font.getGlyphOrder())} glyphs')


out.mkdir(exist_ok=True)
cut('newsreader-latin-opsz-normal.woff2', expand(CORE), 'newsreader-core-normal.woff2')
cut('newsreader-latin-opsz-normal.woff2', expand(LATIN) - expand(CORE), 'newsreader-rest-normal.woff2')
# The space too: Chrome takes an element's first available font to be the first face whose range has U+0020, so without it the em
# would still download the full italic for its line metrics.
cut('newsreader-latin-opsz-italic.woff2', {ord(c) for c in HEADLINE + ' '}, 'newsreader-headline-italic.woff2')
