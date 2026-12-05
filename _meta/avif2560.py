import glob,os
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
R=os.path.expanduser('~/hermes-workspace/outbound/maimuse-site')
for f in sorted(glob.glob(R+'/masters-12k/*-dat2x4.png')):
    slug=os.path.basename(f)[:-11]; out=f'{R}/site/public/img/{slug}-2560.avif'
    if os.path.exists(out): continue
    im=Image.open(f).convert('RGB'); r=im.resize((2560,round(im.height*2560/im.width)),Image.LANCZOS); r.save(out,quality=52,speed=7); print(slug,flush=True)
