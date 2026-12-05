#!/usr/bin/env python3
"""DAT2 4x (faithful real-photo model) -> 12K long-edge master (Lanczos) + web derivatives (AVIF<=1920, WebP all).
Run with ~/.hermes/tools/sr-venv/bin/python. One process only."""
import os, sys, json, time
sys.path.insert(0, os.path.expanduser('~/hermes-workspace/outbound/artistic-site/tools'))
from PIL import Image, ImageOps
Image.MAX_IMAGE_PIXELS = None
import sr12k

ROOT = os.path.expanduser('~/hermes-workspace/outbound/maimuse-site')
H = ROOT + '/harvest/igfull/'
JOBS = [
    ('maya', ROOT + '/brand/maya/maya-soueileh-original.jpg'),
    ('dental-reception', H + 'DXhi8NlkVTu_01.jpg'),
    ('dental-desk', H + 'DXhi8NlkVTu_02.jpg'),
    ('dental-shelves', H + 'DXhi8NlkVTu_03.jpg'),
    ('dental-corridor', H + 'DXhi8NlkVTu_04.jpg'),
    ('dental-lounge', H + 'DXhi8NlkVTu_05.jpg'),
    ('dental-lounge-green', H + 'DXhi8NlkVTu_06.jpg'),
    ('dental-nook', H + 'DXhi8NlkVTu_07.jpg'),
    ('dental-consult', H + 'DXhi8NlkVTu_09.jpg'),
    ('dental-operatory', H + 'DXhi8NlkVTu_11.jpg'),
    ('dining', H + 'CbQ6KlOLjqx_01.jpg'),
    ('sconce', H + 'CfHm9pXJXb__01.jpg'),
    ('kitkat-bath', H + 'CnSM86KJP7a_01.jpg'),
    ('nursery', H + 'Ck_S1EqrEC3_01.jpg'),
    ('powder-vis', H + 'C2lIzcBLenT_01.jpg'),
    ('materials', H + 'DE773idJS3B_01.jpg'),
]
WEB = ROOT + '/site/public/img'
M12 = ROOT + '/masters-12k'
os.makedirs(WEB, exist_ok=True); os.makedirs(M12, exist_ok=True)
log = []
only = sys.argv[1:]
for slug, src in JOBS:
    if only and slug not in only:
        continue
    t = time.time()
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    sr = sr12k.upscale(im)  # 4x
    long = 12000
    s = long / max(sr.size)
    m = sr.resize((round(sr.width * s), round(sr.height * s)), Image.LANCZOS)
    if slug == 'maya':
        m.save(ROOT + '/brand/maya/maya-soueileh-12k.png', optimize=False, compress_level=3)
    else:
        m.save(f'{M12}/{slug}-12k.jpg', quality=95, subsampling=0)
    del m
    widths = [640, 960, 1280, 1920, 2560, 3840]
    if sr.width > sr.height and slug != 'materials':
        widths.append(5120)
    for w in widths:
        r = sr.resize((w, round(sr.height * w / sr.width)), Image.LANCZOS)
        r.save(f'{WEB}/{slug}-{w}.webp', quality=80, method=5)
        if w <= 1920:
            r.save(f'{WEB}/{slug}-{w}.avif', quality=55, speed=6)
        if w == 1280:
            r.save(f'{WEB}/{slug}-{w}.jpg', quality=82)
    sr.save(f'{M12}/{slug}-dat2x4.png', compress_level=1)
    log.append({'slug': slug, 'src': src, 'src_size': im.size, 'dat2x4': sr.size, 'secs': round(time.time() - t, 1)})
    print(log[-1], flush=True)
    json.dump(log, open(M12 + '/upscale_log.json', 'w'), indent=1)
print('DONE', flush=True)
