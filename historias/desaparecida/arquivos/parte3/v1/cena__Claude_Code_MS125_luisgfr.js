// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-153644-988d
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena Desaparecida parte 3
// Assunto            : Cena 3D PS2 da parte 3 da serie Desaparecida (a outra Bia, postes apagando, cartaz com a sua foto)
// Origem             : solicitacao do usuario
// Motivo             : Usuario pediu a parte 3 da serie Desaparecida
// Criado em          : 2026-12-18 15:36:44
// Ultima modificacao : 2026-12-18 15:36:19
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  CENA: "Desaparecida", parte 3 (final). A outra Bia explica a troca, os postes apagam um a um, o relógio parado,   ██
// ██  o cartaz novo ("hoje"), a Bia colando cartazes e o cartaz com a foto de quem assiste. Depois do STYLE KIT.       ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const TL = SPEC.tl.linhas, END = SPEC.tl.total;
const SN = (n) => TL[n - 1].s, EN = (n) => TL[n - 1].e;
const WTN = (n, w, k = 0) => { const x = TL[n - 1].w.filter((o) => o.w.toLowerCase().includes(w))[k]; if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };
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
const biaS = person({ ...biaOpts, shoes: '#e8e4dc' }, scene); cabeloLongo(biaS, BIA.hair);    // (sala; fica escondida)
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

// ------------------------------------------------------------ os cartazes (o da Bia, o de "hoje", os de outras pessoas e o seu)
const fotoBia = faceTex({ ...BIA, mood: 'calm' }).image;
function retrato(g, face, cx, cy, k, cabelo, roupa, pele = BIA.skin) {
  g.fillStyle = cabelo; g.beginPath(); g.ellipse(cx, cy + 6 * k, 96 * k, 128 * k, 0, 0, 6.3); g.fill(); g.fillRect(cx - 96 * k, cy + 6 * k, 192 * k, 150 * k);
  g.fillStyle = roupa; g.beginPath(); g.ellipse(cx, cy + 205 * k, 150 * k, 72 * k, 0, Math.PI, 0); g.fill(); g.fillRect(cx - 150 * k, cy + 200 * k, 300 * k, 60 * k);
  g.fillStyle = css(pele, .85); g.fillRect(cx - 22 * k, cy + 70 * k, 44 * k, 70 * k);
  g.save(); g.beginPath(); g.ellipse(cx, cy, 70 * k, 88 * k, 0, 0, 6.3); g.clip(); g.drawImage(face, 172, 40, 168, 212, cx - 74 * k, cy - 92 * k, 148 * k, 186 * k); g.restore();
  g.fillStyle = cabelo; g.beginPath(); g.ellipse(cx, cy - 74 * k, 78 * k, 34 * k, 0, 0, 6.3); g.fill();
}
function cartazTex(o) {
  return tex(512, 726, (g) => {
    rect(g, 0, 0, 512, 726, '#f2eee2'); shade(g, 0, 0, 512, 726, 'rgba(255,250,235,0)', 'rgba(120,100,70,.22)');
    words(g, o.tit || 'DESAPARECIDA', 256, 72, 80, '#c8141e', { max: 476 });
    const fx = 106, fy = 128, fw = 300, fh = 316;
    g.save(); g.beginPath(); g.rect(fx, fy, fw, fh); g.clip();
    if (o.face) { shade(g, fx, fy, fw, fh, '#a8bdd2', '#6a7f9a'); retrato(g, o.face, 256, 268, 1, o.cabelo, o.roupa, o.pele); }
    else {                                                                          // sem foto: a silhueta de quem assiste
      shade(g, fx, fy, fw, fh, '#4a4452', '#1a1620');
      g.fillStyle = '#07060a'; g.beginPath(); g.ellipse(256, 250, 72, 90, 0, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(256, 440, 150, 92, 0, 0, 6.3); g.fill();
      words(g, '?', 256, 256, 130, '#e8e4dc');
    }
    speckle(g, fx, fy, fw, fh, 1600, .22, .14, 2); g.restore();
    g.strokeStyle = '#2a2430'; g.lineWidth = 4; g.strokeRect(fx, fy, fw, fh);
    words(g, o.nome, 256, 482, 46, '#141018', { max: 460 });
    words(g, 'VISTA PELA ÚLTIMA VEZ:', 256, 528, 26, '#3a3440', { max: 440 });
    words(g, o.quando || 'SEXTA-FEIRA, 23:40', 256, 563, 38, '#c8141e', { max: 460 });
    words(g, 'RUA DAS ACÁCIAS', 256, 601, 32, '#141018', { max: 440 });
    g.setLineDash([7, 6]); g.strokeStyle = '#6a6470'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 628); g.lineTo(512, 628); g.stroke();
    for (let i = 0; i < 8; i++) { const x = i * 64; g.beginPath(); g.moveTo(x, 628); g.lineTo(x, 726); g.stroke(); g.save(); g.translate(x + 32, 677); g.rotate(-Math.PI / 2); words(g, '(11) 90000-2340', 0, 0, 14, '#141018', { max: 92 }); g.restore(); }
    g.setLineDash([]); speckle(g, 0, 0, 512, 726, 2500, .12, .1, 2); for (let i = 0; i < 6; i++) blot(g, rr(0, 512), rr(0, 726), rr(20, 60), 0x8a7040, .10);
    for (const [x, y, a] of [[40, 18, -.5], [472, 18, .5]]) { g.save(); g.translate(x, y); g.rotate(a); rect(g, -34, -12, 68, 24, 'rgba(230,225,200,.55)'); g.restore(); }
  }, { aniso: 8 });
}
const BIA_C = { face: fotoBia, cabelo: BIA.hair, roupa: '#f2c230', nome: 'BEATRIZ, 19 ANOS' };
const CT = {
  bia: cartazTex(BIA_C),
  hoje: cartazTex({ ...BIA_C, quando: 'HOJE' }),
  voce: cartazTex({ tit: 'DESAPARECIDO(A)', nome: 'VOCÊ', quando: 'HOJE, 23:40' }),
  outros: [
    cartazTex({ face: faceTex({ skin: '#e6b08c', hair: '#5a3a1a', mood: 'calm', stubble: true }).image, cabelo: '#5a3a1a', roupa: '#3a6a9a', pele: '#e6b08c', nome: 'LUCAS, 23 ANOS' }),
    cartazTex({ face: faceTex({ skin: '#8a5a3e', hair: '#141010', mood: 'calm' }).image, cabelo: '#141010', roupa: '#c03050', pele: '#8a5a3e', nome: 'ANA, 31 ANOS' }),
    cartazTex({ face: faceTex({ skin: '#f0c8a8', hair: '#c8a060', mood: 'calm' }).image, cabelo: '#c8a060', roupa: '#4a8a4a', pele: '#f0c8a8', nome: 'PEDRO, 16 ANOS' }),
  ],
};
const PW = .42, PH = .594;
const cartazGeo = new Build().quad([-PW / 2, -PH / 2, 0], [PW / 2, -PH / 2, 0], [PW / 2, PH / 2, 0], [-PW / 2, PH / 2, 0], 2, 3).geo();
const cartazM = mat({ map: CT.bia, glow: .55 });
function cartaz(parent, x, y, z, ry, s = 1, rz = 0, m = cartazM) { const o = new THREE.Mesh(cartazGeo, m); o.position.set(x, y, z); o.rotation.set(0, ry, rz); o.scale.setScalar(s); parent.add(o); return o; }

// ------------------------------------------------------------ a rua, 23:40, vazia (sem carro nenhum)
const city = group(scene), POLES = [];
for (let i = -1; i < 8; i++) { streetLamp(city, LAMPS, -5.15, -13 - i * 14, 0); POLES.push([-5.15, -13 - i * 14]); streetLamp(city, LAMPS, 5.15, -20 - i * 14, Math.PI); POLES.push([5.15, -20 - i * 14]); }
const SHP = { pad: shopTex('PADARIA', 'glass', '#7a5a3a', '#ffcf80', '#ffd9a0'), far: shopTex('FARMÁCIA', 'glass', '#3a6a5a', '#bfffe0', '#7dffb0'), s1: shopTex('', 'shutter', '#5a5468', '#000000'), s2: shopTex('', 'shutter', '#6a5a50', '#000000'), lav: shopTex('LAVANDERIA', 'shutter', '#4a5878', '#000000'), bar: shopTex('BAR', 'glass', '#7a3848', '#ffb45a', '#ff6a8a') };
const WL = [wallTex('brick', '#8a5a4a', '#c0a890'), wallTex('panel', '#6a6a8a', '#a0a4bc'), wallTex('brick', '#7a4a48', '#b8a49a'), wallTex('panel', '#7a6a5a', '#b0a090')];
{ let z = 16; const sh = [[SHP.s1, SHP.pad], [SHP.s2, SHP.s1], [SHP.lav, SHP.s2], [SHP.s1, SHP.bar], [SHP.far, SHP.s1]]; for (let i = 0; z > -118; i++) { const d = [14, 14, 21, 14, 14][i % 5]; building(city, LAMPS, -13, z - d / 2, 13, d, 7 + [3, 6, 1, 5, 8][i % 5], WL[i % 4], { e: sh[i % 5] }, { uo: i * .25, faces: 'e' }); building(city, LAMPS, 13, z - d / 2, 13, d, 7 + [5, 1, 7, 3, 6][i % 5], WL[(i + 2) % 4], { w: sh[(i + 2) % 5] }, { uo: i * .5, faces: 'w' }); z -= d; } }
building(city, LAMPS, 0, -126, 40, 12, 16, WL[1], {}, { faces: 's' });
const asphalt = tex(512, 512, (g) => { rect(g, 0, 0, 512, 512, '#5c5a72'); speckle(g, 0, 0, 512, 512, 14000, .30, .20, 2); for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(20,16,34,${.1 + rnd() * .22})`; g.fillRect(rnd() * 480, rnd() * 480, 30 + rnd() * 110, 20 + rnd() * 80); } }, { aniso: 8 });
const paving = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#8a86a0'); speckle(g, 0, 0, 256, 256, 5000, .22, .16, 2); for (let i = 0; i < 4; i++) { rect(g, i * 64, 0, 3, 256, 'rgba(20,14,34,.7)'); rect(g, 0, i * 64, 256, 3, 'rgba(20,14,34,.7)'); } }, { aniso: 8 });
const flat = (b, x0, z0, x1, z1, y, s = 1.4) => b.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], Math.ceil((x1 - x0) / s), Math.ceil((z1 - z0) / s));
stage.dry.push(flat(new Build(), -4, -122, 4, 22, 0).mesh(wetMat(stage, asphalt, { metres: 8, wet: .85 }), scene, { lamps: LAMPS, amb: .9 }));
stage.dry.push(flat(flat(new Build(), -6.9, -122, -4, 22, .14), 4, -122, 6.9, 22, .14).mesh(wetMat(stage, paving, { metres: 4, wet: .5 }), scene, { lamps: LAMPS, amb: .95 }));
{ const kb = new Build().ink('#8d88a8'); for (let z = 22; z > -120; z -= 3) { kb.quad([4, 0, z - 3], [4, 0, z], [4, .145, z], [4, .145, z - 3]); kb.quad([-4, 0, z], [-4, 0, z - 3], [-4, .145, z - 3], [-4, .145, z]); } kb.mesh(BAKED_CLOTH, scene, { lamps: LAMPS }); }
{ const b = new Build().ink('#e8b83c'); for (let z = 20; z > -118; z -= 4.4) flat(b, -.09, z - 2.2, .09, z, .012, 2); const m = b.mesh(mat({ baked: true }), scene, { lamps: LAMPS }); stage.dry.push(m); }
const POSTE2 = [-5.15, -41], BDX = -.6, BDZ = -33, KX = 5.15, KZ = -34;       // KX/KZ: o último poste aceso
for (const [x, z] of POLES) { if (x === POSTE2[0] && z === POSTE2[1]) continue; if (x === KX && z === KZ) continue; cartaz(city, x, 1.55, z + .1, 0, 1, rr(-.05, .05)); if (rnd() < .6) cartaz(city, x, 2.15, z + .1, 0, 1, rr(-.08, .08)); }
const posteM = mat({ map: CT.bia, glow: .55 });
cartaz(city, POSTE2[0], 1.75, POSTE2[1] + .1, 0, 1, 0, posteM);                       // o que a outra Bia colou (depois vira o de "hoje")
cartaz(city, KX, 1.75, KZ + .1, 0, 1, 0, mat({ map: CT.voce, glow: .6 }));           // o que a Bia cola no fim: a foto é a sua
for (let z = -8; z > -70; z -= rr(3, 5)) { if (z < -28 && z > -34) continue; const n = 1 + (rnd() * 3 | 0); for (let k = 0; k < n; k++) { cartaz(city, -6.48, rr(1.4, 2.2), z - k * .47, Math.PI / 2, 1, rr(-.06, .06)); if (rnd() < .7) cartaz(city, 6.48, rr(1.4, 2.2), z - 1.7 - k * .47, -Math.PI / 2, 1, rr(-.06, .06)); } }
const OUTROS_Z = [-29.6, -30.5, -31.4];                                                  // fotos diferentes, uma em cada
OUTROS_Z.forEach((z, i) => cartaz(city, -6.47, 1.78, z, Math.PI / 2, 1, [.03, -.04, .02][i], mat({ map: CT.outros[i], glow: .55 })));
const PLACA = [-4.45, 2.6, -37.5];
const placaT = tex(512, 160, (g) => { rect(g, 0, 0, 512, 160, '#eef0f4'); rect(g, 9, 9, 494, 142, '#1d4c9c'); words(g, 'RUA DAS ACÁCIAS', 256, 82, 64, '#ffffff', { max: 466 }); speckle(g, 0, 0, 512, 160, 1500, .14, .1, 2); grime(g, 0, 0, 512, 160, 20, .2); });
new Build().ink('#3a3848').tube(.035, .035, 2.8, 8).mesh(mat({}), group(city, PLACA[0], 0, PLACA[2]));
{ const pl = group(city, PLACA[0], PLACA[1], PLACA[2]); pl.rotation.y = .37; new Build().quad([-.52, -.16, .04], [.52, -.16, .04], [.52, .16, .04], [-.52, .16, .04]).mesh(mat({ map: placaT, glow: .7 }), pl); new Build().ink('#2a2a34').box(1.06, .34, .02, 0, 0, .02).mesh(mat({}), pl); }
for (let i = 0; i < 70; i++) { const m = cartaz(city, rr(-3.8, 3.8), .02 + i * .0004, rr(-41, -27), 0); m.rotation.set(-Math.PI / 2, 0, rr(-3.1, 3.1)); }
const air = new Sprites(400, scene);
const capaCartaz = cartaz(scene, 0, -99, 0, 0, 1, 0, mat({ map: CT.voce, glow: .55 }));

// os postes apagam um a um, do mais longe para o mais perto; o último (KX, KZ) fica aceso
const T_OFF0 = WTN(19, 'postes') - .1, T_OFF1 = EN(19) + .25;
const LONGE = LAMPS.filter((l) => l.lamp && l.lamp[2] < BDZ - 3).sort((a, b) => a.lamp[2] - b.lamp[2]);
LONGE.forEach((l, i) => { l.off = lerp(T_OFF0, T_OFF1, i / Math.max(1, LONGE.length - 1)); });
const KEEP = LAMPS.filter((l) => l.lamp).sort((a, b) => Math.hypot(a.lamp[0] - KX, a.lamp[2] - KZ) - Math.hypot(b.lamp[0] - KX, b.lamp[2] - KZ))[0];
for (const l of LAMPS) if (l.lamp && l.off === undefined && l !== KEEP) l.off = T_OFF1 + .1;
const aceso = (l, t) => l.off === undefined || t < l.off;
const apagados = (t) => LONGE.filter((l) => t >= l.off).length / LONGE.length;
function glows(t, S) { for (const l of LAMPS) if (l.lamp && aceso(l, t)) { const [x, y, z] = l.lamp; S.put(1, x, y, z, 1.9, 1, .62, .26, .55, { add: 1 }); S.put(1, x, y, z, .5, 1, .9, .7, .8, { add: 1 }); } }

// ------------------------------------------------------------ o celular
const telaT = (draw) => tex(128, 256, (g) => { shade(g, 0, 0, 128, 256, '#1a2a5a', '#4a2050'); draw(g); }, { mip: false });
const txt = (g, s, y, size = 15, cor = '#e8e4f0') => { g.font = `500 ${size}px Newsreader`; g.fillStyle = cor; g.textAlign = 'center'; g.fillText(s, 64, y); };
const TELA = telaT((g) => { words(g, '23:40', 64, 70, 40, '#ffffff'); txt(g, 'sexta-feira', 104); txt(g, 'sem serviço', 230, 12, '#ff8a8a'); });
const cel = group(scene), telaM = mat({ map: TELA, unlit: true, glow: 1.25 });
new Build().ink('#14121a').box(.074, .152, .009).mesh(mat({ env: .4 }), cel);
new Build().quad([-.033, -.07, .0052], [.033, -.07, .0052], [.033, .07, .0052], [-.033, .07, .0052]).mesh(telaM, cel);

// ------------------------------------------------------------ a sala vazia (em x = 200): sofá, TV desligada, relógio parado
mood(MOOD_SALA);
const ROOM_LOCAL = [{ p: [2.3, 1.55, 1.9], r: 4.6, c: [1.0, .62, .30] }, { p: [0, 1.0, -2.1], r: 5.6, c: [.30, .46, 1.0] }, { p: [-2.5, 1.6, -.5], r: 3.2, c: [.22, .28, .55] }];
for (const l of ROOM_LOCAL) ROOM.push({ ...l, p: [l.p[0] + RX, l.p[1], l.p[2]] });
const madeira = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#6a4a34'); for (let y = 0; y < 256; y += 32) { rect(g, 0, y, 256, 2, '#2a1a12'); for (let i = 0; i < 40; i++) rect(g, rnd() * 256, y + rnd() * 30, 20 + rnd() * 60, 1, 'rgba(30,15,8,.35)'); } speckle(g, 0, 0, 256, 256, 2000, .2, .1, 2); });
const papel = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#7a8a7a'); for (let x = 0; x < 256; x += 32) { rect(g, x, 0, 14, 256, 'rgba(255,250,230,.10)'); for (let y = 10; y < 256; y += 40) blot(g, x + 7, y, 5, 0xe8dcc0, .25); } speckle(g, 0, 0, 256, 256, 1500, .15, .08, 2); });
const sala = group(scene, RX, 0, 0), RL = { lamps: ROOM_LOCAL };
new Build().quad([-3, 0, 3], [3, 0, 3], [3, 0, -3], [-3, 0, -3], 8, 8, [0, 0, 3, 3]).mesh(mat({ map: madeira, baked: true }), sala, RL);
{ const w = new Build(), H = 2.7; w.quad([3, 0, 3], [-3, 0, 3], [-3, H, 3], [3, H, 3], 8, 4, [0, 0, 3, 1.4]).quad([-3, 0, -3], [3, 0, -3], [3, H, -3], [-3, H, -3], 8, 4, [0, 0, 3, 1.4]).quad([-3, 0, 3], [-3, 0, -3], [-3, H, -3], [-3, H, 3], 8, 4, [0, 0, 3, 1.4]).quad([3, 0, -3], [3, 0, 3], [3, H, 3], [3, H, -3], 8, 4, [0, 0, 3, 1.4]).quad([-3, H, -3], [3, H, -3], [3, H, 3], [-3, H, 3], 4, 4); w.mesh(mat({ map: papel, baked: true }), sala, RL); }
const cortM = mat({ map: CLOTH, tint: '#8a3a3a' });
for (const z of [-.15, -.85]) { const c = group(sala, -2.95, 1.45, z); c.scale.z = 2; new Build().box(.06, 1.5, .35).mesh(cortM, c); }   // cortinas fechadas
new Build().ink('#5a4a6a').box(2.3, .30, .95, 0, .20, 1.2).box(1.05, .18, .82, -.54, .44, 1.12).box(1.05, .18, .82, .54, .44, 1.12).box(2.3, .78, .26, 0, .74, 1.62).box(.24, .58, .95, -1.2, .48, 1.2).box(.24, .58, .95, 1.2, .48, 1.2).mesh(mat({ map: CLOTH, baked: true }), sala, RL);
new Build().ink('#7a3a3a').quad([-1.3, .006, .3], [1.3, .006, .3], [1.3, .006, -1.6], [-1.3, .006, -1.6], 4, 4).mesh(mat({ map: KNIT, baked: true }), sala, RL);
new Build().ink('#4a3022').box(1.0, .05, .5, 0, .38, -.35).box(.05, .36, .05, -.45, .18, -.55).box(.05, .36, .05, .45, .18, -.55).box(.05, .36, .05, -.45, .18, -.15).box(.05, .36, .05, .45, .18, -.15).ink('#e8e0d0').at(.25, .44, -.3).tube(.04, .045, .1, 8).mesh(mat({ map: CLOTH, baked: true }), sala, RL);
new Build().ink('#3a2a20').box(1.9, .55, .45, 0, .28, -2.7).ink('#101014').box(1.36, .82, .08, 0, 1.0, -2.66).box(.3, .05, .2, 0, .57, -2.66).mesh(mat({ map: CLOTH, baked: true }), sala, RL);
new Build().ink('#2a2228').tube(.14, .1, .04, 10).tube(.02, .02, 1.45, 6, .04).mesh(mat({}), group(sala, 2.3, 0, 1.9));
new Build().ink('#6a5a48').tube(.26, .16, .32, 12, 1.42).mesh(mat({ map: CLOTH }), group(sala, 2.3, 0, 1.9));       // abajur apagado
new Build().ink('#6a4630').box(.05, 2.05, .92, 2.965, 1.025, -.6).ink('#3a2418').box(.04, 2.15, .06, 2.97, 1.075, -1.09).box(.04, 2.15, .06, 2.97, 1.075, -.11).box(.04, .06, 1.04, 2.97, 2.13, -.6).mesh(mat({ map: madeira, baked: true }), sala, RL);
const LED = tex(160, 64, (g) => { rect(g, 0, 0, 160, 64, '#140406'); words(g, '23:40', 80, 34, 44, '#ff2a1a', { max: 150 }); }, { mip: false });
new Build().ink('#1a1418').box(.26, .1, .08).mesh(mat({}), group(sala, .82, .6, -2.62));
new Build().quad([-.11, -.04, 0], [.11, -.04, 0], [.11, .04, 0], [-.11, .04, 0]).mesh(mat({ map: LED, unlit: true, glow: 1.5 }), group(sala, .82, .6, -2.578));
mood(MOOD_RUA);

// ------------------------------------------------------------ poses
const v1 = new V3(), v3 = new V3();
function reachW(p, side, x, y, z, pole) { p.g.updateMatrixWorld(true); v3.set(x, y, z); p.torso.worldToLocal(v3); p.reach(side, v3.x, v3.y, v3.z, pole); }
const [px2, pz2] = POSTE2, PZ = pz2 + .45;
const A_POSTE = ang(px2 - BDX, PZ - BDZ), A2 = ang(BDX - px2, BDZ - PZ);
const DL = Math.hypot(BDX - px2, BDZ - PZ), P2 = [px2 + (BDX - px2) / DL * 1.3, PZ + (BDZ - PZ) / DL * 1.3];   // depois de virar, ela chega mais perto
const TVIRA = WTN(3, 'era') - .45, TSORRI = WTN(4, 'sorrindo') - .05, TP0 = SN(5) - .1, TP1 = SN(5) + 1.4;
const FIM2 = [-2.2, -47.5], TSUME = WTN(20, 'sumiu');                                     // para onde ela anda; quando some
const TCOLA = SN(25) - .1, TESPERA = SN(27) - .1;
function poseRua(t) {
  // a outra Bia
  const ve2 = t >= SN(3) - .2 && t < TSUME;
  bia2.g.visible = ve2;
  if (ve2) {
    let x = px2, z = PZ, ry = lerp(Math.PI, A2, smooth(TVIRA, TVIRA + .45, t)), anda = false;
    if (t >= TP0 && t < SN(18)) { const k = clamp((t - TP0) / (TP1 - TP0)); x = lerp(px2, P2[0], k); z = lerp(PZ, P2[1], k); ry = A2; anda = k > 0 && k < 1; }
    else if (t >= SN(18)) { const k = clamp((t - SN(18)) / (TSUME - SN(18))); x = lerp(P2[0], FIM2[0], k); z = lerp(P2[1], FIM2[1], k); ry = ang(FIM2[0] - P2[0], FIM2[1] - P2[1]); anda = true; }
    bia2.g.position.set(x, 0, z); bia2.g.rotation.y = ry;
    anda ? POSE.walk(bia2, t, 0, .9) : POSE.idle(bia2, t * .6);
    if (t < TVIRA) { const w = .03 * Math.sin(t * 4); reachW(bia2, 'L', px2 - .17, 1.88 + w, pz2 + .13, [.8, -.6, -.2]); reachW(bia2, 'R', px2 + .17, 1.88 - w, pz2 + .13, [-.8, -.6, -.2]); bia2.head.rotation.set(-.15, 0, 0); }
    else if (!anda) bia2.head.rotation.set(.06, 0, .16 + .03 * Math.sin(t * 1.3));
    if (face2M) face2M.uniforms.map.value = t >= TSORRI ? ROSTO2.sorri : ROSTO2.olha;
  }
  // a Bia: na rua até colar o cartaz no último poste aceso
  cel.visible = t >= SN(21) - .1 && t < SN(23) - .1;
  biaP.setMood('shock');
  if (t < TCOLA) {
    biaP.g.position.set(BDX, 0, BDZ); biaP.g.rotation.y = A_POSTE; POSE.idle(biaP, t);
    if (t >= SN(11) - .1 && t < SN(12) + .3) biaP.head.rotation.set(-.05, .8 * Math.sin((t - SN(11)) * 2.4), 0);
    else if (cel.visible) { biaP.head.rotation.set(.42, 0, 0); biaP.reach('L', .05, .45, .32, [.8, -.8, -.2]); }
    else biaP.head.rotation.set(.02, 0, 0);
  } else if (t < TESPERA) {
    biaP.g.position.set(KX, 0, KZ + .45); biaP.g.rotation.y = Math.PI; POSE.idle(biaP, t); biaP.setMood('focus');
    const w = .03 * Math.sin(t * 4); reachW(biaP, 'L', KX - .17, 1.88 + w, KZ + .13, [.8, -.6, -.2]); reachW(biaP, 'R', KX + .17, 1.88 - w, KZ + .13, [-.8, -.6, -.2]); biaP.head.rotation.set(-.15, 0, 0);
  } else { biaP.g.position.set(KX - 1.0, 0, KZ + 1.3); biaP.g.rotation.y = ang(-1, -.5); POSE.idle(biaP, t * .5); biaP.setMood('calm'); biaP.head.rotation.set(.05, 0, 0); }
  biaP.g.updateMatrixWorld(true);
  if (cel.visible) { biaP.arm.L.hand.getWorldPosition(v1); const r = biaP.head.getWorldPosition(new V3()); cel.position.set(v1.x, v1.y + .05, v1.z); cel.lookAt(r.x, r.y + .05, r.z); }
  posteM.uniforms.map.value = t >= SN(23) - .1 ? CT.hoje : CT.bia;
  const vivos = LAMPS.filter((l) => !l.lamp || aceso(l, t)); lampsNear(vivos, biaP.g.position.x, biaP.g.position.z);
}
function poseSala(t) {
  lampsNear(ROOM, RX, 1);
  flashLight(1, RX - 1.2, 1.7, -.2, 5.5, .6, .7, 1.25);                                          // só a luz fria da janela
}

// ------------------------------------------------------------ câmera e planos
const C = stage.cam;
function cam(px, py, pz, lx, ly, lz, fov = 45, roll = 0) { C.position.set(px, py, pz); C.up.set(0, 1, 0); C.lookAt(lx, ly, lz); if (roll) C.rotateZ(roll); C.fov = fov; }
const mao = (p, s) => p.arm[s].hand.getWorldPosition(new V3());
const rosto = (p) => { const v = p.head.getWorldPosition(new V3()); v.y += p.H * .5; return v; };
function frente(p, d, side = 0, dy = 0, fov = 40, roll = 0) { const r = rosto(p), a = p.g.rotation.y, fx = Math.sin(a), fz = Math.cos(a); cam(r.x + fx * d + fz * side, r.y + dy, r.z + fz * d - fx * side, r.x, r.y, r.z, fov, roll); }
function ombro(d = .9, side = .35, fov = 36, alvo = null) {                              // por cima do ombro da Bia, olhando a outra
  const a = biaP.g.rotation.y, fx = Math.sin(a), fz = Math.cos(a), r = rosto(biaP), o = alvo || rosto(bia2);
  cam(r.x - fx * d + fz * side, r.y + .08, r.z - fz * d - fx * side, o.x, o.y - .05, o.z, fov);
}
const YT = 1.49, YH = 1.601;                                                               // altura das abas de telefone e da linha "vista pela última vez"
const SHOTS = [
  [0, 'rua', (t, u) => cam(2.2, 1.5 - .4 * u, -28.5, 2.4, 0, -30.2, 46)],                                                                                // os cartazes no chão
  [SN(2) - .08, 'rua', (t, u) => cam(PLACA[0] + 1.1 - .1 * u, 1.75, PLACA[2] + 2.9 - .3 * u, PLACA[0], PLACA[1], PLACA[2], 38)],                         // a placa
  [SN(3) - .08, 'rua', (t, u) => cam(px2 + .8, 1.72, pz2 + 2.05 - .2 * u, px2, 1.62, pz2 + .3, 42)],                                                       // de costas, colando
  [WTN(3, 'era') - .08, 'rua', (t, u) => frente(bia2, .9 - .25 * u, 0, -.02, 40)],                                                                         // era ela
  [WTN(4, 'magra') - .08, 'rua', (t, u) => cam(px2 + 1.56, 1.1, PZ + 2.08, px2, 1.0, PZ, 46)],                                                             // magra
  [WTN(4, 'suja') - .08, 'rua', (t, u) => frente(bia2, .5, .04, .02, 34, .06)],                                                                           // suja
  [WTN(4, 'sorrindo') - .08, 'rua', (t, u) => frente(bia2, .62 - .15 * u, 0, -.02, 38)],                                                                  // sorrindo
  [SN(5) - .1, 'rua', (t, u) => ombro(.9 - .1 * u, .35, 34)],                                                                                             // calma, eu sou você
  [SN(6) - .08, 'rua', (t, u) => frente(biaP, .7 - .08 * u, -.08, -.02, 40)],                                                                              // a Bia: daqui a três dias
  [SN(7) - .08, 'rua', (t, u) => frente(bia2, .42, 0, .02, 34, -.05)],                                                                                     // ninguém some (bem perto)
  [SN(8) - .08, 'rua', (t, u) => ombro(1.1, -.4, 40)],                                                                                                     // a gente só troca de lugar
  [SN(9) - .1, 'rua', (t, u) => frente(bia2, .6 - .08 * u, -.06, -.02, 40)],                                                                              // presa aqui
  [SN(10) - .08, 'rua', (t, u) => cam(BDX + 3.5, 6.5 - .8 * u, BDZ + 5, (BDX + P2[0]) / 2, .6, (BDZ + P2[1]) / 2, 50)],                                   // a sexta que não acaba
  [SN(11) - .1, 'rua', (t, u) => frente(biaP, .75, .1, -.02, 42)],                                                                                        // olhou em volta
  [SN(12) - .08, 'rua', (t, u) => cam(.8, .45, BDZ + 7 - .5 * u, -.5, 1.4, -80, 46)],                                                                      // nenhum carro
  [WTN(12, 'nenhuma') - .08, 'rua', (t, u) => cam(BDX + 1, 1.5, BDZ + 1, -13, 8 + u, BDZ - 12, 50)],                                                       // nenhuma janela acesa
  [SN(13) - .08, 'sala', (t, u) => cam(RX + .82, .7, -2.05 + .05 * u, RX + .82, .62, -2.58, 36)],                                                          // o relógio parado
  [SN(14) - .08, 'rua', (t, u) => cam(px2 + .05, 1.75, pz2 + .95 - .12 * u, px2, 1.72, pz2 + .1, 40)],                                                     // ver o cartaz
  [SN(15) - .05, 'rua', (t, u) => cam(px2 - .02, YT, pz2 + .52 - .05 * u, px2, YT, pz2 + .1, 36)],                                                        // e ligar: as abas com o número
  [SN(16) - .08, 'rua', (t, u) => frente(bia2, .7 - .2 * u, .05, -.02, 40)],                                                                               // você ligou
  [SN(17) - .1, 'rua', (t, u) => frente(bia2, .45 - .05 * u, 0, 0, 34)],                                                                                   // obrigada
  [SN(18) - .08, 'rua', (t, u) => ombro(1.0, .6, 40)],                                                                                                      // andou para o escuro
  [SN(19) - .08, 'rua', (t, u) => cam(BDX + .3, 2.2, BDZ + 3.5, -1, 1.5, -75, 46)],                                                                       // os postes apagando
  [SN(20) - .08, 'rua', (t, u) => cam(BDX + 1.3, 1.8, BDZ + 2.8 - .4 * u, FIM2[0], 1.2, FIM2[1], 40)],                                                                      // e ela sumiu
  [SN(21) - .1, 'rua', (t, u) => frente(biaP, .8 - .1 * u, .22, -.15, 44)],                                                                                // pegou o celular
  [SN(22) - .05, 'rua', (t, u) => { const c = cel.position, r = rosto(biaP), d = r.clone().sub(c).normalize(); cam(c.x + d.x * .2, c.y + d.y * .2, c.z + d.z * .2, c.x, c.y, c.z, 36 - 2 * u); }], // 23:40, parado
  [SN(23) - .1, 'rua', (t, u) => cam(px2 + .9, 1.7, pz2 + 1.9 - .2 * u, px2, 1.75, pz2 + .1, 40)],                                                       // um cartaz novo
  [SN(24) - .05, 'rua', (t, u) => cam(px2, YH, pz2 + .5 - .06 * u, px2, YH, pz2 + .1, 34)],                                                               // vista pela última vez: hoje
  [TCOLA, 'rua', (t, u) => cam(KX - 1.3, 1.65, KZ + 2.4 - .2 * u, KX, 1.7, KZ, 44)],                                                                       // agora é ela quem cola
  [SN(26) - .05, 'rua', (t, u) => cam(-6.47 + .7 - .05 * u, 1.78, OUTROS_Z[0], -6.47, 1.78, OUTROS_Z[0], 40, .03)],                                       // uma foto diferente...
  [WTN(26, 'diferente') - .05, 'rua', (t, u) => cam(-6.47 + .7 - .05 * u, 1.78, OUTROS_Z[1], -6.47, 1.78, OUTROS_Z[1], 40, -.03)],                       // ...em cada...
  [WTN(26, 'cada') - .05, 'rua', (t, u) => cam(-6.47 + .7 - .05 * u, 1.78, OUTROS_Z[2], -6.47, 1.78, OUTROS_Z[2], 40, .02)],                             // ...um
  [TESPERA, 'rua', (t, u) => cam(KX - 3.6, 3.2 - .3 * u, KZ + 6.5, KX - .6, 1.0, KZ, 46)],                                                                 // esperando alguém ligar
  [SN(28) - .1, 'rua', (t, u) => cam(KX - .02, 1.75, KZ + .1 + 1.2 - .7 * smooth(0, 1.6, u), KX, 1.75, KZ + .1, 40)],                                      // hoje... a foto é a sua
  [SN(29) - .1, 'rua', (t, u) => cam(KX, YT, KZ + .52 - .06 * u, KX, YT, KZ + .1, 36)],                                                                    // não liga
];
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; return i; };

// ------------------------------------------------------------ camada Reels
const OUTRA = [5, 6, 7, 8, 9, 10, 14, 15, 16, 17];
const KEY = /^(parte|bia|sumiu|casa|rua|acácias|cartazes|ela|magra|suja|sorrindo|calma|você|três|dias|ninguém|some|troca|lugar|presa|sexta-feira|acaba|carro|janela|acesa|relógios|parados|cartaz|ligar|ligou|obrigada|escuro|postes|apagando|celular|parado|novo|hoje|cola|foto|diferente|esperando|sua|liga)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|das|que|pro|pra|se|um|uma|em|na|no|nas|nos|por|não|às|só|é)$/i;
const SEM_LEGENDA = (n, w) => (n === 13 || n === 22) && w.t >= WTN(n, 'vinte') - .02 && w.t < WTN(n, 'quarenta') + .05;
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
const ehOutra = (c) => c && OUTRA.includes(c.n);
CH.forEach((c, i) => { const nx = CH[i + 1]; c.e = c.lineEnd !== undefined ? c.lineEnd + .25 : nx.t; if (nx && c.e > nx.t) c.e = nx.t; const first = ehOutra(c) && !ehOutra(CH[i - 1]), last = ehOutra(c) && !ehOutra(nx); c.html = (first ? '“' : '') + c.words.map((w) => KEY.test(w) ? `<span class="k">${w.toUpperCase()}</span>` : w.toUpperCase()).join(' ') + (last ? '”' : ''); });
const BIG = [
  { t: WTN(3, 'era'), e: EN(3) + .15, txt: 'ERA ELA', stamp: true },
  { t: WTN(6, 'três'), e: EN(6) + .3, txt: '3 DIAS', red: true, sub: 'NO FUTURO' },
  { t: WTN(7, 'some'), e: EN(7) + .2, txt: 'NINGUÉM SOME', stamp: true },
  { t: WTN(13, 'vinte'), e: EN(13) + .35, txt: '23:40', red: true, sub: 'PARADOS' },
  { t: WTN(22, 'parado'), e: EN(22) + .3, txt: 'PARADO', stamp: true },
  { t: WTN(24, 'hoje'), e: EN(24) + .4, txt: 'HOJE', stamp: true },
  { t: WTN(28, 'sua'), e: EN(28) + .5, txt: 'VOCÊ', stamp: true },
  { t: WTN(29, 'não'), e: END + 1, txt: 'NÃO LIGA', stamp: true },
];
const TOP = [];
const PUNCH = [.2, WTN(1, 'sumiu'), SN(2), WTN(3, 'era'), WTN(4, 'magra'), WTN(4, 'suja'), WTN(4, 'sorrindo'), SN(5), WTN(6, 'três'), WTN(7, 'some'), WTN(8, 'troca'), WTN(9, 'presa'),
  WTN(12, 'carro'), WTN(12, 'janela'), WTN(13, 'vinte'), WTN(14, 'cartaz'), SN(15), WTN(16, 'ligou'), WTN(20, 'sumiu'), WTN(22, 'vinte'), WTN(22, 'parado'), WTN(23, 'novo'), WTN(24, 'hoje'),
  WTN(26, 'foto'), WTN(26, 'diferente'), WTN(26, 'cada'), WTN(28, 'sua'), WTN(29, 'não')];
const FLASH = [WTN(3, 'era'), WTN(4, 'sorrindo'), WTN(20, 'sumiu'), WTN(24, 'hoje'), WTN(28, 'sua')];
const TNAO = WTN(29, 'não');
const FADES = [[TNAO - .03, TNAO, END, END + 1, 1]];
const CTA = EN(29) + .5;
const since = (t, list) => { let best = 1e9; for (const p of list) if (t >= p && t - p < best) best = t - p; return best; };
const kick = (t) => { const d = since(t, PUNCH); return d < 1.2 ? Math.exp(-d * 6) : 0; };
const capEl = $('cap'), bigEl = $('big'), topEl = $('top'), flashEl = $('flash'), fadeEl = $('fade'), ctaEl = $('cta'), parteEl = $('parte');
function escuro(t) {                                                                       // a rua escurecendo com os postes
  if (t < T_OFF0) return 0;
  if (t < SN(21) - .1) return .55 * apagados(t);
  return .3;
}
function overlay(t, set) {
  const ci = CH.findIndex((c) => t >= c.t && t < c.e);
  capEl.innerHTML = ci >= 0 ? CH[ci].html : ''; capEl.style.visibility = ci >= 0 ? 'visible' : 'hidden'; capEl.className = 'stroke' + (ci >= 0 && ehOutra(CH[ci]) ? ' outra' : '');
  if (ci >= 0) capEl.style.transform = `scale(${1 + .22 * Math.exp(-(t - CH[ci].t) * 16)})`;
  const B = BIG.find((b) => t >= b.t && t < b.e);
  bigEl.style.visibility = B && t < CTA ? 'visible' : 'hidden';
  if (B) { const d = t - B.t; bigEl.className = 'stroke' + (B.stamp ? ' stamp' : ''); bigEl.style.color = B.red ? '#ff3b2a' : ''; bigEl.innerHTML = B.txt + (B.sub ? `<small>${B.sub}</small>` : ''); bigEl.style.fontSize = `${Math.min(180, Math.floor((B.stamp ? 1000 : 1300) / B.txt.length))}px`; bigEl.style.transform = `scale(${1 + .6 * Math.exp(-d * 14)}) rotate(${B.stamp ? -6 : 0}deg)`; bigEl.style.opacity = Math.min(1, d * 12); }
  const T = TOP.find((x) => t >= x.t && t < x.e);
  topEl.style.visibility = T ? 'visible' : 'hidden';
  parteEl.style.visibility = t < SN(2) - .1 ? 'visible' : 'hidden';
  const df = since(t, FLASH); flashEl.style.opacity = df < .2 ? (.85 * (1 - df / .2)).toFixed(3) : 0;
  let f = set === 'rua' ? escuro(t) : .08;
  for (const [a, b, c, d, o] of FADES) if (t >= a && t < d) f = Math.max(f, o * (t < b ? (t - a) / (b - a) : t < c ? 1 : (d - t) / (d - c)));
  fadeEl.style.opacity = f.toFixed(3);
  ctaEl.style.visibility = t >= CTA ? 'visible' : 'hidden'; if (t >= CTA) ctaEl.style.transform = `scale(${1 + .3 * Math.exp(-(t - CTA) * 12)})`;
}

// ------------------------------------------------------------ um quadro, só a partir de t
function pose(t) {
  const [t0, set, plano] = SHOTS[shotAt(t)], rua = set === 'rua';
  mood(rua ? MOOD_RUA : MOOD_SALA); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  biaS.g.visible = mae.g.visible = false; biaP.g.visible = rua; bia2.g.visible = false; cel.visible = false;
  rua ? poseRua(t) : poseSala(t);
  plano(t, t - t0);
  const k = kick(t); C.fov *= 1 - .13 * k; C.rotateZ(.02 * k * Math.sin(t * 50)); C.updateProjectionMatrix();
  air.begin(); if (rua) glows(t, air); air.end();
}
// capa: a outra Bia sorrindo, com o cartaz "VOCÊ" erguido do lado do rosto, luz quente de baixo
const CAPAS = { A: ['NÃO LIGA PRO', 'NÚMERO', 'DESSE <span class="red">CARTAZ</span>'], B: ['A FOTO AGORA', 'É A SUA', 'SE VOCÊ <span class="red">LIGAR</span>'] };
function poseCapa() {
  mood(MOOD_RUA); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  biaP.g.visible = biaS.g.visible = mae.g.visible = cel.visible = false; bia2.g.visible = true;
  const x = -5.6, z = -9; bia2.g.position.set(x, 0, z); bia2.g.rotation.y = 0; POSE.idle(bia2, 0); bia2.head.rotation.set(-.02, .1, .14);
  if (face2M) face2M.uniforms.map.value = ROSTO2.sorri;
  capaCartaz.position.set(x + .44, 1.6, z + .16); capaCartaz.rotation.set(0, -.12, .05);
  reachW(bia2, 'L', x + .3, 1.36, z + .14, [1, -.6, -.2]);
  lampsNear(LAMPS, x, z); flashLight(0, x + .15, .95, z + .85, 2.8, 1.5, .75, .35);
  cam(x + .21, 1.62, z + 2.3, x + .21, 1.68, z, 40);
  C.updateProjectionMatrix(); air.begin(); glows(0, air); air.end();
}
function capa() {
  const c = CAPAS[SPEC.capa]; for (const id of ['cap', 'big', 'top', 'cta', 'parte']) $(id).style.visibility = 'hidden';
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  $('l1').innerHTML = c[0]; $('l2').innerHTML = c[1]; $('l3').innerHTML = c[2];
  const a = $('arrow'); a.style.left = '600px'; a.style.top = '930px'; a.style.transform = 'rotate(20deg)';   // aponta o cartaz "VOCÊ"
}
function renderAt(t) {
  if (SPEC.capa) { stage.render(.5, poseCapa, { ghost: 0 }); capa(); return; }
  const [t0, set] = SHOTS[shotAt(t)]; stage.render(t, pose, { ghost: t - 1 / 45 < t0 ? 0 : .22, back: 1 / 45 }); overlay(t, set);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
