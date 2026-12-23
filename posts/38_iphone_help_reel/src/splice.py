import numpy as np,wave,sys
def rd(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
def wr(p,a):
    w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(48000);w.writeframes(np.clip(a,-32768,32767).astype(np.int16).tobytes())
A=rd('a48.wav');R=48000
specs=[x.split(',') for x in sys.argv[2:]]
for st,en,f in specs:
    st,en=float(st),float(en);r=rd(f);i0,i1=int(st*R),int(en*R);n=i1-i0;r=np.pad(r,(0,max(0,n-len(r))))[:n]
    ref=np.sqrt(((A[i0-int(.3*R):i0]**2).mean()+(A[i1:i1+int(.3*R)]**2).mean())/2)
    r=r*(ref/(np.sqrt((r**2).mean())+1e-9))*1.1
    fd=int(.006*R);ramp=np.linspace(0,1,fd);seg=A[i0:i1].copy()
    r[:fd]=seg[:fd]*(1-ramp)+r[:fd]*ramp;r[-fd:]=r[-fd:]*(1-ramp)+seg[-fd:]*ramp;A[i0:i1]=r
wr(sys.argv[1],A)
