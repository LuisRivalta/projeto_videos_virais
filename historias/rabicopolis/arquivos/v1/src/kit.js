// Elenco e cenário de Rabicópolis: bonequinhos, pulgas, Torresmo, cidade na caverna rosada, trem e torre.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { clamp, lerp, smooth, range } from './anim.js';
import { rng, fabricTexture } from './textures.js';

// ---------- básicos ----------
const MC = new Map();
export function mat(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!MC.has(k)) MC.set(k, new THREE.MeshPhysicalMaterial({
    color, roughness: o.r ?? 0.55, metalness: o.m ?? 0, clearcoat: o.c ?? 0.2, clearcoatRoughness: 0.4,
    emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, side: o.side ?? THREE.FrontSide,
    transparent: o.op != null, opacity: o.op ?? 1,
  }));
  return MC.get(k);
}
const asMat = c => (c && c.isMaterial ? c : mat(c));
export function mesh(geo, c, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1]) {
  const m = new THREE.Mesh(geo, asMat(c));
  m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl);
  m.castShadow = m.receiveShadow = true;
  return m;
}
export const G = (...ch) => { const g = new THREE.Group(); if (ch.length) g.add(...ch); return g; };
export const at = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; return o; };
export const ball = (r, c, p, s, seg = 28) => mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.75)), c, p, [0, 0, 0], s);
export const caps = (r, l, c, p, rot, s) => mesh(new THREE.CapsuleGeometry(r, l, 8, 18), c, p, rot, s);
export const cyl = (rt, rb, h, c, p, rot, seg = 28) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), c, p, rot);
export const cone = (r, h, c, p, rot, seg = 28) => mesh(new THREE.ConeGeometry(r, h, seg), c, p, rot);
export const rbox = (w, h, d, c, p, rot, rad = 0.08) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(rad, w / 2.1, h / 2.1, d / 2.1)), c, p, rot);

export function textTex(text, w, h, { bg = '#ffffff', fg = '#222222', border = null, pad = 0.08, weight = 900 } = {}) {
  const c = document.createElement('canvas'); const s = 512 / Math.max(w, h); c.width = Math.round(w * s); c.height = Math.round(h * s);
  const x = c.getContext('2d');
  const lines = text.split('\n');
  const draw = (ls) => {
    x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height);
    if (border) { x.strokeStyle = border; x.lineWidth = c.height * 0.09; x.strokeRect(0, 0, c.width, c.height); }
    let fs = c.height * (1 - 2 * pad) / ls.length * 0.86;
    x.font = `${weight} ${fs}px Mont`;
    const mw = Math.max(...ls.map(l => x.measureText(l).width));
    fs *= Math.min(1, c.width * (1 - 2 * pad) / mw);
    x.font = `${weight} ${fs}px Mont`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = fg;
    ls.forEach((l, i) => x.fillText(l, c.width / 2, c.height / 2 + (i - (ls.length - 1) / 2) * fs * 1.12 + fs * 0.04));
  };
  draw(lines);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.userData.set = (s2) => { if (t.userData.now !== s2) { t.userData.now = s2; draw(s2.split('\n')); t.needsUpdate = true; } };
  return t;
}
export function sign(text, w, h, o = {}) {
  const g = G(rbox(w + 0.14, h + 0.14, 0.12, o.frame ?? 0x7a4a26, [0, 0, 0], [0, 0, 0], 0.05));
  const tex = textTex(text, w, h, o);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: o.glow ?? 0.18 }));
  p.position.z = 0.066; g.add(p); g.userData.tex = tex;
  return g;
}

// ---------- bonequinho ----------
export function chibi(o = {}) {
  const skin = mat(o.skin ?? 0xf0b088, { r: 0.6 }), shirt = o.shirt ?? 0x3f7fd0, pants = o.pants ?? 0x39415a, shoe = o.shoe ?? 0x3a2418;
  const root = G(), body = G(); root.add(body);
  const legs = [1, -1].map(s => { const l = at(G(caps(0.085, 0.18, pants, [0, -0.15, 0]), ball(0.11, shoe, [0, -0.35, 0.045], [1, 0.65, 1.45])), s * 0.13, 0.42, 0); root.add(l); return l; });
  body.position.y = 0.42;
  body.add(ball(0.3, shirt, [0, 0.24, 0], [0.98, 1.08, 0.82]), cyl(0.27, 0.25, 0.14, pants, [0, 0.03, 0]));
  body.children[1].scale.z = 0.82;
  const arms = [1, -1].map(s => { const a = at(G(caps(0.072, 0.22, shirt, [0, -0.14, 0]), ball(0.09, skin, [0, -0.33, 0])), s * 0.27, 0.4, 0); a.rotation.order = 'ZXY'; body.add(a); return a; });
  const head = at(G(), 0, 0.53, 0); body.add(head);
  head.add(ball(0.36, skin, [0, 0.3, 0], [1.02, 0.95, 0.95], 40));
  for (const s of [1, -1]) head.add(ball(0.08, skin, [s * 0.36, 0.28, 0], [0.6, 1, 0.8]));
  head.add(ball(0.065, mat(o.nose ?? 0xe8946c, { r: 0.6 }), [0, 0.255, 0.36], [1.15, 0.95, 1]));
  const dark = mat(0x1a1210, { r: 0.3, c: 1 });
  const eyes = [1, -1].map(s => {
    const e = at(G(), s * 0.135, 0.37, 0.285);
    const w = ball(0.105, mat(0xffffff, { r: 0.25, c: 1 }), [0, 0, 0], [1, 1.2, 0.6]);
    const p = ball(0.052, dark, [0, 0, 0.05], [1, 1.1, 0.5]);
    const g = ball(0.016, mat(0xffffff, { e: 0xffffff, ei: 0.8 }), [0.018, 0.022, 0.078]);
    const shut = mesh(new THREE.TorusGeometry(0.075, 0.016, 8, 20, Math.PI), dark, [0, -0.03, 0.045]);
    shut.visible = false; e.add(w, p, g, shut); head.add(e); e.userData = { w, p, g, shut };
    return e;
  });
  const hairC = o.hairC ?? 0x4a2c18;
  const brows = [1, -1].map(s => { const b = caps(0.021, 0.1, hairC, [s * 0.14, 0.535, 0.29], [0, 0, Math.PI / 2]); head.add(b); return b; });
  const mouth = ball(0.1, mat(0x5a1016, { r: 0.8, c: 0 }), [0, 0.125, 0.292], [1, 0.2, 0.42]);
  const tongue = ball(0.06, mat(0xe8606a, { r: 0.5 }), [0, 0.08, 0.318], [1, 0.5, 0.4]);
  const smile = mesh(new THREE.TorusGeometry(0.1, 0.017, 8, 24, Math.PI), dark, [0, 0.16, 0.318], [0.25, 0, Math.PI]);
  head.add(mouth, tongue, smile);
  const stache = G(); head.add(stache); stache.position.set(0, 0.195, 0.35);
  if (o.stache) for (const s of [1, -1]) stache.add(caps(0.045, 0.12, o.stache, [s * 0.09, 0, 0], [0, 0, s * 1.25]), ball(0.032, o.stache, [s * 0.175, 0.035, -0.02]));
  // cabelo
  if (o.hair === 'short' || o.hair === 'bun') {
    head.add(mesh(new THREE.SphereGeometry(0.385, 36, 18, 0, 7, 0, 1.5), hairC, [0, 0.31, -0.03], [-0.42, 0, 0], [1.02, 0.98, 0.98]));
    if (o.hair === 'bun') head.add(ball(0.15, hairC, [0, 0.72, -0.08]));
  }
  if (o.hair === 'bobes') {
    head.add(mesh(new THREE.SphereGeometry(0.385, 36, 18, 0, 7, 0, 1.5), hairC, [0, 0.31, -0.03], [-0.42, 0, 0]));
    for (const [x, y, z] of [[0, 0.68, 0.08], [-0.2, 0.62, 0.08], [0.2, 0.62, 0.08], [-0.33, 0.45, 0], [0.33, 0.45, 0], [0, 0.7, -0.15]]) head.add(caps(0.07, 0.13, 0xff7fb8, [x, y, z], [0, 0, Math.PI / 2]));
  }
  // chapéu
  const hat = G(); head.add(hat); hat.position.set(0, 0.56, 0);
  if (o.hat === 'cartola') hat.add(cyl(0.36, 0.36, 0.045, 0x1d1b26, [0, 0, 0]), cyl(0.25, 0.23, 0.34, 0x1d1b26, [0, 0.18, 0]), cyl(0.236, 0.234, 0.07, 0xc8262c, [0, 0.06, 0]));
  if (o.hat === 'palha') hat.add(cyl(0.42, 0.42, 0.04, 0xf0cf72, [0, 0, 0]), ball(0.25, 0xf0cf72, [0, 0.03, 0], [1, 0.75, 1]), cyl(0.255, 0.255, 0.05, 0xd8402c, [0, 0.05, 0]));
  if (o.hat === 'chef') hat.add(cyl(0.24, 0.24, 0.16, 0xffffff, [0, 0.06, 0]), ball(0.2, 0xffffff, [0.1, 0.22, 0]), ball(0.2, 0xffffff, [-0.1, 0.22, 0]), ball(0.2, 0xffffff, [0, 0.25, 0.06]));
  if (o.hat === 'capacete') hat.add(ball(0.36, 0xff8a1e, [0, -0.08, 0], [1.04, 0.72, 1.04]), cyl(0.42, 0.42, 0.035, 0xff8a1e, [0, -0.07, 0.03]));
  if (o.hat === 'bone') hat.add(ball(0.35, o.hatC ?? 0xd83a3a, [0, -0.08, 0], [1.04, 0.7, 1.04]), rbox(0.34, 0.035, 0.26, o.hatC ?? 0xd83a3a, [0, -0.06, 0.4], [0.1, 0, 0]));
  // faixa
  let sash = null;
  if (o.sash) {
    const tex = textTex(o.sash, 5.2, 0.62, { bg: o.sashBg ?? '#f6c928', fg: '#1c4a2a', pad: 0.06 });
    tex.wrapS = THREE.RepeatWrapping; tex.repeat.x = 2; tex.offset.x = 0.5;
    sash = new THREE.Mesh(new THREE.CylinderGeometry(0.318, 0.318, 0.15, 48, 1, true), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.6 }));
    sash.scale.set(1, 1, 0.88); sash.position.set(0, 0.25, 0); sash.rotation.z = 0.5; sash.castShadow = true;
    const h = G(sash); h.position.z = 0.005; body.add(h); sash.userData.tex = tex;
  }
  const P = {
    root, body, head, arms, legs, eyes, brows, mouth, stache, hat, sash,
    pose({ aL = [0, 0.18], aR = [0, 0.18], lL = 0, lR = 0, head: hd = [0, 0, 0], lean = [0, 0], y = 0, twist = 0 } = {}) {
      arms[0].rotation.set(aL[0], 0, aL[1]); arms[1].rotation.set(aR[0], 0, -aR[1]);
      legs[0].rotation.x = lL; legs[1].rotation.x = lR; head.rotation.set(...hd);
      body.rotation.set(lean[0], twist, lean[1]); body.position.y = 0.42 + y; legs.forEach(l => { l.position.y = 0.42 + y; });
    },
    face({ open = 0, smile: sm = 0, wide = 0, look = [0, 0], brow = 0, shutL = false, shutR = false } = {}) {
      mouth.visible = open > 0.03; mouth.scale.set(1 - 0.12 * open + 0.35 * sm * open, 0.15 + open * 1.0, 0.42); mouth.position.y = 0.135 - open * 0.035;
      tongue.visible = open > 0.4; tongue.position.y = 0.1 - open * 0.055;
      smile.visible = open <= 0.03; smile.scale.set(0.8 + 0.4 * sm, sm >= 0 ? 0.25 + sm * 0.8 : 0.5 * sm - 0.2, 1);
      smile.position.y = sm >= 0 ? 0.16 : 0.1;
      eyes.forEach((e, i) => {
        const shut = i ? shutR : shutL, u = e.userData; e.scale.setScalar(1 + 0.42 * wide);
        u.w.visible = u.p.visible = u.g.visible = !shut; u.shut.visible = shut;
        const ps = 1 - 0.42 * wide; u.p.scale.set(ps, 1.1 * ps, 0.5); u.p.position.set(look[0] * 0.045, look[1] * 0.055, 0.05); u.g.position.set(look[0] * 0.045 + 0.018 * ps, look[1] * 0.055 + 0.022 * ps, 0.078);
      });
      brows.forEach((b, i) => { const s = i ? -1 : 1; b.position.y = 0.535 + 0.07 * wide; b.rotation.z = Math.PI / 2 + s * brow * 0.55; });
    },
  };
  P.pose(); P.face({ smile: 0.6 });
  return P;
}
export const prefeito = (o = {}) => chibi({ skin: 0xf2b38e, shirt: 0x2b3a6b, pants: 0x232a45, hat: 'cartola', stache: 0x5b3a1e, hairC: 0x5b3a1e, sash: 'PREFEITO', ...o });
const POVO = [
  { shirt: 0xffffff, pants: 0x8aa0b8, hat: 'chef', skin: 0xe8a878 },
  { shirt: 0xe8568a, pants: 0x6a3a8a, hair: 'bun', skin: 0x9a6240, nose: 0x8a5232, hairC: 0x2a1a12 },
  { shirt: 0xff8a1e, pants: 0x3a4a5a, hat: 'capacete', skin: 0xf0b890 },
  { shirt: 0x37a86a, pants: 0x3f3a6a, hair: 'short', skin: 0xf2bc94, hairC: 0xc8702a },
  { shirt: 0xf2c232, pants: 0x2f6a8a, hat: 'bone', skin: 0x7a4a2e, nose: 0x6a3e26, hairC: 0x1c120c },
  { shirt: 0x8a5ad0, pants: 0x3a3a4a, hair: 'short', skin: 0xd89a6c, hairC: 0x2c1c14 },
  { shirt: 0x3cb8c8, pants: 0x5a3a2a, hair: 'bun', skin: 0xf4c4a0, hairC: 0xe8b83a },
];
export const morador = i => chibi(POVO[i % POVO.length]);

// movimentos prontos
export const mov = {
  correr(p, t, sp = 13, k = 1) { const s = Math.sin(t * sp), a = Math.abs(Math.cos(t * sp)); p.pose({ lL: s * 0.95, lR: -s * 0.95, aL: [-2.7 + s * 0.3, 0.35 + 0.2 * s], aR: [-2.7 - s * 0.3, 0.35 - 0.2 * s], lean: [0.16, 0.06 * s], y: a * 0.09 * k, head: [-0.1, 0, 0.08 * s] }); p.face({ open: 0.8, wide: 0.7, brow: -0.7 }); },
  cocar(p, t, i = 0) { const s = Math.sin(t * 34 + i * 2), q = Math.sin(t * 7 + i); const v = i % 3;
    if (v === 0) p.pose({ aL: [-0.5 + 0.25 * s, 2.75], aR: [-0.9 + 0.3 * s, -0.35], lean: [0.05, 0.14 * q], head: [0.1, 0, 0.18 * q], y: Math.abs(q) * 0.04 });
    else if (v === 1) p.pose({ aL: [-1.0 + 0.3 * s, -0.3], aR: [-1.0 - 0.3 * s, -0.3], lean: [0.12, 0.2 * q], head: [0, 0.2 * q, 0.1 * q] });
    else p.pose({ aL: [0.7 + 0.25 * s, 0.35], aR: [-0.6 + 0.25 * s, 2.8], lean: [-0.08, -0.16 * q], lR: 0.3 * q, head: [-0.1, 0, -0.2 * q] });
    p.face({ open: 0.35 + 0.25 * Math.abs(q), wide: 0.25, brow: -0.8, look: [q, 0] }); },
  festa(p, t, i = 0) { const a = Math.abs(Math.sin(t * 6.5 + i * 1.3)); p.pose({ aL: [0, 2.6 + 0.3 * Math.sin(t * 13 + i)], aR: [0, 2.6 - 0.3 * Math.sin(t * 13 + i)], y: a * 0.24, lL: -a * 0.3, lR: a * 0.3, head: [-0.12, 0, 0.1 * Math.sin(t * 6.5 + i)] }); p.face({ open: 0.6, smile: 1, wide: 0.1, brow: 0.0 }); },
  cima(p, t, i = 0, medo = 1) { p.pose({ head: [-0.55, 0.1 * Math.sin(t * 2 + i), 0], aL: [-0.4 * medo, 0.3 + 0.3 * medo], aR: [-0.4 * medo, 0.3 + 0.3 * medo], lean: [-0.08, 0.02 * Math.sin(t * 20 + i) * medo] }); p.face({ open: 0.45 * medo, wide: 0.75 * medo, look: [0, 0.8], brow: -0.6 }); },
};

// ---------- pulga ----------
export function pulga(o = {}) {
  const C = o.color ?? 0xa04a2c, root = G(), body = G(); root.add(body); body.position.y = 0.36;
  body.add(ball(0.26, C, [0, 0.12, -0.03], [0.95, 1.1, 1]), mesh(new THREE.TorusGeometry(0.235, 0.022, 8, 28), mat(0x7a3520), [0, 0.1, -0.03], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(0.2, 0.022, 8, 28), mat(0x7a3520), [0, -0.03, -0.03], [Math.PI / 2, 0, 0]));
  const limbs = [];
  for (const s of [1, -1]) {
    const lg = at(G(caps(0.035, 0.2, 0x5c2616, [0, -0.13, 0]), ball(0.075, 0x5c2616, [0, -0.27, 0.03], [1, 0.6, 1.5])), s * 0.12, 0, 0);
    const md = at(G(caps(0.03, 0.18, 0x5c2616, [0, -0.12, 0]), ball(0.045, 0x5c2616, [0, -0.24, 0])), s * 0.23, 0.08, 0.06);
    const ar = at(G(caps(0.034, 0.22, 0x5c2616, [0, -0.14, 0]), ball(0.055, 0x5c2616, [0, -0.28, 0])), s * 0.23, 0.24, 0.04);
    body.add(lg, md, ar); limbs.push([lg, md, ar]); md.rotation.z = s * 0.9; ar.rotation.z = s * 0.4;
  }
  const head = at(G(), 0, 0.42, 0.04); body.add(head);
  head.add(ball(0.25, C, [0, 0.14, 0], [1.05, 0.95, 0.95]));
  const dark = mat(0x1a1210, { r: 0.3, c: 1 }), pup = [];
  for (const s of [1, -1]) {
    head.add(ball(0.095, mat(0xffffff, { r: 0.25, c: 1 }), [s * 0.1, 0.2, 0.185], [1, 1.15, 0.65]));
    const p = ball(0.045, dark, [s * 0.1, 0.2, 0.243], [1, 1.1, 0.5]); head.add(p); pup.push(p);
    head.add(caps(0.014, 0.2, 0x5c2616, [s * 0.11, 0.44, 0], [0.2, 0, -s * 0.4]), ball(0.036, 0xffc23a, [s * 0.16, 0.56, 0.02]));
  }
  const smile = mesh(new THREE.TorusGeometry(0.075, 0.014, 8, 20, Math.PI), dark, [0, 0.09, 0.232], [0.2, 0, Math.PI]); head.add(smile);
  const mouth = ball(0.07, mat(0x5a1016), [0, 0.05, 0.215], [1, 1, 0.4]); mouth.visible = false; head.add(mouth);
  if (o.glasses) { for (const s of [1, -1]) head.add(ball(0.112, mat(0x0c0c12, { r: 0.08, c: 1 }), [s * 0.115, 0.2, 0.21], [1.1, 0.85, 0.55])); head.add(rbox(0.1, 0.03, 0.03, 0x0c0c12, [0, 0.22, 0.27])); }
  const hat = at(G(), 0, 0.34, 0); head.add(hat);
  if (o.hat) hat.add(cyl(0.33, 0.33, 0.03, 0xf0cf72), ball(0.19, 0xf0cf72, [0, 0.02, 0], [1, 0.75, 1]), cyl(0.195, 0.195, 0.04, 0x2a8ad0, [0, 0.04, 0]));
  if (o.shirt) body.add(ball(0.265, o.shirt, [0, 0.13, -0.03], [0.98, 0.85, 1.02]));
  const camr = G(rbox(0.2, 0.13, 0.1, 0x22222a), cyl(0.05, 0.05, 0.08, 0x8a8f98, [0, 0, 0.07], [Math.PI / 2, 0, 0]), rbox(0.05, 0.03, 0.04, 0xffffff, [0.06, 0.08, 0.02])); camr.position.set(0, 0.14, 0.3); if (o.cam) body.add(camr);
  const bag = G(rbox(0.36, 0.28, 0.14, o.bag ?? 0x2a8ad0, [0, -0.17, 0]), mesh(new THREE.TorusGeometry(0.06, 0.016, 8, 16, Math.PI), 0x5a3a1c, [0, -0.03, 0]), rbox(0.37, 0.04, 0.15, 0xf6c928, [0, -0.17, 0])); if (o.bag != null) { bag.position.y = -0.27; limbs[0][2].add(bag); }
  return { root, body, head, limbs, hat, bag, camr,
    pose({ aL = [0, 0.4], aR = [0, 0.4], run = 0, y = 0, hd = [0, 0, 0], lean = 0 } = {}) {
      limbs[0][2].rotation.set(aL[0], 0, aL[1]); limbs[1][2].rotation.set(aR[0], 0, -aR[1]);
      limbs[0][0].rotation.x = run; limbs[1][0].rotation.x = -run; limbs[0][1].rotation.x = -run * 0.7; limbs[1][1].rotation.x = run * 0.7;
      body.position.y = 0.36 + y; head.rotation.set(...hd); body.rotation.x = lean; },
    open(v) { mouth.visible = v > 0.05; smile.visible = !mouth.visible; mouth.scale.set(1, v, 0.4); } };
}

// ---------- cachorro (cabeça para +z) ----------
export function cachorro(o = {}) {
  const fab = fabricTexture(); const furM = c => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.85, bumpMap: fab, bumpScale: 1.6, sheen: 0.7, sheenColor: new THREE.Color(o.sheen ?? 0xffc88a), sheenRoughness: 0.5 });
  const fur = furM(o.fur ?? 0xc8813a), lite = furM(o.lite ?? 0xeac08a), dk = furM(o.dark ?? 0x8a5222);
  const root = G(), body = G(); root.add(body);
  body.add(caps(0.46, 0.95, fur, [0, 0, 0], [Math.PI / 2, 0, 0]), ball(0.54, fur, [0, 0.03, 0.5]), ball(0.49, fur, [0, 0, -0.55]), ball(0.36, lite, [0, -0.06, 0.78], [1, 1.1, 0.7]));
  const leg = (x, z) => { const l = at(G(caps(0.135, 0.62, fur, [0, -0.42, 0]), ball(0.18, lite, [0, -0.86, 0.06], [1, 0.62, 1.35])), x, -0.12, z); body.add(l); return l; };
  const fl = [leg(0.29, 0.62), leg(-0.29, 0.62)], bl = [leg(0.29, -0.6), leg(-0.29, -0.6)];
  for (const b of bl) b.add(ball(0.25, fur, [0, -0.08, 0], [0.8, 1.2, 1]));
  // rabo enrolado para cima
  const tail = at(G(), 0, 0.24, -0.92); body.add(tail);
  const cv = new THREE.CatmullRomCurve3([[0, 0, 0.05], [0, 0.28, -0.22], [0, 0.68, -0.3], [0, 0.98, -0.12], [0, 1.02, 0.14]].map(p => new THREE.Vector3(...p)));
  tail.add(mesh(new THREE.TubeGeometry(cv, 30, 0.115, 14), fur)); tail.add(ball(0.15, lite, [0, 1.02, 0.14], [1, 1, 1.2]));
  // pescoço e cabeça
  const neck = caps(0.32, 0.42, fur, [0, 0.42, 0.72], [0.45, 0, 0]); body.add(neck);
  const collar = mesh(new THREE.TorusGeometry(0.345, 0.055, 10, 36), mat(0xd8262c, { r: 0.4 }), [0, 0.5, 0.77], [Math.PI / 2 + 0.45, 0, 0]);
  const tag = cyl(0.11, 0.11, 0.03, mat(0xf6c928, { m: 0.7, r: 0.25 }), [0, 0.33, 1.08], [Math.PI / 2 - 0.2, 0, 0]); collar.visible = tag.visible = !!o.collar; body.add(collar, tag);
  const head = at(G(), 0, 0.92, 0.95); body.add(head);
  head.add(ball(0.47, fur, [0, 0, 0], [1.02, 0.94, 0.95], 40), ball(0.3, fur, [0.2, -0.13, 0.2]), ball(0.3, fur, [-0.2, -0.13, 0.2]));
  head.add(ball(0.27, o.muzzle ? furM(o.muzzle) : lite, [0, -0.13, 0.5], [1.05, 0.82, 1.3], 36));
  const nose = ball(0.125, mat(0x14100f, { r: 0.18, c: 1 }), [0, -0.02, 0.84], [1.25, 0.85, 0.8]); head.add(nose);
  const jaw = at(G(ball(0.2, lite, [0, -0.05, 0.24], [1, 0.45, 1.35]), ball(0.17, mat(0x6a1a22), [0, 0.0, 0.24], [1, 0.3, 1.3])), 0, -0.26, 0.28); head.add(jaw);
  const tongue = at(G(rbox(0.19, 0.045, 0.42, mat(0xf0707c, { r: 0.35, c: 0.8 }), [0, 0, 0.18], [0, 0, 0], 0.022)), 0, 0.03, 0.34); jaw.add(tongue);
  const eyes = [1, -1].map(s => {
    const e = at(G(), s * 0.2, 0.12, 0.375); e.rotation.y = s * 0.25;
    const w = ball(0.12, mat(0xffffff, { r: 0.2, c: 1 }), [0, 0, 0], [1, 1.12, 0.6]), p = ball(0.082, mat(0x2c1608, { r: 0.15, c: 1 }), [0, 0, 0.042], [1, 1.08, 0.5]), g = ball(0.024, mat(0xffffff, { e: 0xffffff, ei: 1 }), [0.03, 0.035, 0.082]);
    const lid = mesh(new THREE.SphereGeometry(0.135, 24, 12, 0, 7, 0, 1.45), fur, [0, 0, -0.01], [0, 0, 0], [1, 1.1, 0.75]);
    e.add(w, p, g, lid); head.add(e); e.userData = { w, p, g, lid }; return e; });
  const brows = [1, -1].map(s => { const b = ball(0.07, dk, [s * 0.19, 0.335, 0.33], [1.3, 0.55, 0.6]); head.add(b); return b; });
  const ears = [1, -1].map((s, i) => { const e = at(G(), s * 0.31, 0.3, -0.02);
    if (i === 0 && !o.flop) e.add(cone(0.19, 0.5, fur, [0, 0.2, 0]), cone(0.12, 0.36, mat(0xe8a088), [0, 0.17, 0.075]));
    else e.add(caps(0.14, 0.26, dk, [s * 0.1, -0.12, 0.02], [0, 0, s * 0.5], [1, 1, 0.45]));
    e.rotation.z = -s * 0.25; head.add(e); return e; });
  const D = { root, body, head, tail, jaw, tongue, eyes, ears, fl, bl, brows, nose, collar, tag,
    face({ open = 0, wide = 0, lid = 0.25, look = [0, 0], brow = 0, lick = 0 } = {}) {
      jaw.rotation.x = open * 0.55; tongue.visible = open > 0.12 || lick > 0; tongue.rotation.x = 0.35 + open * 0.35 - lick * 1.9; tongue.position.set(0, 0.03 + lick * 0.1, 0.34 + lick * 0.12);
      eyes.forEach(e => { const u = e.userData; e.scale.setScalar(1 + 0.45 * wide); const ps = 1 - 0.5 * wide; u.p.scale.set(ps, 1.08 * ps, 0.5); u.p.position.set(look[0] * 0.035, look[1] * 0.04, 0.042); u.g.position.set(look[0] * 0.035 + 0.03 * ps, look[1] * 0.04 + 0.035 * ps, 0.082); u.lid.rotation.x = -0.9 + lid * 1.5; u.lid.visible = wide < 0.4; });
      brows.forEach((b, i) => { b.position.y = 0.335 + 0.09 * wide; b.rotation.z = (i ? -1 : 1) * brow; }); },
    wag(t, k = 1, sp = 16) { tail.rotation.z = Math.sin(t * sp) * 0.55 * k; tail.rotation.y = Math.sin(t * sp + 0.6) * 0.3 * k; },
    // sit 0..1: senta de lado, com as patas de trás para a frente
    pose({ sit = 0, walk = 0, lie = 0, hd = [0, 0, 0], pull = 0 } = {}) {
      const a = -0.6 * sit; body.rotation.x = a; body.position.y = lerp(lerp(1.05, 0.84, sit), 0.5, lie);
      fl.forEach((l, i) => { const s = i ? -1 : 1; l.rotation.x = -a + s * walk * 0.5 + s * pull * 0.45 - lie * 1.45; });
      bl.forEach((l, i) => { const s = i ? -1 : 1; l.rotation.x = -a * 0 - s * walk * 0.5 - sit * 0.75 - lie * 1.45; l.rotation.z = s * 0.28 * sit; });
      head.rotation.set(-a + hd[0], hd[1], hd[2]); },
  };
  D.pose(); D.face({ open: 0.5 });
  return D;
}

// ---------- cidade ----------
const COR = [0xff9f6b, 0x7fd0c0, 0xffd45e, 0x9fc4ff, 0xf28ab0, 0xb7e07a, 0xd6a8f0, 0xffffff];
const TEL = [0xc8452e, 0x3a6ab0, 0x7a4ab0, 0x2f8a6a, 0xd87a2a];
export function casa(i, o = {}) {
  const w = o.w ?? 2.2 + (i % 3) * 0.25, h = o.h ?? 2.1 + (i % 4) * 0.35, d = 2.2, g = G();
  const c = o.color ?? COR[i % COR.length], tc = o.roof ?? TEL[(i * 3) % TEL.length];
  g.add(rbox(w, h, d, mat(c, { r: 0.75, c: 0 }), [0, h / 2, 0], [0, 0, 0], 0.18));
  if (o.flat) g.add(rbox(w + 0.25, 0.28, d + 0.25, tc, [0, h + 0.1, 0]));
  else { const r = mesh(new THREE.ConeGeometry(w * 0.86, 1.35, 4), mat(tc, { r: 0.7 }), [0, h + 0.62, 0], [0, Math.PI / 4, 0]); g.add(r, cyl(0.13, 0.13, 0.5, 0x9a5a44, [w * 0.27, h + 0.8, 0.1])); }
  g.add(rbox(0.6, 1.1, 0.1, 0x6a3f22, [o.sign ? -w * 0.22 : 0, 0.55, d / 2 + 0.02]), ball(0.045, 0xf6c928, [(o.sign ? -w * 0.22 : 0) + 0.2, 0.55, d / 2 + 0.1]));
  const win = mat(0xffe9a0, { e: 0xffc84a, ei: 0.9 });
  const W = (x, y) => g.add(rbox(0.56, 0.56, 0.08, 0xffffff, [x, y, d / 2 + 0.01]), rbox(0.44, 0.44, 0.08, win, [x, y, d / 2 + 0.035]), rbox(0.05, 0.44, 0.03, 0xffffff, [x, y, d / 2 + 0.085]));
  if (o.sign) {
    g.add(rbox(w * 0.42, 0.75, 0.08, win, [w * 0.2, 0.95, d / 2 + 0.03]));
    for (let k = 0; k < 6; k++) g.add(rbox(w / 6, 0.06, 0.7, k % 2 ? 0xffffff : tc, [-w / 2 + w / 12 + k * w / 6, 1.62, d / 2 + 0.3], [0.45, 0, 0], 0.02));
    const s = sign(o.sign, w * 0.96, 0.62, { bg: o.signBg ?? '#fff3d0', fg: o.signFg ?? '#a02a1a' }); s.position.set(0, 2.12, d / 2 + 0.1); g.add(s);
  } else { W(-w * 0.28, h * 0.7); W(w * 0.28, h * 0.7); }
  return g;
}
export function poste() {
  const l = ball(0.2, mat(0xfff0b0, { e: 0xffd870, ei: 2.2 }), [0, 3.0, 0]);
  return G(cyl(0.07, 0.1, 2.9, 0x2f4a44, [0, 1.45, 0]), cyl(0.2, 0.24, 0.16, 0x2f4a44, [0, 0.08, 0]), cyl(0.05, 0.22, 0.14, 0x2f4a44, [0, 3.2, 0]), l);
}
function noise3(x, y, z) { return Math.sin(x * 1.1 + 1.3 * Math.sin(z * 0.7)) * Math.sin(y * 1.3 + 0.7) * 0.6 + Math.sin(z * 1.7 + y * 0.9) * 0.4; }
export function nuvem(seed = 1, c = 0xffe6ee) { const r = rng(seed), g = G(); for (let i = 0; i < 9; i++) { const b = ball(0.9 + r() * 0.9, mat(c, { r: 1, c: 0, e: c, ei: 0.25 }), [(r() - 0.5) * 4.2, (r() - 0.5) * 0.9, (r() - 0.5) * 2.4]); b.castShadow = false; g.add(b); } return g; }

export const ARCO = -20;
export function cidade(makeStage, o = {}) {
  const scene = makeStage({ shadowSize: o.shadow ?? 13, sunDir: o.sunDir ?? [5, 13, 9], sun: 2.2 });
  const { key, hemi, rim, ground, sky } = scene.userData; ground.visible = false; sky.visible = false;
  key.shadow.camera.far = 50;
  const town = G(); scene.add(town);
  // cúpula rosada
  const dg = new THREE.SphereGeometry(26, 72, 44); const p = dg.attributes.position, col = [], a = new THREE.Color(0xffd2b4), b = new THREE.Color(0xff9cc0), cc = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const n = 1 + 0.05 * noise3(x * 0.32, y * 0.32, z * 0.32); p.setXYZ(i, x * n, y * n * 0.72, z * n); cc.copy(a).lerp(b, clamp((y + 4) / 26)); col.push(cc.r, cc.g, cc.b); }
  dg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); dg.computeVertexNormals();
  const domeM = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.BackSide, roughness: 0.9, emissive: 0xe88aa0, emissiveIntensity: 0.22 });
  const dome = new THREE.Mesh(dg, domeM); scene.add(dome);
  for (let i = 0; i < 7; i++) { const n = nuvem(i + 20, 0xfff0f2); n.scale.setScalar(0.75); n.position.set((i % 2 ? 1 : -1) * (2.6 + (i * 1.7) % 4), 9.6 + (i % 3) * 1.3, -17 + i * 2.1); scene.add(n); }
  // chão com calçamento
  const fl = document.createElement('canvas'); fl.width = fl.height = 512; const x = fl.getContext('2d'), R = rng(5); x.fillStyle = '#c98f86'; x.fillRect(0, 0, 512, 512);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) { const v = R(); x.fillStyle = `hsl(${8 + v * 14},${45 + v * 15}%,${74 + v * 9}%)`; x.beginPath(); x.roundRect(i * 57 + (j % 2) * 28 - 26, j * 42.7 + 3, 51, 37, 13); x.fill(); }
  const ft = new THREE.CanvasTexture(fl); ft.colorSpace = THREE.SRGBColorSpace; ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(14, 14); ft.anisotropy = 8;
  const floor = mesh(new THREE.CircleGeometry(27, 64), new THREE.MeshStandardMaterial({ map: ft, roughness: 0.85 }), [0, 0, 0], [-Math.PI / 2, 0, 0]); floor.castShadow = false; town.add(floor);
  // casas em duas fileiras, com corredor no meio; a estação fica em z = -14
  const houses = [];
  const L = [[-4.6, 3.5, 0.9], [4.7, 3, -0.9], [-5, -0.4, 0.75], [5.1, -0.8, -0.75], [-5, -4.4, 0.6], [5, -4.8, -0.6], [-4.8, -8.4, 0.45], [4.8, -8.6, -0.45], [-8, 1.6, 0.9, 1.1], [8.1, 1, -0.9, 1.1], [-8.3, -2.8, 0.8, 1.3], [8.4, -3, -0.8, 1.3], [-8, -7, 0.6, 1.4], [8, -7.2, -0.6, 1.4], [-7.6, -12, 0.5, 1.5], [7.6, -12, -0.5, 1.5], [-11, -9.5, 0.6, 2.4], [11, -9.5, -0.6, 2.4], [-6.5, -17, 0.2, 1.8], [6.5, -17, -0.2, 1.8]];
  L.forEach(([hx, hz, ry, up], i) => {
    const sp = i === 4 ? { sign: 'PADARIA', w: 2.6, h: 2.7, color: 0xffe0a8, roof: 0xd8402c } : i === 5 ? { sign: 'IMOBILIÁRIA', w: 2.6, h: 2.7, color: 0xa8dcff, roof: 0x2a5ab0, signFg: '#1a4a9a' } : {};
    if (o.skip?.includes(i)) return;
    const h = casa(i, sp); at(h, hx, up ?? 0, hz, ry); if (up) town.add(cyl(2, 2.3, up, mat(0xe8948c, { r: 0.9, c: 0 }), [hx, up / 2, hz]));
    h.userData = { x: hx, y: up ?? 0, z: hz, ry, i }; houses.push(h); town.add(h);
  });
  const lamps = [[-3, 4.2], [3, 1.4], [-3, -2.6], [3, -6.6], [-3, -9.8], [3.2, -10.2]].map(([lx, lz]) => { const q = at(poste(), lx, 0, lz); town.add(q); return q; });
  // bandeirinhas
  const flags = G(); town.add(flags);
  for (const [z, y] of [[-1.5, 4.3], [-6.5, 4.4]]) for (let i = 0; i < 15; i++) { const u = i / 14; flags.add(mesh(new THREE.ConeGeometry(0.17, 0.34, 3), COR[i % 7], [lerp(-4.4, 4.4, u), y - Math.sin(u * Math.PI) * 0.8, z], [Math.PI, 0, 0], [1, 1, 0.15])); }
  // arco da entrada, com luz de fora e portões
  const stone = mat(0xf2d2b8, { r: 0.9, c: 0 }), arch = at(G(), 0, 0, ARCO); town.add(arch);
  for (let i = 0; i <= 12; i++) { const th = Math.PI * i / 12; arch.add(rbox(1.15, 1.2, 1.5, stone, [Math.cos(th) * 4.1, 3 + Math.sin(th) * 4.1, 0], [0, 0, th], 0.25)); }
  for (const s of [1, -1]) for (let i = 0; i < 3; i++) arch.add(rbox(1.25, 1.1, 1.5, stone, [s * 4.1, 0.5 + i * 1.02, 0], [0, 0, 0], 0.25));
  const fora = new THREE.Mesh(new THREE.CircleGeometry(4.3, 40), new THREE.MeshBasicMaterial({ color: 0xbfe6ff })); fora.position.set(0, 3, -1.4); const fora2 = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 3.2), fora.material); fora2.position.set(0, 1.5, -1.41); arch.add(fora, fora2);
  const doors = [1, -1].map(s => { const dr = at(G(), s * 3.55, 0, 0.9); for (let i = 0; i < 4; i++) { const px = 0.45 + i * 0.87, hh = 3 + Math.sqrt(Math.max(0, 3.5 ** 2 - (3.55 - px) ** 2)); dr.add(rbox(0.84, hh, 0.22, i % 2 ? 0x9a6232 : 0x8a5528, [-s * px, hh / 2, 0], [0, 0, 0], 0.05)); } for (const y of [1.2, 3.6]) dr.add(rbox(3.4, 0.28, 0.12, 0x4a4a55, [-s * 1.75, y, 0.16])); arch.add(dr); return dr; });
  const setDoors = k => doors.forEach((d, i) => { d.rotation.y = (i ? 1 : -1) * k * -1.75 * -1; });
  setDoors(1);
  // humor da luz
  const MO = { rosa: [0xfff0dc, 2.2, 0xffd6dc, 0xc87a80, 1.15, 0xffffff, 0.22, 0.75], frio: [0x9cc0ff, 1.3, 0x86a8e8, 0x3a4a80, 0.9, 0x7088d8, 0.1, 0.45], alerta: [0xff8a70, 1.7, 0xff9a88, 0x802a30, 0.95, 0xff8a80, 0.2, 0.5], sombra: [0x8a90c0, 0.7, 0x7a78a8, 0x40365a, 0.7, 0x7a70a8, 0.05, 0.35] };
  const cA = new THREE.Color(), cB = new THREE.Color();
  const mood = (m, n = m, k = 0) => { const A = MO[m], B = MO[n]; const mix = (t, i) => t.copy(cA.set(A[i]).lerp(cB.set(B[i]), k)); mix(key.color, 0); key.intensity = lerp(A[1], B[1], k); mix(hemi.color, 2); mix(hemi.groundColor, 3); hemi.intensity = lerp(A[4], B[4], k); mix(domeM.color, 5); domeM.emissiveIntensity = lerp(A[6], B[6], k); scene.environmentIntensity = lerp(A[7], B[7], k); rim.intensity = 0.7; };
  mood('rosa');
  const gente = [];
  const add = (p2, gx, gz, ry = 0) => { at(p2.root, gx, 0, gz, ry); town.add(p2.root); gente.push(p2); return p2; };
  return { scene, town, houses, lamps, arch, doors, setDoors, fora, mood, add, gente, dome,
    // terremoto: k = força
    treme(t, k) { houses.forEach((h, i) => { const u = h.userData, f = t * 17 + i * 1.9; h.position.set(u.x + 0.09 * k * Math.sin(f * 1.3), u.y + 0.38 * k * Math.abs(Math.sin(f * 0.62)), u.z); h.rotation.set(0.07 * k * Math.sin(f * 0.9), u.ry, 0.13 * k * Math.sin(f * 0.62 + 1)); h.scale.set(1 + 0.05 * k * Math.sin(f * 1.24), 1 - 0.09 * k * Math.sin(f * 1.24), 1); }); lamps.forEach((l, i) => { l.rotation.z = 0.2 * k * Math.sin(t * 19 + i); }); flags.position.y = 0.2 * k * Math.sin(t * 21); },
    // arrastão: tudo escorrega para um lado
    escorrega(t, k) { houses.forEach((h, i) => { const u = h.userData; h.position.set(u.x, u.y + 0.3 * k * Math.abs(Math.sin(t * 13 + i)), u.z + k * (1.6 + (i % 3) * 0.9)); h.rotation.set(0.3 * k + 0.1 * k * Math.sin(t * 15 + i), u.ry, 0.16 * k * Math.sin(t * 11 + i)); }); lamps.forEach((l, i) => { l.rotation.x = 0.5 * k + 0.1 * Math.sin(t * 16 + i) * k; }); },
  };
}

// focinhão encostado na entrada
export function focinho(fur = 0x6a6a74) {
  const g = G(), sk = mat(0x17131a, { r: 0.2, c: 1 }); const n = ball(3.1, sk, [0, 3.2, 0], [1.12, 0.92, 0.55], 56);
  const nos = [1, -1].map(s => { const q = ball(0.75, mat(0x020203, { r: 0.9, c: 0 }), [s * 1.35, 3.25, 1.42], [1, 0.8, 0.5]); q.rotation.z = s * -0.4; g.add(q); return q; });
  g.add(n, ball(4.2, mat(fur, { r: 0.95, c: 0 }), [0, 2.6, -2.1], [1.1, 0.95, 0.5], 48), rbox(0.09, 1.7, 0.2, 0x050506, [0, 1.35, 1.35], [0.35, 0, 0]));
  for (const [x, y, s] of [[-0.9, 5.0, 0.4], [1.5, 4.7, 0.22], [0.2, 5.3, 0.16]]) g.add(ball(s, mat(0xffffff, { e: 0xffffff, ei: 0.5, op: 0.75 }), [x, y, 1.12 - (y - 4.4) * 0.35], [1.6, 0.6, 0.3]));
  return { g, flare(k) { nos.forEach(q => q.scale.set(1 + 0.45 * k, 0.8 + 0.5 * k, 0.5)); n.scale.set(1.12 + 0.05 * k, 0.92 - 0.03 * k, 0.55); } };
}

// ---------- trem, alto-falante, rádio, torre ----------
export function trem() {
  const g = G(), wheels = [], pass = [];
  const rod = (x, c = 0x2a2a34) => { for (const z of [0.62, -0.62]) { const w = G(cyl(0.3, 0.3, 0.12, c, [0, 0, 0], [Math.PI / 2, 0, 0]), rbox(0.44, 0.07, 0.15, 0xf6c928)); w.position.set(x, 0.3, z); g.add(w); wheels.push(w); } };
  g.add(rbox(2.3, 0.3, 1.3, 0x2a2a34, [0, 0.55, 0]), cyl(0.52, 0.52, 1.5, 0xe03a34, [0.35, 1.2, 0], [0, 0, Math.PI / 2]), rbox(0.95, 1.5, 1.3, 0xe03a34, [-0.75, 1.4, 0], [0, 0, 0], 0.12), rbox(1.15, 0.14, 1.5, 0xf6c928, [-0.75, 2.2, 0]), cyl(0.26, 0.16, 0.6, 0x2a2a34, [0.75, 1.9, 0]), cyl(0.54, 0.54, 0.12, 0xf6c928, [1.1, 1.2, 0], [0, 0, Math.PI / 2]), ball(0.16, mat(0xfff0b0, { e: 0xffe080, ei: 2 }), [1.2, 1.35, 0]), rbox(0.5, 0.5, 0.06, mat(0xbfe6ff, { r: 0.1 }), [-0.75, 1.7, 0.65]));
  rod(0.7); rod(0); rod(-0.75);
  const cs = [0x2a8ad0, 0x37a86a];
  for (let k = 0; k < 2; k++) {
    const x = -2.75 - k * 2.75; g.add(rbox(2.4, 0.26, 1.3, 0x2a2a34, [x, 0.55, 0]), rbox(2.4, 0.75, 1.3, cs[k], [x, 1.02, 0], [0, 0, 0], 0.1), rbox(2.55, 0.14, 1.5, 0xfff3d0, [x, 2.35, 0]));
    for (const px of [-1.1, 0, 1.1]) for (const pz of [0.58, -0.58]) g.add(rbox(0.12, 1.0, 0.12, 0xfff3d0, [x + px, 1.85, pz]));
    for (const px of [-0.55, 0.55]) { const f = pulga({ hat: true, color: [0xa04a2c, 0x7a4a9a, 0xc86a2a, 0x8a3a3a][pass.length % 4] }); f.root.position.set(x + px, 0.95, 0.15); g.add(f.root); pass.push(f); }
    rod(x - 0.7); rod(x + 0.7); g.add(rbox(0.5, 0.1, 0.2, 0x2a2a34, [x + 1.38, 0.5, 0]));
  }
  const smoke = [0, 1, 2, 3, 4, 5].map(() => { const b = ball(0.3, mat(0xffffff, { r: 1, c: 0, op: 0.85 })); b.castShadow = false; g.add(b); return b; });
  return { g, pass, roda(x) { wheels.forEach(w => { w.rotation.z = -x / 0.3; }); }, fumaca(t, dir = -1) { smoke.forEach((b, i) => { const u = (t * 1.1 + i / 6) % 1; b.position.set(0.75 + dir * u * 1.6, 2.3 + u * 1.9, 0); b.scale.setScalar(0.4 + u * 1.3); b.visible = u < 0.92; }); } };
}
export function trilhos(len = 24) { const g = G(); for (const z of [0.6, -0.6]) g.add(rbox(len, 0.08, 0.1, mat(0x9a9aa8, { m: 0.8, r: 0.3 }), [0, 0.06, z])); for (let i = 0; i < len / 0.7; i++) g.add(rbox(0.22, 0.06, 1.7, 0x7a4a26, [-len / 2 + i * 0.7, 0.03, 0])); return g; }
export function altoFalante() { const g = G(); g.add(cyl(0.1, 0.1, 3, 0x2f4a44, [0, -1.5, -0.2])); for (const s of [1, -1]) { const h = G(cyl(0.62, 0.14, 0.9, 0xd8dce4, [0, 0, 0], [Math.PI / 2, 0, 0]), cyl(0.56, 0.1, 0.8, 0x3a3e4a, [0, 0, 0.07], [Math.PI / 2, 0, 0]), ball(0.17, 0xe03a34, [0, 0, 0.32])); h.position.set(s * 0.62, 0, 0); h.rotation.y = s * 0.35; g.add(h); } return g; }
export function radio() {
  const g = G(rbox(2.6, 1.6, 0.8, 0xc8452e, [0, 0.8, 0], [0, 0, 0], 0.2), rbox(2.3, 1.3, 0.1, 0xffe0a8, [0, 0.8, 0.37], [0, 0, 0], 0.08)); const sp = cyl(0.46, 0.46, 0.08, 0x3a2418, [-0.6, 0.8, 0.44], [Math.PI / 2, 0, 0]); g.add(sp);
  for (let i = 0; i < 4; i++) g.add(mesh(new THREE.TorusGeometry(0.1 + i * 0.1, 0.018, 8, 28), 0x8a6a4a, [-0.6, 0.8, 0.49]));
  g.add(rbox(0.95, 0.3, 0.06, mat(0xfff3d0, { e: 0xffd070, ei: 0.7 }), [0.55, 1.1, 0.43]), rbox(0.03, 0.26, 0.05, 0xe03a34, [0.65, 1.1, 0.47]), cyl(0.15, 0.15, 0.12, 0x3a2418, [0.3, 0.55, 0.45], [Math.PI / 2, 0, 0]), cyl(0.15, 0.15, 0.12, 0x3a2418, [0.8, 0.55, 0.45], [Math.PI / 2, 0, 0]), cyl(0.02, 0.02, 1.7, mat(0xc8ccd4, { m: 1, r: 0.2 }), [1.35, 2.2, -0.1], [0, 0, -0.45]));
  return { g, sp };
}
export function torre() {   // termômetro digital visto como um arranha-céu que desce: ponta em y = 0
  const g = G(), aco = mat(0xd4d8e2, { m: 1, r: 0.2, c: 1 }), br = mat(0xf4f6fa, { r: 0.35, c: 0.8 });
  g.add(cyl(0.66, 0.42, 0.5, aco, [0, 0.25, 0], [0, 0, 0], 48), cyl(0.66, 0.66, 2.5, aco, [0, 1.75, 0], [0, 0, 0], 48), cyl(0.7, 0.7, 0.14, 0x3a8ae0, [0, 1.15, 0], [0, 0, 0], 48), cyl(0.7, 0.7, 0.14, 0x3a8ae0, [0, 1.95, 0], [0, 0, 0], 48), ball(0.12, mat(0xff3a2a, { e: 0xff2010, ei: 2 }), [0, 0.62, 0.62]), at(sign('°C', 0.62, 0.5, { bg: '#ffffff', fg: '#d8262c', frame: 0x3a8ae0, glow: 0.4 }), 0, 1.55, 0.68), cyl(1.35, 0.7, 1.1, br, [0, 3.5, 0], [0, 0, 0], 48), cyl(1.35, 1.35, 22, br, [0, 15, 0], [0, 0, 0], 48));
  for (const y of [4.15, 8.1]) g.add(mesh(new THREE.TorusGeometry(1.36, 0.07, 10, 48), mat(0x3a8ae0), [0, y, 0], [Math.PI / 2, 0, 0]));
  const tex = textTex('--,-', 2.5, 1.5, { bg: '#b8d8a8', fg: '#16281a' });
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.5), new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.55, roughness: 0.3 })); lcd.position.set(0, 6.1, 1.52);
  g.add(rbox(2.9, 1.9, 0.5, 0x3a4456, [0, 6.1, 1.24], [0, 0, 0], 0.18), lcd);
  return { g, lcd, mostra: s => tex.userData.set(s) };
}

// ---------- partículas ----------
export function confete(n = 160, seed = 3, [w, h, d] = [9, 8, 9]) {
  const r = rng(seed), g = G(), P = [];
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.2), mat(COR[i % 7], { side: THREE.DoubleSide, r: 0.5 })); g.add(m); P.push([(r() - 0.5) * w, r() * h, (r() - 0.5) * d, 1.4 + r() * 1.6, r() * 6]); }
  g.userData.up = t => g.children.forEach((m, i) => { const [x, y, z, v, f] = P[i]; m.position.set(x + 0.3 * Math.sin(t * 2 + f), ((y - v * t) % h + h) % h, z); m.rotation.set(t * 4 + f, t * 3 + f, 0); });
  return g;
}
export function poeira(n = 26, seed = 2, c = 0xf2d8c8) {
  const r = rng(seed), g = G(), m = new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: 0.5, roughness: 1, depthWrite: false }), P = [];
  for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), m); g.add(b); P.push([r() * 6.28, 0.6 + r() * 2.6, r() * 1.2, 0.5 + r()]); }
  g.userData.up = (u, k = 1) => { m.opacity = 0.55 * clamp(1 - u); g.visible = u >= 0 && u < 1; const e = 1 - (1 - clamp(u)) ** 3; g.children.forEach((b, i) => { const [a, d, y, s] = P[i]; b.position.set(Math.cos(a) * d * (0.4 + e) * k, y * (0.3 + e) * k, Math.sin(a) * d * (0.4 + e) * k); b.scale.setScalar(s * (0.35 + e) * k); }); };
  return g;
}
export function vento(n = 30, seed = 4) {   // riscos de vento indo para -z
  const r = rng(seed), g = G(), P = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 2.6), mat(0xffffff, { op: 0.6, e: 0xffffff, ei: 0.5 })); g.add(m); P.push([(r() - 0.5) * 8, 0.3 + r() * 6, r() * 26, 24 + r() * 14]); }
  g.userData.up = t => g.children.forEach((m, i) => { const [x, y, z, v] = P[i], q = ((z + v * t) % 26) / 26; m.position.set(x * (1 - 0.7 * q), lerp(y, 3.2, q * 0.8), 6 - q * 26); });
  return g;
}
export const gota = (s = 1) => { const m = mat(0x58b8f4, { r: 0.05, c: 1, e: 0x1a6ab0, ei: 0.35 }); const g = G(ball(0.5, m, [0, 0, 0], [1, 1, 1], 36), cone(0.43, 0.95, m, [0, 0.62, 0]), ball(0.12, mat(0xffffff, { e: 0xffffff, ei: 1 }), [-0.18, 0.12, 0.4], [1, 1.5, 0.5])); g.scale.setScalar(s); return g; };
export const pao = () => { const g = G(caps(0.14, 0.5, 0xd89040, [0, 0, 0], [0, 0, Math.PI / 2])); for (const x of [-0.18, 0, 0.18]) g.add(rbox(0.05, 0.03, 0.2, 0xf2c888, [x, 0.13, 0], [0, 0.5, 0])); return g; };
export const mala = c => G(rbox(0.6, 0.45, 0.22, c), rbox(0.61, 0.06, 0.23, 0xf6c928));

// ---------- rua do Torresmo (câmera em +x olhando para -x) ----------
export function rua(makeStage, o = {}) {
  const scene = makeStage({ shadowSize: o.shadow ?? 6, sunDir: [6, 8, 3], sun: 2.6 }); const g = G(); scene.add(g); scene.userData.ground.visible = false;
  g.add(mesh(new THREE.PlaneGeometry(60, 60), mat(0x5a5e68, { r: 0.95, c: 0 }), [0, -0.12, 0], [-Math.PI / 2, 0, 0]), rbox(6.4, 0.24, 50, mat(0xd8d2c6, { r: 0.95, c: 0 }), [0, -0.12, 0]), rbox(0.3, 0.27, 50, 0xb0aa9e, [3.2, -0.12, 0]));
  for (let i = -16; i < 17; i++) g.add(rbox(6.0, 0.01, 0.03, 0xa8a296, [0, 0.003, i * 1.5]));
  const cs = [0xffc85a, 0x5ac0b8, 0xf28a6a, 0x8ab4f0, 0xf4a8c0, 0xa8d878];
  for (let i = -4; i < 5; i++) { const c = cs[(i + 8) % 6], z = i * 4.4, h = 5 + (i & 1) * 0.8; g.add(rbox(2, h, 4.3, mat(c, { r: 0.9, c: 0 }), [-4.4, h / 2, z], [0, 0, 0], 0.05), rbox(0.1, 2.4, 1.1, 0x5a3a8a, [-3.38, 1.2, z - 1]), rbox(0.1, 1.2, 1.3, 0xffffff, [-3.39, 1.9, z + 0.9]), rbox(0.1, 1.0, 1.1, 0x4a80a8, [-3.35, 1.9, z + 0.9]), rbox(0.5, 0.2, 4.4, 0xb85a3a, [-3.4, h, z])); }
  return { scene, g };
}
export const lixo = () => { const g = G(); for (const [x, z, s] of [[0, 0, 0.5], [0.35, 0.6, 0.4], [-0.1, -0.6, 0.38]]) g.add(ball(s, mat(0x22242c, { r: 0.35, c: 0.6 }), [x, s * 0.8, z], [1, 0.9, 1]), cone(s * 0.3, s * 0.5, 0x22242c, [x, s * 1.75, z], [Math.PI, 0, 0])); return g; };
export function tapete() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#c8262c'; x.fillRect(0, 0, 512, 256);
  x.strokeStyle = '#f6c928'; x.lineWidth = 16; x.strokeRect(20, 20, 472, 216); x.strokeStyle = '#1f6a7a'; x.lineWidth = 9; x.strokeRect(44, 44, 424, 168);
  for (let i = 0; i < 5; i++) { x.save(); x.translate(96 + i * 80, 128); x.rotate(Math.PI / 4); x.fillStyle = i % 2 ? '#f6c928' : '#fff3d0'; x.fillRect(-32, -32, 64, 64); x.fillStyle = '#1f6a7a'; x.fillRect(-15, -15, 30, 30); x.restore(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const g = G(rbox(2.2, 0.06, 4.6, 0xa01c22, [0, 0.03, 0], [0, 0, 0], 0.03)); const p = mesh(new THREE.PlaneGeometry(4.6, 2.2), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }), [0, 0.066, 0], [-Math.PI / 2, 0, Math.PI / 2]); p.castShadow = false; g.add(p);
  for (const s of [1, -1]) for (let i = 0; i < 14; i++) g.add(caps(0.022, 0.2, 0xfff3d0, [-1 + i * 0.154, 0.03, s * 2.42], [Math.PI / 2, 0, 0]));
  return g;
}
export const seta = () => { const m = mat(0xff2a1e, { e: 0xff1a10, ei: 0.5 }); return G(cyl(0.12, 0.12, 0.9, m, [0, 0.95, 0]), cone(0.32, 0.55, m, [0, 0.27, 0], [Math.PI, 0, 0])); };
