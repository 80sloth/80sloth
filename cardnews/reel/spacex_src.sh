#!/bin/bash
# Source clips for spacex.html (Wikimedia Commons transcodes) → cardnews/out/reel/ssrc/<clip>/%04d.jpg
# V = folder with nasa2.webm(720p) lv.webm(1080p) obama.webm(720p) catch.webm(1080p) 
V=${1:?video dir}; O=$(dirname "$0")/../out/reel/ssrc; rm -rf $O; mkdir -p $O
ex(){ mkdir -p $O/$1; ffmpeg -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "$5,fps=30" -q:v 4 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
ex h1 nasa2.webm 23.0 1.8 "crop=405:720:420:0,scale=1080:1920"
ex h2 lv.webm 7.2 1.6 "scale=1080:1920"
ex ob obama.webm 429 4.1 "crop=848:477:216:121,scale=1000:-2"
ex mk lv.webm 6.0 6.8 "crop=608:342:0:70,scale=1000:-2"
ex ct catch.webm 38 9.2 "setpts=PTS/1.2,crop=960:540:700:380,scale=1000:-2"
ex lf nasa2.webm 31 8.8 "scale=1000:-2"
