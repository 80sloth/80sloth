#!/bin/bash
# Source clips for drone.html → cardnews/out/reel/drsrc/<clip>/%04d.jpg
# V = folder with ds1/ds2/ds3.webm ("Valdosta USA 250 Celebration, Drone show part 1/2/3", Wikimedia Commons, CC BY 4.0, vertical 608x1080 transcodes)
#     fw2.webm ("Close-up fireworks during Lunar New Year celebration in Zhongshan, China, 2026", JaydenChao, CC BY 4.0) — optional
V=${1:?video dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/drsrc; mkdir -p $O
ex(){ rm -rf "${O:?}/${1:?}"; mkdir -p $O/$1; ffmpeg -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "fps=30,crop=${6:-608}:1080:$5:0,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5" -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
ex h1 fw2.webm 2.6 1.6 656
ex h2 ds2.webm 305.0 1.2 0
ex h3 ds3.webm 82.0 1.2 0
ex h4 ds1.webm 124.0 1.4 0
ex a1 ds3.webm 100.0 4.0 0
ex a2 ds3.webm 132.0 3.0 0
ex b1 ds3.webm 262.0 3.5 0
ex b2 ds3.webm 316.0 3.6 0
if [ -s $V/fw2.webm ] && [ $(stat -c%s $V/fw2.webm) -gt 100000 ]; then ex c1 fw2.webm ${FW:-24} 3.6 656; else ex c1 ds1.webm 20.0 3.6 0; fi
ex c2 ds3.webm 276.0 4.8 0
ex d1 ds2.webm 132.0 3.7 0
ex d2 ds2.webm 205.0 3.8 0
ex e1 ds1.webm 64.0 2.6 0
ex e2 ds1.webm 81.0 3.6 0
ex f1 ds1.webm 126.0 1.3 0
ex f2 ds1.webm 152.0 1.3 0
ex f3 ds2.webm 165.0 1.3 0
ex f4 ds2.webm 270.0 1.3 0
ex f5 ds2.webm 310.0 1.3 0
ex f6 ds3.webm 64.0 1.3 0
ex f7 ds3.webm 85.0 1.3 0
ex f8 ds2.webm 331.0 1.7 0
ex z1 ds3.webm 158.0 8.0 0
