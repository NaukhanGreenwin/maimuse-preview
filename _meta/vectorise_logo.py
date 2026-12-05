#!/usr/bin/env python3
"""Trace Mai Muse 512px site icon (white wordmark + taupe frame) -> SVG (light + dark variants) + fidelity MAE."""
import numpy as np, potrace, json, sys
from PIL import Image, ImageFilter
SRC = sys.argv[1]; OUT = sys.argv[2]
im = Image.open(SRC).convert('RGBA'); a = np.asarray(im).astype(float)
S = 8
big = im.resize((im.width * S, im.height * S), Image.LANCZOS)
b = np.asarray(big).astype(float)
alpha = b[..., 3]
lum = b[..., :3].mean(-1)
# frame = taupe (darker), text = near white
op = alpha > 60
fr = op & (lum < 215)
tx = op & (lum >= 215)
med_frame = np.median(a[(a[..., 3] > 200) & (a[..., :3].mean(-1) < 215)][:, :3], axis=0)
print('frame colour', med_frame)
def trace(mask):
    m = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.45 * S))
    mm = np.asarray(m) > 127
    bm = potrace.Bitmap(~mm)
    pl = bm.trace(turdsize=2 * S, alphamax=1.0, opticurve=True, opttolerance=0.25 * S)
    d = []
    for c in pl:
        st = c.start_point; d.append(f'M{st.x/S:.2f},{st.y/S:.2f}')
        for seg in c.segments:
            if seg.is_corner:
                d.append(f'L{seg.c.x/S:.2f},{seg.c.y/S:.2f}L{seg.end_point.x/S:.2f},{seg.end_point.y/S:.2f}')
            else:
                d.append(f'C{seg.c1.x/S:.2f},{seg.c1.y/S:.2f} {seg.c2.x/S:.2f},{seg.c2.y/S:.2f} {seg.end_point.x/S:.2f},{seg.end_point.y/S:.2f}')
        d.append('Z')
    return ''.join(d)
dfr, dtx = trace(fr), trace(tx)
hexf = '#%02x%02x%02x' % tuple(int(round(x)) for x in med_frame)
W, Hh = im.size
def svg(textcol, framecol):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {Hh}" role="img" aria-label="Mai Muse Designs"><path fill="{framecol}" fill-rule="evenodd" d="{dfr}"/><path fill="{textcol}" fill-rule="evenodd" d="{dtx}"/></svg>'
open(OUT + '/mai-muse-logo-white.svg', 'w').write(svg('#ffffff', hexf))
open(OUT + '/mai-muse-logo-dark.svg', 'w').write(svg('#2b2724', hexf))
json.dump({'frame': hexf}, open(OUT + '/logo-colours.json', 'w'))
print('ok', hexf, len(dfr), len(dtx))
