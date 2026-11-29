"""Rebuilds the Lab images in public/lab/ from their real sources (re-run when a source changes, e.g. the
BLACK BOX SUITE mark). Run: uv run -q --with pillow python scripts/make-lab-images.py
Sources live outside this repo, on Will's Mac: the brand package (~/Projects/black-box-suite-brand), CRANK's UI
screenshots (~/Projects/crank/juce-ui/screenshots), karlheinz's release-prep shots (~/Projects/karlheinz-release/shots)
and visualizer sketch (~/Desktop/Brain/Projects/karlheinz-visualizer-shots), Headroom's README screenshot, DingDong's
own face art, and a fresh capture of the LIVE home page (README rule: never mock content). Cards are 16:9."""
import subprocess, tempfile
from PIL import Image
OUT='/Users/willkline/Projects/willkline-site/public/lab/'
import os; os.makedirs(OUT, exist_ok=True)
S = tempfile.mkdtemp() + '/'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
def shot(url, out, budget=10000):
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', f'--screenshot={out}',
                    '--window-size=1600,900', f'--virtual-time-budget={budget}', url], check=True, capture_output=True)
with open(S + 'dd.html', 'w') as f:
    f.write('<!doctype html><body style="margin:0;width:1600px;height:900px;background:#0b0d0b;display:flex;'
            'align-items:center;justify-content:center"><img src="file://' + OUT.replace('/lab/', '/dingdong/') +
            'dingdong-happy.svg" style="height:820px;width:820px"></body>')
shot('file://' + S + 'dd.html', S + 'dd.png', 3000)
shot('https://willkline.net/', S + 'site.png')

def pad169(im, bg, W=1600):
    H = W*9//16
    im = im.copy(); im.thumbnail((W-80, H-80), Image.LANCZOS)
    c = Image.new('RGB', (W, H), bg); c.paste(im, ((W-im.width)//2, (H-im.height)//2), im if im.mode=='RGBA' else None)
    return c

def save(im, name, q=86):
    im.save(OUT+name, 'WEBP', quality=q, method=6); print(name, im.size, os.path.getsize(OUT+name))

# THE BLACK BOX SUITE: horizontal lockup (dark) on CRANK slate-900, with clear space
L = Image.open('/Users/willkline/Projects/black-box-suite-brand/wordmark/png/bbs-lockup-horizontal-on-dark-2400w.png').convert('RGBA')
L.thumbnail((1360, 1360), Image.LANCZOS)
c = Image.new('RGB', (1600, 900), (0x13, 0x16, 0x1A)); c.paste(L, ((1600-L.width)//2, (900-L.height)//2), L)
c.save(OUT+'black-box-suite.png', optimize=True); print('black-box-suite.png', c.size, os.path.getsize(OUT+'black-box-suite.png'))

# CRANK at 11 (inline, natural aspect): the WHOLE plugin window, header "THE BLACK BOX SUITE / NO. 1" included.
# Source = the suite-header build in Max's vst~ (tests/hosttest_labshot.maxpat, 220 Hz tone in, crank 11), a native
# 1x window capture. Only the macOS title bar (top 29 px) is cut; the rounded window corners are filled with the
# plugin's own slate so nothing transparent shows on the page.
src = Image.open('/Users/willkline/Projects/crank/juce-ui/screenshots/suite_crank_11_maxhost.png').convert('RGBA')
cr = Image.new('RGB', src.size, (19, 23, 26)); cr.paste(src, (0, 0), src)
save(cr.crop((0, 29, src.width, src.height)), 'crank-suite-at-11.webp', 90)

# karlheinz: the main window with five tracks playing as the hero (Will: the FX rack alone was too bland for it).
# 08 is a full-screen capture of the sequencer window in Live (4 drum tracks at 4/3/5/7 beats + one audio loop);
# the window body crops to exactly 16:9. Inline: its SYNC strip, the FX rack (natural aspect), the creature sketch.
K = '/Users/willkline/Projects/karlheinz-release/shots/'
main = Image.open(K+'08_sequencer_5_tracks_in_live.png').convert('RGB')
save(main.crop((62, 57, 1370, 793)), 'karlheinz-tracks.webp', 90)
save(main.crop((62, 57, 1370, 232)), 'karlheinz-sync.webp', 90)
fx = Image.open(K+'06_fx_window_in_live.png').convert('RGB').crop((62, 74, 1332, 762))
save(fx, 'karlheinz-fx.webp')
blob = Image.open('/Users/willkline/Desktop/Brain/Projects/karlheinz-visualizer-shots/spike-blob-after-slashes.png').convert('RGB')
save(blob.crop((0, 28, 640, 508)), 'karlheinz-creature-sketch.webp', 90)

# Headroom: the README's widget screenshot on a quiet ground
w = Image.open('/Users/willkline/Projects/headroom/docs/screenshots/widget.png').convert('RGB')
c = Image.new('RGB', (960, 540), (0xE4, 0xE1, 0xDA)); c.paste(w, ((960-w.width)//2, (540-w.height)//2))
save(c, 'headroom.webp', 90)

# DingDong + willkline.net: rendered/captured live
save(Image.open(S+'dd.png').convert('RGB'), 'dingdong.webp', 90)
save(Image.open(S+'site.png').convert('RGB'), 'willkline-net.webp', 84)
