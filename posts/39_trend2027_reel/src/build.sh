#!/bin/bash
# 대사(tts/t0..t11.wav) 길이에 맞춰 장면 길이를 자동으로 정하고 렌더
cd "$(dirname "$0")"; set -e
OFF=(2 1 2 6.3 1 4 3 3 2 6 3)
dur(){ ffprobe -v error -show_entries format=duration -of csv=p=0 tts/t$1.wav; }
D=(); for i in $(seq 0 11); do v=$(dur $i); D[$i]=$(python3 -c "import math;v=$v;b=2.0 if $i==0 else (4.0 if $i==11 else 3.0);print(max(b,math.ceil((v+0.35)*10)/10))"); done
echo "durations: ${D[*]}"
mk(){ ffmpeg -loglevel error -y -ss $4 -t $3 -i "$1" -loop 1 -t $3 -i "$2" -f lavfi -t $3 -i anullsrc=r=48000:cl=stereo -filter_complex "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,zoompan=z='1+0.0012*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30[b];[b][1:v]overlay=format=auto,format=yuv420p[v]" -map "[v]" -map 2:a -c:v libx264 -crf 18 -c:a aac -ar 48000 -shortest "$5"; }
./intro2.sh ${D[0]}
ORD=(0 10 4 5 6 7 8 1 2 3 9)
for p in $(seq 1 10); do i=${ORD[$p]}; c=clips/$i.mp4; o=${OFF[$i]}; [ -f clips/${i}c.mp4 ] && { c=clips/${i}c.mp4; o=0; }; mk $c png/p$p.png ${D[$i]} $o seg$(printf %02d $p).mp4; done
ffmpeg -loglevel error -y -loop 1 -t ${D[11]} -i png/end.png -f lavfi -t ${D[11]} -i anullsrc=r=48000:cl=stereo -vf fps=30,format=yuv420p -c:v libx264 -crf 18 -c:a aac -ar 48000 -shortest seg11.mp4
ffmpeg -loglevel error -y $(for f in seg*.mp4; do echo -i $f; done) -filter_complex "$(for i in $(seq 0 11); do printf "[$i:v]settb=1/30,setpts=PTS-STARTPTS,fps=30[v$i];"; done)$(for i in $(seq 0 11); do printf "[v$i]"; done)concat=n=12:v=1[v]" -map "[v]" -c:v libx264 -crf 18 -an video.mp4
# 대사 배치: 각 장면 시작 + 0.12s
in=""; fc=""; st=0
SEQ=(0 10 4 5 6 7 8 1 2 3 9 11)
for q in $(seq 0 11); do i=${SEQ[$q]}; in="$in -i tts/t$i.wav"; ms=$(python3 -c "print(int(($st+0.12)*1000))"); fc="$fc[$q:a]adelay=$ms|$ms[a$q];"; st=$(python3 -c "print($st+${D[$i]})"); done
fc="$fc$(for i in $(seq 0 11); do printf "[a$i]"; done)amix=inputs=12:normalize=0,apad,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
ffmpeg -loglevel error -y $in -filter_complex "$fc" -map "[a]" -t $st voice.wav
ffmpeg -loglevel error -y -i video.mp4 -i voice.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart reel.mp4
echo "done $st"
