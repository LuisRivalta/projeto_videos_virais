// Parte 1, bloco 3 (falas 16 e 17): o porao e os dois olhos em brasa.
import './lugar.js';
import { Palco, Ator, Luta, cam, V, lerp, ss } from 'anime';
import { trecho, DESTAQUE, NOVATO, cracha, carimbo, ticao } from './comum.js';
const P = new Palco({ cenario: 'porao' }), L = new Luta(P), N = P.narra(trecho(2), { destaque: DESTAQUE }), X = 999, som = (t, n, f = .8) => P.som(t, n, { f });
const D = P.ator(new Ator(P.cena, { ...NOVATO, pos: [-1.2, -4.2], vira: 6 })); cracha(D); D.cara(0, 'cansado');
const firme = (t0, f, d = .36) => (t, u) => f(Math.max(t, t0 + d), u), plano = (t, f) => P.plano(t, firme(t, f)), poe = (t, x, z, v) => { D.vai(t - .001, t, [x, z], 'l'); D.olha(t, v, .001); };
P.som(0, 'ambiente', { tipo: 'vento', f: .4 }); P.som(0, 'trilha', { bpm: 62, calma: 1, ate: N.S(17) });
const sa = N.W(16, 'Saco') - .1, co = N.W(16, 'colchão') - .1, ch = N.W(16, 'cheiro') - .25, qu = N.W(16, 'queimado') - .12, c17 = N.S(17) - .35, do_ = N.W(17, 'dois') - .25, ab = N.W(17, 'dois') + .05, br = N.W(17, 'brasa') - .1, fi = N.E(17) + .3;
// desce e entra
D.anda(.05, sa + .3, [-.85, -1.4], { mov: 'andar' }); P.plano(0, cam.livre({ p: [.5, .55, 2.6], l: [-.9, 1.15, -3], f: 42 }, { p: [.35, .6, 2.1], l: [-.9, 1.15, -3], f: 42 })); som(.05, 'metal', .5); som(.1, 'grave', .6); carimbo(P, .15, sa, 'O <b>PORÃO</b>', 210, 110);
// saco rasgado, colchao, marcas
P.plano(sa, cam.livre({ p: [.2, .75, .5], l: [1.1, .2, -1.1], f: 38 }, { p: [.35, .62, .2], l: [1.1, .2, -1.1], f: 38 })); som(sa, 'vento', .5);
poe(co, -1.5, -1.25, 20); D.cara(co, 'triste'); P.plano(co, cam.livre({ p: [1.2, 1.45, 3], l: [-1, .85, -.2], f: 42 }, { p: [1, 1.4, 2.7], l: [-1, .85, -.2], f: 42 })); som(co, 'queda', .4);
D.olha(ch, 30, .25); D.cara(ch, 'surpresa'); plano(ch, cam.rosto(D, { lado: [26, 16], dist: [2.3, 2] })); D.some(qu); P.plano(qu, cam.livre({ p: [1.25, .85, 1.5], l: [.55, 0, .3], f: 36 }, { p: [1.05, .6, 1.2], l: [.52, 0, .15], f: 36 })); som(qu, 'fogo', .5); som(qu, 'coracao', .9);
// 17: escuro atras dele, os olhos abrem
D.some(c17, true); poe(c17, .02, 1.3, 8); D.cara(c17, 'neutro'); P.plano(c17, cam.livre({ p: [.35, 1.35, 4.2], l: [.12, 1.12, 0], f: 36 }, { p: [.3, 1.33, 3.85], l: [.12, 1.1, 0], f: 36 })); som(c17, 'grave', .7); som(c17 + .5, 'coracao', 1); som(c17 + 1.1, 'coracao', 1.1);
const pos = (t) => (t < do_ + 90 ? [lerp(.98, .72, ss(br, fi, t)), lerp(.02, .02, 0), lerp(-1.05, .35, ss(br, fi, t))] : [0, 0, 0]); ticao(P, ab, (t) => { const p = pos(t); return t < br ? [.86, .92, -1.9] : [p[0], Math.abs(Math.sin((t - br) * 11)) * .05, p[2]]; }, 4, ab - .02);
som(ab, 'fogo', .8); som(ab, 'magia', .6); som(ab, 'tambor', 1); D.cara(ab + .25, 'medo'); D.faz(br - .02, 'parado');
P.plano(ab - .02, cam.livre({ p: [.35, 1.34, 4], l: [.15, 1.1, 0], f: 34, foco: 4 }, { p: [.42, 1.3, 3.2], l: [.35, 1.08, -1], f: 32, foco: 5 }));
D.some(br); P.plano(br, cam.livre({ p: [.8, .3, 2], l: [.85, .3, -.6], f: 36 }, { p: [.76, .27, 1.35], l: [.72, .28, 0], f: 36 })); som(br, 'rugido', .7); som(br, 'sobe', 1); for (let i = 0; i < 4; i++) som(br + .1 + i * .26, 'tambor', .5 + i * .15); P.tremor(br + .5, .5, .6);
P.hud.titulo(fi, X, '<span style="color:#ff8a1a">NÃO TÔ SOZINHO</span>', { y: 330, tam: 56 }); som(fi, 'grave', 1.4); som(fi, 'pesada', 1); P.hud.titulo(fi + .7, X, 'SEGUE PRA NÃO<br>PERDER A <b>PARTE 2</b>', { y: 690, tam: 54 }); som(fi + .7, 'tambor', .9);
P.antes.push((t) => { const e = ss(c17 + .3, ab, t), z = ss(ch, qu + .3, t); P.luz({ hemi: { ceu: 0x5a72c8, chao: 0x2a1c34, i: lerp(.85, .2, e) }, sol: { i: lerp(1.1, .2, e) }, grade: { exp: t >= fi ? .24 : lerp(1.3, .8, e), sat: 1.12, vinheta: lerp(.75, 1.05, e) } }); });
L.passos(); P.pronto();
