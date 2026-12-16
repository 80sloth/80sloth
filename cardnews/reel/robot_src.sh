#!/bin/bash
# Source clips for robot.html (China News Service via Wikimedia Commons, CC BY 3.0) → cardnews/out/reel/rsrc/<clip>/%04d.jpg
# V = folder with eng.webm ("2025-3-17 Engine AI plays Axe Gang Dance", 720p) jn.webm ("2025-12-05 探访济南机器人6S中心", 720p)
V=${1:?video dir}; O=$(dirname "$0")/../out/reel/rsrc; rm -rf "${O:?}"; mkdir -p $O
C="crop=1102:620:89:0,scale=1000:-2"
ex(){ mkdir -p $O/$1; ffmpeg -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "$5,fps=30" -q:v 4 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
ex h1 eng.webm 76.4 1.8 "crop=405:720:400:0,scale=1080:1920"
ex h2 eng.webm 57.2 2.6 "crop=405:720:437:0,scale=1080:1920"
ex h3 eng.webm 80.0 0.9 "crop=405:720:437:0,scale=1080:1920"
ex r5 eng.webm 55.0 4.85 "$C"
ex r4a jn.webm 11.5 3.6 "$C"
ex r4b jn.webm 15.3 1.8 "$C"
ex r3a jn.webm 0.0 3.2 "$C"
ex r3b jn.webm 8.75 2.6 "$C"
ex r2 jn.webm 64.2 6.2 "$C"
ex r1a eng.webm 70.6 2.4 "$C"
ex r1b eng.webm 76.4 2.1 "$C"
ex r1c eng.webm 78.7 1.9 "$C"
