#!/bin/bash
# Source clips for ai.html → cardnews/out/reel/aisrc/<clip>/%04d.jpg  (all NASA, public domain)
# V = folder with cs.mp4 (NASA "Hack Into Computer Science With NASA" jsc2022m000283, 1920x1080)
#     sc.mp4 (NASA Ames "Modular Supercomputing Facility" B-roll ARC-20190821-AAV3214, 1280x720)
#     en.mp4 (NASA Goddard "Lights of Human Activity Shine in NASA's Image of Earth at Night" GSFC_20170412_Lights_m12573, 1920x1080)
#     ed.mp4 (NASA Goddard "NASA Celebrates Earth Day and the Amazing Tech..." GSFC_20180417_EarthDay_m12929, 1920x1080)
V=${1:?video dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/aisrc; mkdir -p $O
ex(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete; case $2 in sc.mp4) w=405;h=720;; *) w=608;h=1080;; esac
 ffmpeg -nostdin -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "${6:-}fps=30,crop=$w:$h:$5:0,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5" -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
ex h1 cs.mp4 74.0 2.4 656
ex h2 cs.mp4 82.0 1.5 656
ex h3 sc.mp4 106.0 1.5 437
ex h4 cs.mp4 316.5 1.5 656
ex a1 cs.mp4 6.5 2.6 656
ex a2 cs.mp4 12.0 1.8 656
ex a3 cs.mp4 84.0 2.4 656
ex a4 sc.mp4 186.0 3.2 437
ex b1 cs.mp4 64.5 2.6 656
ex b6 en.mp4 14.8 2.35 656 setpts=2*PTS,
ex b2 cs.mp4 317.8 3.2 656
ex b3 cs.mp4 69.0 2.4 656
ex b4 en.mp4 35.5 2.05 466 setpts=2*PTS,
ex b5 ed.mp4 57.0 1.2 60 setpts=2*PTS,
ex d1 cs.mp4 26.0 2.2 656
ex d2 en.mp4 27.0 3.0 656
ex d3 sc.mp4 112.0 2.6 437
ex e1 cs.mp4 60.0 4.4 656
ex e2 cs.mp4 60.3 2.75 656 setpts=2*PTS,
ex f1 en.mp4 12.0 2.6 656 setpts=2*PTS,
ex f2 sc.mp4 104.0 4.4 437
ex f3 en.mp4 25.0 2.6 656
ex g1 en.mp4 4.0 2.9 656 setpts=2*PTS,
ex g2 sc.mp4 76.0 2.8 437
ex g3 en.mp4 30.0 3.1 656
ex z1 sc.mp4 186.0 9.8 437
