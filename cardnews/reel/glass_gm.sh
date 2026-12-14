# usage: bash reel/glass_gm.sh <dir with Gentle Monster official videos>   (run from cardnews/)
# Source: gentlemonster.com/kr/ko/intelligent-eyewear/overview (feature-carousel *_ko_mo.mp4, explore-tech *_mo.webm)
V=${1:?dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/glasssrc/gm; mkdir -p $O; echo -n "window.CNT=Object.assign(window.CNT||{},{" > $O/counts.js
v(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete
 ffmpeg -nostdin -loglevel error -y -ss $3 -t $4 -i $V/$2 -an -vf "fps=30,$5" -q:v 3 $O/$1/%04d.jpg
 n=$(ls $O/$1|wc -l); echo $1 $n; echo -n "\"gm/$1\":$n," >> $O/counts.js; }
P="scale=1120:1400:flags=lanczos,crop=1080:1400:20:0"
Q="scale=1080:1080:flags=lanczos,pad=1080:1400:0:160:black"
v trA fc1_ko_mo.mp4 0.6 4.6 $P
v trB fc1_ko_mo.mp4 4.4 4.6 $P
v style fc3_ko_mo.mp4 2.6 4.4 $P
v nav fc8_ko_mo.mp4 0.9 3.0 $P
v cam et_camera.webm 0 4.4 $Q
v batt et_battery.webm 1.2 4.4 $Q
echo "});" >> $O/counts.js
