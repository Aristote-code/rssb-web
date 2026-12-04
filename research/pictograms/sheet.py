# Contact sheet: every pictogram at 400px and 64px on the indigo gradient, and in the 96px site tile.
import sys
from PIL import Image, ImageDraw
src = sys.argv[1]; out = sys.argv[2]
names = ["pension","medical","mutuelle","maternity-leave","occupational-hazards","ejoheza","individuals","employers","health-facilities"]
def grad(w,h):
    top=(0x2a,0x1d,0x8f); bot=(0x11,0x0b,0x3c); im=Image.new("RGB",(w,h)); px=im.load()
    for y in range(h):
        t=y/max(h-1,1); c=tuple(int(top[i]+(bot[i]-top[i])*t) for i in range(3))
        for x in range(w): px[x,y]=c
    return im
cell=420; W=cell*5; H=cell*2+150+170
sheet=grad(W,H); d=ImageDraw.Draw(sheet)
for i,n in enumerate(names):
    try: im=Image.open(f"{src}/{n}.png").convert("RGBA")
    except Exception as e: print("missing",n); continue
    big=im.resize((400,400),Image.LANCZOS); x=(i%5)*cell+10; y=(i//5)*cell+10
    sheet.paste(big,(x,y),big); d.text((x+6,y+6),n,fill=(200,200,255))
    s=im.resize((64,64),Image.LANCZOS); sx=20+i*110; sy=cell*2+30
    sheet.paste(s,(sx,sy),s)
    # 96 tile as on the site: rounded indigo tile with the art at 84%
    tile=Image.new("RGBA",(96,96),(0,0,0,0)); td=ImageDraw.Draw(tile); td.rounded_rectangle((0,0,95,95),16,fill=(0x1c,0x13,0x64,255))
    a=im.resize((80,80),Image.LANCZOS); tile.paste(a,(8,8),a)
    sheet.paste(tile,(20+i*110,cell*2+170),tile)
# white strip to check the light case
sheet.save(out); print(out, sheet.size)
