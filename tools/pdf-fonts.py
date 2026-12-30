"""Makes the small font files that go inside the PDF notes (public/fonts/pdf).

Only needed when a lesson uses a character the PDF fonts don't have yet (npm test says so).
    pip install fonttools
    python3 tools/pdf-fonts.py FOLDER
FOLDER holds sans.ttf (Source Sans 3, wght), bric.ttf (Bricolage Grotesque, opsz wdth wght) and
extra.ttf (Noto Sans Math), all from https://github.com/google/fonts under the SIL Open Font License.
"""
import json, os, sys
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.subset import Options, Subsetter

src, root = Path(sys.argv[1]), Path(__file__).resolve().parent.parent
out = root / 'public/fonts/pdf'
used = set()
for d in ('lessons', 'examples', 'js'):
    for f in (root / 'public' / d).glob('*.js'):
        if f.name != 'toys.js': used |= set(f.read_text('utf8'))
used |= {chr(c) for r in (range(0x20, 0x7f), range(0xa0, 0x100), range(0x391, 0x3ca), range(0x2070, 0x208f)) for c in r}
used |= set('–‘’“”•…′″⁄←↑→↓↔⇌⇒−√∝∞∫∮≈≠≡≤≥∑∂∇∆·×÷°✓')
used = {ord(c) for c in used if ord(c) >= 32}

def cut(font, chars, name):
    o = Options(); o.layout_features = []; o.hinting = False; o.notdef_outline = True; o.glyph_names = False; o.name_IDs = [1, 2, 6, 13]; o.drop_tables += ['STAT', 'GDEF', 'GPOS', 'GSUB', 'MATH', 'DSIG', 'gasp', 'BASE', 'avar', 'meta']
    s = Subsetter(o); s.populate(unicodes=chars); s.subset(font); font.save(out / name)
    print(name, len(font.getGlyphOrder()), os.path.getsize(out / name))

have = None
for name, file, axes in (('text.ttf', 'sans.ttf', {'wght': 400}), ('bold.ttf', 'sans.ttf', {'wght': 600}), ('head.ttf', 'bric.ttf', {'opsz': 18, 'wdth': 100, 'wght': 600})):
    f = instantiateVariableFont(TTFont(src / file), axes); cmap = set(f.getBestCmap())
    if name == 'text.ttf': have = cmap
    cut(f, used & cmap, name)
x = TTFont(src / 'extra.ttf'); need = used - have; cut(x, need, 'extra.ttf')
print('not in any font:', ''.join(chr(c) for c in sorted(need - set(x.getBestCmap() or {}))))
