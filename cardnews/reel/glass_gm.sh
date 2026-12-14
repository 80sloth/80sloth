# usage: bash reel/glass_gm.sh <dir with Gentle Monster official videos>   (run from cardnews/)
# Source: gentlemonster.com/kr/ko/intelligent-eyewear/overview (feature-carousel *_ko_mo.mp4, explore-tech *_mo.webm)
V=${1:?dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/glasssrc/gm; mkdir -p $O; echo -n "window.CNT=Object.assign(window.CNT||{},{" > $O/counts.js
v(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete
 ffmpeg -nostdin -loglevel error -y -ss $3 -t $4 -i $V/$2 -an -vf "fps=30,$5" -q:v 3 $O/$1/%04d.jpg
 n=$(ls $O/$1|wc -l); echo $1 $n; echo -n "\"gm/$1\":$n," >> $O/counts.js; }
P="scale=1120:1400:flags=lanczos,crop=1080:1400:20:0"
Q="scale=1080:1080:flags=lanczos,pad=1080:1400:0:160:black"
v trA fc1_ko_mo.mp4 0.6 8.0 $P; v trB fc1_ko_mo.mp4 8.6 8.6 $P; v style fc3_ko_mo.mp4 2.6 4.4 $P
v nav fc8_ko_mo.mp4 0.9 6.9 $P; v cam fc7_ko_mo.mp4 1.0 8.2 $P; v batt fc2_ko_mo.mp4 5.0 6.3 $P
echo "});" >> $O/counts.js
ffmpeg -nostdin -loglevel error -y -ss 0.3 -i $V/fc8_ko_mo.mp4 -frames:v 1 -vf "scale=1080:1350:flags=lanczos" -q:v 2 $O/cover_src.jpg
