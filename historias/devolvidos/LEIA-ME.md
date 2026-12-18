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

## Parte 2: "Qual dos dois?" (pronta, v1)
- **Vídeo:** `videos\Devolvidos - parte 2.mp4`, 75,7 s, 1080x1920.
- **Capas:** `capa A.png` ("ELE NÃO É / SEU FILHO / e sabe o SEU NOME") e `capa B.png` ("A VOZ SAIU / DA BOCA /
  DELE. ERA DE MULHER"). Mesma imagem: o Theo deitado, olhos fixos e a boca escancarada.
- **Final:** o Caio segura a mão da Helena: "Não diz." Corte para o preto e "O QUE ELE TEM MEDO QUE ELA DIGA? /
  SEGUE PRA NÃO PERDER A PARTE 3".
- **Cenários:** sala (200, só a lembrança da parte 1), quarto (230, a cama agora tem pés), corredor (290) e o poço
  debaixo da cama (320). O motor não desenha nada abaixo de y = 0, então o poço é um cenário à parte com o assoalho
  em y = 3; a escada usa `unlit` com `glow` (sem `glow` o `unlit` sai preto).
- **Efeito novo:** `ninar` (cantiga distante, desafinada, com eco) no `audio_reels`.

| Tempo | Cena |
|---|---|
| 0 a 9 s | Lembrança: terra na boca, os dois Theos (corredor e câmera do quarto); a Helena corre. |
| 9 a 20 s | O Theo da cama de olhos abertos, "GELADO"; a boca abre e sai a voz de mulher: "Devolve o meu, Helena." |
| 20 a 33 s | O menino do corredor: "Não toca!", "Meu nome é CAIO", "30 ANOS". |
| 33 a 51 s | O colchão treme, MÃOS de barro saem do assoalho, ela agarra o pé dele e ele SOME debaixo da cama. |
| 51 a 66 s | Silêncio; debaixo da cama não tem chão: SÓ TERRA e uma escada; do fundo, a cantiga. |
| 66 a 76 s | O Caio aperta a mão dela: "Não diz." Corte e pergunta final. |

## Parte 3: "A regra" (pronta, v1)
- **Vídeo:** `videos\Devolvidos - parte 3.mp4`, 70,1 s, 1080x1920.
- **Capas:** `capa A.png` ("SE A MÃE DISSER / MEU FILHO / o verdadeiro APAGA", o Caio chorando com terra no canto
  da boca) e `capa B.png` ("ELA SABIA / DO OUTRO / MENINO. NINGUÉM CONTOU", a dona Cida de olhos fechados).
- **Final:** a voz do Theo sobe pelo ralo da pia: "Tem uma com o seu nome." Corte e "POR QUE A CIDA SABIA DO OUTRO
  MENINO? / SEGUE PRA NÃO PERDER A PARTE 4".
- **Cenários:** shopping (0), sala com a porta que abre e fecha (200), quarto (230), cozinha com a pia (320) e os
  escombros do orfanato em preto e branco (380). Olho mágico = `clip-path: circle()` no canvas; os dez quartos =
  o mesmo quarto com `hue-rotate` diferente em cada corte e a luz apagando.

| Tempo | Cena |
|---|---|
| 0 a 9 s | Lembrança: o Theo arrastado pelas mãos de barro; o Caio chorando; a cozinha, "A REGRA". |
| 9 a 24 s | "Explica. Agora." O shopping, os escombros de "1994", a zeladora de avental; "COMO EU". |
| 24 a 30 s | "MEU FILHO" apagando letra por letra. |
| 30 a 36 s | Dez quartos, uma criança dormindo em cada, a luz apagando: "DEZ". |
| 36 a 57 s | A batida, o olho mágico, a Cida com a sopa, cheira o ar: "Cadê o outro?", "NINGUÉM CONTOU". |
| 57 a 70 s | A porta fecha, o ralo da pia: "Mãe, tô no corredor das camas. Tem uma com o seu nome." |

## Parte 4: "O corredor das camas" (pronta, v1)
- **Vídeo:** `videos\Devolvidos - parte 4.mp4`, 80,4 s, 1080x1920.
- **Capas:** `capa A.png` ("A CAMA TINHA / O NOME DELA / reservada PRA MÃE", a plaquinha "HELENA. RESERVADA." na
  cama vazia) e `capa B.png` ("CENTENAS DE / CRIANÇAS / todas de olhos ABERTOS", a fileira de rostos vista de cima).
- **Final:** a Cida vira com a colher: "Eu trouxe sopa, Helena. Pro Theo ficar forte." Corte e "VOCÊ TERIA
  DESCIDO? / SEGUE PRA NÃO PERDER A PARTE 5".
- **Cenários:** pia (320), garagem com a porta de ferro que cede (200), escada de terra só com a lanterna (260) e o
  corredor das camas (300): 46 camas de cada lado, rostos de olhos abertos numa textura só, plaquinhas com nome.

| Tempo | Cena |
|---|---|
| 0 a 17 s | O ralo; a Helena desce à garagem com o Caio; a porta cinza "SÓ ABRE PRA MÃE", "CEDEU". |
| 17 a 37 s | A escada de terra; o corredor; "CENTENAS" de crianças "SEM PISCAR"; Pedro, Ana, Lucas: "TODAS DISSERAM". |
| 37 a 62 s | A cama com a luz acesa: "THEO. MÃE AINDA NÃO"; o abraço, "FRIO", o peito sobe; "HELENA. RESERVADA.", "QUENTE". |
| 62 a 80 s | As luzes apagam; voltam com a Cida ajoelhada dando sopa de terra; ela vira: "FORTE". |

## Parte 5: "A zeladora" (pronta, v1)
- **Vídeo:** `videos\Devolvidos - parte 5.mp4`, 73,4 s, 1080x1920.
- **Capas:** `capa A.png` ("SÓ PRECISA DE / DUAS / palavras: MEU FILHO", a Helena de boca aberta) e `capa B.png`
  ("A COLHER / CHEGOU NA BOCA / dele. E ele ACORDOU", a colher de terra na boca do Theo).
- **Final:** o Theo abre os olhos: "Mãe, não." A Helena abre a boca: "Meu fi—" e corte seco. "O QUE VOCÊ TERIA
  DITO? / SEGUE PRA VER A PARTE 6".
- **Cenário:** só o corredor das camas (300). O rosto da Cida racha em três texturas (inteiro, rachado, com terra);
  as crianças sentadas são duas malhas prontas (olhando o corredor e viradas para a Helena) trocadas por
  visibilidade; o flashback de 1994 é o mesmo corredor em preto e branco com escombros caindo.
- **Voz:** filtro novo `coro` no `audio_reels` (voz de criança em camadas) para o "Diz. Diz. Diz.".

| Tempo | Cena |
|---|---|
| 0 a 7 s | Lembrança no corredor; a colher de terra pingando; "Era você." |
| 7 a 22 s | A Cida, luz de baixo: zeladora, "1994" em preto e branco; o rosto "RACHOU", "TERRA SECA". |
| 22 a 30 s | Luz fria: "toda mãe que diz meu filho me dá calor", "30 ANOS COM FRIO". |
| 30 a 46 s | O Caio grita "NUNCA DEVOLVE"; "HOJE", "DIZ pro Caio", "INTEIRO"; o Caio chora terra. |
| 46 a 56 s | Todas as crianças sentam ao mesmo tempo, as cabeças viram; o coro: "DIZ." três vezes. |
| 56 a 73 s | Theo, Caio, colher; a colher na boca; o Theo abre os olhos: "Mãe, não."; "Meu fi—" e preto. |

## Parte 6: "Os dois" (pronta, v1, final da série)
- **Vídeo:** `videos\Devolvidos - parte 6.mp4`, 77,3 s, 1080x1920.
- **Capas:** `capa A.png` ("ELA DISSE / MEU FILHO / aos DOIS", os dois meninos idênticos na mesa) e `capa B.png`
  ("QUEM CONTA / ISSO? / ele jura que NÃO SABE", o menino que virou a cabeça e sorri).
- **Final:** de pé às três da manhã, de frente pra parede; a cabeça vira inteira e ele sorri; corte em
  "levantado". "QUAL DOS DOIS ESTÁ CONTANDO? / COMENTA AQUI EMBAIXO". Emenda no começo da parte 1 (loop).
- **Cenários:** corredor das camas (300) com o teto caindo, escada de terra (260), garagem com o portão de sol
  (200), banheiro (440), cozinha com os pratos de tomate (400) e o corredor de casa à noite (470). Das falas 20 a
  28 o narrador é um dos meninos (voz de criança); 20 a 25 ficam no preto, com vislumbres de 0,4 s.

| Tempo | Cena |
|---|---|
| 0 a 14 s | "ESCOLHA UM"; "Theo. Você é meu filho." "Caio. Você também." "DOIS"; silêncio. |
| 14 a 27 s | A colher cai; a Cida derrete e afunda; o teto cai; as crianças tossem terra e "ACORDARAM". |
| 27 a 35 s | A Helena com os dois no colo, escada acima; o sol na garagem. |
| 35 a 49 s | Banho, tomate, "IDÊNTICOS", "QUAL É QUAL?", "CARNE". |
| 49 a 66 s | Preto: "SOU EU", sopa, corredor, camas, "QUAL EU SOU?". |
| 66 a 77 s | O menino de frente pra parede; a cabeça vira, "SORRINDO"; corte e a pergunta. |

## Como refazer uma parte
Da pasta `arquivos\parteN\v1`: `audio_reels falas .`, `narracao .`, `ps2_longo . --snap ...`, `ps2_longo .`,
`audio_reels mix .`, juntar `mudo.mp4` + `mix.wav` com o ffmpeg e `ps2_longo . --capa A` (e `B`). Ver
`documentacao\COMO-GERAR-VIDEOS.md`.
