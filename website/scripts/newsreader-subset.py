#!/usr/bin/env python3
"""Cut the Newsreader files the site serves from @fontsource-variable/newsreader (variable wght 200-800 and opsz 6-72).

Two axes made the preloaded core 90 KB. The site draws thin (200) type at 26-96 px, nearly all of it 32 px and up, and 400-500 type
at 13-28 px, so weight and optical size move together. These files keep one axis, wght 200-500, drawn between two masters:

- 200 at optical size 48, the size of the page and section titles;
- 500 at optical size 18, the size of the small headings.

AVAR places 300 and 400 where the mix is closest to Newsreader's own 300 at 24 px and 400 at 17-28 px (on average within 0.8% and
0.4% of the em). Two masters cost 26 KB for the core; a third, exact 400 would cost 9 KB more.

Written to src/fonts/, declared in src/newsreader.css:

- newsreader-core-normal.woff2: printable ASCII, common punctuation and a few marks. Almost every page needs only this file.
- newsreader-rest-normal.woff2, -latin-ext-normal.woff2, -vietnamese-normal.woff2: the other characters, in fontsource's own ranges.
  scripts/newsreader-used.mjs cuts them to the characters the site's text uses at build time; these whole files are the
  fallback for any other character.
- newsreader-headline-italic.woff2: the italic glyphs of the marked word in the English home headline (InspirationPage.tsx,
  titleMark), and the space, served as a face of the same family that wins for those characters. Other italic text
  keeps fontsource's full italic files.

Run after upgrading @fontsource-variable/newsreader or changing the headline word; `npm test` checks the files cover it.
Needs fonttools and brotli (pip install fonttools==4.69.1 brotli). Usage: python3 scripts/newsreader-subset.py
"""
import io
import pathlib
import re
from fontTools import subset, varLib
from fontTools.designspaceLib import AxisDescriptor, DesignSpaceDocument, SourceDescriptor
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

root = pathlib.Path(__file__).resolve().parent.parent
package = root / 'node_modules/@fontsource-variable/newsreader'
out = root / 'src/fonts'

# (weight, optical size) of the two masters, and where the weights between them sit from 0 (the first) to 1 (the second).
LIGHT, STRONG = (200, 48), (500, 18)
AVAR = [(200, 0), (300, .49), (400, .83), (500, 1)]
# Must match the unicode-range of the core face in src/newsreader.css.
# ASCII, the punctuation the copy uses, and the marks and letter reference titles use most (GEOFORM® is on the home). A page that
# shows another accented letter fetches the cut of the rest file instead.
CORE = [(0x0020, 0x007E), 0x00A0, 0x00A9, 0x00AE, 0x00B0, 0x00B7, 0x00C9, 0x00D7, 0x00E9, (0x2013, 0x2014), (0x2018, 0x2019),
        (0x201C, 0x201D), 0x2022, 0x2026, 0x2122]
HEADLINE = 'best'


def expand(ranges):
    return {c for r in ranges for c in (range(r[0], r[1] + 1) if isinstance(r, tuple) else [r])}


def fontsource_range(name):
    """The unicode-range fontsource declares for one of its roman files."""
    css = (package / 'opsz.css').read_text()
    value = re.search(rf'newsreader-{name}-opsz-normal\.woff2[^}}]*unicode-range:\s*([^;}}]+)', css).group(1)
    return {c for r in value.split(',') for a, _, b in [r.strip()[2:].partition('-')] for c in range(int(a, 16), int(b or a, 16) + 1)}


def reopen(font):
    buffer = io.BytesIO()
    font.save(buffer)
    return TTFont(io.BytesIO(buffer.getvalue()))


def cut(source, codepoints, target):
    font = TTFont(package / 'files' / source)
    options = subset.Options()
    options.layout_features = ['*']  # keep kerning, ligatures and the figure styles
    options.name_IDs = ['*']
    options.notdef_outline = True
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=sorted(codepoints))
    subsetter.subset(font)
    font.flavor = None
    space = DesignSpaceDocument()
    axis = AxisDescriptor(tag='wght', name='Weight', minimum=LIGHT[0], default=LIGHT[0], maximum=STRONG[0], map=AVAR)
    space.addAxis(axis)
    for (weight, optical), at in ((LIGHT, 0), (STRONG, 1)):
        master = instancer.instantiateVariableFont(reopen(font), {'wght': weight, 'opsz': optical})
        space.addSource(SourceDescriptor(name=f'{weight}', font=master, location={'Weight': at}))
    built, _, _ = varLib.build(space, exclude=['MVAR'])
    built.flavor = 'woff2'
    built.save(out / target)
    print(f'{target}: {(out / target).stat().st_size} bytes, {len(built.getGlyphOrder())} glyphs')


if __name__ == '__main__':
    out.mkdir(exist_ok=True)
    core = expand(CORE)
    cut('newsreader-latin-opsz-normal.woff2', core, 'newsreader-core-normal.woff2')
    cut('newsreader-latin-opsz-normal.woff2', fontsource_range('latin') - core, 'newsreader-rest-normal.woff2')
    for name in ('latin-ext', 'vietnamese'):
        cut(f'newsreader-{name}-opsz-normal.woff2', fontsource_range(name), f'newsreader-{name}-normal.woff2')
    # The space too: Chrome takes an element's first available font to be the first face whose range has U+0020, so without it the em
    # would still download the full italic for its line metrics.
    cut('newsreader-latin-opsz-italic.woff2', {ord(c) for c in HEADLINE + ' '}, 'newsreader-headline-italic.woff2')
