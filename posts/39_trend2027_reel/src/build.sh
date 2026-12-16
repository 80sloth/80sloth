#!/bin/bash
# clips/1.mp4..10.mp4 (+ clips/0.mp4 인트로) 넣고 실행. 각 3초, 세로 1080x1920로 크롭.
cd "$(dirname "$0")"; set -e
mk(){ ffmpeg -loglevel error -y -ss ${4:-0} -t $3 -i "$1" -i "$2" -filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1[b];[b][1]overlay,format=yuv420p" -an -c:v libx264 -crf 18 "$5"; }
mk clips/0.mp4 png/intro.png 2.0 0 seg00.mp4
for i in $(seq 1 10); do mk clips/$i.mp4 png/k$i.png 3.0 0 seg$(printf %02d $i).mp4; done
ffmpeg -loglevel error -y -loop 1 -t 4 -i png/end.png -vf fps=30,format=yuv420p -c:v libx264 -crf 18 seg11.mp4
ls seg*.mp4 | sed "s/^/file '/;s/$/'/" > list.txt
ffmpeg -loglevel error -y -f concat -i list.txt -c copy reel_noaudio.mp4
echo done
