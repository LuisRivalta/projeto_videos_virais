#!/bin/bash
# final.sh <mudo.mp4> <nome da parte>  -> as duas versões em videos/ (rodar de dentro de vN; mix.wav e .work/sm/mix.wav prontos)
V=$(git rev-parse --show-toplevel)/historias/mogopolis/videos; O="$V/Mogópolis - $2"
ffmpeg -v error -y -i "$1" -i mix.wav -vf scale=1080:1920:flags=lanczos -c:v libx264 -preset medium -crf 22 -maxrate 7M -bufsize 14M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$O.mp4"
ffmpeg -v error -y -i "$O.mp4" -i .work/sm/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$O - sem música.mp4"
for f in "$O.mp4" "$O - sem música.mp4"; do ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,nb_frames -of csv=p=0 "$f" | tr '\n' ' '; echo; done
