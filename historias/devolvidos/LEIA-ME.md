# Devolvidos (série de terror em 6 partes, ficção)

O Theo, de 7 anos, some 40 minutos no shopping e volta com a boca cheia de terra. À noite ele está de pé no
corredor e, na câmera do quarto, dormindo na cama ao mesmo tempo. Roteiro das 6 partes em `roteiro.md`.

- **Estilo:** PS2 (o mesmo da Desaparecida), cena em `arquivos\parteN\v1\cena__Claude_Code_MS125_luisgfr.js`
  gerada pelo `ferramentas\ps2_longo`. Etiqueta só "PARTE N".
- **Personagens:** Helena (a mãe), Theo (o filho), Caio (o "devolvido", de barro; na parte 1 ainda é só "o Theo"),
  dona Cida (a vizinha) e a Zeladora.
- **Vozes:** narrador Antonio. Francisca nas personagens, com os filtros do `audio_reels`: `crianca` (Theo e Caio),
  `crianca_tel` (pelo celular), `grave` (dona Cida) e `zeladora` (a voz que sai da boca do menino).

## Parte 1: "Quarenta minutos" (pronta, v1)
- **Vídeo:** `videos\Devolvidos - parte 1.mp4`, 73,4 s, 1080x1920.
- **Capas:** `videos\Devolvidos - parte 1 - capa A.png` ("O MENINO VOLTOU / COM TERRA / na boca DEPOIS DE 40 MIN") e
  `capa B.png` ("TINHA DOIS / FILHOS / na casa. só um ERA DELA"). Mesma imagem: o menino na porta, terra escorrendo.
- **Final:** na câmera do quarto, o Theo da cama abre os olhos: "Mãe... ele mente". Corte para o preto e
  "QUAL DOS DOIS É O FILHO DELA? / SEGUE PRA NÃO PERDER A PARTE 2".
- **Cenários** (cada um longe do outro): shopping vazio (x = 0), sala com a porta (200), quarto (230), banheiro (260),
  corredor (290). A câmera do quarto é o mesmo cenário com filtro de visão noturna (CSS no canvas) e o `#camui`.

| Tempo | Cena |
|---|---|
| 0 a 5 s | Shopping vazio, "40 MIN"; a Helena procurando. Etiqueta "PARTE 1". |
| 5 a 12 s | O menino na porta, sem chorar; close na boca cheia de terra; "a moça me levou lá embaixo". |
| 12 a 14 s | A escada rolante que só sobe: "NÃO EXISTE ANDAR DE BAIXO". |
| 14 a 23 s | O tomate que ele odiava; o cachorro rosna e foge para debaixo da cama. |
| 23 a 29 s | O banho: a água fica marrom, "BARRO", e a pele continua limpa. |
| 29 a 39 s | Dona Cida na porta com a panela de sopa e o sorriso largo: "NINGUÉM SABIA". |
| 39 a 51 s | A noite, o relógio 03:00, o corredor: ele de frente para a parede, sorrindo. |
| 51 a 59 s | O celular, a câmera do quarto: ele dormindo na cama, "AO MESMO TEMPO". |
| 59 a 64 s | O do corredor vira a cabeça para trás: "Mãe. Não vai lá." |
| 64 a 73 s | Na câmera, o da cama abre os olhos: "ELE MENTE". Corte e pergunta final. |

## Como refazer uma parte
Da pasta `arquivos\parteN\v1`: `audio_reels falas .`, `narracao .`, `ps2_longo . --snap ...`, `ps2_longo .`,
`audio_reels mix .`, juntar `mudo.mp4` + `mix.wav` com o ffmpeg e `ps2_longo . --capa A` (e `B`). Ver
`documentacao\COMO-GERAR-VIDEOS.md`.
