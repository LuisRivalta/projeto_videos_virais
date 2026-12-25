# Rabicópolis: a cidade embaixo do rabo

Comédia de ficção em **3D cartoon**. Rabicópolis é uma cidade minúscula que fica embaixo do rabo do Torresmo, um
vira-lata caramelo. Roteiro completo e ideias de continuação em `roteiro.md`.

## Para postar (parte 1)
- **Vídeo:** `videos\Rabicópolis - parte 1.mp4` (1080x1920, 30 fps, 79 s, com som).
- **Capas para testar:** `videos\Rabicópolis - parte 1 - capa A.png` ("UMA CIDADE EMBAIXO DO RABO") e
  `capa B.png` ("O QUE É AQUILO?!").
- **Legenda (sugestão):** O prefeito de Rabicópolis pede orações. Seu cachorro também arrasta no tapete? #humor
  #cachorrocaramelo #caramelo #animacao #ficcao #fy #parte1
- **Próxima:** a tela final promete a parte 2, o Dia do Banho.

## Regras da história
- O lugar é sempre "Rabicópolis" ou "embaixo do rabo", sem palavrão. O cachorro aparece de lado ou de frente.
- Nada sexual. O termômetro só existe dentro da cidade, como uma torre que desce do céu; o Torresmo está sempre bem.
- O prefeito perde o bigode e a cartola na fungada; a cartola volta na inauguração, o bigode não.

## Arquivos (`arquivos\v1\`)
- `falas.txt` (36 falas: o roteiro com algumas linhas juntas, para a voz soar natural) e `audio.json`.
- `trilha.py`: música cômica e efeitos próprios, presos às palavras. Grava `trilha.wav` e `cues.json`.
- `src\kit.js`: elenco e cenário (`chibi`, `prefeito`, `morador`, `pulga`, `cachorro`, `cidade`, `trem`, `torre`,
  `rua`...), prontos para a parte 2. `src\shots.js`: as 48 cenas. `src\overlay.js`: legenda, textos e capas.

## Como refazer (Git Bash, de dentro de `arquivos\v1\`)
1. Junção `node_modules` para o kit (ver `documentacao\INSTALACAO.md`) e, só para a trilha,
   `python -m venv .work/venv && .work/venv/Scripts/python -m pip install numpy`.
2. `audio_reels... falas .` e `narracao .`; depois `node render.mjs cenas > cenas.txt`, `trilha.py` e `audio_reels... mix .`
3. Revisar: `bash folha.sh stills/a 8 "1.5,6.8,14"`. Vídeo sem som: `bash render_partes.sh` (4 partes, uns 4 minutos).
4. Juntar:
   `ffmpeg -i rabicopolis_mudo.mp4 -i mix.wav -vf scale=1080:1920:flags=lanczos -af "volume=1.5dB,alimiter=limit=0.89:level=false" -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart saida.mp4`
5. Capas: `node render.mjs stills 1000,1001 capas` e ampliar para 1080x1920.
