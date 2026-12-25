# Como gerar os vídeos neste PC

## Ferramentas
Instalação num PC novo: `INSTALACAO.md`, nesta pasta.
- **Skills de animação** (`/low-poly`, `/roblox`, `/vox`, `/zach-d-films`, `/stick-figure`...): repositório em
  `~\claude-animation-skills`, ligado em `~/.claude/skills`.
- **ffmpeg e ffprobe**: instalados pelo winget (Gyan.FFmpeg). Terminal aberto antes da instalação não os enxerga.
- **Variáveis de ambiente do usuário**:
  - `HYPERFRAMES_BROWSER_PATH` = Chrome instalado (o download do Chrome próprio falha na rede da empresa).
  - `PRODUCER_EXPERIMENTAL_FAST_CAPTURE=false` (sem isso dá erro de `drawElementImage`).
- **Python**: chame `python`, não `python3` (abre a Microsoft Store).
- **Voz**: edge-tts pelo `ferramentas\narracao__Claude_Code_MS125_luisgfr.py` (o `audio_reels` o chama), com
  `NARRACAO_VOZ=pt-BR-AntonioNeural` (narrador) ou `pt-BR-FranciscaNeural` (narradora). Nunca as vozes
  "Multilingual". Devolve o mp3 e o tempo de cada palavra (json).

## Organização
```
documentacao\        regras do projeto inteiro (este arquivo e o padrão viral)
ferramentas\         scripts que servem a todos os vídeos (áudio, PS2 longo)
roteiros\            banco de roteiros ainda não produzidos (esperando escolha)
historias\           uma pasta por história (onoda, melado, desaparecida...)
  <historia>\
    roteiro.md       o roteiro da história (série: todas as partes); sai de roteiros\ quando é produzido
    videos\          só os vídeos finais e as capas, prontos para postar
    arquivos\vN\     fontes de cada versão (cena, falas, áudio, roteiro)
    LEIA-ME.md       o que é daquela história
```
Versão nova não apaga a anterior: vai para `arquivos\vN+1`. Temporários (`.work`, fotos de revisão) podem
ser apagados, o gerador recria.

## Áudio (vale para todo vídeo)
`ferramentas\audio_reels__Claude_Code_MS125_luisgfr.py <passo> <pasta da versão>`:
- `falas`: lê `falas.txt` e gera `falas\fNN.mp3/json`.
- `narracao`: corta o silêncio, acelera, aplica as pausas e grava:
  - `vo.wav`;
  - `timeline.json` e `timeline.js` (este para as cenas em JavaScript importarem).
- `mix`: junta narração, ambiente e `cues.json` em `mix.wav` a -14 LUFS.
- Voz, velocidade e pausas ficam no `audio.json` da pasta, por exemplo:
  `{"rapido":1.15, "gaps":{"2":0.35}, "cauda":4.0}`.
  Efeitos: whoosh, boom, hit, tick, beat, riser, drop, plane, crackle, thud, ring, flash, pop, creak,
  rumble, splash, squelch, wind, sniff, e os de trilha `pulso` e `pad` (pedem `d`).

## Receita 3D cartoon (a do melado, skill `zach-d-films`)
1. Copiar `~\.claude\skills\zach-d-films\engine` para `arquivos\v1` e criar a junção `node_modules` para o
   `node_modules` do kit (`New-Item -ItemType Junction`).
2. `falas.txt` + `audio.json` e, depois, `audio_reels... falas` e `narracao`.
3. Cenas em `src\shots.js`, que importa `S(n)`, `E(n)` e `WT(n, 'palavra')` de `src\overlay.js` (lidos do
   `timeline.js`). A camada Reels (legenda, números grandes, soco de zoom, flash, escuros, pergunta final) fica
   no `overlay.js`; o `main.js` a chama a cada quadro.
4. Conferir quadros (`node render.mjs stills t1,t2,... pasta`) e montar uma folha de contato com o ffmpeg
   (`tile`) antes do vídeo inteiro (`node render.mjs video x_mudo.mp4 30`, uns 15 minutos para 55 s).
5. `cues.json` e `audio_reels... mix`; juntar e escalar para 1080x1920 (passo 6 abaixo, com
   `-vf scale=1080:1920:flags=lanczos`).
6. As capas são uma cena extra no fim do `SHOTS`, em t=1000 (A) e t=1001 (B); o `overlay.js` troca a
   camada Reels pelos textos da capa. `node render.mjs stills 1000,1001 capas` e ampliar.
- O que o melado ensinou:
  - o melado (`city.js`) precisa de reflexo fraco e quente, porque o reflexo do céu o deixa cinza;
  - palavra grande demais encolhe sozinha (`660 / letras`);
  - a legenda tem limite firme de 16 letras.
- O que o Rabicópolis ensinou (comédia; base pronta em `historias\rabicopolis\arquivos\v1`):
  - `src\kit.js` tem bonequinhos, pulga, cachorro, cidade e rua prontos para reaproveitar;
  - a cena pode devolver `up: 120` para subir a imagem e tirar o rosto de trás da legenda;
  - `render_partes.sh` renderiza em 4 partes paralelas (79 s de vídeo em uns 4 minutos);
  - `audio_reels` ganhou as vozes `prefeito`, `estacao` e `ceu` e o efeito `arquivo` (um `.wav` da pasta, como a
    trilha); a música precisa ficar uns 11 dB abaixo da voz.

## Receita PS2 (a da Desaparecida, skill `ps2`)
O `build.py` da skill só faz cenas de 4,4 s. Para um vídeo inteiro, use
`ferramentas\ps2_longo__Claude_Code_MS125_luisgfr.py <pasta>`, que monta a página com o kit da skill
(`template.html` até "END OF THE STYLE KIT") e mais três arquivos da pasta:
- `cena*.js`: a cena. Lê a narração em `SPEC.tl` (`S(n)`, `E(n)`, `WT(n, 'palavra')`). Planos numa lista
  `SHOTS` de `[início, cenário, câmera]`.
- `cena.css` e `cena.html`: a camada Reels (legenda, números grandes, pergunta final, capas).
- `--snap t1,t2` para conferir quadros (em `stills\`), `--capa A` para as capas, e sem opção grava o `mudo.mp4`.
- O que a Desaparecida ensinou:
  - a tela 9:16 é estreita: close de rosto precisa da câmera a uns 0,6 a 0,8 m, senão sobra só um olho;
  - cuidado com o cabelo e a cabeça da personagem na frente da câmera em plano por cima do ombro;
  - cenários diferentes (rua e sala) ficam longe um do outro (a sala em x = 200), e a luz assada usa as
    coordenadas locais do grupo;
  - voz de outra pessoa ou de telefone: `"vozes"` e `"filtros"` no `audio.json`;
  - efeitos de terror no `audio_reels`: `sting`, `rasga`, `chama`, `vibra`, `drone` e `tv` (os dois últimos pedem `d`).

## Receita low poly (a do Onoda v2)
1. `falas.txt`: uma fala por linha. Gerar cada fala separada com o script de narração (`falas\fNN.mp3/json`).
2. `audio_onoda__...py narracao` (hoje: `ferramentas\audio_reels...`): corta o silêncio, acelera 12%, aplica
   as pausas e grava `vo.wav` e `timeline.json` (tempo de cada palavra).
3. Cena `*.html` (cópia adaptada do template da skill) lê a `timeline.json` pelo spec e amarra cortes,
   legendas, números e impactos às palavras.
4. Revisar com `build.py <spec> --snap "t1,t2,..."` antes de gerar o vídeo inteiro (5 min para 50 s).
5. `cues.json` com os efeitos sonoros nos tempos das palavras; `audio_onoda__...py mix` grava `mix.wav`
   (-14 LUFS, padrão das redes).
6. Juntar vídeo e som com ffmpeg (libx264 crf 20, aac 192k, faststart) e conferir um quadro por segundo.
7. **Capas A e B**: `capa.html` = a cena do vídeo sem a linha do tempo, com um `renderCapa()` (pose, luz e
   câmera da capa) e as camadas de texto; o texto de cada variante vem do campo `capa` do spec
   (`capa_A.lowpoly.json`, `capa_B.lowpoly.json`). Gerar com `build.py capa_X.lowpoly.json --snap "0"` e copiar o
   `frame-00-at-0s.png` para `videos\<nome> - capa X.png`. Conferir também o corte 3:4
   (`ffmpeg ... crop=1080:1440:0:240`).
