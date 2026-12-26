// Parte 3, bloco 3 (falas 14 a 16 e a pergunta): o status, a outra interrogacao e os passos.
import { Palco, Ator, Luta, cam, V, ss, lerp } from 'anime';
import { trecho, DESTAQUE, DAVI, OGRO, carimbo } from './comum.js';
const P = new Palco({ cenario: 'floresta', variante: 'noite' }), L = new Luta(P), N = P.narra(trecho(2), { destaque: DESTAQUE }), X = 999, som = (t, n, f = .8) => P.som(t, n, { f }), BR = (base) => ({ base, brilho: .35 }); P.luz({ suave: .85, contato: 1.1 });
const A = P.ator(new Ator(P.cena, { ...DAVI, pos: [0, 0], vira: 30, postura: 'parado' })), B = P.ator(new Ator(P.cena, { ...OGRO, pos: [1.5, -1], vira: -90, postura: 'parado' })); B.faz(-3, 'desaba'); B.cara(-3, 'nocaute'); A.faz(-1, 'mostraMao');
const mao = (t) => A.trecho(t, 'd')[1].clone().add(V(0, .05, 0)); P.som(0, 'ambiente', { tipo: 'noite' }); P.tela(0, 'flash', { dur: .25, f: .8, cor: 0xff8a30 });
// 14: status
const la = N.W(14, 'Lá') - .1, fg = N.W(14, 'fogo') - .05, c15 = N.S(15) - .1, it = N.W(15, 'outra') - .08, c16 = N.S(16) - .1, ou = N.W(16, 'ouvi') - .1, ps = N.W(16, 'passos') - .02, at = N.W(16, 'atrás') - .1, fi = N.E(16) + .15;
const F = '<span style="color:#ffb030">FOGO</span>', TB = (a, b = '') => `<div style="width:470px;font-size:36px;line-height:1.5"><b>STATUS</b><br>NOME: DAVI<br>NÍVEL: 2<br>PODER: ${a}${b}</div>`, jan = (a, b, h) => P.hud.janela(a, b, h, { x: 125, y: 165 });
A.cara(0, BR('surpresa')); P.plano(0, cam.corpo(A, { lado: [36, 26], dist: [3, 2.6], alto: 1.1, mira: 1.5 })); som(0, 'janela', 1); jan(.05, fg, TB('...')); jan(fg, it, TB(F)); som(fg, 'brilho', 1.1); som(fg, 'fogo', 1); A.cara(fg, BR('confiante')); P.plano(fg, cam.corpo(A, { lado: [22, 14], dist: [2.8, 2.5], alto: 1.1, mira: 1.5 }));
P.fx.fogo(-1, fi, mao, { esc: .85, luz: .75 });
// 15: outra interrogacao
P.plano(c15, cam.corpo(A, { lado: [-20, -12], dist: [2.7, 2.3], alto: 1.15, mira: 1.52 })); A.cara(c15, BR('neutro')); jan(it, c16, TB(F, '<br>PODER: <span style="color:#ff4a5a;font-size:62px;line-height:1">?</span>')); som(it, 'erro', 1); som(it, 'grave', 1.2); P.tela(it, 'zoom', { dur: .3, f: .6 }); A.cara(it, BR('surpresa'));
// 16: passos
A.cara(c16, 'surpresa'); P.plano(c16, (t, u) => { const m = A.trecho(t, 'd')[1]; return { p: V(m.x + .5, m.y + .3, m.z + 1.3 - u * .3), l: V(m.x, m.y + .16, m.z), f: 36, ab: 1 }; }); const pe = [ou, ps, ps + .55, at + .1, at + .6].filter((t) => t < fi - .05); for (const [i, t] of pe.entries()) { som(t, 'pesada', .7 + i * .18); som(t, 'grave', .7 + i * .16); P.tremor(t, .6 + i * .35); }
P.plano(ps, cam.livre({ p: [.5, .45, 3.4], l: [0, 1.05, 0], f: 42 }, { p: [.35, .45, 2.9], l: [0, 1.15, 0], f: 42 })); for (const t of pe.slice(1)) P.fx.poeira(t, V(-.6, .05, -1.6), { n: 8, forca: .8, cor: 0x6a4a34 }); A.cara(ps, 'medo'); som(ps, 'coracao', 1.1); A.olha(at + .1, -100, .3); P.plano(at, cam.rosto(A, { lado: [-34, -26], dist: [2.3, 1.8] })); som(at, 'coracao', 1.3); som(at, 'sobe', 1);
// pergunta final
som(fi, 'explosao', .8); som(fi, 'grave', 1.4); P.hud.titulo(fi + .15, X, 'QUEM<br><b>APARECEU?</b>', { y: 330, tam: 88 }); P.hud.escolha(fi + .4, X, 'A', 'Golem de pedra', { y: 590 }); P.hud.escolha(fi + .6, X, 'B', '<span style="font-size:31px">Cavaleiro das sombras</span>', { y: 712 }); som(fi + .4, 'vento', 1); som(fi + .6, 'vento', 1); P.hud.legenda(fi + .8, X, 'comenta <b>A</b> ou <b>B</b>', { y: 870 }); som(fi + .8, 'pesada', .8);
P.antes.push((t) => { const k = ss(ps, fi, t); P.luz({ nevoa: { cor: 0x5a1c0a, d: .05 }, hemi: { ceu: 0xc86a4a, chao: 0x40160a, i: lerp(1.05, .5, k) }, sol: { cor: 0xff8038, i: lerp(1.7, .25, k) }, borda: { cor: 0xff8a28, i: lerp(1.2, .6, k) }, grade: { exp: t >= fi ? .05 : lerp(1, .72, k), vinheta: lerp(.6, 1.3, k) } }); });
L.passos(); P.pronto();
