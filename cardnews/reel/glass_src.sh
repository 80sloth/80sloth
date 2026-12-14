# usage: bash reel/glass_src.sh <video dir>   (run from cardnews/)
V=${1:?video dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/glasssrc; mkdir -p $O; echo -n "window.CNT={" > $O/counts.js
ex(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete
 ffmpeg -nostdin -loglevel error -y -ss $3 -t $4 -i $V/$2.webm -vf "fps=30,crop=$5,scale=1080:1400:flags=lanczos,unsharp=5:5:0.4,eq=saturation=1.08" -q:v 3 $O/$1/%04d.jpg
 n=$(ls $O/$1|wc -l); echo $1 $n; echo -n "\"$1\":$n," >> $O/counts.js; }
exf(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete
 ffmpeg -nostdin -loglevel error -y -ss $3 -t $4 -i $V/$2.webm -filter_complex "fps=30,split=3[a][b][c];[b]crop=$5,gblur=sigma=25[fb];[c]crop=$6,gblur=sigma=25[fc];[a][fb]overlay=$7[a1];[a1][fc]overlay=$8,split[m][n];[m]crop=833:1080:540:0,scale=1080:1400,boxblur=40:2,eq=brightness=-0.2[bg];[n]crop=1080:1080:$9:0[fg];[bg][fg]overlay=0:160,unsharp=5:5:0.4,eq=saturation=1.08" -q:v 3 $O/$1/%04d.jpg
 n=$(ls $O/$1|wc -l); echo $1 $n; echo -n "\"$1\":$n," >> $O/counts.js; }
expad(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete
 ffmpeg -nostdin -loglevel error -y -ss $3 -t $4 -i $V/$2.webm -filter_complex "fps=30,split[m][n];[m]crop=833:1080:540:0,scale=1080:1400,boxblur=40:2,eq=brightness=-0.2[bg];[n]crop=1080:1080:$5:0[fg];[bg][fg]overlay=0:160,unsharp=5:5:0.4,eq=saturation=1.08" -q:v 3 $O/$1/%04d.jpg
 n=$(ls $O/$1|wc -l); echo $1 $n; echo -n "\"$1\":$n," >> $O/counts.js; }
# Samsung official promo GIF (사진·영상=삼성전자, via 비즈워치)
exg(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete
 ffmpeg -nostdin -loglevel error -y -i $V/samsung.gif -ss $2 -t $3 -filter_complex "fps=30,scale=1080:-2:flags=lanczos,split[m][n];[m]scale=1080:1400:force_original_aspect_ratio=increase,crop=1080:1400,boxblur=30:2,eq=brightness=-0.25[bg];[bg][n]overlay=0:(H-h)/2,unsharp=5:5:0.6" -q:v 3 $O/$1/%04d.jpg
 n=$(ls $O/$1|wc -l); echo $1 $n; echo -n "\"$1\":$n," >> $O/counts.js; }
ex side rokid 0 1.5 833:1080:300:0
ex povcar rokid 97.5 3.5 833:1080:540:0
ex hold rokid 124.5 3.5 833:1080:543:0
ex tap rokid 152 1.6 833:1080:543:0
ex povwalk rokid 147 3 833:1080:540:0
ex nav rokid 258 2.2 833:1080:1087:0
ex prompt rokid 140.6 1.8 833:1080:543:0
ex menu rokid 6.6 1.4 833:1080:543:0
ex trans rokid 341 4 833:1080:150:0
ex table rokid 83.5 3 833:1080:543:0
ex table2 rokid 417 3 833:1080:543:0
ex walk rokid 260.5 4 833:1080:400:0
ex talk rokid 28.6 2.4 833:1080:543:0
ex talk2 rokid 69 2.5 833:1080:543:0
ex game rokid 442.6 3.4 833:1080:543:0
ex lens rokid 14.2 2.6 833:1080:543:0
expad conv rokid 313 4 300
expad tvtr rokid 342 3.5 840
exg samA 0.5 5
exg samB 6.4 4
ex phone rokid 354 3 833:1080:620:0
mkdir -p $O/lineup
ffmpeg -nostdin -loglevel error -y -i $V/sam_square.jpg -vf "crop=1800:880:150:200,scale=900:-2" -q:v 2 $O/lineup/1.jpg
ffmpeg -nostdin -loglevel error -y -i $V/sam_blue.jpg -vf "crop=600:300:20:60,scale=900:-2:flags=lanczos" -q:v 2 $O/lineup/2.jpg
ffmpeg -nostdin -loglevel error -y -ss 4.7 -i $V/samsung.gif -frames:v 1 -vf "crop=560:300:20:20,scale=900:-2:flags=lanczos" -q:v 2 $O/lineup/3.jpg
ffmpeg -nostdin -loglevel error -y -ss 5.6 -i $V/samsung.gif -frames:v 1 -vf "crop=560:300:20:20,scale=900:-2:flags=lanczos" -q:v 2 $O/lineup/4.jpg
mkdir -p $O/lineup8; L=$O/lineup8; F="scale=600:-2:flags=lanczos,unsharp=5:5:0.5"
ffmpeg -nostdin -loglevel error -y -i $V/sam_square.jpg -vf "crop=1800:880:150:200,$F" -q:v 2 $L/1.jpg
ffmpeg -nostdin -loglevel error -y -i $V/sam_blue.jpg -vf "crop=600:290:20:65,$F" -q:v 2 $L/2.jpg
i=3; for t in "240:0" "0:134" "480:134" "240:134"; do ffmpeg -nostdin -loglevel error -y -i $V/sam_six.jpg -vf "crop=236:110:${t%:*}+2:${t#*:}+20,$F" -q:v 2 $L/$i.jpg; i=$((i+1)); done
ffmpeg -nostdin -loglevel error -y -ss 4.7 -i $V/samsung.gif -frames:v 1 -vf "crop=560:280:20:28,$F" -q:v 2 $L/7.jpg
ffmpeg -nostdin -loglevel error -y -ss 5.6 -i $V/samsung.gif -frames:v 1 -vf "crop=560:280:20:28,$F" -q:v 2 $L/8.jpg
echo "}" >> $O/counts.js
