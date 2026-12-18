# Padrão dos vídeos do perfil

Perfil de histórias para Instagram e TikTok. Vale para todo vídeo novo.

## Objetivo
Viralizar: dopamina máxima, prender muito a atenção e engajar. Pode ser **bem apelativo**, com gatilhos,
apelos audiovisuais e técnicas de retenção. Vídeo bonito e calmo não basta.

## Histórias reais e de ficção
- **História real** (apresentada como fato): os fatos têm de ser verdadeiros. Apelativo na forma, nunca
  inventando o conteúdo. Confira datas, nomes e números antes de gravar a narração.
- **Ficção**: livre.

## Formato
- Vertical 1080x1920, **no mínimo 61 s (1:01)**, alvo de 62 a 66 s: a monetização (TikTok) só paga vídeo com mais
  de 1 minuto. Vale para todo vídeo e toda parte de série, a não ser que o usuário peça outra duração. Os segundos
  a mais vêm de história (mais um detalhe, mais uma virada, mais tensão), nunca de narração lenta, pausa
  morta ou tela parada; o ritmo de cortes continua o mesmo. Roteiro: uns 150 a 165 palavras. Tudo importante entre 220 px do topo e 1500 px (o resto o Instagram cobre).
- Narração em pt-BR com voz neural (edge-tts), 10 a 12% acelerada, sem mudar o tom.

## Técnicas de retenção (use todas)
1. **Gancho em 0 a 3 s**: começa no meio da ação ou num close; número ou frase-choque gigante na tela;
   impacto grave; uma pergunta aberta que só se responde no fim.
2. **Ritmo**: corte a cada 1,5 a 2,5 s; câmera sempre em movimento; zoom de impacto e tremida nas
   palavras-chave; flash branco nos cortes fortes.
3. **Legenda estilo Reels**: grande, maiúscula, branca com contorno preto, palavra-chave em amarelo,
   "pop" a cada bloco de até 3 palavras, sempre cabendo na largura.
4. **Texto na tela**: números enormes no centro, contador rodando (anos, valores), carimbo para a frase
   de impacto.
5. **Som**: whoosh nos cortes, boom e hit nos números, tique-taque acelerando em passagem de tempo,
   batimento cardíaco na tensão, riser antes da revelação, grave forte ("drop") na frase final.
   Trilha tensa que corta para **silêncio** antes do clímax.
6. **Pausas**: curtas entre falas para manter o ritmo; uma pausa longa e dramática antes da revelação.
7. **Detalhe surpreendente** no meio (ex.: o comandante tinha virado vendedor de livros).
8. **Final**: câmera lenta, revelação, tela escurece, **pergunta na tela** para gerar comentário
   ("VOCÊ TERIA SAÍDO DA SELVA? COMENTA AÍ"). O fim emenda no começo para o vídeo rodar em loop.

## Capa (thumbnail)
Todo vídeo sai com **duas capas (A e B)** para testar qual dá mais clique. Quando o usuário escolher uma, apague
a outra (o png em `videos\` e as fontes dela) sem perguntar. Regras:
- **1080x1920**, mas tudo o que importa dentro do **miolo 3:4** (1080x1440, de y=240 a y=1680): é o que a
  grade do perfil mostra. Confira os dois cortes antes de entregar.
- **Rosto em close com emoção forte** (raiva, medo, espanto), com luz dramática quente de baixo e fundo escuro.
- **Pouco texto, enorme**: no máximo 5 palavras grandes + 1 linha de apoio embaixo. Número gigante quando a
  história tiver um ("29 ANOS").
- **Lacuna de curiosidade**: a capa promete o absurdo sem explicar ("ELE LUTOU 29 ANOS / numa guerra que já
  tinha acabado"). Nunca entregue a resposta na capa.
- **Contraste**: branco e amarelo com contorno preto grosso; palavra-chave numa faixa vermelha; degradê escuro
  em cima e embaixo para o texto saltar.
- **Selo** vermelho no topo ("HISTÓRIA REAL" nas reais; nas de ficção, algo como "VOCÊ NÃO VAI ACREDITAR").
- **Seta vermelha** apontando para o rosto ou para o detalhe que gera a pergunta.
- Variante A e B mudam o texto (ângulo da curiosidade), não a imagem, para o teste ser justo.
- Números em fonte legível (a pixelada confunde 5 com S).

## Séries em partes (2 ou 3 vídeos)
Servem para levar a pessoa ao perfil (ver as outras partes) ou fazê-la seguir (para esperar a próxima).
- **Cada parte termina num gancho no pior momento**: corte seco numa frase que muda tudo ou numa pergunta
  sem resposta ("e o que eles acharam três meses depois... os médicos não conseguiram explicar"). Não pode ter
  um final que satisfaça.
- **Toda parte depois da 1 começa com 3 s de recapitulação** ("Na parte 1, ...") e logo um gancho novo:
  quem cair direto na parte 2 entende e quer ver a 1.
- **Escalada**: cada parte traz algo mais absurdo ou mais estranho que a anterior; a resposta (ou o golpe
  final) só na última.
- **CTA de série** em vez da pergunta: "PARTE 2 NO PERFIL →" quando já postada, ou "SEGUE PRA NÃO PERDER A
  PARTE 2". A última parte volta à pergunta de comentário.
- **Etiqueta "PARTE X"** (só o número, nunca "PARTE 1/3": não anuncie quantas partes faltam, a história não
  fica presa a um total) no começo do vídeo e na capa; as capas da série seguem o mesmo visual, mudando a
  frase (a grade do perfil fica uma sequência).
- Poste as partes perto uma da outra (mesmo dia ou dias seguidos) para quem chega ao perfil achar a
  continuação.

## Referência
Em `historias\`: `onoda\` é o primeiro vídeo feito neste padrão (a v2), `melado\` o primeiro em 3D cartoon e `desaparecida\` a
primeira série (terror, estilo PS2). Roteiros de
série esperando escolha: `roteiros\series-em-3-partes.md`. Como gerar: `COMO-GERAR-VIDEOS.md`.
