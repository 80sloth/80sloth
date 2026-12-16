#!/bin/bash
cd "$(dirname "$0")"; set -e
OFF=(2 1 2 6.3 1 4 3 3 2 6 3)
mk(){ ffmpeg -loglevel error -y -ss $4 -t $3 -i "$1" -loop 1 -t $3 -i "$2" -f lavfi -t $3 -i anullsrc=r=48000:cl=stereo -filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,zoompan=z='1+0.0012*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30[b];[b][1:v]overlay=format=auto,format=yuv420p[v]" -map "[v]" -map 2:a -c:v libx264 -crf 18 -c:a aac -ar 48000 -shortest "$5"; }
[ -f clips/3c.mp4 ] && { OFF[3]=0; }
mk clips/0.mp4 png/intro.png 2.0 ${OFF[0]} seg00.mp4
for i in $(seq 1 10); do c=clips/$i.mp4; [ $i = 3 ] && [ -f clips/3c.mp4 ] && c=clips/3c.mp4; mk $c png/k$i.png 3.0 ${OFF[$i]} seg$(printf %02d $i).mp4; done
ffmpeg -loglevel error -y -loop 1 -t 4 -i png/end.png -f lavfi -t 4 -i anullsrc=r=48000:cl=stereo -vf fps=30,format=yuv420p -c:v libx264 -crf 18 -c:a aac -ar 48000 -shortest seg11.mp4
ls seg*.mp4 | sed "s/^/file '/;s/$/'/" > list.txt
ffmpeg -loglevel error -y -f concat -i list.txt -c:v libx264 -crf 18 -c:a aac -movflags +faststart reel.mp4
echo done
