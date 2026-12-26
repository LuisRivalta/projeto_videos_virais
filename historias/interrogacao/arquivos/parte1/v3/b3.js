// Parte 1, bloco 3 (fala 20): de manha, o portao da floresta. Todos com poder, ele so com a espada enferrujada.
import { moita } from './lugar.js';
import { Palco, Ator, Luta, cam, V, lerp, ss, clamp } from 'anime';
import { trecho, DESTAQUE, NOVATO, RICK, LINA, BENTO, TURMA, VELHA, cracha, lampiao, carimbo, ticao } from './comum.js';
const P = new Palco({ cenario: 'portao' }), L = new Luta(P), N = P.narra(trecho(2), { destaque: DESTAQUE }), X = 999, som = (t, n, f = .8) => P.som(t, n, { f }), add = (o) => P.ator(new Ator(P.cena, o));
const td = N.W(20, 'todos') - .12, eu = N.W(20, 'Eu') - .22, fr = N.W(20, 'ferrugem') - .1, po = N.W(20, 'o', 1) - .45, fe = N.W(20, 'fechou') + .12, mt = N.W(20, 'e') - .05, ol = N.E(20) + .05, fi = N.E(20) + .55;
P.abre = (t) => ss(.05, 1.1, t) * (1 - clamp((t - po - .15) / (fe - po - .15)) ** 2);
const D = add({ ...NOVATO, pos: [0, 1.6], vira: 180, arma: VELHA, postura: 'umamao' }), R = add({ ...RICK, pos: [-1, -1.2], vira: 180 }), I = add({ ...LINA, pos: [0, -1.7], vira: 180 }), B = add({ ...BENTO, pos: [1, -1.2], vira: 180 }), F = TURMA.slice(0, 4).map((o, i) => add({ ...o, pos: [[-2.1, -.3], [2.1, -.3], [-3, .8], [3, .7]][i], vira: 180 })); cracha(D); lampiao(R);
const firme = (t0, f, d = .36) => (t, u) => f(Math.max(t, t0 + d), u), plano = (t, f) => P.plano(t, firme(t, f)), poe = (A, t, x, z, v) => { A.vai(t - .001, t, [x, z], 'l'); A.olha(t, v, .001); }, mao = (A, y = .08) => (t) => A.trecho(t, 'd')[1].clone().add(V(0, y, 0)), GELO = { cores: [[.05, .3, 1.6], [.2, .9, 3], [.6, 1.9, 3.4], [2, 3, 3.8]], corLuz: 0x70c8ff };
P.som(0, 'ambiente', { tipo: 'vento', f: .5 }); P.som(0, 'trilha', { bpm: 96, ate: po });
// o portao abre diante da turma
P.plano(0, cam.livre({ p: [.5, .75, 4.6], l: [0, 2.3, -6], f: 48 }, { p: [.3, .7, 3.7], l: [0, 2.4, -6], f: 48 })); som(.05, 'pesada', .8); som(.1, 'terra', .8); som(.1, 'grave', 1); P.tremor(.1, .5, .8); D.some(0); carimbo(P, .15, td, 'A <b>CAÇADA</b>', 230, 104);
// todos acendem
for (const [A, x, z, v, c] of [[R, -.75, -2.4, 0, 'confiante'], [I, 0, -2.7, 0, 'determinado'], [B, .75, -2.4, 0, 'confiante']]) { poe(A, td, x, z, v); A.faz(td + .02, 'mostraMao', { mix: .12 }); A.cara(td, c); } const a1 = td + .22; for (const [i, A] of F.entries()) { poe(A, td, [-1.7, 1.7, -2.6, 2.6][i], [-3.2, -3.2, -3.6, -3.6][i], 0); A.faz(td + .05 + i * .05, 'mostraMao', { mix: .12 }); A.cara(td, 'determinado'); P.fx.fogo(a1 + .1 * i, eu, mao(A), { esc: .6, luz: 0, ...(i % 2 ? GELO : {}) }); }
P.fx.fogo(a1, eu, mao(R), { esc: 1, luz: 1 }); P.fx.fogo(a1 + .15, eu, mao(I), { esc: .9, luz: .5, ...GELO }); for (let i = 0; i < 12; i++) P.fx.raio(a1 + .3 + i * .12, .11, mao(B), (t) => mao(B)(t).add(V(Math.sin(i * 5) * .3, .5, .1)), { cor: 0xffe060, n: 2, larg: .022 }); som(a1, 'fogo', 1); som(a1 + .15, 'gelo', .8); som(a1 + .3, 'choque', .8); P.tremor(a1, .5);
P.plano(td, cam.livre({ p: [.7, .55, 2.6], l: [0, 1.5, -3], f: 47 }, { p: [.3, .6, 2], l: [0, 1.45, -3], f: 47 }));
// ele, so ferrugem
for (const A of [R, I, B, ...F]) A.some(eu); D.some(eu, true); poe(D, eu, 0, -1.6, 180); D.cara(eu, 'medo'); plano(eu, cam.corpo(D, { lado: [24, 14], dist: [2.9, 2.5], alto: .9, mira: 1.15, f: 36 })); som(eu, 'erro', .7); som(eu + .1, 'coracao', 1);
P.plano(fr, (t, u) => { const h = D.trecho(t, 'd')[1]; return { p: V(h.x + .6, h.y + .32, h.z - 1.15 + u * .12), l: V(h.x, h.y + .3, h.z), f: 38, ab: .9 }; }); som(fr, 'metal', .7);
// entra, o portao fecha nas costas dele
poe(D, po, 0, -7.6, 180); D.cara(po, 'determinado'); D.anda(po + .02, fe - .1, [0, -8.9], { mov: 'andar' }); D.cara(fe, 'surpresa'); D.olha(fe + .06, 140, .16); P.plano(po, cam.livre({ p: [.75, 1.0, -12], l: [0, 1.5, -6], f: 48 }, { p: [.6, 1.0, -11.7], l: [0, 1.45, -6], f: 48 })); som(po + .1, 'terra', .7); for (const [n, f] of [['pesada', 1.2], ['grave', 1.4], ['explosao', .8]]) som(fe, n, f); P.tremor(fe, 1.8);
// e o mato mexeu
const mx = -.55, mz = -12.6; moita(P, mx, mz, .62, mt + .1, ol + .1); moita(P, 1.15, -13.1, .7, -9, -8); moita(P, -2, -12.2, .75, -9, -8); poe(D, mt, .42, -9.6, 188); D.postura(mt, 'umamao'); D.cara(mt, 'medo'); P.plano(mt, cam.livre({ p: [.95, 1.5, -7.7], l: [-.15, .85, -12], f: 42 }, { p: [.85, 1.45, -8], l: [-.25, .75, -12.2], f: 40 })); for (let i = 0; i < 4; i++) som(mt + .15 + i * .17, 'vento', .5 + i * .1); som(mt, 'grave', .6); som(mt + .3, 'coracao', 1.2);
D.some(ol); ticao(P, ol + .06, (t) => [mx + .1, .22 + .05 * ss(ol, ol + .5, t), mz + .5], 6, ol); P.plano(ol, cam.livre({ p: [-.25, .62, -10.4], l: [mx + .1, .5, mz], f: 34 }, { p: [-.35, .56, -11], l: [mx + .1, .5, mz], f: 32 })); som(ol + .06, 'fogo', .8); som(ol + .06, 'rugido', .7); som(ol, 'tambor', 1.1);
P.hud.titulo(fi, X, 'SEGUE PRA NÃO<br>PERDER A <b>PARTE 2</b>', { y: 300, tam: 58 }); som(fi, 'grave', 1.4); som(fi, 'pesada', 1);
P.antes.push((t) => { if (t < po) return; const e = lerp(.0, 1, ss(po, fe, t)); P.luz({ nevoa: { cor: 0x10201f, d: .045 }, hemi: { ceu: 0x7aa0c8, chao: 0x1c2a24, i: lerp(1.2, .75, e) }, sol: { i: lerp(1.9, .7, e) }, frente: { cor: 0x9ac0ff, i: 1, pos: t < mt ? [1, 2.5, -5] : [2, 3, 4] }, borda: { cor: 0x60a0d0, i: 1.2 }, grade: { exp: t >= fi ? .55 : 1, sat: 1.1, vinheta: .85 } }); });
L.passos(); P.pronto();
