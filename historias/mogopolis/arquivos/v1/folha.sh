#!/bin/bash
# folha.sh <pasta> <colunas> t1,t2,...  -> quadros em 3 processos e uma folha de contato
D=$1; C=$2; rm -rf "$D"; mkdir -p "$D"
python - "$3" > "$D/p.txt" <<'P'
import sys
t=[f"{float(x):.2f}" for x in sys.argv[1].split(',')]
n=3 if len(t)>6 else 1
for k in range(n): print(','.join(t[k::n]))
P
while read -r L; do node render.mjs stills "${L%$'\r'}" "$D" 2>&1 | grep -v '^still\|404' & done < "$D/p.txt"; wait
python - "$3" "$D" <<'P'
import sys
open(sys.argv[2]+'/l.txt','w').writelines(f"file 't_{float(x):.2f}.png'\n" for x in sys.argv[1].split(','))
P
N=$(wc -l < "$D/l.txt")
ffmpeg -v error -y -f concat -i "$D/l.txt" -vf "scale=270:480,tile=${C}x$(( (N+C-1)/C ))" -frames:v 1 "$D/folha.png"
