#!/bin/bash
# Source clips for meme2.html (scene viewport 1080x1400) → cardnews/out/reel/meme2src/<clip>/%04d.jpg
# V = folder with: asmr.webm (Wikimedia Commons "ASMR MUKBANG｜CHOCOLATE MARSHMALLOW KINDER RICE CAKE ... 초코찰떡 마시멜로 디저트39", mellowrie ASMR, CC BY 3.0, 720p transcode)
#   seoul63.webm ("View-of-Seoul-from63-Building-2019-7-27", Nesnad, CC BY-SA 4.0), cookie.webm ("Cookies baking", Beachfront B-Roll, CC BY 3.0)
V=${1:?video dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/meme2src; mkdir -p $O
ex(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete
 IFS=x read w h < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 $V/$2); cw=$((h*1080/1400))
 ffmpeg -nostdin -loglevel error -y -ss $3 -t $4 -i $V/$2 -vf "${6:-}fps=30,crop=$cw:$h:$5:0,scale=1080:1400:flags=lanczos,unsharp=5:5:0.5,eq=saturation=1.12:contrast=1.04" -q:v 3 $O/$1/%04d.jpg; echo $1 $(ls $O/$1|wc -l); }
ex dzk1 asmr.webm 236.0 2.7 362
ex dzk2 asmr.webm 646.5 2.6 362
ex btd1 asmr.webm 196.5 2.4 380
ex btd2 asmr.webm 509.5 2.4 362
ex yar seoul63.webm 3.0 5.0 560
ex old seoul63.webm 24.0 5.0 500
ex out cookie.webm 9.0 5.0 540
