// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-151525-2e94
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cenas do melado v2
// Assunto            : Cenas 3D com as 3 cenas novas (carga nova no tanque, 150 feridos, martelo do juiz)
// Origem             : solicitacao do usuario
// Motivo             : O video do melado precisava passar de 61 s para monetizar
// Criado em          : 2026-12-18 11:48:18
// Ultima modificacao : 2026-12-18 15:03:10
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// O tsunami de melado (Boston, 15/01/1919): as cenas, sincronizadas com a narração (timeline.js).
import * as THREE from 'three';
import { sparks, streak, glowSprite } from './props.js';
import { lerp, smooth, easeIn, easeOut, easeInOut, range, clamp, V, cam, place, shake, ikArm } from './anim.js';
import {
  cityStage, night, street, building, tank, TANK_R, TANK_H, waveH, molassesSheet, ripple, elevated, wagon, woodHouse,
  streetClock, thermometer, citizen, runPose, panicPose, STAND, brush, cup, plateTex, cobbleTex, MOL, MOLSOLID, box, std, shadow,
} from './city.js';
import { S, E, WT, SN, WTN, END, RIVETS, CTA } from './overlay.js';

export const DURATION = END;
const sm = (t, a, b) => smooth(range(t, a, b));

// ---------- conjuntos reaproveitados ----------
// rua com a onda vindo de -z para +z
function waveStreet(makeStage, { z0 = -95, z1 = 25, segZ = 360, seed = 4, center = [0, 0, -5] } = {}) {
  const scene = cityStage(makeStage, { size: 28, sunDir: [-5, 8, 6], center });
  const st = street({ z0, z1, seed }); scene.add(st.group);
  const sheet = molassesSheet(16.8, z1 - z0, 70, segZ); sheet.position.set(0, 0, (z0 + z1) / 2); scene.add(sheet);
  const setWave = (zf, H, t) => sheet.shape((x, z) => { const h = waveH(z - zf + 0.03 * x * x, H); return h > 0 ? h + ripple(x, z, t) * (0.5 + H * 0.06) : 0; }, { thin: 0.7 });
  return { scene, sheet, setWave };
}
function lookBack(h, t, k = 1) {
  h.setPose({ ...STAND, spine: [-0.05, 0.35 * k, 0], chest: [-0.08, 0.35 * k, 0], neck: [-0.35 * k, 0.9 * k, 0], head: [-0.25 * k, 0.2 * k, 0],
    lSh: [0.1, 0, 0.45 + 0.05 * Math.sin(t * 9)], rSh: [0.1, 0, -0.45], lEl: [-0.7, 0, 0], rEl: [-0.7, 0, 0], lHip: [0, 0, 0.1], rHip: [0, 0, -0.1] });
}
// tanque no meio da cidade, com o trilho elevado na frente
function tankSet(makeStage, { brown = false, leaks = true, people = true, size = 70 } = {}) {
  const scene = cityStage(makeStage, { size, sunDir: [-5, 7, 4] });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), std(0x5a5650, 0.95)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const ct = cobbleTex().clone(); ct.needsUpdate = true; ct.repeat.set(60, 5);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(150, 12), std(0xffffff, 0.9, { map: ct })); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, 22); road.receiveShadow = true; scene.add(road);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(500, 200), new THREE.MeshPhysicalMaterial({ color: 0x24506e, roughness: 0.12, metalness: 0.1, clearcoat: 1 }));
  sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.03, -122); scene.add(sea);
  const tk = tank({ brown, leaks }); scene.add(tk);
  const el = elevated({ z0: -70, z1: 70, span: 9 }); el.rotation.y = -Math.PI / 2; el.position.z = 22; scene.add(el);
  const B = [[-34, 4, 'red', 10, 12], [-32, -12, 'tan', 9, 9], [34, 2, 'grey', 12, 14], [33, -14, 'red', 8, 10], [-12, 36, 'tan', 14, 12], [8, 37, 'red', 12, 16], [28, 36, 'grey', 14, 11], [-30, 37, 'red', 12, 9], [-48, 36, 'grey', 14, 13], [46, 36, 'tan', 12, 10]];
  for (const [x, z, k, w, h] of B) { const b = building(w, h, 9, k); b.position.set(x, 0, z); scene.add(b); }
  for (const [x, z] of [[-22, 8], [22, -2]]) { const hs = woodHouse(0x6f8a7a); hs.position.set(x, 0, z); scene.add(hs); }
  const folks = [];
  if (people) for (const [x, z, r, k] of [[5, 17, 0.4, 0], [-4, 19, -2.6, 1], [12, 25, 1.8, 2]]) { const p = citizen(k); p.root.position.set(x, 0, z); p.root.rotation.y = r; p.setPose(STAND); scene.add(p.root); folks.push(p); }
  return { scene, tk, el, folks };
}
// parede do tanque de perto (z = 0, virada para +z)
function wallSet(makeStage, kind = 'steel') {
  const scene = cityStage(makeStage, { size: 4, sunDir: [-3, 5, 6] });
  const ct = cobbleTex().clone(); ct.needsUpdate = true; ct.repeat.set(8, 8);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), std(0xffffff, 0.9, { map: ct })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const t = plateTex(kind).clone(); t.needsUpdate = true; t.repeat.set(4, 6 / 1.5);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshPhysicalMaterial({ map: t, metalness: kind === 'steel' ? 0.75 : 0.2, roughness: 0.5, clearcoat: 0.3 }));
  wall.position.set(0, 3, 0); wall.receiveShadow = true; scene.add(wall);
  return { scene, wall };
}
// escorrido de melado na parede: cresce para baixo
function drip(x, y0, z = 0.02, r = 0.022) {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.3, 1, 10), MOLSOLID()); g.add(c);
  const d = new THREE.Mesh(new THREE.SphereGeometry(r * 1.9, 14, 10), MOLSOLID()); g.add(d);
  const top = new THREE.Mesh(new THREE.SphereGeometry(r * 1.6, 12, 8), MOLSOLID()); top.position.y = y0; top.scale.z = 0.5; g.add(top);
  g.position.set(x, 0, z);
  g.set = (len) => { c.scale.y = Math.max(0.001, len); c.position.y = y0 - len / 2; d.position.y = y0 - len; d.scale.set(1, 1.25, 0.7); };
  g.set(0.01);
  return shadow(g);
}
function pool(makeStage, { nightMode = false } = {}) {
  const scene = cityStage(makeStage, { size: 14, sunDir: [-5, 8, 6] });
  const st = street({ z0: -45, z1: 20, seed: 7, snow: false }); scene.add(st.group);
  const sheet = molassesSheet(16.8, 65, 120, 300); sheet.position.set(0, 0, -12.5); scene.add(sheet);
  sheet.material = MOL().clone(); sheet.material.envMapIntensity = 0.15;   // poça vista de lado refletia céu demais
  if (nightMode) night(scene);
  const deb = new THREE.Group(); scene.add(deb);
  for (const [x, z, ry, w] of [[-2.4, -1.5, 0.6, 1.8], [2.8, -3.5, -0.3, 2.4], [-4.5, -8, 1.2, 2.0], [1.5, 2.2, 0.2, 1.2]]) deb.add(box(w, 0.08, 0.22, std(0x6a4a2a, 0.8), [x, 0.97, z], [0, ry, 0.05]));
  const wh = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 8, 24), std(0x2a1c12, 0.7)); wh.position.set(3.4, 0.98, 0.5); wh.rotation.x = Math.PI / 2 - 0.15; deb.add(wh);
  return { scene, sheet, deb };
}
const poolShape = (sheet, t, sink, rings = 1) => sheet.shape((x, z) => {
  const r = Math.hypot(x, z);
  return 0.95 + ripple(x, z, t, 0.3) + rings * 0.035 * Math.sin(r * 13 - t * 7) * Math.exp(-r * 0.8);
}, { thin: 0.5 });

// ============ A: gancho, a onda de melado atrás do homem ============
function shotHook({ makeStage }, { dim = false } = {}) {
  const W = waveStreet(makeStage);
  const man = citizen(0); man.root.position.set(0.3, 0, 0); W.scene.add(man.root);
  const c = cam(58);
  return {
    scene: W.scene, camera: c,
    update(lt, t) {
      const k = dim ? 0 : lt / S(2);
      const zf = dim ? lerp(-46, -32, lt / (END - CTA + 0.6)) : lerp(-32, -10, easeIn(k) * 0.6 + k * 0.4);
      W.setWave(zf, 8.5, t);
      lookBack(man, t, 1); man.setMouth(dim ? 0.45 : 0.45 + 0.5 * range(lt, 0.4, 1.4));
      const s = shake(t, 1.4);
      place(c, [0.95 - 0.25 * k + s[0], 0.55 + s[1], 2.9 - 0.5 * k], [0, 3.2, -4]);
      return { exposure: dim ? 0.55 : 1.0, bloom: 0.3 };
    },
  };
}
// ============ B: a crista vem para cima da câmera ============
function shotCrash({ makeStage }) {
  const W = waveStreet(makeStage, { segZ: 480 });
  const c = cam(64);
  return {
    scene: W.scene, camera: c,
    update(lt, t) {
      const k = lt / (S(3) - S(2));
      W.setWave(lerp(-14, 9, easeIn(k)), 8.5, t);
      const s = shake(t, 3);
      place(c, [0.4 + s[0], 1.5 + s[1], 6], [0, 4.2, -10]);
      return { bloom: 0.4 };
    },
  };
}
// ============ C: Boston, 1919: o tanque ============
function shotTankWide({ makeStage }) {
  const T = tankSet(makeStage);
  const c = cam(38);
  return {
    scene: T.scene, camera: c,
    update(lt, t) {
      const k = easeInOut(range(lt, 0, 2.9));
      place(c, [lerp(50, 38, k), lerp(26, 17, k), lerp(62, 50, k)], [0, 7, 0]);
      for (const p of T.folks) p.setMouth(0);
      return { bloom: 0.3 };
    },
  };
}
// ============ D: de baixo, o tanque gigante e um homem pequeno ============
function shotTankLow({ makeStage }) {
  const T = tankSet(makeStage, { people: false });
  const man = citizen(1); man.root.position.set(0.8, 0, TANK_R + 2.2); man.root.rotation.y = Math.PI + 0.2; T.scene.add(man.root);
  const c = cam(64);
  return {
    scene: T.scene, camera: c,
    update(lt, t) {
      man.setPose({ ...STAND, neck: [-0.45, 0, 0], head: [-0.3, 0, 0] });
      const k = easeOut(range(lt, 0, 1.5));
      place(c, [-2.6, 0.35, TANK_R + 6.2], [0, lerp(5, 12, k), TANK_R - 1]);
      return { bloom: 0.3 };
    },
  };
}
// ============ E: por cima, o melado dentro do tanque ============
function shotTankTop({ makeStage }) {
  const T = tankSet(makeStage, { people: false });
  T.tk.userData.roof.visible = false;
  const geo = new THREE.CircleGeometry(TANK_R - 0.05, 96, 0, Math.PI * 2); geo.rotateX(-Math.PI / 2);
  const base = Float32Array.from(geo.attributes.position.array);
  const disc = new THREE.Mesh(geo, MOLSOLID()); disc.position.y = TANK_H - 1.2; T.scene.add(disc);
  const c = cam(46);
  return {
    scene: T.scene, camera: c,
    update(lt, t) {
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = base[i * 3], z = base[i * 3 + 2]; p.setY(i, 0.18 * Math.sin(x * 0.35 + t * 1.4) * Math.cos(z * 0.3 - t * 1.1) + 0.06 * Math.sin(x * 1.3 - z + t * 3)); }
      p.needsUpdate = true; geo.computeVertexNormals();
      const k = easeInOut(range(lt, 0, 2.27));
      place(c, [lerp(6, 3, k), lerp(44, 29, k), lerp(30, 15, k)], [0, TANK_H - 1, 0]);
      return { bloom: 0.35 };
    },
  };
}
// ============ F: vazamentos escorrendo pelas emendas ============
function shotLeaks({ makeStage }) {
  const W = wallSet(makeStage, 'steel');
  const D = [[-0.02, 3.0, 0.0], [0.42, 2.98, 0.25], [-0.9, 3.0, 0.1], [1.15, 1.5, 0.4], [-0.45, 1.5, 0.15], [0.02, 1.5, 0.55], [1.98, 3.0, 0.3]].map(([x, y, d]) => { const g = drip(x, y); W.scene.add(g); g.d = d; return g; });
  const c = cam(46);
  return {
    scene: W.scene, camera: c,
    update(lt, t) {
      for (const g of D) g.set(0.25 + 0.45 * easeOut(range(lt, g.d * 0.6, 1.1 + g.d)));
      const k = easeInOut(range(lt, 0, 1.12));
      place(c, [lerp(0.9, 0.5, k), lerp(2.4, 2.25, k), lerp(2.3, 1.7, k)], [0.2, 2.25, 0]);
      return { dof: { focus: c.position.distanceTo(V(0.2, 2.3, 0)), aperture: 0.01, maxblur: 0.008 }, bloom: 0.3 };
    },
  };
}
// ============ G: a empresa pinta o tanque de marrom ============
function shotPaint({ makeStage }) {
  const W = wallSet(makeStage, 'steel');
  for (const [x, y, l] of [[-1.8, 3.0, 0.9], [-0.9, 3.0, 0.7], [-0.02, 3.0, 1.1], [0.42, 2.98, 0.8], [1.15, 3.0, 0.6], [-0.45, 1.5, 0.5], [0.6, 1.5, 0.45]]) { const g = drip(x, y); g.set(l); W.scene.add(g); }
  const pt = plateTex('brown').clone(); pt.needsUpdate = true;
  const pg = new THREE.PlaneGeometry(1, 2.9); pg.translate(0.5, 0, 0);
  const paint = new THREE.Mesh(pg, new THREE.MeshPhysicalMaterial({ map: pt, roughness: 0.35, clearcoat: 0.6 }));
  const X0 = -3.2; paint.position.set(X0, 2.0, 0.05); W.scene.add(paint);
  const man = citizen(2); man.root.rotation.y = Math.PI; W.scene.add(man.root);
  const br = brush(); man.j.rWr.add(br); br.position.set(0, -0.07, 0.02);
  const c = cam(44);
  return {
    scene: W.scene, camera: c,
    update(lt, t) {
      const bx = lerp(-1.4, 0.9, range(lt, 0, 1.86)), by = 2.0 + 0.5 * Math.sin(lt * 10);
      paint.scale.x = bx - X0 + 0.05; pt.repeat.set(paint.scale.x / 2, 2.9 / 1.5);
      man.root.position.set(bx - 0.12, 0, 0.88);
      man.setPose({ ...STAND, neck: [-0.15, 0, 0], head: [-0.1, 0, 0] });
      ikArm(man, 'r', V(bx, by, 0.4), V(bx + 0.7, 1.0, 1.2), V(0, 0, -1));
      man.setMouth(0);
      place(c, [bx + 1.6, 2.05, 2.5], [bx - 0.35, 1.85, 0]);
      return { dof: { focus: 2.7, aperture: 0.006, maxblur: 0.006 }, bloom: 0.3 };
    },
  };
}
// ============ H: tanque marrom, um menino recolhe o melado que pinga ============
function shotKid({ makeStage }) {
  const T = tankSet(makeStage, { brown: true, people: false });
  const Z = TANK_R + 0.03;
  const d = drip(-0.2, 2.4, Z, 0.03); d.set(0.85); T.scene.add(d);
  const kid = citizen(1, { beard: false, shirt: 0x9a7a4a }); kid.root.scale.setScalar(0.62); kid.j.head.scale.setScalar(1.25);
  kid.root.position.set(0.12, 0, Z + 0.4); kid.root.rotation.y = -Math.PI / 2; T.scene.add(kid.root);
  const cp = cup(); kid.j.rWr.add(cp); cp.position.set(0, -0.09, 0.03);
  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), MOLSOLID()); T.scene.add(drop);
  const q = new THREE.Quaternion(), c = cam(44);
  return {
    scene: T.scene, camera: c,
    update(lt, t) {
      kid.setPose({ ...STAND, neck: [-0.25, -0.35, 0], head: [-0.1, -0.2, 0] });
      kid.root.updateMatrixWorld(true);
      ikArm(kid, 'r', V(-0.2, 1.02, Z + 0.17), V(0.4, 0.6, Z + 0.6), V(-1, 0, 0), 0.3 * 0.62, 0.335 * 0.62);
      kid.j.rWr.getWorldQuaternion(q); cp.quaternion.copy(q.invert());
      kid.setMouth(0.15 + 0.1 * Math.sin(t * 3));
      const f = (lt % 0.55) / 0.55; drop.position.set(-0.2, 1.53 - 0.45 * f * f, Z + 0.06); drop.scale.setScalar(f < 0.05 ? 0.4 : 1);
      const k = easeInOut(range(lt, 0.55, 2.03));
      const a = [-1.0, 1.25, Z + 1.35], b = [-16, 9, Z + 34];
      place(c, a.map((v, i) => lerp(v, b[i], k)), [lerp(-0.15, 0, k), lerp(1.2, 8, k), lerp(Z + 0.15, 0, k)]);
      return { dof: k < 0.2 ? { focus: 1.45, aperture: 0.01, maxblur: 0.01 } : null, bloom: 0.3 };
    },
  };
}
// ============ I: termômetro sobe: dia quente demais para janeiro ============
function shotThermo({ makeStage }) {
  const scene = cityStage(makeStage, { size: 4, sunDir: [-2, 6, 5], sun: 2.8 });
  const b = building(10, 12, 9, 'red'); b.position.set(0, 0, -4.5); scene.add(b);
  const th = thermometer(); th.position.set(0, 1.65, 0.05); scene.add(th);
  const sunG = glowSprite(0xffd890, 1.4); sunG.position.set(-1.4, 2.9, 0.6); sunG.material.opacity = 0.5; scene.add(sunG);
  const c = cam(40);
  return {
    scene, camera: c,
    update(lt, t) {
      th.setF(lerp(2, 40, easeInOut(range(lt, 0.25, 1.6))));
      const k = range(lt, 0, 1.72);
      place(c, [lerp(0.4, 0.25, k), 1.68, lerp(2.3, 1.9, k)], [0.02, 1.66, 0]);
      return { exposure: 1.08, bloom: 0.5 };
    },
  };
}
// ============ J: homem de casaco sente o calor, o tanque ao fundo ============
function shotHot({ makeStage }) {
  const scene = cityStage(makeStage, { size: 20, sunDir: [-4, 7, 6], sun: 2.8 });
  const st = street({ z0: -40, z1: 15, seed: 9 }); scene.add(st.group);
  const tk = tank({ brown: true, leaks: true }); tk.position.set(0, 0, -62); scene.add(tk);
  const man = citizen(0); scene.add(man.root);
  const c = cam(40);
  return {
    scene, camera: c,
    update(lt, t) {
      man.setPose({ ...STAND, neck: [-0.1, 0, 0], head: [0.05, 0, 0] });
      man.root.updateMatrixWorld(true);
      const hp = man.j.head.getWorldPosition(V(0, 0, 0));
      const w = easeInOut(range(lt, 0.2, 1.3));
      ikArm(man, 'r', V(hp.x + lerp(0.12, -0.1, w), hp.y + 0.13, hp.z + 0.2), V(-0.6, 1.0, 0.3), V(0, 0, -1));
      man.setMouth(0.25 + 0.1 * Math.sin(t * 4));
      place(c, [0.5, 1.6, 2.7], [0, 1.55, 0]);
      return { dof: { focus: 2.7, aperture: 0.004, maxblur: 0.008 }, exposure: 1.08, bloom: 0.35 };
    },
  };
}
// ============ K: relógio marca meio-dia e meia ============
function shotClock({ makeStage }) {
  const scene = cityStage(makeStage, { size: 12, sunDir: [-4, 7, 6] });
  const st = street({ z0: -40, z1: 15, seed: 2 }); scene.add(st.group);
  const ck = streetClock(); ck.position.set(0, 0, 0); scene.add(ck);
  const c = cam(44);
  return {
    scene, camera: c,
    update(lt, t) {
      const mm = 29 + easeOut(range(lt, 0.4, 0.5)) + 0.04 * Math.sin(range(lt, 0.5, 0.8) * Math.PI * 3) * (1 - range(lt, 0.5, 0.8));
      ck.setTime(12, mm);
      place(c, [0.45, 4.05, 2.1 - 0.2 * lt], [0, 4.7, 0]);
      return { bloom: 0.3 };
    },
  };
}
// ============ L: moradores ouvem "tiros" e viram para o tanque ============
function shotAlarm({ makeStage }) {
  const scene = cityStage(makeStage, { size: 12, sunDir: [-4, 7, 6] });
  const st = street({ z0: -40, z1: 15, seed: 5 }); scene.add(st.group);
  const P = [[-1.15, 0, 0.75, 1], [0.05, -0.7, 0, 3], [1.2, 0.1, -0.8, 2]].map(([x, z, r, k]) => { const p = citizen(k); p.root.position.set(x, 0, z); p.r0 = r; scene.add(p.root); return p; });
  const c = cam(42);
  return {
    scene, camera: c,
    update(lt, t) {
      const k = easeOut(range(t, WT(7, 'tiros') - 0.05, WT(7, 'tiros') + 0.3));
      P.forEach((p, i) => {
        p.root.rotation.y = lerp(p.r0, p.r0 * 0.25, k);
        p.setPose({ ...STAND, neck: [lerp(0, -0.3, k), lerp(0, -p.r0 * 0.6, k), 0], head: [lerp(0, -0.2, k), 0, 0],
          lSh: [lerp(0.05, -0.5, k), 0, lerp(0.16, 0.5, k)], rSh: [lerp(0.05, -0.5, k), 0, lerp(-0.16, -0.5, k)], lEl: [lerp(-0.25, -1.4, k), 0, 0], rEl: [lerp(-0.25, -1.4, k), 0, 0] });
        p.setMouth(k > 0 ? 0.85 * k : 0.2 + 0.2 * Math.sin(t * 9 + i * 2));
      });
      const s = shake(t, 1 + 3 * k);
      place(c, [0.1 + s[0], 1.55 + s[1], lerp(4.6, 4.0, range(lt, 0, 2.2))], [0, 1.45, 0]);
      return { dof: { focus: 4.2, aperture: 0.003, maxblur: 0.006 } };
    },
  };
}
// ============ M: os rebites estouram em câmera lenta ============
function shotRivets({ makeStage }) {
  const scene = cityStage(makeStage, { size: 4, sunDir: [-3, 5, 6] });
  const pt = plateTex('brown');
  const half = (s) => { const t = pt.clone(); t.needsUpdate = true; t.repeat.set(1.5, 4 / 1.5); const m = new THREE.Mesh(new THREE.PlaneGeometry(3, 4), new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.45, clearcoat: 0.4 })); m.position.set(s * 1.5, 1.8, 0); m.receiveShadow = true; scene.add(m); return m; };
  const L = half(-1), R = half(1);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(1, 4), MOLSOLID()); back.position.set(0, 1.8, -0.06); scene.add(back);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 4), new THREE.MeshPhysicalMaterial({ color: 0x4e2f18, roughness: 0.4, clearcoat: 0.5 })); strip.position.set(0, 1.8, 0.008); scene.add(strip);
  const ORDER = [2, 4, 1, 5, 0, 3], YS = [1.2, 1.38, 1.56, 1.74, 1.92, 2.1];
  const rv = YS.map((y, i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 10), new THREE.MeshPhysicalMaterial({ color: 0x8a5a33, metalness: 0.8, roughness: 0.3 }));
    m.scale.z = 0.6; m.castShadow = true; scene.add(m);
    const sp = sparks(70, { speed: 1.6, spread: 1.0, gravity: -4, life: 0.5, size: 0.02, seed: 10 + i, dir: V(0, 0.3, 1) }); sp.position.set(0, y, 0.03); scene.add(sp);
    const sk = streak(0xffd2a0); scene.add(sk);
    const jet = Array.from({ length: 22 }, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), MOLSOLID()); scene.add(b); return b; });
    const k = ORDER.indexOf(i);
    return { m, sp, sk, jet, y, t0: RIVETS[k], vx: (k % 2 ? 1 : -1) * 0.25, vy: 0.15 + 0.1 * (k % 3) };
  });
  const light = new THREE.PointLight(0xffa060, 0, 2); light.position.set(0, 1.6, 0.4); scene.add(light);
  const c = cam(50);
  return {
    scene, camera: c,
    update(lt, t) {
      let popped = 0, flash = 0;
      for (const r of rv) {
        const a = t - r.t0;
        if (a < 0) { r.m.position.set(0, r.y, 0.012); r.sk.set(V(0, 0, 0), V(0, 0, 0), 0.003, 0); r.sp.update(-1); r.jet.forEach(b => (b.visible = false)); continue; }
        popped++; flash = Math.max(flash, Math.exp(-a * 9));
        const p = V(r.vx * a, r.y + r.vy * a, 0.012 + 2.4 * a);
        r.m.position.copy(p); r.m.rotation.x = a * 20;
        r.sk.set(p.clone().add(V(-r.vx * 0.12, -r.vy * 0.12, -0.3)), p, 0.006, Math.max(0, 0.8 - a));
        r.sp.update(a);
        r.jet.forEach((b, j) => { const tau = a - j * 0.022; b.visible = tau > 0; if (tau > 0) { b.position.set(0, r.y + 0.3 * tau - 2.2 * tau * tau, 0.02 + 0.9 * tau); b.scale.setScalar(1.6 - j * 0.04); } });
      }
      const gap = 0.012 * popped + 0.05 * easeIn(range(t, RIVETS[5], S(9)));
      L.position.x = -1.5 - gap; R.position.x = 1.5 + gap; strip.visible = popped < 6;
      light.intensity = 3 * flash;
      const k = range(lt, 0, 2.23);
      place(c, [lerp(0.35, 0.18, k), 1.66, lerp(1.4, 1.0, k)], [0, 1.66, 0], 0.06);
      return { dof: { focus: c.position.distanceTo(V(0, 1.66, 0)), aperture: 0.012, maxblur: 0.01 }, bloom: 0.7 };
    },
  };
}
// ============ N: o tanque se abre e a onda sai ============
function shotBurst({ makeStage }) {
  const T = tankSet(makeStage, { brown: true, leaks: true, people: false });
  T.tk.userData.wall.visible = false; if (T.tk.userData.leaks) T.tk.userData.leaks.visible = false;
  const pt = plateTex('brown').clone(); pt.needsUpdate = true; pt.repeat.set(43 / 12, 10);
  const mat = new THREE.MeshPhysicalMaterial({ map: pt, roughness: 0.5, clearcoat: 0.3, side: THREE.DoubleSide });
  const N = 12, D = Math.PI * 2 / N;
  const panels = Array.from({ length: N }, (_, i) => {
    const th = i * D, g = new THREE.Group(); g.rotation.order = 'YXZ';
    g.position.set(TANK_R * Math.sin(th), 0, TANK_R * Math.cos(th)); g.rotation.y = th;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(TANK_R, TANK_R, TANK_H, 10, 1, true, th - D / 2, D), mat);
    m.position.set(0, TANK_H / 2, -TANK_R); m.rotation.y = -th; m.castShadow = true; g.add(m); T.scene.add(g);
    // abre primeiro o lado virado para a câmera (ângulo ~0.6)
    const dd = Math.abs(Math.atan2(Math.sin(th - 0.65), Math.cos(th - 0.65)));
    return { g, th, delay: 0.05 + dd * 0.12 };
  });
  const col = new THREE.Mesh(new THREE.CylinderGeometry(TANK_R - 0.1, TANK_R - 0.1, 1, 64), MOLSOLID()); T.scene.add(col);
  const sheet = molassesSheet(150, 150, 200, 200); T.scene.add(sheet);
  const c = cam(40);
  return {
    scene: T.scene, camera: c,
    update(lt, t) {
      for (const p of panels) {
        const k = easeIn(range(lt, p.delay, p.delay + 0.9));
        p.g.rotation.x = 1.45 * k;
        p.g.position.set((TANK_R + 4 * k) * Math.sin(p.th), 0, (TANK_R + 4 * k) * Math.cos(p.th));
      }
      const hc = lerp(TANK_H - 1, 1.5, easeOut(range(lt, 0.15, 1.6)));
      col.scale.y = hc; col.position.y = hc / 2;
      const roof = T.tk.userData.roof; roof.position.y = hc + 1.1; roof.rotation.z = 0.25 * range(lt, 0.3, 1.5);
      const rf = TANK_R + 17 * Math.max(0, lt - 0.2), H = 8 * Math.pow(TANK_R / rf, 0.55);
      sheet.shape((x, z) => { const r = Math.hypot(x, z); if (lt < 0.2) return 0; const h = waveH(r - rf, H); return h > 0 ? h + ripple(x, z, t) : 0; }, { thin: 0.8 });
      const k = easeInOut(range(lt, 0, 2.14));
      const s = shake(t, 4);
      place(c, [lerp(56, 47, k) + s[0] * 20, lerp(36, 30, k) + s[1] * 20, lerp(66, 56, k)], [0, 4, 6]);
      return { bloom: 0.35 };
    },
  };
}
// ============ O: a onda enche a rua, gente correndo para a câmera ============
function shotStreetWave({ makeStage }) {
  const W = waveStreet(makeStage);
  const R = [[-1.2, 1, 0], [1.3, 2, 1.7]].map(([x, k, ph]) => { const p = citizen(k); p.x = x; p.ph = ph; W.scene.add(p.root); return p; });
  const c = cam(56);
  return {
    scene: W.scene, camera: c,
    update(lt, t) {
      W.setWave(-22 + 13 * lt, 8.5, t);
      R.forEach((p, i) => { p.root.position.set(p.x, 0, -3.5 + 6 * lt - i * 1.2); runPose(p, lt * 11 + p.ph); p.setMouth(0.85); });
      const s = shake(t, 2.5);
      place(c, [1.6 + s[0], 0.9 + s[1], 9], [0, 3.4, -6]);
      return { bloom: 0.3 };
    },
  };
}
// ============ P: travelling: a onda alcança quem corre ============
function shotChase({ makeStage }) {
  const W = waveStreet(makeStage, { z0: -150, z1: 50, segZ: 500, center: [0, 0, -30] });
  const man = citizen(3); W.scene.add(man.root);
  const c = cam(52);
  return {
    scene: W.scene, camera: c,
    update(lt, t) {
      const zr = -40 + 6.8 * lt;
      W.setWave(zr - 19 + 8.2 * lt, 7.5, t);
      man.root.position.set(0.3, 0, zr); runPose(man, lt * 11.5); man.setMouth(0.9);
      const s = shake(t, 2);
      place(c, [1.3 + s[0], 1.5 + s[1], zr + 4.6], [0, 2.4, zr - 6]);
      return { bloom: 0.3 };
    },
  };
}
// cenário aberto com onda que corre em +z
function openWave(makeStage, { center = [0, 0, 0] } = {}) {
  const scene = cityStage(makeStage, { size: 26, sunDir: [-5, 8, 6], center });
  const ct = cobbleTex().clone(); ct.needsUpdate = true; ct.repeat.set(40, 40);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), std(0xffffff, 0.9, { map: ct })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; scene.add(g);
  for (const [x, z, k, w, h] of [[-16, -10, 'red', 12, 14], [-16, 6, 'tan', 10, 10], [-17, 20, 'grey', 14, 16], [18, -22, 'red', 10, 12], [-14, -30, 'grey', 12, 12]]) { const b = building(w, h, 9, k); b.rotation.y = Math.PI / 2; b.position.set(x, 0, z); scene.add(b); }
  const sheet = molassesSheet(60, 100, 150, 260); sheet.position.set(0, 0, -10); scene.add(sheet);
  const setWave = (zf, H, t) => sheet.shape((x, z) => { const h = waveH(z - zf + 0.01 * x * x, H); return h > 0 ? h + ripple(x, z, t) * 0.8 : 0; }, { thin: 0.7 });
  return { scene, setWave };
}
// ============ Q: derruba casas ============
function shotHouse({ makeStage }) {
  const O = openWave(makeStage);
  const base = box(6.4, 0.6, 7.4, std(0x6a6560, 0.9), [2, 0.3, 0]); O.scene.add(base);
  const hs = woodHouse(0x7a8f6a); hs.position.set(2, 0, 0); O.scene.add(hs);
  const c = cam(46);
  return {
    scene: O.scene, camera: c,
    update(lt, t) {
      const zf = -13 + 15 * lt; O.setWave(zf, 4.2, t);
      const d = Math.max(0, zf + 3.7), k = smooth(range(d, 0, 5));
      hs.position.set(2 + 0.6 * k, 0.9 * k, 1.1 * d); hs.rotation.set(0.45 * k, 0, -0.18 * k);
      const s = shake(t, 2);
      place(c, [13 + s[0] * 10, 4.5 + s[1] * 10, 21], [1.5, 3, -2]);
      return { bloom: 0.3 };
    },
  };
}
// ============ R: arrasta carroças ============
function shotWagon({ makeStage }) {
  const O = openWave(makeStage);
  const wg = wagon(); O.scene.add(wg);
  const c = cam(46);
  return {
    scene: O.scene, camera: c,
    update(lt, t) {
      const zf = -12 + 13 * lt, H = 5.5; O.setWave(zf, H, t);
      const u = -1.4 + 0.5 * Math.sin(lt * 3);
      wg.position.set(1, waveH(u, H) + 0.2, zf + u); wg.rotation.set(-0.25 - 0.7 * lt, 0.5 + 0.4 * Math.sin(lt * 2), 0.3 * Math.sin(lt * 3.3));
      const s = shake(t, 2);
      place(c, [10 + s[0] * 10, 6.5 + s[1] * 10, zf + 6], [1, 4.8, zf - 1.4]);
      return { bloom: 0.3 };
    },
  };
}
// ============ S: entorta os trilhos do trem elevado ============
function shotRail({ makeStage }) {
  const O = openWave(makeStage);
  const el = elevated({ z0: -26, z1: 26, span: 6.5 }); el.rotation.y = -Math.PI / 2; O.scene.add(el);
  const c = cam(48);
  return {
    scene: O.scene, camera: c,
    update(lt, t) {
      const zf = -16 + 15 * lt; O.setWave(zf, 4.5, t);
      const k = smooth(range(zf, -2, 9));
      el.bend(z => [3.5 * k * Math.exp(-(((z + 2) / 9) ** 2)), -2.0 * k * Math.exp(-(((z + 2) / 11) ** 2))]);
      for (const cl of el.cols) { const wz = cl.position.x; cl.rotation.z = -0.45 * smooth(range(zf - wz, 0, 6)) * Math.exp(-(((cl.position.z + 2) / 12) ** 2)); }
      const s = shake(t, 2.5);
      place(c, [20 + s[0] * 10, 9 + s[1] * 10, 12], [0, 5.5, 0]);
      return { bloom: 0.3 };
    },
  };
}
// ============ T: preso até a cintura ============
function shotStuck({ makeStage }) {
  const P = pool(makeStage);
  const man = citizen(0); P.scene.add(man.root);
  const far = citizen(2); far.root.position.set(-3.2, -0.3, -7); far.root.rotation.y = 0.4; P.scene.add(far.root);
  const c = cam(45);
  return {
    scene: P.scene, camera: c,
    update(lt, t) {
      poolShape(P.sheet, t, 0);
      man.root.position.y = -0.05; panicPose(man, t, 1); man.setMouth(0.8 + 0.15 * Math.sin(t * 6));
      panicPose(far, t + 2, 0.8); far.setMouth(0.7);
      const k = range(lt, 0, 1.92);
      place(c, [lerp(0.35, 0.2, k), 1.5, lerp(2.7, 2.2, k)], [0, 1.3, 0]);
      return { dof: { focus: 2.4, aperture: 0.004, maxblur: 0.008 }, bloom: 0.3 };
    },
  };
}
// ============ U: quanto mais se mexe, mais afunda ============
function shotSink({ makeStage }) {
  const P = pool(makeStage);
  const man = citizen(0); P.scene.add(man.root);
  const c = cam(46);
  return {
    scene: P.scene, camera: c,
    update(lt, t) {
      poolShape(P.sheet, t, 0, 1.6);
      const k = easeInOut(range(lt, 0, 2.4));
      man.root.position.y = lerp(-0.1, -0.6, k); panicPose(man, t * 1.3, lerp(1, 0.75, k)); man.setMouth(0.9);
      place(c, [lerp(0.15, 0.05, k), lerp(2.7, 2.1, k), lerp(2.0, 1.35, k)], [0, lerp(1.25, 0.95, k), 0]);
      return { dof: { focus: c.position.distanceTo(V(0, 1.1, 0)), aperture: 0.005, maxblur: 0.008 }, bloom: 0.3 };
    },
  };
}
// ============ V + W: à noite o melado endurece; 21 mortos ============
function shotNight({ makeStage }) {
  const P = pool(makeStage, { nightMode: true });
  const mat = P.sheet.material;
  const hat = new THREE.Group(); hat.position.set(0.1, 0.95, 0.2); hat.rotation.set(0.25, 0.6, 0.15); P.scene.add(hat);
  const hm = std(0x22201e, 0.7);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), hm); dome.position.y = 0.01; hat.add(dome);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.012, 32), hm); hat.add(brim); shadow(hat);
  const shovel = new THREE.Group(); shovel.position.set(-0.9, 0.95, -0.6); shovel.rotation.set(0.35, 0, -0.3); P.scene.add(shovel);
  shovel.add(box(0.04, 1.3, 0.04, std(0x8a6a3a, 0.7), [0, 0.5, 0])); shovel.add(box(0.25, 0.32, 0.02, std(0x777777, 0.4, { metalness: 0.8 }), [0, -0.2, 0]));
  const lamps = [[1.6, 1.05, -0.4], [-2.6, 1.05, -3.5], [3.2, 1.05, -7], [-3.5, 1.05, -11], [1.0, 1.05, -14], [-1.2, 1.05, -5.5]];
  lamps.forEach(([x, y, z], i) => {
    P.scene.add(box(0.16, 0.24, 0.16, std(0x222222, 0.5), [x, y, z]));
    const gl = glowSprite(0xffb060, 0.5); gl.position.set(x, y + 0.05, z); gl.material.opacity = 0.9; P.scene.add(gl);
    if (i < 3) { const L = new THREE.PointLight(0xffa040, 4, 9, 1.6); L.position.set(x, y + 0.25, z); P.scene.add(L); }
  });
  const c = cam(44);
  return {
    scene: P.scene, camera: c,
    update(lt, t) {
      poolShape(P.sheet, t * 0.3, 0, 0);
      const hard = sm(t, WT(14, 'endureceu') - 0.2, WT(14, 'endureceu') + 0.9);
      mat.roughness = lerp(0.22, 0.8, hard); mat.clearcoat = lerp(0.6, 0.05, hard);
      if (t < S(15)) {
        const k = easeInOut(range(lt, 0, S(15) - S(14)));
        place(c, [lerp(1.7, 0.6, k), lerp(1.45, 1.2, k), lerp(3.0, 1.35, k)], [0.1, 0.98, 0.2]);
        return { exposure: 1.0, bloom: 0.6, dof: { focus: c.position.distanceTo(V(0.1, 1, 0.2)), aperture: 0.004, maxblur: 0.008 } };
      }
      const k = easeInOut(range(t, S(15), SN(17)));
      place(c, [0, lerp(8.5, 7.2, k), lerp(14, 11, k)], [0, 0.8, -5]);
      return { exposure: 0.9, bloom: 0.7 };
    },
  };
}
// ============ X: hoje, num dia quente, alguém passa pela rua ============
function modernSet(makeStage) {
  const scene = cityStage(makeStage, { size: 16, sunDir: [-3, 8, 6], sun: 2.9 });
  const st = street({ z0: -60, z1: 20, seed: 12, snow: false }); scene.add(st.group);
  const p = citizen(0, { beard: false, shirt: 0x2f7fd0, pants: 0x3a5a8a, hat: 'none' }); scene.add(p.root);
  return { scene, p };
}
function shotToday({ makeStage }) {
  const M = modernSet(makeStage);
  const c = cam(42);
  return {
    scene: M.scene, camera: c,
    update(lt, t) {
      const walk = 1 - sm(lt, 1.6, 2.0), z = -4 + 1.35 * Math.min(lt, 1.8);
      M.p.root.position.set(0, 0, z);
      runPose(M.p, lt * 7, 0.38 * walk);
      if (walk < 1) { const p = M.p; p.j.neck.rotation.x = -0.3 * (1 - walk); p.j.spine.rotation.x *= walk; }
      M.p.setMouth(0);
      place(c, [0.7, 1.6, z + 3.2], [0, 1.45, z]);
      return { exposure: 1.1, bloom: 0.4 };
    },
  };
}
// ============ Y: o cheiro de melado ============
function shotSmell({ makeStage }) {
  const M = modernSet(makeStage);
  const lines = [0, 1, 2, 3].map(i => {
    const pts = []; for (let k = 0; k <= 20; k++) pts.push(V(0.05 * Math.sin(k * 0.9 + i), k * 0.05, 0));
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.012, 6), new THREE.MeshBasicMaterial({ color: 0xb06a2a, transparent: true, opacity: 0.7, toneMapped: false }));
    M.scene.add(m); return m;
  });
  const c = cam(40);
  return {
    scene: M.scene, camera: c,
    update(lt, t) {
      const p = M.p; p.root.position.set(0, 0, 0);
      const sniff = Math.max(0, Math.sin(t * 14)) * (1 - range(t, WT(17, 'cheiro'), WT(17, 'cheiro') + 0.3));
      p.setPose({ ...STAND, neck: [-0.3 - 0.06 * sniff, 0, 0], head: [-0.15, 0, 0] });
      const wow = range(t, WT(17, 'cheiro'), WT(17, 'cheiro') + 0.25);
      p.setMouth(0.35 * wow);
      lines.forEach((m, i) => {
        const f = (lt * 0.45 + i * 0.25) % 1;
        m.scale.setScalar(0.45); m.position.set([-0.16, -0.11, 0.11, 0.16][i], 1.3 + f * 0.45, 0.1); m.material.opacity = 0.8 * Math.sin(f * Math.PI);
      });
      const k = easeInOut(range(lt, 0, 2.3));
      place(c, [lerp(0.35, 0.22, k), lerp(1.62, 1.66, k), lerp(1.05, 0.78, k)], [0, 1.62, 0]);
      return { exposure: 1.1, bloom: 0.4, dof: { focus: c.position.distanceTo(V(0, 1.65, 0.05)), aperture: 0.006, maxblur: 0.008 } };
    },
  };
}

// ============ v2: a carga nova de melaço despejada no tanque ============
function shotFill({ makeStage }) {
  const T = tankSet(makeStage, { people: false });
  T.tk.userData.roof.visible = false;
  const geo = new THREE.CircleGeometry(TANK_R - 0.05, 96); geo.rotateX(-Math.PI / 2);
  const base = Float32Array.from(geo.attributes.position.array);
  const disc = new THREE.Mesh(geo, MOLSOLID()); T.scene.add(disc);
  const JX = TANK_R - 7, TOPY = TANK_H + 1.2;
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 9, 16), std(0x555555, 0.4, { metalness: 0.8 }));
  pipe.rotation.z = Math.PI / 2; pipe.position.set(JX + 4.5, TOPY, 0); T.scene.add(shadow(pipe));
  const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 1, 14), MOLSOLID()); T.scene.add(jet);
  const c = cam(46);
  return {
    scene: T.scene, camera: c,
    update(lt, t) {
      const k = range(lt, 0, S(7) - SN(7)), lvl = lerp(TANK_H - 3.4, TANK_H - 1.0, k);
      disc.position.y = lvl;
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = base[i * 3], z = base[i * 3 + 2], r = Math.hypot(x - JX, z);
        p.setY(i, 0.15 * Math.sin(x * 0.35 + t * 1.4) * Math.cos(z * 0.3 - t * 1.1) + 0.3 * Math.exp(-r * 0.5) * Math.sin(r * 3 - t * 9));
      }
      p.needsUpdate = true; geo.computeVertexNormals();
      jet.scale.y = TOPY - lvl; jet.position.set(JX, (TOPY + lvl) / 2, 0);
      place(c, [JX + lerp(9, 7, k), TANK_H + lerp(15, 12, k), lerp(30, 24, k)], [JX + 1.5, TANK_H - 1, 0]);
      return { bloom: 0.35 };
    },
  };
}
// ============ v2: cerca de 150 feridos, gente presa por toda a rua ============
function shotRescue({ makeStage }) {
  const P = pool(makeStage);
  const folks = [[0, 0, 0, 0], [-2.6, -2.5, 0.5, 1], [2.4, -4, -0.4, 2], [-1.2, -7, 0.2, 0], [3.3, -9, -0.6, 1], [-3.6, -11, 0.7, 2], [0.8, -13, 0, 0]]
    .map(([x, z, r, k]) => { const h = citizen(k); h.root.position.set(x, -0.1, z); h.root.rotation.y = r; P.scene.add(h.root); return h; });
  const c = cam(44);
  return {
    scene: P.scene, camera: c,
    update(lt, t) {
      poolShape(P.sheet, t, 0);
      folks.forEach((h, i) => { panicPose(h, t + i * 1.3, 0.9); h.setMouth(0.7 + 0.2 * Math.sin(t * 5 + i)); });
      const k = easeInOut(range(lt, 0, SN(18) - SN(17)));
      place(c, [lerp(1.2, 0.4, k), lerp(2.4, 6.5, k), lerp(4.2, 7.5, k)], [0, 0.9, -4]);
      return { bloom: 0.3 };
    },
  };
}
// ============ v2: 1925, o martelo do juiz na frente do tanque marrom ============
function shotGavel({ makeStage }) {
  const W = wallSet(makeStage, 'brown');
  const wood = std(0x5a3a22, 0.6);
  W.scene.add(shadow(box(2.2, 0.1, 1.0, wood, [0.2, 0.91, 1.2])));
  W.scene.add(shadow(box(2.2, 0.9, 0.05, wood, [0.2, 0.45, 1.69])));
  const blk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 24), std(0x3a2414, 0.5)); blk.position.set(0.3, 0.985, 1.2); W.scene.add(shadow(blk));
  const G = new THREE.Group(); G.position.set(0.75, 1.08, 1.2); W.scene.add(G);
  const hd = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.45, 12), wood); hd.rotation.z = Math.PI / 2; hd.position.x = -0.225; G.add(hd);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.26, 20), std(0x24120a, 0.45)); head.rotation.x = Math.PI / 2; head.position.x = -0.45; G.add(head);
  shadow(G);
  const h1 = WTN(18, 'decidiu'), h2 = WTN(18, 'culpa');
  const ang = (t) => {
    if (t < h1) return t > h1 - 0.15 ? lerp(1, 0, easeIn(range(t, h1 - 0.15, h1))) : lerp(0.2, 1, easeInOut(range(t, SN(18), h1 - 0.15)));
    if (t < h2) return t > h2 - 0.15 ? lerp(1, 0, easeIn(range(t, h2 - 0.15, h2))) : lerp(0, 1, easeInOut(range(t, h1 + 0.1, h2 - 0.15)));
    return 0.08 * Math.exp(-(t - h2) * 8) * Math.abs(Math.sin((t - h2) * 25));
  };
  const c = cam(40);
  return {
    scene: W.scene, camera: c,
    update(lt, t) {
      G.rotation.z = -ang(t);
      const hit = Math.max(t >= h1 ? Math.exp(-(t - h1) * 12) : 0, t >= h2 ? Math.exp(-(t - h2) * 12) : 0);
      const k = range(lt, 0, S(16) - SN(18));
      place(c, [lerp(1.1, 0.8, k), 1.35 - 0.04 * hit, lerp(2.9, 2.5, k)], [0.35, 1.05, 1.2]);
      return { bloom: 0.3, dof: { focus: c.position.distanceTo(V(0.3, 1.0, 1.2)), aperture: 0.005, maxblur: 0.008 } };
    },
  };
}

// ============ capa: rosto em pânico, a onda de melado por cima ============
function shotCapa({ makeStage }) {
  const W = waveStreet(makeStage);
  const man = citizen(0); man.root.position.set(0.3, 0, 0); W.scene.add(man.root);
  const warm = new THREE.PointLight(0xffa040, 6, 6, 1.5); warm.position.set(0.6, 0.9, 1.4); W.scene.add(warm);   // luz quente de baixo
  const c = cam(46);
  return {
    scene: W.scene, camera: c,
    update(lt, t) {
      W.setWave(-9.5, 9.5, 3.3);
      lookBack(man, 0, 0.5); man.setMouth(1);
      man.root.updateMatrixWorld(true);
      const hp = man.j.head.getWorldPosition(V(0, 0, 0)).add(V(0, 0.1, 0));
      place(c, [hp.x + 0.85, hp.y - 0.2, hp.z + 1.25], [hp.x - 0.6, hp.y + 0.12, hp.z - 1]);
      return { exposure: 1.0, bloom: 0.35 };
    },
  };
}

const AT = (n, w) => WT(n, w) - 0.08;   // corte um pouco antes da palavra
export const SHOTS = [
  { start: 0, end: S(2), build: shotHook },
  { start: S(2), end: S(3), build: shotCrash },
  { start: S(3), end: AT(3, 'um'), build: shotTankWide },
  { start: AT(3, 'um'), end: AT(3, 'quase'), build: shotTankLow },
  { start: AT(3, 'quase'), end: S(4), build: shotTankTop },
  { start: S(4), end: AT(4, 'empresa'), build: shotLeaks },
  { start: AT(4, 'empresa'), end: S(5), build: shotPaint },
  { start: S(5), end: S(6), build: shotKid },
  { start: S(6), end: AT(6, 'um'), build: shotThermo },
  { start: AT(6, 'um'), end: SN(7), build: shotHot },
  { start: SN(7), end: S(7), build: shotFill },                         // v2: carga nova chegando
  { start: S(7), end: AT(7, 'os'), build: shotClock },
  { start: AT(7, 'os'), end: S(8), build: shotAlarm },
  { start: S(8), end: S(9), build: shotRivets },
  { start: S(9), end: AT(9, 'invade'), build: shotBurst },
  { start: AT(9, 'invade'), end: S(10), build: shotStreetWave },
  { start: S(10), end: S(11), build: shotChase },
  { start: S(11), end: AT(11, 'arrasta'), build: shotHouse },
  { start: AT(11, 'arrasta'), end: AT(11, 'entorta'), build: shotWagon },
  { start: AT(11, 'entorta'), end: S(12), build: shotRail },
  { start: S(12), end: S(13), build: shotStuck },
  { start: S(13), end: S(14), build: shotSink },
  { start: S(14), end: SN(17), build: shotNight },
  { start: SN(17), end: SN(18), build: shotRescue },                    // v2: 150 feridos
  { start: SN(18), end: S(16), build: shotGavel },                      // v2: 1925, a culpa era da empresa
  { start: S(16), end: S(17), build: shotToday },
  { start: S(17), end: CTA - 0.3, build: shotSmell },
  { start: CTA - 0.3, end: END + 1, build: (a) => shotHook(a, { dim: true }) },
  { start: 1000, end: 1002, build: shotCapa },   // capas A (t=1000) e B (t=1001), fora do vídeo
];
