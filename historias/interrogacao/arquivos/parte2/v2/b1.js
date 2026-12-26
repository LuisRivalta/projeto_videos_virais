// Parte 2, bloco 1 (fala 1): o portao fecha nas costas dele e os olhos abrem no mato.
import { moita } from './lugar.js'; import { Ticao } from './ticao.js';
import { Palco, Ator, Luta, cam, V, lerp, ss, clamp } from 'anime';
import { trecho, DESTAQUE, NOVATO, VELHA, cracha, carimbo } from './comum.js';
const P = new Palco({ cenario: 'portao' }), L = new Luta(P), N = P.narra(trecho(0), { destaque: DESTAQUE }), som = (t, n, f = .8) => P.som(t, n, { f });
const e1 = N.W(1, 'e') - .08, me = N.W(1, 'me') - .1, fe = .42; P.abre = (t) => .55 * (1 - clamp(t / fe) ** 2);
const D = P.ator(new Ator(P.cena, { ...NOVATO, pos: [0, -8.3], vira: 180, arma: VELHA, postura: 'umamao' })); cracha(D); D.cara(-1, 'medo'); const mx = -.4, mz = -13, T = P.ator(new Ticao(P.cena, { pos: [mx, mz + .25], vira: 8 })); T.faz(-1, 'alerta');
P.som(0, 'ambiente', { tipo: 'vento', f: .5 }); P.som(0, 'trilha', { bpm: 104 });
P.plano(0, cam.livre({ p: [.7, 1.0, -11.3], l: [0, 1.5, -6], f: 48 }, { p: [.5, 1.05, -10.7], l: [0, 1.45, -6], f: 46 })); for (const [n, f] of [['pesada', 1.3], ['grave', 1.4], ['explosao', .9]]) som(fe, n, f); P.tremor(fe, 2); P.fx.poeira(fe, V(0, .1, -6.6), { n: 12, forca: 1, cor: 0x9aa4a8 });
P.hud.janela(-.3, N.E(1) + .2, '<div style="font-size:30px"><b>PARTE 2</b></div>', { x: 295, y: 152 }); carimbo(P, .02, e1, '<b>SOZINHO</b>', 232, 122); D.olha(fe + .05, 150, .15);
moita(P, mx, mz - .1, .66, e1, me + .2); moita(P, 1.2, -13.4, .75, -9, -8); moita(P, -1.9, -12.9, .8, -9, -8); D.some(e1); D.some(me, true);
P.plano(e1, cam.livre({ p: [mx + .25, .7, mz + 2.3], l: [mx, .5, mz], f: 36 }, { p: [mx + .1, .6, mz + 1.6], l: [mx, .52, mz], f: 34 })); som(e1, 'rugido', .7); som(e1 + .1, 'fogo', .6); som(e1, 'tambor', 1);
D.vai(me - .001, me, [.45, -9.7], 'l'); D.olha(me, 186, .001); D.postura(me, 'umamao'); P.plano(me, cam.livre({ p: [1.15, 1.45, -7.9], l: [-.2, .8, -12.4], f: 40 }, { p: [1.0, 1.4, -8.2], l: [-.25, .75, -12.5], f: 38 })); som(me, 'coracao', 1.1); som(me + .4, 'coracao', 1.1);
P.antes.push(() => P.luz({ nevoa: { cor: 0x10201f, d: .045 }, hemi: { ceu: 0x7aa0c8, chao: 0x1c2a24, i: .85 }, sol: { i: .8 }, frente: { cor: 0x9ac0ff, i: 1.1, pos: [2, 3, -4] }, borda: { cor: 0x60a0d0, i: 1.2 }, grade: { exp: 1.05, sat: 1.1, vinheta: .85 } }));
L.passos(); P.pronto();
