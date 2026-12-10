#!/bin/bash
# Full-bleed vertical sources for space.html → cardnews/out/reel/spsrc/<clip>/%04d.jpg  (NASA / NOAA-CIRA, public domain)
V=${1:?video dir}; O=$(dirname "$0")/../out/reel/spsrc; rm -rf "${O:?}"; mkdir -p $O
G=${GN:-gn.webm}
# ex name file start dur prefilter   (prefilter must yield 9:16)
ex(){ mkdir -p $O/$1; ffmpeg -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "$5,scale=1080:1920:flags=lanczos,unsharp=5:5:0.7,fps=30" -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
w(){ echo "crop=608:1080:$(( $1 - 304 )):0"; }   # 16:9 1080p → 9:16 centered at x
ex h1 hs.webm 31.6 1.3 "$(w 920)"
ex h2 cs.webm 22.0 1.2 "$(w 960)"
ex h3 $G 8.0 1.2 "scale=608:1080"
ex h4 wb.webm 30.0 1.3 "scale=608:1080"
ex a1 hs.webm 35.0 3.6 "$(w 920)"
ex a2 cs.webm 42.0 4.4 "$(w 960)"
ex b1 mm.webm 31.6 2.0 "$(w 1300)"
ex b2 mm.webm 35.0 2.6 "$(w 960)"
ex b3 mm.webm 40.5 2.0 "$(w 960)"
ex c1 $G 6.6 8.8 "scale=608:1080"
ex d1 mm.webm 56.6 1.3 "$(w 960)"
ex d2 mm.webm 59.8 1.3 "$(w 900)"
mkdir -p $O/d3; ffmpeg -loglevel error -y -ss 61.3 -t 1.3 -i $V/mm.webm -filter_complex "setpts=3.2*PTS,split[a][b];[a]crop=608:1080:1040:0,scale=1080:1920,boxblur=30:2,eq=brightness=-0.08[bg];[b]crop=900:1080:894:0,scale=1080:1296:flags=lanczos,unsharp=5:5:0.7[fg];[bg][fg]overlay=0:300,minterpolate=fps=30:mi_mode=blend" -q:v 3 $O/d3/%04d.jpg; echo d3 $(ls $O/d3|wc -l)
ex e1 mm.webm 79.2 2.4 "$(w 960)"
ex e2 mm.webm 92.8 2.2 "$(w 1000)"
ex e3 mm.webm 101.2 2.75 "$(w 960)"
ex f1 wb.webm 18.0 3.5 "scale=608:1080"
ex f2 wb.webm 29.7 5.0 "scale=608:1080"
mkdir -p $O/g1; ffmpeg -loglevel error -y -i $V/jp.webm -vf "setpts=2.1*PTS,crop=540:960:34:100,eq=contrast=1.3,scale=1080:1920:flags=lanczos,fps=30" -q:v 3 $O/g1/%04d.jpg; echo g1 $(ls $O/g1|wc -l)
ex z1 $G 28.0 7.6 "scale=608:1080"
