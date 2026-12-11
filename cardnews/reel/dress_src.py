# Ken Burns frames for dress.html from PD/CC photos (Wikimedia Commons 1920px thumbs) -> out/reel/dsrc/<clip>/%04d.jpg
# usage: python3 dress_src.py <photo dir>
#  rr_crop  = "Ronald Reagan and Princess Diana C31894-12 (cropped).jpg" (White House photo, PD)
#  dance_jt / dance_jt2 = "Princess Diana Dancing with John Travolta in Cross Hall at The White House - DPLA - 3842af.../a77162..." (PD)
#  portico  = "President Ronald Reagan Nancy Reagan Prince Charles and Princess Diana on The North Portico Before a Dinner - DPLA - d380e2..." (PD)
#  sothebys = "945 Madison Avenue - Sotheby's HQ (55512665684).jpg" (CC BY 4.0)
import sys,os
from PIL import Image,ImageFilter
D=sys.argv[1];O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','out','reel','dsrc')
def ease(u):return u*u*(3-2*u)
C={}
def img(n):
  if n not in C:C[n]=Image.open(f'{D}/{n}.jpg').convert('RGB')
  return C[n]
def shot(name,src,n,a,b,blur=0):
  if os.path.isdir(f'{O}/{name}') and len(os.listdir(f'{O}/{name}'))==n: print(name,'skip');return
  im=img(src);W,H=im.size;os.makedirs(f'{O}/{name}',exist_ok=True)
  for i in range(n):
    u=ease(i/max(1,n-1));cx,cy,w=[p+(q-p)*u for p,q in zip(a,b)];h=w*16/9
    cx=min(max(cx,w/2),W-w/2);cy=min(max(cy,h/2),H-h/2)
    fr=im.resize((1080,1920),Image.LANCZOS,box=(cx-w/2,cy-h/2,cx+w/2,cy+h/2))
    if blur:fr=fr.filter(ImageFilter.GaussianBlur(blur))
    fr.save(f'{O}/{name}/{i+1:04d}.jpg',quality=92)
  print(name,n)
shot('h1','rr_crop',64,(700,911,1020),(700,911,900))
shot('h2','dance_jt',84,(1270,640,720),(1270,640,650))
shot('a1','sothebys',255,(640,960,1080),(620,1000,960))
shot('b1','dance_jt2',168,(1300,640,720),(1300,640,640))
shot('c1','portico',303,(700,627,700),(980,627,650))
shot('d1','dance_jt',207,(880,640,720),(1230,640,690))
shot('e1','rr_crop',255,(960,911,1020),(760,900,900))
shot('f1','rr_crop',129,(700,900,900),(700,880,780))
shot('z1','dance_jt2',240,(1100,640,720),(1150,640,700),blur=10)
