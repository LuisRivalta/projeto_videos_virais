// Mogópolis: gente que se transforma de betinha em Chad (cabeça e corpo com malha própria), cidade do queixo, banheiro e academia.
import * as THREE from 'three';
import { clamp, lerp, smooth, range } from './anim.js';
import { rng } from './textures.js';
import * as K from './kit.js';
const { G, at, ball, caps, cyl, cone, rbox, mat, mesh, sign, textTex, chibi } = K;
const once = (() => { const m = new Map(); return (k, f) => { if (!m.has(k)) m.set(k, f()); return m.get(k); }; })();
export const canvasTex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };

// ---------- malha por anéis: linhas [y, meia largura, frente, costas, quadrado, afina na frente] ----------
const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
function samp(T, v) { const n = T.length - 1, x = v * n, i = Math.min(n - 1, Math.floor(x)), f = x - i, g = j => T[clamp(j, 0, n)]; return T[0].map((_, q) => cr(g(i - 1)[q], g(i)[q], g(i + 1)[q], g(i + 2)[q], f)); }
export function loft(TA, TB, m, NV = 44, NU = 56, vr = [0, 1, 0, 1]) {   // vr: trecho da tabela usado no começo e no fim da transformação
  const geo = new THREE.BufferGeometry(), P = new Float32Array((NV + 1) * (NU + 1) * 3), ix = [];
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + NU + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setIndex(ix);
  const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; let last = null;
  o.userData.set = (k, inf = 0) => {
    const key = k + '|' + inf; if (key === last) return; last = key;
    for (let j = 0; j <= NV; j++) {
      const v = lerp(lerp(vr[0], vr[2], k), lerp(vr[1], vr[3], k), j / NV), a = samp(TA, v), b = samp(TB, v), r = a.map((x, q) => lerp(x, b[q], k));
      for (let i = 0; i <= NU; i++) {
        const th = i / NU * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), e = 2 / Math.max(1.6, r[4]);
        let x = Math.sign(c) * Math.abs(c) ** e, z = Math.sign(s) * Math.abs(s) ** e; if (z > 0) x *= 1 - (r[5] ?? 0) * z * z;
        const q = (j * (NU + 1) + i) * 3; P[q] = x * (Math.max(0, r[1]) + inf); P[q + 1] = r[0]; P[q + 2] = z * (Math.max(0, z > 0 ? r[2] : r[3]) + inf);
      }
    }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
    const N = geo.attributes.normal; for (let j = 0; j <= NV; j++) { const a = j * (NU + 1), b = a + NU, nx = (N.getX(a) + N.getX(b)) / 2, ny = (N.getY(a) + N.getY(b)) / 2, nz = (N.getZ(a) + N.getZ(b)) / 2; N.setXYZ(a, nx, ny, nz); N.setXYZ(b, nx, ny, nz); }
  };
  o.userData.set(0); return o;
}
// cabeça: betinha (bola com papada) e Chad (caixote com queixo)
export const HB = [[-.37, .01, .01, .01, 2, 0], [-.36, .2, .2, .2, 2.1, 0], [-.28, .36, .335, .3, 2.2, 0], [-.13, .42, .37, .34, 2.2, 0], [.03, .385, .35, .345, 2.1, 0], [.18, .335, .31, .32, 2, 0], [.3, .21, .2, .22, 2, 0], [.36, .01, .01, .01, 2, 0]];
export const HC = [[-.53, .01, .1, .01, 3, 0], [-.526, .185, .345, .05, 3.6, .08], [-.495, .225, .385, .1, 4, .12], [-.35, .352, .365, .22, 4.4, .22], [-.27, .378, .335, .28, 4.2, .22], [-.1, .338, .315, .32, 3.2, .13], [.05, .366, .335, .335, 2.7, .1], [.24, .325, .3, .33, 2.3, 0], [.36, .01, .01, .01, 2, 0]];
const TBt = [[-.08, .01, .01, .01, 2, 0], [-.065, .16, .13, .13, 2.1, 0], [-.04, .27, .23, .22, 2.1, 0], [.08, .37, .38, .27, 2.1, 0], [.22, .38, .37, .27, 2.1, 0], [.37, .3, .26, .22, 2.1, 0], [.47, .18, .16, .16, 2, 0], [.53, .01, .01, .01, 2, 0]];
const TC = [[-.08, .01, .01, .01, 2, 0], [-.05, .2, .15, .15, 2.6, 0], [.16, .215, .155, .15, 2.6, 0], [.42, .33, .215, .19, 2.7, 0], [.64, .5, .27, .23, 2.8, 0], [.8, .46, .22, .22, 2.6, 0], [.93, .24, .15, .16, 2.2, 0], [1.0, .01, .01, .01, 2, 0]];
const corta = (T, a, b) => { const n = 7; return [...Array(n)].map((_, i) => samp(T, lerp(a, b, i / (n - 1)))); };

export function pessoa(o = {}) {
  const skin = mat(o.skin ?? 0xeeb08a, { r: 0.55 }), shirt = o.shirt ?? 0xf2c232, pants = o.pants ?? 0x3a4668, shoe = o.shoe ?? 0x2a2a32, hairC = mat(o.hairC ?? 0x3b2416, { r: 0.45, c: 0.5 });
  const root = G(), body = G(); root.add(body);
  const legs = [1, -1].map(s => { const l = G(), pt = mesh(new THREE.CylinderGeometry(0.105, 0.085, 1, 20), pants), ft = G(ball(0.12, shoe, [0, 0, 0.05], [1, 0.62, 1.5]), rbox(0.2, 0.05, 0.34, 0xf4f0e8, [0, -0.055, 0.05], [0, 0, 0], 0.02)); l.add(pt, ft); l.userData = { pt, ft, s }; root.add(l); return l; });
  const torso = loft(TBt, TC, skin), camisa = loft(TBt, TC, new THREE.MeshPhysicalMaterial({ color: shirt, roughness: 0.75, side: THREE.DoubleSide, clearcoat: 0.05 }), 44, 56, [0.3, 0.84, 0.05, 0.7]), calca = loft(TBt, TC, mat(pants, { r: 0.7, side: THREE.DoubleSide }), 20, 56, [0.03, 0.32, 0.03, 0.2]);
  body.add(torso, camisa, calca);
  const suor = ball(0.1, mat(0xb8902a, { r: 0.9, c: 0 }), [0, 0.29, 0.29], [1.1, 0.75, 0.35]); if (!o.chad) body.add(suor);
  const chadB = G(); body.add(chadB);
  for (const s of [1, -1]) {
    chadB.add(ball(0.23, shirt, [s * 0.215, 0.575, 0.185], [1.0, 0.62, 0.36]));                                   // peitoral
    chadB.add(caps(0.024, 0.25, skin, [s * 0.2, 0.845, 0.185], [0, s * 0.35, s * (Math.PI / 2 - 0.16)]));        // clavícula
    chadB.add(mesh(new THREE.TorusGeometry(0.215, 0.045, 10, 30, 3.5), shirt, [s * 0.27, 0.7, 0], [0, Math.PI / 2, 0], [1.05, 1.02, 1]).rotateZ(-0.18));   // alça
    chadB.add(ball(0.2, skin, [s * 0.17, 0.92, -0.05], [1.15, 0.62, 0.75]));                                      // trapézio
    for (let i = 0; i < 3; i++) chadB.add(ball(0.066, shirt, [s * 0.068, 0.36 - i * 0.12, 0.17 - i * 0.017], [1, 0.8, 0.5]));
  }
  if (o.corrente) { const ou = mat(0xffc83a, { m: 1, r: 0.2, c: 1, e: 0x6a4200, ei: 0.4 }); for (let i = -7; i <= 7; i++) { const a = i / 7 * 1.25; chadB.add(ball(0.026, ou, [Math.sin(a) * 0.2, 0.93 - Math.cos(a) * 0.17, 0.12 + Math.cos(a) * 0.13], [1, 1, 1], 12)); } }
  const arms = [1, -1].map(s => {
    const a = G(), up = caps(0.075, 0.2, skin), delt = ball(0.12, skin), bic = ball(0.1, skin), el = G(), fo = caps(0.066, 0.2, skin), han = ball(0.09, skin), sl = ball(0.115, shirt); a.rotation.order = 'ZXY';
    el.rotation.order = 'XYZ'; el.add(fo, han); a.add(up, delt, bic, el, sl); body.add(a); a.userData = { up, delt, bic, el, fo, han, sl, s }; return a; });
  const neck = cyl(1, 1.12, 1, skin); body.add(neck);
  const head = G(); body.add(head);
  const cab = loft(HB, HC, skin, 52, 64); cab.position.y = 0.3; head.add(cab);
  const ears = [1, -1].map(s => { const e = ball(0.08, skin, [s * 0.36, 0.3, -0.02], [0.55, 1, 0.8]); head.add(e); return e; });
  const nose = G(ball(0.065, mat(o.nose ?? 0xe39a78, { r: 0.55 }))), noseC = G(mesh(new THREE.ConeGeometry(0.052, 0.21, 4), skin, [0, 0.045, 0], [0.32, Math.PI / 4, 0], [1, 1, 0.9]), ball(0.043, skin, [0, -0.045, 0.045], [1.05, 0.75, 0.85])); head.add(nose, noseC);
  const dark = mat(0x140e0d, { r: 0.3, c: 1 }), white = mat(0xffffff, { r: 0.25, c: 1 }), lidM = mat(o.lid ?? new THREE.Color(o.skin ?? 0xeeb08a).multiplyScalar(0.86).getHex(), { r: 0.6 });
  const irisM = new THREE.MeshPhysicalMaterial({ color: o.iris ?? 0x4a2c18, roughness: 0.25, clearcoat: 1, emissive: 0xff2010, emissiveIntensity: 0 });
  const half = new THREE.SphereGeometry(0.112, 30, 14, 0, Math.PI * 2, 0, Math.PI / 2), rim = new THREE.TorusGeometry(0.112, 0.008, 6, 26, Math.PI);
  const eyes = [1, -1].map(s => {
    const e = G(), w = ball(0.105, white), pu = G(ball(0.05, irisM, [0, 0, 0.076], [1, 1, 0.65]), ball(0.028, dark, [0, 0, 0.098], [1, 1, 0.6]), ball(0.012, mat(0xffffff, { e: 0xffffff, ei: 1 }), [0.018, 0.02, 0.112]));
    const lu = G(mesh(half, lidM), mesh(rim, dark, [0, 0, 0], [Math.PI / 2, 0, 0])), ll = G(mesh(half, lidM, [0, 0, 0], [Math.PI, 0, 0]));
    e.add(w, pu, lu, ll); head.add(e); e.userData = { w, pu, lu, ll, s }; return e; });
  const brows = [1, -1].map(s => { const b = rbox(0.17, 0.05, 0.06, hairC, [0, 0, 0], [0, 0, 0], 0.022); head.add(b); return b; });
  const mouth = ball(0.1, mat(0x4a0c12, { r: 0.8, c: 0 })), tongue = ball(0.06, mat(0xe8606a, { r: 0.5 })), grin = rbox(0.2, 0.055, 0.03, mat(0xffffff, { r: 0.15, c: 1 }), [0, 0, 0], [0, 0, 0], 0.02);
  const lip = caps(0.013, 0.17, 0x6a2a22), lip2 = caps(0.02, 0.1, mat(new THREE.Color(o.skin ?? 0xeeb08a).multiplyScalar(0.8).getHex()));
  const covinha = caps(0.007, 0.045, mat(new THREE.Color(o.skin ?? 0xeeb08a).multiplyScalar(0.62).getHex())); head.add(mouth, tongue, grin, lip, lip2, covinha);
  const teeth = G(); const de = (x, y, w, h, r, c = 0xf6eccb) => teeth.add(rbox(w, h, 0.035, mat(c, { r: 0.3, c: 0.8 }), [x, y, 0], [0, 0, r], 0.012)); de(-0.045, 0.0, 0.062, 0.1, 0.3); de(0.03, 0.008, 0.055, 0.075, -0.22, 0xe8d28a); de(0.085, -0.055, 0.04, 0.07, 0.5); if (!o.chad) head.add(teeth);
  const ouro = rbox(0.03, 0.05, 0.034, mat(0xffc83a, { m: 1, r: 0.2, e: 0x8a5a00, ei: 0.5 }), [0, 0, 0], [0, 0, 0.12], 0.008); head.add(ouro);
  // cabelo: tigela oleosa e topete
  const hB = G(), hC = G(); head.add(hB, hC);
  hB.add(mesh(new THREE.SphereGeometry(0.375, 40, 18, 0, 7, 0, 1.42), hairC, [0, 0.33, -0.035], [-0.3, 0, 0], [1.04, 0.98, 1])); for (let i = -4; i <= 4; i++) hB.add(caps(0.042, 0.09, hairC, [i * 0.066, 0.565 - Math.abs(i) * 0.013, 0.262 - Math.abs(i) * 0.02], [0.45, 0, i * -0.05]));
  if (o.topete !== false) { const R = rng(o.seed ?? 5); const cap = loft(corta(HC, 0.6, 1), corta(HC, 0.6, 1), mat(new THREE.Color(o.hairC ?? 0x3b2416).multiplyScalar(0.75).getHex(), { r: 0.8 }), 40, 90); cap.userData.set(1, 0.014); cap.position.y = 0.3; hC.add(cap);
    { const q = cap.geometry.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i), z = q.getZ(i); if (y < lerp(-0.12, 0.27, smooth(range(z, -0.1, 0.12)))) { q.setX(i, q.getX(i) * 0.9); q.setZ(i, z * 0.9); } } cap.geometry.computeVertexNormals(); }
    for (let r = 0; r < 5; r++) for (let i = -4; i <= 4; i++) { const z = 0.24 - r * 0.115, h = 0.16 - r * 0.018; hC.add(caps(0.055, h, hairC, [i * 0.062 + (R() - 0.5) * 0.02, 0.61 + 0.045 * Math.cos(i * 0.32) + (r === 0 ? 0.0 : 0.035) - r * r * 0.008, z], [-0.55 - r * 0.16 + (R() - 0.5) * 0.12, 0, -i * 0.085 + (R() - 0.5) * 0.12])); } }
  if (o.barba) head.add(o.barbaM = loft(corta(HC, 0.02, 0.68), corta(HC, 0.02, 0.68), new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, transparent: true, roughness: 1, depthWrite: false }))), o.barbaM.position.y = 0.3, o.barbaM.userData.set(1, 0.009), o.barbaM.castShadow = false, (() => { const q = o.barbaM.geometry, n = q.attributes.position.count, c = new Float32Array(n * 4); for (let i = 0; i < n; i++) { c.set([0.02, 0.012, 0.01, 0.42 * smooth(range(q.attributes.position.getY(i), -0.1, -0.34))], i * 4); } q.setAttribute('color', new THREE.BufferAttribute(c, 4)); })();
  let oc = null; if (o.oculos) { oc = G(); for (const s of [1, -1]) oc.add(rbox(0.25, 0.13, 0.05, mat(0x0a0a10, { r: 0.06, c: 1 }), [s * 0.145, 0, 0], [0, s * 0.18, 0], 0.03)); oc.add(rbox(0.1, 0.03, 0.04, 0x0a0a10, [0, 0.03, 0.02])); for (const s of [1, -1]) oc.add(rbox(0.02, 0.03, 0.34, 0x0a0a10, [s * 0.3, 0.02, -0.17])); oc.position.set(0, 0.37, 0.36); head.add(oc); }
  let k = 0, F = {}, hip = 0.4, alt = 1, sq = 0, qx = null; const hh = () => qx ?? k; const legL = o.perna ?? 1.12;
  const P = {
    root, body, head, arms, legs, eyes, brows, mouth, teeth, hB, hC, oc, ouro, neck, cab, irisM,
    set(v) {
      k = v; const L = (a, b) => lerp(a, b, k); hip = L(0.36, legL); alt = 1;
      legs.forEach(l => { const u = l.userData; u.pt.scale.set(L(1.05, 1.15), hip - 0.1, L(1.05, 1.15)); u.pt.position.y = -(hip - 0.1) / 2; u.ft.position.y = -hip + 0.08; u.ft.scale.setScalar(L(0.92, 1.18)); l.position.x = u.s * L(0.14, 0.13); });
      torso.userData.set(k); camisa.userData.set(k, 0.012); calca.userData.set(k, 0.014); suor.visible = k < 0.3; chadB.visible = k > 0.55; chadB.scale.set(1, 1, L(0.6, 1));
      arms.forEach(a => { const u = a.userData, ul = L(0.16, 0.34), fl = L(0.15, 0.33); a.position.set(u.s * L(0.29, 0.54), L(0.38, 0.74), 0); u.up.scale.set(L(0.9, 1.45), ul / 0.28, L(0.9, 1.45)); u.up.position.y = -ul / 2; u.delt.scale.setScalar(L(0.5, 1.5)); u.delt.position.set(0, L(-0.02, 0), 0); u.bic.scale.set(L(0.5, 1.3), L(0.5, 1.7), L(0.5, 1.45)); u.bic.position.set(0, -ul * 0.62, L(0, 0.02));
        u.sl.visible = k < 0.5; u.sl.position.y = -0.05; u.sl.scale.set(0.95, 1.1, 0.95); u.el.position.y = -ul; u.fo.scale.set(L(0.95, 1.5), fl / 0.28, L(0.95, 1.5)); u.fo.position.y = -fl / 2; u.han.position.y = -fl - 0.02; u.han.scale.setScalar(L(0.92, 1.25)); });
      neck.scale.set(L(0.15, 0.185), L(0.1, 0.24), L(0.15, 0.17)); neck.position.y = L(0.47, 0.95); head.position.y = L(0.5, 1.18); head.scale.setScalar(L(1, 1.02));
      cab.userData.set(hh()); if (o.barbaM) o.barbaM.visible = hh() > 0.6; ears.forEach((e, i) => { e.position.x = (i ? -1 : 1) * L(0.375, 0.352); e.scale.setScalar(L(1.15, 0.85)); e.scale.x *= 0.55; });
      nose.visible = k < 0.5; nose.position.set(0, 0.24, 0.375); nose.scale.set(1.35, 1.05, 1.1); noseC.visible = !nose.visible; noseC.position.set(0, 0.262, 0.325);
      hB.visible = k < 0.5; hC.visible = !hB.visible; covinha.visible = hh() > 0.6; covinha.position.set(0, -0.155, 0.39);
      body.position.y = hip; legs.forEach(l => { l.position.y = hip; }); P.face(F);
    },
    queixo(v) { qx = v; P.set(k); },   // 0 sem queixo, 1 com queixo, null segue o corpo
    pose({ aL = [0, 0.16], aR = [0, 0.16], eL = -0.12, eR = -0.12, zL = 0, zR = 0, lL = 0, lR = 0, lz = 0, head: hd = [0, 0, 0], lean = [0, 0], y = 0, twist = 0, sq: q = 0 } = {}) {
      arms[0].rotation.set(aL[0], 0, aL[1]); arms[1].rotation.set(aR[0], 0, -aR[1]); arms[0].userData.el.rotation.set(eL, 0, zL); arms[1].userData.el.rotation.set(eR, 0, -zR);
      legs[0].rotation.set(lL, 0, lz); legs[1].rotation.set(lR, 0, -lz); head.rotation.set(...hd); body.rotation.set(lean[0], twist, lean[1]); body.position.y = hip + y; legs.forEach(l => { l.position.y = hip + y; }); body.scale.set(1 + q * 0.5, 1 - q, 1 + q * 0.5);
    },
    // hunt: olho de caçador (0 a 1, padrão k); smirk: sorriso de canto; dente: sorriso branco; glow: olho vermelho
    face(f = {}) {
      F = f; const { open = 0, smile = 0, wide = 0, look = [0, 0], brow = 0, shut = 0, smirk = 0, dente = 0, glow = 0, hunt = k, vesgo = 1 } = f, L = (a, b, q = hunt) => lerp(a, b, q);
      eyes.forEach(e => { const u = e.userData, s = u.s; e.position.set(s * L(0.21, 0.143), L(0.375, 0.365), L(0.27, 0.268)); e.rotation.set(0, s * L(0.42, 0.12), s * L(-0.16, 0.2)); e.scale.set(L(1.12, 0.92), L(1.22, 0.92), 0.85).multiplyScalar(1 + 0.3 * wide);
        const c = clamp(shut); u.lu.rotation.x = lerp(L(-1.15 + 0.0, -0.1 - 0.5 * wide), 0.42, c); u.ll.rotation.x = lerp(L(1.5, 0.52 + 0.4 * wide), -0.42, c) * 1; u.lu.visible = hunt > 0.05 || c > 0.02 || true; u.ll.visible = true;
        const px = look[0] * 0.5 + s * (1 - hunt) * 0.5 * vesgo - s * hunt * 0.08; u.pu.rotation.set(-look[1] * 0.5 + 0.02, px, 0); const ps = L(0.82, 1.05) * (1 - 0.3 * wide); u.pu.scale.set(ps, ps, 1); });
      irisM.emissiveIntensity = glow * 4;
      brows.forEach((b, i) => { const s = i ? -1 : 1; b.position.set(s * L(0.2, 0.15), L(0.545, 0.462) + 0.07 * wide * (1 - hunt * 0.6), L(0.285, 0.325)); b.scale.set(L(0.7, 1.12), L(0.5, 1.05), 1); b.rotation.set(0, s * L(0.35, 0.25), s * (L(-0.32, 0.2) + brow * 0.45)); });
      const my = lerp(0.115, 0.03, hh()), mz = lerp(0.352, 0.335, hh()), op = open > 0.03; mouth.visible = op; mouth.position.set(0, my - open * 0.03, mz - 0.03); mouth.scale.set(1.05 + 0.4 * smile * open, 0.15 + open * 0.95, 0.5);
      tongue.visible = open > 0.45; tongue.position.set(0, my - 0.03 - open * 0.055, mz - 0.003); tongue.scale.set(1.05, 0.5, 0.4);
      teeth.visible = k < 0.5; teeth.position.set(0, my + (op ? 0.045 * open + 0.01 : -0.025), mz + 0.018); grin.visible = dente > 0; grin.position.set(0.012, my + 0.012, mz - 0.004); grin.scale.set(1.1, dente || 0.01, 1);
      ouro.visible = !!o.ouro && dente > 0; ouro.position.set(-0.048, my + 0.012, mz + 0.002);
      lip.visible = !op && !dente; lip.position.set(smirk * 0.018, my + smirk * 0.012 + smile * 0.004, mz + 0.0); lip.rotation.set(0, 0, Math.PI / 2 + smirk * 0.24); lip.scale.y = lerp(0.9, 0.95, k); lip2.visible = hh() > 0.6 && !op; lip2.position.set(0, my - 0.035 - dente * 0.025, mz - 0.008); lip2.rotation.z = Math.PI / 2;
    },
  };
  P.set(o.chad ? 1 : 0); P.pose(); P.face({}); return P;
}
export const betinho = (o = {}) => pessoa({ skin: 0xf0b48e, shirt: 0xf2c232, pants: 0x4a5a86, shoe: 0x8a4a2a, hairC: 0x5a3218, ouro: true, ...o });
export const clavicular = (o = {}) => pessoa({ chad: true, skin: 0xd99a6c, shirt: 0x15151c, pants: 0x23232c, shoe: 0x101014, hairC: 0x17110f, iris: 0x58b4e8, corrente: true, barba: true, perna: 1.32, ...o });

// ---------- movimentos ----------
export const anda = (p, t, sp = 6, A = 0.45) => { const s = Math.sin(t * sp), c = Math.abs(Math.cos(t * sp)); p.pose({ lL: s * A, lR: -s * A, aL: [-s * A * 0.8, 0.3], aR: [s * A * 0.8, 0.3], eL: -0.35, eR: -0.35, twist: s * 0.09, y: c * 0.03 - 0.02, lean: [0, s * 0.025] }); };
export const cruzado = (p, t = 0) => p.pose({ aL: [-0.55, 0.12], aR: [-0.42, 0.12], eL: -0.75, eR: -0.55, zL: -1.45, zR: -1.4, lz: 0.09, y: 0.008 * Math.sin(t * 2.5), head: [0.02, 0, 0] });
export const muque = (p, t = 0) => p.pose({ aL: [0, 1.62 + 0.04 * Math.sin(t * 9)], aR: [0, 1.62 + 0.04 * Math.sin(t * 9)], eL: 0, eR: 0, zL: 2.0, zR: 2.0, lz: 0.12 });
const CIL = 0x1a1210;
export function moca(i = 0) {
  const p = chibi([{ skin: 0xf4c4a0, shirt: 0xe8407a, pants: 0x6a2a8a, hairC: 0xe8b83a }, { skin: 0x8a5638, nose: 0x7a4830, shirt: 0xffb02a, pants: 0x2a6a8a, hairC: 0x1c120c }, { skin: 0xe8a878, shirt: 0x38b8a8, pants: 0x34406a, hairC: 0x8a2f1a }, { skin: 0xc88a60, nose: 0xb07048, shirt: 0x8a5ae0, pants: 0x3a2a5a, hairC: 0x2a1a12 }][i % 4]);
  const hc = mat([0xe8b83a, 0x1c120c, 0x8a2f1a, 0x2a1a12][i % 4], { r: 0.45, c: 0.5 }); p.head.add(mesh(new THREE.SphereGeometry(0.39, 36, 18, 0, 7, 0, 1.5), hc, [0, 0.31, -0.03], [-0.42, 0, 0], [1.03, 0.98, 1]));
  for (const s of [1, -1]) p.head.add(caps(0.1, 0.42, hc, [s * 0.33, 0.12, -0.1], [0.05, 0, s * 0.12])); p.head.add(ball(0.3, hc, [0, 0.1, -0.2], [1.15, 1.35, 0.7]));
  p.eyes.forEach((e, j) => { const s = j ? -1 : 1; for (let q = 0; q < 3; q++) e.add(caps(0.009, 0.055, CIL, [s * (0.055 + q * 0.026), 0.115 - q * 0.028, 0.02], [0, 0, -s * (0.35 + q * 0.4)])); });
  return p;
}
export const vovo = () => { const p = chibi({ skin: 0xf0c0a0, shirt: 0xb86ac0, pants: 0x7a4a8a, hair: 'bun', hairC: 0xd8d8e0, shoe: 0xe88aa8 }); for (const s of [1, -1]) p.head.add(mesh(new THREE.TorusGeometry(0.125, 0.014, 8, 28), mat(0xc8a030, { m: 0.8, r: 0.3 }), [s * 0.14, 0.37, 0.36])); return p; };
export function bolo() { const g = G(cyl(0.3, 0.3, 0.03, 0xffffff), cyl(0.23, 0.23, 0.17, 0x6a3a1e, [0, 0.1, 0]), cyl(0.24, 0.24, 0.05, 0xff8ab8, [0, 0.2, 0])); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; g.add(ball(0.035, 0xffffff, [Math.cos(a) * 0.18, 0.24, Math.sin(a) * 0.18])); } g.add(ball(0.05, 0xd81e2c, [0, 0.27, 0])); return g; }
// mão com dedos: indicador esticado
export function maoDedo(c = 0xf0b48e) { const m = mat(c, { r: 0.55 }), g = G(ball(0.085, m, [0, 0, 0], [1, 1.05, 0.7]), caps(0.027, 0.13, m, [-0.045, 0.13, 0])); for (let i = 0; i < 3; i++) g.add(caps(0.027, 0.035, m, [-0.005 + i * 0.042, 0.055 - i * 0.012, 0.045], [1.2, 0, 0])); g.add(caps(0.027, 0.06, m, [-0.06, 0.0, 0.05], [0.4, 0, -0.9]), caps(0.055, 0.5, m, [0.03, -0.36, -0.02], [0, 0, 0.08])); return g; }
export function galo() {
  const w = mat(0xfff6e6, { r: 0.7 }), r = mat(0xe02a20, { r: 0.5 }), y = mat(0xffb01e), g = G(), h = G(); g.add(ball(0.2, w, [0, 0.2, 0], [0.8, 0.95, 1.15])); for (let i = 0; i < 5; i++) g.add(caps(0.04, 0.22, [0x1d6a4a, 0x2a4a9a, 0xd8482a, 0x1d6a4a, 0xe8942a][i], [(i - 2) * 0.045, 0.36, -0.25], [-0.75, 0, (i - 2) * -0.16]));
  h.add(ball(0.12, w, [0, 0.06, 0]), caps(0.075, 0.12, w, [0, -0.06, -0.02], [0.25, 0, 0]), cone(0.05, 0.13, y, [0, 0.05, 0.15], [Math.PI / 2, 0, 0], 12), ball(0.045, r, [0, -0.04, 0.12], [0.7, 1.4, 0.7])); for (let i = 0; i < 3; i++) h.add(ball(0.045, r, [0, 0.19 - i * 0.012, 0.05 - i * 0.05], [0.6, 1.3, 1]));
  for (const s of [1, -1]) h.add(ball(0.034, 0xffffff, [s * 0.075, 0.09, 0.075]), ball(0.018, 0x101010, [s * 0.088, 0.092, 0.1])), g.add(cyl(0.014, 0.014, 0.16, y, [s * 0.06, -0.02, 0])); h.position.set(0, 0.42, 0.13); g.add(h); const as = [1, -1].map(s => { const a = at(G(ball(0.13, w, [0, -0.06, -0.03], [0.35, 1, 1.2])), s * 0.16, 0.28, 0); g.add(a); return a; }); return { g, h, as };
}
export function marreta() { const v = mat(0xff3a2a, { r: 0.25, c: 1 }), a = mat(0xffd21e, { r: 0.25, c: 1 }), g = G(cyl(0.035, 0.035, 0.75, a, [0, 0.38, 0]), cyl(0.15, 0.15, 0.3, v, [0, 0.8, 0], [Math.PI / 2, 0, 0])); for (const s of [1, -1]) { g.add(cyl(0.18, 0.18, 0.07, a, [0, 0.8, s * 0.2], [Math.PI / 2, 0, 0])); } for (let i = -2; i < 3; i++) g.add(mesh(new THREE.TorusGeometry(0.152, 0.018, 8, 26), v, [0, 0.8, i * 0.055])); return g; }
export function veado() { const c = mat(0xb8743c, { r: 0.8 }), l = mat(0xecc79a, { r: 0.8 }), g = G(ball(0.3, c, [0, 0, 0], [0.88, 1.05, 0.95]), ball(0.19, l, [0, -0.17, 0.2], [0.95, 0.8, 1.15]), ball(0.075, mat(0x1c1210, { r: 0.2, c: 1 }), [0, -0.09, 0.41], [1.2, 0.8, 0.8]), caps(0.2, 0.7, c, [0, -0.6, -0.2], [0.35, 0, 0]), ball(0.17, l, [0, -0.5, 0.0], [0.8, 1.6, 0.6])); g.userData.e = [];
  for (const s of [1, -1]) { g.add(ball(0.12, c, [s * 0.36, 0.13, -0.05], [1.4, 0.6, 0.35]), ball(0.08, 0xf0b8a0, [s * 0.38, 0.13, -0.015], [1.4, 0.6, 0.3])); g.userData.e.push(g.children.at(-2), g.children.at(-1)); const e = at(G(ball(0.105, mat(0xffffff, { r: 0.2, c: 1 }), [0, 0, 0], [1.1, 1.2, 0.8]), ball(0.05, 0x140e0d, [s * 0.03, 0, 0.075], [1, 1, 0.5]), ball(0.013, mat(0xffffff, { e: 0xffffff }), [s * 0.03 + 0.02, 0.02, 0.1])), s * 0.21, 0.07, 0.19, s * 0.4); g.add(e);
    const ch = mat(0x7a5a3a, { r: 0.8 }); g.add(caps(0.024, 0.3, ch, [s * 0.16, 0.43, -0.05], [0, 0, -s * 0.35]), caps(0.02, 0.15, ch, [s * 0.28, 0.5, -0.05], [0, 0, -s * 1.0]), caps(0.02, 0.15, ch, [s * 0.17, 0.62, -0.05], [0, 0, s * 0.35])); } return g; }
// espelho de chão com perninhas (vira personagem no fim)
export function espelho(o = {}) {
  const ou = mat(0xffc23a, { m: 0.9, r: 0.25, c: 1, e: 0x5a3800, ei: 0.35 }), g = G(), b = G(); g.add(b); const vid = new THREE.MeshPhysicalMaterial({ color: 0xbfe2f4, metalness: 0.9, roughness: 0.06, emissive: 0x5a88a8, emissiveIntensity: 0.35 });
  b.add(mesh(new THREE.TorusGeometry(0.62, 0.075, 14, 50), ou, [0, 0, 0], [0, 0, 0], [0.8, 1.3, 1]), mesh(new THREE.CircleGeometry(0.62, 48), vid, [0, 0, 0.01], [0, 0, 0], [0.8, 1.3, 1]), mesh(new THREE.CircleGeometry(0.62, 48), ou, [0, 0, -0.03], [0, Math.PI, 0], [0.8, 1.3, 1]), ball(0.1, ou, [0, 0.88, 0])); b.position.y = 1.2;
  const pe = [1, -1].map(s => { const l = at(G(caps(0.04, 0.32, ou, [0, -0.18, 0]), ball(0.09, 0x3a1a10, [0, -0.38, 0.05], [1, 0.6, 1.5])), s * 0.2, 0.44, 0); g.add(l); return l; });
  const face = G(); b.add(face); for (const s of [1, -1]) face.add(ball(0.11, 0xffffff, [s * 0.16, 0.18, 0.04], [1, 1.2, 0.4]), ball(0.055, 0x140e0d, [s * 0.16, 0.18, 0.09], [1, 1, 0.4])); face.add(mesh(new THREE.TorusGeometry(0.13, 0.02, 8, 24, Math.PI), 0x140e0d, [0, -0.06, 0.06], [0, 0, Math.PI])); face.visible = !!o.face;
  return { g, b, pe, face, vid };
}
export function coracao(c = 0xff2f6a, s = 1) { const sh = new THREE.Shape(); sh.moveTo(0, -0.5); sh.bezierCurveTo(-0.9, 0.1, -0.5, 0.75, 0, 0.3); sh.bezierCurveTo(0.5, 0.75, 0.9, 0.1, 0, -0.5); const m = mesh(once('cor', () => { const g = new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 3, curveSegments: 14 }); g.center(); return g; }), mat(c, { r: 0.25, c: 1, e: c, ei: 0.45 })); m.scale.setScalar(s); return m; }
export function pombo() { const c = mat(0x8a93a8, { r: 0.7 }), g = G(ball(0.13, c, [0, 0.12, 0], [0.8, 0.8, 1.25]), ball(0.075, 0x6a7890, [0, 0.26, 0.12]), cone(0.02, 0.06, 0xf0a830, [0, 0.25, 0.21], [Math.PI / 2, 0, 0], 8), cone(0.07, 0.2, c, [0, 0.12, -0.2], [-Math.PI / 2, 0, 0], 8)); for (const s of [1, -1]) g.add(ball(0.02, 0xffa030, [s * 0.055, 0.28, 0.16])); return g; }
// partículas: caquinhos/brilhos que explodem do centro
export function estilhaco(n = 40, cor = 0xffffff, sd = 3, ei = 0.6) { const R = rng(sd), g = G(), m = mat(cor, { e: cor, ei, r: 0.4 }), L = [...Array(n)].map(() => { const q = rbox(0.09, 0.09, 0.09, m, [0, 0, 0], [0, 0, 0], 0.01); g.add(q); const a = R() * 6.283, b = R() * 2 - 0.6; return [q, Math.cos(a), b, Math.sin(a), 1.5 + R() * 3.5, R() * 9, 0.4 + R()]; }); g.userData.t = (d, k = 1) => { g.visible = d >= 0; L.forEach(([q, x, y, z, v, r, s]) => { const e = 1 - Math.exp(-d * 3.2); q.position.set(x * v * e * k, (y * v * e - 1.2 * d * d) * k, z * v * e * k); q.rotation.set(r + d * 6, r * 2 + d * 5, 0); q.scale.setScalar(s * Math.max(0.01, 1 - d * 0.55) * k); }); }; return g; }
export function onda(c = 0xffffff) { const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }), g = G(...[0, 1, 2].map(() => new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 64), m.clone()))); g.userData.t = (d, R = 9) => { g.children.forEach((q, i) => { const u = clamp((d - i * 0.07) / 0.6); q.visible = u > 0 && u < 1; q.scale.setScalar(0.1 + R * (1 - (1 - u) ** 2)); q.material.opacity = 0.75 * (1 - u); }); }; return g; }

// ---------- cidade ----------
const NEON = [0xff2f8a, 0x2fd8ff, 0xffc020, 0x9a5aff, 0x3affa0];
function predio(w, h, d, c, sd = 1) {
  const R = rng(sd * 7 + 3), nx = Math.max(2, Math.round(w / 0.75)), ny = Math.max(3, Math.round(h / 0.95));
  const mk = noite => canvasTex(nx * 32, ny * 40, (x, W, H) => { const r = rng(sd); x.fillStyle = noite ? '#000' : '#' + new THREE.Color(c).getHexString(); x.fillRect(0, 0, W, H); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const on = r() < 0.55; x.fillStyle = noite ? (on ? ['#ffd890', '#ffb8e0', '#a8e4ff'][Math.floor(r() * 3)] : '#05060c') : (r(), on ? '#bfe4f8' : '#7fb0d0'); x.fillRect(i * 32 + 7, j * 40 + 8, 18, 24); if (!noite) { x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(i * 32 + 7, j * 40 + 8, 18, 4); } } });
  const m = new THREE.MeshStandardMaterial({ map: mk(false), emissiveMap: mk(true), emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.75 }), top = mat(new THREE.Color(c).multiplyScalar(0.8).getHex(), { r: 0.9 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [m, m, top, top, m, m]); b.position.y = h / 2; b.castShadow = b.receiveShadow = true; const g = G(b, rbox(w + 0.2, 0.22, d + 0.2, top, [0, h, 0], [0, 0, 0], 0.05)); g.userData.m = m; return g;
}
// cabeçona de pedra (topo de prédio e monte)
export function cabecona(m, s = 1, o = {}) { const g = G(), c = loft(HC, HC, m, 40, 48); c.userData.set(1); g.add(c); for (const q of [1, -1]) g.add(rbox(0.2, 0.06, 0.1, m, [q * 0.15, 0.155, 0.3], [0, q * 0.2, q * 0.14], 0.02), ball(0.07, mat(o.olho ?? 0x2a2a30, { r: 0.9, e: o.eOlho ?? 0x000000, ei: 2 }), [q * 0.15, 0.09, 0.285], [1.25, 0.45, 0.6]), ball(0.09, m, [q * 0.36, 0, -0.03], [0.5, 1, 0.8])); g.add(mesh(new THREE.ConeGeometry(0.06, 0.24, 4), m, [0, 0.01, 0.33], [0.3, Math.PI / 4, 0]), caps(0.014, 0.17, 0x3a3636, [0, -0.27, 0.338], [0, 0, Math.PI / 2 + 0.12])); for (let r = 0; r < 4; r++) for (let i = -3; i <= 3; i++) g.add(caps(0.065, 0.12, o.cab ?? m, [i * 0.08, 0.33 + 0.03 * Math.cos(i * 0.4), 0.2 - r * 0.13], [-0.6 - r * 0.15, 0, -i * 0.1])); g.scale.setScalar(s); return g; }
export function mogopolis(makeStage, o = {}) {
  const scene = makeStage({ shadowSize: o.sombra ?? 9, sunDir: [6, 12, 8], sun: 2.4 }), { key, hemi, rim, ground, sky } = scene.userData; ground.visible = false; key.shadow.camera.far = 50; const town = G(); scene.add(town);
  const pt = once('praca', () => { const t = canvasTex(512, 512, x => { x.fillStyle = '#e9dcc8'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#ddcbb2' : '#efe5d4'; x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } }); t.repeat.set(16, 16); return t; });
  const chao = mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.6 }), [0, 0, 0], [-Math.PI / 2, 0, 0]); chao.castShadow = false; town.add(chao);
  const rua = mesh(new THREE.PlaneGeometry(80, 5.2), mat(0x4a4c5c, { r: 0.55 }), [0, 0.012, 0.4], [-Math.PI / 2, 0, 0]); rua.castShadow = false; town.add(rua); for (let i = -4; i <= 4; i++) { const f = mesh(new THREE.PlaneGeometry(0.42, 4.4), mat(0xf6f4ee, { r: 0.7 }), [i * 0.85, 0.02, 0.4], [-Math.PI / 2, 0, 0]); f.castShadow = false; town.add(f); } for (const z of [-2.3, 3.1]) town.add(rbox(80, 0.14, 0.24, 0xc9c0b4, [0, 0.05, z]));
  const ms = [], COR = [0xf08a78, 0x7ab8e0, 0xf4c868, 0xb090d8, 0x7cc8a8, 0xe890b0, 0x90a4d8, 0xf0a868]; const pr = [];
  const A = [[-7.2, -5.5, 3.6, 7], [7.2, -5.5, 3.6, 8], [-8, -11, 4, 11], [8, -11, 4, 10], [-4.4, -14.5, 3.4, 9], [4.4, -14.5, 3.4, 9.5], [-12, -8, 4, 12], [12, -8, 4, 13], [-8.6, 2.6, 3.6, 7], [8.6, 2.6, 3.6, 7.5], [-13, -16, 5, 15], [13, -16, 5, 14], [-8.5, 9, 4, 8], [8.5, 9, 4, 9]];
  A.forEach(([x, z, w, h], i) => { const b = predio(w, h, w, COR[i % 8], i + 1); b.position.set(x, 0, z); town.add(b); ms.push(b.userData.m); pr.push(b); });
  const pedra = mat(0xc8beb4, { r: 0.85, c: 0 }); [[4, 3.6], [5, 3.6], [6, 3.4]].forEach(([i, s], q) => { const c = cabecona(mat([0xe8b04a, 0xd8d8e4, 0xc88a6a][q], { r: 0.4, m: q < 2 ? 0.6 : 0, c: 0.6 }), s); const b = pr[i]; c.position.set(b.position.x, A[i][3] + 0.49 * s, b.position.z); c.rotation.y = [0.25, -0.25, 0.4][q]; town.add(c); });
  const mt = G(); for (let i = 0; i < 16; i++) mt.add(ball(4 + (i * 7 % 5) * 0.6, pedra, [-21 + i * 2.8, 1.5 + (i * 5 % 4), -36 - (i % 3) * 2], [1, 1.25, 0.8], 14)); for (let i = 0; i < 4; i++) { const c = cabecona(pedra, 6.6); c.position.set(-7.8 + i * 5.2, 9.2 + (i % 2) * 0.8, -30); mt.add(c); } town.add(mt);
  const pl = []; const placa = (txt, w, h, x, y, z, ry, c) => { const cs = '#' + new THREE.Color(NEON[c]).getHexString(), s = sign(txt, w, h, { bg: '#17131f', fg: cs, frame: NEON[c], glow: 0.9 }); at(s, x, y, z, ry); town.add(s); pl.push(s); return s; };
  placa('ACADEMIA', 2.6, 0.75, -5.35, 3.1, -5.2, Math.PI / 2 - 0.5, 0); placa('GELO', 1.9, 0.8, 5.35, 3.2, -5.2, -Math.PI / 2 + 0.5, 1); placa('MEWING 24H', 2.6, 0.7, -4.4, 5.6, -12.7, 0, 2); placa('COLÁGENO', 2.6, 0.7, 4.4, 5.6, -12.7, 0, 3); placa('BARBEARIA\nDO MOGGER', 2.5, 1.1, -6.7, 3.2, 2.6, Math.PI / 2 - 0.25, 4); placa('SÓ ENTRA\nCOM QUEIXO', 2.5, 1.1, 6.7, 3.2, 2.6, -Math.PI / 2 + 0.25, 0);
  // estátua dourada do queixo
  const est = G(cyl(1.15, 1.35, 0.9, mat(0xf0e8da, { r: 0.6 }), [0, 0.45, 0]), cyl(1.35, 1.35, 0.12, mat(0xd8ccb8), [0, 0.92, 0])); const cq = cabecona(mat(0xffc030, { m: 0.85, r: 0.25, c: 1, e: 0x5a3600, ei: 0.35 }), 2.5, { olho: 0x6a3c00 }); cq.position.set(0, 2.2, 0); est.add(cq); est.position.set(0, 0, -7.6); town.add(est); est.visible = o.estatua !== false;
  const post = [[-3.6, -2.9], [3.6, -2.9], [-3.6, 4.2], [3.6, 4.2]].map(([x, z]) => { const q = at(K.poste(), x, 0, z); town.add(q); return q; }); post.forEach((q, i) => { if (o.poste === false) q.visible = false; });
  for (const [x, z] of [[-4.6, -3.6], [4.6, -3.6], [-3, -10], [3, -10]]) { const p = G(caps(0.11, 2.4, 0x9a6a3e, [0, 1.3, 0], [0, 0, 0.06])); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; const f = ball(0.6, mat(0x2fa05a, { r: 0.7 }), [Math.cos(a) * 0.5, 2.62, Math.sin(a) * 0.5], [1.1, 0.12, 0.32]); f.rotation.set(0, -a, -0.35); p.add(f); } p.position.set(x, 0, z); town.add(p); }
  const nuv = [...Array(7)].map((_, i) => { const n = K.nuvem(i + 20, 0xffffff); n.position.set((i - 3) * 7.5, 16 + (i * 5 % 4) * 1.6, -30 + (i % 3) * 4); scene.add(n); return n; }); const lz = new THREE.PointLight(0xff2f8a, 0, 26, 1.2); lz.position.set(-4, 3.4, 2); const lz2 = new THREE.PointLight(0x2fb8ff, 0, 26, 1.2); lz2.position.set(4, 3.4, 2); scene.add(lz, lz2);
  // [sol, força, céu, chão, força, topo, meio, horizonte, piso, janelas, ambiente, nuvem, neon, contraluz]
  const MO = { dia: [0xfff2dc, 2.5, 0xd0e6ff, 0xb8a088, 0.9, 0x2b78d6, 0x5fa6ee, 0xb4dcf8, 0xb4dcf8, 0, 0.75, 0xffffff, 0, 1], tarde: [0xffb070, 2.2, 0xd8a0ff, 0x6a4a78, 0.8, 0x3a2a8a, 0xd8509a, 0xffa860, 0xffa860, 0.5, 0.55, 0xffb8d0, 14, 2.4], noite: [0x7a8aff, 0.55, 0x4a4a9a, 0x2a1a48, 0.6, 0x070718, 0x16123a, 0x3a1a5a, 0x3a1a5a, 1.1, 0.22, 0x3a3866, 40, 2.4], sombra: [0x8a7ab8, 0.4, 0x5a5088, 0x241c30, 0.6, 0x120e20, 0x2a1c40, 0x6a2a3a, 0x6a2a3a, 0.9, 0.2, 0x4a3a58, 22, 1.4] };
  const a_ = new THREE.Color(), b_ = new THREE.Color(), U = sky.material.uniforms; const mood = (m, n = m, q = 0) => { const A1 = MO[m], B1 = MO[n], mx = (t, i) => t.copy(a_.set(A1[i])).lerp(b_.set(B1[i]), q), f = i => lerp(A1[i], B1[i], q); mx(key.color, 0); key.intensity = f(1); mx(hemi.color, 2); mx(hemi.groundColor, 3); hemi.intensity = f(4); mx(U.top.value, 5); mx(U.mid.value, 6); mx(U.horizon.value, 7); mx(U.floorC.value, 8); ms.forEach(x => { x.emissiveIntensity = f(9); }); scene.environmentIntensity = f(10); lz.intensity = lz2.intensity = f(12); rim.intensity = f(13); };
  mood(o.mood ?? 'dia'); return { scene, town, mood, est, nuv, post, key, rim, hemi, lz, lz2, add(p, x, z, ry = 0) { at(p.root ?? p.g ?? p, x, 0, z, ry); town.add(p.root ?? p.g ?? p); return p; } };
}

// ---------- interiores ----------
const azul = (c1, c2, n = 8) => { const t = canvasTex(256, 256, x => { x.fillStyle = c2; x.fillRect(0, 0, 256, 256); x.fillStyle = c1; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); }); t.repeat.set(n, n); return t; };
export function sala(makeStage, tipo, o = {}) {
  const scene = makeStage({ shadowSize: 4, sunDir: [2.5, 6, 5], sun: 1.8 }), { key, hemi, rim, ground } = scene.userData; ground.visible = false; const g = G(); scene.add(g);
  const par = (w, h, m, p, r) => { const q = mesh(new THREE.PlaneGeometry(w, h), m, p, r); q.castShadow = false; g.add(q); return q; }; const neon = (txt, w, h, x, y, z, c) => { const s = sign(txt, w, h, { bg: '#120e1a', fg: '#' + new THREE.Color(NEON[c]).getHexString(), frame: NEON[c], glow: 1.1 }); s.position.set(x, y, z); g.add(s); return s; };
  const R = { scene, g, key, hemi, rim, neon };
  const lu = new THREE.PointLight(0xff3f8a, 0, 14, 1.3), lb = new THREE.PointLight(0x3fb8ff, 0, 14, 1.3); lu.position.set(-2.4, 2.4, 1.2); lb.position.set(2.4, 2.2, 1.4); scene.add(lu, lb); R.lu = lu; R.lb = lb;
  if (tipo === 'banheiro') {
    const p = new THREE.MeshStandardMaterial({ map: azul('#8fd0d8', '#e8f6f4', 4), roughness: 0.25 }), f = new THREE.MeshStandardMaterial({ map: azul('#e8e0d8', '#a8a0a0', 5), roughness: 0.3 }); par(9, 5, p, [0, 2.5, -1.6]); par(9, 9, f, [0, 0, 1], [-Math.PI / 2, 0, 0]); par(6, 5, p, [-3, 2.5, 0], [0, Math.PI / 2, 0]); par(6, 5, p, [3, 2.5, 0], [0, -Math.PI / 2, 0]);
    const jan = G(rbox(1.35, 1.35, 0.1, 0xf4f0e8), mesh(new THREE.PlaneGeometry(1.15, 1.15), new THREE.MeshBasicMaterial({ color: 0x1a1a4a }), [0, 0, 0.06]), rbox(0.06, 1.2, 0.06, 0xf4f0e8, [0, 0, 0.08]), rbox(1.2, 0.06, 0.06, 0xf4f0e8, [0, 0, 0.08])); jan.position.set(-0.95, 2.5, -1.55); g.add(jan); R.jan = jan.children[1].material; hemi.intensity = 0.7; scene.environmentIntensity = 0.5; key.intensity = 1.5;
  } else if (tipo === 'academia') {
    par(12, 6, mat(0x2a2636, { r: 0.8 }), [0, 3, -2.6]); par(12, 12, mat(0x23222c, { r: 0.6 }), [0, 0, 1], [-Math.PI / 2, 0, 0]); neon('SEM DOR\nSEM QUEIXO', 2.6, 1.15, 0, 3.75, -2.5, 0); for (const s of [1, -1]) { for (let j = 0; j < 3; j++) { g.add(rbox(1.5, 0.06, 0.4, 0x5a5a68, [s * 2.2, 0.5 + j * 0.55, -2.2])); for (let i = 0; i < 3; i++) for (const q of [1, -1]) g.add(cyl(0.12, 0.12, 0.1, NEON[(i + j) % 5], [s * 2.2 - 0.5 + i * 0.5 + q * 0.1, 0.66 + j * 0.55, -2.15], [0, 0, Math.PI / 2], 14)); } } key.intensity = 1.6; hemi.intensity = 0.6; scene.environmentIntensity = 0.45; lu.intensity = lb.intensity = 16; rim.intensity = 2.4;
  } else {   // estúdio: fundo liso de cor
    const c = o.cor ?? 0x2a1c48; par(40, 24, new THREE.MeshBasicMaterial({ color: c, toneMapped: false }), [0, 4, -5]); par(40, 20, mat(o.chao ?? c, { r: 0.4 }), [0, 0, 2], [-Math.PI / 2, 0, 0]); key.intensity = 2.2; rim.intensity = 3; hemi.intensity = 0.6; scene.environmentIntensity = 0.6;
  } return R;
}
export function halter(n = 3) { const me = mat(0xb8bcc8, { m: 0.9, r: 0.25 }), g = G(cyl(0.03, 0.03, 2.2, me, [0, 0, 0], [0, 0, Math.PI / 2])); for (const s of [1, -1]) for (let i = 0; i < n; i++) g.add(cyl(0.34 - i * 0.04, 0.34 - i * 0.04, 0.1, NEON[i % 5], [s * (0.72 + i * 0.12), 0, 0], [0, 0, Math.PI / 2], 30)); return g; }
export function esteira() { const g = G(rbox(1.0, 0.18, 2.0, 0x2c2c38, [0, 0.12, 0]), rbox(0.76, 0.03, 1.86, mat(0x0c0c12, { r: 0.8 }), [0, 0.22, 0])); for (const s of [1, -1]) g.add(cyl(0.04, 0.04, 1.35, 0xa8acb8, [s * 0.44, 0.8, 0.95], [0.12, 0, 0])); const p = G(rbox(1.0, 0.42, 0.12, 0x3a3a4a), rbox(0.86, 0.3, 0.02, mat(0x0a1a12, { e: 0x0a3a20, ei: 0.8 }), [0, 0, -0.07])); p.position.set(0, 1.45, 1.03); g.add(p); return { g, p }; }
export function balde() { const g = G(cyl(0.62, 0.48, 0.62, mat(0x3a9ae0, { r: 0.3, c: 0.8 }), [0, 0.31, 0]), cyl(0.57, 0.57, 0.02, mat(0x9ae4ff, { r: 0.05, c: 1, e: 0x2a8ac0, ei: 0.4 }), [0, 0.6, 0])); const R = rng(5), ge = mat(0xd8f6ff, { r: 0.05, c: 1, op: 0.8, e: 0x5ac8f0, ei: 0.25 }); g.userData.c = [...Array(14)].map(() => { const q = rbox(0.17, 0.17, 0.17, ge, [(R() - 0.5) * 0.8, 0.63, (R() - 0.5) * 0.8], [R() * 3, R() * 3, 0], 0.03); g.add(q); return q; }); return g; }
export const cuboGelo = (s = 1) => rbox(s, s * 1.05, s, new THREE.MeshPhysicalMaterial({ color: 0xaeeaff, roughness: 0.06, transparent: true, opacity: 0.24, clearcoat: 1, emissive: 0x3ab0e0, emissiveIntensity: 0.12, depthWrite: false }), [0, 0, 0], [0, 0, 0], 0.07);
