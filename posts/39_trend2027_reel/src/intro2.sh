#!/bin/bash
cd "$(dirname "$0")"; set -e; D=${1:-2}
# file start cropY
A=("clips/3c.mp4 1.0 420" "clips/1.mp4 2.0 420" "clips/4c.mp4 0.0 300" "clips/5.mp4 5.0 420" "clips/8.mp4 3.0 330" "clips/9.mp4 6.0 420")
in=""; fc=""; i=0
for a in "${A[@]}"; do set -- $a; in="$in -ss $2 -t $D -i $1"; fc="$fc[$i:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,crop=1080:1080:0:$3,scale=587:587,crop=356:587,fps=30,setsar=1[t$i];"; i=$((i+1)); done
X=(0 362 724 0 362 724); Y=(0 0 0 593 593 593)
fc="${fc}color=black:s=1080x1920:r=30:d=$D[b0];"
for j in 0 1 2 3 4 5; do fc="$fc[b$j][t$j]overlay=${X[$j]}:${Y[$j]}:shortest=1[b$((j+1))];"; done
fc="$fc[b6][6:v]overlay,format=yuv420p[v]"
ffmpeg -loglevel error -y $in -loop 1 -t $D -i png/intro2.png -f lavfi -t $D -i anullsrc=r=48000:cl=stereo -filter_complex "$fc" -map "[v]" -map 7:a -t $D -c:v libx264 -crf 18 -c:a aac -ar 48000 seg00.mp4
