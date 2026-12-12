#!/bin/bash
# Vertical NOAA/CIRA satellite loops (CIRA Satellite Library originals, 1080x1920) for earth.html → cardnews/out/reel/esrc/<clip>/%04d.jpg (public domain)
# ex name file slow frames [start dur]  : slow down K×, then ping-pong to fill exactly <frames> frames @30fps
V=${1:?video dir}; O=$(dirname "$0")/../out/reel/esrc; rm -rf "${O:?}"; mkdir -p $O
ex(){ local d=$O/$1 t=$O/_tmp; rm -rf "${t:?}"; mkdir -p $d $t
  ffmpeg -loglevel error -y ${5:+-ss $5} ${6:+-t $6} -i $V/$2 -vf "crop=962:1710:59:210,setpts=$3*PTS,minterpolate=fps=30:mi_mode=blend,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5" -q:v 3 $t/%04d.jpg
  local n=$(ls $t|wc -l) i=0 k=1 dir=1
  while [ $i -lt $4 ]; do i=$((i+1)); cp $t/$(printf %04d $k).jpg $d/$(printf %04d $i).jpg
    if [ $n -gt 1 ]; then k=$((k+dir)); if [ $k -gt $n ]; then dir=-1; k=$((n-1)); elif [ $k -lt 1 ]; then dir=1; k=2; fi; fi; done
  rm -rf "${t:?}"; echo $1 src=$n out=$(ls $d|wc -l); }
ex h1 po.mp4 1 30
ex h2 ki.mp4 1 30 2.0
ex h3 la.mp4 1 30 4
ex h4 e2.mp4 1.5 45
ex s1 ty.mp4 1.6 233
ex s2 po.mp4 1.8 216
ex s3 la.mp4 1 201
ex s4 ki.mp4 2 260
ex s5 cv.mp4 1 237
ex s6 w4.mp4 1 251
ex s7 e1.mp4 2.8 201
ex z1 ch.mp4 1 210
