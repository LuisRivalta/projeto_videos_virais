# Mogópolis: a cidade do queixo

Comédia de ficção em **3D cartoon** sobre o meme do looksmaxxing. Em Mogópolis, queixo vale mais que dinheiro. O
Betinho (1,50 m, dente torto, sem queixo) é mogado pelo Clavicular, treina e volta Chad. Roteiro e continuação em `roteiro.md`.

## Para postar (parte 1)
- **Vídeo:** `videos\Mogópolis - parte 1.mp4` (1080x1920, 30 fps, 83 s, com as músicas de `musicas\`).
- **Vídeo sem música:** `videos\Mogópolis - parte 1 - sem música.mp4` (voz e efeitos), para pôr um som em alta pelo app.
- **Capas para testar:** `capa A.png` ("ELE FOI MOGADO") e `capa B.png` ("A CIDADE DO QUEIXO").
- **Legenda (sugestão):** It's over pro Betinho? De SUB 3 a Chad em 30 dias. Quem é o queixo no céu? #looksmaxxing #mewing
  #mogged #sigma #humor #animacao #ficcao #fy #parte1
- **Música original no app:** usar a versão sem música. O "bye bye" das edits é, pelas fontes achadas, "ICEWHORE!" (Lumi Athena); outras do
  meio: "ecstacy" (SUICIDAL-IDOL) e "looksmaxxing (Sped Up Drift Phonk)" (PXTXR). Alinhar o drop com 0:54,9 e o "bye bye" com 0:30,3 e 1:10,4.

## Para postar (parte 2)
- **Vídeo:** `videos\Mogópolis - parte 2.mp4` (90 s) e `videos\Mogópolis - parte 2 - sem música.mp4`. "Bye bye" em 0:34,4; drop em 1:17,0;
  a montanha abre os olhos em 1:24,3.
- **Capas:** `capa A.png` ("ELE ROUBOU OS QUEIXOS") e `capa B.png` ("NÃO TOME A BLACKPILL").
- **Legenda (sugestão):** Ele ficou 60 anos calado e quebrou o silêncio pra contar isso. Você tomaria? #looksmaxxing #mogged #mewing
  #blackpill #humor #animacao #ficcao #fy #parte2
- **Próxima:** a tela final promete a parte 3 (a montanha está viva?).

## Onde está publicado
- GitHub (repositório público): tudo, menos os dois MP4 com música comercial, que só existem neste PC. As versões sem música estão lá. Portal de vídeos: ainda não (o envio é feito pelo outro PC).

## Regras da história
- Clavicular é também o apelido de um streamer real. O personagem é um Chad genérico: não copiar o rosto, a voz nem fatos
  da vida dele.
- O bonesmashing é sempre piada: marreta de brinquedo que faz "fuiin", não funciona (só dá um galo, o bicho) e leva o aviso
  "não faça em casa". Nada de mostrar como técnica.
- A blackpill aqui é só um item lendário de fantasia, uma pílula do tamanho de uma melancia. Nada do discurso real dos fóruns (ódio a
  mulheres, desistir da vida), e a parte 3 deve desmontar a lenda, não confirmar.
- O alvo da piada é a obsessão com o queixo, nunca as mulheres. Sem termos pesados dos fóruns.
- O Betinho mantém a camiseta amarela e um dente (de ouro) depois de virar Chad.

## Arquivos (`arquivos\v1\`)
- `falas.txt` (29 falas; palavras em inglês escritas como se fala, e o `SUB` do `overlay.js` corrige na legenda), `audio.json`.
- `trilha.py`: phonk, efeitos e `cues.json`; a batida (173 bpm, phonk acelerado; `mul=2` faz a versão slowed) nasce no drop, e os cortes seguem a mesma grade. `som.sh` mixa tudo.
- `src\mog.js`: elenco (`pessoa` com `set(0 a 1)`: de betinha a Chad), cidade (`mogopolis`), banheiro, academia, bichos e objetos.
- `src\fx.js`: régua, análise facial, raio, linhas de velocidade. `src\main.js`: efeitos de edit (`post`: `bw`, `red`, `vio`, `rgb`, `zoom`, `inv`).
- `src\shots.js`: as 61 cenas e a capa. `src\overlay.js`: legenda, textos e capas.

## Parte 2 (`arquivos\parte2\v2\`, a que vale)
A `v1` tem o final antigo (dente, fechadura e o velho dentro do queixo). A `v2` muda da fala 20 em diante: `src\pilula.js` (Mestre Mewing,
pílulas, templo, mapa, Monte Over) e as cenas de `escada` a `partiu`. O `emenda.sh` renderiza só do quadro 1506 ao fim e emenda no começo da `v1`.

### O que vem da v1
Mesma estrutura, com o `mog.js` da parte 1 mais `queixo(0 a 1)` (tira o queixo de qualquer Chad) e `src\mandibulo.js`: o gigante, queixos
voadores, boleto, pintura rupestre, porta no queixo e a sala do velho. Voz do gigante: filtro `gigante` do `audio_reels`.

## Ferramentas da história (`arquivos\`)
- `remendo.py`: renderiza só os trechos que mudaram e costura no vídeo sem som (`python ../remendo.py mudo.mp4 inicio,fim,volta`).
- `final.sh`: junta som e imagem e salva as duas versões em `videos\` (`bash ../final.sh mudo.mp4 "parte 1"`).
- `som_real.sh`: mixagem com as músicas de `musicas\` (`bash ../som_real.sh 1`, dentro de vN); os trechos ficam no `musicas.py`. Rodar o
  `som.sh` ou o `final.sh` devolve o phonk sintetizado: depois deles, rodar o `som_real.sh` de novo.

## Músicas (`musicas\`, fora do git: são gravações comerciais, sem licença de publicação)
| Arquivo | Música | Parte 1 | Parte 2 |
|---|---|---|---|
| `byebye` | ICEWHORE!, Lumi Athena ("bye bye" em 12,82 e 34,84; grave em 13,16 e 35,18) | mogadas e transformação | mogada e viagem |
| `mogger` | ecstacy (slowed), SUICIDAL-IDOL | Clavicular | Mandíbulo e Mestre Mewing |
| `jealousy` | MY JEALOUSY, vivi baby | treino | roubo dos queixos e lenda da blackpill |
| `chad` | Can You Feel My Heart, Bring Me The Horizon | volta como Chad | último queixo e Monte Over |
| `mogged` | MOGGED (ultra slowed), PRIXS | abertura e final | abertura |

## Como refazer (Git Bash, de dentro de `arquivos\v1\`)
1. Junção `node_modules` e `python -m venv .work/venv && .work/venv/Scripts/python -m pip install numpy`.
2. `audio_reels... narracao .`, `node render.mjs cenas > cenas.txt` e `bash som.sh`.
3. Revisar: `python tempos.py` e `bash folha.sh stills/1 10 "$(cat tempos_1.txt)"` (uma folha por vez: três juntas travam a placa).
4. Vídeo sem som: `bash render_partes.sh` (uns 5 a 9 minutos) e depois o `final.sh`. Equivale a juntar com `mix.wav` como no `historias\rabicopolis\LEIA-ME.md`, sem o `-af` e com `-crf 22 -maxrate 7M -bufsize 14M` (o grão das edits pesa).
5. Capas: `node render.mjs stills 1000,1001 capas` e ampliar para 1080x1920.
