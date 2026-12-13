#!/bin/bash
# Source clips for meme.html → cardnews/out/reel/memesrc/<clip>/%04d.jpg
# V = folder with: seoul63.webm (Wikimedia Commons "View-of-Seoul-from63-Building-2019-7-27", Nesnad, CC BY-SA 4.0)
#   cookie.webm ("Cookies baking", Beachfront B-Roll, CC BY 3.0)
#   en.mp4 / cs.mp4 / ed.mp4 / sc.mp4 = NASA (public domain, see ai_src.sh)
V=${1:?video dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/memesrc; mkdir -p $O
ex(){ [ -f $V/$2 ] || { echo "skip $1"; return; }; mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete
 IFS=x read w h < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 $V/$2)
 if [ $w -lt $h ]; then vf="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920"; else cw=$((h*9/16)); x=${5:-$(((w-cw)/2))}; vf="crop=$cw:$h:$x:0,scale=1080:1920:flags=lanczos"; fi
 ffmpeg -nostdin -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "${6:-}fps=30,$vf,unsharp=5:5:0.4" -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
ex seoul seoul63.webm 0.5 4.7
ex cookie cookie.webm 2.0 5.6
ex mochi cookie.webm 13.0 3.2 1100
ex geoje en.mp4 35.5 2.1 466 setpts=2*PTS,
ex street seoul63.webm 9.0 3.2 400
ex oreo cs.mp4 74.0 2.4 656 setpts=1.6*PTS,
ex city seoul63.webm 18.0 4.2
ex old seoul63.webm 24.0 5.0 500
ex slow sc.mp4 112.0 2.8 437 setpts=2*PTS,
ex phone ed.mp4 57.0 1.9 60 setpts=2*PTS,
ex sky seoul63.webm 3.0 5.0 900
ex globe en.mp4 12.0 3.0 656 setpts=2*PTS,
ex globe2 seoul63.webm 30.0 7.6
