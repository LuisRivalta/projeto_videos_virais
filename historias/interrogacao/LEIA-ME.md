# Interrogação (isekai, série, ficção)

O Davi morre e acorda, já matriculado, numa academia de magia. Ninguém sabe que ele é de outro mundo. Na cerimônia o
cristal mostra "?". O "?" é espaço vazio: ele **absorve** o poder dos monstros que derrota, devagar, do mais fraco ao mais forte.

- História do arco (11 partes, lore, missão, poderes com limite): `roteiros\isekai-interrogacao-arco-1.md`.
- Regra do "?": `roteiros\isekai-interrogacao.md`. Roteiro em vigor: `roteiros\isekai-interrogacao-v4-parte-1.md`.
- Só a Mestra sabe de onde ele veio (aprovado pelo usuário em 25/12/2026).
- Estilo anime 3D (skill `anime-3d`). Etiqueta só "PARTE N", sem o total.

## Parte 1 (v3, 26/12/2026), em vigor
- **Vídeo:** `videos\Interrogação - parte 1.mp4`. 81 s, 1080x1920. Fontes em `arquivos\parte1\v3`.
- **Capas:** A "MEU PODER: ? / e só tenho 30 dias"; B "QUEM ME MATRICULOU? / um ano antes de eu chegar" (`capa.js`).
- **Vozes:** Antonio (narrador e, com filtro `prefeito`, Bento e Rick; `coro` no "Vazio!"); Francisca (Mestra).
- `b1.js` (rua, falas 1 a 3), `b2.js` (pátio, 3 a 19: a carta, a cerimônia, a turma toda rindo dele, 30 dias, a espada velha),
  `b3.js` (portão da floresta, 20). Corta nos olhos do Tição no mato.
- **Risada da turma:** `risada.py` (vozes do edge-tts sobrepostas); o `monta.sh` encaixa pelo tempo das falas.
- **Lugares próprios da série** em `lugar.js`: `patio` (cerimônia, torre de grimórios) e `portao` (muro, portão que abre com
  `P.abre(t)`, floresta escura), mais `moita()`. Uso: `import './lugar.js'` e `new Palco({ cenario: 'patio' })`.
- **Peças** em `comum.js`: uniformes, figurantes, cristal, crachá, carta, lampião do Rick, espada velha, Tição (só a silhueta).
- **Pistas plantadas:** carta assinada há 1 ano, lampião de mineiro no Rick, a Mestra não se surpreende com o "?".
- **v2 (recusada):** terminava no porão com o Tição. O usuário achou que não fazia sentido. Pronta em `arquivos\parte1\v2\pronto`.

## Parte 2 (v2, 26/12/2026): a caçada
- **Roteiro:** `roteiros\isekai-interrogacao-parte-2.md`. **Vídeo:** `videos\Interrogação - parte 2.mp4`. 81 s. Fontes em `arquivos\parte2\v2`.
- **Capas:** A "A ESPADA QUEBROU / e eu não tenho magia"; B "PERDI PRO NÍVEL 1? / o mais fraco da floresta" (`capa.js`).
- **Vozes:** Antonio (narrador e, com filtro `prefeito`, Rick); Francisca com filtro `estacao` (sistema).
- `b1.js` (portão, fala 1), `b2.js` (lembrança no pátio, 2), `b3.js` (luta na mata, 2 a 18), `b4.js` (volta ao portão, 19 a 21).
- **Ponto fraco do Tição: água.** Ele freia na poça antes de o Davi entender; o casaco molhado abafa a brasa.
- **`ticao.js`:** a criatura inteira. `T.abre(t)` abre as placas do peito, `T.apaga(t)` esfria o corpo.
- **`pecas.js`:** espada quebrada (`toco`, `lasca`), `casaco` (pano), `poca`, `montanha` com a mina em brasa, `fio` da absorção, `vapor`
  e as poses `esconde`, `segura`, `toureiro`, `dedo` (capa), `chama` (chama no dedo, longe do rosto).
- **Barras de vida:** a do inimigo fica em cima dele e vai de verde a vermelha (padrão da skill, pedido do dono do perfil); a do Davi fica no canto. Nada de duas barras no topo.
- **Para lembrar na parte 3:** o Davi perdeu o casaco e o crachá, ficou só com o cabo da espada, e a Mestra viu a chama.
- A risada da lembrança vem de `arquivos\parte1\v3\tmp\risada.wav` (feita por `risada.py` da parte 1).

## Parte 3 (v2, 26/12/2026): o duelo e o caderno
- **Roteiro:** `roteiros\isekai-interrogacao-parte-3.md`. **Vídeo:** `videos\Interrogação - parte 3.mp4`. 79 s. Fontes em `arquivos\parte3\v2`.
- **Capas:** A "EXISTIU OUTRO IGUAL A MIM / há trinta anos"; B "PERDI DE PROPÓSITO / ninguém pode ver meu poder" (`capa.js`).
- **Vozes:** Antonio (narrador e, com filtro `prefeito`, Rick e Bento); Francisca (Mestra).
- `b1.js` (portão, falas 1 a 3), `b2.js` (alojamento à noite, 4 a 7), `b3.js` (duelo e quadro de caça no pátio, 8 a 16), `b4.js` (dentro da torre, 16 a 21).
- **`torre.js`:** o cenário `torre` por dentro (salão redondo com três andares de estantes). Não tem luz própria: a cena chama `P.luz`.
- **`pecas3.js`:** `quadro` de caça com cartazes, caderno do Caio (`fechado`, `aberto` com folhas arrancadas), `pilha` de livros, `marca` (queimadura), `linhaFicha` e as poses de sentar, tapa e ler.
- **Regra do poder:** a faísca sai 3 vezes por dia; na terceira o dedo queima.
- **Pistas plantadas:** queimadura antiga na palma da Mestra; Caio, aluno de 30 anos atrás com o mesmo "?" (faísca e lama); folhas arrancadas há pouco tempo; cartaz do sapo; cartaz velho do ogro (nível 14, encerrado).
- **A melhorar (retorno do dono do perfil, 26/12/2026): não gostou muito do combate entre o Davi e o Rick.** Ele não disse o que incomodou; perguntar antes de refazer.
  O que eu vejo na folha, como hipótese:
  - os dois ficam parados frente a frente e trocam um golpe de cada vez, sem sequência;
  - as bolas de fogo são quase iguais, e a explosão tapa o Davi na hora do impacto;
  - quase todos os planos abertos usam a mesma câmera (`cam.dupla` do mesmo lado);
  - o Davi só rola uma vez; falta correr, usar o cenário, quase chegar e ser parado;
  - o golpe do cabo, que é o clímax, passa rápido e o Bento fica no meio, atrás dos dois.
- **Para lembrar na parte 4:** a caça é o sapo de lama (nível 2, paga 40); só a Lina viu o 100 virar 99; o Davi segue só com o cabo da espada e ninguém além da Mestra sabe da faísca.

# Versão antiga (guardada)
O usuário achou estranho ele surgir do nada numa sala branca com todos sabendo que ele é de fora, e o ogro forte demais para começo.

## Parte 1 (v1, 25/12/2026)
- **Vídeo:** `arquivos\parte1\v1\pronto`. 64,5 s, 1080x1920. Fontes em `arquivos\parte1\v1`.
- **Vozes:** Antonio (narrador, Davi e, com filtro `prefeito`, o Rick); Francisca (mestra).
- **Capas:** `capa A.png` ("MEU PODER: ? / sem poder, tô fora") e `capa B.png` ("1 TOQUE DECIDE TUDO / o meu deu errado").
- **Final:** "?" no preto, "SEGUE PRA NÃO PERDER A PARTE 2".

| Bloco | Falas | Cena |
|---|---|---|
| `b1.js` (rua, chuva) | 1 a 3 | A morte como gancho, quem é o Davi, o celular, o sinal fechado, o clarão. |
| `b2.js` (templo) | 3 a 16 | Acorda no templo, a mestra explica a regra, fogo, gelo e trovão, a vez dele, "?". |

## Parte 2 (v1, 25/12/2026)
- **Vídeo:** `arquivos\parte2\v1\pronto`. 63,8 s. Fontes em `arquivos\parte2\v1`.
- **Capas:** A "EXPULSO SEM PODER / na primeira noite"; B "NÃO ERA FOGUEIRA / e eu cheguei perto" (`capa.js`).
- `b1.js` (templo, falas 1 a 8): o que o "?" quer dizer, o Rick zoa, ele pede trabalho e é expulso.
- `b2.js` (floresta, falas 9 a 16): o portão fecha, a noite, a luz laranja, o ogro, o tapa. Corta no punho em chamas.

## Parte 3 (v1, 25/12/2026)
- **Vídeo:** `arquivos\parte3\v1\pronto`. 62,5 s. Fontes em `arquivos\parte3\v1`.
- **Capas:** A "O ? NÃO ERA NADA / era espaço vazio"; B "AGORA O FOGO É MEU / e ainda cabe mais" (`capa.js`).
- `b1.js` (falas 1 a 13): a terra apaga a brasa, a luta, ele absorve o fogo. `b2.js` (templo): lembrança do "?".
  `b3.js` (falas 14 a 16): o status, a outra interrogação, os passos.
- **Final:** votação. A) golem de pedra, B) cavaleiro das sombras. A parte 4 depende do resultado.

## Prévia (72 s, tudo num vídeo só)
Em `arquivos\ep1\v1` (pronta em `pronto\`). O usuário gostou, mas achou corrida; virou as 3 partes acima.

## Refazer
Na pasta da parte: `bash monta.sh saida.mp4` renderiza tudo; `bash monta.sh saida.mp4 "2"` só o bloco 2 e remonta.
Mudou fala ou pausa: `audio_reels ... falas` e `narracao` antes. O ponto de corte entre os blocos (`T`, em `comum.js`)
sai sozinho da narração. Capas: `render.mjs quadros capa.js 0.5,1.5 pasta` (na parte 1, `capas/capa.js`).
