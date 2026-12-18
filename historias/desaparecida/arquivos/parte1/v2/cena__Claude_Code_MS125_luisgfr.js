// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-151523-b486
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena da Desaparecida parte 1 v2
// Assunto            : Cena PS2 da parte 1 com as falas novas (telefone do cartaz, blusa, cola seca, chamada)
// Origem             : solicitacao do usuario
// Motivo             : O video precisava passar de 61 s para monetizar
// Criado em          : 2026-12-18 13:42:06
// Ultima modificacao : 2026-12-18 14:58:52
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  CENA: "Desaparecida", parte 1. Rua ao anoitecer (o cartaz com a foto dela) e a sala (a ligação).                 ██
// ██  Montada depois do STYLE KIT pelo ferramentas\ps2_longo. Tudo sai do tempo t e da timeline da narração.          ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const TL = SPEC.tl.linhas, END = SPEC.tl.total;
// v2 (61 s+): falas novas 5, 9, 13, 15 e 16. S/E/WT continuam na numeração da v1 (mapa M); SN/EN/WTN usam a nova.
const M = [0, 1, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 17, 18, 19, 20];
const SN = (n) => TL[n - 1].s, EN = (n) => TL[n - 1].e;
const WTN = (n, w, k = 0) => { const x = TL[n - 1].w.filter((o) => o.w.toLowerCase().includes(w))[k]; if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };
const S = (n) => SN(M[n]), E = (n) => EN(M[n]), WT = (n, w, k = 0) => WTN(M[n], w, k);

const stage = new Stage($('c')), scene = stage.scene, LAMPS = [], ROOM = [], RX = 200;
const MOOD_RUA = { sky: [.40, .33, .55], ground: [.20, .14, .25], key: [.46, .28, .22], keyDir: [-.7, .35, -.5], fog: [.30, .18, .32], fogRange: [22, 95], fill: [.34, .31, .36] };
const MOOD_SALA = { sky: [.15, .14, .22], ground: [.08, .07, .11], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [.02, .02, .04], fogRange: [90, 220], fill: [.20, .19, .25] };
mood(MOOD_RUA);
nightSky(scene, { top: [.06, .07, .22], mid: [.30, .17, .42], low: [.80, .40, .30], moon: [.5, .35, -.8] });

// ------------------------------------------------------------ gente
const BIA = { skin: '#c98e6a', hair: '#24160f', lips: '#a04a48' };
function cabeloLongo(p, cor) {
  const H = p.H, b = new Build();
  b.at(0, .30 * H, -.20 * H).box(.98 * H, 1.15 * H, .42 * H);
  b.at(-.47 * H, .33 * H, .02 * H).box(.14 * H, .95 * H, .30 * H).at(.47 * H, .33 * H, .02 * H).box(.14 * H, .95 * H, .30 * H);
  b.mesh(mat({ map: CLOTH, tint: cor, glow: .12 }), p.head, { crease: 60 });
}
const biaOpts = { ...BIA, style: 'short', top: '#55627e', pants: '#2a2c3c', shoes: '#e8e4dc', head: 1.45, lift: .22, moods: ['calm', 'focus', 'shock'] };
const biaR = person(biaOpts, scene); cabeloLongo(biaR, BIA.hair);              // na rua
const biaS = person(biaOpts, scene); cabeloLongo(biaS, BIA.hair);              // no sofá
const MAE = { skin: '#b67a56', hair: '#2e2018', style: 'bun', top: '#8a4a5e', topTex: KNIT, pants: '#3a3448', head: 1.4, build: 1.12, lift: .2, moods: ['calm'] };
const mae = person(MAE, scene);

// ------------------------------------------------------------ o cartaz
const fotoBia = faceTex({ ...BIA, mood: 'calm' }).image;
function retrato(g, face, cx, cy, k, cabelo, roupa) {          // um rosto pintado (foto do cartaz, porta-retrato, novela)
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
  for (const [x, y, a] of [[40, 18, -.5], [472, 18, .5]]) { g.save(); g.translate(x, y); g.rotate(a); rect(g, -34, -12, 68, 24, 'rgba(230,225,200,.55)'); g.restore(); }   // durex
}, { aniso: 8 });
const PW = .42, PH = .594;
const cartazGeo = new Build().quad([-PW / 2, -PH / 2, 0], [PW / 2, -PH / 2, 0], [PW / 2, PH / 2, 0], [-PW / 2, PH / 2, 0], 2, 3).geo();
const cartazM = mat({ map: cartazT, glow: .55 });
function cartaz(parent, x, y, z, ry, s = 1, rz = 0) { const m = new THREE.Mesh(cartazGeo, cartazM); m.position.set(x, y, z); m.rotation.set(0, ry, rz); m.scale.setScalar(s); parent.add(m); return m; }

// ------------------------------------------------------------ a rua, ao anoitecer, molhada
const city = group(scene), POLES = [];
for (let i = -1; i < 8; i++) { streetLamp(city, LAMPS, -5.15, -13 - i * 14, 0); POLES.push([-5.15, -13 - i * 14]); streetLamp(city, LAMPS, 5.15, -20 - i * 14, Math.PI); POLES.push([5.15, -20 - i * 14]); }
const SHP = { pad: shopTex('PADARIA', 'glass', '#7a5a3a', '#ffcf80', '#ffd9a0'), far: shopTex('FARMÁCIA', 'glass', '#3a6a5a', '#bfffe0', '#7dffb0'), s1: shopTex('', 'shutter', '#5a5468', '#000000'), s2: shopTex('', 'shutter', '#6a5a50', '#000000'), lav: shopTex('LAVANDERIA', 'glass', '#4a5878', '#9fe0ff', '#7fe8ff'), bar: shopTex('BAR', 'glass', '#7a3848', '#ffb45a', '#ff6a8a') };
const WL = [wallTex('brick', '#8a5a4a', '#c0a890'), wallTex('panel', '#6a6a8a', '#a0a4bc'), wallTex('brick', '#7a4a48', '#b8a49a'), wallTex('panel', '#7a6a5a', '#b0a090')];
{ let z = 16; const sh = [[SHP.s1, SHP.pad], [SHP.s2, SHP.s1], [SHP.lav, SHP.s2], [SHP.s1, SHP.bar], [SHP.far, SHP.s1]]; for (let i = 0; z > -118; i++) { const d = [14, 14, 21, 14, 14][i % 5]; building(city, LAMPS, -13, z - d / 2, 13, d, 7 + [3, 6, 1, 5, 8][i % 5], WL[i % 4], { e: sh[i % 5] }, { uo: i * .25, faces: 'e' }); building(city, LAMPS, 13, z - d / 2, 13, d, 7 + [5, 1, 7, 3, 6][i % 5], WL[(i + 2) % 4], { w: sh[(i + 2) % 5] }, { uo: i * .5, faces: 'w' }); z -= d; } }
building(city, LAMPS, 0, -126, 40, 12, 16, WL[1], {}, { faces: 's' });
neon(city, LAMPS, 'BAR', 6.4, 4.6, -30.5, 1.6, .8, 0xff3d6e, { face: 'z', range: 9, power: 1.1 });
neon(city, LAMPS, 'HOTEL', -6.3, 6.2, -52, 1.1, 4.2, 0x39e6ff, { face: 'z', vertical: true, range: 10 });
const asphalt = tex(512, 512, (g) => { rect(g, 0, 0, 512, 512, '#5c5a72'); speckle(g, 0, 0, 512, 512, 14000, .30, .20, 2); for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(20,16,34,${.1 + rnd() * .22})`; g.fillRect(rnd() * 480, rnd() * 480, 30 + rnd() * 110, 20 + rnd() * 80); } }, { aniso: 8 });
const paving = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#8a86a0'); speckle(g, 0, 0, 256, 256, 5000, .22, .16, 2); for (let i = 0; i < 4; i++) { rect(g, i * 64, 0, 3, 256, 'rgba(20,14,34,.7)'); rect(g, 0, i * 64, 256, 3, 'rgba(20,14,34,.7)'); } }, { aniso: 8 });
const flat = (b, x0, z0, x1, z1, y, s = 1.4) => b.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], Math.ceil((x1 - x0) / s), Math.ceil((z1 - z0) / s));
stage.dry.push(flat(new Build(), -4, -122, 4, 22, 0).mesh(wetMat(stage, asphalt, { metres: 8, wet: .8 }), scene, { lamps: LAMPS, amb: .9 }));
stage.dry.push(flat(flat(new Build(), -6.9, -122, -4, 22, .14), 4, -122, 6.9, 22, .14).mesh(wetMat(stage, paving, { metres: 4, wet: .45 }), scene, { lamps: LAMPS, amb: .95 }));
{ const kb = new Build().ink('#8d88a8'); for (let z = 22; z > -120; z -= 3) { kb.quad([4, 0, z - 3], [4, 0, z], [4, .145, z], [4, .145, z - 3]); kb.quad([-4, 0, z], [-4, 0, z - 3], [-4, .145, z - 3], [-4, .145, z]); } kb.mesh(BAKED_CLOTH, scene, { lamps: LAMPS }); }
{ const b = new Build().ink('#e8b83c'); for (let z = 20; z > -118; z -= 4.4) flat(b, -.09, z - 2.2, .09, z, .012, 2); const m = b.mesh(mat({ baked: true }), scene, { lamps: LAMPS }); stage.dry.push(m); }
for (const [x, z, p, y] of [[-3.0, -21, '#3a5a8a', Math.PI], [3.05, -9, '#8a3a3a', 0], [3.05, -36, '#4a7a5a', 0], [-3.0, -45, '#8a7a4a', Math.PI]]) { const c = car({ paint: p, lights: 0 }, scene); c.g.position.set(x, 0, z); c.g.rotation.y = y; }
// cartazes por toda parte: em todo poste e em fileiras nas paredes
const HERO = [-5.15, 1.55, -12.9], ESQ = [-5.15, 1.55, -26.9];
const heroP = group(scene); cartaz(heroP, 0, 0, 0, 0);
const toco = new Build().ink('#f2eee2').quad([-.2, -.02, 0], [.2, -.02, 0], [.16, .025, 0], [-.18, .025, 0]).mesh(mat({ glow: .5 }), scene); toco.position.set(HERO[0], HERO[1] + .275, HERO[2] + .005);
for (const [x, z] of POLES) { if (x === HERO[0] && z === -13) continue; cartaz(city, x, 1.55, z + .1, 0, 1, rr(-.05, .05)); if (rnd() < .6) cartaz(city, x, 2.15, z + .1, 0, 1, rr(-.08, .08)); }
cartaz(city, 5.15, 1.0, -19.9, 0, 1, .06);
for (let z = -8; z > -70; z -= rr(3, 5)) { const n = 1 + (rnd() * 3 | 0); for (let k = 0; k < n; k++) { cartaz(city, -6.48, rr(1.4, 2.2), z - k * .47, Math.PI / 2, 1, rr(-.06, .06)); if (rnd() < .7) cartaz(city, 6.48, rr(1.4, 2.2), z - 1.7 - k * .47, -Math.PI / 2, 1, rr(-.06, .06)); } }
for (const z of [-21.5, -22, -22.5]) cartaz(city, -6.47, 1.75, z, Math.PI / 2, 1, rr(-.04, .04));
const air = new Sprites(400, scene);

// ------------------------------------------------------------ a sacola (a blusa amarela que ela comprou de manhã) e o celular
const sacola = group(biaR.arm.L.hand, 0, -.2, 0);
new Build().ink('#d9c4a0').box(.30, .32, .13, 0, -.04, 0).ink('#2a2430').beam([-.1, .12, 0], [0, .24, 0], .012).beam([.1, .12, 0], [0, .24, 0], .012).mesh(mat({ map: CLOTH, glow: .15 }), sacola);
new Build().ink('#f2c230').at(0, .14, 0, .2, 0, .3).ball(.12, .07, .05, 8, 5).at(.06, .16, .02, -.3, 0, -.4).ball(.08, .06, .04, 8, 4).mesh(mat({ map: CLOTH, glow: .3 }), sacola);
new Build().ink('#ffffff').box(.04, .055, .004, .13, .1, .07).mesh(mat({ glow: .5 }), sacola);
const telaT = (draw) => tex(128, 256, (g) => { shade(g, 0, 0, 128, 256, '#1a2a5a', '#4a2050'); draw(g); }, { mip: false });
const TELA = {
  bloq: telaT((g) => { words(g, '18:00', 64, 70, 40, '#ffffff'); g.font = '500 15px Newsreader'; g.fillStyle = '#e8e4f0'; g.textAlign = 'center'; g.fillText('sexta-feira', 64, 104); }),
  chama: telaT((g) => { g.font = '500 15px Newsreader'; g.fillStyle = '#e8e4f0'; g.textAlign = 'center'; g.fillText('chamando...', 64, 56); words(g, '(11) 90000-2340', 64, 84, 13, '#ffffff', { max: 116 }); g.fillStyle = '#e8303a'; g.beginPath(); g.arc(64, 210, 18, 0, 6.3); g.fill(); }),
};
const cel = group(scene), telaM = mat({ map: TELA.bloq, unlit: true, glow: 1.25 });
new Build().ink('#14121a').box(.074, .152, .009).mesh(mat({ env: .4 }), cel);
new Build().quad([-.033, -.07, .0052], [.033, -.07, .0052], [.033, .07, .0052], [-.033, .07, .0052]).mesh(telaM, cel);

// ------------------------------------------------------------ a sala (longe da rua, em x = 200): sofá, TV com novela, abajur
mood(MOOD_SALA);
const ROOM_LOCAL = [{ p: [2.3, 1.55, 1.9], r: 4.6, c: [1.0, .62, .30] }, { p: [0, 1.0, -2.1], r: 5.6, c: [.30, .46, 1.0] }, { p: [-2.5, 1.6, -.5], r: 3.2, c: [.22, .28, .55] }];   // assar a luz (coordenadas da sala)
for (const l of ROOM_LOCAL) ROOM.push({ ...l, p: [l.p[0] + RX, l.p[1], l.p[2]] });                                                                             // luz das pessoas (mundo)
const madeira = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#6a4a34'); for (let y = 0; y < 256; y += 32) { rect(g, 0, y, 256, 2, '#2a1a12'); for (let i = 0; i < 40; i++) rect(g, rnd() * 256, y + rnd() * 30, 20 + rnd() * 60, 1, 'rgba(30,15,8,.35)'); } speckle(g, 0, 0, 256, 256, 2000, .2, .1, 2); });
const papel = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#7a8a7a'); for (let x = 0; x < 256; x += 32) { rect(g, x, 0, 14, 256, 'rgba(255,250,230,.10)'); for (let y = 10; y < 256; y += 40) blot(g, x + 7, y, 5, 0xe8dcc0, .25); } speckle(g, 0, 0, 256, 256, 1500, .15, .08, 2); });
const sala = group(scene, RX, 0, 0), RL = { lamps: ROOM_LOCAL };
new Build().quad([-3, 0, 3], [3, 0, 3], [3, 0, -3], [-3, 0, -3], 8, 8, [0, 0, 3, 3]).mesh(mat({ map: madeira, baked: true }), sala, RL);
{ const w = new Build(), H = 2.7; w.quad([3, 0, 3], [-3, 0, 3], [-3, H, 3], [3, H, 3], 8, 4, [0, 0, 3, 1.4]).quad([-3, 0, -3], [3, 0, -3], [3, H, -3], [-3, H, -3], 8, 4, [0, 0, 3, 1.4]).quad([-3, 0, 3], [-3, 0, -3], [-3, H, -3], [-3, H, 3], 8, 4, [0, 0, 3, 1.4]).quad([3, 0, -3], [3, 0, 3], [3, H, 3], [3, H, -3], 8, 4, [0, 0, 3, 1.4]).quad([-3, H, -3], [3, H, -3], [3, H, 3], [-3, H, 3], 4, 4); w.mesh(mat({ map: papel, baked: true }), sala, RL); }
// janela (noite lá fora) e cortinas
new Build().quad([-2.98, .9, .2], [-2.98, .9, -1.2], [-2.98, 2.1, -1.2], [-2.98, 2.1, .2]).mesh(mat({ map: tex(128, 128, (g) => { shade(g, 0, 0, 128, 128, '#0a1030', '#2a1a40'); for (let i = 0; i < 9; i++) { const x = rnd() * 120, h = 30 + rnd() * 70; rect(g, x, 128 - h, 14 + rnd() * 14, h, '#120c22'); for (let k = 0; k < 4; k++) if (rnd() < .5) rect(g, x + 3, 128 - h + 6 + k * 12, 3, 4, '#ffc870'); } rect(g, 62, 0, 4, 128, '#2a2030'); rect(g, 0, 62, 128, 4, '#2a2030'); }), unlit: true, glow: .9 }), sala);
new Build().ink('#8a3a3a').box(.06, 1.5, .35, -2.95, 1.45, .35).box(.06, 1.5, .35, -2.95, 1.45, -1.35).mesh(mat({ map: CLOTH, baked: true }), sala, RL);
// sofá
new Build().ink('#5a4a6a').box(2.3, .30, .95, 0, .20, 1.2).box(1.05, .18, .82, -.54, .44, 1.12).box(1.05, .18, .82, .54, .44, 1.12).box(2.3, .78, .26, 0, .74, 1.62).box(.24, .58, .95, -1.2, .48, 1.2).box(.24, .58, .95, 1.2, .48, 1.2).mesh(mat({ map: CLOTH, baked: true }), sala, RL);
// tapete, mesinha, rack, TV, abajur
new Build().ink('#7a3a3a').quad([-1.3, .006, .3], [1.3, .006, .3], [1.3, .006, -1.6], [-1.3, .006, -1.6], 4, 4).mesh(mat({ map: KNIT, baked: true }), sala, RL);
new Build().ink('#4a3022').box(1.0, .05, .5, 0, .38, -.35).box(.05, .36, .05, -.45, .18, -.55).box(.05, .36, .05, .45, .18, -.55).box(.05, .36, .05, -.45, .18, -.15).box(.05, .36, .05, .45, .18, -.15).ink('#e8e0d0').at(.25, .44, -.3).tube(.04, .045, .1, 8).mesh(mat({ map: CLOTH, baked: true }), sala, RL);
new Build().ink('#3a2a20').box(1.9, .55, .45, 0, .28, -2.7).ink('#101014').box(1.36, .82, .08, 0, 1.0, -2.66).box(.3, .05, .2, 0, .57, -2.66).mesh(mat({ map: CLOTH, baked: true }), sala, RL);
const novelaT = tex(256, 144, (g) => { shade(g, 0, 0, 256, 144, '#e8a060', '#7a3a3a'); const f1 = faceTex({ skin: '#e6b08c', hair: '#5a3a1a', mood: 'smug' }).image, f2 = faceTex({ skin: '#a06a4a', hair: '#1a1210', mood: 'calm', stubble: true }).image; g.save(); g.scale(.36, .36); retrato(g, f1, 200, 230, 1, '#5a3a1a', '#c03050'); retrato(g, f2, 500, 220, 1.05, '#1a1210', '#2a3a6a'); g.restore(); }, { mip: false });
const tvM = mat({ map: novelaT, unlit: true, glow: 1 });
new Build().quad([-.62, -.35, 0], [.62, -.35, 0], [.62, .35, 0], [-.62, .35, 0]).mesh(tvM, group(sala, 0, 1.0, -2.615));
new Build().ink('#2a2228').tube(.14, .1, .04, 10).tube(.02, .02, 1.45, 6, .04).mesh(mat({}), group(sala, 2.3, 0, 1.9));
new Build().ink('#ffd9a0').tube(.26, .16, .32, 12, 1.42).mesh(mat({ glow: 1.1, map: CLOTH }), group(sala, 2.3, 0, 1.9));
// porta-retrato em cima da TV: a mãe e a Bia
{ const foto = tex(256, 180, (g) => { rect(g, 0, 0, 256, 180, '#d8c8a8'); shade(g, 8, 8, 240, 164, '#9ab0c8', '#c8a888'); g.save(); g.beginPath(); g.rect(8, 8, 240, 164); g.clip(); g.scale(.42, .42); retrato(g, faceTex({ ...MAE, mood: 'calm' }).image, 190, 220, 1.05, MAE.hair, MAE.top); retrato(g, fotoBia, 420, 230, 1, BIA.hair, '#f2c230'); g.restore(); });
  new Build().ink('#2a1a12').box(.62, .46, .03, 0, 0, -.02).mesh(mat({}), group(sala, -.9, 1.75, -2.94)); new Build().quad([-.28, -.2, 0], [.28, -.2, 0], [.28, .2, 0], [-.28, .2, 0]).mesh(mat({ map: foto, glow: .35 }), group(sala, -.9, 1.75, -2.92)); }
mood(MOOD_RUA);

// ------------------------------------------------------------ poses
const v1 = new V3(), v2 = new V3(), v3 = new V3();
function reachW(p, side, x, y, z, pole) { p.g.updateMatrixWorld(true); v3.set(x, y, z); p.torso.worldToLocal(v3); p.reach(side, v3.x, v3.y, v3.z, pole); }
function sentar(p) { p.hips.position.y = .92; p.torso.rotation.set(-.06, 0, 0); for (const s of ['L', 'R']) { const l = p.leg[s]; l.hp.rotation.set(-1.5, 0, l.s * .07); l.kn.rotation.set(1.45, 0, 0); } }
const BX = -5.55, BZ = -12.45;                                         // um pouco à esquerda do cartaz, para a câmera ver o cartaz por cima do ombro
const TA = WT(8, 'arrancou'), TSOLTA = TA + .55;
function biaPos(t) {
  if (t < 1.7) return { x: BX - .25 + .25 * smooth(0, 1.7, t), z: BZ + 1.3 * (1.7 - t), ry: Math.PI, walk: 1 };
  if (t < S(9) - .1) return { x: BX, z: BZ, ry: Math.PI, walk: 0 };
  if (t < WT(10, 'rua') - .15) return { x: BX - .1, z: BZ - 2.4 * (t - S(9) + .1), ry: Math.PI, walk: 1.3 };
  if (t < SN(13) - .1) return { x: .2, z: -20.5, ry: Math.PI + .9 * Math.sin((t - WT(10, 'rua')) * 1.3), walk: 0 };
  return { x: -5.95, z: -22.0, ry: -Math.PI / 2, walk: 0, cola: true };                    // v2: na parede, tocando a cola seca
}
function poseRua(t) {
  const b = biaPos(t); biaR.g.position.set(b.x, 0, b.z); biaR.g.rotation.y = b.ry;
  b.walk ? POSE.walk(biaR, t, 0, b.walk) : POSE.idle(biaR, t);
  biaR.setMood(t < WT(2, 'era') ? 'calm' : t < S(4) - .1 ? 'shock' : t < S(7) - .1 ? 'focus' : 'shock');
  if (!b.walk && t < S(9)) { const olhaCel = t > S(5) - .1 && t < S(6) - .1, olhaSacola = t > WT(6, 'que') && t < S(7) - .05; biaR.head.rotation.set(olhaCel ? .5 : olhaSacola ? .55 : .12, olhaSacola ? .35 : .05 * Math.sin(t * .7), 0); }
  if (b.cola) { biaR.head.rotation.set(.05, -.1, 0); reachW(biaR, 'R', -6.42, 1.62 + .02 * Math.sin(t * 3), -22.18, [-.6, -.8, -.2]); }
  lampsNear(LAMPS, b.x, b.z);
  // celular na mão (sexta, 18:00)
  cel.visible = t > S(5) - .1 && t < S(6) - .1;
  if (cel.visible) { biaR.reach('R', -.16, .30, .30, [-.6, -.8, -.2]); }
  // arrancando o cartaz
  const rip = t > S(8) - .12 && t < TSOLTA + .35;
  if (rip) {
    if (t < TA) { v1.set(BX + .3, 1.05, BZ - .05).lerp(v2.set(HERO[0] - .14, HERO[1] + .24, HERO[2] + .03), smooth(S(8) - .12, TA - .04, t)); }
    else if (t < TSOLTA) v1.set(HERO[0] - .14, HERO[1] + .24, HERO[2] + .03).lerp(v2.set(BX + .38, 1.0, BZ + .02), EASE.out(clamp((t - TA) / .3)));
    else v1.set(BX + .38, 1.0, BZ + .02).lerp(v2.set(BX + .3, .95, BZ + .05), smooth(TSOLTA, TSOLTA + .35, t));
    reachW(biaR, 'R', v1.x, v1.y, v1.z, [.6, -.8, -.2]); biaR.head.rotation.set(.1, -.15, 0);
  }
  biaR.g.updateMatrixWorld(true);
  // o cartaz: no poste, na mão, caindo, no chão
  heroP.visible = true; toco.visible = t >= TA;
  if (t < TA) { heroP.position.set(...HERO); heroP.rotation.set(0, 0, 0); }
  else if (t < TSOLTA) { biaR.arm.R.hand.getWorldPosition(v1); heroP.position.set(v1.x - .14, v1.y - .24, v1.z + .02); heroP.rotation.set(-.2 * smooth(TA, TSOLTA, t), .3 * smooth(TA, TSOLTA, t), -.35 * smooth(TA, TSOLTA, t)); }
  else { const k = clamp((t - TSOLTA) / 1.0), y = lerp(.78, .02, EASE.in(k)); heroP.position.set(BX + .26 + .25 * Math.sin(k * 5), y, BZ - .05 + .35 * k); heroP.rotation.set(lerp(-.2, -Math.PI / 2, smooth(0, 1, k)), .3 + 1.2 * k, -.35 + .8 * Math.sin(k * 6) * (1 - k)); }
  if (cel.visible) { biaR.arm.R.hand.getWorldPosition(v1); biaR.head.getWorldPosition(v2); cel.position.set(v1.x, v1.y + .06, v1.z); cel.lookAt(v2); telaM.uniforms.map.value = TELA.bloq; }
}
const TLIGA = WT(11, 'ligou') - .2;
function poseSala(t) {
  for (const [p, x] of [[biaS, -.42], [mae, .42]]) { p.g.position.set(RX + x, -.46, 1.15); p.g.rotation.y = Math.PI; sentar(p); }
  mae.setMood('calm'); mae.head.rotation.set(.04, -.04 + .03 * Math.sin(t * .6), 0); mae.reach('L', .14, .04, .30); mae.reach('R', -.14, .04, .30);
  biaS.setMood(t < WT(12, 'filha') ? 'calm' : 'shock');
  const ouvido = t >= E(11), vira = smooth(S(14) + .2, WT(14, 'do') - .1, t);
  biaS.head.rotation.set(ouvido ? .02 : .42, -1.0 * vira, ouvido ? .06 : 0);
  if (ouvido) biaS.reach('L', .2, .63, .08, [1, -.6, -.1]); else if (t >= TLIGA) { biaS.reach('L', .07, .32, .30, [.8, -.8, -.2]); biaS.reach('R', .0, .34, .32, [-.8, -.8, -.2]); } else biaS.reach('L', .12, .06, .30);
  if (!(t >= TLIGA && !ouvido)) biaS.reach('R', -.14, .04, .30);
  biaS.g.updateMatrixWorld(true); mae.g.updateMatrixWorld(true);
  cel.visible = true; biaS.arm.L.hand.getWorldPosition(v1); biaS.head.getWorldPosition(v2); cel.position.set(v1.x, v1.y + .05, v1.z); cel.lookAt(v2.x, v2.y + .05, v2.z); telaM.uniforms.map.value = t >= TLIGA ? TELA.chama : TELA.bloq;
  lampsNear(ROOM, RX, 1);
  const f = .75 + .35 * hash(Math.floor(t * 5)) + .1 * Math.sin(t * 23); tvM.uniforms.uGlow.value = f; flashLight(0, RX, 1.0, -1.9, 5.8, .30 * f, .48 * f, 1.0 * f);
}

// ------------------------------------------------------------ câmera e planos
const C = stage.cam;
function cam(px, py, pz, lx, ly, lz, fov = 45, roll = 0) { C.position.set(px, py, pz); C.up.set(0, 1, 0); C.lookAt(lx, ly, lz); if (roll) C.rotateZ(roll); C.fov = fov; }
const mao = (p, s) => p.arm[s].hand.getWorldPosition(new V3());
const rosto = (p) => { const v = p.head.getWorldPosition(new V3()); v.y += p.H * .5; return v; };
const [hx, hy, hz] = HERO;
const SHOTS = [
  [0, 'rua', (t, u) => { const b = biaPos(t); cam(b.x + .55, 1.05 + .1 * u, b.z + 2.3 - .4 * u, hx, 1.45, hz, 46, .02); }],                                        // chegando no poste
  [WT(1, 'desaparecida') - .05, 'rua', (t, u) => cam(hx + .22 - .12 * u, 1.6, hz + 1.15 - .2 * u, hx, 1.56, hz, 44)],                                              // o cartaz
  [S(2), 'rua', (t, u) => cam(hx + .02, 1.616, hz + .5 - .07 * u, hx, 1.616, hz, 40)],                                                                              // a foto
  [WT(2, 'era'), 'rua', (t, u) => { const r = rosto(biaR); cam(r.x - .42, r.y - .04, r.z - .68, r.x, r.y - .03, r.z, 44 - 4 * u); }],                                      // era ela
  [S(3) - .05, 'rua', (t, u) => cam(hx - .05 + .08 * u, 1.46, hz + .78, hx, 1.45, hz, 40, -.04)],                                                                  // BEATRIZ, 19 ANOS
  [S(4) - .03, 'rua', (t, u) => cam(BX + .34, 1.78, BZ + .6 - .05 * u, hx, 1.45, hz, 40)],                                                                          // lendo por cima do ombro
  [WT(4, 'vinte'), 'rua', (t, u) => cam(hx, 1.39, hz + .72 - .05 * u, hx, 1.388, hz, 38, .05)],                                                                      // 23:40
  [WT(4, 'na') - .05, 'rua', (t, u) => cam(hx + .05 - .08 * u, 1.37, hz + .72, hx, 1.365, hz, 40)],                                                                  // RUA DAS ACÁCIAS
  [SN(5) - .05, 'rua', (t, u) => cam(hx - .1 + .14 * smooth(0, 2.4, u), 1.31, hz + .5, hx - .08 + .14 * smooth(0, 2.4, u), 1.29, hz, 38)],                                                       // v2: o telefone embaixo
  [WTN(5, 'terminava') - .05, 'rua', (t, u) => cam(hx + .04, 1.3, hz + .32 - .04 * u, hx + .04, 1.29, hz, 30, .06)],                                              // v2: termina em 2340
  [S(5) - .05, 'rua', (t, u) => { cam(BX + .3, 1.98, BZ + .32, cel.position.x, cel.position.y, cel.position.z, 40 - 2 * u); }],                                   // o celular: 18:00
  [S(6) - .05, 'rua', (t, u) => cam(hx - .02, 1.505 + .01 * u, hz + .3, hx, 1.5, hz, 38)],                                                                          // a blusa amarela na foto
  [WT(6, 'que'), 'rua', (t, u) => { sacola.getWorldPosition(v1); cam(v1.x - .45 + .05 * u, v1.y + .18, v1.z - .5, v1.x, v1.y + .06, v1.z, 42); }],             // a sacola
  [S(7) - .05, 'rua', (t, u) => { const r = rosto(biaR); cam(r.x + .05, r.y - .12, r.z - .62 + .1 * u, r.x, r.y, r.z, 40, -.05); }],                           // ainda nem tinha usado
  [SN(9) - .05, 'rua', (t, u) => cam(hx - .02, 1.505 + .01 * u, hz + .26 - .04 * u, hx, 1.5, hz, 34, -.04)],                                                     // v2: ninguém tinha visto essa blusa
  [WTN(9, 'nem') - .05, 'rua', (t, u) => { const r = rosto(biaR); cam(r.x - .3, r.y - .2, r.z - .6 + .08 * u, r.x, r.y, r.z, 40, .06); }],                     // v2: nem a mãe
  [S(8) - .12, 'rua', (t, u) => cam(BX + 1.35, 1.5, BZ + 1.0, BX - .05, 1.35, BZ - .4, 46)],                                                                      // arrancou
  [S(9) - .05, 'rua', (t, u) => { const b = biaPos(t); cam(b.x + .6, 1.6, b.z + 2.4, ESQ[0], 1.5, ESQ[2], 44); }],                                               // na esquina
  [WT(9, 'outro'), 'rua', (t, u) => cam(ESQ[0] + .1, 1.58, ESQ[2] + .95 - .3 * u, ESQ[0], 1.56, ESQ[2], 42, .03)],                                                // tinha outro
  [S(10), 'rua', (t, u) => cam(-5.2, 1.7, -20.4 - .3 * u, -6.47, 1.75, -22.2, 46, -.12)],                                                                          // e outro (na parede)
  [WT(10, 'outro', 1), 'rua', (t, u) => cam(4.2, 1.1, -17.9 - .25 * u, 5.15, 1.6, -19.9, 44, .14)],                                                               // e outro (no poste)
  [WT(10, 'rua') - .12, 'rua', (t, u) => cam(1.2 + .8 * u, 2.0 + 4.2 * smooth(0, 1.2, u), -14.5 + 3 * smooth(0, 1.2, u), 0, .8, -24, 50)],                       // a rua inteira
  [SN(13) - .05, 'rua', (t, u) => cam(-5.92, 1.68, -21.35 - .1 * u, -6.44, 1.6, -22.15, 38)],                                                                  // v2: a cola já estava seca
  [WTN(13, 'como') - .05, 'rua', (t, u) => { const r = rosto(biaR); cam(r.x - .45, r.y - .05, r.z + .62 - .06 * u, r.x - .05, r.y, r.z, 44, -.04); }],                 // v2: há dias
  [S(11) - .2, 'sala', (t, u) => cam(RX + 1.3 - .15 * u, 1.35, -1.75 + .15 * u, RX, .9, 1.1, 52)],                                                                // em casa, no sofá
  [TLIGA, 'sala', (t, u) => { const m = mao(biaS, 'L'); cam(RX - 1.05, 1.45, 1.25, m.x, m.y, m.z, 42 - 2 * u); }],                                                // discando
  [E(11) + .05, 'sala', (t, u) => { const r = rosto(biaS); cam(r.x - .2, r.y - .02, r.z - .85 + .04 * u, r.x - .1, r.y, r.z, 40); }],                           // chamando... (rosto e celular no ouvido)
  [WTN(15, 'duas') - .05, 'sala', (t, u) => { const m = rosto(mae); cam(m.x + .35, m.y - .02, m.z - .95 + .08 * u, m.x, m.y, m.z, 38); }],                     // v2: duas (a mãe nem olha)
  [WTN(15, 'três') - .05, 'sala', (t, u) => cam(RX, 1.05, -.95 - .1 * u, RX, 1.0, 1.15, 50)],                                                                    // v2: três
  [SN(16) - .1, 'sala', (t, u) => { const r = rosto(biaS); cam(r.x - .12, r.y + .01, r.z - .5 + .04 * u, r.x - .05, r.y, r.z, 36, .05); }],                      // v2: atenderam
  [S(12), 'sala', (t, u) => { const r = rosto(biaS); cam(r.x - .16, r.y, r.z - .7 + .05 * u, r.x - .09, r.y, r.z, 38, -.06); }],                                // a voz no telefone
  [S(13) - .05, 'sala', (t, u) => { const r = rosto(biaS); cam(r.x - .1, r.y + .02, r.z - .55, r.x - .04, r.y + .02, r.z, 36); }],                              // era a voz da mãe
  [S(14) - .05, 'sala', (t, u) => { const r = rosto(biaS); cam(r.x + .08, r.y, r.z - .7 + .05 * u, r.x, r.y, r.z, 40); }],                                       // ela vira devagar
  [WT(14, 'do'), 'sala', (t, u) => { const r = rosto(biaS), m = rosto(mae); cam(r.x + .15, r.y, r.z - .6, m.x, m.y - .02, m.z, 44 - 2 * u, .015 * Math.sin(t * 2)); }], // a mãe, do lado
  [WT(14, 'no') - .03, 'sala', (t, u) => cam(RX, 1.05, -.95 - .1 * u, RX, 1.0, 1.15, 52)],                                                                       // no sofá
  [S(15) - .05, 'sala', (t, u) => { const m = rosto(mae); cam(m.x + .35, m.y - .02, m.z - .95 + .08 * u, m.x, m.y, m.z, 38); }],                                  // vendo novela
  [E(15) + .35, 'sala', (t, u) => cam(RX - .15, 1.35, 2.6, RX, 1.45, -2.4, 48 - u)],                                                                                // por trás do sofá, a TV
];
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; return i; };

// ------------------------------------------------------------ camada Reels (legenda, palavras grandes, soco, flash, escuros, pergunta)
const KEY = /^(desaparecida|poste|foto|beatriz|dezenove|sexta-feira|vinte|quarenta|acácias|seis|tarde|amarela|manhã|nem|usado|arrancou|outro|inteira|mãe|número|cartaz|filha|três|dias|sumiu|voz|ali|sofá|novela|telefone|dois|quatro|zero|ninguém|blusa|seca|chamou|duas|atenderam)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|das|que|pro|pra|se|um|uma|em|na|no|nas|nos|por|não|às|só)$/i;
const SEM_LEGENDA = (n, w) => (n === 2 && w.t >= WT(2, 'era'));
const CH = [];
TL.forEach((L) => {
  let cur = null;
  L.w.forEach((w) => {
    if (SEM_LEGENDA(L.n, w)) return;
    const txt = w.w.replace(/[.,:!?…]/g, '');
    const full = cur && (((cur.words.length >= 3 || cur.len + txt.length > 13) && !GLUE.test(cur.words[cur.words.length - 1])) || cur.words.length >= 4 || cur.len + txt.length > 16);
    if (!cur || full) { cur = { t: w.t, words: [], len: 0, n: L.n }; CH.push(cur); }
    cur.words.push(txt); cur.len += txt.length + 1;
  });
  if (cur) cur.lineEnd = L.n === 2 ? WT(2, 'era') - .02 : L.e;
});
CH.forEach((c, i) => { const nx = CH[i + 1]; c.e = c.lineEnd !== undefined ? c.lineEnd + .25 : nx.t; if (nx && c.e > nx.t) c.e = nx.t; c.html = (c.n === M[12] && (i === 0 || CH[i - 1].n !== M[12]) ? '“' : '') + c.words.map((w) => KEY.test(w) ? `<span class="k">${w.toUpperCase()}</span>` : w.toUpperCase()).join(' ') + (c.n === M[12] && i + 1 < CH.length && CH[i + 1].n !== M[12] ? '”' : ''); });
const BIG = [
  { t: WT(2, 'era'), e: S(3) - .02, txt: 'ERA DELA', stamp: true },
  { t: WT(4, 'vinte'), e: WT(4, 'na') - .05, txt: '23:40', red: true, sub: 'SEXTA-FEIRA' },
  { t: WT(5, 'seis'), e: E(5) + .25, txt: '18:00', sub: 'SEXTA-FEIRA' },
  { t: WT(12, 'três'), e: E(12) + .2, txt: '3 DIAS', red: true },
  { t: WTN(5, 'dois'), e: WTN(5, 'três'), txt: '2', red: true }, { t: WTN(5, 'três'), e: WTN(5, 'quatro'), txt: '23', red: true },
  { t: WTN(5, 'quatro'), e: WTN(5, 'zero'), txt: '234', red: true }, { t: WTN(5, 'zero'), e: EN(5) + .25, txt: '2340', red: true, sub: '23:40?' },
  { t: WTN(13, 'dias'), e: EN(13) + .2, txt: 'HÁ DIAS', red: true },
];
const TOP = [
  { t: WT(4, 'sexta-feira'), e: WT(4, 'vinte'), txt: 'SEXTA-FEIRA' },
  { t: WT(4, 'rua'), e: E(4) + .2, txt: 'RUA DAS ACÁCIAS' },
  { t: S(5), e: WT(5, 'seis'), txt: 'HOJE É SEXTA' },
];
const PUNCH = [.2, WT(1, 'desaparecida'), WT(2, 'era'), WT(3, 'beatriz'), WT(4, 'vinte'), WT(5, 'seis'), WT(6, 'amarela'), WT(7, 'nem'), TA, WT(9, 'outro'), S(10), WT(10, 'outro', 1), WT(10, 'rua'), WT(12, 'filha'), WT(12, 'três'), WT(14, 'ali'), WT(14, 'no'),
  WTN(5, 'telefone'), WTN(5, 'dois'), WTN(5, 'três'), WTN(5, 'quatro'), WTN(5, 'zero'), WTN(9, 'nem'), WTN(13, 'seca'), WTN(13, 'dias'), WTN(15, 'duas'), WTN(15, 'três'), WTN(16, 'atenderam')];
const FLASH = [WT(2, 'era'), TA, WT(12, 'filha'), WTN(5, 'zero')];
const FADES = [[EN(13) + .05, EN(13) + .3, SN(14) - .25, SN(14) - .05, 1], [E(15) + .25, E(15) + .9, END, END + 1, .6]];
const CTA = E(15) + .6;
const since = (t, list) => { let best = 1e9; for (const p of list) if (t >= p && t - p < best) best = t - p; return best; };
const kick = (t) => { const d = since(t, PUNCH); return d < 1.2 ? Math.exp(-d * 6) : 0; };
const capEl = $('cap'), bigEl = $('big'), topEl = $('top'), flashEl = $('flash'), fadeEl = $('fade'), ctaEl = $('cta'), parteEl = $('parte');
function overlay(t) {
  const ci = CH.findIndex((c) => t >= c.t && t < c.e);
  capEl.innerHTML = ci >= 0 ? CH[ci].html : ''; capEl.style.visibility = ci >= 0 ? 'visible' : 'hidden'; capEl.className = 'stroke' + (ci >= 0 && CH[ci].n === M[12] ? ' fone' : '');
  if (ci >= 0) capEl.style.transform = `scale(${1 + .22 * Math.exp(-(t - CH[ci].t) * 16)})`;
  const B = BIG.find((b) => t >= b.t && t < b.e);
  bigEl.style.visibility = B ? 'visible' : 'hidden';
  if (B) { const d = t - B.t; bigEl.className = 'stroke' + (B.stamp ? ' stamp' : ''); bigEl.style.color = B.red ? '#ff3b2a' : ''; bigEl.innerHTML = B.txt + (B.sub ? `<small>${B.sub}</small>` : ''); bigEl.style.fontSize = `${Math.min(180, Math.floor(1300 / B.txt.length))}px`; bigEl.style.transform = `scale(${1 + .6 * Math.exp(-d * 14)}) rotate(${B.stamp ? -6 : 0}deg)`; bigEl.style.opacity = Math.min(1, d * 12); }
  const T = TOP.find((x) => t >= x.t && t < x.e);
  topEl.style.visibility = T ? 'visible' : 'hidden'; if (T) { topEl.textContent = T.txt; topEl.style.transform = `scale(${1 + .4 * Math.exp(-(t - T.t) * 14)})`; }
  parteEl.style.visibility = t < S(2) - .1 ? 'visible' : 'hidden';
  const df = since(t, FLASH); flashEl.style.opacity = df < .2 ? (.85 * (1 - df / .2)).toFixed(3) : 0;
  let f = 0; for (const [a, b, c, d, o] of FADES) if (t >= a && t < d) f = Math.max(f, o * (t < b ? (t - a) / (b - a) : t < c ? 1 : (d - t) / (d - c)));
  fadeEl.style.opacity = f.toFixed(3);
  ctaEl.style.visibility = t >= CTA ? 'visible' : 'hidden'; if (t >= CTA) ctaEl.style.transform = `scale(${1 + .3 * Math.exp(-(t - CTA) * 12)})`;
}

// ------------------------------------------------------------ um quadro, só a partir de t
function pose(t) {
  const [t0, set, plano] = SHOTS[shotAt(t)], rua = set === 'rua';
  mood(rua ? MOOD_RUA : MOOD_SALA); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  biaR.g.visible = rua; biaS.g.visible = mae.g.visible = !rua; heroP.visible = toco.visible = rua;
  rua ? poseRua(t) : poseSala(t);
  plano(t, t - t0);
  const k = kick(t); C.fov *= 1 - .13 * k; C.rotateZ(.02 * k * Math.sin(t * 50)); C.updateProjectionMatrix();
  air.begin(); if (rua) lampGlow(LAMPS, air); air.end();
}
// capa: a Bia em choque segurando o cartaz com a foto dela, luz quente de baixo
const CAPAS = { A: ['O CARTAZ ERA', 'DELA', 'E ELA AINDA<br><span class="red">NÃO TINHA SUMIDO</span>'], B: ['ELA SOME HOJE', 'ÀS 23:40', 'QUEM COLOU<br>ESSE <span class="red">CARTAZ</span>?'] };
function poseCapa() {
  mood(MOOD_RUA); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  biaS.g.visible = mae.g.visible = cel.visible = toco.visible = false; biaR.g.visible = heroP.visible = true;
  const x = -5.6, z = -9; biaR.g.position.set(x, 0, z); biaR.g.rotation.y = 0; POSE.idle(biaR, 0); biaR.setMood('shock'); biaR.head.rotation.set(-.05, .12, .06);
  heroP.position.set(x + .44, 1.6, z + .16); heroP.rotation.set(0, -.12, .05);                                      // o cartaz erguido do lado do rosto
  sacola.visible = false; reachW(biaR, 'L', x + .3, 1.36, z + .14, [1, -.6, -.2]);
  lampsNear(LAMPS, x, z); flashLight(0, x + .15, .95, z + .85, 2.8, 1.5, .75, .35);
  cam(x + .21, 1.62, z + 2.3, x + .21, 1.68, z, 40);
  C.updateProjectionMatrix(); air.begin(); lampGlow(LAMPS, air); air.end();
}
function capa() {
  const c = CAPAS[SPEC.capa]; for (const id of ['cap', 'big', 'top', 'cta', 'parte']) $(id).style.visibility = 'hidden';
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  $('l1').innerHTML = c[0]; $('l2').innerHTML = c[1]; $('l3').innerHTML = c[2];
  const a = $('arrow'); a.style.left = '823px'; a.style.top = '966px'; a.style.transform = 'rotate(90deg)';   // vem de baixo, aponta a foto
}
function renderAt(t) {
  if (SPEC.capa) { stage.render(.5, poseCapa, { ghost: 0 }); capa(); return; }
  const t0 = SHOTS[shotAt(t)][0]; stage.render(t, pose, { ghost: t - 1 / 45 < t0 ? 0 : .22, back: 1 / 45 }); overlay(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
