# usage: bash reel/glass_src.sh <video dir>   (run from cardnews/)
V=${1:?video dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/glasssrc; mkdir -p $O; echo -n "window.CNT={" > $O/counts.js
ex(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete
 ffmpeg -nostdin -loglevel error -y -ss $3 -t $4 -i $V/$2.webm -vf "fps=30,crop=$5,scale=1080:1400:flags=lanczos,unsharp=5:5:0.4,eq=saturation=1.08" -q:v 3 $O/$1/%04d.jpg
 n=$(ls $O/$1|wc -l); echo $1 $n; echo -n "\"$1\":$n," >> $O/counts.js; }
exf(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete
 ffmpeg -nostdin -loglevel error -y -ss $3 -t $4 -i $V/$2.webm -filter_complex "fps=30,split=3[a][b][c];[b]crop=$5,gblur=sigma=25[fb];[c]crop=$6,gblur=sigma=25[fc];[a][fb]overlay=$7[a1];[a1][fc]overlay=$8,split[m][n];[m]crop=833:1080:540:0,scale=1080:1400,boxblur=40:2,eq=brightness=-0.2[bg];[n]crop=1080:1080:$9:0[fg];[bg][fg]overlay=0:160,unsharp=5:5:0.4,eq=saturation=1.08" -q:v 3 $O/$1/%04d.jpg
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
exf conv rokid 313 4 360:300:850:50 340:95:870:495 850:50 870:495 300
exf tvtr rokid 342 3.5 380:420:1290:0 10:10:0:0 1290:0 0:0 840
ex phone rokid 354 3 833:1080:620:0
echo "}" >> $O/counts.js
