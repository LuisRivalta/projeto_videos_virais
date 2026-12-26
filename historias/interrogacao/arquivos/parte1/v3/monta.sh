#!/bin/bash
# Renderiza os 3 blocos sem som, sintetiza os efeitos com o deslocamento de cada bloco e mixa tudo com a narracao em -14 LUFS (os efeitos abaixam quando ha fala).
# uso: bash monta.sh saida.mp4 [blocos a renderizar, padrao "1 2 3"]
set -e; cd "$(dirname "$0")"; S=../../../../../.claude/skills/anime-3d; mkdir -p tmp
for k in ${2-1 2 3}; do node $S/render.mjs video b$k.js tmp/b$k.mp4 --partes 4 --blur 5 --mudo; done
for k in 1 2 3; do node $S/render.mjs sons b$k.js tmp/s$k.json >/dev/null; done
cat > tmp/sons.mjs <<'J'
import fs from 'node:fs'; import { sintetiza } from '../../../../../../.claude/skills/anime-3d/som.mjs';
let T = 0; const sons = []; for (let k = 1; k <= 3; k++) { const j = JSON.parse(fs.readFileSync(`tmp/s${k}.json`)), d = Math.round(j.dur * 30) / 30; for (const s of j.sons) sons.push({ ...s, t: s.t + T, ...(s.nome === 'trilha' || s.nome === 'ambiente' ? { ate: s.ate != null ? s.ate + T : T + d } : {}) }); T += d; } sintetiza({ dur: T, sons }, 'tmp/fx.wav'); console.log('som', T.toFixed(2), 's');
J
node tmp/sons.mjs; # cada bloco com o numero exato de quadros (o render pode deixar 1 a menos no fim), senao a fala desanda
N=($(node -e "for(let k=1;k<4;k++)console.log(Math.round(JSON.parse(require('fs').readFileSync('tmp/s'+k+'.json')).dur*30))"))
F=""; for i in 0 1 2; do F+="[$i:v]tpad=stop_mode=clone:stop=3,trim=end_frame=${N[$i]},setpts=PTS-STARTPTS[v$i];"; done
ffmpeg -y -v error -i tmp/b1.mp4 -i tmp/b2.mp4 -i tmp/b3.mp4 -filter_complex "${F}[v0][v1][v2]concat=n=3:v=1[v]" -map "[v]" -c:v libx264 -preset slow -crf 20 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 tmp/mudo.mp4
# risadas (risada.py): uma solta depois do "?", depois a turma inteira ate a Mestra dizer "Chega"
[ -f tmp/risada.wav ] || python risada.py
R=($(node --input-type=module -e "import('file://'+process.cwd().replace(/^([A-Za-z]:)/,'/\$1').replace(/\\\\/g,'/')+'/timeline.js').then(({default:t})=>{const L=n=>t.linhas.find(l=>l.n===n),a=L(14).w.find(q=>q.w==='alguém').t-.15;console.log(Math.round((L(13).e+.42)*1000),Math.round(a*1000),(L(17).s-.08-a).toFixed(2))})"))
ffmpeg -y -v error -i tmp/mudo.mp4 -i tmp/fx.wav -i vo.wav -i tmp/risada1.wav -i tmp/risada.wav -filter_complex "[2:a]aresample=48000,apad,asplit=3[n][c][c2];[1:a]volume=.6[e];[e][c]sidechaincompress=threshold=.03:ratio=3.5:attack=8:release=180[f];[3:a]volume=1.1,adelay=${R[0]}|${R[0]}[r1];[4:a]atrim=0:${R[2]},afade=t=in:d=0.5,volume=1.5,adelay=${R[1]}|${R[1]}[r2];[r1][r2]amix=inputs=2:normalize=0,apad[r];[r][c2]sidechaincompress=threshold=.05:ratio=2.2:attack=15:release=250[g];[f][g][n]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart "$1"
