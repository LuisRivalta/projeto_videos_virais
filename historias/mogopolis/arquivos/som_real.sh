#!/bin/bash
# som_real.sh 1|2  (de dentro de vN): mixagem com as músicas de musicas/ e troca só o som do vídeo pronto em videos/ (a imagem é copiada)
A=$(cd "$(dirname "$0")" && pwd); T=$A/../../../ferramentas/audio_reels__Claude_Code_MS125_luisgfr.py; PY=${PY:-$A/../../rabicopolis/arquivos/v1/.work/venv/Scripts/python.exe}
export PYTHONIOENCODING=utf-8; MUSICA_REAL=1 "$PY" trilha.py && mkdir -p .work/sm && cp vo.wav timeline.json efeitos.wav audio.json .work/sm/ && cp cues_sem_musica.json .work/sm/cues.json && python "$T" mix .work/sm && "$PY" "$A/musicas.py" "$@" || exit 1
O="$A/../videos/Mogópolis - parte $1"
ffmpeg -v error -y -i "$O - sem música.mp4" -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart ".work/novo$1.mp4" && mv -f ".work/novo$1.mp4" "$O.mp4"
ffmpeg -hide_banner -i "$O.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak|LRA):" | tr '\n' ' '; ffprobe -v error -show_entries format=duration,size:stream=codec_name,nb_frames -of csv=p=0 "$O.mp4" | tr '\n' ' '; echo
