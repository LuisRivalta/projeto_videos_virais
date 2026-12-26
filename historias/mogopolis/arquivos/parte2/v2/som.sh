#!/bin/bash
# trilha + as duas mixagens: mix.wav (com phonk) e .work/sm/mix.wav (só voz e efeitos, para pôr a música do app por cima)
T=../../../../../ferramentas/audio_reels__Claude_Code_MS125_luisgfr.py; PY=${PY:-.work/venv/Scripts/python}
PYTHONIOENCODING=utf-8 $PY trilha.py; mkdir -p .work/sm; cp vo.wav timeline.json efeitos.wav audio.json .work/sm/; cp cues_sem_musica.json .work/sm/cues.json
python $T mix . & python $T mix .work/sm & wait
for f in mix.wav .work/sm/mix.wav; do ffmpeg -hide_banner -i $f -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak|LRA):" | tr '\n' ' '; echo; done
