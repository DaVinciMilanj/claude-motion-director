# Contact sheet: python scripts/sheet.py <dir of f_XXXX.png> <out prefix> [per sheet]   (needs Pillow)
import sys, glob, os
from PIL import Image, ImageDraw
src, out, per = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv)>3 else 8
files = sorted(glob.glob(os.path.join(src, '*.png')))
tw, th = 270, 480
for k in range(0, len(files), per):
    chunk = files[k:k+per]; cols = 4
    rows = (len(chunk)+cols-1)//cols
    S = Image.new('RGB', (cols*tw, rows*(th+24)), 'white'); d = ImageDraw.Draw(S)
    for i, f in enumerate(chunk):
        im = Image.open(f).convert('RGB').resize((tw, th))
        x, y = (i%cols)*tw, (i//cols)*(th+24)
        S.paste(im, (x, y+24)); d.text((x+6, y+5), os.path.basename(f)[2:-4]+'s', fill='black')
    S.save(f'{out}_{k//per}.jpg', quality=88)
