// Bloco 1 (falas 1 e 2): gancho. Todo mundo com poder, ele com "?".
import { Palco, Ator, Luta, cam, V } from 'anime';
import { TEMPLO, trecho, DESTAQUE, DAVI, RICK, LINA, BENTO, carimbo } from './comum.js';
const P = new Palco({ cenario: 'templo', variante: 'branco' }), L = new Luta(P), N = P.narra(trecho(0), { destaque: DESTAQUE });
P.luz(TEMPLO); P.som(0, 'grave', { f: 1 }); P.som(0, 'explosao', { f: .6 }); P.som(0, 'brilho');
const R = P.ator(new Ator(P.cena, { ...RICK, pos: [-.74, .1], vira: 6 })), I = P.ator(new Ator(P.cena, { ...LINA, pos: [0, -.55], vira: 0 })), B = P.ator(new Ator(P.cena, { ...BENTO, pos: [.76, .1], vira: -6 }));
for (const [A, m] of [[R, 'mostraMao'], [I, 'mostraMao'], [B, 'mostraMao']]) A.faz(0, m); R.cara(0, 'confiante'); I.cara(0, 'sorriso'); B.cara(0, 'confiante');
const mao = (A, y = .06) => (t) => A.trecho(t, 'd')[1].clone().add(V(0, y, .04)), M = N.S(2) - .06;
P.fx.fogo(0, 9, mao(R), { esc: .85 }); P.fx.fogo(0, 9, mao(I), { esc: .8, cores: [[.05, .3, 1.6], [.2, .9, 3], [.6, 1.9, 3.4], [2, 3, 3.8]], corLuz: 0x70c8ff }); P.fx.suga(0, M, mao(I), { cor: 0xa0e8ff, n: 40, raio: .7 });
for (let i = 0; i < 9; i++) { P.fx.raio(i * .18, .16, mao(B), (t) => mao(B)(t).add(V(Math.sin(i * 5) * .4, .55, Math.cos(i * 3) * .25)), { cor: 0xffe060, n: 2, larg: .02 }); if (i % 3 === 0) P.som(i * .18, 'magia', { f: .5 }); }
P.plano(0, cam.livre({ p: [-.7, .7, 5.3], l: [0, 1.12, 0], f: 40 }, { p: [.12, .85, 4.8], l: [0, 1.15, 0], f: 40 }));
carimbo(P, N.W(1, 'poder') - .05, M, '<b>PODER</b>', 250, 120); P.som(N.W(1, 'poder'), 'pesada', { f: .7 }); P.tela(N.W(1, 'poder'), 'zoom', { dur: .25, f: .5 });
const D = P.ator(new Ator(P.cena, { ...DAVI, pos: [0, 1.5], vira: 0 })); D.some(-1); D.some(M, true); D.cara(0, 'surpresa');
for (const A of [R, I, B]) { A.faz(M, 'rir'); A.cara(M, 'rindo'); }
P.plano(M, cam.rosto(D, { lado: [16, 8], dist: [2.5, 1.75], alto: .02, mira: .06 })); P.som(M, 'vento', { f: 1 }); P.tela(M, 'flash', { dur: .12, f: .5 });
const q = N.W(2, 'interrogação'); carimbo(P, q, 9, '<b>?</b>', 200, 300); P.som(q, 'erro'); P.som(q, 'grave', { f: 1.1 }); P.tremor(q, 1); P.tela(q, 'zoom', { dur: .3, f: .8 }); D.cara(q + .1, 'medo');
P.hud.janela(.15, M, 'PARTE <b>1</b>', { x: 285, y: 160 });
L.passos(); P.pronto();
