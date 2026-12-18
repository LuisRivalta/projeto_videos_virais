// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-173638-cff7
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena Devolvidos parte 5
// Assunto            : Cena 3D da parte 5: a zeladora, o rosto rachando, as criancas sentando
// Origem             : solicitacao do usuario
// Motivo             : Usuario pediu todos os episodios da serie Devolvidos, um por vez
// Criado em          : 2026-12-18 17:20:20
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  CENA: "Devolvidos", parte 5. O corredor das camas: a Cida (a zeladora) com a colher de terra junto da cama do   ██
// ██  Theo, o rosto que racha, o Caio chorando terra, centenas de crianças que sentam ao mesmo tempo e o "Diz.".      ██
// ██  Vem depois do STYLE KIT da skill ps2 (ferramentas\ps2_longo). O motor não desenha nada abaixo de y = 0.        ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const TL = SPEC.tl.linhas, END = SPEC.tl.total;
const SN = (n) => TL[n - 1].s, EN = (n) => TL[n - 1].e;
const WTN = (n, w, k = 0) => { const x = TL[n - 1].w.filter((o) => o.w.toLowerCase().includes(w))[k]; if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };

const stage = new Stage($('c')), scene = stage.scene;
const MOOD_CAMAS = { sky: [.22, .17, .12], ground: [.1, .08, .06], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [.03, .02, .015], fogRange: [7, 36], fill: [.26, .2, .15] };
mood(MOOD_CAMAS);
const madeira = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#6a4a34'); for (let y = 0; y < 256; y += 32) { rect(g, 0, y, 256, 2, '#2a1a12'); for (let i = 0; i < 40; i++) rect(g, rnd() * 256, y + rnd() * 30, 20 + rnd() * 60, 1, 'rgba(30,15,8,.35)'); } speckle(g, 0, 0, 256, 256, 2000, .2, .1, 2); });
const terraT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#4a3020'); for (let i = 0; i < 50; i++) blot(g, rnd() * 256, rnd() * 256, 8 + rnd() * 30, pick([0x2a1a10, 0x6a4a2a, 0x3a2416]), .5); speckle(g, 0, 0, 256, 256, 5000, .35, .12, 3); });

// o corredor das camas (x = 300), o mesmo da parte 4: camas dos dois lados, de z = -2 a -56; a do Theo (esquerda, i = 44)
const CX = 300, NB = 46, ZB = (i) => -2 - i * 1.2, ZT = ZB(44), ZH = ZB(45);
const CAMAS_L = []; for (let z = 2; z > -62; z -= 8) CAMAS_L.push({ p: [CX, 2.6, z], r: 7.5, c: [1.3, .95, .55] });
CAMAS_L.push({ p: [CX - 1.8, 1.6, ZT], r: 3.4, c: [1.2, .85, .45] });
const MENINO = { skin: '#e2b08a', hair: '#3a2618' };
function rostoMenino(o) {
  const T = faceTex({ ...MENINO, mood: 'calm', ...(o.skin ? { skin: o.skin } : {}) }), g = T.image.getContext('2d'), M = 256;
  if (o.palido) { g.globalAlpha = .35; rect(g, 0, 0, 512, 256, '#b8c8d8'); g.globalAlpha = 1; }
  for (const s of [-1, 1]) {
    const x = M + s * 31;
    if (o.olhos === 'dorme') { g.fillStyle = '#c8c0c0'; g.beginPath(); g.ellipse(x, 121, 20, 15, 0, 0, 6.3); g.fill(); g.strokeStyle = '#3a2018'; g.lineWidth = 3; g.beginPath(); g.arc(x, 116, 13, .5, Math.PI - .5); g.stroke(); continue; }
    g.fillStyle = '#f8f4ec'; g.beginPath(); g.ellipse(x, 121, 16, 14, 0, 0, 6.3); g.fill(); g.fillStyle = '#080406'; g.beginPath(); g.arc(x, 121, 3, 0, 6.3); g.fill(); blot(g, x, 138, 18, 0x40304a, .45);
    if (o.lagrimas) { g.fillStyle = 'rgba(58,34,18,.92)'; g.fillRect(x - 3, 134, 6, 64); blot(g, x, 200, 7, 0x3a2414, .9); }
  }
  if (o.terra) { blot(g, M + 30, 212, 16, 0x3a2414, .9); for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(52,32,18,.9)'; g.fillRect(M + 24 + i * 6, 214, 4, 26 + i * 8); } }
  T.needsUpdate = true; return T;
}
const FACE_A = rostoMenino({ palido: true, terra: true }), FACE_B = rostoMenino({ palido: true, terra: true, skin: '#c08a68' });
const placaT = (l1, l2) => tex(256, 128, (g) => { rect(g, 0, 0, 256, 128, '#e8dcc0'); grime(g, 0, 0, 256, 128, 10, .3); rect(g, 0, 0, 256, 6, '#6a5030'); rect(g, 0, 122, 256, 6, '#6a5030'); words(g, l1, 128, 48, 40, '#2a1a10', { max: 236 }); if (l2) words(g, l2, 128, 96, 24, '#4a2a18', { max: 236 }); }, { mip: false });
const PLACA_GEN = tex(256, 128, (g) => { rect(g, 0, 0, 256, 128, '#e0d4b8'); grime(g, 0, 0, 256, 128, 10, .3); rect(g, 30, 30, 196, 14, '#4a3a2a'); rect(g, 50, 76, 156, 10, '#6a5a4a'); }, { mip: false });
const PLACAS = { 44: placaT('THEO', 'MÃE AINDA NÃO'), 45: placaT('HELENA', 'RESERVADA') };
const ALVO_H = [-.25, ZT + 1.5];                                // onde a Helena fica, em coordenadas do corredor
const deit = group(scene, CX, 0, 0), sent = group(scene, CX, 0, 0), vir = group(scene, CX, 0, 0);
{ const g = group(scene, CX, 0, 0), RL = { lamps: CAMAS_L.map((l) => ({ ...l, p: [l.p[0] - CX, l.p[1], l.p[2]] })) };
  new Build().quad([-2.8, 0, 4], [2.8, 0, 4], [2.8, 0, -64], [-2.8, 0, -64], 4, 40, [0, 0, 3, 34]).mesh(mat({ map: terraT, baked: true }), g, RL);
  new Build().quad([-2.8, 0, 4], [-2.8, 0, -64], [-2.8, 3.2, -64], [-2.8, 3.2, 4], 40, 3, [0, 0, 34, 2]).quad([2.8, 0, -64], [2.8, 0, 4], [2.8, 3.2, 4], [2.8, 3.2, -64], 40, 3, [0, 0, 34, 2])
    .quad([-2.8, 3.2, -64], [2.8, 3.2, -64], [2.8, 3.2, 4], [-2.8, 3.2, 4], 3, 40, [0, 0, 3, 34]).mesh(mat({ map: terraT, tint: '#a08870', baked: true }), g, RL);
  const cama = new Build().ink('#5a4434'), lenc = new Build(), cab = new Build().ink(MENINO.skin), cab2 = new Build().ink('#c08a68'), cabelo = new Build().ink(MENINO.hair), fa = new Build().region(.27, 0, .73, 1), fb = new Build().region(.27, 0, .73, 1), pl = new Build();
  for (let i = 0; i < NB; i++) for (const s of [-1, 1]) {
    const z = ZB(i), hx = s * 2.2, cx = s * 1.75;
    cama.box(1.4, .3, .7, cx, .15, z).box(.06, .55, .7, s * 2.45, .28, z);
    lenc.ink(pick(['#d8d0c0', '#c8c0b0', '#b8b4a8'])).box(1.3, .1, .64, cx, .35, z).box(.3, .08, .5, s * 2.25, .44, z);
    if (s === -1 && i >= 44) continue;
    lenc.ink(pick(['#6a5a4a', '#5a4a5a', '#4a5a6a', '#7a5a3a'])).box(.9, .1, .62, s * 1.55, .45, z);
    (i % 3 ? cab : cab2).box(.24, .2, .26, hx, .52, z); cabelo.box(.08, .2, .27, s * 2.33, .54, z);
    const f = i % 3 ? fa : fb;
    if (s < 0) f.quad([hx + .12, .621, z + .12], [hx + .12, .621, z - .12], [hx - .12, .621, z - .12], [hx - .12, .621, z + .12]);
    else f.quad([hx - .12, .621, z - .12], [hx - .12, .621, z + .12], [hx + .12, .621, z + .12], [hx + .12, .621, z - .12]);
    if (!(PLACAS[i] && s < 0)) { const x = s * 1.035; if (s < 0) pl.quad([x, .2, z + .14], [x, .2, z - .14], [x, .34, z - .14], [x, .34, z + .14]); else pl.quad([x, .2, z - .14], [x, .2, z + .14], [x, .34, z + .14], [x, .34, z - .14]); }
  }
  cama.mesh(mat({ map: madeira, baked: true }), g, RL); lenc.mesh(mat({ map: CLOTH, baked: true }), g, RL); pl.mesh(mat({ map: PLACA_GEN, baked: true }), g, RL);
  cab.mesh(mat({ baked: true }), deit, RL); cab2.mesh(mat({ baked: true }), deit, RL); cabelo.mesh(mat({ map: CLOTH, baked: true }), deit, RL);
  fa.mesh(mat({ map: FACE_A, baked: true }), deit, RL); fb.mesh(mat({ map: FACE_B, baked: true }), deit, RL);
  for (const [i, T] of Object.entries(PLACAS)) { const z = ZB(+i), x = -1.03; new Build().quad([x, .18, z + .17], [x, .18, z - .17], [x, .36, z - .17], [x, .36, z + .17]).mesh(mat({ map: T, glow: .35 }), g); }
  for (let z = 2; z > -62; z -= 8) new Build().ink('#ffd890').ball(.1, .1, .1, 8, 6).ink('#2a2a2a').box(.02, .5, .02, 0, .3, 0).mesh(mat({ unlit: true, glow: 1 }), group(g, 0, 2.7, z));
  new Build().ink('#ffe0a0').ball(.12, .12, .12, 8, 6).mesh(mat({ unlit: true, glow: 1.5 }), group(g, -1.8, 1.7, ZT));
  // as crianças sentadas: uma versão olhando para o corredor, outra virada para a Helena
  for (const [par, alvo] of [[sent, null], [vir, ALVO_H]]) {
    const corpo = new Build(), c1 = new Build().ink(MENINO.skin), c2 = new Build().ink('#c08a68'), ca = new Build().ink(MENINO.hair), f1 = new Build().region(.27, 0, .73, 1), f2 = new Build().region(.27, 0, .73, 1);
    for (let i = 0; i < NB; i++) for (const s of [-1, 1]) {
      if (s === -1 && i >= 44) continue;
      const x = s * 1.95, z = ZB(i), ry = alvo ? Math.atan2(alvo[0] - x, alvo[1] - z) : Math.atan2(-s, 0);
      for (const b of [corpo, c1, c2, ca, f1, f2]) b.at(x, 0, z, 0, ry, 0);
      corpo.ink(pick(['#c8c0b0', '#a8b0c0', '#b8a890'])).box(.34, .4, .2, 0, .62, 0);
      (i % 3 ? c1 : c2).box(.26, .26, .26, 0, .96, 0); ca.box(.28, .07, .28, 0, 1.11, 0).box(.28, .22, .05, 0, .99, -.14);
      (i % 3 ? f1 : f2).quad([-.12, .85, .131], [.12, .85, .131], [.12, 1.08, .131], [-.12, 1.08, .131]);
    }
    corpo.mesh(mat({ map: CLOTH, baked: true }), par, RL); c1.mesh(mat({ baked: true }), par, RL); c2.mesh(mat({ baked: true }), par, RL); ca.mesh(mat({ map: CLOTH, baked: true }), par, RL);
    f1.mesh(mat({ map: FACE_A, baked: true }), par, RL); f2.mesh(mat({ map: FACE_B, baked: true }), par, RL);
  }
}
// escombros do teto (a lembrança de 1994): caem a partir de t, só no flashback
const ZF = ZB(10), T_CAI = WTN(6, 'caiu') - .25;
const ESC = Array.from({ length: 34 }, () => { const w = rr(.12, .5), h = rr(.08, .3), g = group(scene); new Build().ink(pick(['#5a4030', '#3a2a1e', '#7a6a58'])).box(w, h, rr(.12, .5)).mesh(mat({ map: terraT }), g); return { g, h, x: CX + rr(-2.5, 2.5), z: ZF + rr(-7, 4), t0: T_CAI + rnd() * 2.4, r: rr(-6, 6) }; });

// ------------------------------------------------------------ gente
function cabeloLongo(p, cor, k = 1) {
  const H = p.H, b = new Build();
  b.at(0, .30 * H, -.20 * H).box(.98 * H, 1.15 * H * k, .42 * H);
  b.at(-.47 * H, .33 * H, .02 * H).box(.14 * H, .95 * H * k, .30 * H).at(.47 * H, .33 * H, .02 * H).box(.14 * H, .95 * H * k, .30 * H);
  b.mesh(mat({ map: CLOTH, tint: cor, glow: .12 }), p.head, { crease: 60 });
}
const faceMat = (p) => { let m = null; p.head.traverse((o) => { const v = o.material && o.material.uniforms && o.material.uniforms.map && o.material.uniforms.map.value; if (v && v !== CLOTH && v !== KNIT && v.image && v.image.width === 512 && v.image.height === 256) m = o.material; }); return m; };
const HEL = { skin: '#d9a47e', hair: '#2a1a14', lips: '#a04a48' };
const helena = person({ ...HEL, style: 'short', top: '#3a5a7a', topTex: KNIT, pants: '#2a2a34', shoes: '#1a1418', head: 1.45, lift: .22, moods: ['calm', 'shock', 'focus'] }, scene);
cabeloLongo(helena, HEL.hair, .85);
const LISTRA = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#d8b040'); for (let y = 0; y < 128; y += 32) rect(g, 0, y, 128, 12, '#3a5a8a'); speckle(g, 0, 0, 128, 128, 600, .15, .1, 2); });
const crianca = () => { const p = person({ ...MENINO, style: 'short', top: '#ffffff', topTex: LISTRA, pants: '#3a4a6a', shoes: '#e8e4dc', head: 1.7, build: .85, lift: .2, moods: ['calm'] }, scene); p.g.scale.setScalar(.6); return p; };
const theo = crianca(), caio = crianca();
for (const p of [theo, caio]) { const H = p.H; new Build().at(0, .66 * H, -.06 * H).ball(.53 * H, .36 * H, .52 * H, 12, 6).at(0, .5 * H, -.3 * H).box(.9 * H, .5 * H, .3 * H).at(0, .86 * H, .36 * H, .3).box(.7 * H, .14 * H, .2 * H).mesh(mat({ map: CLOTH, tint: MENINO.hair, glow: .12 }), p.head, { crease: 60 }); }
const FT = faceMat(theo), THEO_DORME = rostoMenino({ olhos: 'dorme', palido: true }), THEO_ABRE = rostoMenino({ palido: true });
faceMat(caio).uniforms.map.value = rostoMenino({ lagrimas: true, terra: true });
const CIDA = { skin: '#c89070', hair: '#dcd8e0', old: true };
const cida = person({ ...CIDA, style: 'bun', top: '#6a4a5a', topTex: KNIT, pants: '#3a3040', head: 1.5, build: 1.12, lift: .2, moods: ['smug'] }, scene);
const RACHAS = Array.from({ length: 10 }, () => { const p = [[256 + rr(-110, 110), rr(30, 230)]]; for (let k = 0; k < 7; k++) { const [x, y] = p[p.length - 1]; p.push([x + rr(-24, 24), y + rr(-24, 24)]); } return p; });
const caraCida = (fase) => { const T = faceTex({ ...CIDA, mood: 'smug' }), g = T.image.getContext('2d'), M = 256;
  g.fillStyle = CIDA.skin; g.beginPath(); g.ellipse(M, 206, 52, 26, 0, 0, 6.3); g.fill();
  g.fillStyle = '#2a0a10'; g.beginPath(); g.moveTo(M - 66, 186); g.quadraticCurveTo(M, 258, M + 66, 186); g.quadraticCurveTo(M, 216, M - 66, 186); g.fill();
  g.fillStyle = '#e6d8b0'; g.beginPath(); g.moveTo(M - 54, 193); g.quadraticCurveTo(M, 234, M + 54, 193); g.quadraticCurveTo(M, 212, M - 54, 193); g.fill();
  blot(g, M - 40, 200, 10, 0x3a2414, .8);
  if (fase >= 2) for (const [i, p] of RACHAS.entries()) if (i % 2 === 0) { const [x, y] = p[3]; blot(g, x, y, 26, 0x6a4a2c, 1); blot(g, x + 6, y + 4, 18, 0x4a3020, .9); speckle(g, x - 24, y - 24, 48, 48, 160, .4, .2, 2); }
  if (fase >= 1) { g.strokeStyle = '#140a06'; g.lineWidth = 3; for (const p of RACHAS) { g.beginPath(); g.moveTo(...p[0]); for (const q of p.slice(1)) g.lineTo(...q); g.stroke(); } }
  T.needsUpdate = true; return T; };
const FC = faceMat(cida), CIDA_F = [caraCida(0), caraCida(1), caraCida(2)];
const panela = group(scene);
new Build().ink('#9a9aa6').tube(.16, .16, .18, 14).ink('#3a2a20').at(0, .17, 0).tube(.15, .15, .005, 14).mesh(mat({ env: .6 }), panela);
const colher = group(scene);
new Build().ink('#c8c8d0').box(.015, .01, .2, 0, 0, -.1).ball(.03, .012, .04, 8, 4).ink('#3a2414').at(0, .01, 0).ball(.025, .01, .032, 8, 4).mesh(mat({ env: .5 }), colher);
const air = new Sprites(400, scene);

// ------------------------------------------------------------ poses (tudo a partir de t)
const v1 = new V3(), v2 = new V3();
const lado = (p, x, z, ry, y = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
const reachW = (p, sd, x, y, z, pole) => { p.g.updateMatrixWorld(true); const a = new V3(x, y, z); p.torso.worldToLocal(a); p.reach(sd, a.x, a.y, a.z, pole); };
const T_FLASH0 = SN(6) - .1, T_FLASH1 = SN(7) - .1, T_SENTA = WTN(22, 'sentaram') - .05, T_VIRA = WTN(23, 'viraram') - .05, T_ABRE = WTN(28, 'abriu') + .1, T_FIM = WTN(31, 'fi') + .22;
const flashback = (t) => t >= T_FLASH0 && t < T_FLASH1;
const CIDA_P = [CX - 1.95, ZT + .62], HEL_P = [CX + ALVO_H[0], ALVO_H[1]], CAIO_P = [CX + .35, ZT + 2.4];
const RY_FEED = 3.52, RY_TALK = Math.atan2(HEL_P[0] - CIDA_P[0], HEL_P[1] - CIDA_P[1]);
const RY_H_CIDA = Math.atan2(CIDA_P[0] - HEL_P[0], CIDA_P[1] - HEL_P[1]), RY_H_CAIO = Math.atan2(CAIO_P[0] - HEL_P[0], CAIO_P[1] - HEL_P[1]);
const bocaTheo = () => theo.head.localToWorld(new V3(0, theo.H * .15, theo.H * .5));
const rostoTheo = () => theo.head.localToWorld(new V3(0, theo.H * .5, 0));
function poseTudo(t) {
  const fb = flashback(t);
  deit.visible = !fb && t < T_SENTA; sent.visible = fb || (t >= T_SENTA && t < T_VIRA); vir.visible = !fb && t >= T_VIRA;
  for (const e of ESC) { e.g.visible = fb; const d = Math.max(0, t - e.t0), y = Math.max(e.h / 2, 3.3 + e.h - 4.9 * d * d); e.g.position.set(e.x, y, e.z); e.g.rotation.set(e.r * Math.min(d, .7), e.r * .5 * Math.min(d, .7), 0); }
  for (const p of [helena, theo, caio, cida]) p.g.visible = !fb; panela.visible = colher.visible = !fb;
  if (fb) return;
  // o Theo deitado na cama 44; os olhos abrem na fala 28
  theo.g.rotation.order = 'YXZ'; theo.g.rotation.set(-Math.PI / 2, Math.PI / 2, 0); theo.g.position.set(CX - 1.18, .45, ZT); POSE.idle(theo, 0); theo.head.rotation.set(0, 0, 0);
  for (const s of ['L', 'R']) theo.arm[s].sh.rotation.set(0, 0, theo.arm[s].s * .1); theo.torso.scale.set(1, 1, 1 + .07 * Math.max(0, Math.sin(t * 2.4)));
  FT.uniforms.map.value = t >= T_ABRE ? THEO_ABRE : THEO_DORME;
  // a Helena em pé no corredor; vira para o Caio nas falas 18 a 21 e na palavra "Caio" da 26
  const olhaCaio = (t >= SN(18) - .1 && t < SN(22) - .1) || (t >= WTN(26, 'caio') - .1 && t < WTN(26, 'colher') - .1);
  lado(helena, ...HEL_P, olhaCaio ? RY_H_CAIO : RY_H_CIDA); POSE.idle(helena, t); helena.setMood(t >= SN(10) - .1 && t < SN(30) - .1 ? 'focus' : 'shock'); helena.head.rotation.set(olhaCaio ? 0 : .15, 0, 0);
  // o Caio atrás, chorando terra; treme quando grita
  lado(caio, ...CAIO_P, -2.45); POSE.idle(caio, t * .5); const grita = t >= SN(14) - .1 && t < EN(14) + .2;
  caio.head.rotation.set(-.15 + (grita ? .04 * Math.sin(t * 40) : 0), .1 * Math.sin(t * 7) * (t >= SN(19) - .1 ? 1 : 0), 0);
  if (grita) { reachW(caio, 'L', caio.g.position.x - .25, .55, caio.g.position.z - .25, [.5, -.8, 0]); reachW(caio, 'R', caio.g.position.x + .1, .55, caio.g.position.z - .3, [-.5, -.8, 0]); }
  // a Cida ajoelhada entre as camas: alimenta, vira para a Helena (falas 3 a 17), volta para o Theo
  const vira = smooth(SN(3) - .45, SN(3) + .1, t) * (1 - smooth(SN(18) - .3, SN(18) + .3, t)), ry = lerp(RY_FEED, RY_TALK, vira);
  lado(cida, ...CIDA_P, ry, -.48); POSE.idle(cida, t * .3); cida.torso.rotation.set(.3 * (1 - vira), 0, 0); cida.head.rotation.set(.2 * (1 - vira), 0, 0); cida.setMood('smug');
  FC.uniforms.map.value = CIDA_F[t < WTN(8, 'rachou') ? 0 : t < WTN(9, 'só') ? 1 : 2];
  const boca = bocaTheo(), chega = smooth(SN(27), WTN(27, 'theo') + .2, t), bowl = boca.clone().add(new V3(0, .16 * (1 - chega) + .025, 0));
  cida.g.updateMatrixWorld(true); cida.torso.getWorldPosition(v1);
  if (vira > .5) { const f = [Math.sin(ry), Math.cos(ry)]; bowl.set(v1.x + f[0] * .35, v1.y + .05, v1.z + f[1] * .35); }
  const u = v1.clone().sub(bowl).setY(0).normalize(), mao = bowl.clone().add(u.clone().multiplyScalar(.2));
  reachW(cida, 'R', mao.x, mao.y, mao.z, [-.5, -.8, 0]); colher.position.copy(bowl); colher.rotation.set(0, Math.atan2(-u.x, -u.z), 0);
  if (t >= WTN(16, 'diz') - .1 && t < EN(16) + .3) reachW(cida, 'L', lerp(v1.x, CAIO_P[0], .3), v1.y + .25, lerp(v1.z, CAIO_P[1], .3), [.5, -.6, 0]);
  panela.position.set(CX - 1.55, 0, ZT + .7);
}

// ------------------------------------------------------------ câmera e planos
const C = stage.cam;
function cam(px, py, pz, lx, ly, lz, fov = 45, roll = 0) { C.position.set(px, py, pz); C.up.set(0, 1, 0); C.lookAt(lx, ly, lz); if (roll) C.rotateZ(roll); C.fov = fov; }
const rosto = (p) => { const v = p.head.getWorldPosition(new V3()), s = p.g.scale.y; v.y += p.H * .5 * s; return v; };
function frente(p, d, side = 0, dy = 0, fov = 40, roll = 0) { const r = rosto(p), a = p.g.rotation.y + p.head.rotation.y, fx = Math.sin(a), fz = Math.cos(a); cam(r.x + fx * d + fz * side, r.y + dy, r.z + fz * d - fx * side, r.x, r.y, r.z, fov, roll); }
const sentada = (s, i, d, fov = 38) => { const x = s * 1.95, z = ZB(i), ry = Math.atan2(ALVO_H[0] - x, ALVO_H[1] - z); cam(CX + x + Math.sin(ry) * d, .98, z + Math.cos(ry) * d, CX + x, .96, z, fov); };
const deCima = (d, fov = 38) => { const r = rostoTheo(); cam(r.x + .25 * d / .45, r.y + d, r.z + .08, r.x, r.y, r.z, fov); };
const treme = (t, k) => k * Math.sin(t * 37) * Math.sin(t * 23);
const SHOTS = [
  [0, (t, u) => cam(CX + .05 * Math.sin(t * 17), 1.45, lerp(-40, ZT + 4.4, smooth(0, 2.6, u)), CX - 1.2, .7, ZT, 50)],             // recap: o corredor até a cama
  [SN(2) - .1, (t, u) => { const p = colher.position; cam(p.x + .3, p.y + .14, p.z + .26 - .05 * u, p.x, p.y - .06, p.z, 40); }],    // a colher de terra
  [SN(3) - .1, (t, u) => frente(helena, .6 - .06 * Math.min(u, 1), 0, 0, 40)],                                                    // Era você.
  [SN(4) - .1, (t, u) => frente(cida, .7 - .06 * Math.min(u, 1.5), .06, -.04, 40)],                                               // eu sempre fui eu
  [SN(5) - .1, (t, u) => frente(cida, .78, -.22, .03, 40)],                                                                       // a zeladora
  [T_FLASH0, (t, u) => cam(CX + .3 + treme(t, .06), 1.6 + treme(t + 1, .05), ZF + 4.5, CX - .4, .9, ZF - 6, 54, treme(t, .03))],  // 1994: o teto caiu
  [WTN(6, 'crianças') - .1, (t, u) => cam(CX - .9 + treme(t, .05), 1.05, ZB(7) + 1.3, CX - 1.95, .95, ZB(7) - .2, 42, treme(t, .04))],
  [T_FLASH1, (t, u) => cam(CX + .3, 1.5, ZT + 2.7, CX - 1.9, .75, ZT + .5, 44)],                                                 // não queria que dormissem sozinhas
  [SN(8) - .1, (t, u) => frente(cida, .72 - .1 * Math.min(u, 1.5), .06, 0, 38)],                                                  // a pele rachou
  [SN(9) - .1, (t, u) => frente(cida, .55, 0, .02, 36)],                                                                          // terra seca
  [SN(10) - .1, (t, u) => frente(cida, .8, .18, -.06, 42)],                                                                       // criança precisa de mãe
  [SN(11) - .1, (t, u) => frente(cida, .58, -.12, 0, 40)],
  [SN(12) - .1, (t, u) => frente(cida, .55 - .08 * Math.min(u, 1.5), 0, 0, 38)],                                                  // trinta anos com frio
  [SN(13) - .1, (t, u) => cam(CAIO_P[0] - .6, 1.25, CAIO_P[1] - 1.5, CAIO_P[0], .85, CAIO_P[1], 44, treme(t, .02))],                // o Caio gritou
  [SN(14) - .1, (t, u) => frente(caio, .5 - .12 * smooth(WTN(14, 'nunca') - SN(14), WTN(14, 'nunca') - SN(14) + .3, u), 0, 0, 40, treme(t, .05))],
  [SN(15) - .1, (t, u) => frente(cida, .62, .1, 0, 40)],                                                                          // devolvo, sim. Hoje.
  [SN(16) - .1, (t, u) => cam(CX + .6, 1.5, ZT - 2.2, CX - 1.1, .75, ZT + 1.2, 54)],                                // diz pro Caio
  [SN(17) - .1, (t, u) => cam(CX - .5, 1.45, ZT - 1.4, CX - 1.75, .45, ZT, 44)],                                                  // e o Theo acorda
  [SN(18) - .1, (t, u) => cam(HEL_P[0] + .5, 1.7, HEL_P[1] - .6, CAIO_P[0], .8, CAIO_P[1], 44)],                                 // olhou pro Caio
  [SN(19) - .1, (t, u) => frente(caio, .44 - .06 * Math.min(u, 1), 0, 0, 38)],                                                    // chorava terra
  [SN(20) - .1, (t, u) => frente(caio, .5, .07, 0, 40)],
  [SN(21) - .1, (t, u) => frente(caio, .38, 0, 0, 36)],
  [SN(22) - .1, (t, u) => cam(CX + .2, 2.1, ZT - .6, CX, .5, ZT + 12, 52)],                                                       // todas sentaram
  [SN(23) - .1, (t, u) => { const a = -1.5 + u * 1.1, c = [CX, 1.25, ZT + 3.2]; cam(...c, c[0] + 5 * Math.sin(a), .95, c[2] + 5 * Math.cos(a), 54); }],   // as cabeças viram (giro)
  [SN(24) - .1, (t, u) => cam(CX - .6, 1.75, ZT + 2.0, CX, .95, ZT + 14, 50)],                                                    // Diz.
  [WTN(25, 'diz', 0) - .05, (t, u) => sentada(-1, 41, .62)],
  [WTN(25, 'diz', 1) - .05, (t, u) => sentada(1, 42, .58)],
  [WTN(25, 'diz', 2) - .05, (t, u) => sentada(-1, 38, .5, 44)],
  [SN(26) - .1, (t, u) => frente(helena, .62, .05, 0, 40)],                                                                       // olhou para o Theo...
  [WTN(26, 'theo') - .1, (t, u) => deCima(.5)],
  [WTN(26, 'caio') - .1, (t, u) => frente(caio, .45, 0, 0, 38)],
  [WTN(26, 'colher') - .1, (t, u) => { const p = colher.position; cam(p.x + .28, p.y + .16, p.z + .22, p.x, p.y - .04, p.z, 40); }],
  [SN(27) - .1, (t, u) => { const r = rostoTheo(); cam(r.x + .42, r.y + .42, r.z + .3, r.x, r.y, r.z, 40); }],                      // a colher chega à boca
  [SN(28) - .1, (t, u) => deCima(.52 - .05 * Math.min(u, 1), 38)],                                                                // ele abriu os olhos
  [SN(29) - .1, (t, u) => deCima(.45, 36)],                                                                                     // Mãe, não.
  [SN(30) - .1, (t, u) => frente(helena, .6 - .08 * Math.min(u, 1.2), 0, 0, 40)],                                                // a Helena abriu a boca
  [SN(31) - .1, (t, u) => frente(helena, .66, 0, 0, 40)],
];
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; return i; };

// ------------------------------------------------------------ camada Reels
const FALA = [3, 4, 5, 6, 7, 10, 11, 12, 14, 15, 16, 17, 20, 21, 24, 25, 29, 31];
const KEY = /^(theo|helena|cida|caio|colher|terra|você|zeladora|orfanato|teto|caiu|crianças|presas|sozinhas|pele|rosto|rachou|seca|mãe|filho|calor|trinta|anos|frio|gritou|mente|nunca|devolve|ninguém|hoje|acorda|inteiro|chorava|assim|sentaram|centenas|cabeças|viraram|diz|boca|olhos)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|das|dos|que|pro|pra|se|um|uma|em|na|no|nas|nos|por|não|às|à|só|é|com|para|ele|ela|mas|me|meu|seu|ao|pelo|eu|tô)$/i;
const CH = [];
TL.forEach((L) => {
  let cur = null;
  L.w.forEach((w) => {
    const tx = w.w.replace(/[.,:!?…]/g, '');
    const full = cur && (((cur.words.length >= 3 || cur.len + tx.length > 13) && !GLUE.test(cur.words[cur.words.length - 1])) || cur.words.length >= 4 || cur.len + tx.length > 16);
    if (!cur || full) { cur = { t: w.t, words: [], len: 0, n: L.n }; CH.push(cur); }
    cur.words.push(tx); cur.len += tx.length + 1;
  });
  if (cur) cur.lineEnd = L.e;
});
const ehFala = (c) => c && FALA.includes(c.n);
CH.forEach((c, i) => { const nx = CH[i + 1]; c.e = c.lineEnd !== undefined ? c.lineEnd + .25 : nx.t; if (nx && c.e > nx.t) c.e = nx.t; const first = ehFala(c) && (!CH[i - 1] || CH[i - 1].n !== c.n), last = ehFala(c) && (!nx || nx.n !== c.n);
  c.html = (first ? '“' : '') + c.words.map((w) => KEY.test(w) ? `<span class="k">${w.toUpperCase()}</span>` : w.toUpperCase()).join(' ') + (c.n === 31 && last ? '—' : '') + (last ? '”' : ''); });
const BIG = [
  { t: WTN(6, 'teto'), e: EN(6) + .3, txt: '1994', red: true },
  { t: WTN(8, 'rachou'), e: EN(8) + .3, txt: 'RACHOU', stamp: true },
  { t: WTN(9, 'terra'), e: EN(9) + .5, txt: 'TERRA SECA', stamp: true },
  { t: WTN(12, 'trinta'), e: EN(12) + .4, txt: '30 ANOS', sub: 'COM FRIO', red: true },
  { t: WTN(14, 'nunca'), e: EN(14) + .2, txt: 'NUNCA DEVOLVE', stamp: true },
  { t: WTN(15, 'hoje'), e: EN(15) + .25, txt: 'HOJE', red: true },
  { t: WTN(16, 'diz'), e: WTN(16, 'diz') + .5, txt: 'DIZ', red: true },
  { t: WTN(17, 'inteiro'), e: EN(17) + .3, txt: 'INTEIRO', stamp: true },
  { t: WTN(24, 'diz'), e: EN(24) + .2, txt: 'DIZ.', red: true },
  { t: WTN(25, 'diz', 0), e: WTN(25, 'diz', 1) - .05, txt: 'DIZ.', red: true },
  { t: WTN(25, 'diz', 1), e: WTN(25, 'diz', 2) - .05, txt: 'DIZ.', red: true },
  { t: WTN(25, 'diz', 2), e: EN(25) + .4, txt: 'DIZ.', red: true },
  { t: WTN(29, 'não'), e: EN(29) + .4, txt: 'MÃE, NÃO', stamp: true },
];
const PUNCH = [.2, WTN(2, 'colher'), SN(3), WTN(5, 'zeladora'), WTN(6, 'caiu'), WTN(6, 'crianças'), WTN(7, 'sozinhas'), WTN(8, 'rachou'), WTN(9, 'terra'), WTN(10, 'mãe'), WTN(11, 'filho'), WTN(11, 'calor'), WTN(12, 'trinta'), WTN(12, 'frio'),
  SN(13), WTN(14, 'mente'), WTN(14, 'nunca'), WTN(14, 'devolve'), WTN(15, 'hoje'), WTN(16, 'diz'), WTN(16, 'filho'), WTN(17, 'inteiro'), WTN(18, 'caio'), WTN(19, 'terra'), WTN(20, 'mãe'), WTN(21, 'assim'),
  T_SENTA, T_VIRA, WTN(24, 'diz'), WTN(25, 'diz', 0), WTN(25, 'diz', 1), WTN(25, 'diz', 2), WTN(26, 'theo'), WTN(26, 'caio'), WTN(26, 'colher'), WTN(27, 'boca'), T_ABRE, WTN(29, 'não'), WTN(30, 'boca'), WTN(31, 'fi')];
const FLASH = [T_FLASH0, WTN(6, 'caiu'), WTN(8, 'rachou'), T_SENTA, T_ABRE];
const FADES = [[T_FLASH0 - .12, T_FLASH0 - .02, T_FLASH0, T_FLASH0 + .1, 1], [T_FIM, T_FIM + .04, END, END + 1, 1]];
const CTA = EN(31) + .6;
const since = (t, list) => { let best = 1e9; for (const p of list) if (t >= p && t - p < best) best = t - p; return best; };
const kick = (t) => { const d = since(t, PUNCH); return d < 1.2 ? Math.exp(-d * 6) : 0; };
const capEl = $('cap'), bigEl = $('big'), topEl = $('top'), flashEl = $('flash'), fadeEl = $('fade'), ctaEl = $('cta'), parteEl = $('parte'), camEl = $('camui'), canvas = $('c');
function overlay(t) {
  const ci = CH.findIndex((c) => t >= c.t && t < c.e);
  capEl.innerHTML = ci >= 0 ? CH[ci].html : ''; capEl.style.visibility = ci >= 0 && t < T_FIM ? 'visible' : 'hidden'; capEl.className = 'stroke' + (ci >= 0 && ehFala(CH[ci]) ? ' outra' : '');
  if (ci >= 0) capEl.style.transform = `scale(${1 + .22 * Math.exp(-(t - CH[ci].t) * 16)})`;
  const B = BIG.find((b) => t >= b.t && t < b.e);
  bigEl.style.visibility = B && t < CTA ? 'visible' : 'hidden';
  if (B) { const d = t - B.t; bigEl.className = 'stroke' + (B.stamp ? ' stamp' : ''); bigEl.style.color = B.red ? '#ff3b2a' : ''; bigEl.innerHTML = B.txt + (B.sub ? `<small>${B.sub}</small>` : ''); bigEl.style.fontSize = `${Math.min(180, Math.floor((B.stamp ? 1000 : 1300) / B.txt.length))}px`; bigEl.style.transform = `scale(${1 + .6 * Math.exp(-d * 14)}) rotate(${B.stamp ? -6 : 0}deg)`; bigEl.style.opacity = Math.min(1, d * 12); }
  topEl.style.visibility = 'hidden'; camEl.style.visibility = 'hidden';
  parteEl.style.visibility = t < SN(3) - .1 ? 'visible' : 'hidden';
  canvas.style.filter = flashback(t) ? 'grayscale(1) contrast(1.45) brightness(.95)' : t >= SN(10) - .1 && t < SN(13) - .1 ? 'saturate(.55) hue-rotate(175deg) brightness(.85)' : t >= T_SENTA ? 'contrast(1.15) saturate(.85)' : '';
  const df = since(t, FLASH); flashEl.style.opacity = df < .2 ? (.85 * (1 - df / .2)).toFixed(3) : 0;
  let f = 0;
  for (const [a, b, c, d, o] of FADES) if (t >= a && t < d) f = Math.max(f, o * (t < b ? (t - a) / (b - a) : t < c ? 1 : (d - t) / (d - c)));
  fadeEl.style.opacity = f.toFixed(3);
  ctaEl.style.visibility = t >= CTA ? 'visible' : 'hidden'; if (t >= CTA) ctaEl.style.transform = `scale(${1 + .3 * Math.exp(-(t - CTA) * 12)})`;
}

// ------------------------------------------------------------ um quadro, só a partir de t
function luzes(t) {
  mood(MOOD_CAMAS); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  lampsNear(CAMAS_L, CX, C.position.z);
  flashLight(1, CX - 1.8, 1.5, ZT, 3, 1.0, .75, .4); flashLight(2, C.position.x, 2.2, C.position.z - 1.5, 3.5, .35, .28, .2);
  if (t >= SN(4) - .1 && t < SN(13) - .1) { const r = rosto(cida), a = cida.g.rotation.y; flashLight(3, r.x + Math.sin(a) * .35, r.y - .5, r.z + Math.cos(a) * .35, 1.6, 1.1, .6, .25); }
}
function pose(t) {
  const [t0, plano] = SHOTS[shotAt(t)];
  poseTudo(t); plano(t, t - t0); luzes(t);
  const k = kick(t); C.fov *= 1 - .13 * k; C.rotateZ(.02 * k * Math.sin(t * 50)); C.updateProjectionMatrix();
  air.begin();
  for (let i = 0; i < 30; i++) { const a = mod(t * .05 + i / 30, 1); air.put(3, C.position.x + 2.5 * Math.sin(i * 3.7), .3 + 2.4 * a, C.position.z - 1 - 6 * mod(i * .41, 1), .03, .6, .5, .35, .5 * Math.sin(a * Math.PI)); }
  if (flashback(t)) for (let i = 0; i < 120; i++) { const a = mod(t * .4 + i / 120, 1); air.put(0, CX + 2.6 * Math.sin(i * 2.3), 3.1 - 3 * a, ZF - 6 + 10 * mod(i * .37, 1), .25 + .3 * a, .55, .5, .45, .35 * Math.sin(a * Math.PI)); }
  else if (t < SN(3) || (t >= SN(26) && t < SN(28))) for (let i = 0; i < 5; i++) { const a = mod(t * 1.1 + i / 5, 1), p = colher.position; air.put(3, p.x, p.y - .02 - .3 * a * a, p.z, .012, .25, .15, .08, 1 - a); }
  if (t >= WTN(8, 'rachou') && t < SN(10)) { const r = rosto(cida); for (let i = 0; i < 12; i++) { const a = mod(t * .7 + i / 12, 1); air.put(3, r.x + .12 * Math.sin(i * 4.1), r.y + .05 - .9 * a * a, r.z + .12 * Math.cos(i * 2.7), .015, .5, .35, .2, 1 - a); } }
  air.end();
}
// capas: A = a Helena de boca aberta (as duas palavras); B = a colher na boca do Theo de olhos abertos
const CAPAS = { A: ['SÓ PRECISA DE', 'DUAS', 'palavras: <span class="red">MEU FILHO</span>'], B: ['A COLHER', 'CHEGOU NA BOCA', 'dele. E ele <span class="red">ACORDOU</span>'] };
function poseCapa() {
  const t = SPEC.capa === 'A' ? SN(30) + .3 : SN(28) + .6; poseTudo(t);
  if (SPEC.capa === 'A') { helena.setMood('shock'); const r = rosto(helena), a = helena.g.rotation.y; cam(r.x + Math.sin(a) * .62 - .02, r.y - .06, r.z + Math.cos(a) * .62, r.x, r.y - .01, r.z, 40); }
  else { const r = rostoTheo(); cam(r.x + .3, r.y + .4, r.z + .2, r.x + .02, r.y - .02, r.z, 40); }
  luzes(t); flashLight(4, C.position.x, C.position.y + .3, C.position.z, 2, .7, .55, .4);
  C.updateProjectionMatrix(); air.begin(); air.end();
}
function capa() {
  const c = CAPAS[SPEC.capa]; for (const id of ['cap', 'big', 'top', 'cta', 'parte', 'camui']) $(id).style.visibility = 'hidden';
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  $('l1').innerHTML = c[0]; $('l2').innerHTML = c[1]; $('l3').innerHTML = c[2]; canvas.style.filter = 'contrast(1.1)';
  const a = $('arrow'); a.style.left = '600px'; a.style.top = '1090px'; a.style.transform = 'rotate(10deg)';
}
function renderAt(t) {
  if (SPEC.capa) { stage.render(.5, poseCapa, { ghost: 0 }); capa(); return; }
  const [t0] = SHOTS[shotAt(t)]; stage.render(t, pose, { ghost: t - 1 / 45 < t0 ? 0 : .22, back: 1 / 45 }); overlay(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
