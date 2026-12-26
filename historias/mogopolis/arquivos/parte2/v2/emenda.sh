#!/bin/bash
# a parte 2 v2 só muda a partir do quadro 1506 (fala 20): renderiza dali até o fim em 4 partes e emenda com o começo da v1
I=1506; N=$(python -c "import json;print(int(json.load(open('timeline.json',encoding='utf-8'))['total']*30))" | tr -d '\r'); mkdir -p .work; L=""; F=""
for k in 0 1 2 3; do read -r A B <<< "$(python -c "i=$I;q=($N-i)/4;a=i+int(q*$k);b=i+int(q*($k+1));print(a/30,b/30+1e-4)" | tr -d '\r')"; node render.mjs video ".work/p$k.mp4" 30 "$A" "$B" > ".work/p$k.log" 2>&1 & L="$L -i .work/p$k.mp4"; F="$F[$((k+1)):v]"; done; wait
ffmpeg -v error -y -i ../v1/mogopolis2_mudo.mp4 $L -filter_complex "[0:v]trim=end_frame=$I,setpts=PTS-STARTPTS[a];[a]${F}concat=n=5:v=1[v]" -map "[v]" -r 30 -c:v libx264 -preset fast -crf 14 -pix_fmt yuv420p mogopolis2_mudo.mp4
echo "esperado $N"; ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 mogopolis2_mudo.mp4; grep -il "error" .work/p?.log | xargs -r grep -i error | grep -v 404 | head
