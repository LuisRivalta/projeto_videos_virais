---
name: anime-3d
description: Faz vídeo vertical em anime 3D (estilo jogo/isekai) inteiro em código com three.js - personagens com contorno e sombra de desenho, luta coreografada, magia e monstros. Vem com cerca de 95 movimentos (andar, correr, ninja, pular, mortal, socos, chutes, cortes de espada, lança, martelo, adagas, arco, armas de fogo, escudo, magia, defesas, quedas), 17 armas, 12 personagens prontos, 15 cenários (floresta, lago, deserto, rua com chuva e lugares fechados detalhados - castelo, masmorra, dungeon, mata, quarto, guilda, taverna, bar), magia de 10 elementos, flecha, bola de fogo e tiro, câmeras, HUD de RPG, som sintetizado e um padrão para criar criaturas novas (dragão, lobo, gosma, qualquer bicho). Use quando o usuário rodar /anime-3d ou pedir anime 3D, isekai, luta de anime, espada, magia, aura, dragão, monstro, criatura, guilda, taverna, masmorra, castelo, "sistema/nível", terror ou lenda em rua escura com chuva ou o estilo dos vídeos respawn.isekai, ascendra.rpg e idlemerchantrng.
---

# /anime-3d

O motor fica nesta pasta. A história só precisa de um `cena.js`, em qualquer lugar. `SKILL` abaixo é a pasta base desta skill.

**Vai criar algo que não está pronto (dragão, monstro, lugar, magia, personagem)? Leia `CRIACAO.md` antes.** É o padrão a seguir, com o que é obrigatório e o que é livre.

## Passos
1. Copie `cenas/modelo.js` para `historias\<nome>\arquivos\vN\cena.js`. Luta completa para estudar: `cenas/duelo.js` (vídeo em `exemplo/duelo.mp4`). Armas de longe, magia, gigante e HUD: `cenas/arsenal.js`. Terror, lenda ou suspense: `cenas/rua.js` (vídeo em `exemplo/rua.mp4`). Monstro: `cenas/dragao.js`. Todas as magias, flechas e tiros com nome: `cenas/efeitos.js`. Os lugares fechados: `cenas/lugares.js`. Cada um tem vídeo em `exemplo/`.
2. Com narração: `falas.txt` + `audio.json`, depois `audio_reels ... falas` e `narracao` (ver `COMO-GERAR-VIDEOS.md`). A cena importa o `timeline.js` da mesma pasta.
3. Conferidor automático, primeiro de tudo (uns 10 s): `node SKILL/render.mjs confere cena.js`. Acusa golpe fora da tela ou que não encosta, corte em cima do contato, plano sem ninguém, tempo morto, personagem afundado ou dentro de outro, texto coberto pelos botões do app e som com nome errado. `ERRO` se corrige; `aviso` se olha e decide. Plano vazio de propósito: `P.plano(t, cam, { vazio: true })`.
4. Folha de conferência, sempre antes do vídeo (o conferidor não vê beleza nem personagem tapado por outro): `node SKILL/render.mjs folha cena.js folha.png 0 60 48 12`
5. Quadro grande: `node SKILL/render.mjs quadros cena.js 1.2,3.4 pasta`. Olhe pelo menos um quadro de cada golpe e de cada close.
6. Vídeo 1080x1920 com som: `node SKILL/render.mjs video cena.js saida.mp4 --partes 4 [--audio vo.wav] [--blur 5]`
   - Numa RTX 4060: uns 0,25 s por quadro (26 s de vídeo em 3min20). O borrão é automático: `--blur` é o mínimo de passadas, e cena rápida usa até 11 (demora até o dobro). Prévia: `--blur 1` (sem borrão, bem mais rápido). `--mudo` desliga o som.
   - `saida.mp4 10 20` renderiza só esse trecho. O áudio já sai em -14 LUFS.

Precisa do kit em `~/claude-animation-skills/kit` (`documentacao\INSTALACAO.md`, seção 3) e do ffmpeg. Não precisa de junção `node_modules`.

## Exemplo mínimo
```js
import { Palco, Ator, Luta, cam, V, ELENCO } from 'anime';
const P = new Palco({ dur: 6, cenario: 'lago', variante: 'incendio' }), L = new Luta(P);
const A = P.ator(new Ator(P.cena, { ...ELENCO.kael, pos: [-4, 0], vira: 90, arma: 'katana', postura: 'espada' }));
const B = P.ator(new Ator(P.cena, { ...ELENCO.bruto, pos: [1, 0], vira: -90, postura: 'pesada' }));
A.anda(0, 1.2, [-.6, 0], { mov: 'ninja' });              // de 0 a 1,2 s até x, z
P.plano(0, cam.corrida(A)); P.plano(1.1, cam.dupla(A, B, { gira: [-10, 5] }));
L.bate(1.7, A, 'corte', B);                              // 1.7 = instante do CONTATO
L.bate(2.3, B, 'esmaga', A, { erra: true }); A.faz(2.05, 'esquivaTras');
L.bate(3.0, A, 'chuteGiratorio', B, { tela: true, lenta: .2 });
P.hud.vida(A, { estilo: 'jogador' }); P.hud.vida(B, { nivel: 'NV 47' });
L.passos(); P.pronto();                                  // sempre no fim, nesta ordem
```
Unidades: metro, segundo e grau. O personagem olha para +Z; `vira: 90` olha para +X (direita da tela).

## Movimentos: `A.faz(t, nome, { vel, espelho, mix })`
- **Andar** (`A.anda(t0, t1, [x, z], { mov })`, passada presa à distância, sem pé escorregando): andar, marchar, correr, disparar, ninja, furtivo, recuar, avancar.
- **Soco**: jab, direto, cruzado, gancho, socoCorpo, martelo, socoGiro, cotovelada, cabecada, rajada.
- **Chute**: chuteFrontal, chuteCircular, chuteLateral, chuteGiratorio, machado, rasteira, joelhada, voadora, chuteMortal.
- **Espada**: corte, corteVolta, corteLateral, corteAlto, corteSubindo, estocada, corteGiro, saque, corteAereo, defesaEspada, aparar, embainha.
- **Uma mão**: golpe1m, reves1m, arremesso. **Lança**: estocadaLanca, varredura, girarLanca. **Pesada**: esmaga, ceifa. **Adagas**: adaga1, adaga2, adagasX.
- **De longe**: atiraFlecha, tiro, tiroFuzil, tiroEscopeta, conjura, lancaMagia, tocaChao, ergueMaos, bolaEnergia, carregar. **Escudo**: defesaEscudo, escudada.
- **Defesa e acrobacia**: defesa, esquivaTras, esquivaLado, abaixa, rolamento, mortalTras, mortalFrente, pular, queda, pousoHeroi.
- **Apanhar**: levaCara, levaCaraEsq, levaBarriga, cambaleia, voaLonge, lancadoAlto, derrubado, desaba, levantar, kipUp.
- **Atuação**: parado, heroico, bracosCruzados, apontar, assustado, ajoelhar, sentar, deitado, chamar, mostraMao, agarrar, arrancar, falar, comemorar, rir, ofegar.
- **Posturas** (`postura:` ou `A.postura(t, nome)`, para onde ele volta depois de cada golpe): parado, heroico, guarda, espada, umamao, lanca, pesada, adagas, arco, pistola, fuzil, escudo, mago, fera.

Ver todos quadro a quadro: `node SKILL/render.mjs catalogo SKILL/cenas/catalogo.js pasta "corte|chute"`.

## Ator
- `A.cara(t, x)`: neutro, determinado, bravo, grito, dor, surpresa, medo, feliz, sorriso, confiante, triste, cansado, fechado, nocaute, rindo, frio, furia. Olho aceso: `{ base: 'bravo', brilho: 1 }`.
- `A.fala(t0, t1)` mexe a boca. `A.olha(t, B)` vira para alguém. `A.vai(t0, t1, [x, z])` desliza. `A.empurra(t, [dx, dz], d)`. `A.sobe(t, y)`. `A.some(t)` / `A.some(t, true)`. `A.guardaArma(t)` / `(t, true)`.
- **ELENCO** (originais): kael, jessica, ronin, lia, bruto, cavaleiro, maga, arqueira, atirador, capuz, colosso (gigante de neon), goblin. Folha: `cenas/elenco.js`.
- **Personagem novo** = opções no `new Ator`:
  - corpo: `pele, musculo 0-1.2, larg, esc`; `olhos: { olho, cilios, blush, sobL }`
  - `cabelo: { tipo, cor }`: espetado, curto, liso, lateral, longo, rabo, coque, moicano, careca
  - `tronco: { tipo, cor, cor2, estampa(g, w, h) }`: camiseta, regata, moletom, jaqueta, quimono, armadura, sem
  - `calca.tipo`: justa, larga, hakama, bufante, bermuda. `pes.tipo`: tenis, bota, metal, descalco, sandalia
  - `chapeu.tipo`: palha, capuz, elmo, mago, coroa, chifres
  - extras: `capa, saia, cachecol, faixa, cinto, ombreira, bracadeira, caneleira, luvas, halo, neon`
  - acabamento (é o que tira a cara de boneco liso; use pelo menos `detalhe` em todo personagem): `detalhe: 0xe8b23a` (barrado bordado em manga, calça, saia, bota e barra do tronco), `tiras: { cor, cor2, dupla }` (correia no peito com fivela), `cinto: { cor, pontas: true }` (pontas soltas ao vento), `bainha: { cor, cor2 }` (na cintura), `aljava: { cor, cor2, pena }` (com flechas). `rasgos: 2` (roupa rasgada com a pele e o arranhão aparecendo; 0 = nova, bom para mostrar que a pessoa apanhou). Tecido já vem com hachura, costura, listra lateral e bordado na cor do `detalhe`; a `capa` ganha moldura e emblema (`emblema: false` tira).
- **Armas** (`arma` na direita, `armaE` na esquerda): espada, katana, espadao, adaga, machado, martelo, lanca, bastao, foice, maca, cajado, pistola, fuzil, escopeta, mosquete, escudo, arco. Com brilho: `{ tipo: 'katana', brilho: 0x50c0ff }`.

## Luta: `L`
- `L.bate(tContato, A, golpe, B, op)`: anda até encostar, acerta, B reage, congela, treme, solta faísca, som e dano. `op`: `em` (cabeca, peito, barriga, quadril, pernas), `forca` 0-3, `reacao`, `defende`, `erra`, `dano`, `lenta`, `tela` (quadro preto e branco), `espelho`, `cara`.
- `L.trava(t0, t1, A, B)` lâminas travadas. `L.rajada(t0, t1, A, B)` metralhada de socos.
- `L.dispara(t, A, golpe, B, { elemento, estado, erra, defende, vel })`: flecha (fica cravada), bala (clarão, cápsula, furo), energia, fogo, corte, arma. `elemento: 'fogo'` vira flecha de fogo; `estado: true` deixa o alvo queimando, congelado etc.
- `L.magia(t, A, golpe, B, { forma, elemento, forca, dura, estado, erra })`: magia completa (círculo, carga, efeito, reação, som). `golpe`: conjura, lancaMagia, tocaChao, ergueMaos, bolaEnergia. `B` pode ser alguém ou um ponto `V(x, 0, z)`.
  - `forma`: bola, espinhos, relampago, tornado, meteoro, explosao, feixe, sopro, prisao, chuva.
  - `elemento`: fogo, gelo, raio, agua, vento, terra, luz, sombra, veneno, arcano, uma cor `0x...` ou um objeto próprio.
- `L.metralha(t0, t1, A, B, { cad, erra, final })`: rajada de fuzil ou pistola.
- `L.salto(t, A, 'mortalFrente')` põe poeira e som no pulo. `L.passos()` no fim: poeira/água e som em cada passada.

## Tempo, câmera e tela: `P`
- `P.plano(t, cam.X(...))` corta a câmera. Valor `[de, até]` anima durante o plano:
  `dupla(A, B, { gira, dist, alto, max })`, `rosto(A, { lado, dist })`, `corpo`, `ombro(A, B)`, `corrida`, `chao`, `topo`, `segue(pos)`, `livre(de, ate)`.
- `P.recentra(t, A, B)`: num corte, traz o cenário para baixo de quem luta. **Use sempre que alguém voar longe**, senão a luta sai do palco.
- `P.congela(t, dur)`, `P.lenta(t, dur, vel)`, `P.tremor(t, f)`, `P.tela(t, 'flash'|'zoom'|'linhas'|'riscos'|'escurece', { dur, f, cor })`, `P.luz({...})`.
- `P.som(t, nome, { f })`: soco, chute, lamina, pesada, vento, metal, bloqueio, grave, agua, queda, tiro, arco, magia, fogo, explosao, carregar, saque, brilho, janela, erro, nivel, coracao, rugido, sobe, tambor, gelo, choque, trovao, ventania, terra, sombra, veneno, cura, barreira, portal, fuzil, escopeta, capsula, recarrega, crava. Contínuos: `trilha` (`bpm`, `calma`, `ate`) e `ambiente` (`tipo`: fogo, vento, noite, chuva).
- **Narração**: `import tl from './timeline.js'; const N = P.narra(tl, { destaque: ['espada'] })` põe a legenda, ajusta a duração e dá `N.S(3)` (começo da fala 3), `N.E(3)` e `N.W(3, 'espada')` (a palavra). Escreva em ordem: `congela`, `lenta` e `bate` esticam o tempo, e o que vem depois já é calculado com isso.

## Efeitos: `P.fx`
`impacto, faiscas, poeira, agua, espuma, ondinha, destrocos, rachadura, ondaChao, terremoto, rastro, projetil, boca, raio, feixe, aura, fogo, circulo, suga, luz`. Magia e tiro: `bola, explosao, brasas, arcos, espiral, carga, marca, cristais, relampago, tornado, barreira, portal, pilar, bolhas, cura, estado, sopro, flechaMagica, chuvaFlechas, disparo, bala, furo, meteoro`. Úteis soltos: `P.fx.barreira(t0, t1, A, { golpes: [t] })`, `P.fx.portal(t0, t1, V(x, 1.1, z))`, `P.fx.cura(t0, t1, A)`, `P.fx.estado(t0, t1, A, 'raio')`. Posição pode ser `V(x, y, z)` ou função do tempo: `P.fx.fogo(1, 3, (t) => A.trecho(t, 'd')[1])` (chama na mão).

## Criaturas
`Bicho` (planta de medidas: dragão, lobo, réptil, o que for), `Gosma` e `Criatura` (molde livre) entram no `P.ator(...)` e lutam com o mesmo `L` das pessoas. Básicos: `new Bicho(P.cena, { ...CRIATURAS.lobo, pos })`, `new Gosma(P.cena, { ...CRIATURAS.gosma, pos })`, `ELENCO.goblin`. Tudo sobre criar uma nova está em `CRIACAO.md`.

## Cenários
**Fechados** (`cenario`, `variante`): castelo (noite, dia, sombrio), masmorra (tocha, abandonada), dungeon (cristal, lava, gelo), mata (noite, dia, encantada), quarto (noite, dia, estalagem), guilda (dia, noite), taverna (noite, dia), bar (neon, quente). A área livre fica em volta de (0, 0), com uns 3 m; a melhor vista é com a câmera em +Z. Móvel solto em cena: `const k = new Kit(P.cena); k.em(x, 0, z, giro, () => moveis.barril(k)); const f = k.fim(); P.antes.push((t) => f(t))`.

**Abertos**: estudio (azul, roxo, quente, claro), floresta (noite, dia, fogo), lago (incendio, poente, lua; água com espelho), templo (branco, sombrio), deserto (dia, noite), praca (noite, dia), rua (chuva, seca; bairro à noite com poste, muro e janela acesa, asfalto molhado que reflete; exemplo em `cenas/rua.js`). O que ficar entre a câmera e a cena some sozinho.

## Luz: `P.luz({ ... })`
- `suave: 1`: sombra em degradê no corpo, boa para terror, lenda e comédia. `suave: 0`: degraus duros de anime, bom para luta. A `rua` já vem com 1, os outros cenários com 0.
- `contato: 0 a 1.5`: força da mancha escura embaixo de cada pé (some quando a pessoa pula). Já vem ligada em todos.
- Cena de noite que funciona: tudo azul e roxo, e só a lâmpada e as janelas em amarelo.

## HUD: `P.hud`
`legenda(t0, t1, 'texto <b>amarelo</b>')`, `janela(t0, t1, html, { erro })`, `vida(ator, { estilo, nivel, t0, t1 })`, `combo(L.golpes)`, `titulo`, `carta(t0, t1, { nome, rank, desc, cor })`, `escolha(t0, t1, 'A', texto)`. Medidas em 720x1280: manter o importante entre y 147 e 1000.

**Barra de vida** (`estilo`):
- `'cima'` é o **padrão** e o que se usa no inimigo: fica em cima da cabeça dele, acompanha o corpo e vai de verde para amarela, laranja e vermelha. Opções: `alto` (metros acima da cabeça), `pos: (t) => V` (outro ponto, para bicho coberto), `larg`, `nome: false`.
- `'jogador'`: a do herói, no canto de cima da tela.
- `'luta'`: duas barras no topo (`lado: 'e'` e `'d'`), cara de jogo de luta. Só quando pedirem.

## O que faz parecer anime de alto nível
- **Uma cor por cena**, e a luz troca no momento forte. Personagem escuro em cenário escuro some: dê a ele uma cor que contraste.
- **Corte a cada 0,7 a 1,5 s na luta**: close no olho, plano aberto no golpe, câmera baixa para quem é forte. Troque o lado (`gira`) entre planos.
- **Ritmo**: golpes a cada 0,35 a 0,5 s no combo, e respiro antes do golpe grande. `tela: true` e `lenta` só em 1 ou 2 golpes por luta, senão perdem força.
- **Todo golpe tem resposta**: quem apanha voa, defende ou esquiva. `erra: true` com `abaixa`, `esquivaTras` ou `mortalTras` uns 0,25 s antes do contato.
- **Depois de `voaLonge`, `lancadoAlto` ou `derrubado`**, faça `levantar` ou `kipUp` antes do próximo golpe dele.
- **`dupla` abre conforme a distância** e sobe a mira sozinha quando está longe, para os pés ficarem no terço de baixo: longe demais, use `ombro` ou close. De costas para a câmera o rosto some: mude o sinal do `gira`.
- Personagens e mundo sempre originais. As referências servem para luz, ritmo e efeito, nunca para copiar personagem.

## Se der errado
- Tela preta ou erro: a mensagem sai no terminal (`[erro]`). Nome errado de movimento, arma, cara, personagem, criatura, cenário, variante ou elemento para a cena e lista os que existem. `folha` com o trecho curto acha o instante.
- Pose estranha na emenda: aumente `mix` (padrão .06) ou espere o golpe anterior acabar.
- Todo estado é função do tempo: não guarde variável entre quadros, senão as partes paralelas não casam.
