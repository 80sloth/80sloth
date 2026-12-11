#!/bin/bash
# Sources for fast.html (세상에서 제일 빠른 것 7) → cardnews/out/reel/fsrc/<clip>/%04d.jpg
# args: <scratch fa dir> <scratch ex dir (ISS gr/ev)> <scratch sp/v dir (Artemis mm)>
F=${1:?}; X=${2:?}; SP=${3:?}; O=$(dirname "$0")/../out/reel/fsrc; mkdir -p $O
vf(){ [ -s "$2" ] || { echo "$1 missing src"; return; }; rm -rf "${O:?}/$1"; mkdir -p $O/$1; ffmpeg -loglevel error -y -ss $3 -t $4 -i $2 -vf "$5,scale=1080:1920:flags=lanczos,unsharp=5:5:0.6,fps=30" -frames:v $(python3 -c "print(round($4*30))") -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
w(){ echo "crop=ih*9/16:ih:$1-ih*9/32:0"; }
N=$F/n; V=$F/v
vf h1 $N/pk.mp4 25.0 1.0 "$(w 1100)"
vf h2 $N/sat.mp4 100.5 1.0 "$(w 960)"
vf h3 $N/x15.mp4 1697 1.0 "$(w 960)"
vf h4 $V/sr.webm ${SR_H:-0} 1.0 "$(w ${SR_X:-960})"
vf h5 $V/ch.webm ${CH_H:-0} 1.3 "$(w ${CH_X:-960})"
vf a1 $V/ch.webm ${CH_A:-0} 6.47 "$(w ${CH_X:-960})"
vf b1 $V/sr.webm ${SR_A:-0} 3.8 "$(w ${SR_X:-960})"
vf b2 $V/${SR2F:-sr2.webm} ${SR_B:-0} 3.77 "$(w ${SR2_X:-960})"
vf c1 $N/x15.mp4 904.5 2.3 "$(w 900)"
vf c2 $N/x15.mp4 1114 2.3 "$(w 960)"
vf c3 $N/x15.mp4 1696 2.27 "$(w 1000)"
vf d1 $X/n/gr.mp4 10.5 4.3 "$(w 640)"
vf d2 $X/n/ev.mp4 1700 12.0 "setpts=PTS/4,$(w 640)"
vf e1 $N/sat.mp4 100.0 2.0 "$(w 960)"
vf e2 $N/sat.mp4 139.0 2.4 "$(w 960)"
vf e3 $N/sat.mp4 154.0 2.47 "$(w 960)"
vf f1 $SP/mm.webm 40.5 2.0 "$(w 960)"
vf f2 $SP/mm.webm 35.0 2.6 "$(w 960)"
vf f3 $N/pk.mp4 7.0 2.47 "$(w 1000)"
vf g1 $N/pk.mp4 5.0 2.5 "$(w 900)"
vf g2 $N/pk.mp4 22.0 3.0 "$(w 1150)"
vf g3 $N/pk.mp4 37.0 2.5 "$(w 1300)"
vf z1 $N/pk.mp4 43.0 6.6 "$(w 960)"
