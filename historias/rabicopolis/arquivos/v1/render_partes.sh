#!/bin/bash
# vídeo sem som em 4 partes paralelas -> rabicopolis_mudo.mp4
mkdir -p .work; T=$(python -c "import json;print(json.load(open('timeline.json',encoding='utf-8'))['total'])" | tr -d '\r')
: > .work/lista.txt
for k in 0 1 2 3; do
  read -r A B <<< "$(python -c "n=int($T*30);q=n//4;k=$k;print(k*q/30,(n if k==3 else (k+1)*q)/30+1e-4)" | tr -d '\r')"
  node render.mjs video ".work/p$k.mp4" 30 "$A" "$B" > ".work/p$k.log" 2>&1 & echo "file 'p$k.mp4'" >> .work/lista.txt
done; wait
ffmpeg -v error -y -f concat -i .work/lista.txt -c copy rabicopolis_mudo.mp4 && ffprobe -v error -count_packets -show_entries stream=nb_read_packets,duration -of csv=p=0 rabicopolis_mudo.mp4
