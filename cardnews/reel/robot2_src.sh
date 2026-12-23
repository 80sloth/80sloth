#!/bin/bash
# Full-bleed square sources for robot2.html (pan room) → cardnews/out/reel/r2src/<clip>/%04d.jpg  (China News Service, CC BY 3.0)
V=${1:?video dir}; O=$(dirname "$0")/../out/reel/r2src; rm -rf "${O:?}"; mkdir -p $O
ex(){ mkdir -p $O/$1; ffmpeg -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "crop=720:720:$5:0,scale=1920:1920:flags=lanczos,unsharp=5:5:0.6,fps=30" -q:v 5 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
ex h1 eng.webm 76.4 1.8 200
ex h2 eng.webm 57.2 2.6 300
ex h3 eng.webm 80.0 0.9 200
ex r5 eng.webm 55.0 4.85 300
ex r4a jn.webm 11.5 3.6 280
ex r4b jn.webm 15.3 1.8 280
ex r3a jn.webm 0.0 3.2 280
ex r3b jn.webm 8.75 2.6 280
ex r2 jn.webm 64.2 6.2 60
ex r1a eng.webm 70.6 2.4 200
ex r1b eng.webm 76.4 2.1 240
ex r1c eng.webm 78.7 1.9 200
