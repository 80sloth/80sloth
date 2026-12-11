#!/bin/bash
# Source clips for human.html (Wikimedia Commons 1080p transcodes) → cardnews/out/reel/hsrc/<clip>/%04d.jpg
# V = folder with forge.webm (Smithy- steel forging (2), CC BY 3.0), call.webm (Calligraphy demonstration ... Tallinn, CC BY-SA 4.0),
#     jcall.webm (Introduction to Japanese Calligraphy Class (973116), PD/DVIDS), lp.webm (Beachfront B-Roll Record Background, CC BY 3.0),
#     violin.webm ("Luthierra eta biolina", CC BY-SA 4.0), glass.webm (ANU "The art of glass", CC BY 3.0), carver.webm (MASTER CARVER AT WORK By Green Wilfred Somoni, CC BY-SA 4.0), loom.webm (Handloom, CC BY-SA 4.0)
V=${1:?video dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/hsrc; mkdir -p $O
ex(){ rm -rf "${O:?}/${1:?}"; mkdir -p $O/$1; ffmpeg -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "fps=30,crop=608:1080:$5:0,scale=1080:1920:flags=lanczos,unsharp=5:5:0.5" -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
ex h1 glass.webm 18.0 1.55 750
ex h2 forge.webm 2.0 1.25 500
ex h3 glass.webm 150.0 1.25 560
ex h4 glass.webm 132.3 1.75 464
ex a1 jcall.webm 14.0 4.0 420
ex a2 jcall.webm 33.6 3.5 760
ex b1 call.webm 18.0 7.6 700
ex d1 glass.webm 17.2 3.6 750
ex d2 glass.webm 132.0 3.5 464
ex d3 glass.webm 158.0 2.2 560
ex e1 violin.webm 144.0 3.5 656
ex e2 violin.webm 101.5 2.5 1100
ex f1 forge.webm 14.0 6.4 556
ex z1 forge.webm 22.0 8.2 560
