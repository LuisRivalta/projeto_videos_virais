# Melado: o tsunami de melado de Boston (1919)

História real. Vídeo 2 do perfil, primeiro feito em **3D cartoon** (motor da skill `zach-d-films`), no
padrão viral de `documentacao\PADRAO-VIDEOS-VIRAIS.md`.

## Para postar
- **Vídeo:** `videos\Melado - tsunami de melado.mp4`
  - 1080x1920, 30 fps, 65,3 s (v2; a v1 de 54 s está em `arquivos\v1\Melado (v1, 54s).mp4`);
  - narração Antonio (edge-tts) 15% mais rápida, 103 efeitos sonoros, -14 LUFS.
- **Capa:** `videos\Melado - capa A.png` (**escolhida para postar**; a B foi apagada):
  "UM TSUNAMI DE / MELADO / que destruiu uma cidade".
- **Legenda do post (sugestão):** "Em 1919, Boston foi atingida por uma onda de 8 metros… de melado 🍯😳
  21 pessoas morreram. Você conseguiria escapar? #historia #curiosidades #historiareal #boston"

## Roteiro (20 falas na v2, `arquivos\v2\falas.txt`)
A v2 acrescentou 3 falas: "Um carregamento novo de melaço tinha acabado de chegar" (o tanque enchendo),
"Cerca de cento e cinquenta ficaram feridos" (gente presa na rua, "150 FERIDOS") e "Em 1925, um auditor da
Justiça decidiu: a culpa era da empresa" (martelo do juiz na frente do tanque marrom, "CULPADA").

1. **Gancho:** "Uma cidade foi atingida por um tsunami... de melado."
2. **O tanque:** Boston, 1919, quase 9 milhões de litros.
3. **O detalhe que surpreende:** vazava tanto que pintaram de marrom para esconder.
4. **Tensão:** dia estranhamente quente, meio-dia e meia, "tiros de metralhadora", os rebites estourando.
5. **Clímax:** onda de quase 8 m a mais de 50 km/h. Derruba casas, arrasta carroças, entorta os trilhos.
6. **Drama:** quem foi pego não saía; quanto mais se mexia, mais afundava.
7. **Final:** à noite o melado endureceu; 21 mortos.
8. **Fecho:** "dizem que até hoje, nos dias quentes, o bairro ainda tem cheiro de melado."
9. **Tela final:** "VOCÊ CONSEGUIRIA ESCAPAR? COMENTA AÍ", sobre a onda escura.
   Ela emenda no primeiro quadro (loop).

## Fatos conferidos
- **Data e hora:** 15 de janeiro de 1919, por volta de 12h30.
- **O tanque:**
  - era da Purity Distilling Company, na Commercial Street, North End, Boston;
  - tinha 15 m de altura (50 pés) e 27 m de diâmetro (90 pés);
  - guardava cerca de 8,7 milhões de litros (2,3 milhões de galões americanos).
- **Os vazamentos:**
  - o tanque vazava;
  - a empresa o pintou de marrom para disfarçar;
  - moradores (inclusive crianças) recolhiam o melado que escorria.
- **O dia quente:** a temperatura subiu de cerca de -17 °C (2 °F) para cerca de 4 °C (40 °F) em poucos dias.
  O termômetro do vídeo vai de 2 °F a 40 °F.
- **O barulho:** testemunhas descreveram um barulho de metralhadora: eram os rebites se soltando.
- **A onda:**
  - chegou a até 7,6 m (25 pés), a cerca de 56 km/h (35 mph);
  - entortou vigas do trilho elevado da Atlantic Avenue;
  - tirou prédios da fundação e arrastou carroças.
- **As vítimas:** 21 mortos e cerca de 150 feridos.
- **A noite:** ao esfriar, o melado engrossou e atrapalhou o resgate.
- **O cheiro:** "Dizem que até hoje...": é relato de moradores, por décadas. Por isso a narração diz "dizem".

Simplificações do vídeo:
- a rua, a onda e as cenas são ilustrativas;
- o tanque aparece cinza e depois marrom, para contar a pintura;
- o cavalo das carroças foi omitido;
- ficou de fora: a empresa culpou anarquistas.
- **A Justiça (v2):** em 1925 o auditor nomeado pelo tribunal (Hugh Ogden) concluiu que a culpa era da empresa,
  pelo tanque mal construído e mal testado.

## Versões
| Versão | O que é |
|---|---|
| v1 | 54 s: 26 cenas 3D, legendas Reels, números grandes, socos de zoom, flashes, efeitos sonoros, loop |
| v2 | atual, 65,3 s (mínimo de 61 s para monetizar): v1 + carga nova, 150 feridos, a decisão de 1925 |

Na v2, `src\overlay.js` mantém a numeração antiga das falas por uma tabela `M`; as falas novas usam `SN`,
`EN` e `WTN` (numeração nova).

## Arquivos (`arquivos\v2\`; a v1 fica igual em `arquivos\v1\`)
- **Narração e áudio:**
  - `falas.txt`: o roteiro, uma fala por linha.
  - `audio.json`: voz, velocidade e pausas entre as falas.
  - `falas\fNN.mp3` e `fNN.json`: a narração de cada fala, com o tempo de cada palavra.
  - `vo.wav`, `timeline.json` e `timeline.js`: a narração montada e a linha do tempo.
  - `cues.json`: os efeitos sonoros (tipo, segundo, volume).
  - `mix.wav`: o áudio final.
  - O áudio sai do `ferramentas\audio_reels__Claude_Code_MS125_luisgfr.py` (na raiz do projeto):
    `falas`, `narracao` e `mix`.
- **Cenas e camada Reels:**
  - `src\shots.js`: as cenas, mais as capas em t=1000 (A) e t=1001 (B).
  - `src\city.js`: o cenário (rua, tanque, onda, trilho elevado, carroça, casa, relógio, termômetro).
  - `src\overlay.js`: legendas, números grandes, flashes, escuros, pergunta final e o texto das capas.
  - `index.html`: o visual das legendas e das capas.
  - Os outros arquivos de `src\` e o `render.mjs` são o motor da skill `zach-d-films`.
- `melado_mudo.mp4`: o vídeo sem som (guardado para trocar o áudio sem renderizar de novo).
- `capas\`: os quadros das capas em 720x1280.

## Como refazer
De dentro de `arquivos\v2\`:
- **Um quadro:** `node render.mjs stills 12.4 stills`.
- **O vídeo sem som:** `node render.mjs video melado_mudo.mp4 30` (cerca de 15 minutos).
- **As capas:** `node render.mjs stills 1000,1001 capas`. Depois amplie para 1080x1920 com o ffmpeg
  (`scale=1080:1920:flags=lanczos`).
- **Juntar vídeo e áudio:** ver `documentacao\COMO-GERAR-VIDEOS.md`.
