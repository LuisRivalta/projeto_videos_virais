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
ferramentas\         scripts que servem a todos os vídeos (áudio, PS2 longo, teste antigo do anime 3D)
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
- O que a Mogópolis ensinou (meme com cara de edit; base em `historias\mogopolis\arquivos\v1`):
  - `src\mog.js` tem o personagem que se transforma (`pessoa().set(0 a 1)`) e uma cidade pronta com dia, tarde e noite;
  - efeitos de edit no `main.js` (`post`: preto e branco, vermelho, violeta, RGB, borrão radial, negativo) e desenhos 2D no `fx.js`;
  - a batida da música nasce no drop e os cortes usam a mesma grade (`B` e `DROP` no `overlay.js`);
  - `"ganho"` no `audio.json` troca o loudnorm por volume fixo com limitador, para o drop bater mais forte que a fala;
  - folhas de revisão uma por vez: nove navegadores juntos estouram o tempo da placa de vídeo.
  - mudou só um trecho? `historias\mogopolis\arquivos\remendo.py` renderiza esses quadros e costura no resto (menos de 1 minuto);
  - música que o usuário baixou fica em `historias\<nome>\musicas\` (fora do git). `arquivos\musicas.py` encaixa cada trecho no segundo certo
    e `som_real.sh` mixa e troca só o som. Entregar sempre também a versão sem música, porque o app pode silenciar a gravação;
  - volume da música: medir na faixa do celular (250 Hz a 9 kHz) e deixar uns 4 dB abaixo da voz, fala por fala. 10 dB abaixo ficou baixo;
  - mudou só o final? Criar uma `vN` nova e reaproveitar o começo já renderizado (`arquivos\parte2\v2\emenda.sh`);
  - `audio_reels falas` grava tudo de novo e `narracao` usa o que já existe em `falas\`: ao trocar uma fala, rodar os dois.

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

## Receita anime 3D (skill `anime-3d`, estilo aprovado em 25/12/2026)
Desenho 3D com contorno e sombra de anime, luta coreografada, armas, magia e HUD de RPG. A skill fica no próprio
projeto (`.claude\skills\anime-3d`), então vai junto no clone. O `SKILL.md` dela tem a lista completa de movimentos,
armas, efeitos, câmeras e sons. Exemplos prontos em `exemplo\`: `duelo.mp4` (luta de 26 s), `arsenal.mp4` e `elenco.jpg`.

**O que faz o estilo (não abrir mão):**
- **A luz conta a história**: uma cor dominante por cena, e o momento forte troca a luz inteira. Luz fria contra quente.
- **Fogo e magia iluminam de verdade** o rosto, a roupa e o chão (os efeitos da skill já levam a luz junto).
- **Personagem que se destaca do fundo**: roupa escura em cenário escuro some.
- **Luta com corte a cada 0,7 a 1,5 s**, close no olho antes do golpe grande, quadro preto e branco só no golpe final.
- **Janela do sistema** (azul normal, laranja no "ERRO") e legenda branca com a palavra-chave em amarelo.

**Passos:**
1. `falas.txt` + `audio.json` e, depois, `audio_reels... falas` e `narracao` (gera `vo.wav` e `timeline.js`).
2. Copiar `cenas\modelo.js` da skill para `historias\<nome>\arquivos\vN\cena.js`. Não copiar o motor nem criar junção.
3. Escrever a cena presa às palavras: `N.S(3)` é o começo da fala 3 e `N.W(3, 'espada')` é o instante da palavra.
4. Rodar o conferidor (`node .claude\skills\anime-3d\render.mjs confere <cena.js>`), que acha golpe fora da tela, tempo morto e texto coberto. Depois olhar a folha: `node .claude\skills\anime-3d\render.mjs folha <cena.js> folha.png 0 61 60 12`.
5. Vídeo com narração, efeitos e legenda: `node .claude\skills\anime-3d\render.mjs video <cena.js> <saida.mp4> --partes 4 --audio vo.wav`.
   Uns 0,25 s por quadro numa RTX 4060, ou cerca de 8 minutos para 61 s.
6. Capas: `render.mjs quadros <cena.js> 12.4 capas`, no instante mais forte.

O que a Interrogação ensinou (série; base em `historias\interrogacao\arquivos\parte3\v2`):
- um arquivo por lugar (`b1.js` a `b4.js`) e o `monta.sh` junta os blocos, os efeitos, a risada e a narração; mudou só o som, `bash monta.sh saida.mp4 ""` não renderiza de novo;
- barra de vida do inimigo em cima dele e a do herói no canto; estilo jogo de luta só se pedirem;
- dois lutadores de lado não cabem na tela em pé: usar `cam.dupla` com `gira` de 25 a 40 graus;
- **luta ainda é ponto fraco:** o duelo da parte 3 não agradou muito. Antes de renderizar uma luta, mostrar um trecho dela para aprovação. Variar câmera e distância, montar sequência de golpes e não deixar a explosão tapar o impacto.

O kit antigo (`ferramentas\anime_3d`) foi só o teste da Jéssica na floresta e não deve ser usado em vídeo novo.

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
