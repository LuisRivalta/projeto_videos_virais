// Parte 1, bloco 1 (falas 1 a 3): rua com chuva. Gancho da morte, quem e o Davi, o celular e o clarao.
import { Palco, Ator, Luta, cam, V, THREE, toon, caixa, mk, halo, clamp } from 'anime';
import { trecho, DESTAQUE, DAVI, carimbo, celular, caminhao } from './comum.js';
const P = new Palco({ cenario: 'rua', variante: 'chuva' }), L = new Luta(P), N = P.narra(trecho(0), { destaque: DESTAQUE }), Z = 3.4, som = (t, n, f = .8) => P.som(t, n, { f });
P.som(0, 'ambiente', { tipo: 'chuva', f: 1 }); P.som(0, 'trilha', { bpm: 70, calma: true });
const A = P.ator(new Ator(P.cena, { ...DAVI, pos: [-.98, Z], vira: 90 }));
// 1: o fim, primeiro. Ele no meio da rua, o caminhao chegando
const m1 = N.W(1, 'morri'), h1 = N.W(1, 'e') - .12, c2 = N.S(2) - .1, h3 = P.tempo(P.total) - .16, v3 = N.S(3) - .1;
const chega = (t0, t1, de) => (t) => Z - 1.5 - (1 - clamp((t - t0) / (t1 - t0))) * de, z1 = chega(-.6, h1, 26), z3 = chega(v3 - .3, h3, 24);
caminhao(P, (t) => (t < h1 + .05 ? z1(t) : z3(t)), -1, h1 + .02); caminhao(P, z3, v3 - .3, 99); som(0, 'rugido', .5); som(.1, 'sobe', 1);
A.anda(0, h1 - .5, [-.2, Z], { mov: 'andar' }); A.cara(0, 'neutro');
P.plano(0, cam.livre({ p: [.75, .62, Z + 4.3], l: [-.22, 1.2, Z - 2], f: 44 }, { p: [.55, .6, Z + 3.5], l: [-.1, 1.2, Z - 2], f: 44 }));
P.hud.janela(.1, h1, '<span style="font-size:34px">PARTE <b>1</b></span>', { x: 268, y: 160 }); carimbo(P, m1, m1 + .75, '<b>MORRI</b>', 250, 140); som(m1, 'grave', 1); som(m1, 'pesada', .8);
const r1 = N.W(1, 'a') + .02; P.plano(r1, cam.rosto(A, { lado: [-46, -36], dist: [2, 1.5] })); A.faz(r1 + .1, 'assustado'); A.olha(r1 + .05, 160, .12); A.cara(r1 + .08, 'surpresa'); P.fx.luz(r1 - .2, h1 - r1 + .3, V(-.3, 1.3, Z - 1.4), 0xfff0c8, 9, (k) => k ** 2); som(r1 + .1, 'coracao', 1.1);
P.tela(h1 - .05, 'flash', { dur: .45, f: 4 }); som(h1 - .03, 'explosao', 1); som(h1 - .03, 'grave', 1.3); P.tremor(h1, 2);
// so o celular no asfalto molhado
A.some(h1); P.plano(h1, cam.livre({ p: [.6, .42, Z + 1.05], l: [.05, .02, Z + .1], f: 34 }, { p: [.42, .5, Z + .8], l: [.05, .02, Z + .1], f: 34 })); celular(P, A, -1, 99, [h1, c2 - .02, V(.05, .02, Z + .1)]); P.fx.luz(h1, c2 - h1, V(.05, .3, Z + .15), 0x9ac4ff, 1.4, () => 1); som(h1 + .45, 'metal', .3); som(N.W(1, 'pior'), 'tambor', .8);
// 2: quem ele e
A.some(c2 - .02, true); A.vai(c2 - .3, c2 - .299, [-3.95, Z], 'l'); A.olha(c2 - .3, 78, .001); A.cara(c2 - .3, 'neutro'); A.faz(c2 - .3, 'mostraMao', { mix: 0 });
P.fx.luz(c2, 99, (t) => A.trecho(t, 'd')[1].clone().add(V(.0, .16, 0)), 0x8ab8ff, .3, () => 1);
P.plano(c2, cam.corpo(A, { lado: [26, 12], dist: [3.3, 2.5], alto: [.7, 1.1], mira: [1, 1.2], f: 36 })); som(c2, 'vento', .6); P.hud.janela(N.W(2, 'Davi') - .02, N.W(2, 'Eu') + .1, '<span style="font-size:38px"><b>DAVI</b>, 18 anos</span>', { x: 60, y: 190 }); som(N.W(2, 'Davi'), 'janela');
const o2 = N.W(2, 'olhando') - .25; P.plano(o2, (t, u) => { const m = A.trecho(t, 'd')[1]; return { p: V(m.x - .52 + u * .06, m.y + .42, m.z + .2), l: V(m.x, m.y + .09, m.z), f: 34, ab: .8 }; }); som(o2 + .1, 'janela', .8); A.cara(o2, 'sorriso');
// sinal de pedestre fechado
const sx = 3.05, sz = Z + .9, SG = new THREE.Group(); P.cena.add(SG); SG.position.set(sx, 0, sz); const fe = toon(0x2a2c48, { metal: .5 }); const ha = mk(new THREE.CylinderGeometry(.05, .06, 2.7, 14), fe, SG); ha.position.y = 1.35; const cx = caixa(fe, SG, .2, .62, .36); cx.position.set(-.02, 2.5, 0); const lu = (y, c) => { const m = new THREE.Mesh(new THREE.CircleGeometry(.115, 28).rotateY(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: c })); m.position.set(-.13, y, 0); SG.add(m); }; lu(2.64, new THREE.Color(2.4, .07, .05)); lu(2.36, new THREE.Color(.004, .02, .012)); const hv = halo(new THREE.Color(.5, .04, .03), 1.3); hv.position.set(-.2, 2.64, 0); SG.add(hv);
const nao = N.W(2, 'não') - .05, si = N.W(2, 'sinal') - .1; A.anda(nao - .1, h3 - .75, [-.05, Z], { mov: 'andar', vel: 1 }); P.plano(nao, (t) => { const p = A.posXZ(t); return { p: [p[0] + 1.5, .3, Z + 1.6], l: [p[0] + .15, .25, Z], f: 34, ab: .8 }; });
P.plano(si, cam.livre({ p: [1.35, 1.75, sz + .45], l: [sx, 2.45, sz - .05], f: 32 }, { p: [1.65, 1.85, sz + .4], l: [sx, 2.48, sz - .05], f: 32 })); som(si, 'erro', .9); P.tela(si, 'zoom', { dur: .2, f: .4 });
// 3: o clarao
P.plano(v3, cam.livre({ p: [1.9, .7, Z + 4.4], l: [-.2, 1.25, Z - 3], f: 42 }, { p: [1.5, .7, Z + 3.9], l: [-.1, 1.25, Z - 3], f: 42 })); som(v3, 'rugido', .7); som(v3, 'sobe', 1); const f3 = N.W(3, 'clarão') - .12; A.faz(Math.max(f3, h3 - .74), 'assustado'); A.olha(f3, 170, .12); A.cara(f3, 'surpresa'); P.fx.luz(v3, 9, (t) => V(-.2, 1.2, z3(t) + 1), 0xfff0c8, 7, (k) => Math.min(1, k * 9 / (h3 - v3)) ** 2);
P.plano(f3 + .1, cam.rosto(A, { lado: [30, 24], dist: [1.9, 1.4] })); P.tela(h3 - .06, 'flash', { dur: .9, f: 6 }); som(h3 - .04, 'explosao', 1.1); som(h3 - .04, 'grave', 1.3); P.tremor(h3 - .04, 2);
L.passos(); P.pronto();
