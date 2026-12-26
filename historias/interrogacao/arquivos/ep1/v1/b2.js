// Bloco 2 (fala 3): quem e ele e a morte rapida.
import { Palco, Ator, Luta, cam, V, THREE, toon, caixa, mk, halo, clamp } from 'anime';
import { trecho, DESTAQUE, DAVI } from './comum.js';
const P = new Palco({ cenario: 'estudio', variante: 'roxo' }), L = new Luta(P), N = P.narra(trecho(1), { destaque: DESTAQUE });
P.luz({ hemi: { ceu: 0x5a70c8, chao: 0x20203a, i: 1 }, sol: { cor: 0x9ab4ff, i: 1.7, pos: [-3, 6, 3] }, nevoa: { cor: 0x0c1230, d: .06 } });
// rua: asfalto, faixa de pedestre e postes
const asf = toon(0x23263a, { traco: .5, esc: 8 }), bra = toon(0xdfe4f0, { traco: .3 }), rua = new THREE.Mesh(new THREE.PlaneGeometry(60, 30).rotateX(-Math.PI / 2), asf); rua.position.y = .004; rua.receiveShadow = true; P.cena.add(rua);
for (let i = -5; i < 6; i++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(2.8, .42).rotateX(-Math.PI / 2), bra); f.position.set(0, .012, i * .86); f.receiveShadow = true; P.cena.add(f); }
const pred = toon(0x1a1e38, { traco: .6, esc: 5 }), jan = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.15, .5) }), G2 = new THREE.Group(); P.cena.add(G2);
for (let i = 0; i < 9; i++) { const h = 6 + (i * 37 % 5) * 1.3, b = mk(new THREE.BoxGeometry(3, h, 2.5), pred, G2); b.position.set(-14 + i * 3.4, h / 2, -9); for (let k = 0; k < 14; k++) if ((i * 7 + k * 5) % 3) { const j = new THREE.Mesh(new THREE.PlaneGeometry(.38, .5), jan); j.position.set(-14 + i * 3.4 - .95 + (k % 4) * .62, 1.4 + (k >> 2) * 1.25, -7.73); G2.add(j); } }
// caminhao
const C = new THREE.Group(); P.cena.add(C); const verm = toon(0xb82c34, { traco: .4 }), cin = toon(0xb8bcc8, { metal: .5 }), pre = toon(0x14141c, {}), vid = toon(0x4a7ab0, { metal: .4 });
const pec = (m, w, h, d, x, y, z) => { const q = caixa(m, C, w, h, d); q.position.set(x, y, z); }; pec(verm, 1.7, 2.1, 2.2, .85, 1.55, 0); pec(cin, 5, 2.7, 2.3, 4.5, 1.95, 0); pec(vid, .06, .8, 1.8, -.02, 1.95, 0); pec(cin, .2, .3, 2.25, -.06, .6, 0);
for (const x of [.9, 3.6, 5.9]) for (const z of [-1, 1]) { const r = mk(new THREE.CylinderGeometry(.48, .48, .3, 28).rotateX(Math.PI / 2), pre, C); r.position.set(x, .48, z); }
for (const z of [-.75, .75]) { const f = new THREE.Mesh(new THREE.CircleGeometry(.17, 24).rotateY(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.6, 3.6) })); f.position.set(-.08, .95, z); C.add(f); const h = halo(new THREE.Color(1, .92, .7), 3); h.position.set(-.25, .95, z); C.add(h); }
const hit = P.dur = N.E(3) + .03, vem = N.W(3, 'Atravessei') - .25, px = (t) => .55 + (1 - clamp((t - vem) / (hit - vem))) * 17; P.antes.push((t) => { C.position.set(px(t), 0, 0); C.visible = t > vem - .05; });
P.fx.luz(vem, 9, (t) => V(px(t) - .8, 1.1, .6), 0xfff0c8, 9, (k) => Math.min(1, k * 9 / (hit - vem)) ** 2);
P.som(0, 'ambiente', { tipo: 'vento' }); P.som(0, 'vento', { f: .8 }); P.tela(0, 'flash', { dur: .15, f: .5 });
const A = P.ator(new Ator(P.cena, { ...DAVI, pos: [0, -2.3], vira: 0 })); A.anda(0, hit - .42, [0, 0], { mov: 'andar', para: false }); A.cara(0, 'neutro');
P.plano(0, cam.corpo(A, { lado: [24, 10], dist: [3.3, 2.4], alto: [.6, 1.05], mira: [.95, 1.2] })); P.hud.janela(N.W(3, 'Davi'), vem, '<b>DAVI</b>, 17 anos', { x: 44, y: 200 }); P.som(N.W(3, 'Davi'), 'janela');
P.plano(vem, cam.livre({ p: [-4.4, 1.2, .35], l: [4, 1.35, -.35], f: 46 }, { p: [-3.9, 1.1, .3], l: [4, 1.4, -.25], f: 46 })); P.som(vem, 'sobe', { f: 1 }); P.som(vem + .1, 'rugido', { f: .5 });
const v = N.W(3, 'olhar') - .16; A.faz(v, 'assustado'); A.olha(v, 90, .1); A.cara(v, 'surpresa'); P.plano(v, cam.rosto(A, { lado: [-34, -26], dist: [1.8, 1.35] })); P.tela(v, 'zoom', { dur: .3, f: .6 }); P.som(v, 'coracao'); P.som(v + .05, 'erro', { f: .8 });
P.tela(hit - .05, 'flash', { dur: .9, f: 5 }); P.som(hit - .03, 'explosao', { f: 1.1 }); P.som(hit - .03, 'grave', { f: 1.3 }); P.tremor(hit - .05, 2);
L.passos(); P.pronto();
