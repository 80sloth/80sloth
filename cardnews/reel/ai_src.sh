#!/bin/bash
# Source clips for ai.html → cardnews/out/reel/aisrc/<clip>/%04d.jpg
# V = folder with cs.mp4 (NASA "Hack Into Computer Science With NASA" jsc2022m000283, 1920x1080, public domain)
#     sc.mp4 (NASA Ames "Modular Supercomputing Facility" B-roll ARC-20190821-AAV3214, 1280x720, public domain)
V=${1:?video dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/aisrc; mkdir -p $O
ex(){ rm -rf "${O:?}/${1:?}"; mkdir -p $O/$1; case $2 in sc.mp4) w=405;h=720;; *) w=608;h=1080;; esac
 ffmpeg -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "fps=30,crop=$w:$h:$5:0,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5" -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
ex h1 cs.mp4 74.0 2.4 656
ex h2 sc.mp4 106.0 1.5 437
ex h3 cs.mp4 83.0 1.5 656
ex h4 cs.mp4 316.5 1.5 656
ex a1 cs.mp4 12.0 1.8 656
ex a2 cs.mp4 6.5 2.6 656
ex a3 cs.mp4 69.0 2.4 656
ex a4 sc.mp4 190.0 1.0 437
ex b1 cs.mp4 84.0 2.4 656
ex b2 sc.mp4 186.0 6.6 437
ex c1 cs.mp4 317.8 3.2 656
ex c2 cs.mp4 65.5 2.2 656
ex c3 sc.mp4 88.0 3.1 437
ex d1 cs.mp4 26.0 2.2 656
ex d2 sc.mp4 120.0 2.4 437
ex d3 sc.mp4 108.5 3.9 437
ex e1 cs.mp4 60.5 4.6 656
ex e2 sc.mp4 124.0 5.3 437
ex f1 sc.mp4 112.0 4.0 437
ex f2 sc.mp4 104.0 4.0 437
ex g1 sc.mp4 76.0 4.4 437
ex g2 sc.mp4 116.0 4.4 437
ex z1 sc.mp4 186.0 8.0 437
