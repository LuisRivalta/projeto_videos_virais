// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-151524-9475
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena da Desaparecida parte 2 v2
// Assunto            : Cena PS2 da parte 2 com as falas novas (braco da mae, escuro, mae sumindo, cartazes no chao)
// Origem             : solicitacao do usuario
// Motivo             : O video precisava passar de 61 s para monetizar
// Criado em          : 2026-12-18 14:23:33
// Ultima modificacao : 2026-12-18 14:50:27
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  CENA: "Desaparecida", parte 2. Lembrança do cartaz, a sala trancada com o relógio, o apagão e a rua das Acácias  ██
// ██  à noite com a outra Bia colando o cartaz. Montada depois do STYLE KIT pelo ferramentas\ps2_longo.               ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const TL = SPEC.tl.linhas, END = SPEC.tl.total;
// v2 (61 s+): falas novas 10, 15, 16 e 19. S/E/WT continuam na numeração da v1 (mapa M); SN/EN/WTN usam a nova.
const M = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 17, 18, 20, 21, 22, 23, 24];
const SN = (n) => TL[n - 1].s, EN = (n) => TL[n - 1].e;
const WTN = (n, w, k = 0) => { const x = TL[n - 1].w.filter((o) => o.w.toLowerCase().includes(w))[k]; if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };
const S = (n) => SN(M[n]), E = (n) => EN(M[n]), WT = (n, w, k = 0) => WTN(M[n], w, k);
const ang = (x, z) => { const a = Math.atan2(x, z); return a < 0 ? a + 2 * Math.PI : a; };

const stage = new Stage($('c')), scene = stage.scene, LAMPS = [], ROOM = [], RX = 200;
const MOOD_RUA = { sky: [.20, .20, .34], ground: [.09, .08, .13], key: [.14, .13, .24], keyDir: [-.5, .6, -.4], fog: [.07, .06, .13], fogRange: [10, 58], fill: [.24, .23, .31] };
const MOOD_SALA = { sky: [.15, .14, .22], ground: [.08, .07, .11], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [.02, .02, .04], fogRange: [90, 220], fill: [.20, .19, .25] };
mood(MOOD_RUA);
nightSky(scene, { top: [.02, .03, .10], mid: [.07, .06, .18], low: [.26, .14, .24], moon: [.5, .35, -.8] });

// ------------------------------------------------------------ gente
const BIA = { skin: '#c98e6a', hair: '#24160f', lips: '#a04a48' };
function cabeloLongo(p, cor) {
  const H = p.H, b = new Build();
  b.at(0, .30 * H, -.20 * H).box(.98 * H, 1.15 * H, .42 * H);
  b.at(-.47 * H, .33 * H, .02 * H).box(.14 * H, .95 * H, .30 * H).at(.47 * H, .33 * H, .02 * H).box(.14 * H, .95 * H, .30 * H);
  b.mesh(mat({ map: CLOTH, tint: cor, glow: .12 }), p.head, { crease: 60 });
}
const biaOpts = { ...BIA, style: 'short', top: '#55627e', pants: '#2a2c3c', head: 1.45, lift: .22, moods: ['calm', 'focus', 'shock'] };
const biaP = person({ ...biaOpts, shoes: BIA.skin }, scene); cabeloLongo(biaP, BIA.hair);     // em pé, descalça
const biaS = person({ ...biaOpts, shoes: '#e8e4dc' }, scene); cabeloLongo(biaS, BIA.hair);    // no sofá
const MAE = { skin: '#b67a56', hair: '#2e2018', style: 'bun', top: '#8a4a5e', topTex: KNIT, pants: '#3a3448', head: 1.4, build: 1.12, lift: .2, moods: ['calm'] };
const mae = person(MAE, scene);
// a outra Bia: magra, suja, a mesma blusa amarela, cabelo desgrenhado
const BIA2 = { skin: '#b48c7c', hair: BIA.hair, lips: '#7a4a50' };
const SUJO = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#e6e2da'); speckle(g, 0, 0, 256, 256, 6000, .25, .15, 2); for (let i = 0; i < 26; i++) blot(g, rnd() * 256, rnd() * 256, 8 + rnd() * 30, 0x5a4030, .2 + rnd() * .3); });
const bia2 = person({ ...BIA2, style: 'short', top: '#f2c230', topTex: SUJO, pants: '#3a3440', shoes: '#7a5a48', head: 1.45, build: .82, lift: .14, moods: ['calm'] }, scene);
cabeloLongo(bia2, BIA.hair);
{ const H = bia2.H, b = new Build(); for (let i = 0; i < 9; i++) b.at(rr(-.5, .5) * H, rr(.5, .95) * H, rr(-.4, .05) * H, rr(-.7, .7), rr(-.6, .6), rr(-.9, .9)).box(.07 * H, .38 * H, .05 * H); b.mesh(mat({ map: CLOTH, tint: BIA.hair, glow: .1 }), bia2.head, { crease: 60 }); }
function rostoOutra(sorri) {                                    // olheira, sujeira, pupila pequena; com ou sem o sorriso
  const T = faceTex({ ...BIA2, mood: 'calm' }), g = T.image.getContext('2d'), M = 256;
  for (const s of [-1, 1]) {
    blot(g, M + s * 31, 143, 24, 0x2a1024, .6); blot(g, M + s * 31, 106, 22, 0x2a1024, .28);
    g.fillStyle = '#f2eadc'; g.beginPath(); g.ellipse(M + s * 31, 121, 15, 11, 0, 0, 6.3); g.fill();
    g.fillStyle = '#0c0810'; g.beginPath(); g.arc(M + s * 31, 121, 3.4, 0, 6.3); g.fill();
  }
  for (let i = 0; i < 16; i++) blot(g, M + rr(-85, 85), rr(50, 245), rr(6, 20), 0x4a3424, rr(.25, .5));
  g.fillStyle = BIA2.skin; g.globalAlpha = .92; g.beginPath(); g.ellipse(M, 206, 48, 26, 0, 0, 6.3); g.fill(); g.globalAlpha = 1;
  if (sorri) {
    g.fillStyle = '#240810'; g.beginPath(); g.moveTo(M - 54, 186); g.quadraticCurveTo(M, 252, M + 54, 186); g.quadraticCurveTo(M, 214, M - 54, 186); g.fill();
    g.fillStyle = '#efe4c8'; g.beginPath(); g.moveTo(M - 45, 194); g.quadraticCurveTo(M, 230, M + 45, 194); g.quadraticCurveTo(M, 212, M - 45, 194); g.fill();
    g.strokeStyle = 'rgba(70,40,30,.7)'; g.lineWidth = 1.6; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(M + k * 12, 196 + 10 - Math.abs(k) * 2.5); g.lineTo(M + k * 12, 214 - Math.abs(k) * 4); g.stroke(); }
  } else { g.strokeStyle = '#5a2a30'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(M - 20, 205); g.quadraticCurveTo(M, 208, M + 20, 205); g.stroke(); }
  T.needsUpdate = true; return T;
}
const ROSTO2 = { olha: rostoOutra(false), sorri: rostoOutra(true) };
let face2M = null;
bia2.head.traverse((o) => { const u = o.material && o.material.uniforms && o.material.uniforms.map, v = u && u.value; if (v && v !== CLOTH && v !== KNIT && v.image && v.image.width === 512 && v.image.height === 256) face2M = o.material; });

// ------------------------------------------------------------ o cartaz
const fotoBia = faceTex({ ...BIA, mood: 'calm' }).image;
function retrato(g, face, cx, cy, k, cabelo, roupa) {
  g.fillStyle = cabelo; g.beginPath(); g.ellipse(cx, cy + 6 * k, 96 * k, 128 * k, 0, 0, 6.3); g.fill(); g.fillRect(cx - 96 * k, cy + 6 * k, 192 * k, 150 * k);
  g.fillStyle = roupa; g.beginPath(); g.ellipse(cx, cy + 205 * k, 150 * k, 72 * k, 0, Math.PI, 0); g.fill(); g.fillRect(cx - 150 * k, cy + 200 * k, 300 * k, 60 * k);
  g.fillStyle = css(BIA.skin, .85); g.fillRect(cx - 22 * k, cy + 70 * k, 44 * k, 70 * k);
  g.save(); g.beginPath(); g.ellipse(cx, cy, 70 * k, 88 * k, 0, 0, 6.3); g.clip(); g.drawImage(face, 172, 40, 168, 212, cx - 74 * k, cy - 92 * k, 148 * k, 186 * k); g.restore();
  g.fillStyle = cabelo; g.beginPath(); g.ellipse(cx, cy - 74 * k, 78 * k, 34 * k, 0, 0, 6.3); g.fill();
}
const cartazT = tex(512, 726, (g) => {
  rect(g, 0, 0, 512, 726, '#f2eee2'); shade(g, 0, 0, 512, 726, 'rgba(255,250,235,0)', 'rgba(120,100,70,.22)');
  words(g, 'DESAPARECIDA', 256, 72, 80, '#c8141e', { max: 476 });
  const fx = 106, fy = 128, fw = 300, fh = 316;
  g.save(); g.beginPath(); g.rect(fx, fy, fw, fh); g.clip(); shade(g, fx, fy, fw, fh, '#a8bdd2', '#6a7f9a');
  retrato(g, fotoBia, 256, 268, 1, BIA.hair, '#f2c230'); speckle(g, fx, fy, fw, fh, 1600, .22, .14, 2); g.restore();
  g.strokeStyle = '#2a2430'; g.lineWidth = 4; g.strokeRect(fx, fy, fw, fh);
  words(g, 'BEATRIZ, 19 ANOS', 256, 482, 46, '#141018', { max: 460 });
  words(g, 'VISTA PELA ÚLTIMA VEZ:', 256, 528, 26, '#3a3440', { max: 440 });
  words(g, 'SEXTA-FEIRA, 23:40', 256, 563, 38, '#c8141e', { max: 460 });
  words(g, 'RUA DAS ACÁCIAS', 256, 601, 32, '#141018', { max: 440 });
  g.setLineDash([7, 6]); g.strokeStyle = '#6a6470'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 628); g.lineTo(512, 628); g.stroke();
  for (let i = 0; i < 8; i++) { const x = i * 64; g.beginPath(); g.moveTo(x, 628); g.lineTo(x, 726); g.stroke(); g.save(); g.translate(x + 32, 677); g.rotate(-Math.PI / 2); words(g, '(11) 90000-2340', 0, 0, 14, '#141018', { max: 92 }); g.restore(); }
  g.setLineDash([]); speckle(g, 0, 0, 512, 726, 2500, .12, .1, 2); for (let i = 0; i < 6; i++) blot(g, rr(0, 512), rr(0, 726), rr(20, 60), 0x8a7040, .10);
  for (const [x, y, a] of [[40, 18, -.5], [472, 18, .5]]) { g.save(); g.translate(x, y); g.rotate(a); rect(g, -34, -12, 68, 24, 'rgba(230,225,200,.55)'); g.restore(); }
}, { aniso: 8 });
const PW = .42, PH = .594;
const cartazGeo = new Build().quad([-PW / 2, -PH / 2, 0], [PW / 2, -PH / 2, 0], [PW / 2, PH / 2, 0], [-PW / 2, PH / 2, 0], 2, 3).geo();
const cartazM = mat({ map: cartazT, glow: .55 });
function cartaz(parent, x, y, z, ry, s = 1, rz = 0) { const m = new THREE.Mesh(cartazGeo, cartazM); m.position.set(x, y, z); m.rotation.set(0, ry, rz); m.scale.setScalar(s); parent.add(m); return m; }

// ------------------------------------------------------------ a rua, 23:40, vazia e com neblina
const city = group(scene), POLES = [];
for (let i = -1; i < 8; i++) { streetLamp(city, LAMPS, -5.15, -13 - i * 14, 0); POLES.push([-5.15, -13 - i * 14]); streetLamp(city, LAMPS, 5.15, -20 - i * 14, Math.PI); POLES.push([5.15, -20 - i * 14]); }
const SHP = { pad: shopTex('PADARIA', 'glass', '#7a5a3a', '#ffcf80', '#ffd9a0'), far: shopTex('FARMÁCIA', 'glass', '#3a6a5a', '#bfffe0', '#7dffb0'), s1: shopTex('', 'shutter', '#5a5468', '#000000'), s2: shopTex('', 'shutter', '#6a5a50', '#000000'), lav: shopTex('LAVANDERIA', 'shutter', '#4a5878', '#000000'), bar: shopTex('BAR', 'glass', '#7a3848', '#ffb45a', '#ff6a8a') };
const WL = [wallTex('brick', '#8a5a4a', '#c0a890'), wallTex('panel', '#6a6a8a', '#a0a4bc'), wallTex('brick', '#7a4a48', '#b8a49a'), wallTex('panel', '#7a6a5a', '#b0a090')];
{ let z = 16; const sh = [[SHP.s1, SHP.pad], [SHP.s2, SHP.s1], [SHP.lav, SHP.s2], [SHP.s1, SHP.bar], [SHP.far, SHP.s1]]; for (let i = 0; z > -118; i++) { const d = [14, 14, 21, 14, 14][i % 5]; building(city, LAMPS, -13, z - d / 2, 13, d, 7 + [3, 6, 1, 5, 8][i % 5], WL[i % 4], { e: sh[i % 5] }, { uo: i * .25, faces: 'e' }); building(city, LAMPS, 13, z - d / 2, 13, d, 7 + [5, 1, 7, 3, 6][i % 5], WL[(i + 2) % 4], { w: sh[(i + 2) % 5] }, { uo: i * .5, faces: 'w' }); z -= d; } }
building(city, LAMPS, 0, -126, 40, 12, 16, WL[1], {}, { faces: 's' });
neon(city, LAMPS, 'HOTEL', -6.3, 6.2, -52, 1.1, 4.2, 0x39e6ff, { face: 'z', vertical: true, range: 10 });
const asphalt = tex(512, 512, (g) => { rect(g, 0, 0, 512, 512, '#5c5a72'); speckle(g, 0, 0, 512, 512, 14000, .30, .20, 2); for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(20,16,34,${.1 + rnd() * .22})`; g.fillRect(rnd() * 480, rnd() * 480, 30 + rnd() * 110, 20 + rnd() * 80); } }, { aniso: 8 });
const paving = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#8a86a0'); speckle(g, 0, 0, 256, 256, 5000, .22, .16, 2); for (let i = 0; i < 4; i++) { rect(g, i * 64, 0, 3, 256, 'rgba(20,14,34,.7)'); rect(g, 0, i * 64, 256, 3, 'rgba(20,14,34,.7)'); } }, { aniso: 8 });
const flat = (b, x0, z0, x1, z1, y, s = 1.4) => b.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], Math.ceil((x1 - x0) / s), Math.ceil((z1 - z0) / s));
stage.dry.push(flat(new Build(), -4, -122, 4, 22, 0).mesh(wetMat(stage, asphalt, { metres: 8, wet: .85 }), scene, { lamps: LAMPS, amb: .9 }));
stage.dry.push(flat(flat(new Build(), -6.9, -122, -4, 22, .14), 4, -122, 6.9, 22, .14).mesh(wetMat(stage, paving, { metres: 4, wet: .5 }), scene, { lamps: LAMPS, amb: .95 }));
{ const kb = new Build().ink('#8d88a8'); for (let z = 22; z > -120; z -= 3) { kb.quad([4, 0, z - 3], [4, 0, z], [4, .145, z], [4, .145, z - 3]); kb.quad([-4, 0, z], [-4, 0, z - 3], [-4, .145, z - 3], [-4, .145, z]); } kb.mesh(BAKED_CLOTH, scene, { lamps: LAMPS }); }
{ const b = new Build().ink('#e8b83c'); for (let z = 20; z > -118; z -= 4.4) flat(b, -.09, z - 2.2, .09, z, .012, 2); const m = b.mesh(mat({ baked: true }), scene, { lamps: LAMPS }); stage.dry.push(m); }
for (const [x, z, p, y] of [[-3.0, -21, '#3a5a8a', Math.PI], [3.05, -9, '#8a3a3a', 0], [3.05, -46, '#4a7a5a', 0]]) { const c = car({ paint: p, lights: 0 }, scene); c.g.position.set(x, 0, z); c.g.rotation.y = y; }
const HERO = [-5.15, 1.55, -12.9], POSTE2 = [-5.15, -41], BX = -5.55, BZ = -12.45, BDX = -.6, BDZ = -33;
cartaz(city, ...HERO, 0);
for (const [x, z] of POLES) { if (x === -5.15 && (z === -13 || z === POSTE2[1])) continue; cartaz(city, x, 1.55, z + .1, 0, 1, rr(-.05, .05)); if (rnd() < .6) cartaz(city, x, 2.15, z + .1, 0, 1, rr(-.08, .08)); }
cartaz(city, POSTE2[0], 1.75, POSTE2[1] + .1, 0);                                                  // o que a outra Bia está colando
for (let z = -8; z > -70; z -= rr(3, 5)) { const n = 1 + (rnd() * 3 | 0); for (let k = 0; k < n; k++) { cartaz(city, -6.48, rr(1.4, 2.2), z - k * .47, Math.PI / 2, 1, rr(-.06, .06)); if (rnd() < .7) cartaz(city, 6.48, rr(1.4, 2.2), z - 1.7 - k * .47, -Math.PI / 2, 1, rr(-.06, .06)); } }
// a placa da esquina
const PLACA = [-4.45, 2.6, -37.5];
const placaT = tex(512, 160, (g) => { rect(g, 0, 0, 512, 160, '#eef0f4'); rect(g, 9, 9, 494, 142, '#1d4c9c'); words(g, 'RUA DAS ACÁCIAS', 256, 82, 64, '#ffffff', { max: 466 }); speckle(g, 0, 0, 512, 160, 1500, .14, .1, 2); grime(g, 0, 0, 512, 160, 20, .2); });
new Build().ink('#3a3848').tube(.035, .035, 2.8, 8).mesh(mat({}), group(city, PLACA[0], 0, PLACA[2]));
{ const pl = group(city, PLACA[0], PLACA[1], PLACA[2]); pl.rotation.y = .37; new Build().quad([-.52, -.16, .04], [.52, -.16, .04], [.52, .16, .04], [-.52, .16, .04]).mesh(mat({ map: placaT, glow: .7 }), pl); new Build().ink('#2a2a34').box(1.06, .34, .02, 0, 0, .02).mesh(mat({}), pl); }
// v2: cartazes espalhados pelo chão em volta de onde ela aparece
for (let i = 0; i < 70; i++) { const m = cartaz(city, rr(-3.8, 3.8), .02 + i * .0004, rr(-41, -27), 0); m.rotation.set(-Math.PI / 2, 0, rr(-3.1, 3.1)); }
{ const m = cartaz(city, BDX + .5, .03, BDZ - .62, 0); m.rotation.set(-Math.PI / 2, 0, .25); }
const air = new Sprites(400, scene);
const capaCartaz = cartaz(scene, 0, -99, 0, 0);

// ------------------------------------------------------------ o celular
const telaT = (draw) => tex(128, 256, (g) => { shade(g, 0, 0, 128, 256, '#1a2a5a', '#4a2050'); draw(g); }, { mip: false });
const txt = (g, s, y, size = 15, cor = '#e8e4f0') => { g.font = `500 ${size}px Newsreader`; g.fillStyle = cor; g.textAlign = 'center'; g.fillText(s, 64, y); };
const hora = (h) => telaT((g) => { words(g, h, 64, 70, 40, '#ffffff'); txt(g, 'sexta-feira', 104); });
const TELA = {
  chama: telaT((g) => { txt(g, 'chamando...', 56); words(g, '(11) 90000-2340', 64, 84, 13, '#ffffff', { max: 116 }); g.fillStyle = '#e8303a'; g.beginPath(); g.arc(64, 210, 18, 0, 6.3); g.fill(); }),
  fim: telaT((g) => { txt(g, 'chamada encerrada', 56, 14); words(g, 'NÚMERO', 64, 104, 24, '#ff5a5a', { max: 116 }); words(g, 'INEXISTENTE', 64, 132, 19, '#ff5a5a', { max: 116 }); }),
  '23:38': hora('23:38'), '23:39': hora('23:39'), '23:40': hora('23:40'),
};
const cel = group(scene), telaM = mat({ map: TELA.chama, unlit: true, glow: 1.25 });
new Build().ink('#14121a').box(.074, .152, .009).mesh(mat({ env: .4 }), cel);
new Build().quad([-.033, -.07, .0052], [.033, -.07, .0052], [.033, .07, .0052], [-.033, .07, .0052]).mesh(telaM, cel);

// ------------------------------------------------------------ a sala (em x = 200): sofá, TV, abajur, porta com chave, cortinas, relógio
mood(MOOD_SALA);
const ROOM_LOCAL = [{ p: [2.3, 1.55, 1.9], r: 4.6, c: [1.0, .62, .30] }, { p: [0, 1.0, -2.1], r: 5.6, c: [.30, .46, 1.0] }, { p: [-2.5, 1.6, -.5], r: 3.2, c: [.22, .28, .55] }];
for (const l of ROOM_LOCAL) ROOM.push({ ...l, p: [l.p[0] + RX, l.p[1], l.p[2]] });
const madeira = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#6a4a34'); for (let y = 0; y < 256; y += 32) { rect(g, 0, y, 256, 2, '#2a1a12'); for (let i = 0; i < 40; i++) rect(g, rnd() * 256, y + rnd() * 30, 20 + rnd() * 60, 1, 'rgba(30,15,8,.35)'); } speckle(g, 0, 0, 256, 256, 2000, .2, .1, 2); });
const papel = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#7a8a7a'); for (let x = 0; x < 256; x += 32) { rect(g, x, 0, 14, 256, 'rgba(255,250,230,.10)'); for (let y = 10; y < 256; y += 40) blot(g, x + 7, y, 5, 0xe8dcc0, .25); } speckle(g, 0, 0, 256, 256, 1500, .15, .08, 2); });
const sala = group(scene, RX, 0, 0), RL = { lamps: ROOM_LOCAL };
new Build().quad([-3, 0, 3], [3, 0, 3], [3, 0, -3], [-3, 0, -3], 8, 8, [0, 0, 3, 3]).mesh(mat({ map: madeira, baked: true }), sala, RL);
{ const w = new Build(), H = 2.7; w.quad([3, 0, 3], [-3, 0, 3], [-3, H, 3], [3, H, 3], 8, 4, [0, 0, 3, 1.4]).quad([-3, 0, -3], [3, 0, -3], [3, H, -3], [-3, H, -3], 8, 4, [0, 0, 3, 1.4]).quad([-3, 0, 3], [-3, 0, -3], [-3, H, -3], [-3, H, 3], 8, 4, [0, 0, 3, 1.4]).quad([3, 0, -3], [3, 0, 3], [3, H, 3], [3, H, -3], 8, 4, [0, 0, 3, 1.4]).quad([-3, H, -3], [3, H, -3], [3, H, 3], [-3, H, 3], 4, 4); w.mesh(mat({ map: papel, baked: true }), sala, RL); }
new Build().quad([-2.98, .9, .2], [-2.98, .9, -1.2], [-2.98, 2.1, -1.2], [-2.98, 2.1, .2]).mesh(mat({ map: tex(128, 128, (g) => { shade(g, 0, 0, 128, 128, '#0a1030', '#2a1a40'); for (let i = 0; i < 9; i++) { const x = rnd() * 120, h = 30 + rnd() * 70; rect(g, x, 128 - h, 14 + rnd() * 14, h, '#120c22'); for (let k = 0; k < 4; k++) if (rnd() < .5) rect(g, x + 3, 128 - h + 6 + k * 12, 3, 4, '#ffc870'); } rect(g, 62, 0, 4, 128, '#2a2030'); rect(g, 0, 62, 128, 4, '#2a2030'); }), unlit: true, glow: .9 }), sala);
const cortM = mat({ map: CLOTH, tint: '#8a3a3a' }), cortL = group(sala, -2.95, 1.45, .35), cortR = group(sala, -2.95, 1.45, -1.35);
for (const c of [cortL, cortR]) new Build().box(.06, 1.5, .35).mesh(cortM, c);
new Build().ink('#5a4a6a').box(2.3, .30, .95, 0, .20, 1.2).box(1.05, .18, .82, -.54, .44, 1.12).box(1.05, .18, .82, .54, .44, 1.12).box(2.3, .78, .26, 0, .74, 1.62).box(.24, .58, .95, -1.2, .48, 1.2).box(.24, .58, .95, 1.2, .48, 1.2).mesh(mat({ map: CLOTH, baked: true }), sala, RL);
new Build().ink('#7a3a3a').quad([-1.3, .006, .3], [1.3, .006, .3], [1.3, .006, -1.6], [-1.3, .006, -1.6], 4, 4).mesh(mat({ map: KNIT, baked: true }), sala, RL);
new Build().ink('#4a3022').box(1.0, .05, .5, 0, .38, -.35).box(.05, .36, .05, -.45, .18, -.55).box(.05, .36, .05, .45, .18, -.55).box(.05, .36, .05, -.45, .18, -.15).box(.05, .36, .05, .45, .18, -.15).ink('#e8e0d0').at(.25, .44, -.3).tube(.04, .045, .1, 8).mesh(mat({ map: CLOTH, baked: true }), sala, RL);
new Build().ink('#3a2a20').box(1.9, .55, .45, 0, .28, -2.7).ink('#101014').box(1.36, .82, .08, 0, 1.0, -2.66).box(.3, .05, .2, 0, .57, -2.66).mesh(mat({ map: CLOTH, baked: true }), sala, RL);
const novelaT = tex(256, 144, (g) => { shade(g, 0, 0, 256, 144, '#e8a060', '#7a3a3a'); const f1 = faceTex({ skin: '#e6b08c', hair: '#5a3a1a', mood: 'smug' }).image, f2 = faceTex({ skin: '#a06a4a', hair: '#1a1210', mood: 'calm', stubble: true }).image; g.save(); g.scale(.36, .36); retrato(g, f1, 200, 230, 1, '#5a3a1a', '#c03050'); retrato(g, f2, 500, 220, 1.05, '#1a1210', '#2a3a6a'); g.restore(); }, { mip: false });
const tvM = mat({ map: novelaT, unlit: true, glow: 1 });
new Build().quad([-.62, -.35, 0], [.62, -.35, 0], [.62, .35, 0], [-.62, .35, 0]).mesh(tvM, group(sala, 0, 1.0, -2.615));
new Build().ink('#2a2228').tube(.14, .1, .04, 10).tube(.02, .02, 1.45, 6, .04).mesh(mat({}), group(sala, 2.3, 0, 1.9));
new Build().ink('#ffd9a0').tube(.26, .16, .32, 12, 1.42).mesh(mat({ glow: 1.1, map: CLOTH }), group(sala, 2.3, 0, 1.9));
{ const foto = tex(256, 180, (g) => { rect(g, 0, 0, 256, 180, '#d8c8a8'); shade(g, 8, 8, 240, 164, '#9ab0c8', '#c8a888'); g.save(); g.beginPath(); g.rect(8, 8, 240, 164); g.clip(); g.scale(.42, .42); retrato(g, faceTex({ ...MAE, mood: 'calm' }).image, 190, 220, 1.05, MAE.hair, MAE.top); retrato(g, fotoBia, 420, 230, 1, BIA.hair, '#f2c230'); g.restore(); });
  new Build().ink('#2a1a12').box(.62, .46, .03, 0, 0, -.02).mesh(mat({}), group(sala, -.9, 1.75, -2.94)); new Build().quad([-.28, -.2, 0], [.28, -.2, 0], [.28, .2, 0], [-.28, .2, 0]).mesh(mat({ map: foto, glow: .35 }), group(sala, -.9, 1.75, -2.92)); }
// a porta da frente (parede x = 3), a fechadura e a chave
new Build().ink('#6a4630').box(.05, 2.05, .92, 2.965, 1.025, -.6).ink('#3a2418').box(.04, 2.15, .06, 2.97, 1.075, -1.09).box(.04, 2.15, .06, 2.97, 1.075, -.11).box(.04, .06, 1.04, 2.97, 2.13, -.6).mesh(mat({ map: madeira, baked: true }), sala, RL);
new Build().ink('#c8b070').box(.012, .13, .05, 2.935, 1.05, -.98).at(2.91, .98, -.98).ball(.024, .024, .024, 8, 6).mesh(mat({ env: .5, glow: .2 }), sala);
const chave = group(sala, 2.928, 1.09, -.98);
new Build().ink('#e0d090').box(.05, .008, .012, -.025, 0, 0).box(.012, .04, .03, -.055, 0, 0).mesh(mat({ env: .6, glow: .35 }), chave);
// o relógio digital em cima do rack
const LED = {}; for (const h of ['23:38', '23:39', '23:40']) LED[h] = tex(160, 64, (g) => { rect(g, 0, 0, 160, 64, '#140406'); words(g, h, 80, 34, 44, '#ff2a1a', { max: 150 }); }, { mip: false });
const ledM = mat({ map: LED['23:38'], unlit: true, glow: 1.5 });
new Build().ink('#1a1418').box(.26, .1, .08).mesh(mat({}), group(sala, .82, .6, -2.62));
new Build().quad([-.11, -.04, 0], [.11, -.04, 0], [.11, .04, 0], [-.11, .04, 0]).mesh(ledM, group(sala, .82, .6, -2.578));
mood(MOOD_RUA);

// ------------------------------------------------------------ poses
const v1 = new V3(), v3 = new V3();
function reachW(p, side, x, y, z, pole) { p.g.updateMatrixWorld(true); v3.set(x, y, z); p.torso.worldToLocal(v3); p.reach(side, v3.x, v3.y, v3.z, pole); }
function sentar(p) { p.hips.position.y = .92; p.torso.rotation.set(-.06, 0, 0); for (const s of ['L', 'R']) { const l = p.leg[s]; l.hp.rotation.set(-1.5, 0, l.s * .07); l.kn.rotation.set(1.45, 0, 0); } }
const A_PLACA = ang(PLACA[0] - BDX, PLACA[2] - BDZ), A_POSTE = ang(POSTE2[0] - BDX, POSTE2[1] + .45 - BDZ);
const A2 = ang(BDX - POSTE2[0], BDZ - (POSTE2[1] + .45)), TVIRA = WT(18, 'virou') - .35;
const TSORRI = WT(20, 'sorrindo') - .05;
function poseRua(t) {
  const fim = t > S(3);
  bia2.g.visible = fim;
  if (!fim) {                                                                       // a lembrança: a Bia no poste do cartaz
    biaP.g.position.set(BX, 0, BZ); biaP.g.rotation.y = Math.PI; POSE.idle(biaP, t);
    biaP.setMood(t < WT(1, 'foto') ? 'calm' : 'shock'); biaP.head.rotation.set(.12, .05 * Math.sin(t * .7), 0);
    lampsNear(LAMPS, BX, BZ); return;
  }
  // descalça no meio da rua das Acácias
  const ry = t < S(15) - .1 ? Math.PI : t < S(16) - .2 ? lerp(Math.PI, A_PLACA, smooth(S(15) - .1, S(15) + .4, t)) : lerp(A_PLACA, A_POSTE, smooth(S(16) - .2, S(16) + .3, t));
  biaP.g.position.set(BDX, 0, BDZ); biaP.g.rotation.y = ry; POSE.idle(biaP, t);
  biaP.setMood('shock');
  if (t < S(15) - .1) biaP.head.rotation.set(-.05, .75 * Math.sin((t - S(14)) * 1.7), 0);
  else if (t < S(16) - .2) biaP.head.rotation.set(t >= SN(19) - .1 ? .55 : -.32, 0, 0);          // v2: olha os cartazes no chão
  else biaP.head.rotation.set(.02, 0, 0);
  // a outra, de costas, colando o cartaz; depois vira
  const vira = smooth(TVIRA, S(19) - .1, t);
  bia2.g.position.set(POSTE2[0], 0, POSTE2[1] + .45); bia2.g.rotation.y = lerp(Math.PI, A2, vira);
  POSE.idle(bia2, t * .6);
  if (vira < .05) { const w = .03 * Math.sin(t * 4); reachW(bia2, 'L', POSTE2[0] - .17, 1.88 + w, POSTE2[1] + .13, [.8, -.6, -.2]); reachW(bia2, 'R', POSTE2[0] + .17, 1.88 - w, POSTE2[1] + .13, [-.8, -.6, -.2]); bia2.head.rotation.set(-.15, 0, 0); }
  else bia2.head.rotation.set(.06, 0, .18 * vira);
  if (face2M) face2M.uniforms.map.value = t >= TSORRI ? ROSTO2.sorri : ROSTO2.olha;
  lampsNear(LAMPS, -3, -37);
}
const TW0 = S(7) - .05, TW1 = WT(8, 'trancou') - .3, TF = WT(8, 'fechou') - .08;
function poseSala(t) {
  const pe = t >= S(7) - .08 && t < S(9) - .1, junto = t >= S(9) - .1;
  biaS.g.visible = !pe; biaP.g.visible = pe; cel.visible = !pe;
  biaS.g.position.set(RX + (junto ? -.27 : -.42), -.46, 1.15); biaS.g.rotation.y = Math.PI; sentar(biaS);
  mae.g.position.set(RX + .42, -.46, 1.15); mae.g.rotation.y = Math.PI; sentar(mae);
  mae.setMood('calm'); mae.head.rotation.set(.04, -.04 + .03 * Math.sin(t * .6), 0); mae.reach('L', .14, .04, .30); mae.reach('R', -.14, .04, .30);
  if (junto) biaS.torso.rotation.z = .16;
  biaS.setMood('shock');
  const ouvido = t < S(4) - .15 || (t >= E(4) + .1 && t < E(5) + .15), disca = t >= S(4) - .15 && t < E(4) + .1, olhaRel = t >= S(10) - .15 && t < S(13);
  biaS.head.rotation.set(ouvido ? .02 : olhaRel ? .08 : .38, olhaRel ? -.32 : 0, ouvido ? .06 : junto ? .2 : 0);
  const escuro = t >= TAPAGA, sumiu = t >= WTN(16, 'sumiu');                                   // v2: no escuro, a mãe some
  if (escuro) biaS.head.rotation.set(.05, sumiu ? -.9 * smooth(WTN(16, 'sumiu'), WTN(16, 'sumiu') + .5, t) : .15 * Math.sin(t * 2), 0);
  if (sumiu) mae.g.visible = false;
  if (ouvido) biaS.reach('L', .2, .63, .08, [1, -.6, -.1]);
  else if (disca) { biaS.reach('L', .07, .32, .30, [.8, -.8, -.2]); biaS.reach('R', .0, .34, .32, [-.8, -.8, -.2]); }
  else biaS.reach('L', .12, .06, .30);
  if (!disca) junto ? biaS.reach('R', -.3, .26, .2, [-.8, -.6, -.2]) : biaS.reach('R', -.14, .04, .30);
  biaS.g.updateMatrixWorld(true); mae.g.updateMatrixWorld(true);
  const h = t < WT(11, 'nove') ? '23:38' : t < WT(12, 'quarenta') ? '23:39' : '23:40';
  ledM.uniforms.map.value = LED[h];
  if (cel.visible) { biaS.arm.L.hand.getWorldPosition(v1); const r = biaS.head.getWorldPosition(new V3()); cel.position.set(v1.x, v1.y + .05, v1.z); cel.lookAt(r.x, r.y + .05, r.z); telaM.uniforms.map.value = ouvido || disca ? TELA.chama : t < S(9) - .1 ? TELA.fim : TELA[h]; }
  // em pé: até a porta (tranca) e depois a janela (fecha as cortinas)
  chave.rotation.x = Math.PI / 2 * smooth(WT(8, 'trancou'), WT(8, 'trancou') + .3, t);
  const kc = smooth(WT(8, 'fechou') - .05, WT(8, 'janelas') + .4, t);
  cortL.position.z = lerp(.35, -.15, kc); cortR.position.z = lerp(-1.35, -.85, kc); cortL.scale.z = cortR.scale.z = lerp(1, 2, kc);
  if (pe) {
    if (t < TF) {
      const k = clamp((t - TW0) / (TW1 - TW0)); biaP.g.position.set(RX + lerp(1.0, 2.5, k), 0, lerp(.4, -.74, k));
      biaP.g.rotation.y = lerp(2.27, Math.PI / 2, smooth(TW1 - .1, TW1 + .2, t)); k < 1 ? POSE.walk(biaP, t, 0, 1.1) : POSE.idle(biaP, t);
      biaP.setMood('focus'); biaP.head.rotation.set(.15, t > TW1 ? .3 : 0, 0);
      if (t > TW1) reachW(biaP, 'L', RX + 2.87, 1.09, -.98, [.8, -.8, -.2]);
    } else {
      biaP.g.position.set(RX - 2.45, 0, -.5); biaP.g.rotation.y = -Math.PI / 2; POSE.idle(biaP, t); biaP.setMood('focus'); biaP.head.rotation.set(0, 0, 0);
      reachW(biaP, 'L', RX - 2.9, 1.45, lerp(.17, -.46, kc), [.8, -.6, -.2]); reachW(biaP, 'R', RX - 2.9, 1.45, lerp(-1.17, -.54, kc), [-.8, -.6, -.2]);
    }
  }
  lampsNear(ROOM, RX, 1);
  if (pe) flashLight(1, RX + 2.2, 1.9, -.9, 3.2, .85, .66, .48);                        // luz do corredor na porta
  const f = escuro ? 0 : .75 + .35 * hash(Math.floor(t * 5)) + .1 * Math.sin(t * 23); tvM.uniforms.uGlow.value = f; flashLight(0, RX, 1.0, -1.9, 5.8, .30 * f, .48 * f, 1.0 * f);
  if (escuro) flashLight(1, RX - 1.2, 1.7, -.2, 4.5, .35, .42, .8);                          // só a luz fria da janela
}

// ------------------------------------------------------------ câmera e planos
const C = stage.cam;
function cam(px, py, pz, lx, ly, lz, fov = 45, roll = 0) { C.position.set(px, py, pz); C.up.set(0, 1, 0); C.lookAt(lx, ly, lz); if (roll) C.rotateZ(roll); C.fov = fov; }
const mao = (p, s) => p.arm[s].hand.getWorldPosition(new V3());
const rosto = (p) => { const v = p.head.getWorldPosition(new V3()); v.y += p.H * .5; return v; };
function frente(p, d, side = 0, dy = 0, fov = 40, roll = 0) { const r = rosto(p), a = p.g.rotation.y, fx = Math.sin(a), fz = Math.cos(a); cam(r.x + fx * d + fz * side, r.y + dy, r.z + fz * d - fx * side, r.x, r.y, r.z, fov, roll); }
const [hx, hy, hz] = HERO, [px2, pz2] = POSTE2;
const SHOTS = [
  [0, 'rua', (t, u) => cam(BX + .6, 1.2, BZ + 2.3 - .4 * u, hx, 1.45, hz, 46, .02)],                                                                             // lembrança: a Bia no poste
  [WT(1, 'desaparecida') - .05, 'rua', (t, u) => cam(hx + .22 - .12 * u, 1.6, hz + 1.15 - .2 * u, hx, 1.56, hz, 44)],                                             // o cartaz
  [WT(1, 'foto') - .05, 'rua', (t, u) => cam(hx + .02, 1.616, hz + .5 - .07 * u, hx, 1.616, hz, 40)],                                                             // a foto
  [S(2) - .05, 'rua', (t, u) => { const r = rosto(biaP); cam(r.x - .42, r.y - .04, r.z - .68, r.x, r.y - .03, r.z, 44 - 4 * u); }],                               // ela
  [WT(2, 'vinte') - .03, 'rua', (t, u) => cam(hx, 1.39, hz + .72 - .05 * u, hx, 1.388, hz, 38, .05)],                                                              // 23:40
  [S(3) - .1, 'sala', (t, u) => { const r = rosto(biaS); cam(r.x - .2, r.y - .02, r.z - .85 + .04 * u, r.x - .1, r.y, r.z, 40); }],                               // a ligação
  [WT(3, 'dizendo') - .05, 'sala', (t, u) => cam(RX, 1.05, -.95 - .1 * u, RX, 1.0, 1.15, 52)],                                                                    // as duas no sofá
  [S(4) - .12, 'sala', (t, u) => { const m = mao(biaS, 'L'); cam(RX - 1.05, 1.45, 1.25, m.x, m.y, m.z, 40 - 2 * u); }],                                           // liga de novo
  [E(4) + .1, 'sala', (t, u) => { const r = rosto(biaS); cam(r.x - .16, r.y, r.z - .7 + .05 * u, r.x - .09, r.y, r.z, 38, -.06); }],                             // não existe
  [S(6) - .1, 'sala', (t, u) => { const m = mao(biaS, 'L'); cam(RX - 1.05, 1.45, 1.25, m.x, m.y, m.z, 17 - 2 * u); }],                                            // NÚMERO INEXISTENTE
  [WT(6, 'cartaz') - .05, 'sala', (t, u) => frente(biaS, .8 - .25 * u, .05, -.03, 40)],                                                                            // ela entendeu
  [S(7) - .08, 'sala', (t, u) => cam(RX - .6, 1.55, 1.6, RX + 2.5, 1.1, -.8, 46)],                                                                                // até a porta
  [WT(8, 'trancou') - .08, 'sala', (t, u) => cam(RX + 2.05, 1.34, -1.75 + .05 * u, RX + 2.9, 1.07, -.98, 36)],                                                    // a chave
  [TF, 'sala', (t, u) => cam(RX - 1.3, 1.55, 1.3 - .1 * u, RX - 2.95, 1.45, -.5, 46)],                                                                            // as cortinas
  [S(9) - .1, 'sala', (t, u) => cam(RX - .05, 1.05, -.85 - .12 * u, RX - .05, .95, 1.15, 50)],                                                                    // grudada na mãe
  [SN(10) - .05, 'sala', (t, u) => { const m = mao(biaS, 'R'); cam(m.x - .1, m.y + .3, m.z - .72 + .06 * u, m.x + .12, m.y, m.z, 40, .04); }],                     // v2: segurava o braço
  [WTN(10, 'força') - .05, 'sala', (t, u) => frente(biaS, .85 - .1 * u, .06, 0, 40, -.04)],                                                                       // v2: tanta força que doía
  [S(10) - .12, 'sala', (t, u) => cam(RX + .82, .7, -2.05 + .05 * u, RX + .82, .62, -2.58, 36)],                                                                   // 23:38
  [S(11) - .12, 'sala', (t, u) => frente(biaS, .72 - .1 * u, -.1, 0, 40)],                                                                                         // 23:39
  [S(12) - .12, 'sala', (t, u) => cam(RX + .72, .74, -1.78 + .06 * u, RX + .82, .61, -2.58, 30, .04)],                                                             // 23:40
  [S(13) - .08, 'sala', (t, u) => cam(RX - 1.7, 1.35, -.7, RX + .2, .95, 1.2, 50)],                                                                               // a luz apagou
  [SN(15) - .1, 'sala', (t, u) => cam(RX - .05, 1.05, -.85 - .08 * u, RX - .05, .95, 1.15, 50)],                                                                 // v2: silêncio total
  [WTN(15, 'geladeira') - .05, 'sala', (t, u) => frente(biaS, .6, 0, 0, 40)],                                                                                       // v2: nem a geladeira
  [SN(16) - .05, 'sala', (t, u) => { const m = mao(biaS, 'R'); cam(m.x - .1, m.y + .3, m.z - .72, m.x + .12, m.y, m.z, 40, .04); }],                                  // v2: a mão da mãe...
  [WTN(16, 'sumiu') + .3, 'sala', (t, u) => cam(RX - .05, 1.05, -.85 - .1 * u, RX - .05, .95, 1.15, 50)],                                                          // v2: ...sumiu (o lugar vazio)
  [S(14) - .6, 'rua', (t, u) => frente(biaP, .75, .1, -.02, 42)],                                                                                                  // quando voltou
  [WT(14, 'descalça') - .08, 'rua', (t, u) => { const a = biaP.g.rotation.y, fx = Math.sin(a), fz = Math.cos(a); cam(BDX + fx * .75 + fz * .25, .3, BDZ + fz * .75 - fx * .25, BDX, .08, BDZ, 46); }], // os pés
  [WT(14, 'meio') - .08, 'rua', (t, u) => cam(BDX + 1.8 + .6 * u, 2.2 + 2.6 * smooth(0, 1, u), BDZ + 4.5 + 1.5 * u, BDX, .9, BDZ - 1, 50)],                    // no meio da rua
  [S(15) - .08, 'rua', (t, u) => cam(PLACA[0] + 1.1 - .1 * u, 1.75, PLACA[2] + 2.9 - .3 * u, PLACA[0], PLACA[1], PLACA[2], 38)],                                // a placa
  [SN(19) - .05, 'rua', (t, u) => cam(BDX + .9, 2.7 - .2 * u, BDZ + 1.3, BDX, 0, BDZ - .5, 52)],                                                                  // v2: cartazes cobriam o chão
  [WTN(19, 'todos') - .05, 'rua', (t, u) => cam(BDX + .5, .62 - .08 * u, BDZ - .22, BDX + .5, 0, BDZ - .62, 40, .05)],                                             // v2: todos com a foto dela
  [S(16) - .08, 'rua', (t, u) => { const fx = Math.sin(A_POSTE), fz = Math.cos(A_POSTE); cam(BDX - fx * .75 + fz * .3, 1.72, BDZ - fz * .75 - fx * .3, px2, 1.5, pz2 + .4, 28 - 3 * u); }], // alguém no poste
  [WT(16, 'colava') - .08, 'rua', (t, u) => cam(px2 + .8, 1.72, pz2 + 2.05 - .2 * u, px2, 1.62, pz2 + .3, 42)],                                                   // de costas, colando
  [S(17) - .08, 'rua', (t, u) => cam(px2 + .25, 1.42, pz2 + 1.25 - .05 * u, px2, 1.32, pz2 + .45, 40)],                                                           // a blusa amarela
  [WT(17, 'amarela') - .05, 'rua', (t, u) => frente(biaP, .7, 0, -.02, 40, -.05)],                                                                                // a Bia vê
  [S(18) - .08, 'rua', (t, u) => cam(-2.6, 1.5, -36.6, px2, 1.45, pz2 + .45, 30 - 2 * u)],                                                                         // a pessoa vira
  [S(19) - .05, 'rua', (t, u) => frente(bia2, .9 - .3 * u, 0, -.02, 40)],                                                                                         // era a Bia
  [WT(19, 'magra') - .08, 'rua', (t, u) => cam(px2 + 1.56, 1.1, pz2 + .45 + 2.08, px2, 1.0, pz2 + .45, 46)],                                                      // magra
  [WT(19, 'suja') - .08, 'rua', (t, u) => frente(bia2, .5, .04, .02, 34, .06)],                                                                                   // suja
  [S(20) - .1, 'rua', (t, u) => frente(bia2, .62 - .2 * smooth(0, 1.2, u), 0, -.02, 38, .02 * Math.sin(t * 3))],                                                 // e sorrindo
];
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; return i; };

// ------------------------------------------------------------ camada Reels
const FONE = 5;
const KEY = /^(parte|bia|cartaz|desaparecida|foto|sumir|hoje|vinte|quarenta|mãe|sumido|novo|número|existe|entendeu|três|dias|casa|trancou|porta|janelas|grudada|apagou|descalça|rua|acácias|poste|costas|amarela|virou|magra|suja|sorrindo|braço|força|doía|silêncio|geladeira|mão|sumiu|cartazes|chão|todos)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|das|que|pro|pra|se|um|uma|em|na|no|nas|nos|por|não|às|só)$/i;
const SEM_LEGENDA = (n, w) => n === M[10] || n === M[11] || n === M[12] || (n === M[19] && w.t < WT(19, 'magra') - .05);
const CH = [];
TL.forEach((L) => {
  let cur = null;
  L.w.forEach((w) => {
    if (SEM_LEGENDA(L.n, w)) return;
    const tx = w.w.replace(/[.,:!?…]/g, '');
    const full = cur && (((cur.words.length >= 3 || cur.len + tx.length > 13) && !GLUE.test(cur.words[cur.words.length - 1])) || cur.words.length >= 4 || cur.len + tx.length > 16);
    if (!cur || full) { cur = { t: w.t, words: [], len: 0, n: L.n }; CH.push(cur); }
    cur.words.push(tx); cur.len += tx.length + 1;
  });
  if (cur) cur.lineEnd = L.e;
});
CH.forEach((c, i) => { const nx = CH[i + 1]; c.e = c.lineEnd !== undefined ? c.lineEnd + .25 : nx.t; if (nx && c.e > nx.t) c.e = nx.t; const first = c.n === FONE && (i === 0 || CH[i - 1].n !== FONE), last = c.n === FONE && (!nx || nx.n !== FONE); c.html = (first ? '“' : '') + c.words.map((w) => KEY.test(w) ? `<span class="k">${w.toUpperCase()}</span>` : w.toUpperCase()).join(' ') + (last ? '”' : ''); });
const BIG = [
  { t: WT(2, 'vinte'), e: E(2) + .25, txt: '23:40', red: true, sub: 'HOJE' },
  { t: WT(6, 'três'), e: E(6) + .2, txt: '3 DIAS', red: true, sub: 'NO FUTURO' },
  { t: S(10), e: E(10) + .3, txt: '23:38' },
  { t: S(11), e: E(11) + .3, txt: '23:39' },
  { t: WT(12, 'quarenta'), e: WT(13, 'apagou'), txt: '23:40', red: true },
  { t: WT(19, 'bia'), e: WT(19, 'magra') - .05, txt: 'ERA ELA', stamp: true },
  { t: WTN(16, 'sumiu'), e: EN(16) + .35, txt: 'SUMIU', stamp: true },
];
const TOP = [];
const PUNCH = [.2, WT(1, 'desaparecida'), WT(1, 'foto'), WT(2, 'vinte'), WT(4, 'ligou'), WT(5, 'existe'), WT(6, 'três'), WT(8, 'trancou'), WT(8, 'fechou'), S(10), S(11), WT(12, 'quarenta'), WT(14, 'descalça'), WT(15, 'rua'), WT(16, 'colava'), WT(17, 'amarela'), WT(18, 'virou'), WT(19, 'bia'), WT(19, 'magra'), WT(19, 'suja'), WT(20, 'sorrindo'),
  WTN(10, 'força'), WTN(15, 'geladeira'), WTN(16, 'sumiu'), WTN(19, 'cartazes'), WTN(19, 'todos')];
const FLASH = [WT(5, 'existe'), WT(17, 'amarela'), WT(19, 'bia'), WT(20, 'sorrindo'), WTN(16, 'sumiu')];
const TAPAGA = WT(13, 'apagou');
const FADES = [[TAPAGA, TAPAGA + .01, SN(15) + .3, SN(15) + .9, 1], [SN(15) + .3, SN(15) + .9, S(14) - .9, S(14) - .6, .5], [S(14) - .9, S(14) - .6, S(14) - .55, S(14) - .1, 1], [E(20) + .3, E(20) + .9, END, END + 1, .6]];
const CTA = E(20) + .6;
const since = (t, list) => { let best = 1e9; for (const p of list) if (t >= p && t - p < best) best = t - p; return best; };
const kick = (t) => { const d = since(t, PUNCH); return d < 1.2 ? Math.exp(-d * 6) : 0; };
const capEl = $('cap'), bigEl = $('big'), topEl = $('top'), flashEl = $('flash'), fadeEl = $('fade'), ctaEl = $('cta'), parteEl = $('parte');
function overlay(t) {
  const ci = CH.findIndex((c) => t >= c.t && t < c.e);
  capEl.innerHTML = ci >= 0 ? CH[ci].html : ''; capEl.style.visibility = ci >= 0 ? 'visible' : 'hidden'; capEl.className = 'stroke' + (ci >= 0 && CH[ci].n === FONE ? ' fone' : '');
  if (ci >= 0) capEl.style.transform = `scale(${1 + .22 * Math.exp(-(t - CH[ci].t) * 16)})`;
  const B = BIG.find((b) => t >= b.t && t < b.e);
  bigEl.style.visibility = B ? 'visible' : 'hidden';
  if (B) { const d = t - B.t; bigEl.className = 'stroke' + (B.stamp ? ' stamp' : ''); bigEl.style.color = B.red ? '#ff3b2a' : ''; bigEl.innerHTML = B.txt + (B.sub ? `<small>${B.sub}</small>` : ''); bigEl.style.fontSize = `${Math.min(180, Math.floor(1300 / B.txt.length))}px`; bigEl.style.transform = `scale(${1 + .6 * Math.exp(-d * 14)}) rotate(${B.stamp ? -6 : 0}deg)`; bigEl.style.opacity = Math.min(1, d * 12); }
  const T = TOP.find((x) => t >= x.t && t < x.e);
  topEl.style.visibility = T ? 'visible' : 'hidden'; if (T) { topEl.textContent = T.txt; topEl.style.transform = `scale(${1 + .4 * Math.exp(-(t - T.t) * 14)})`; }
  parteEl.style.visibility = t < S(2) - .1 ? 'visible' : 'hidden';
  const df = since(t, FLASH); flashEl.style.opacity = df < .2 ? (.85 * (1 - df / .2)).toFixed(3) : 0;
  let f = 0; for (const [a, b, c, d, o] of FADES) if (t >= a && t < d) f = Math.max(f, o * (t < b ? (t - a) / (b - a) : t < c ? 1 : (d - t) / (d - c)));
  if (t >= WT(13, 'luz') && t < TAPAGA) f = Math.max(f, hash(Math.floor(t * 15), 7) > .62 ? .82 : 0);                 // a luz piscando antes de apagar
  fadeEl.style.opacity = f.toFixed(3);
  ctaEl.style.visibility = t >= CTA ? 'visible' : 'hidden'; if (t >= CTA) ctaEl.style.transform = `scale(${1 + .3 * Math.exp(-(t - CTA) * 12)})`;
}

// ------------------------------------------------------------ um quadro, só a partir de t
function pose(t) {
  const [t0, set, plano] = SHOTS[shotAt(t)], rua = set === 'rua';
  mood(rua ? MOOD_RUA : MOOD_SALA); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  biaP.g.visible = rua; biaS.g.visible = mae.g.visible = cel.visible = !rua; bia2.g.visible = false;
  rua ? poseRua(t) : poseSala(t);
  plano(t, t - t0);
  const k = kick(t); C.fov *= 1 - .13 * k; C.rotateZ(.02 * k * Math.sin(t * 50)); C.updateProjectionMatrix();
  air.begin(); if (rua) lampGlow(LAMPS, air); air.end();
}
// capa: a outra Bia sorrindo, com o cartaz erguido do lado do rosto, luz quente de baixo
const CAPAS = { A: ['ELA SUMIU ÀS', '23:40', 'E VIU QUEM COLAVA<br>OS <span class="red">CARTAZES</span>'], B: ['QUEM COLOU', 'É ELA', 'DAQUI A <span class="red">3 DIAS</span>'] };
function poseCapa() {
  mood(MOOD_RUA); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  biaP.g.visible = biaS.g.visible = mae.g.visible = cel.visible = false; bia2.g.visible = true;
  const x = -5.6, z = -9; bia2.g.position.set(x, 0, z); bia2.g.rotation.y = 0; POSE.idle(bia2, 0); bia2.head.rotation.set(-.02, .1, .14);
  if (face2M) face2M.uniforms.map.value = ROSTO2.sorri;
  capaCartaz.position.set(x + .44, 1.6, z + .16); capaCartaz.rotation.set(0, -.12, .05);
  reachW(bia2, 'L', x + .3, 1.36, z + .14, [1, -.6, -.2]);
  lampsNear(LAMPS, x, z); flashLight(0, x + .15, .95, z + .85, 2.8, 1.5, .75, .35);
  cam(x + .21, 1.62, z + 2.3, x + .21, 1.68, z, 40);
  C.updateProjectionMatrix(); air.begin(); lampGlow(LAMPS, air); air.end();
}
function capa() {
  const c = CAPAS[SPEC.capa]; for (const id of ['cap', 'big', 'top', 'cta', 'parte']) $(id).style.visibility = 'hidden';
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  $('l1').innerHTML = c[0]; $('l2').innerHTML = c[1]; $('l3').innerHTML = c[2];
  const a = $('arrow'); a.style.left = '520px'; a.style.top = '960px'; a.style.transform = 'rotate(45deg)';   // aponta o sorriso
}
function renderAt(t) {
  if (SPEC.capa) { stage.render(.5, poseCapa, { ghost: 0 }); capa(); return; }
  const t0 = SHOTS[shotAt(t)][0]; stage.render(t, pose, { ghost: t - 1 / 45 < t0 ? 0 : .22, back: 1 / 45 }); overlay(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
