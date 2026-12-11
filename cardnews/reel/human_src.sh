#!/bin/bash
# Source clips for human.html (Wikimedia Commons 1080p transcodes) → cardnews/out/reel/hsrc/<clip>/%04d.jpg
# V = folder with forge.webm (Smithy- steel forging (2), CC BY 3.0), call.webm (Calligraphy demonstration ... Tallinn, CC BY-SA 4.0),
#     jcall.webm (Introduction to Japanese Calligraphy Class (973116), PD/DVIDS), lp.webm (Beachfront B-Roll Record Background, CC BY 3.0),
#     carver.webm (MASTER CARVER AT WORK By Green Wilfred Somoni, CC BY-SA 4.0), loom.webm (Handloom, CC BY-SA 4.0)
V=${1:?video dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/hsrc; mkdir -p $O
ex(){ rm -rf $O/$1; mkdir -p $O/$1; ffmpeg -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "fps=30,crop=608:1080:$5:0,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5" -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
ex h1 forge.webm 2.0 1.5 500
ex h2 jcall.webm 15.0 1.2 420
ex h3 carver.webm 16.0 1.2 860
ex h4 forge.webm 8.5 1.7 560
ex a1 jcall.webm 14.0 4.0 420
ex a2 jcall.webm 33.6 3.5 760
ex b1 call.webm 18.0 7.6 700
ex c1 lp.webm 4.0 6.5 200
ex d1 carver.webm 15.0 6.0 860
ex d2 carver.webm 25.0 3.2 650
ex e1 loom.webm 21.0 6.0 1150
ex f1 forge.webm 14.0 6.4 556
ex z1 forge.webm 22.0 8.2 560
