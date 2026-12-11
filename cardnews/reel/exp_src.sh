#!/bin/bash
# Sources for exp.html (세상에서 제일 비싼 것 7) → cardnews/out/reel/xsrc/<clip>/%04d.jpg
# args: <scratch ex dir> <space footage dir (hs/cs webm)>
X=${1:?ex dir}; SP=${2:?sp dir}; O=$(dirname "$0")/../out/reel/xsrc; rm -rf "${O:?}"; mkdir -p $O
vf(){ mkdir -p $O/$1; ffmpeg -loglevel error -y -ss $3 -t $4 -i $2 -vf "$5,scale=1080:1920:flags=lanczos,unsharp=5:5:0.6,fps=30" -frames:v $(python3 -c "print(round($4*30))") -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
w(){ echo "crop=ih*9/16:ih:$1-ih*9/32:0"; }   # 9:16 window centered at x (source px)
# pan across a still: img, seconds, x0frac→x1frac, zoom (height scale)
pan(){ mkdir -p $O/$1; ffmpeg -loglevel error -y -loop 1 -t $3 -i $2 -vf "scale=-2:$6,crop=1080:1920:'(iw-1080)*($4+($5-$4)*t/$3)':'(ih-1920)/2',unsharp=3:3:0.4,fps=30" -frames:v $(python3 -c "print(round($3*30))") -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
# push-in on a still (zoompan), img seconds z1 cx cy
push(){ mkdir -p $O/$1; n=$(python3 -c "print(round($3*30))"); ffmpeg -loglevel error -y -i $2 -vf "scale=-2:3840,crop=2160:3840:'(iw-2160)*$5':0,zoompan=z='1+($4-1)*on/$n':x='(iw-iw/zoom)*$5':y='(ih-ih/zoom)*$6':d=$n:s=1080x1920:fps=30" -frames:v $n -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
I=$X/im; N=$X/n; V=$X/v
vf h1 $N/gr.mp4 12 0.9 "$(w 640)"
vf h2 $V/b2r.webm 54.2 1.0 "$(w 960)"
vf h3 $SP/hs.webm 33.0 1.0 "$(w 920)"
vf h4 $N/jw.mp4 28 1.0 "$(w 1000)"
pan h5 $I/c3.jpg 0.9 0.55 0.45 1920
pan a1 $I/c3.jpg 3.0 0.15 0.75 2000
push a2 $I/c1.jpg 2.5 1.25 0.45 0.5
pan a3 $I/c2.jpg 2.2 0.7 0.3 1920
push b1 $I/sm.jpg 4.5 1.9 0.47 0.18
push b2 $I/smo.jpg 2.5 1.3 0.5 0.5
vf c1 $V/b2r.webm 50.5 7.0 "$(w 960)"
vf d1 $SP/hs.webm 34.5 3.0 "$(w 920)"
vf d2 $SP/cs.webm 42.0 3.2 "$(w 960)"
vf e1 $N/jw.mp4 16.5 3.0 "$(w 1060)"
vf e2 $N/jw.mp4 27.0 3.5 "$(w 1000)"
[ -s $V/fd.webm ] && [ $(stat -c%s $V/fd.webm) -gt 100000 ] && vf f1 $V/fd.webm ${FD_SS:-10} 6.2 "$(w ${FD_X:-960})"
vf g1 $N/gr.mp4 10.5 5.5 "$(w 640)"
vf g2 $N/ev.mp4 1700 10.4 "setpts=PTS/4,$(w 640)"
vf z1 $N/gr.mp4 15 6.6 "$(w 640)"
