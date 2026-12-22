#!/bin/bash
cd "$(dirname "$0")"; set -e
BASE=(3.6 3.4 3.4 3.0 3.0 2.6 5.0)
D=(); for i in $(seq 0 6); do v=$(ffprobe -v error -show_entries format=duration -of csv=p=0 tts/t$i.wav); D[$i]=$(python3 -c "import math;print(max(${BASE[$i]},math.ceil(($v+0.3)*10)/10))"); done
echo "D: ${D[*]}"
C=(clips/7855642.mp4 clips/3121407.mp4 clips/5605995.mp4 clips/16587650.mp4 clips/18381569.mp4 clips/5387243.mp4 clips/9684396.mp4)
OFF=(2.0 3 170 3 1.5 5 24)
SP=(1 1 0.12 1 1 1 0.7)      # setpts factor (speed-up timelapse)
XF=(0.5 0.55 0.62 0.25 0.5 0.5 0.5)
FX=("" "" ",eq=saturation=1.6:contrast=1.08,colorbalance=rm=0.12:bm=-0.06" "" "" "" ",boxblur=10:1,eq=brightness=-0.28")
for i in $(seq 0 6); do
ffmpeg -loglevel error -y -ss ${OFF[$i]} -i ${C[$i]} -loop 1 -i png/s$i.png -filter_complex "[0:v]setpts=${SP[$i]}*(PTS-STARTPTS),fps=30,scale=-2:1920,crop=1080:1920:'min(max(0,iw*${XF[$i]}-540),iw-1080)':0,tpad=stop_mode=clone:stop_duration=8,zoompan=z='1+0.0009*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30${FX[$i]},setsar=1[c];[1:v]format=rgba,fade=in:st=0:d=0.15:alpha=1[o];[c][o]overlay=format=auto,format=yuv420p[v]" -map "[v]" -t ${D[$i]} -r 30 -c:v libx264 -crf 18 seg$i.mp4
done
ffmpeg -loglevel error -y $(for i in $(seq 0 6); do echo -i seg$i.mp4; done) -filter_complex "$(for i in $(seq 0 6); do printf "[$i:v]settb=1/30,setpts=PTS-STARTPTS,fps=30[v$i];"; done)$(for i in $(seq 0 6); do printf "[v$i]"; done)concat=n=7:v=1[v]" -map "[v]" -c:v libx264 -crf 18 video.mp4
in=""; fc=""; st=0
for i in $(seq 0 6); do in="$in -i tts/t$i.wav"; ms=$(python3 -c "print(int(($st+0.08)*1000))"); fc="$fc[$i:a]adelay=$ms|$ms[a$i];"; st=$(python3 -c "print($st+${D[$i]})"); done
fc="$fc$(for i in $(seq 0 6); do printf "[a$i]"; done)amix=inputs=7:normalize=0,apad,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
ffmpeg -loglevel error -y $in -filter_complex "$fc" -map "[a]" -t $st voice.wav
ffmpeg -loglevel error -y -i video.mp4 -i voice.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart reel.mp4
echo "done $st"
