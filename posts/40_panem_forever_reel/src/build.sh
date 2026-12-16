#!/bin/bash
cd "$(dirname "$0")"; set -e
C=(clips/5925295.mp4 clips/4903221.mp4 clips/c2.mp4 clips/8189161.mp4 clips/6948934.mp4 clips/9898442.mp4)
OFF=(1 3 0 1 4 2)
BASE=(2.5 3.0 3.0 2.4 2.4 2.4 4.0)
D=(); for i in $(seq 0 6); do v=$(ffprobe -v error -show_entries format=duration -of csv=p=0 tts/t$i.wav); D[$i]=$(python3 -c "import math;print(max(${BASE[$i]},math.ceil(($v+0.35)*10)/10))"); done
echo "D: ${D[*]}"
mk(){ ffmpeg -loglevel error -y -ss $4 -t $3 -i "$1" -loop 1 -t $3 -i "$2" -filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,zoompan=z='1+0.0015*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30[b];[b][1:v]overlay=format=auto,format=yuv420p[v]" -map "[v]" -t $3 -c:v libx264 -crf 18 "$5"; }
for i in $(seq 0 5); do mk ${C[$i]} png/s$i.png ${D[$i]} ${OFF[$i]} seg$i.mp4; done
ffmpeg -loglevel error -y -loop 1 -t ${D[6]} -i png/end.png -vf fps=30,format=yuv420p -c:v libx264 -crf 18 seg6.mp4
ffmpeg -loglevel error -y $(for i in $(seq 0 6); do echo -i seg$i.mp4; done) -filter_complex "$(for i in $(seq 0 6); do printf "[$i:v]settb=1/30,setpts=PTS-STARTPTS,fps=30[v$i];"; done)$(for i in $(seq 0 6); do printf "[v$i]"; done)concat=n=7:v=1[v]" -map "[v]" -c:v libx264 -crf 18 video.mp4
in=""; fc=""; st=0
for i in $(seq 0 6); do in="$in -i tts/t$i.wav"; ms=$(python3 -c "print(int(($st+0.1)*1000))"); fc="$fc[$i:a]adelay=$ms|$ms[a$i];"; st=$(python3 -c "print($st+${D[$i]})"); done
fc="$fc$(for i in $(seq 0 6); do printf "[a$i]"; done)amix=inputs=7:normalize=0,apad,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
ffmpeg -loglevel error -y $in -filter_complex "$fc" -map "[a]" -t $st voice.wav
ffmpeg -loglevel error -y -i video.mp4 -i voice.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart reel.mp4
echo "done $st"
