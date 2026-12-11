# Hook frames for quantum.html from "IBM Q at CES" photo (Lars Ploughman, CC BY-SA 2.0, Wikimedia Commons, 1920px thumb)
# usage: python3 quantum_hook.py photo.jpg outdir   -> outdir/h1, outdir/h2 (1080x1920 jpg, 30fps)
import sys,os
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB');W,H=im.size;O=sys.argv[2]
def ease(u):return 1-(1-u)**3
def shot(name,n,c0,c1):
  os.makedirs(f'{O}/{name}',exist_ok=True)
  for i in range(n):
    u=ease(i/(n-1));cx,cy,w=[a+(b-a)*u for a,b in zip(c0,c1)];h=w*16/9
    im.resize((1080,1920),Image.LANCZOS,box=(cx-w/2,cy-h/2,cx+w/2,cy+h/2)).save(f'{O}/{name}/{i+1:04d}.jpg',quality=93)
shot('h1',82,(W/2,H/2,1742),(W/2,H*0.44,1480))   # whole chandelier, slow push-in
shot('h2',61,(880,1480,1180),(880,1440,1040))     # gold coil detail, ~native res
