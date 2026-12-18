// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-114819-74df
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cenario de Boston 1919
// Assunto            : Rua, predios, tanque rebitado, onda de melado deformavel, trilho elevado, carroca, casa, relogio, termometro e poses
// Origem             : solicitacao do usuario
// Motivo             : O motor nao tinha cenario de cidade nem liquido; o video precisa deles
// Criado em          : 2026-12-18 11:31:47
// Ultima modificacao : 2026-12-18 11:40:38
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Peças do vídeo do melado (Boston, 1919): rua, tanque, onda, trilho elevado, carroça, casa, relógio, termômetro.
import * as THREE from 'three';
import { rng } from './textures.js';
import { makeHuman } from './human.js';

const shadow = o => { o.traverse(c => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } }); return o; };
const box = (w, h, d, mat, p = [0, 0, 0], r = [0, 0, 0]) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(...p); m.rotation.set(...r); return m;
};
const std = (color, roughness = 0.8, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });

function cv(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const memo = new Map();
const once = (k, f) => { if (!memo.has(k)) memo.set(k, f()); return memo.get(k); };
function speckle(g, w, h, n, a, seed) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${a * r()})`; g.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 4); }
}

// ---------- texturas ----------
const FACADES = { red: ['#8e3b2a', '#a5492f', '#7a3122'], tan: ['#b08a5e', '#c39d6e', '#9c7650'], grey: ['#7d7a74', '#8f8b84', '#6c6964'] };
export function facadeTex(kind = 'red') {
  return once('fac' + kind, () => cv(256, 224, (g, w, h) => {             // um módulo de 4 m x 3,5 m: tijolos + 1 janela
    const [a, b, c] = FACADES[kind];
    g.fillStyle = '#4a4540'; g.fillRect(0, 0, w, h);
    const r = rng(kind.length * 7);
    for (let y = 0; y < h; y += 8) for (let x = (y / 8) % 2 ? -10 : 0; x < w; x += 20) { g.fillStyle = [a, b, c][Math.floor(r() * 3)]; g.fillRect(x + 1, y + 1, 18, 6); }
    g.fillStyle = '#e8e0d0'; g.fillRect(84, 50, 88, 128);                    // moldura
    g.fillStyle = '#1d2430'; g.fillRect(92, 58, 72, 112);                    // vidro
    g.fillStyle = '#e8e0d0'; g.fillRect(126, 58, 4, 112); g.fillRect(92, 112, 72, 4);
    g.fillStyle = 'rgba(150,180,220,.25)'; g.fillRect(96, 62, 26, 46);       // reflexo
    g.fillStyle = '#d8cfbd'; g.fillRect(78, 176, 100, 8);                    // peitoril
  }));
}
export function cobbleTex() {
  return once('cobble', () => cv(256, 256, (g, w, h) => {
    g.fillStyle = '#3c3a38'; g.fillRect(0, 0, w, h);
    const r = rng(11);
    for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 ? -12 : 0; x < w; x += 24) {
      const v = 95 + r() * 45; g.fillStyle = `rgb(${v},${v * 0.96},${v * 0.9})`;
      g.beginPath(); g.roundRect(x + 2, y + 2, 20, 12, 4); g.fill();
    }
  }));
}
// chapa do tanque: 2 m x 1,5 m com fileiras de rebites nas bordas
export function plateTex(kind = 'steel') {
  return once('plate' + kind, () => cv(256, 192, (g, w, h) => {
    g.fillStyle = kind === 'steel' ? '#8d9196' : '#5e3a1f'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 500, 0.12, 5);
    g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h);
    for (let x = 8; x < w; x += 16) for (const y of [9, h - 7]) dot(g, x, y);
    for (let y = 24; y < h - 12; y += 16) for (const x of [9, w - 7]) dot(g, x, y);
    function dot(g, x, y) { g.fillStyle = 'rgba(0,0,0,.5)'; g.beginPath(); g.arc(x + 1, y + 1, 4, 0, 7); g.fill(); g.fillStyle = kind === 'steel' ? '#b9bdc2' : '#8a5a33'; g.beginPath(); g.arc(x, y, 3.4, 0, 7); g.fill(); }
  }));
}
// escorridos de melado (transparente) para pôr por cima da chapa
export function leakTex() {
  return once('leak', () => cv(512, 512, (g, w, h) => {
    const r = rng(3);
    for (let i = 0; i < 26; i++) {
      const x = r() * w, y0 = r() * h * 0.6, len = 80 + r() * 300, wd = 3 + r() * 7;
      const gr = g.createLinearGradient(0, y0, 0, y0 + len);
      gr.addColorStop(0, 'rgba(40,16,4,.95)'); gr.addColorStop(0.8, 'rgba(60,24,6,.85)'); gr.addColorStop(1, 'rgba(60,24,6,0)');
      g.fillStyle = gr; g.beginPath(); g.roundRect(x, y0, wd, len, wd / 2); g.fill();
      g.fillStyle = 'rgba(40,16,4,.95)'; g.beginPath(); g.arc(x + wd / 2, y0 + len * 0.82, wd * 0.9, 0, 7); g.fill();
    }
  }));
}

// ---------- materiais ----------
// reflexo quente e fraco: com o reflexo forte do céu o melado parecia cinza
const SYRUP = { roughness: 0.22, metalness: 0, clearcoat: 0, envMapIntensity: 0.4, specularColor: new THREE.Color(0xffb070), specularIntensity: 0.9 };
export const MOL = () => once('molMat', () => new THREE.MeshPhysicalMaterial({
  vertexColors: true, ...SYRUP, side: THREE.DoubleSide,
}));
export const MOLSOLID = () => once('molSolid', () => new THREE.MeshPhysicalMaterial({ color: 0x3a1404, ...SYRUP }));

// ---------- palco da cidade: chão próprio, sombra grande ----------
export function cityStage(makeStage, { size = 30, sunDir = [-4, 7, 3], sun = 2.4, center = [0, 0, 0] } = {}) {
  const scene = makeStage({ shadowSize: size, sunDir, sun });
  scene.children.filter(o => o.material && o.material.isShadowMaterial).forEach(o => scene.remove(o));
  const key = scene.userData.key;
  key.position.set(...sunDir).normalize().multiplyScalar(80).add(new THREE.Vector3(...center));
  key.target.position.set(...center);
  const c = key.shadow.camera; c.left = c.bottom = -size; c.right = c.top = size; c.near = 1; c.far = 200; c.updateProjectionMatrix();
  key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0006;
  return scene;
}
export function night(scene, { moon = 0.5 } = {}) {
  const u = scene.userData.sky.material.uniforms;
  u.top.value.set(0x03060f); u.mid.value.set(0x0a1430); u.horizon.value.set(0x1c2a50); u.floorC.value.set(0x0a1020);
  scene.environmentIntensity = 0.25;
  scene.userData.key.color.set(0x9fb6ff); scene.userData.key.intensity = moon;
  scene.traverse(o => { if (o.isHemisphereLight) { o.intensity = 0.18; o.color.set(0x6a80c0); } });
}

// ---------- prédios e rua ----------
export function building(w, h, d, kind = 'red') {
  const g = new THREE.Group();
  const t = facadeTex(kind).clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, Math.round(w / 4)), Math.max(1, Math.round(h / 3.5)));
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), std(0xffffff, 0.85, { map: t }));
  m.position.y = h / 2; g.add(m);
  g.add(box(w + 0.5, 0.45, d + 0.5, std(0x3b342e, 0.7), [0, h + 0.1, 0]));     // cornija
  g.add(box(w + 0.1, 1.0, d + 0.1, std(0x2e2824, 0.8), [0, 0.5, 0]));          // base escura
  return shadow(g);
}
// rua ao longo de z (de z0 a z1), prédios dos dois lados. Devolve { group, buildings }
export function street({ z0 = -60, z1 = 20, width = 12, seed = 1, snow = true, skip = () => false } = {}) {
  const g = new THREE.Group(), r = rng(seed), list = [];
  const ct = cobbleTex().clone(); ct.needsUpdate = true; ct.repeat.set(width / 2.4, (z1 - z0) / 2.4);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(width, z1 - z0), std(0xffffff, 0.9, { map: ct }));
  road.rotation.x = -Math.PI / 2; road.position.set(0, 0, (z0 + z1) / 2); road.receiveShadow = true; g.add(road);
  const far = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), std(0x4a4744, 0.95)); far.rotation.x = -Math.PI / 2; far.position.y = -0.02; far.receiveShadow = true; g.add(far);
  for (const s of [-1, 1]) {
    g.add(box(2.4, 0.16, z1 - z0, std(0x8c8780, 0.9), [s * (width / 2 + 1.2), 0.08, (z0 + z1) / 2]));
    for (let z = z0; z < z1;) {
      const w = 7 + r() * 7, h = 8 + r() * 10, kind = ['red', 'tan', 'grey', 'red'][Math.floor(r() * 4)];
      if (!skip(s, z + w / 2)) {
        const b = building(w, h, 9, kind); b.rotation.y = s * Math.PI / 2; b.position.set(s * (width / 2 + 2.4 + 4.5), 0, z + w / 2); g.add(b); list.push(b);
      }
      z += w + 0.2;
    }
    if (snow) for (let z = z0; z < z1; z += 1.6 + r() * 2) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8), std(0xeef2f8, 0.6));
      m.scale.set(0.8 + r(), 0.35 + r() * 0.3, 0.9 + r()); m.position.set(s * (width / 2 + 0.2 + r() * 0.5), 0.1, z); m.receiveShadow = true; g.add(m);
    }
  }
  return { group: g, buildings: list };
}

// ---------- tanque (50 pés de altura, 90 de diâmetro) ----------
export const TANK_R = 13.7, TANK_H = 15.2;
export function tank({ brown = true, leaks = true } = {}) {
  const g = new THREE.Group();
  const t = plateTex(brown ? 'brown' : 'steel').clone(); t.needsUpdate = true; t.repeat.set(43, 10);
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(TANK_R, TANK_R, TANK_H, 96, 1, true), new THREE.MeshPhysicalMaterial({ map: t, metalness: brown ? 0.2 : 0.8, roughness: 0.5, clearcoat: 0.3, side: THREE.DoubleSide }));
  wall.position.y = TANK_H / 2; g.add(wall);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(TANK_R + 0.2, 2.2, 96, 1), std(brown ? 0x4e2f18 : 0x7c8086, 0.6, { metalness: 0.3 }));
  roof.position.y = TANK_H + 1.1; g.add(roof);
  if (leaks) {
    const lt = leakTex().clone(); lt.needsUpdate = true; lt.repeat.set(8, 1);
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(TANK_R + 0.03, TANK_R + 0.03, TANK_H, 96, 1, true),
      new THREE.MeshPhysicalMaterial({ map: lt, transparent: true, depthWrite: false, roughness: 0.1, clearcoat: 1, opacity: brown ? 0.5 : 0.7 }));
    shell.position.y = TANK_H / 2; g.add(shell); g.userData.leaks = shell;
  }
  g.userData.wall = wall; g.userData.roof = roof;
  return shadow(g);
}

// ---------- onda de melado: malha que se deforma ----------
// perfil da onda: u = distância à frente (u>0 à frente da onda, u<0 atrás)
export function waveH(u, H) {
  if (u > 0.55 * H) return 0;
  if (u > 0) return H * Math.sqrt(1 - (u / (0.55 * H)) ** 2) + 0.14 * H * Math.exp(-(((u - 0.1 * H) / (0.18 * H)) ** 2));
  return H * (0.45 + 0.55 * Math.exp(u / (1.4 * H))) + 0.14 * H * Math.exp(-(((u - 0.1 * H) / (0.18 * H)) ** 2));
}
export function molassesSheet(w, d, sx = 140, sz = 220) {
  const geo = new THREE.PlaneGeometry(w, d, sx, sz); geo.rotateX(-Math.PI / 2);
  const n = geo.attributes.position.count;
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  const m = new THREE.Mesh(geo, MOL()); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
  const pos = geo.attributes.position, col = geo.attributes.color;
  const amber = new THREE.Color(0xc0601a), dark = new THREE.Color(0x3a1404), tmp = new THREE.Color();
  // hf(xMundo, zMundo) -> altura; partes sem melado ficam escondidas sob o chão
  m.shape = (hf, { thin = 0.5 } = {}) => {
    m.updateMatrixWorld(true);
    const ox = m.position.x, oz = m.position.z;
    for (let i = 0; i < n; i++) {
      const h = hf(pos.getX(i) + ox, pos.getZ(i) + oz);
      pos.setY(i, h > 0.004 ? h : -0.3);
      tmp.copy(amber).lerp(dark, Math.min(1, h / thin)); col.setXYZ(i, tmp.r, tmp.g, tmp.b);
    }
    pos.needsUpdate = true; col.needsUpdate = true; geo.computeVertexNormals();
  };
  return m;
}
export const ripple = (x, z, t, a = 1) => a * (0.05 * Math.sin(x * 0.9 + t * 2.1) * Math.sin(z * 0.7 - t * 1.7) + 0.03 * Math.sin(x * 2.3 - z * 1.9 + t * 3.1));

// ---------- trilho elevado (Atlantic Avenue) ----------
export function elevated({ z0 = -40, z1 = 10, x = 0, y = 6.5, span = 8 } = {}) {
  const g = new THREE.Group(), M = std(0x2b3a30, 0.55, { metalness: 0.6 }), cols = [];
  for (let z = z0; z <= z1; z += span) for (const s of [-1, 1]) {
    const c = new THREE.Group(); c.position.set(x + s * 3.2, 0, z);
    c.add(box(0.45, y, 0.45, M, [0, y / 2, 0])); g.add(c); cols.push(c);
  }
  // vigas: geometria com muitos segmentos para poder entortar
  const girders = [];
  for (const s of [-1, 1]) {
    const geo = new THREE.BoxGeometry(0.5, 1.0, z1 - z0, 1, 1, 80); geo.translate(0, 0, (z0 + z1) / 2);
    const gm = new THREE.Mesh(geo, M); gm.position.set(x + s * 3.2, y + 0.5, 0); g.add(gm);
    gm.userData.base = Float32Array.from(geo.attributes.position.array); girders.push(gm);
  }
  for (let z = z0; z <= z1; z += span) g.add(box(7, 0.5, 0.5, M, [x, y + 0.25, z]));
  const deck = new THREE.Mesh(new THREE.BoxGeometry(7, 0.25, z1 - z0, 1, 1, 80), std(0x3a2a1e, 0.8)); deck.geometry.translate(0, 0, (z0 + z1) / 2);
  deck.position.set(x, y + 1.1, 0); deck.userData.base = Float32Array.from(deck.geometry.attributes.position.array); g.add(deck); girders.push(deck);
  // entorta: deslocamento (dx, dy) em função de z
  g.bend = (f) => {
    for (const gm of girders) {
      const p = gm.geometry.attributes.position, b = gm.userData.base;
      for (let i = 0; i < p.count; i++) { const [dx, dy] = f(b[i * 3 + 2]); p.setXYZ(i, b[i * 3] + dx, b[i * 3 + 1] + dy, b[i * 3 + 2]); }
      p.needsUpdate = true; gm.geometry.computeVertexNormals();
    }
  };
  g.cols = cols;
  return shadow(g);
}

// ---------- carroça ----------
export function wagon() {
  const g = new THREE.Group(), W = std(0x6a4426, 0.8), D = std(0x2a1c12, 0.7), R = std(0x9a2a1e, 0.6);
  g.add(box(1.6, 0.5, 3.2, W, [0, 0.95, 0])); g.add(box(1.7, 0.12, 3.3, D, [0, 0.72, 0]));
  g.add(box(1.5, 0.05, 3.0, R, [0, 1.21, 0]));
  for (let i = 0; i < 4; i++) g.add(box(0.5, 0.45, 0.6, std([0x8a6a3a, 0x7a5a2a][i % 2], 0.8), [-0.35 + (i % 2) * 0.7, 1.45, -0.9 + i * 0.6]));   // sacos
  for (const [x, z] of [[-0.9, 1.0], [0.9, 1.0], [-0.9, -1.0], [0.9, -1.0]]) {
    const wh = new THREE.Group(); wh.position.set(x, 0.55, z);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 8, 24), D); rim.rotation.y = Math.PI / 2; wh.add(rim);
    for (let k = 0; k < 6; k++) { const s = box(0.04, 0.95, 0.04, D); s.rotation.x = k * Math.PI / 6; wh.add(s); }
    g.add(wh);
  }
  for (const s of [-1, 1]) g.add(box(0.08, 0.08, 2.2, D, [s * 0.5, 0.8, 2.6]));
  return shadow(g);
}

// ---------- casa de madeira ----------
export function woodHouse(color = 0x6f8a7a) {
  const g = new THREE.Group();
  const t = cv(128, 128, (c, w, h) => { c.fillStyle = '#' + color.toString(16).padStart(6, '0'); c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < h; y += 12) c.fillRect(0, y, w, 2); });
  t.repeat.set(2, 3);
  g.add(box(6, 5, 7, std(0xffffff, 0.85, { map: t }), [0, 2.5, 0]));
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 4.4, 3, 4, 1), std(0x3a2a26, 0.8)); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 1.25); roof.position.y = 6.5; g.add(roof);
  for (const [x, y] of [[-1.5, 3.4], [1.5, 3.4], [-1.5, 1.4]]) g.add(box(1.1, 1.3, 0.1, std(0x1d2430, 0.3), [x, y, 3.52]));
  g.add(box(1.1, 2.1, 0.1, std(0x4a2a1a, 0.7), [1.5, 1.05, 3.52]));
  g.add(box(6.4, 0.6, 7.4, std(0x6a6560, 0.9), [0, 0.3, 0]));
  return shadow(g);
}

// ---------- relógio de rua ----------
export function streetClock() {
  const g = new THREE.Group(), P = std(0x1f3a2a, 0.4, { metalness: 0.6 });
  g.add(box(0.22, 4.2, 0.22, P, [0, 2.1, 0]));
  const head = new THREE.Group(); head.position.y = 4.7; g.add(head);
  const rimM = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.25, 48), P); rimM.rotation.x = Math.PI / 2; head.add(rimM);
  const face = cv(256, 256, (c, w) => {
    c.fillStyle = '#f4efe2'; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill();
    c.fillStyle = '#1a1a1a'; c.font = '700 34px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, i) => { const a = i * Math.PI / 6; c.fillText(s, 128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96); });
  });
  const fm = new THREE.Mesh(new THREE.CircleGeometry(0.55, 48), std(0xffffff, 0.5, { map: face })); fm.position.z = 0.13; head.add(fm);
  const H = std(0x111111, 0.4);
  const hour = new THREE.Group(), min = new THREE.Group(); hour.position.z = min.position.z = 0.14; head.add(hour, min);
  hour.add(box(0.05, 0.3, 0.01, H, [0, 0.13, 0])); min.add(box(0.035, 0.46, 0.01, H, [0, 0.21, 0.005]));
  g.setTime = (hh, mm) => { min.rotation.z = -mm / 60 * Math.PI * 2; hour.rotation.z = -((hh % 12) + mm / 60) / 12 * Math.PI * 2; };
  g.head = head;
  return shadow(g);
}

// ---------- termômetro de parede (Fahrenheit, como em Boston) ----------
export function thermometer() {
  const g = new THREE.Group();
  const t = cv(128, 512, (c, w, h) => {
    c.fillStyle = '#e9e2cf'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#222'; c.font = '700 26px sans-serif'; c.textAlign = 'right'; c.textBaseline = 'middle';
    for (let f = -10; f <= 60; f += 5) { const y = 440 - (f + 10) * 5.4; c.fillRect(70, y - 1, f % 10 ? 10 : 18, 2); if (f % 10 === 0) c.fillText(f + '°', 62, y); }
    c.font = '900 30px sans-serif'; c.textAlign = 'center'; c.fillText('°F', 64, 490);
  });
  g.add(box(0.34, 1.4, 0.04, std(0xffffff, 0.6, { map: t })));
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.1, 16), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.5 }));
  glass.position.set(0.05, 0.05, 0.05); g.add(glass);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), std(0xd21c10, 0.3, { emissive: 0x500000 })); bulb.position.set(0.05, -0.52, 0.05); g.add(bulb);
  const red = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 12), std(0xd21c10, 0.3, { emissive: 0x500000 }));
  g.add(red);
  // nível em °F: a escala vai de -10 (y -0.42) a 60 (y 0.52)
  g.setF = (f) => { const top = -0.42 + (f + 10) / 70 * 0.94, bot = -0.5; red.scale.y = top - bot; red.position.set(0.05, (top + bot) / 2, 0.05); };
  g.setF(0);
  return g;
}

// ---------- pessoas de 1919 ----------
export function citizen(kind = 0, opts = {}) {
  const K = [
    { shirt: 0x6b5a48, pants: 0x34343a, hat: 'bowler', hatColor: 0x22201e },
    { shirt: 0x3d4a5e, pants: 0x4a3c30, hat: 'cap', hatColor: 0x5a5048 },
    { shirt: 0x7a3a2a, pants: 0x2e2e34, hat: 'cap', hatColor: 0x3a3a3e },
    { shirt: 0x8a8070, pants: 0x3a3226, hat: 'bowler', hatColor: 0x3a2a1e },
  ][kind % 4];
  return makeHuman('citizen', { ...K, ...opts });
}
// corrida: fase em radianos
export function runPose(h, ph, k = 1) {
  const s = Math.sin(ph), c = Math.cos(ph);
  h.setPose({
    drop: -0.06 + 0.05 * Math.abs(c),
    spine: [0.3 * k, 0.12 * s, 0], chest: [0.05, 0.18 * s * k, 0], neck: [-0.25, 0, 0], head: [-0.1, 0, 0],
    lHip: [-0.95 * s * k, 0, 0.05], rHip: [0.95 * s * k, 0, -0.05],
    lKn: [(0.4 + 0.9 * Math.max(0, -s)) * k, 0, 0], rKn: [(0.4 + 0.9 * Math.max(0, s)) * k, 0, 0],
    lSh: [1.0 * s * k, 0, 0.2], rSh: [-1.0 * s * k, 0, -0.2], lEl: [-1.4, 0, 0], rEl: [-1.4, 0, 0],
  });
}
// em pânico, braços para cima se debatendo
export function panicPose(h, t, k = 1, extra = {}) {
  const a = Math.sin(t * 5.3), b = Math.sin(t * 4.1 + 1);
  h.setPose({
    spine: [-0.1, 0.15 * a, 0], chest: [-0.05, 0.12 * b, 0], neck: [-0.3, 0.2 * b, 0], head: [-0.15, 0, 0],
    lSh: [-2.5 * k + 0.35 * a, 0, 0.5 + 0.3 * b], rSh: [-2.5 * k - 0.35 * b, 0, -0.5 - 0.3 * a],
    lEl: [-0.5 - 0.4 * b, 0, 0], rEl: [-0.5 - 0.4 * a, 0, 0],
    lHip: [-0.2, 0, 0.1], rHip: [0.1, 0, -0.1], lKn: [0.3, 0, 0], rKn: [0.2, 0, 0], ...extra,
  });
}
export const STAND = {
  lSh: [0.05, 0, 0.16], rSh: [0.05, 0, -0.16], lEl: [-0.25, 0, 0], rEl: [-0.25, 0, 0],
  lHip: [0, 0, 0.07], rHip: [0, 0, -0.07], lAn: [0, 0, -0.07], rAn: [0, 0, 0.07],
};

// ---------- pincel e caneca ----------
export function brush() {
  const g = new THREE.Group();
  const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.3, 10), std(0x8a6a3a, 0.7)); hd.rotation.x = Math.PI / 2; hd.position.z = 0.1; g.add(hd);
  g.add(box(0.12, 0.035, 0.05, std(0x999999, 0.4, { metalness: 0.8 }), [0, 0, 0.27]));
  g.add(box(0.12, 0.03, 0.08, std(0x4a2a12, 0.6), [0, 0, 0.33]));
  return shadow(g);
}
export function cup() {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.1, 20, 1, true), std(0xc9c3b4, 0.35, { metalness: 0.5, side: THREE.DoubleSide })); g.add(c);
  const f = new THREE.Mesh(new THREE.CircleGeometry(0.044, 20), MOLSOLID()); f.rotation.x = -Math.PI / 2; f.position.y = 0.01; g.add(f); g.fill = f;
  return shadow(g);
}
export { box, std, shadow };
