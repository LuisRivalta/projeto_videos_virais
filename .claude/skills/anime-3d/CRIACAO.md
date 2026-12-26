# Padrão de criação

Como criar criatura, personagem, lugar ou efeito que ainda não existe, sem sair do estilo. **Obrigatório** é o que faz a coisa funcionar e combinar com o resto. **Livre** é todo o resto: forma, ideia, exagero, humor, poder. Os prontos são ponto de partida, nunca limite. Se a ideia não couber no molde, crie outro molde (seção 1, jeito 3).

## Antes de escrever código
Responda em uma linha cada:
1. **Qual é a ideia?** O detalhe que ninguém viu em outro dragão (cauda em ponta de lança, asa rasgada, cristal nas costas, coroa quebrada).
2. **Qual é a silhueta?** Pintada de preto, dá para saber quem é? Uma forma manda: triângulo ameaça, quadrado pesa, círculo é fofo.
3. **Quanto pesa?** Isso decide tempo, som, tremor e quanto ela voa ao apanhar.
4. **O que ela faz que mais ninguém faz?** Pelo menos um movimento ou efeito só dela.

## Obrigatório (vale para tudo)
- **Material** `toon(cor, { traco, metal, macio })` e malha por `mk(geo, mat, pai)` ou `Loft`: é isso que dá sombra de anime e contorno. Nada de `MeshStandardMaterial`. Coisa que brilha: `MeshBasicMaterial` com cor acima de 1.
- **3 cores e 1 destaque**: principal, clara (barriga), escura (costas), e uma cor viva pequena (olho, chifre, runa). A principal tem de contrastar com o cenário.
- **3 tamanhos de detalhe**: forma grande, peças médias (crista, placa, correia), textura fina (escama, pelo, costura). Falta um deles e parece brinquedo.
- **Função do tempo**: tudo se calcula a partir de `t`. Nada de variável guardada entre quadros, `Math.random` ou `Date` (use `rng(semente)`), senão as partes do vídeo não casam.
- **Medida real**: metro, frente em +Z, pé em y = 0. Pessoa tem 1,7 m.
- **Pé preso no chão**: a passada sai da distância andada, nunca do relógio.
- **Conferir na folha**, de 3 lados, andando, atacando e apanhando, antes de pôr na história.
- **Original**: referência serve para técnica, nunca para copiar criatura de anime ou jogo.

## 1. Criatura
**Jeito 1, planta de medidas** (`Bicho`): qualquer animal com espinha. Dá corpo, pele, passada, mordida, queda e reação sem escrever animação.
```js
import { Bicho, toon, mk, V, THREE } from 'anime';
const FERA = {
  nome: 'Fera', cor: 0x3a8a6a, costas: 0x1a4a5a, barriga: 0xe8d8a0, pele: 'escama', peso: 1.5,   // pele: escama, pelo, liso
  //        [z,    y,   largura, altura]  raios em metros
  tronco:  [[-.1, 1.1, .2, .24], [.3, 1.16, .22, .26], [.6, 1.25, .17, .2]],      // do quadril ao peito
  pescoco: [[.75, 1.45, .12, .15], [.85, 1.66, .1, .12]],                          // do peito à cabeça
  cauda:   [[-.5, 1.1, .15, .17], [-.95, 1.12, .09, .1], [-1.5, 1.16, .02, .02]],  // do quadril à ponta
  pernas:  [{ em: 'quadril', x: .16, l1: .5, l2: .48, l3: .3, polo: 1, r: [.2, .1, .06] }],        // cada item vira um par
  cabeca:  { comp: .42, larg: .12, alto: .13, ponta: .6, olho: { cor: 0xffc020 }, chifres: [], dentes: 7 },
  // asas: { braco, ante, dedos: [...], cor }, crista: { n, h, cor }
};
const F = P.ator(new Bicho(P.cena, { ...FERA, pos: [2, 0], vira: -90, esc: 1 }));
```
- `l1 + l2 + l3` deve passar uns 5 a 10% da altura do quadril, senão a perna fica esticada. `polo: 1` joelho para a frente, `-1` para trás (pata da frente de quadrúpede). Um par de pernas = bípede, dois = quadrúpede.
- `peso`: 1 voa como gente ao apanhar, 3 quase não sai do lugar. `nivel` (0 a 1): quanto a cabeça fica reta. `balanco`: quanto a cauda balança.

**Jeito 2, planta + parte livre** (é o normal): `enfeita(b)` cria qualquer malha em `b.G` e devolve uma função que roda em todo quadro. Fogo na juba, cristais nas costas, sela, segunda cabeça, olho no peito.
```js
enfeita(b) {
  const c = Array.from({ length: 8 }, () => mk(new THREE.OctahedronGeometry(.12), toon(0x60d0ff, { metal: .5 }), b.G));
  return (S, t) => c.forEach((m, i) => { const e = b.naEspinha(S, .4 + i * .06); m.position.copy(e.p).addScaledVector(e.Z, e.b * (1.4 + .2 * Math.sin(t * 2 + i))); });
}
```
`b.naEspinha(S, u)`: ponto das costas, 0 = ponta da cauda, 1 = cabeça. `S.cabeca`, `S.peito`, `S.quadril`, `S.Q.cabeca` (giro), `S.patas[i].torn`, `S.boca[1]`. `pele: { tipo, pinta(g, w, h) }` desenha mancha, listra ou runa na pele. Cabeça toda própria: `cabeca.perfil`.

**Jeito 3, molde novo**: não tem espinha (gosma, polvo, golem, enxame, fantasma, olho gigante)? `class Minha extends Criatura` com `monta(o)` (cria as malhas), `ossos(t, P, r)` (devolve os pontos) e `veste(S, t)` (põe a malha nos pontos). Andar, olhar, vida, reação e luta já vêm prontos. Exemplo de 15 linhas: `Gosma` em `motor/criatura.js`.

**Movimento próprio**: some em `movs`. Canais: `q` desloca, `g` gira o corpo [levanta a frente, vira, tomba], `c` coluna, `n` pescoço, `h` cabeça, `m` boca, `r` rabo, `ab`/`ba` asa, `so` patas soltas, `mf`/`mt`/`md` patas, `sq` achata, `ol` olho.
```js
movs: { chifrada: { k: [[0, {}], [.3, { q: [0, -.1, -.2], n: [-30, 0] }], [.48, { q: [0, 0, .3], n: [24, 0] }, 'i'], [1, {}]], golpe: .46, parte: 'cabeca', av: [.3, .46, 1], alvo: ['peito', 2, 'lancadoAlto'], som: 'chute' } }
```
- **Regra dos 3 tempos**: preparo (vai para o lado contrário), golpe (rápido, ritmo `'i'`) e sobra (passa do ponto e volta). Quanto mais pesada, mais longo o preparo: lobo 0,25 s, dragão 0,45 s, gigante 0,7 s.
- Já existem: parado, alerta, voar, planar (posturas), andar, trotar, correr, recuar, morde, patada, caudada, investida, bote, pisao, ruge, sopro, dor, encolhe, cai, levanta.
- Luta igual à de gente: `L.bate(t, D, 'morde', K)`, `L.bate(t, K, 'corte', D)`, `L.magia(t, D, 'sopro', K, { forma: 'sopro', elemento: 'fogo' })`. Em bicho alto, mire `em: 'peito'` ou `'pernas'`.

**Exemplo completo: dragão.** Planta em `cenas/plantas/dragao.js`, luta em `cenas/dragao.js`, vídeo em `exemplo/dragao.mp4`. Não é "o" dragão da skill: para outro, mude a silhueta (serpente sem asa: `asas` fora, `cauda` com 12 pontos; dragão de duas patas: só o par do quadril; filhote: cabeça 2x, pescoço curto, olho grande), a ideia e o golpe só dele. Guia de proporção: cabeça 1/6 do corpo, pescoço de 1 a 1,5 tronco, cauda de 1,5 a 2 troncos, asa aberta de 2 a 3 vezes o corpo.

**Como fazer parecer grande**: câmera baixa, gente no quadro para comparar, movimento mais lento, `P.tremor` em cada passo, poeira, som `grave` e `rugido`, e nem sempre caber inteira na tela.

**Câmera em bicho comprido**: `cam.corpo` e `cam.rosto` medem pela altura, então use `dist` 6 a 8 no corpo e 2 a 3 no rosto.

**Básicos prontos** (`CRIATURAS`): `lobo`, `gosma` (`new Gosma(...)`); `ELENCO.goblin` é um `Ator`. Folha: `node SKILL/render.mjs folha SKILL/cenas/bestiario.js f.png .3 11.8 18 6 --q "quem=lobo"`. Para conferir uma nova, copie `bestiario.js` e troque a planta.

## 2. Personagem com forma de gente
`new Ator` com as opções do `SKILL.md`. Orc, elfo, demônio, robô: use `pele`, `esc`, `musculo`, `larg`, chapéu e `A.adereco(malha, 'cabeca' | 'peito' | 'quadril', { pos, giro, anima })` para orelha, chifre, cauda, asa ou mochila. `orelhudo` e `narigao` já existem. Obrigatório: `detalhe` na roupa, um acessório que marque a silhueta e cor diferente da de quem divide a cena.

## 3. Lugar
Copie a estrutura de um cenário de `motor/interiores.js`: `cenarios.meuLugar = (P, variante) => { ... }` no próprio `cena.js`, antes do `new Palco`. `Kit` (caixa, cilindro, torno, tubo, parede, piso, teto) e `moveis` (40 peças) vêm de `'anime'`.
- **Obrigatório**: 2,5 a 3 m livres no centro; piso indo 5 m além da parede da frente; teto com material terminado em `T` e piso em `P`; `P.luz({...})`; no máximo 5 `k.lampada`; devolver `{ chao, atualiza }`.
- **Detalhe em 3 planos**: algo perto, o assunto no meio, e um ponto forte no fundo (trono, lareira, portão) atrás de onde a luta acontece.
- **Conta uma história**: livro aberto, caneca caída, cama bagunçada. Coisa usada, torta e repetida com variação.
- **Uma fonte de luz com motivo** (tocha, janela, neon) e a cor oposta na sombra.
- Livre: tudo mais. Confira com `cenas/lugares.js` (5 ângulos).

## 4. Efeito ou magia
Elemento novo é só um objeto: `elemento: { nome: 'lava', cores: [escura, média, clara, quase branca], luz, solta, acerta, fumaca, brasa }` (veja `ELEMENTOS` em `motor/magias.js`). Forma nova: junte peças de `P.fx` (`tufos`, `brasas`, `arcos`, `cristais`, `explosao`, `luz`).
- **Obrigatório, 4 tempos**: carrega (partícula entra), solta (clarão curto), viaja (rastro) e acerta (explosão, tremor, som, marca no chão). Sem o "carrega" não dá peso.
- Forma dura e poucas cores, sem fumaça realista. O branco só no miolo e por pouco tempo.
