# Hook frames for quantum.html from "25 BTC Gold Casascius coin 2011" (Gage Skidmore, CC BY-SA 3.0, Wikimedia Commons, 1920px thumb)
# usage: python3 quantum_hook.py photo.jpg outdir   -> outdir/h1, outdir/h2 (1080x1920 jpg, 30fps)
import sys,os
from PIL import Image,ImageOps
im=Image.open(sys.argv[1]).convert('RGB');W,H=im.size;O=sys.argv[2]
from PIL import ImageFilter
CX,CY=974,649            # coin centre in the 1920px image
SC=0.78;TY=600           # coin scale, coin centre y on canvas
st=im.crop((0,0,460,H)).resize((round(460*1920/H),1920),Image.LANCZOS)   # coin-free red felt strip
bg=Image.new('RGB',(st.width*2,1920));bg.paste(st,(0,0));bg.paste(ImageOps.mirror(st),(st.width,0))
cv=bg.crop(((bg.width-1080)//2,0,(bg.width-1080)//2+1080,1920)).filter(ImageFilter.GaussianBlur(24))
fg=im.crop((0,30,W,H-40)).resize((round(W*SC),round((H-70)*SC)),Image.LANCZOS)
fx=round(CX*SC)-540;fy=TY-round((CY-30)*SC);fg=fg.crop((fx,0,fx+1080,fg.height))
mask=Image.new('L',fg.size,255);m=mask.load()
for y in range(fg.height):
  v=int(255*min(1,y/90,(fg.height-1-y)/140))
  for x in range(1080): m[x,y]=v
cv.paste(fg,(0,fy),mask)
def ease(u):return 1-(1-u)**3
def shot(name,n,z0,z1,cy0,cy1):
  os.makedirs(f'{O}/{name}',exist_ok=True)
  for i in range(n):
    u=ease(i/(n-1));z=z0+(z1-z0)*u;cy=cy0+(cy1-cy0)*u;w=1080/z;h=1920/z
    cv.resize((1080,1920),Image.LANCZOS,box=(540-w/2,cy-h/2,540+w/2,cy+h/2)).save(f'{O}/{name}/{i+1:04d}.jpg',quality=93)
shot('h1',82,1.0,1.06,960,906)
shot('h2',61,1.10,1.15,880,840)
