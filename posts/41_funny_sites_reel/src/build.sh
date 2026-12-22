#!/bin/bash
cd "$(dirname "$0")"; set -e
BASE=(2.6 3.0 2.4 3.0 3.0 3.4 4.4)
D=(); for i in $(seq 0 6); do v=$(ffprobe -v error -show_entries format=duration -of csv=p=0 tts/t$i.wav); D[$i]=$(python3 -c "import math;print(max(${BASE[$i]},math.ceil(($v+0.35)*10)/10))"); done
echo "D: ${D[*]}"
D34=$(python3 -c "print(2.8+${D[3]})")
C=(x clips/cat.mp4 clips/horse.mp4 clips/sansa.mp4 clips/sansa.mp4 clips/slop.mp4)
OFF=(0 21 2.0 2.8 $D34 0)
# hook: 2x2 grid
ffmpeg -loglevel error -y -ss 4 -i clips/cat.mp4 -ss 5 -i clips/horse.mp4 -ss 3.4 -i clips/sansa.mp4 -ss 2 -i clips/slop.mp4 -loop 1 -i png/s0.png -filter_complex "color=c=0x111111:s=1080x1920:r=30:d=${D[0]}[bg];[0:v]scale=536:-2,crop=536:721[a];[1:v]scale=536:-2,crop=536:721[b];[2:v]scale=536:-2,crop=536:721[c];[3:v]scale=536:-2,crop=536:721,tpad=stop_mode=clone:stop_duration=5[d];[bg][a]overlay=0:474[x1];[x1][b]overlay=544:474[x2];[x2][c]overlay=0:1199[x3];[x3][d]overlay=544:1199[x4];[x4][4:v]overlay=format=auto,format=yuv420p[v]" -map "[v]" -t ${D[0]} -r 30 -c:v libx264 -crf 18 seg0.mp4
for i in 1 2 3 4 5; do
ffmpeg -loglevel error -y -ss ${OFF[$i]} -i ${C[$i]} -loop 1 -i png/s$i.png -filter_complex "color=c=0x111111:s=1080x1920:r=30:d=${D[$i]}[bg];[0:v]tpad=stop_mode=clone:stop_duration=6,setpts=PTS-STARTPTS,zoompan=z='1+0.0008*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1450:fps=30[c];[bg][c]overlay=0:470[x];[x][1:v]overlay=format=auto,format=yuv420p[v]" -map "[v]" -t ${D[$i]} -r 30 -c:v libx264 -crf 18 seg$i.mp4
done
ffmpeg -loglevel error -y -loop 1 -t ${D[6]} -i png/end.png -vf fps=30,format=yuv420p -c:v libx264 -crf 18 seg6.mp4
ffmpeg -loglevel error -y $(for i in $(seq 0 6); do echo -i seg$i.mp4; done) -filter_complex "$(for i in $(seq 0 6); do printf "[$i:v]settb=1/30,setpts=PTS-STARTPTS,fps=30[v$i];"; done)$(for i in $(seq 0 6); do printf "[v$i]"; done)concat=n=7:v=1[v]" -map "[v]" -c:v libx264 -crf 18 video.mp4
in=""; fc=""; st=0
for i in $(seq 0 6); do in="$in -i tts/t$i.wav"; ms=$(python3 -c "print(int(($st+0.1)*1000))"); fc="$fc[$i:a]adelay=$ms|$ms[a$i];"; st=$(python3 -c "print($st+${D[$i]})"); done
fc="$fc$(for i in $(seq 0 6); do printf "[a$i]"; done)amix=inputs=7:normalize=0,apad,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
ffmpeg -loglevel error -y $in -filter_complex "$fc" -map "[a]" -t $st voice.wav
ffmpeg -loglevel error -y -i video.mp4 -i voice.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart reel.mp4
echo "done $st"
