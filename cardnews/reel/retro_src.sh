# usage: bash reel/retro_src.sh <video dir>   (run from cardnews/)
V=${1:?video dir}; O=$(cd "$(dirname "$0")/.." && pwd)/out/reel/retrosrc; mkdir -p $O; echo -n "window.CNT={" > $O/counts.js
ex(){ mkdir -p $O/$1; find $O/$1 -name '*.jpg' -delete
 ffmpeg -nostdin -loglevel error -y -ss $3 -t $4 -i $V/$2.webm -vf "fps=30,crop=$5,scale=1080:1400:flags=lanczos,unsharp=5:5:0.4" -q:v 3 $O/$1/%04d.jpg
 n=$(ls $O/$1|wc -l); echo $1 $n; echo -n "\"$1\":$n," >> $O/counts.js; }
ex hitomi_a hitomi 9.0 1.4 420:545:720:110
ex hitomi_b hitomi 13.4 1.2 540:700:660:60
ex idle_a idle 23.5 2.6 833:1080:450:0
ex idle_d idle 217 2.2 833:1080:543:0
ex idle_l idle 229.5 3.2 833:1080:543:0
ex skz_r skz 230 3.5 833:1080:350:0
ex skz_t skz 276.5 3.0 833:1080:450:0
ex skz_c skz 106.5 2.6 833:1080:450:0
ex walk_o walk 1 3.2 833:1080:543:0
ex walk_p walk 8.5 3 833:1080:600:0
ex tape_p tape 7 3.5 833:1080:700:0
ex tape_c tape 15.5 4 833:1080:543:0
ex leica pola 12 6 833:1080:543:0
ex disney disney 11.5 5.5 370:480:135:0
[ -s $V/lp.webm ] && ffprobe -v error $V/lp.webm && ex lp lp 3 6 555:720:362:0
# v2: celebs in retro fashion + digicam
ex dia_a dia 67 3 833:1080:540:0
ex dia_b dia 93 3 833:1080:200:0
ex gidle_c gidle4k 40.5 3 833:1080:500:0
ex gidle_g gidle4k 32 2.5 833:1080:400:0
ex lsf_a lsf 34.5 3 833:1080:500:0
ex lsf_s lsf 46 2.5 833:1080:600:0
ex onewe_c onewe 36.5 3 833:1080:543:0
ex pl20 pl20 0 8.5 555:720:330:0
echo "}" >> $O/counts.js
# v3: famous celebs
ex bp_rl bp1 27.0 1.0 420:545:470:110
ex hyuna hyuna 35 4 833:1080:470:0
