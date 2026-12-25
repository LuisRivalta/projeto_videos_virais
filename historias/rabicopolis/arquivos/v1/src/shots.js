// Rabicópolis, parte 1: as cenas. Cada cena recebe lt (tempo na cena) e t (tempo do vídeo).
import * as THREE from 'three';
import { lerp, smooth, easeIn, easeOut, easeInOut, range, clamp, V, cam, place, shake } from './anim.js';
import * as K from './kit.js';
import { S, E, WT, END, CTA } from './overlay.js';
const { G, at, ball, caps, rbox, cyl, sign, mat, mov, ARCO } = K;
export const DURATION = END;
const sm = (t, a, b) => smooth(range(t, a, b));
const base = (scene, camera, update) => ({ scene, camera, update });
const mao = (t, amp = 1) => shake(t, amp * 6);

// ---------- 1-3: gancho ----------
function gancho({ makeStage }) {
  const C = K.cidade(makeStage); const p = K.prefeito(); C.add(p, 0.75, 4.2, 0.1); at(K.poste(), 0, 0, 0);
  const l = at(K.poste(), 0.35, 0, 4.25); C.town.add(l);
  const paes = [0, 1, 2, 3, 4].map(i => { const b = K.pao(); b.scale.setScalar(1.5); C.town.add(b); return b; });
  const run = [1, 2, 3].map(i => C.add(K.morador(i), -2 + i, 0)); const c = cam(46);
  return base(C.scene, c, (lt, t) => {
    C.treme(t, 1.25); const w = Math.sin(t * 19);
    p.pose({ aL: [-1.5, 0.1], aR: [-1.5, -0.75], lL: 0.5 + 0.3 * w, lR: 0.2 - 0.3 * w, lean: [0, 0.34 + 0.12 * w], y: 0.22 + 0.06 * w, head: [0, -0.1, -0.12 * w] }); p.face({ open: 0.85 + 0.15 * w, wide: 0.9, brow: -0.9, look: [0.3 * w, 0.1] });
    p.stache.rotation.z = 0.12 * w; l.rotation.z = 0.07 * w;
    run.forEach((r, i) => { mov.correr(r, t + i, 15); const q = (t * 3.2 + i * 2.1) % 6; r.root.position.set(-3 + q, 0, 0.6 - i * 1.6); r.root.rotation.y = Math.PI / 2; });
    paes.forEach((b, i) => { const u = (t * 0.9 + i * 0.23) % 1; b.position.set(-2.6 + i * 1.25, 1 + 5.5 * u * (1 - u) * 2.2, 1.5 - i * 0.5); b.rotation.set(t * 7 + i, t * 5, t * 3); });
    place(c, [0.55 + 0.09 * Math.sin(t * 41), 1.55 + 0.07 * Math.sin(t * 53), 7.9 - 0.7 * lt], [0.55, 1.5, 3.4], 0.05 * Math.sin(t * 17)); return { bloom: 0.4, up: 30 };
  });
}
function ruaCao(makeStage, o = {}) {
  const R = K.rua(makeStage, o); const d = K.cachorro({ collar: o.collar }); R.g.add(d.root); const lx = K.lixo(); at(lx, -2, 0, 3.2); R.g.add(lx); const ps = at(K.poste(), -2.6, 0, -2.6); ps.scale.setScalar(1.7); R.g.add(ps);
  return { ...R, d, lx };
}
function aqui({ makeStage }) {
  const R = ruaCao(makeStage); const s = K.seta(); s.scale.setScalar(0.9); R.g.add(s); const c = cam(38);
  return base(R.scene, c, (lt, t) => { R.d.wag(t, 0.7); R.d.face({ open: 0.6, look: [0.6, 0] }); R.d.pose({ hd: [0, 0.75, 0.08 * Math.sin(t * 5)] });
    s.position.set(0.5, 1.5 + 0.16 * Math.abs(Math.sin(t * 9)), -1.02); s.rotation.set(-0.55, 0, 0);
    place(c, [10.8 - 0.8 * lt, 1.9, 0.1], [0, 1.6, 0.1]); return {}; });
}
function quase({ makeStage }) {
  const C = K.cidade(makeStage); const g = [0, 1, 2, 3, 4, 5].map(i => C.add(K.morador(i), 0, 0)); const p = K.prefeito(); C.add(p, 0, 0); const po = K.poeira(30, 5); at(po, 0, 0, -3); C.town.add(po); const c = cam(52);
  return base(C.scene, c, (lt, t) => { C.mood('rosa', 'alerta', sm(lt, 0.2, 0.7)); C.treme(t, 1.9); po.userData.up(lt / 1.8, 1.8);
    g.forEach((r, i) => { mov.correr(r, t + i * 0.3, 15); r.root.position.set((i % 2 ? 1 : -1) * (0.7 + 0.35 * (i % 3)), 0, -8 + i * 1.5 + lt * 4.6); });
    mov.correr(p, t, 16); p.root.position.set(0, 0, -1.6 + lt * 3.4);
    place(c, [0.1 * Math.sin(t * 37), 1.7 + 0.1 * Math.sin(t * 47), 7.6], [0, 1.9, -3], 0.06 * Math.sin(t * 13)); return { bloom: 0.45, up: 90 }; });
}
function placa({ makeStage }) {
  const C = K.cidade(makeStage); const s = at(sign('BEM-VINDO A\nRABICÓPOLIS', 3.0, 1.25, { bg: '#1f8a4a', fg: '#ffffff', border: '#ffffff', glow: 0.3 }), 0, 2.35, 5.2); C.town.add(s, cyl(0.07, 0.07, 1.8, 0x7a4a26, [-1.1, 0.9, 5.1]), cyl(0.07, 0.07, 1.8, 0x7a4a26, [1.1, 0.9, 5.1]));
  const p = K.prefeito(); C.add(p, 0, 6.1, 0); const g = [0, 1, 3, 4].map((i, k) => C.add(K.morador(i), [-2.1, 2.1, -1.6, 1.6][k], [3.4, 3.2, 0.5, 0.2][k])); const c = cam(44);
  return base(C.scene, c, (lt, t) => { p.pose({ aL: [0, 2.5 + 0.35 * Math.sin(t * 11)], aR: [0, 0.6], head: [0, 0, 0.1 * Math.sin(t * 6)], y: 0.03 * Math.abs(Math.sin(t * 6)) }); p.face({ open: 0.35, smile: 1 }); g.forEach((r, i) => mov.festa(r, t, i));
    const k = sm(lt, 0.0, 1.7); place(c, [lerp(-0.5, 0.4, k), lerp(1.7, 3.2, k), lerp(13.4, 14.8, k)], [0, lerp(1.9, 2.2, k), 3.5]); return { bloom: 0.45, up: 90 }; });
}
// ---------- 4-5: Torresmo ----------
function heroi({ makeStage }) {
  const R = ruaCao(makeStage); const c = cam(44);
  return base(R.scene, c, (lt, t) => { R.d.wag(t, 1); R.d.face({ open: 0.75 + 0.15 * Math.sin(t * 14), look: [0.3, 0] }); R.d.pose({ hd: [-0.05, 0.42, 0.1 * Math.sin(t * 3)] }); const k = easeOut(lt / 1.4); place(c, [lerp(3.4, 4.6, k), lerp(0.5, 0.9, k), lerp(5.6, 6.8, k)], [0, 1.65, 0.25]); return {}; });
}
function heroiClose({ makeStage }) {
  const R = ruaCao(makeStage); const c = cam(36);
  return base(R.scene, c, (lt, t) => { R.d.wag(t, 1); const l = Math.sin(t * 13); R.d.face({ open: 0.8 + 0.2 * l, look: [0.15, 0.1], lid: 0.2 }); R.d.pose({ hd: [0.02 * l, 0.1, lerp(-0.1, 0.24, sm(lt, 0.3, 0.8))] }); place(c, [0.9 + lt * 0.2, 1.75, 5.9 - lt * 0.45], [0, 1.95, 1]); return {}; });
}
function rabo({ makeStage }) {
  const R = ruaCao(makeStage); const c = cam(32);
  return base(R.scene, c, (lt, t) => { R.d.wag(t, 1.7, 22); R.d.face({ open: 0.8, look: [1, 0] }); R.d.pose({ hd: [0, 0.95, 0.1] }); place(c, [7.8 - lt * 0.9, 2.2, 0.35], [0, 1.95, -0.35], 0.03 * Math.sin(t * 22)); return {}; });
}
function tremor({ makeStage }) {
  const C = K.cidade(makeStage); const g = [0, 1, 2, 3].map(i => C.add(K.morador(i), [-1.5, 1.4, -0.6, 0.6][i], [2.4, 1.6, -0.6, 3.6][i])); const c = cam(50);
  return base(C.scene, c, (lt, t) => { C.treme(t, 1.7); g.forEach((r, i) => { const w = Math.sin(t * 18 + i); r.pose({ aL: [0, 1.5 + 0.5 * w], aR: [0, 1.5 - 0.5 * w], lL: 0.4 * w, lR: -0.4 * w, lean: [0, 0.35 * w], y: 0.22 * Math.abs(w) }); r.face({ open: 0.8, wide: 0.7, brow: -0.8 }); });
    place(c, [0.14 * Math.sin(t * 39), 2 + 0.12 * Math.sin(t * 51), 8.6], [0, 1.9, -1], 0.13 * Math.sin(t * 14)); return { bloom: 0.4, up: 130 }; });
}
// ---------- 6-8: cachorrão e focinho ----------
function sombra({ makeStage }) {
  const C = K.cidade(makeStage); const g = [3, 1, 4].map((i, k) => C.add(K.morador(i), [-0.95, 0.95, 0][k], [3.2, 3.1, 4.3][k])); const c = cam(44);
  return base(C.scene, c, (lt, t) => { C.mood('rosa', 'sombra', sm(lt, 0.1, 0.75)); g.forEach((r, i) => mov.cima(r, t, i, sm(lt, 0.2, 0.6))); place(c, [0, 0.75, 8.6 - lt * 0.7], [0, 2.0, 2]); return { bloom: 0.45, up: 140 }; });
}
function cachorrao({ makeStage }) {
  const R = K.rua(makeStage); const d = K.cachorro({ fur: 0x5c5f6e, lite: 0x9a9dac, dark: 0x33353f, sheen: 0xb0b8d0, flop: true, collar: true }); d.root.scale.setScalar(1.75); R.g.add(d.root); const c = cam(50);
  return base(R.scene, c, (lt, t) => { d.pose({ walk: Math.sin(t * 6), hd: [0.22, 0.12, 0.05 * Math.sin(t * 3)] }); d.face({ open: 0.25 + 0.1 * Math.sin(t * 9), look: [0, -0.6], brow: -0.4, lid: 0.5 }); d.wag(t, 0.8, 9); d.root.position.set(0, 0, -1.6 + lt * 1.1); place(c, [1.0, 0.45, 7.0], [0, 2.9, 0], -0.05); return { exposure: 0.9, up: -80 }; });
}
function portoes({ makeStage }) {
  const C = K.cidade(makeStage); const p = K.prefeito(); C.add(p, 0.55, -13.2, 0); const c = cam(44);
  return base(C.scene, c, (lt, t) => { C.mood('sombra', 'alerta', 0.4); const k = easeIn(range(lt, 0.1, 0.42)); C.setDoors(1 - k); const w = Math.sin(t * 14);
    p.pose({ aL: [0, 2.7 + 0.25 * w], aR: [-1.5, 0.3 + 0.2 * w], lean: [0.12, 0.08 * w], y: 0.05 * Math.abs(w), head: [0.05, 0, 0.08 * w] }); p.face({ open: 0.6 + 0.4 * Math.abs(Math.sin(t * 11)), wide: 0.6, brow: 0.5 });
    const b = lt > 0.42 ? Math.exp(-(lt - 0.42) * 6) : 0; place(c, [0.1, 1.5 + 0.12 * b * Math.sin(t * 60), -7.4 - 0.4 * lt], [0.1, 2.25, -16]); return { bloom: 0.45, up: 210 }; });
}
function focinhoChega({ makeStage }) {
  const C = K.cidade(makeStage); const F = K.focinho(); at(F.g, 0, 0, ARCO - 1.2); C.town.add(F.g); const tab = G(rbox(6.6, 0.4, 0.2, 0xa87440, [0, 1.9, ARCO + 1.25], [0, 0, 0.12])); C.town.add(tab); const cad = G(rbox(0.7, 0.1, 0.7, 0xd8a050, [0, 0.7, 0]), rbox(0.7, 0.9, 0.1, 0xd8a050, [0, 1.15, 0.3])); for (const [x, z] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) cad.add(rbox(0.08, 0.7, 0.08, 0xa87440, [x, 0.35, z])); C.town.add(cad);
  const g = [2, 0].map((i, k) => C.add(K.morador(i), [-1.35, 1.35][k], -11.4, 0)); const p = K.prefeito(); C.add(p, 0, -12.2, 0); const T1 = WT(8, 'gelado') - S(8), T0 = -0; const c = cam(46);
  return base(C.scene, c, (lt, t) => { const q = lt < T1, o = easeOut(range(lt, T1 - 0.08, T1 + 0.3)); C.mood('sombra', 'rosa', sm(lt, T1, T1 + 0.3) * 0.8); C.setDoors(q ? 0.03 * Math.abs(Math.sin(t * 30)) : o);
    F.g.position.z = ARCO - 1.6 + 0.9 * easeOut(range(lt, T1, T1 + 0.6)); F.flare(0.3 + 0.3 * Math.sin(t * 7)); tab.position.y = -6 * easeIn(range(lt, T1 - 0.1, T1 + 0.3)); tab.rotation.z = q ? 0 : -1.2 * range(lt, T1, T1 + 0.4); cad.position.set(1.6, 0, ARCO + 1.7 + 2.0 * o); cad.rotation.set(0, 0.5, -1.5 * o);
    [...g, p].forEach((r, i) => { const w = Math.sin(t * 26 + i) * 0.04; r.root.rotation.y = Math.PI + (i === 2 ? 0 : 0.35 * (i ? 1 : -1)) - 0; r.pose({ aL: [0, 1.2 - 0.6 * o], aR: [0, 1.2 - 0.6 * o], lean: [-0.12, w], head: [-0.1, 0, w] }); });
    place(c, [0.0 + 0.03 * Math.sin(t * 40) * (q ? 1 : 0), 2.1, -5.6 - lt * 0.75], [0, 3.1, -18]); return { bloom: 0.45, up: 60 }; });
}
function estacaoSet(makeStage, o = {}) {
  const C = K.cidade(makeStage, { skip: [6, 7], ...o }); const F = K.focinho(); at(F.g, 0, 0, ARCO - 0.75); C.town.add(F.g); const tr = at(K.trilhos(30), 0, 0, -15); C.town.add(tr);
  C.town.add(rbox(16, 0.45, 2.6, mat(0xd8b8a0, { r: 0.9, c: 0 }), [0, 0.22, -12.6]), rbox(16, 0.04, 0.2, 0xf6c928, [0, 0.47, -13.75]));
  const s = at(sign('ESTAÇÃO\nFOCINHO', 2.3, 0.95, { bg: '#1a4aa0', fg: '#ffffff', border: '#f6c928', glow: 0.35 }), 0, 3.6, -11.7); const h1 = cyl(0.05, 0.05, 2.0, 0x2f4a44, [-0.9, 1.4, 0]), h2 = cyl(0.05, 0.05, 2.0, 0x2f4a44, [0.9, 1.4, 0]); s.add(h1, h2);
  const plat = at(sign('PLATAFORMA 1', 1.25, 0.34, { bg: '#f6c928', fg: '#222', glow: 0.3 }), -0.98, 2.45, -11.6); C.town.add(plat, s, cyl(0.05, 0.05, 2.2, 0x2f4a44, [-0.98, 1.4, -11.75]));
  C.setDoors(1); return { C, F, s };
}
function estacao({ makeStage }) {
  const X = estacaoSet(makeStage); X.C.town.children.forEach(() => {}); const rel = G(cyl(0.55, 0.55, 0.16, 0x2f4a44, [0, 0, 0], [Math.PI / 2, 0, 0]), cyl(0.47, 0.47, 0.18, 0xffffff, [0, 0, 0], [Math.PI / 2, 0, 0]), rbox(0.05, 0.36, 0.05, 0x222222, [0, 0.14, 0.1]), rbox(0.05, 0.26, 0.05, 0xe03a34, [0.1, 0, 0.1], [0, 0, -1.4])); rel.scale.setScalar(0.7); at(rel, 1.12, 2.5, -11.6); X.C.town.add(rel);
  const p = K.prefeito(); X.C.add(p, 0.1, -11.9, 0); p.root.position.y = 0.45; const c = cam(46);
  return base(X.C.scene, c, (lt, t) => { const T = WT(8, 'estação') - 0.1 - (WT(8, 'virou') - 0.12); const k = range(lt, T - 0.25, T); const b = lt > T ? Math.exp(-(lt - T) * 7) * Math.sin((lt - T) * 34) : 0; X.s.position.y = lerp(9, 3.6, easeIn(k)) + 0.35 * Math.abs(b); X.s.rotation.z = 0.12 * b; X.F.flare(0.2 + 0.2 * Math.sin(t * 5));
    p.pose({ head: [-0.4 * k, 0.15 * Math.sin(t * 4), 0.12], aL: [0, 0.6], aR: [-2.2, -0.5] }); p.face({ open: 0.3, wide: 0.35, brow: -0.4, look: [0, 0.8] }); place(c, [0.3 - lt * 0.2, 1.9, -5.2 - lt * 0.5], [0, 2.7, -14]); return { bloom: 0.45, up: 110 }; });
}
// ---------- 9-15: trem de pulgas ----------
function falante({ makeStage }) {
  const C = K.cidade(makeStage); const a = at(K.altoFalante(), 0, 3.2, 2); a.scale.setScalar(1.2); C.town.add(a); const ond = [0, 1, 2].map(() => { const r = K.mesh(new THREE.TorusGeometry(1, 0.03, 8, 40), mat(0xfff3a0, { e: 0xffe060, ei: 1.2 })); C.town.add(r); return r; }); const c = cam(40);
  return base(C.scene, c, (lt, t) => { const v = Math.abs(Math.sin(t * 17)); a.scale.setScalar(1.2 + 0.09 * v); a.rotation.z = 0.05 * Math.sin(t * 21); ond.forEach((r, i) => { const u = (t * 1.8 + i / 3) % 1; r.position.set(0, 3.2, 2.7 + u * 1.6); r.scale.setScalar(0.4 + u * 1.0); r.visible = u < 0.9; }); place(c, [0.35, 2.5, 10.9 - lt * 0.9], [0, 3.2, 2]); return { bloom: 0.5 }; });
}
function chega({ makeStage }) {
  const X = estacaoSet(makeStage); const T = K.trem(); T.g.position.z = -15; X.C.town.add(T.g); const p = K.prefeito(); X.C.add(p, 1.35, -12.1, 0.5); p.root.position.y = 0.45; X.s.position.y = 3.9; const c = cam(48);
  return base(X.C.scene, c, (lt, t) => { const x = lerp(-9, 3.6, easeOut(lt / 1.15)); T.g.position.x = x; T.roda(x); T.fumaca(t); T.pass.forEach((f, i) => { f.pose({ aL: [0, 2.5 + 0.4 * Math.sin(t * 12 + i)], aR: [0, 0.4], y: 0.05 * Math.abs(Math.sin(t * 9 + i)) }); f.open(0.8); }); mov.cima(p, t, 0, 0.7); p.root.rotation.y = 2.6; X.F.flare(0.2); place(c, [0.6 - lt * 0.5, 2.0, -5.6], [0.1, 2.35, -14]); return { bloom: 0.45, up: 90 }; });
}
const PULGAS = [{ hat: true, cam: true, bag: 0x2a8ad0, shirt: 0xf2e04a }, { hat: true, cam: true, bag: 0xe0458a, color: 0x7a4a9a, shirt: 0x48c0a0 }, { hat: true, cam: true, bag: 0x37a86a, color: 0xc86a2a, shirt: 0xf05a5a }, { hat: true, cam: true, bag: 0xf08a2a, color: 0x8a3a3a, shirt: 0x5aa0f0 }];
function descem({ makeStage }) {
  const X = estacaoSet(makeStage); const T = K.trem(); T.g.position.set(3.6, 0, -15); X.C.town.add(T.g); X.s.position.y = 3.9; const fs = [0, 1, 2, 3, 0, 1].map(i => { const f = K.pulga(PULGAS[i]); f.root.scale.setScalar(1.35); X.C.town.add(f.root); return f; }); const c = cam(46);
  return base(X.C.scene, c, (lt, t) => { T.fumaca(t); fs.forEach((f, i) => { const u = lt * 2.3 - i * 0.5, k = clamp(u, 0, 3.2), a = k < 3.2 ? 1 : 0; const j = Math.abs(Math.sin(t * 10 + i)); f.root.visible = u > -0.3; f.root.position.set((i % 2 ? 1 : -1) * (0.35 + 0.42 * (i % 3)), 0.45 - 0.0 * k, -14.0 + k * 1.05); f.pose({ run: Math.sin(t * 15 + i) * a, y: 0.16 * j, aL: [0, 0.5], aR: [0, 2.5 + 0.3 * Math.sin(t * 12 + i)] }); f.open(0.9); }); X.F.flare(0.2); place(c, [0.2, 1.7, -6.2 - lt * 0.6], [0, 1.95, -13]); return { bloom: 0.45, up: 40 }; });
}
function pulgaClose({ makeStage }) {
  const C = K.cidade(makeStage); const f = [0, 1].map((i, k) => { const q = K.pulga(PULGAS[i]); q.root.scale.setScalar(1.35); at(q.root, [-0.42, 0.52][k], 0, [4.4, 3.8][k], [0.25, -0.25][k]); C.town.add(q.root); return q; }); const lz = new THREE.PointLight(0xffffff, 0, 8, 1.2); lz.position.set(0, 1.4, 5.6); C.scene.add(lz); const c = cam(38);
  return base(C.scene, c, (lt, t) => { const T = WT(10, 'câmera') - (WT(10, 'de') - 0.06); f.forEach((q, i) => { const w = Math.sin(t * 12 + i * 2); q.pose({ aL: [0, 0.5], aR: [-1.4, 0.15], y: 0.09 * Math.abs(w), hd: [0, 0, 0.1 * w] }); q.open(0.7); }); f[0].bag.rotation.z = 0.2 * Math.sin(t * 9); lz.intensity = 30 * Math.exp(-Math.abs(lt - T) * 14) + 22 * Math.exp(-Math.abs(lt - T - 0.33) * 16); place(c, [0.1, 1.35, 9.6 - lt * 0.5], [0.05, 1.12, 4]); return { bloom: 0.6, up: 60 }; });
}
function bemVindos({ makeStage }) {
  const C = K.cidade(makeStage); const p = K.prefeito({ sash: 'BEM-VINDOS', sashBg: '#ff7ab8' }); C.add(p, 0, 4, 0); const cf = at(K.confete(70), 0, 0, 3); C.town.add(cf); const c = cam(36);
  return base(C.scene, c, (lt, t) => { const k = easeOut(range(lt, 0, 0.38)); p.root.rotation.y = (1 - k) * -9; const w = Math.sin(t * 13); p.pose({ aL: [0, 1.7 + 0.12 * w], aR: [0, 1.7 - 0.12 * w], head: [0, 0, 0.12 * Math.sin(t * 8)], y: 0.05 * Math.abs(w) }); p.face({ open: 0.42, smile: 1, wide: 0.35, brow: -0.8 }); cf.userData.up(t); place(c, [0.2, 1.4, 8.6 - lt * 0.4], [0, 1.45, 4]); return { bloom: 0.45, up: 70 }; });
}
function fungada({ makeStage }) {
  const X = estacaoSet(makeStage); X.s.visible = false; const T = K.trem(); T.g.position.set(3.6, 0, -15); T.g.visible = false; const v = at(K.vento(34), 0, 0, -9); X.C.town.add(v); const c = cam(40); const Tn = WT(12, 'fungada') - S(12);
  return base(X.C.scene, c, (lt, t) => { const k = sm(lt, Tn - 0.1, Tn + 0.4); X.F.flare(k * (2.1 + 0.35 * Math.sin(t * 30))); v.visible = lt > Tn - 0.05; v.userData.up(t * 1.2); place(c, [0.05 * k * Math.sin(t * 50), 2.6 + 0.05 * k * Math.sin(t * 61), -8.2 - 1.6 * lt], [0, 3.1, ARCO]); return { bloom: 0.45 }; });
}
function levou({ makeStage }) {
  const X = estacaoSet(makeStage); const T = K.trem(); T.g.position.z = -15; X.C.town.add(T.g); X.s.position.y = 3.9; const v = at(K.vento(44, 7), 0, 0, -8); X.C.town.add(v);
  const chs = [0, 1, 2, 3, 4, 5, 6].map(i => { const h = G(cyl(0.42, 0.42, 0.04, [0xf0cf72, 0x1d1b26, 0xd83a3a, 0xff8a1e][i % 4]), cyl(0.24, 0.25, 0.3, [0xf0cf72, 0x1d1b26, 0xd83a3a, 0xff8a1e][i % 4], [0, 0.15, 0])); h.scale.setScalar(1.3); X.C.town.add(h); return h; }); const g = [1, 4].map((i, k) => { const r = K.morador(i); X.C.add(r, [-1.1, 1.1][k], -10.2, 0); return r; }); const c = cam(48);
  return base(X.C.scene, c, (lt, t) => { const x = 3.6 - 20 * easeIn(range(lt, 0.05, 1.7)); T.g.position.x = x; T.roda(x); T.fumaca(t, 1); T.pass.forEach((f, i) => { f.pose({ aL: [0, 2.6 + 0.5 * Math.sin(t * 14 + i)], aR: [0, 2.4 - 0.4 * Math.sin(t * 14 + i)] }); f.open(1); }); v.userData.up(t * 1.3); X.F.flare(2.1);
    chs.forEach((h, i) => { const u = (lt * 0.85 + i * 0.15) % 1; h.position.set(lerp((i % 2 ? 1 : -1) * (0.6 + i * 0.3), 0, u), 1.8 + Math.sin(u * 3.1) * 1.5 + i * 0.08, lerp(-9.2, -18.5, u)); h.rotation.set(t * 8 + i, t * 5, t * 3); });
    g.forEach((r, i) => { const w = Math.sin(t * 24 + i); r.root.rotation.y = i ? 0.3 : -0.3; r.pose({ aL: [0.8, 1.5], aR: [0.8, 1.5], lean: [-0.42, 0.06 * w], lL: -0.5, lR: -0.2, head: [0.3, 0, 0.05 * w] }); r.face({ open: 0.8, wide: 0.6, brow: -0.8 }); });
    place(c, [0.05 * Math.sin(t * 43), 1.9 + 0.05 * Math.sin(t * 57), -4.6], [0, 2.3, -14], 0.03 * Math.sin(t * 19)); return { bloom: 0.45, up: 110 }; });
}
function bigode({ makeStage }) {
  const C = K.cidade(makeStage); const p = K.prefeito({ hairC: 0x5b3a1e }); C.add(p, 0, 4, 0); const v = at(K.vento(30, 9), 0, 0, 5); C.town.add(v); const c = cam(34); const T = 0.38;
  return base(C.scene, c, (lt, t) => { const w = Math.sin(t * 30), a = easeIn(range(lt, 0.0, 0.5)), b = easeIn(range(lt, T, T + 0.5)); v.userData.up(t * 1.3); p.pose({ aL: [0, 1.3], aR: [0, 1.3], lean: [-0.12, 0.04 * w], head: [-0.05, 0, 0.03 * w] }); p.face({ open: 0.5 + 0.2 * w, wide: 0.75, brow: -0.7, look: [lerp(0, 0.6, b), lerp(-0.4, 0.8, b)] });
    p.hat.position.set(-0.9 * a, 0.56 + 1.6 * a, -3 * a); p.hat.rotation.set(-3 * a, 0, 2 * a); p.stache.position.set(1.0 * b, 0.195 + 1.5 * b + 0.01 * w, 0.35 + 0.5 * Math.sin(b * 3.1) - 2.5 * b); p.stache.rotation.set(0, 0, 5 * b + 0.15 * w); place(c, [0.03 * w, 1.55, 7.4 - lt * 0.4], [0, 1.72, 4]); return { bloom: 0.4, up: 220 }; });
}
function perdeu({ makeStage }) {
  const X = estacaoSet(makeStage); X.s.position.y = 3.9; const f = K.pulga({ glasses: true, bag: 0xe03a34 }); f.root.scale.setScalar(1.5); X.C.town.add(f.root); const T = WT(14, 'perdeu') - S(14); const c = cam(44);
  return base(X.C.scene, c, (lt, t) => { X.F.flare(0.1); const k = range(lt, 0, T - 0.05), run = k < 1; f.root.position.set(lerp(2.7, 0, easeOut(k)), 0.45, -11.8); f.root.rotation.y = run ? -Math.PI / 2 + 0.5 : lerp(-1.07, 0, sm(lt, T, T + 0.25)); f.pose({ run: run ? Math.sin(t * 24) * 1.1 : 0, y: run ? 0.14 * Math.abs(Math.sin(t * 24)) : -0.03, aL: [0, 0.5], aR: run ? [-2.4, 0.2] : [0, 0.25], hd: run ? [0, 0, 0] : [0.15, 0, 0.12 * Math.sin((lt - T) * 5)], lean: run ? 0.25 : 0 }); f.open(run ? 0.9 : 0.35); const z = sm(lt, T - 0.05, T + 0.35); place(c, [0.1, lerp(1.7, 1.55, z), lerp(-6.3, -8.1, z)], [0, lerp(1.9, 1.5, z), -12]); return { bloom: 0.45, up: 40 }; });
}
function aluguel({ makeStage }) {
  const C = K.cidade(makeStage); const loja = K.casa(5, { sign: 'IMOBILIÁRIA BOA VISTA', w: 2.95, h: 2.9, color: 0xa8dcff, roof: 0x2a5ab0, signFg: '#1a4a9a', flat: true }); at(loja, 0, 0, 1.0); C.town.add(loja);
  const f = K.pulga({ glasses: true, bag: 0xe03a34 }); f.root.scale.setScalar(1.3); at(f.root, -0.68, 0, 3.6, 0.5); C.town.add(f.root); const a = K.chibi({ shirt: 0x2a5ab0, hair: 'short', hairC: 0x2a1c14, skin: 0xe8a878 }); C.add(a, 0.75, 3.5, -0.4);
  const din = G(); for (let i = 0; i < 5; i++) din.add(rbox(0.42, 0.05, 0.24, 0x4ab86a, [0, i * 0.055, 0], [0, i * 0.12, 0], 0.02)); C.town.add(din); const pl = sign('ALUGA-SE', 1.25, 0.5, { bg: '#fff3d0', fg: '#2a5ab0' }); at(pl, 0.05, 0.36, 4.5); C.town.add(pl, cyl(0.04, 0.04, 0.6, 0x7a4a26, [0.05, 0.3, 4.3])); const c = cam(42); const T = WT(15, 'imobiliária') + 0.2 - S(15);
  return base(C.scene, c, (lt, t) => { const k = sm(lt, 0.25, 0.75); f.pose({ aR: [-1.4, 0.0], aL: [0, 0.4], y: 0.04 * Math.abs(Math.sin(t * 8)), hd: [0, 0.15, 0.06 * Math.sin(t * 6)] }); f.open(0); din.position.set(lerp(-0.6, 0.55, k), 0.85 + 0.4 * Math.sin(k * 3.1), 4.15); din.rotation.y = lt * 2; const b = range(lt, T - 0.2, T); a.pose({ aL: [-1.2, 0.2], aR: [lerp(-2.7, -1.0, easeIn(b)), 0.1], y: 0.05 * Math.abs(Math.sin(t * 9)), lean: [0.1 * b, 0] }); a.face({ open: 0.5, smile: 1, wide: 0.3 }); pl.userData.tex.userData.set(lt > T ? 'ALUGADO' : 'ALUGA-SE'); place(c, [0.0, 1.6, 10.6 - lt * 0.55], [0, 1.75, 2.8]); return { bloom: 0.45, up: 140 }; });
}
// ---------- 16-22: coceira e arrastão ----------
function coceira({ makeStage }) {
  const C = K.cidade(makeStage); const P = [[0, 4.4], [-1.25, 3.2], [1.25, 3.2], [-0.45, 1.6], [0.8, 1.2], [-1.9, 0.6], [2, 0.2], [0, -1], [-1.3, -2.2], [1.3, -2.4]]; const g = P.map(([x, z], i) => C.add(K.morador(i), x, z, 0.3 * Math.sin(i * 3))); const c = cam(44);
  return base(C.scene, c, (lt, t) => { g.forEach((r, i) => mov.cocar(r, t, i)); place(c, [0.6 - lt * 0.7, 2.4 + lt * 0.4, 9.6 - lt * 0.1], [0, 1.35, 1.6]); return { bloom: 0.4, up: 130 }; });
}
function suando({ makeStage }) {
  const C = K.cidade(makeStage); const p = K.prefeito(); p.stache.visible = false; p.hat.visible = false; C.add(p, 0, 4, 0); const g = [1, 2, 4].map((i, k) => C.add(K.morador(i), [-1.6, 1.6, 0.9][k], [1.2, 1.0, -1][k])); const gs = [0, 1, 2, 3].map(() => { const q = K.gota(0.1); C.town.add(q); return q; }); const c = cam(33);
  return base(C.scene, c, (lt, t) => { C.mood('rosa', 'alerta', 0.45); const f = Math.abs(Math.sin(t * 13)), a = t > WT(17, 'acabou'); g.forEach((r, i) => mov.cocar(r, t, i)); p.pose({ aL: [-2.35, -0.35], aR: [-2.35, -0.35], head: [0.02, 0.06 * Math.sin(t * 9), 0.05 * Math.sin(t * 7)], y: 0.02 * Math.sin(t * 30) }); p.face({ open: a ? 1 : 0.25 + 0.5 * f, wide: a ? 1 : 0.65, brow: -1, look: [0.5 * Math.sin(t * 6), 0.2] });
    gs.forEach((q, i) => { const u = (t * 1.1 + i * 0.27) % 1; q.position.set([-0.3, 0.32, -0.22, 0.2][i], 1.72 - 0.55 * u * u, 4.3); q.scale.setScalar(0.1 * clamp(u * 5)); }); place(c, [0, 1.45, 7.2 - lt * 0.55], [0, 1.5, 4]); return { bloom: 0.4, up: 140 }; });
}
function olho({ makeStage }) {
  const R = ruaCao(makeStage); const c = cam(34); const T = WT(18, 'sentiu') - S(18);
  return base(R.scene, c, (lt, t) => { const k = easeOut(range(lt, T, T + 0.12)); R.d.wag(t, 1 - k); R.d.face({ open: 0.7 * (1 - k), wide: k, look: [0, 0.1 * k], lid: 0.3 }); R.d.pose({ hd: [-0.05 * k, 0.05, 0.12 * (1 - k)] }); place(c, [0.35, 1.95, lerp(6.2, 4.3, sm(lt, T - 0.1, T + 0.4))], [0, 2.03, 1.2]); return { up: 30 }; });
}
function oasis({ makeStage }) {
  const R = K.rua(makeStage); const tp = K.tapete(); R.g.add(tp); const luz = new THREE.PointLight(0xffd870, 5, 9, 1.3); luz.position.set(0.6, 3, 0); R.scene.add(luz); const raio = K.mesh(new THREE.ConeGeometry(2.6, 7, 40, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0a0, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false }), [0, 3.5, 0]); raio.castShadow = raio.receiveShadow = false; R.g.add(raio); const est = [...Array(12)].map((_, i) => { const s = ball(0.06, mat(0xfff6c0, { e: 0xffe880, ei: 2.5 })); R.g.add(s); return s; }); const c = cam(44);
  return base(R.scene, c, (lt, t) => { est.forEach((s, i) => { const u = (t * 0.6 + i / 12) % 1; s.position.set(1.1 * Math.sin(i * 2.4), 0.2 + u * 2.6, 2.0 * Math.cos(i * 1.7)); s.scale.setScalar(Math.sin(u * 3.14) * 1.3); }); const k = easeInOut(lt / 2.0); place(c, [lerp(8.6, 5.6, k), lerp(3.4, 2.7, k), lerp(1.6, 0.3, k)], [0, 0.65, 0], 0.02 * Math.sin(t * 2)); return { bloom: 0.5, exposure: 0.85, up: 190 }; });
}
function senta({ makeStage }) {
  const R = ruaCao(makeStage); R.g.add(at(K.tapete(), 0, 0, -0.2)); const po = at(K.poeira(18, 4, 0xe8dcc8), 0, 0, -0.7); R.g.add(po); const c = cam(38); const T = WT(20, 'sentou') + 0.22 - S(20);
  return base(R.scene, c, (lt, t) => { const k = easeInOut(range(lt, 0, T)); R.d.pose({ sit: k, hd: [0, 0.55, 0.05 * Math.sin(t * 3)] }); R.d.face({ open: 0.2 + 0.4 * k, look: [0.4, 0], lid: 0.45, brow: -0.2 }); R.d.wag(t, 0.3, 5); po.userData.up((lt - T) / 0.9, 0.7); place(c, [8.6 - lt * 0.8, 1.6, 0.35], [0, 1.45, 0.1]); return {}; });
}
function arrasta({ makeStage }) {
  const R = ruaCao(makeStage); const tp = at(K.tapete(), 0, 0, -0.3); tp.scale.z = 1.5; R.g.add(tp); const pos = [0, 1, 2, 3].map(i => { const p = K.poeira(9, i + 3, 0xe8dcc8); R.g.add(p); return p; }); const c = cam(42);
  return base(R.scene, c, (lt, t) => { const z = -2.3 + lt * 2.7; const w = Math.sin(t * 13); R.d.root.position.z = z; R.d.pose({ sit: 1, pull: w, hd: [-0.1, 0.45, 0.1 * w] }); R.d.face({ open: 1, look: [0.5, 0.2], lid: 0.62 }); R.d.wag(t, 0.5, 13); pos.forEach((p, i) => { const u = (lt * 1.6 + i * 0.25) % 1; p.position.set(0, 0, z - 1.1 - u * 0.8); p.userData.up(u, 0.42); }); place(c, [8.4, 1.6 + 0.05 * Math.sin(t * 40), z * 0.75 + 0.1], [0, 1.45, z * 0.85 + 0.1], 0.03 * w); return {}; });
}
function escorrega({ makeStage }) {
  const C = K.cidade(makeStage); const g = [0, 1, 2, 4].map((i, k) => C.add(K.morador(i), [-1.2, 1.1, -0.3, 0.6][k], 0)); const p = K.prefeito(); p.stache.visible = p.hat.visible = false; C.add(p, 0, 0); const paes = [...Array(9)].map(() => { const b = K.pao(); b.scale.setScalar(1.7); C.town.add(b); return b; }); const pad = K.casa(4, { sign: 'PADARIA', w: 2.6, h: 2.6, color: 0xffe0a8, roof: 0xd8402c, flat: true }); C.town.add(pad); const po = at(K.poeira(26, 8), 0, 0, 0); C.town.add(po); const c = cam(52);
  return base(C.scene, c, (lt, t) => { const k = sm(lt, 0, 0.5); C.escorrega(t, k); const r = lt * 3.4; pad.position.set(0.3, 2.6 + 1.0 * Math.sin(lt * 3), -5 + lt * 2.6); pad.rotation.set(r * 0.9, 0.2, r * 0.35); [...g, p].forEach((q, i) => { const w = Math.sin(t * 17 + i); q.root.position.set([-1.4, 1.4, -0.7, 0.8, 0.05][i], 0.5 * Math.abs(Math.sin(t * 6 + i)), [0.2, 0.8, 2.6, 2.2, 3.7][i] + lt * 0.8); q.root.rotation.set(0.35 * w, 0.4 * w, 0.4 * Math.sin(t * 9 + i)); q.pose({ aL: [0, 2.4 + 0.5 * w], aR: [0, 2.4 - 0.5 * w], lL: w, lR: -w }); q.face({ open: 1, wide: 0.9, brow: -0.9 }); });
    paes.forEach((b, i) => { const u = (t * 0.8 + i / 9) % 1; b.position.set(-2.5 + i * 0.62, 1.2 + 4 * Math.sin(u * 3.1), lerp(-5, 6.5, u)); b.rotation.set(t * 8 + i, t * 5, i); }); po.userData.up((t * 0.9) % 1, 1.7); place(c, [0.12 * Math.sin(t * 37), 2 + 0.12 * Math.sin(t * 49), 8.8], [0, 2.1, -1], 0.24 * Math.sin(lt * 5)); return { bloom: 0.4 }; });
}
function sumiu({ makeStage }) {
  const C = K.cidade(makeStage); const po = at(K.poeira(34, 6), 0, 0, 1); C.town.add(po); const f = K.pulga({ glasses: true, bag: 0xe03a34 }); f.root.scale.setScalar(1.6); C.town.add(f.root); const g = [0, 1, 3].map((i, k) => C.add(K.morador(i), [-1.2, 1.2, 0][k], [2.6, 2.4, 1.6][k])); const pn = [0, 1, 2].map(i => { const b = K.pao(); at(b, -1.5 + i * 1.4, 0.15, 4.2 - i * 0.3, i); C.town.add(b); return b; }); const c = cam(46);
  return base(C.scene, c, (lt, t) => { C.houses.forEach((h, i) => { h.rotation.z = 0.1 * Math.sin(i * 5); }); po.userData.up(0.25 + lt / 2.2, 1.7); const u = range(lt, 0.45, 1.75); f.root.position.set(lerp(-1.0, 1.5, u), 0.7 + 4.6 * easeOut(u), lerp(2.9, -2, u)); f.root.rotation.set(t * 5, 0.4, -t * 6); f.pose({ aL: [0, 2.3], aR: [0, 2.4], run: Math.sin(t * 20) }); f.open(1); g.forEach((r, i) => { r.pose({ head: [-0.35 * range(lt, 0.4, 0.8), lerp(-0.4, 0.5, u), 0], aL: [0, 0.4], aR: i === 2 ? [-2.4, -0.45] : [0, 0.4] }); r.face({ open: 0.3, wide: 0.5, look: [lerp(-1, 1, u), 0.8] }); }); place(c, [0, 1.6, 9.2 - lt * 0.3], [0, 2.35, 1.5]); return { bloom: 0.45, up: 110 }; });
}
// ---------- 23-25: adoção e rádio ----------
function dona({ makeStage }) {
  const R = ruaCao(makeStage); R.g.add(at(K.tapete(), 0, 0, 0.5)); R.d.pose({ sit: 1 }); R.d.root.position.set(0.6, 0, -0.9); const m = K.chibi({ shirt: 0xf28ab8, pants: 0xf28ab8, shoe: 0xffffff, hair: 'bobes', hairC: 0xb8b8c0, skin: 0xf0b890 }); m.root.scale.setScalar(2.0); at(m.root, -1.2, 0, 1.35, Math.PI / 2 - 0.5); R.g.add(m.root); const cr = [0, 1, 2].map(i => { const h = G(ball(0.16, mat(0xff3a5a, { e: 0xff2040, ei: 0.3 }), [-0.1, 0.1, 0]), ball(0.16, mat(0xff3a5a, { e: 0xff2040, ei: 0.3 }), [0.1, 0.1, 0]), K.cone(0.23, 0.36, mat(0xff3a5a, { e: 0xff2040, ei: 0.3 }), [0, -0.1, 0], [Math.PI, 0, 0])); h.rotation.y = Math.PI / 2; R.g.add(h); return h; }); const c = cam(44);
  return base(R.scene, c, (lt, t) => { const k = sm(lt, 0.4, 0.8); m.pose({ aL: [-1.35, -0.55], aR: [-1.35, -0.55], lean: [0.08 * k, 0.05 * Math.sin(t * 4)], head: [0.1, -0.25, 0.22 * k] }); m.face({ open: 0.35, smile: 0.7 * k, wide: 0.6, brow: -0.9, look: [-0.6, -0.4] }); R.d.pose({ sit: 1, hd: [-0.15, 0.9, 0.2] }); R.d.face({ open: 0.5, look: [0.5, 0.6], brow: 0.3, lid: 0.15, wide: 0.15 }); R.d.wag(t, 1); cr.forEach((h, i) => { const u = (lt * 0.8 + i * 0.33) % 1; h.position.set(0.1, 3.0 + u * 1.2, 0.6 + 0.6 * i - 0.2); h.scale.setScalar(Math.sin(u * 3.1) * 1.1); }); place(c, [9.8 - lt * 0.5, 2.0, 0.35], [0, 1.75, 0.15]); return {}; });
}
function sofa({ makeStage }) {
  const scene = makeStage({ shadowSize: 5, sunDir: [6, 7, 4], sun: 2.2 }); const g = G(); scene.add(g); g.add(rbox(14, 0.1, 14, 0xb8784a, [0, -0.05, 0]), rbox(0.2, 9, 14, mat(0xffd9a0, { r: 0.95, c: 0 }), [-2.4, 4.5, 0])); for (let i = -9; i < 10; i++) g.add(rbox(0.03, 9, 0.3, mat(0xffc888, { r: 0.95, c: 0 }), [-2.29, 4.5, i * 0.75]));
  const sc = 0x3a8ab0; g.add(rbox(2.3, 0.75, 5.0, sc, [-0.6, 0.5, 0], [0, 0, 0], 0.25), rbox(0.7, 2.2, 5.0, sc, [-1.75, 1.3, 0], [0, 0, 0], 0.3), rbox(2.3, 1.35, 0.6, sc, [-0.6, 0.8, 2.6], [0, 0, 0], 0.25), rbox(2.3, 1.35, 0.6, sc, [-0.6, 0.8, -2.6], [0, 0, 0], 0.25), rbox(0.35, 0.9, 1.0, 0xffd45e, [-1.2, 1.4, -1.5], [0, 0, 0.3], 0.18));
  const q = sign('LAR DOCE LAR', 1.9, 0.9, { bg: '#fff8e8', fg: '#c8262c' }); at(q, -2.2, 4.1, 0.1, Math.PI / 2); g.add(q); const d = K.cachorro({ collar: true }); at(d.root, -0.45, 0.88, -0.1); g.add(d.root); const cf = K.confete(150, 5, [3, 7, 7]); cf.position.x = 0.8; g.add(cf); const c = cam(40);
  const pote = G(cyl(0.45, 0.55, 0.35, 0xe03a34, [0, 0.17, 0]), ball(0.4, 0x8a5222, [0, 0.33, 0], [1, 0.4, 1])); at(pote, 1.3, 0, 1.3); g.add(pote);
  return base(scene, c, (lt, t) => { d.pose({ lie: 1, hd: [-0.05, 0.75, 0.14 * Math.sin(t * 5)] }); d.face({ open: 0.85, look: [0.4, 0], lid: 0.35 }); d.wag(t, 1.3, 18); cf.userData.up(t); place(c, [8.8 - lt * 0.6, 2.3, 0.2], [0, 1.95, 0.1]); return { bloom: 0.45 }; });
}
function radioShot({ makeStage }) {
  const C = K.cidade(makeStage); const r = K.radio(); at(r.g, 0, 1.0, 3.6); C.town.add(r.g, rbox(3.4, 1, 1.4, 0x9a6232, [0, 0.5, 3.6])); const c = cam(40);
  return base(C.scene, c, (lt, t) => { const T = S(25) - S(24); C.mood('rosa', 'frio', sm(lt, 0.15, 0.8)); const v = lt > T - 0.05 ? Math.abs(Math.sin(t * 19)) : 0; r.sp.scale.set(1 + 0.12 * v, 1, 1 + 0.12 * v); r.g.scale.set(1 + 0.02 * v, 1 + 0.035 * v, 1); r.g.rotation.z = 0.02 * Math.sin(t * 23) * v; place(c, [lerp(-0.7, 0, sm(lt, 0, 1.6)), 2.2, 13.2 - lt * 1.1], [0, 1.9, 3.6]); return { bloom: 0.5 }; });
}
function congela({ makeStage }) {
  const C = K.cidade(makeStage); const g = [0, 1, 2].map((i, k) => C.add(K.morador(i), [-0.95, 0.95, 0][k], [3.3, 3.3, 2.4][k])); const p = K.prefeito(); p.stache.visible = p.hat.visible = false; C.add(p, 0, 4.4); const c = cam(38);
  return base(C.scene, c, (lt, t) => { C.mood('frio'); [...g, p].forEach((r, i) => { r.pose({ aL: [0, 2.4], aR: [0, 2.4], lean: [0, 0.01 * Math.sin(t * 40 + i)] }); r.face({ open: 0.6, wide: 1, brow: -1 }); }); place(c, [0, 1.6, 8.6 - lt * 1.5], [0, 1.6, 3.6]); return { bloom: 0.4, up: 130 }; });
}
// ---------- 26-33: a torre ----------
function torreSet(makeStage) {
  const C = K.cidade(makeStage, { sunDir: [4, 14, 8] }); const T = K.torre(); C.scene.add(T.g); const nv = [...Array(9)].map((_, i) => { const n = K.nuvem(i + 2); n.userData.a = i / 9 * 6.28; C.scene.add(n); return n; });
  const furo = new THREE.Mesh(new THREE.CircleGeometry(4.6, 40), new THREE.MeshBasicMaterial({ color: 0xf2fbff })); furo.rotation.x = Math.PI / 2; furo.position.y = 16.9; C.scene.add(furo);
  const nuvens = k => { nv.forEach(n => { const a = n.userData.a, r = lerp(0.9, 4.9, k) + (n.userData.a > 3 ? 0.4 : 0); n.position.set(Math.cos(a) * r, 14.4 + 0.4 * Math.sin(a * 3), Math.sin(a) * r); }); furo.scale.setScalar(Math.max(0.01, k)); };
  const luz = new THREE.PointLight(0xdcecff, 60, 26, 1.1); luz.position.set(0, 13, 3); C.scene.add(luz); return { C, T, nuvens, luz };
}
function desce({ makeStage }) {
  const X = torreSet(makeStage); const g = [1, 3, 4].map((i, k) => X.C.add(K.morador(i), [-1.0, 1.0, 0.1][k], [3.8, 3.6, 5.2][k])); const c = cam(62);
  return base(X.C.scene, c, (lt, t) => { X.C.mood('frio'); X.nuvens(easeOut(range(lt, 0.0, 0.9))); X.T.g.position.set(0, lerp(16.5, 7.2, easeInOut(range(lt, 0.45, 2.7))), 0); g.forEach((r, i) => { mov.cima(r, t, i, 1); r.root.rotation.y = Math.PI + [0.4, -0.4, 0][i]; }); place(c, [0.6 - lt * 0.2, 0.9, 9.5 - lt * 0.3], [0, 6.6, 0]); return { bloom: 0.6 }; });
}
function alerta({ makeStage }) {
  const X = torreSet(makeStage); const p = K.prefeito(); p.stache.visible = p.hat.visible = false; X.C.add(p, 0, 4.6); const g = [0, 1, 2, 3, 4, 5].map(i => X.C.add(K.morador(i), 0, 0)); const b = K.pao(); b.scale.setScalar(1.6); g[0].body.add(b); b.position.set(0, 0.35, 0.4); const c = cam(48);
  return base(X.C.scene, c, (lt, t) => { X.C.mood('alerta', 'frio', 0.5 + 0.5 * Math.sin(t * 12)); X.nuvens(1); X.T.g.position.set(0, 4.9 - lt * 0.7, -1.5); const w = Math.sin(t * 15); p.pose({ aL: [0, 2.8 + 0.1 * w], aR: [0, 1.4 + 0.3 * w], y: 0.04 * Math.abs(w), head: [-0.1, 0, 0.08 * w] }); p.face({ open: 0.6 + 0.4 * Math.abs(w), wide: 1, brow: -0.9 }); g.forEach((r, i) => { mov.correr(r, t + i, 15); const s = i % 2 ? 1 : -1, q = ((t * 4.6 + i * 1.9) % 7.4) - 3.7; r.root.position.set(q * s, 0, 2.7 - i * 0.85); r.root.rotation.y = s * Math.PI / 2; }); place(c, [0.06 * Math.sin(t * 40), 1.6, 9.2 - lt * 0.6], [0, 2.3, 2]); return { bloom: 0.5, up: 190 }; });
}
function honra({ makeStage }) {
  const X = torreSet(makeStage); const p = K.prefeito(); p.stache.visible = p.hat.visible = false; X.C.add(p, 0, 3.4); p.root.position.y = 0.62; X.C.town.add(rbox(1.1, 0.62, 0.9, 0xa87440, [0, 0.31, 3.4], [0, 0, 0], 0.04), rbox(1.14, 0.08, 0.94, 0x8a5528, [0, 0.31, 3.4])); const g = [1, 3, 4, 6].map((i, k) => X.C.add(K.morador(i), [-1.45, -0.98, 1.0, 1.47][k], [4.0, 3.9, 3.9, 4.0][k], [0.6, -0.6, 0.6, -0.6][k])); const gt = K.gota(0.12); X.C.town.add(gt); const c = cam(42);
  return base(X.C.scene, c, (lt, t) => { X.C.mood('frio', 'sombra', sm(lt, 0, 2)); X.nuvens(1); X.T.g.position.set(0, lerp(4.9, 2.95, range(lt, 0, 2.5)), 2.9); const f = Math.abs(Math.sin(t * 10)) * (lt < 1.25 || lt > 1.35 ? 1 : 0.2); p.pose({ aL: [-1.35, -0.6], aR: [0, 0.35], head: [-0.12, 0, 0.1 * Math.sin(t * 2)] }); p.face({ open: 0.12 + 0.35 * f, wide: 0.35, brow: -1, look: [0, 0.4] }); g.forEach((r, i) => { r.pose({ aL: [-1.3, i % 2 ? -0.3 : 0.4], aR: [-1.3, i % 2 ? 0.4 : -0.3], head: [0.2, 0, (i % 2 ? 1 : -1) * 0.25], y: 0.02 * Math.sin(t * 12 + i) }); r.face({ open: 0.3, brow: -1, shutL: true, shutR: true }); }); const u = (t * 0.7) % 1; gt.position.set(0.2, 2.28 - 0.5 * u * u, 3.78); gt.scale.setScalar(0.12 * clamp(u * 5)); place(c, [0.5 - lt * 0.25, 1.9, 9.9 - lt * 0.75], [0, 2.2, 3.4]); return { bloom: 0.5, up: 70 }; });
}
function para({ makeStage }) {
  const X = torreSet(makeStage); const p = K.prefeito(); p.stache.visible = p.hat.visible = false; X.C.add(p, 0, 0.0); const po = K.poeira(26, 9); X.C.town.add(po); const c = cam(44); const T = E(29) - S(29);
  return base(X.C.scene, c, (lt, t) => { X.C.mood('frio'); X.nuvens(1); const y = lerp(7, 1.72, easeIn(range(lt, 0, T))); X.T.g.position.set(0, y, 0); po.userData.up((lt - T) / 1.1, 1.4); const s = lt < T ? 1 : 0.4; p.pose({ aL: [-2.5, -0.1], aR: [-2.5, -0.1], y: -0.12, lean: [0, 0.03 * s * Math.sin(t * 34)], head: [0.12, 0, 0] }); p.face({ open: 0.0, smile: -1, brow: -1, shutL: true, shutR: true }); const j = lt > T ? Math.exp(-(lt - T) * 7) * 0.12 * Math.sin(t * 60) : 0; place(c, [0.9 - lt * 0.2, 1.5 + j, 6.6 - lt * 0.35], [0, 1.95, 0]); return { bloom: 0.5, up: 170 }; });
}
function visor({ makeStage }) {
  const X = torreSet(makeStage); X.T.g.position.set(0, 1.75, 0); const c = cam(40); const rv = new THREE.PointLight(0xb8ffb0, 0, 8, 1.2); rv.position.set(0, 8, 4); X.C.scene.add(rv); const T0 = S(31) - S(30), T1 = WT(31, 'meio') + 0.1 - S(30);
  return base(X.C.scene, c, (lt, t) => { X.C.mood('frio', 'rosa', sm(lt, T0, T1)); X.nuvens(1); const v = lt < T0 ? (Math.floor(lt * 7) % 2 ? '--,-' : '88,8') : lerp(20, 38.5, easeOut(range(lt, T0, T1))).toFixed(1).replace('.', ','); X.T.mostra(v); rv.intensity = lt < 0.5 ? 14 * Math.abs(Math.sin(lt * 22)) : 4; place(c, [0.5 - lt * 0.2, 7.0, lerp(10.5, 8.0, sm(lt, 0, 2.1))], [0, 8.1, 0]); return { bloom: 0.5 }; });
}
function alivio({ makeStage }) {
  const X = torreSet(makeStage); X.T.g.position.set(0, 1.72, 0); X.T.mostra('38,5'); const p = K.prefeito(); p.stache.visible = p.hat.visible = false; X.C.add(p, 0, 0.55); const c = cam(36);
  return base(X.C.scene, c, (lt, t) => { X.C.mood('rosa'); X.nuvens(1); const a = lt > 0.22, b = lt > 0.5; p.pose({ aL: [-2.3 + 1.2 * sm(lt, 0.4, 0.8), 0.1], aR: [-2.3 + 1.2 * sm(lt, 0.4, 0.8), 0.1], y: -0.1 + 0.1 * sm(lt, 0.4, 0.8), head: [0.05, 0, 0.1] }); p.face({ open: b ? 0.35 : 0, smile: b ? 1 : -0.6, shutL: !a, shutR: !b, wide: b ? 0.2 : 0, look: [0, 0.6], brow: -0.5 }); place(c, [0.3, 1.4, 5.4 - lt * 0.5], [0, 1.45, 0.5]); return { bloom: 0.5, up: 160 }; });
}
function lambe({ makeStage }) {
  const R = ruaCao(makeStage, { collar: true }); const c = cam(34);
  return base(R.scene, c, (lt, t) => { R.d.face({ open: 0.25, lick: Math.abs(Math.sin(lt * 9)), lid: 0.5 }); R.d.pose({ hd: [0, 0.1, 0.06] }); R.d.wag(t, 0.7); place(c, [0.6, 1.85, 5.6 - lt * 0.3], [0, 1.95, 1]); return {}; });
}
function festaSet(makeStage) {
  const X = torreSet(makeStage); X.T.g.position.set(0, 1.72, -0.6); X.T.mostra('38,5'); X.C.town.add(cyl(1.6, 1.8, 0.35, mat(0xf2d2b8, { r: 0.9 }), [0, 0.17, -0.6])); const cf = K.confete(150, 8, [7, 8, 7]); X.C.town.add(cf); const pl = at(sign('TORRE DE PRATA\nPONTO TURÍSTICO', 2.3, 0.85, { bg: '#1f8a4a', fg: '#ffffff', border: '#ffffff', glow: 0.3 }), 0, 0.55, 5.0); 
  const p = K.prefeito(); p.stache.visible = false; X.C.add(p, 0, 2.6); const g = [0, 1, 2, 3].map((i, k) => X.C.add(K.morador(i), [-1.35, 1.35, -1.9, 1.9][k], [2.5, 2.4, 0.9, 0.8][k])); return { ...X, cf, pl, p, g };
}
function inaugura({ makeStage }) {
  const X = festaSet(makeStage); const fitaM = mat(0xe02030, { r: 0.35 }); const f1 = rbox(2.2, 0.16, 0.03, fitaM, [-1.1, 0.95, 3.3]), f2 = rbox(2.2, 0.16, 0.03, fitaM, [1.1, 0.95, 3.3]); X.C.town.add(f1, f2); const lam = s => G(rbox(0.13, 1.15, 0.05, mat(0xd8dce4, { m: 1, r: 0.2 }), [0, 0.55, 0]), K.mesh(new THREE.TorusGeometry(0.17, 0.05, 10, 24), 0xf6c928, [s * 0.1, -0.22, 0])); const t1 = lam(-1), t2 = lam(1), tes = at(G(t1, t2), 0.0, 0.5, 3.55); tes.scale.setScalar(0.62); X.C.town.add(tes); const lz = new THREE.PointLight(0xffffff, 0, 12, 1); lz.position.set(0, 2, 7); X.C.scene.add(lz); const c = cam(50); const T = 0.55;
  return base(X.C.scene, c, (lt, t) => { X.C.mood('rosa'); X.nuvens(1); X.cf.visible = lt > T; X.cf.userData.up(t); const a = lt < T ? 0.45 : 0.05; t1.rotation.z = a; t2.rotation.z = -a; tes.position.y = 0.42 + 0.03 * Math.sin(t * 9); const k = easeIn(range(lt, T, T + 0.4)); f1.position.set(-1.1 - 0.5 * k, 0.62 - 0.52 * k, 3.3); f1.rotation.z = 0.7 * k; f2.position.set(1.1 + 0.5 * k, 0.62 - 0.52 * k, 3.3); f2.rotation.z = -0.7 * k; if (lt < T) { X.p.pose({ aL: [-1.1, -0.2], aR: [-1.1, -0.2] }); X.p.face({ smile: 1, open: 0.3 }); X.g.forEach((r, i) => { r.pose({ aL: [-1.2, -0.2 + 0.2 * Math.sin(t * 20)], aR: [-1.2, -0.2 + 0.2 * Math.sin(t * 20)] }); r.face({ smile: 1, open: 0.4 }); }); } else { mov.festa(X.p, t, 0); X.g.forEach((r, i) => mov.festa(r, t, i + 1)); } lz.intensity = [0.9, 1.3, 1.6, 2.0].reduce((s, q) => s + 9 * Math.exp(-Math.abs(lt - q) * 18), 0); const z = sm(lt, 0.5, 2.0); place(c, [0.4 - lt * 0.2, lerp(1.6, 1.9, z), lerp(8.2, 10.6, z)], [0, lerp(1.9, 3.4, z), 0]); return { bloom: 0.6, up: 70 }; });
}
function paralisa({ makeStage }) {
  const X = festaSet(makeStage); const c = cam(44);
  return base(X.C.scene, c, (lt, t) => { X.C.mood('rosa'); X.nuvens(1); const T = 0.55; X.cf.userData.up(Math.min(lt, T) + 3); if (lt < T) { mov.festa(X.p, t, 0); X.g.forEach((r, i) => mov.festa(r, t, i + 1)); } else { [X.p, ...X.g].forEach((r, i) => { mov.cima(r, t, i, 0.35); r.face({ open: 0.2, wide: 0.45, look: [0, 1], brow: -0.4 }); }); } place(c, [0.2, 1.3, 8.3 - lt * 0.6], [0, 2.0, 1]); return { bloom: 0.5, up: 140 }; });
}
function otimo({ makeStage }) {
  const X = festaSet(makeStage); const c = cam(38); const T = S(35);
  return base(X.C.scene, c, (lt, t) => { X.C.mood('rosa'); X.nuvens(1); X.cf.userData.up(t); mov.festa(X.p, t, 0); X.g.forEach((r, i) => mov.festa(r, t, i + 1)); X.p.face({ open: 0.5, smile: 1, shutL: true, shutR: true }); place(c, [-0.3, 1.6, 8.2 - lt * 0.6], [0, 1.75, 2]); return { bloom: 0.55, up: 130 }; });
}
function bloco({ makeStage }) {
  const X = festaSet(makeStage); X.p.root.position.set(-1.15, 0, 3.0); const tx = 'BANHO'; const b = G(rbox(3.5, 1.25, 1.1, mat(0x9aa0ac, { r: 0.95, c: 0 }), [0, 0.62, 0], [0, 0, 0], 0.1)); const s = K.textTex(tx, 3.2, 1.0, { bg: '#9aa0ac', fg: '#23303f', pad: 0.03 }); const q = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.0), new THREE.MeshStandardMaterial({ map: s, roughness: 0.95 })); q.position.set(0, 0.62, 0.56); b.add(q); b.scale.setScalar(0.74); X.C.town.add(b); const po = at(K.poeira(26, 12), 0, 0, 2.3); X.C.town.add(po); X.g.forEach((r, i) => { r.root.position.set([-1.7, 1.7, -0.75, 0.85][i], 0, [2.2, 2.2, 1.9, 2.0][i]); }); const c = cam(46); const T = WT(35, 'banho') + 0.12 - (WT(35, 'só') - 0.1);
  return base(X.C.scene, c, (lt, t) => { X.C.mood('rosa', 'frio', sm(lt, T - 0.1, T + 0.25)); X.nuvens(1); X.cf.userData.up(Math.min(lt, T) + 5); const k = easeIn(range(lt, T - 0.32, T)); b.visible = lt > T - 0.33; const d = lt - T; b.position.set(0, lerp(9, 0, k) + (d > 0 ? 0.18 * Math.exp(-d * 9) * Math.abs(Math.sin(d * 26)) : 0), 4.1); b.rotation.z = d < 0 ? 0.12 : 0.03; po.userData.up(d / 0.7, 0.5); [X.p, ...X.g].forEach((r, i) => { if (d < 0) { mov.cima(r, t, i, 0.4); r.face({ open: 0.25, smile: 0.5, wide: 0.3, look: [0, 1] }); } else { r.pose({ aL: [0, 2.5], aR: [0, 2.5], y: 0.5 * Math.max(0, Math.sin(d * 9)) * Math.exp(-d * 3) }); r.face({ open: 0.9, wide: 1, brow: -1, look: [0, -0.4] }); } }); const j = d > 0 ? 0.16 * Math.exp(-d * 6) * Math.sin(t * 55) : 0; place(c, [0.1, 1.9 + j, 10.2 - lt * 0.35], [0, 1.95, 3], j * 0.3); return { bloom: 0.5, up: 215 }; });
}
function banho({ makeStage }, { fim = false } = {}) {
  const C = K.cidade(makeStage); const p = K.prefeito(); p.stache.visible = p.hat.visible = false; C.add(p, 0, 4, 0); const g = K.gota(fim ? 1.7 : 0.5); C.scene.add(g); const c = cam(fim ? 48 : 42);
  return base(C.scene, c, (lt, t) => { C.mood('frio'); const w = Math.sin(t * 28);
    p.pose({ aL: [-2.3, -0.3], aR: [-2.3, -0.3], lean: [0, 0.03 * w], head: [-0.28, 0, 0.03 * w] }); p.face({ open: 1, wide: 1, brow: -1, look: [0, 0.8] });
    if (fim) { g.position.set(0.0, lerp(5.9, 4.3, lt / 3.4), 4.0); g.rotation.z = 0.04 * Math.sin(t * 3); place(c, [0.2, 1.2, 9.6 - lt * 0.2], [0, 2.9, 4]); } else { g.position.set(0.15, lerp(3.05, 2.45, lt / 0.7), 3.9); place(c, [0.02 * w, 1.45, 7.6 - lt * 0.9], [0, 1.75, 4]); } return { bloom: 0.5, up: fim ? 0 : 200 }; });
}
function capa({ makeStage }) {
  const X = torreSet(makeStage); const p = K.prefeito(); X.C.add(p, -0.3, 4.2, 0.08); X.T.g.position.set(1.25, 1.95, -2.4); const lz = new THREE.PointLight(0xffa040, 8, 7, 1.4); lz.position.set(-0.3, 0.5, 6); X.C.scene.add(lz); const g = [1, 4].map((i, k) => X.C.add(K.morador(i), [1.1, 1.9][k], [1.0, -0.4][k])); const gs = [[-0.68, 1.66], [0.1, 1.72]].map(([x, y]) => { const q = K.gota(0.1); at(q, x, y, 4.55); X.C.scene.add(q); return q; }); const c = cam(36);
  return base(X.C.scene, c, () => { X.C.mood('sombra', 'alerta', 0.55); X.nuvens(1); X.C.treme(3.1, 0.4); p.pose({ aL: [-2.4, -0.25], aR: [-2.4, -0.25], head: [-0.04, 0.1, 0.1] }); p.face({ open: 1, wide: 1, brow: -1, look: [0.7, 0.35] }); g.forEach((r, i) => mov.correr(r, i + 0.3)); place(c, [0.0, 1.2, 8.3], [0.0, 1.75, 4]); return { bloom: 0.55, exposure: 1.05, up: 110 }; });
}

const A = (n, w) => WT(n, w) - 0.08;   // corte um pouco antes da palavra
const LIST = [
  [0, gancho], [A(1, 'cachorro'), aqui], [S(2) - 0.05, quase], [S(3) - 0.05, placa], [S(4) - 0.05, heroi], [A(4, 'vira-lata') + 0.35, heroiClose], [S(5) - 0.05, rabo], [A(5, 'é'), tremor],
  [S(6) - 0.05, sombra], [A(6, 'um'), cachorrao], [S(7) - 0.05, portoes], [S(8), focinhoChega], [WT(8, 'virou') - 0.12, estacao], [S(9) - 0.05, falante], [A(9, 'chegando'), chega], [S(10) - 0.05, descem], [WT(10, 'de') - 0.06, pulgaClose], [S(11) - 0.03, bemVindos],
  [S(12), fungada], [S(13) - 0.05, levou], [A(13, 'os') + 0.55, bigode], [S(14), perdeu], [S(15), aluguel], [S(16) - 0.04, coceira], [S(17) - 0.04, suando], [S(18), olho], [S(19) - 0.05, oasis], [S(20), senta],
  [WT(20, 'sentou') + 0.75, arrasta], [A(21, 'arrastão'), escorrega], [S(22) - 0.05, sumiu], [S(23) - 0.05, dona], [A(23, 'adotou'), sofa], [S(24), radioShot], [E(25) - 0.12, congela],
  [S(26), desce], [S(27) - 0.05, alerta], [S(28) - 0.05, honra], [S(29) - 0.05, para], [S(30), visor], [S(32) - 0.05, alivio], [E(32) + 0.1, lambe], [S(33) - 0.05, inaugura], [S(34), paralisa], [S(35) - 0.05, otimo], [A(35, 'só') - 0.02, bloco], [S(36) - 0.05, banho],
  [E(36) + 0.4, a => banho(a, { fim: true })],
];
export const SHOTS = LIST.map(([start, build], i) => ({ start, end: LIST[i + 1]?.[0] ?? END + 1, build, nome: build.name }));
SHOTS.push({ start: 1000, end: 1002, build: capa });
window.SHOTS = SHOTS;
