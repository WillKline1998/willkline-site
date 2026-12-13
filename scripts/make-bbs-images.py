"""Builds THE BLACK BOX SUITE's per-plug-in Lab images (public/lab/bbs/) from the itch.io kit's real editor stills.
Run: uv run -q --with pillow python scripts/make-bbs-images.py
Sources: ~/Projects/black-box-suite-release/itch/<product>/images/*.png (fresh offscreen renders of each plug-in's own
editor at its current version; regenerate them there with tools/render_stills.sh, never mock them up).
Every picture is written at two widths (WEBP) for srcset, and src/lib/black-box-suite-images.json records each file's
pixel size, so the pages can set width/height (no layout shift). Thumbnails for the suite page's cards are 16:9 crops.
Separate from make-lab-images.py on purpose: that one also re-captures the live home page."""
import json, os
from PIL import Image

SRC = os.path.expanduser('~/Projects/black-box-suite-release/itch/')
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(REPO, 'public/lab/bbs/')
MANIFEST = os.path.join(REPO, 'src/lib/black-box-suite-images.json')
os.makedirs(OUT, exist_ok=True)

# (product, output name, source file, optional crop box). Heroes and states keep the whole editor (natural aspect).
PICTURES = [
    ('crank', 'crank-editor', 'crank-01-editor.png', None),
    ('crank', 'crank-cranked', 'crank-03-cranked-ring-die-off.png', None),
    ('crank', 'crank-presets', 'crank-02-factory-presets.png', None),
    ('reflector', 'reflector-editor', 'reflector-01-editor.png', None),
    ('reflector', 'reflector-crystal-cave', 'reflector-03-crystal-cave-drift.png', None),
    ('reflector', 'reflector-presets', 'reflector-02-factory-presets.png', None),
    ('haywire', 'haywire-editor', 'haywire-01-editor.png', None),
    ('haywire', 'haywire-black-box', 'haywire-03-black-box-and-dice.png', None),
    ('haywire', 'haywire-presets', 'haywire-02-factory-presets.png', None),
    ('retort', 'retort-editor', 'retort-01-editor.png', None),
    ('retort', 'retort-black-box', 'retort-03-black-box.png', None),
    ('retort', 'retort-freeze', 'retort-04-freeze.png', None),
    ('retort', 'retort-presets', 'retort-02-factory-presets.png', None),
    ('thresher', 'thresher-effect', 'thresher-02-effect-pitch-spread.png', None),
    ('thresher', 'thresher-black-box', 'thresher-03-effect-black-box.png', None),
    ('thresher', 'thresher-instrument', 'thresher-01-instrument-sample.png', None),
    ('thresher', 'thresher-instrument-notes', 'thresher-04-instrument-notes.png', None),
    ('roygbiv', 'roygbiv-editor', 'roygbiv-01-editor-kaleidoscope.png', None),
    ('roygbiv', 'roygbiv-dissonance', 'roygbiv-03-dissonance-zone.png', None),
    ('roygbiv', 'roygbiv-dice', 'roygbiv-04-dice.png', None),
    ('roygbiv', 'roygbiv-presets', 'roygbiv-02-factory-presets.png', None),
]
# Card thumbnails: 16:9 crops (x, y, width) of each hero still; height = width * 9/16.
THUMBS = [
    ('crank', 'crank-thumb', 'crank-01-editor.png', (260, 230, 1280)),
    ('reflector', 'reflector-thumb', 'reflector-01-editor.png', (500, 270, 880)),
    ('haywire', 'haywire-thumb', 'haywire-01-editor.png', (560, 290, 800)),
    ('retort', 'retort-thumb', 'retort-01-editor.png', (360, 140, 1200)),
    ('thresher', 'thresher-thumb', 'thresher-02-effect-pitch-spread.png', (600, 80, 1200)),
    ('roygbiv', 'roygbiv-thumb', 'roygbiv-01-editor-kaleidoscope.png', (0, 0, 1500)),
]

manifest = {}

def write(im, name, widths, q):
    files = {}
    for w in widths:
        r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        fn = f'{name}-{r.width}.webp'
        r.save(OUT + fn, 'WEBP', quality=q, method=6)
        files[r.width] = (fn, r.height, os.path.getsize(OUT + fn))
    big = max(files)
    manifest[name] = {
        'src': f'/lab/bbs/{files[big][0]}', 'width': big, 'height': files[big][1],
        'srcSet': ', '.join(f'/lab/bbs/{fn} {w}w' for w, (fn, _, _) in sorted(files.items())),
    }
    print(name, {w: f'{h}px {s // 1024}k' for w, (fn, h, s) in files.items()})

for product, name, src, crop in PICTURES:
    im = Image.open(SRC + f'{product}/images/{src}').convert('RGB')
    if crop: im = im.crop(crop)
    write(im, name, (720, 1440), 84)

for product, name, src, (x, y, w) in THUMBS:
    im = Image.open(SRC + f'{product}/images/{src}').convert('RGB')
    write(im.crop((x, y, x + w, y + w * 9 // 16)), name, (480, 800), 82)

with open(MANIFEST, 'w') as f:
    json.dump(manifest, f, indent=1, sort_keys=True); f.write('\n')
print('manifest:', len(manifest), 'entries')
