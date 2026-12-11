#!/bin/bash
# Source clips for quantum.html (Wikimedia Commons transcodes) → cardnews/out/reel/qsrc/<clip>/%04d.jpg
# V = folder with google1080.webm (Demonstrating_Quantum_Supremacy 1080p), ibmfast.webm, vance_full.webm (720p)
V=${1:?video dir}; O=$(dirname "$0")/../out/reel/qsrc; mkdir -p $O
ex(){ mkdir -p $O/$1; if [ "$5" = full ]; then vf="crop=608:1080:$6:0,scale=1080:1920"; else vf="scale=1000:-2"; fi
 mkdir -p $O/$1; ffmpeg -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "fps=30,$vf" -q:v 4 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
ex h1 google1080.webm 3.1 2.7 full 400
ex h2 google1080.webm 15.5 2.0 full 1000
ex vc vance_full.webm 1427.5 5.0 card
ex c1a google1080.webm 122.1 1.9 card
ex c1b google1080.webm 11.7 2.0 card
ex c1c google1080.webm 128.7 1.75 card
ex c1d google1080.webm 104.1 0.9 card
ex c1e google1080.webm 130.5 3.9 card
ex c1f google1080.webm 242.7 2.2 card
ex c3a google1080.webm 237.4 1.35 card
ex c3b google1080.webm 235.75 1.6 card
ex c3c google1080.webm 245.1 5.2 card
ex c4 ibmfast.webm 2 9.9 card
# Fed scene (White House "President Trump Tours the Federal Reserve (20250724)", public domain) — file copied as tr.webm into the video dir
ex fd1 tr.webm 14.0 4.6 card
ex fd2 tr.webm 103.0 4.6 card
