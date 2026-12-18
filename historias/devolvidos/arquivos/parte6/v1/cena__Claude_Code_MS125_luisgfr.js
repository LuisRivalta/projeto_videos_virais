// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-175003-1f07
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena Devolvidos parte 6
// Assunto            : Cena 3D da parte 6 (final): os dois, a fuga, a casa e o menino na parede
// Origem             : solicitacao do usuario
// Motivo             : Usuario pediu todos os episodios da serie Devolvidos, um por vez
// Criado em          : 2026-12-18 17:33:03
// Ultima modificacao : 2026-12-18 17:37:34
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  CENA: "Devolvidos", parte 6 (final). A Helena diz "meu filho" aos dois; a Cida derrete; o teto cai; as crianças ██
// ██  acordam; a Helena sobe a escada com os dois; o sol na garagem; banho e tomate, idênticos; o preto em primeira  ██
// ██  pessoa e o menino de frente pra parede que vira a cabeça e sorri. Vem depois do STYLE KIT da skill ps2.        ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const TL = SPEC.tl.linhas, END = SPEC.tl.total;
const SN = (n) => TL[n - 1].s, EN = (n) => TL[n - 1].e;
const WTN = (n, w, k = 0) => { const x = TL[n - 1].w.filter((o) => o.w.toLowerCase().includes(w))[k]; if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };

const stage = new Stage($('c')), scene = stage.scene;
const MOOD_CAMAS = { sky: [.22, .17, .12], ground: [.1, .08, .06], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [.03, .02, .015], fogRange: [7, 36], fill: [.26, .2, .15] };
const MOOD_TUNEL = { sky: [.05, .04, .04], ground: [.03, .02, .02], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [0, 0, 0], fogRange: [3, 12], fill: [.04, .03, .03] };
const MOOD_SOL = { sky: [.5, .4, .3], ground: [.2, .15, .1], key: [1.2, .8, .45], keyDir: [0, .4, 1], fog: [.9, .6, .35], fogRange: [6, 22], fill: [.45, .38, .32] };
const MOOD_DIA = { sky: [.62, .6, .58], ground: [.3, .27, .25], key: [.9, .82, .7], keyDir: [.4, 1, .5], fog: [.5, .5, .5], fogRange: [20, 60], fill: [.5, .48, .45] };
const MOOD_NOITE = { sky: [.06, .07, .12], ground: [.03, .03, .05], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [.01, .01, .02], fogRange: [4, 14], fill: [.08, .09, .15] };
mood(MOOD_CAMAS);

function comodo(X, W, D, H, paredeT, chaoT, luzes) {
  const g = group(scene, X, 0, 0), RL = { lamps: luzes }, a = W / 2, b = D / 2, n = (L) => Math.ceil(L * 1.5), u = (L) => [0, 0, L / 2, H / 2];
  new Build().quad([-a, 0, b], [a, 0, b], [a, 0, -b], [-a, 0, -b], n(W), n(D), [0, 0, W / 2, D / 2]).mesh(mat({ map: chaoT, baked: true }), g, RL);
  new Build().quad([a, 0, b], [-a, 0, b], [-a, H, b], [a, H, b], n(W), 3, u(W)).quad([-a, 0, -b], [a, 0, -b], [a, H, -b], [-a, H, -b], n(W), 3, u(W)).quad([-a, 0, b], [-a, 0, -b], [-a, H, -b], [-a, H, b], n(D), 3, u(D)).quad([a, 0, -b], [a, 0, b], [a, H, b], [a, H, -b], n(D), 3, u(D)).mesh(mat({ map: paredeT, baked: true }), g, RL);
  new Build().ink('#c8c4bc').quad([-a, H, -b], [a, H, -b], [a, H, b], [-a, H, b], n(W), n(D)).mesh(mat({ baked: true }), g, RL);
  return { g, RL, X, L: luzes.map((l) => ({ ...l, p: [l.p[0] + X, l.p[1], l.p[2]] })) };
}
const madeira = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#6a4a34'); for (let y = 0; y < 256; y += 32) { rect(g, 0, y, 256, 2, '#2a1a12'); for (let i = 0; i < 40; i++) rect(g, rnd() * 256, y + rnd() * 30, 20 + rnd() * 60, 1, 'rgba(30,15,8,.35)'); } speckle(g, 0, 0, 256, 256, 2000, .2, .1, 2); });
const terraT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#4a3020'); for (let i = 0; i < 50; i++) blot(g, rnd() * 256, rnd() * 256, 8 + rnd() * 30, pick([0x2a1a10, 0x6a4a2a, 0x3a2416]), .5); speckle(g, 0, 0, 256, 256, 5000, .35, .12, 3); });
const concreto = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#7a7a76'); speckle(g, 0, 0, 256, 256, 4000, .3, .15, 2); grime(g, 0, 0, 256, 256, 16, .3); });
const chaoGar = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#5a5a58'); speckle(g, 0, 0, 256, 256, 4000, .3, .15, 2); rect(g, 120, 0, 8, 256, '#c8b040'); grime(g, 0, 0, 256, 256, 20, .35); });
const azulejo = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#e8eef0'); for (let i = 0; i <= 256; i += 32) { rect(g, i, 0, 2, 256, '#b0bcc0'); rect(g, 0, i, 256, 2, '#b0bcc0'); } speckle(g, 0, 0, 256, 256, 800, .08, .05, 2); });
const tinta = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#e8d8b0'); speckle(g, 0, 0, 256, 256, 1500, .1, .06, 2); grime(g, 0, 0, 256, 256, 6, .12); });
const papel = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#5a6a7a'); for (let x = 0; x < 256; x += 32) rect(g, x, 0, 10, 256, '#4a5a6a'); speckle(g, 0, 0, 256, 256, 1500, .15, .08, 2); });

// o corredor das camas (x = 300), o mesmo das partes 4 e 5; as crianças já estão sentadas, viradas para a Helena
const CX = 300, NB = 46, ZB = (i) => -2 - i * 1.2, ZT = ZB(44);
const CAMAS_L = []; for (let z = 2; z > -62; z -= 8) CAMAS_L.push({ p: [CX, 2.6, z], r: 7.5, c: [1.3, .95, .55] });
CAMAS_L.push({ p: [CX - 1.8, 1.6, ZT], r: 3.4, c: [1.2, .85, .45] });
const MENINO = { skin: '#e2b08a', hair: '#3a2618' };
function rostoMenino(o) {
  const T = faceTex({ ...MENINO, mood: 'calm', ...(o.skin ? { skin: o.skin } : {}) }), g = T.image.getContext('2d'), M = 256;
  if (o.palido) { g.globalAlpha = .35; rect(g, 0, 0, 512, 256, '#b8c8d8'); g.globalAlpha = 1; }
  for (const s of [-1, 1]) {
    const x = M + s * 31;
    if (o.olhos === 'dorme') { g.fillStyle = o.skin || MENINO.skin; g.beginPath(); g.ellipse(x, 121, 20, 15, 0, 0, 6.3); g.fill(); g.strokeStyle = '#3a2018'; g.lineWidth = 3; g.beginPath(); g.arc(x, 116, 13, .5, Math.PI - .5); g.stroke(); continue; }
    g.fillStyle = '#f8f4ec'; g.beginPath(); g.ellipse(x, 121, 16, 14, 0, 0, 6.3); g.fill(); g.fillStyle = '#080406'; g.beginPath(); g.arc(x, 121, 3, 0, 6.3); g.fill(); if (!o.limpo) blot(g, x, 138, 18, 0x40304a, .45);
  }
  if (o.terra) { blot(g, M + 30, 212, 16, 0x3a2414, .9); for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(52,32,18,.9)'; g.fillRect(M + 24 + i * 6, 214, 4, 26 + i * 8); } }
  if (o.sorriso) { g.fillStyle = o.skin || MENINO.skin; g.beginPath(); g.ellipse(M, 206, 46, 24, 0, 0, 6.3); g.fill();
    g.fillStyle = '#2a0a10'; g.beginPath(); g.moveTo(M - 62, 184); g.quadraticCurveTo(M, 252, M + 62, 184); g.quadraticCurveTo(M, 212, M - 62, 184); g.fill();
    g.fillStyle = '#f0ead8'; g.beginPath(); g.moveTo(M - 50, 191); g.quadraticCurveTo(M, 228, M + 50, 191); g.quadraticCurveTo(M, 208, M - 50, 191); g.fill(); }
  T.needsUpdate = true; return T;
}
const KF = { A: [rostoMenino({ palido: true, terra: true }), rostoMenino({ olhos: 'dorme', palido: true, terra: true }), rostoMenino({ limpo: true })],
  B: [rostoMenino({ palido: true, terra: true, skin: '#c08a68' }), rostoMenino({ olhos: 'dorme', palido: true, terra: true, skin: '#c08a68' }), rostoMenino({ limpo: true, skin: '#c08a68' })] };
const FACE_MATS = [];
const placaT = (l1, l2) => tex(256, 128, (g) => { rect(g, 0, 0, 256, 128, '#e8dcc0'); grime(g, 0, 0, 256, 128, 10, .3); rect(g, 0, 0, 256, 6, '#6a5030'); rect(g, 0, 122, 256, 6, '#6a5030'); words(g, l1, 128, 48, 40, '#2a1a10', { max: 236 }); if (l2) words(g, l2, 128, 96, 24, '#4a2a18', { max: 236 }); }, { mip: false });
const PLACA_GEN = tex(256, 128, (g) => { rect(g, 0, 0, 256, 128, '#e0d4b8'); grime(g, 0, 0, 256, 128, 10, .3); rect(g, 30, 30, 196, 14, '#4a3a2a'); rect(g, 50, 76, 156, 10, '#6a5a4a'); }, { mip: false });
const PLACAS = { 44: placaT('THEO', 'MÃE AINDA NÃO'), 45: placaT('HELENA', 'RESERVADA') };
const ALVO_H = [-.25, ZT + 1.5];
{ const g = group(scene, CX, 0, 0), RL = { lamps: CAMAS_L.map((l) => ({ ...l, p: [l.p[0] - CX, l.p[1], l.p[2]] })) };
  new Build().quad([-2.8, 0, 4], [2.8, 0, 4], [2.8, 0, -64], [-2.8, 0, -64], 4, 40, [0, 0, 3, 34]).mesh(mat({ map: terraT, baked: true }), g, RL);
  new Build().quad([-2.8, 0, 4], [-2.8, 0, -64], [-2.8, 3.2, -64], [-2.8, 3.2, 4], 40, 3, [0, 0, 34, 2]).quad([2.8, 0, -64], [2.8, 0, 4], [2.8, 3.2, 4], [2.8, 3.2, -64], 40, 3, [0, 0, 34, 2])
    .quad([-2.8, 3.2, -64], [2.8, 3.2, -64], [2.8, 3.2, 4], [-2.8, 3.2, 4], 3, 40, [0, 0, 3, 34]).mesh(mat({ map: terraT, tint: '#a08870', baked: true }), g, RL);
  const cama = new Build().ink('#5a4434'), lenc = new Build(), pl = new Build();
  for (let i = 0; i < NB; i++) for (const s of [-1, 1]) {
    const z = ZB(i), cx = s * 1.75;
    cama.box(1.4, .3, .7, cx, .15, z).box(.06, .55, .7, s * 2.45, .28, z);
    lenc.ink(pick(['#d8d0c0', '#c8c0b0', '#b8b4a8'])).box(1.3, .1, .64, cx, .35, z).box(.3, .08, .5, s * 2.25, .44, z);
    if (s === -1 && i >= 44) continue;
    lenc.ink(pick(['#6a5a4a', '#5a4a5a', '#4a5a6a', '#7a5a3a'])).box(.9, .1, .62, s * 1.55, .45, z);
    if (!(PLACAS[i] && s < 0)) { const x = s * 1.035; if (s < 0) pl.quad([x, .2, z + .14], [x, .2, z - .14], [x, .34, z - .14], [x, .34, z + .14]); else pl.quad([x, .2, z - .14], [x, .2, z + .14], [x, .34, z + .14], [x, .34, z - .14]); }
  }
  cama.mesh(mat({ map: madeira, baked: true }), g, RL); lenc.mesh(mat({ map: CLOTH, baked: true }), g, RL); pl.mesh(mat({ map: PLACA_GEN, baked: true }), g, RL);
  for (const [i, T] of Object.entries(PLACAS)) { const z = ZB(+i), x = -1.03; new Build().quad([x, .18, z + .17], [x, .18, z - .17], [x, .36, z - .17], [x, .36, z + .17]).mesh(mat({ map: T, glow: .35 }), g); }
  for (let z = 2; z > -62; z -= 8) new Build().ink('#ffd890').ball(.1, .1, .1, 8, 6).ink('#2a2a2a').box(.02, .5, .02, 0, .3, 0).mesh(mat({ unlit: true, glow: 1 }), group(g, 0, 2.7, z));
  new Build().ink('#ffe0a0').ball(.12, .12, .12, 8, 6).mesh(mat({ unlit: true, glow: 1.5 }), group(g, -1.8, 1.7, ZT));
  const corpo = new Build(), c1 = new Build().ink(MENINO.skin), c2 = new Build().ink('#c08a68'), ca = new Build().ink(MENINO.hair), f1 = new Build().region(.27, 0, .73, 1), f2 = new Build().region(.27, 0, .73, 1);
  for (let i = 0; i < NB; i++) for (const s of [-1, 1]) {
    if (s === -1 && i >= 44) continue;
    const x = s * 1.95, z = ZB(i), ry = Math.atan2(ALVO_H[0] - x, ALVO_H[1] - z);
    for (const b of [corpo, c1, c2, ca, f1, f2]) b.at(x, 0, z, 0, ry, 0);
    corpo.ink(pick(['#c8c0b0', '#a8b0c0', '#b8a890'])).box(.34, .4, .2, 0, .62, 0);
    (i % 3 ? c1 : c2).box(.26, .26, .26, 0, .96, 0); ca.box(.28, .07, .28, 0, 1.11, 0).box(.28, .22, .05, 0, .99, -.14);
    (i % 3 ? f1 : f2).quad([-.12, .85, .131], [.12, .85, .131], [.12, 1.08, .131], [-.12, 1.08, .131]);
  }
  corpo.mesh(mat({ map: CLOTH, baked: true }), g, RL); c1.mesh(mat({ baked: true }), g, RL); c2.mesh(mat({ baked: true }), g, RL); ca.mesh(mat({ map: CLOTH, baked: true }), g, RL);
  const mA = mat({ map: KF.A[0], baked: true }), mB = mat({ map: KF.B[0], baked: true }); f1.mesh(mA, g, RL); f2.mesh(mB, g, RL); FACE_MATS.push([mA, KF.A], [mB, KF.B]);
}
// o teto que cai sobre o corredor (fala 10 em diante)
const T_TETO = WTN(10, 'teto') - .1;
const ESC = Array.from({ length: 40 }, () => { const w = rr(.12, .5), h = rr(.08, .3), g = group(scene); new Build().ink(pick(['#5a4030', '#3a2a1e', '#7a6a58'])).box(w, h, rr(.12, .5)).mesh(mat({ map: terraT }), g); return { g, h, x: CX + rr(-2.5, 2.5), z: ZT + rr(-3, 7), t0: T_TETO + rnd() * 4.5, r: rr(-6, 6) }; });

// a escada de terra (x = 260), a mesma da parte 4: sobe para +z, de y = .1 a y = 4
const TX = 260;
{ const g = group(scene, TX, 0, 0), m = mat({ map: terraT, tint: '#f0d0a8', glow: .12 }), b = new Build();
  for (let i = 0; i < 14; i++) b.box(1.4, .3, .6, 0, 4 - i * .28 - .15, -i * .57 - .3);
  b.quad([-.75, 0, 2], [-.75, 0, -16], [-.75, 7, -16], [-.75, 7, 2], 4, 3, [0, 0, 9, 3]).quad([.75, 0, -16], [.75, 0, 2], [.75, 7, 2], [.75, 7, -16], 4, 3, [0, 0, 9, 3]);
  b.quad([-.75, 6.4, 2], [.75, 6.4, 2], [.75, 2.4, -16], [-.75, 2.4, -16], 2, 8).quad([-.75, .02, -7.7], [.75, .02, -7.7], [.75, .02, -16], [-.75, .02, -16], 2, 6);
  b.mesh(m, g);
}
// a garagem ao nascer do sol (x = 200): a porta de ferro aberta no fundo, o portão da frente todo luz
const GX = 200, GAR = comodo(GX, 8, 14, 3, concreto, chaoGar, [{ p: [0, 2.2, 5.5], r: 9, c: [1.6, 1.05, .6] }, { p: [0, 2.8, -1], r: 6, c: [.9, .7, .5] }, { p: [0, 2.8, -5], r: 4, c: [.5, .45, .4] }]);
{ const b = new Build().ink('#8a8a84'); for (const x of [-2.4, 2.4]) for (const z of [3, -2]) b.box(.45, 3, .45, x, 1.5, z); b.mesh(mat({ map: concreto, baked: true }), GAR.g, GAR.RL);
  new Build().ink('#101012').quad([-.55, 0, -6.985], [.55, 0, -6.985], [.55, 2.15, -6.985], [-.55, 2.15, -6.985]).mesh(mat({}), GAR.g);
  new Build().ink('#ffd8a0').quad([3.2, .02, 6.97], [-3.2, .02, 6.97], [-3.2, 2.6, 6.97], [3.2, 2.6, 6.97]).mesh(mat({ unlit: true, glow: 2.2 }), GAR.g);
  const p = group(GAR.g, -.55, 0, -6.93); p.rotation.y = 1.3; new Build().ink('#7a7e82').box(1.1, 2.1, .06, .55, 1.05, 0).mesh(mat({ map: concreto, tint: '#9aa0a8', env: .2 }), p); }
// o banheiro (x = 440): a banheira com os dois
const BX = 440, BAN = comodo(BX, 3, 3, 2.6, azulejo, azulejo, [{ p: [0, 2.4, .2], r: 5, c: [1.2, 1.15, 1.05] }]);
new Build().ink('#f4f4f0').box(1.6, .55, .1, 0, .275, -.2).box(1.6, .55, .1, 0, .275, -1.0).box(.1, .55, .8, -.8, .275, -.6).box(.1, .55, .8, .8, .275, -.6).mesh(mat({ env: .3, baked: true }), BAN.g, BAN.RL);
new Build().ink('#bcd8e8').quad([-.75, .45, -.25], [.75, .45, -.25], [.75, .45, -.95], [-.75, .45, -.95]).mesh(mat({ env: .6, glow: .2 }), BAN.g);
// a cozinha (x = 400): a mesa com dois pratos de tomate
const KX = 400, KOZ = comodo(KX, 5, 5, 2.7, tinta, madeira, [{ p: [0, 2.5, .3], r: 6, c: [1.2, 1.1, .95] }, { p: [-2, 2, 2], r: 4, c: [.8, .75, .65] }]);
{ const b = new Build().ink('#8a6040'); b.box(1.5, .05, .85, 0, .75, -.75); for (const x of [-.68, .68]) for (const z of [-.4, -1.1]) b.box(.06, .75, .06, x, .375, z); b.mesh(mat({ map: madeira, baked: true }), KOZ.g, KOZ.RL);
  const pr = new Build().ink('#f4f2ec'); for (const x of [-.35, .35]) pr.at(x, .78, -.85).tube(.15, .12, .025, 16); pr.mesh(mat({ env: .3 }), KOZ.g);
  const tm = new Build().ink('#d83020'); for (const x of [-.35, .35]) for (const [dx, dz] of [[-.05, -.03], [.05, .02], [0, .06], [.02, -.07]]) tm.at(x + dx, .8, -.85 + dz).tube(.045, .045, .015, 10); tm.mesh(mat({ glow: .2 }), KOZ.g); }
// o corredor de casa à noite (x = 470): a parede do fundo
const HX = 470, HALL = comodo(HX, 1.6, 7, 2.6, papel, madeira, [{ p: [.6, .35, -2.4], r: 3, c: [.5, .6, .9] }]);
new Build().ink('#c8d8ff').box(.08, .06, .03, .78, .35, -2.4).mesh(mat({ unlit: true, glow: 1.5 }), HALL.g);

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
const theo = crianca(), caio = crianca(), eu = crianca();
for (const p of [theo, caio, eu]) { const H = p.H; new Build().at(0, .66 * H, -.06 * H).ball(.53 * H, .36 * H, .52 * H, 12, 6).at(0, .5 * H, -.3 * H).box(.9 * H, .5 * H, .3 * H).at(0, .86 * H, .36 * H, .3).box(.7 * H, .14 * H, .2 * H).mesh(mat({ map: CLOTH, tint: MENINO.hair, glow: .12 }), p.head, { crease: 60 }); }
const FT = faceMat(theo), FK = faceMat(caio), LIMPO = rostoMenino({ limpo: true });
const THEO_PALIDO = rostoMenino({ palido: true }), CAIO_TERRA = rostoMenino({ terra: true });
const FE = faceMat(eu), EU_SERIO = rostoMenino({ limpo: true }), EU_SORRI = rostoMenino({ limpo: true, sorriso: true });
const CIDA = { skin: '#c89070', hair: '#dcd8e0', old: true };
const cida = person({ ...CIDA, style: 'bun', top: '#6a4a5a', topTex: KNIT, pants: '#3a3040', head: 1.5, build: 1.12, lift: .2, moods: ['smug'] }, scene);
const RACHAS = Array.from({ length: 10 }, () => { const p = [[256 + rr(-110, 110), rr(30, 230)]]; for (let k = 0; k < 7; k++) { const [x, y] = p[p.length - 1]; p.push([x + rr(-24, 24), y + rr(-24, 24)]); } return p; });
const PINGOS = Array.from({ length: 22 }, () => [256 + rr(-130, 130), rr(20, 160), rr(6, 14), rr(40, 140)]);
const caraCida = (fase) => { const T = faceTex({ ...CIDA, mood: 'smug' }), g = T.image.getContext('2d'), M = 256;
  g.fillStyle = CIDA.skin; g.beginPath(); g.ellipse(M, 206, 52, 26, 0, 0, 6.3); g.fill();
  g.fillStyle = '#2a0a10'; g.beginPath(); g.moveTo(M - 66, 186); g.quadraticCurveTo(M, 258, M + 66, 186); g.quadraticCurveTo(M, 216 + 20 * fase, M - 66, 186); g.fill();
  for (const [i, p] of RACHAS.entries()) if (i % 2 === 0) { const [x, y] = p[3]; blot(g, x, y, 26, 0x6a4a2c, 1); blot(g, x + 6, y + 4, 18, 0x4a3020, .9); }
  g.strokeStyle = '#140a06'; g.lineWidth = 3; for (const p of RACHAS) { g.beginPath(); g.moveTo(...p[0]); for (const q of p.slice(1)) g.lineTo(...q); g.stroke(); }
  for (const [x, y, w, L] of PINGOS) { g.fillStyle = 'rgba(92,62,36,.95)'; g.fillRect(x, y, w, L * fase * .9); blot(g, x + w / 2, y + L * fase * .9, w * .8, 0x5c3e24, fase > 0 ? 1 : 0); }
  if (fase >= 2) { g.globalAlpha = .55; rect(g, 0, 0, 512, 256, '#6a4a2c'); g.globalAlpha = 1; }
  T.needsUpdate = true; return T; };
const FC = faceMat(cida), CIDA_F = [caraCida(0), caraCida(1), caraCida(2)];
const colher = group(scene);
new Build().ink('#c8c8d0').box(.015, .01, .2, 0, 0, -.1).ball(.03, .012, .04, 8, 4).ink('#3a2414').at(0, .01, 0).ball(.025, .01, .032, 8, 4).mesh(mat({ env: .5 }), colher);
const air = new Sprites(400, scene);

// ------------------------------------------------------------ poses (tudo a partir de t)
const v1 = new V3();
const lado = (p, x, z, ry, y = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); p.g.rotation.order = 'XYZ'; };
const reachW = (p, sd, x, y, z, pole) => { p.g.updateMatrixWorld(true); const a = new V3(x, y, z); p.torso.worldToLocal(a); p.reach(sd, a.x, a.y, a.z, pole); };
const CIDA_P = [CX - 1.95, ZT + .62], HEL_P = [CX + ALVO_H[0], ALVO_H[1]], CAIO_P = [CX + .35, ZT + 2.4];
const RY_FEED = 3.52, RY_TALK = Math.atan2(HEL_P[0] - CIDA_P[0], HEL_P[1] - CIDA_P[1]);
const RY_H_THEO = Math.atan2(CX - 2.0 - HEL_P[0], ZT - HEL_P[1]), RY_H_CAIO = Math.atan2(CAIO_P[0] - HEL_P[0], CAIO_P[1] - HEL_P[1]);
const T_CAI = WTN(7, 'caiu') - .1, T_ACORDA = WTN(11, 'acordaram') - .05, T_MELT = WTN(8, 'desmanchou') - .1;
const T_ESC = SN(13) - .1, T_GAR = SN(14) - .1, T_BAN = SN(15) - .1, T_KOZ = SN(16) - .1, T_HALL = SN(26) - .15, T_P0 = EN(19) + .25;
const T_VIRA = WTN(27, 'sorrindo') - .1, T_FIM = WTN(28, 'levantado') + .55;
const bocaTheo = () => theo.head.localToWorld(new V3(0, theo.H * .15, theo.H * .5));
const rostoTheo = () => theo.head.localToWorld(new V3(0, theo.H * .5, 0));
let SP0 = null;                                                 // onde a colher estava (calculado no começo de cada quadro, só de t)
function noColo(hx, hy, hz, ry, t) {                             // a Helena carregando os dois, um em cada braço
  lado(helena, hx, hz, ry, hy); helena.setMood('focus');
  for (const [k, p, s] of [[0, theo, -1], [1, caio, 1]]) {
    p.g.visible = true; p.g.scale.setScalar(.48); const ox = s * .3, oz = .2;
    lado(p, hx + Math.cos(ry) * ox + Math.sin(ry) * oz, hz - Math.sin(ry) * ox + Math.cos(ry) * oz, ry + s * .25, hy + .72); POSE.idle(p, t * .3 + k); p.head.rotation.set(.1, -s * .2, 0);
    p.g.updateMatrixWorld(true); p.torso.getWorldPosition(v1); reachW(helena, s < 0 ? 'L' : 'R', v1.x, v1.y - .05, v1.z, [s * .6, -.8, 0]);
  }
}
function poseTudo(t) {
  for (const p of [helena, theo, caio, cida, eu]) { p.g.visible = false; p.g.scale.setScalar(p === helena || p === cida ? 1 : .6); }
  colher.visible = t < T_ESC || (t >= T_P0 && t < T_HALL);
  const acordou = t >= T_ACORDA, pisca = acordou && t < T_ACORDA + .18;
  for (const [m, K] of FACE_MATS) m.uniforms.map.value = pisca ? K[1] : acordou ? K[2] : K[0];
  for (const e of ESC) { const d = Math.max(0, t - e.t0), y = Math.max(e.h / 2, 3.3 + e.h - 4.9 * d * d); e.g.visible = t >= T_TETO && t < T_ESC + 30; e.g.position.set(e.x, y, e.z); e.g.rotation.set(e.r * Math.min(d, .7), e.r * .5 * Math.min(d, .7), 0); }
  // a colher: na mão da Cida, cai devagar na fala 7 e fica no chão
  theo.g.visible = true; theo.g.rotation.order = 'YXZ'; theo.g.rotation.set(-Math.PI / 2, Math.PI / 2, 0); theo.g.position.set(CX - 1.18, .45, ZT); POSE.idle(theo, 0); theo.head.rotation.set(0, 0, 0);
  for (const s of ['L', 'R']) theo.arm[s].sh.rotation.set(0, 0, theo.arm[s].s * .1); theo.torso.scale.set(1, 1, 1);
  SP0 = bocaTheo().add(new V3(0, .03, 0));
  const dc = Math.max(0, (t - T_CAI) * .55); colher.position.set(SP0.x + .25 * Math.min(dc, .5), Math.max(.47, SP0.y - 4.9 * dc * dc), SP0.z + .2 * Math.min(dc, .5)); colher.rotation.set(dc > 0 ? Math.min(dc * 3, 1.4) * 0 : 0, -1.2 + dc * 2, 0);
  FT.uniforms.map.value = t >= T_KOZ ? LIMPO : THEO_PALIDO; FK.uniforms.map.value = t >= T_KOZ ? LIMPO : CAIO_TERRA;
  if (t < T_ESC) {
    // o corredor: a Helena escolhe os dois; a Cida derrete e afunda
    if (t >= SN(12) - .1) { theo.g.rotation.order = 'XYZ'; noColo(HEL_P[0], 0, HEL_P[1] + .4 * smooth(SN(12), EN(12), t), 0, t); helena.g.visible = true; return; }
    helena.g.visible = caio.g.visible = cida.g.visible = true;
    const ryH = (t >= WTN(5, 'caio') - .1 && t < SN(6)) ? RY_H_CAIO : RY_H_THEO;
    lado(helena, ...HEL_P, ryH); POSE.idle(helena, t); helena.setMood(t < SN(4) - .1 || t >= SN(10) - .1 ? 'shock' : 'calm'); helena.head.rotation.set(.12, 0, 0);
    lado(caio, ...CAIO_P, -2.45); POSE.idle(caio, t * .5); caio.head.rotation.set(-.15, 0, 0);
    const melt = smooth(T_MELT, EN(9) + .6, t), ry = RY_FEED;
    lado(cida, CIDA_P[0], CIDA_P[1], ry, -.48 - .7 * melt); cida.g.scale.set(1 + .35 * melt, 1 - .55 * melt, 1 + .35 * melt);
    POSE.idle(cida, t * .3); cida.torso.rotation.set(.3 + .5 * melt, 0, 0); cida.head.rotation.set(.2 - .5 * melt, 0, 0);
    FC.uniforms.map.value = CIDA_F[t < T_MELT ? 0 : t < WTN(9, 'nunca') ? 1 : 2];
    if (t < T_CAI) { cida.g.updateMatrixWorld(true); cida.torso.getWorldPosition(v1); const u = v1.clone().sub(SP0).setY(0).normalize(); const m = SP0.clone().add(u.multiplyScalar(.2)); reachW(cida, 'R', m.x, m.y, m.z, [-.5, -.8, 0]); }
    return;
  }
  if (t < T_GAR) { const k = smooth(T_ESC, T_GAR + .2, t), i = 13 * (1 - k); helena.g.visible = true; noColo(TX, 4 - i * .28, -i * .57 - .3, 0, t); POSE.walk(helena, t, 0, 1.2); return; }
  if (t < T_BAN) { const k = smooth(T_GAR, T_BAN + .5, t); helena.g.visible = true; noColo(GX, 0, lerp(-6.4, -2.6, k), 0, t); POSE.walk(helena, t, 0, 1.2); return; }
  if (t < T_KOZ) { for (const [p, s] of [[theo, -1], [caio, 1]]) { p.g.visible = true; theo.g.rotation.order = 'XYZ'; lado(p, BX + s * .35, -.6, s * .15, -.28); POSE.idle(p, t * .4); p.head.rotation.set(-.1, 0, 0); } return; }
  if (t < T_HALL) {
    // a cozinha: os dois idênticos comendo tomate, o mesmo gesto; a Helena olhando
    theo.g.rotation.order = 'XYZ';
    for (const [p, s] of [[theo, -1], [caio, 1]]) { p.g.visible = true; lado(p, KX + s * .35, -1.3, 0); POSE.idle(p, t * .4); p.head.rotation.set(.12, 0, 0);
      const k = .5 + .5 * Math.sin(t * 2.4), r = rosto(p); reachW(p, 'R', lerp(KX + s * .35 + .05, r.x + .03, k), lerp(.8, r.y - .12, k), lerp(-.85, r.z + .12, k), [-.5, -.8, 0]); }
    helena.g.visible = true; lado(helena, KX + 1.6, .2, Math.atan2(KX - (KX + 1.6), -1.3 - .2)); POSE.idle(helena, t); helena.setMood('focus'); helena.head.rotation.set(.1, 0, 0);
    return;
  }
  // o corredor de casa: o menino de pé, de frente pra parede; a cabeça vira e sorri
  eu.g.visible = true; lado(eu, HX, -3.05, Math.PI); POSE.idle(eu, t * .2); FE.uniforms.map.value = t >= T_VIRA + .3 ? EU_SORRI : EU_SERIO;
  eu.head.rotation.set(0, Math.PI * smooth(T_VIRA, T_VIRA + 1.1, t), 0);
}

// ------------------------------------------------------------ câmera e planos
const C = stage.cam;
function cam(px, py, pz, lx, ly, lz, fov = 45, roll = 0) { C.position.set(px, py, pz); C.up.set(0, 1, 0); C.lookAt(lx, ly, lz); if (roll) C.rotateZ(roll); C.fov = fov; }
const rosto = (p) => { const v = p.head.getWorldPosition(new V3()), s = p.g.scale.y; v.y += p.H * .5 * s; return v; };
function frente(p, d, side = 0, dy = 0, fov = 40, roll = 0) { const r = rosto(p), a = p.g.rotation.y + p.head.rotation.y, fx = Math.sin(a), fz = Math.cos(a); cam(r.x + fx * d + fz * side, r.y + dy, r.z + fz * d - fx * side, r.x, r.y, r.z, fov, roll); }
const sentada = (s, i, d, fov = 38) => { const x = s * 1.95, z = ZB(i), ry = Math.atan2(ALVO_H[0] - x, ALVO_H[1] - z); cam(CX + x + Math.sin(ry) * d, .98, z + Math.cos(ry) * d, CX + x, .96, z, fov); };
const deCima = (d, fov = 38) => { const r = rostoTheo(); cam(r.x + .25 * d / .45, r.y + d, r.z + .08, r.x, r.y, r.z, fov); };
const treme = (t, k) => k * Math.sin(t * 37) * Math.sin(t * 23);
const naColher = (t, u) => { const p = colher.position; cam(p.x + .55, p.y + .3, p.z + .45, p.x, p.y, p.z, 40); };
const SHOTS = [
  [0, 'camas', naColher],                                                                                                      // recap: a colher
  [WTN(1, 'helena') - .1, 'camas', (t, u) => frente(helena, .62, 0, 0, 40)],                                                    // a boca da Helena
  [SN(2) - .1, 'camas', (t, u) => cam(CX - .4, 1.5, ZT + 3.4, CX - 1.0, .6, ZT + .8, 52)],                                     // os dois
  [SN(3) - .1, 'camas', (t, u) => frente(helena, .6 - .06 * Math.min(u, 1.5), .05, 0, 40)],
  [SN(4) - .1, 'camas', (t, u) => frente(helena, .55, -.06, 0, 40)],                                                            // Theo. Você é meu filho.
  [WTN(4, 'você') - .1, 'camas', (t, u) => deCima(.5)],
  [SN(5) - .1, 'camas', (t, u) => frente(caio, .5, 0, 0, 40)],                                                                  // Caio. Você também.
  [WTN(5, 'também') - .1, 'camas', (t, u) => frente(helena, .5, 0, 0, 38)],
  [SN(6) - .1, 'camas', (t, u) => cam(CX + .4, 2.2, ZT + 4.5, CX - .8, .6, ZT, 50)],                                            // silêncio
  [SN(7) - .1, 'camas', naColher],                                                                                             // a colher caiu
  [SN(8) - .1, 'camas', (t, u) => frente(cida, .7, .1, 0, 42)],       // a Cida derrete
  [SN(9) - .1, 'camas', (t, u) => cam(CX - .9, 1.6, ZT + .95, CIDA_P[0], .45, CIDA_P[1], 46, treme(t, .03))],
  [SN(10) - .1, 'camas', (t, u) => cam(CX + .3 + treme(t, .08), 1.7 + treme(t + 1, .06), ZT + 5, CX - .6, 1.0, ZT, 54, treme(t, .04))],   // o teto
  [SN(11) - .1, 'camas', (t, u) => sentada(1, 40, .62)],                                                                       // tossiram terra
  [T_ACORDA - .05, 'camas', (t, u) => sentada(-1, 41, .55)],                                                                   // acordaram
  [SN(12) - .1, 'camas', (t, u) => cam(CX + .6, 1.5, ZT + 4.4, HEL_P[0], 1.1, HEL_P[1], 46, treme(t, .02))],                     // pegou os dois no colo
  [T_ESC, 'tunel', (t, u) => { const p = helena.g.position; cam(TX + .3, p.y + 1.7, p.z + 2.2, TX, p.y + 1.0, p.z, 54); }],      // escada acima
  [T_GAR, 'gar', (t, u) => cam(GX + .4, 1.4, -6.8, GX, 1.2, 6, 50)],                                                           // o sol na garagem
  [T_BAN, 'banho', (t, u) => cam(BX, 1.25, 1.1 - .2 * u, BX, .6, -.6, 44)],                                                    // o banho
  [T_KOZ, 'cozinha', (t, u) => cam(KX, 1.2, 1.4 - .2 * u, KX, .95, -1.2, 44)],                                                 // o tomate
  [SN(17) - .1, 'cozinha', (t, u) => frente(theo, .45, 0, 0, 38)],                                                             // idênticos
  [SN(17) + .4, 'cozinha', (t, u) => frente(caio, .45, 0, 0, 38)],
  [SN(18) - .1, 'cozinha', (t, u) => frente(helena, .7, -.1, 0, 40)],                                                          // qual era qual
  [WTN(18, 'qual') - .1, 'cozinha', (t, u) => cam(KX, 1.1, 1.0, KX, .98, -1.3, 40)],
  [SN(19) - .1, 'cozinha', (t, u) => cam(KX, 1.1, 1.4 - .35 * Math.min(u, 2), KX, .98, -1.3, 40)],                              // o barro virou carne
  [T_P0, 'camas', naColher],                                                                                                   // o preto: lembranças
  [WTN(22, 'corredor') - .05, 'camas', (t, u) => cam(CX, 1.7, ZT + 6, CX, .9, ZT - 30, 52)],
  [WTN(22, 'camas') - .05, 'camas', (t, u) => sentada(1, 38, .7, 44)],
  [WTN(25, 'theo') - .05, 'cozinha', (t, u) => frente(theo, .5, 0, 0, 40)],
  [WTN(25, 'embaixo') - .05, 'camas', (t, u) => cam(CX, 2.2, ZT + 3, CX, .5, ZT - 20, 54)],
  [T_HALL, 'hall', (t, u) => cam(HX, 1.0, 2.6 - .9 * Math.min(u, 4), HX, .8, -3.1, 40)],                                       // de frente pra parede
  [T_VIRA - .05, 'hall', (t, u) => cam(HX + .05, .92, -1.4, HX, .88, -3.05, 40)],                                              // sorrindo
  [SN(28) - .1, 'hall', (t, u) => frente(eu, .5 - .08 * Math.min(u, 1.5), 0, 0, 38)],                                         // e eu não lembro
];
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; return i; };
const SET = { camas: [CX, MOOD_CAMAS, CAMAS_L], tunel: [TX, MOOD_TUNEL, []], gar: [GX, MOOD_SOL, GAR.L], banho: [BX, MOOD_DIA, BAN.L], cozinha: [KX, MOOD_DIA, KOZ.L], hall: [HX, MOOD_NOITE, HALL.L] };

// ------------------------------------------------------------ camada Reels
const FALA = [4, 5, 9];
const EU_FALA = [20, 21, 22, 23, 24, 25, 26, 27, 28];
const KEY = /^(theo|caio|helena|cida|dois|filho|também|silêncio|colher|caiu|rosto|desmanchou|barro|chuva|ninguém|nunca|teto|ruir|crianças|terra|acordaram|colo|escada|garagem|sol|banho|tomate|idênticos|qual|carne|eu|meninos|sopa|corredor|camas|lembrança|juro|sou|embaixo|três|parede|sorrindo|levantado)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|das|dos|que|pro|pra|se|um|uma|em|na|no|nas|nos|por|não|às|à|só|é|com|para|ele|ela|mas|me|meu|seu|ao|pelo|eu|tá|ter)$/i;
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
  c.html = (first ? '“' : '') + c.words.map((w) => KEY.test(w) ? `<span class="k">${w.toUpperCase()}</span>` : w.toUpperCase()).join(' ') + (last ? '”' : ''); });
const BIG = [
  { t: SN(2), e: EN(2) + .25, txt: 'ESCOLHA UM', stamp: true },
  { t: WTN(3, 'dois'), e: EN(3) + .3, txt: 'DOIS?', red: true },
  { t: WTN(5, 'também'), e: SN(7) - .3, txt: 'DOIS', red: true },
  { t: WTN(9, 'dois'), e: EN(9) + .4, txt: 'DOIS', stamp: true },
  { t: WTN(11, 'acordaram'), e: EN(11) + .2, txt: 'ACORDARAM', stamp: true },
  { t: WTN(17, 'idênticos'), e: EN(17) + .3, txt: 'IDÊNTICOS', red: true },
  { t: WTN(18, 'qual'), e: EN(18) + .3, txt: 'QUAL É QUAL?', stamp: true },
  { t: WTN(19, 'carne'), e: EN(19) + .25, txt: 'CARNE', red: true },
  { t: WTN(20, 'sou'), e: EN(20) + .35, txt: 'SOU EU', red: true },
  { t: WTN(24, 'qual'), e: EN(24) + .3, txt: 'QUAL EU SOU?', stamp: true },
  { t: WTN(27, 'sorrindo'), e: EN(27) + .3, txt: 'SORRINDO', red: true },
];
const PUNCH = [.2, WTN(1, 'filho'), WTN(2, 'dois'), WTN(3, 'dois'), WTN(4, 'theo'), WTN(4, 'filho'), WTN(5, 'caio'), WTN(5, 'também'), T_CAI, WTN(8, 'desmanchou'), WTN(9, 'ninguém'), WTN(9, 'dois'), WTN(10, 'teto'), WTN(11, 'terra'), T_ACORDA,
  WTN(12, 'colo'), WTN(13, 'escada'), T_GAR, WTN(15, 'banho'), WTN(16, 'tomate'), WTN(17, 'idênticos'), WTN(18, 'qual'), WTN(19, 'carne'), WTN(20, 'sou'), WTN(21, 'meninos'), WTN(22, 'sopa'), WTN(22, 'corredor'), WTN(22, 'camas'),
  WTN(24, 'qual'), WTN(25, 'theo'), WTN(25, 'embaixo'), WTN(26, 'parede'), WTN(27, 'sorrindo'), WTN(28, 'levantado')];
const FLASH = [WTN(10, 'teto'), T_ACORDA, T_GAR, WTN(19, 'carne'), WTN(27, 'sorrindo')];
const VISLUMBRE = [WTN(22, 'sopa'), WTN(22, 'corredor'), WTN(22, 'camas'), WTN(25, 'theo'), WTN(25, 'embaixo')];
const CTA = EN(28) + .6;
const since = (t, list) => { let best = 1e9; for (const p of list) if (t >= p && t - p < best) best = t - p; return best; };
const kick = (t) => { const d = since(t, PUNCH); return d < 1.2 ? Math.exp(-d * 6) : 0; };
const capEl = $('cap'), bigEl = $('big'), topEl = $('top'), flashEl = $('flash'), fadeEl = $('fade'), ctaEl = $('cta'), parteEl = $('parte'), camEl = $('camui'), canvas = $('c');
function overlay(t, set) {
  const ci = CH.findIndex((c) => t >= c.t && t < c.e);
  capEl.innerHTML = ci >= 0 ? CH[ci].html : ''; capEl.style.visibility = ci >= 0 && t < T_FIM ? 'visible' : 'hidden'; capEl.className = 'stroke' + (ci >= 0 && (ehFala(CH[ci]) || EU_FALA.includes(CH[ci].n)) ? ' outra' : '');
  if (ci >= 0) capEl.style.transform = `scale(${1 + .22 * Math.exp(-(t - CH[ci].t) * 16)})`;
  const B = BIG.find((b) => t >= b.t && t < b.e);
  bigEl.style.visibility = B && t < CTA ? 'visible' : 'hidden';
  if (B) { const d = t - B.t; bigEl.className = 'stroke' + (B.stamp ? ' stamp' : ''); bigEl.style.color = B.red ? '#ff3b2a' : ''; bigEl.innerHTML = B.txt + (B.sub ? `<small>${B.sub}</small>` : ''); bigEl.style.fontSize = `${Math.min(180, Math.floor((B.stamp ? 1000 : 1300) / B.txt.length))}px`; bigEl.style.transform = `scale(${1 + .6 * Math.exp(-d * 14)}) rotate(${B.stamp ? -6 : 0}deg)`; bigEl.style.opacity = Math.min(1, d * 12); }
  topEl.style.visibility = 'hidden'; camEl.style.visibility = 'hidden';
  parteEl.style.visibility = t < SN(3) - .1 ? 'visible' : 'hidden';
  canvas.style.filter = t >= T_P0 && t < T_HALL ? 'grayscale(.7) contrast(1.3)' : set === 'hall' ? 'contrast(1.2) saturate(.8)' : set === 'gar' ? 'brightness(1.15) saturate(1.2)' : '';
  const df = since(t, FLASH); flashEl.style.opacity = df < .25 ? (.9 * (1 - df / .25)).toFixed(3) : 0;
  let f = 0;
  if (t >= T_P0 && t < T_HALL) { f = Math.min(1, (t - T_P0) / .15); const dv = since(t, VISLUMBRE); if (dv < .45) f = .4 + .6 * smooth(.25, .45, dv); }
  if (t >= T_FIM) f = 1;
  fadeEl.style.opacity = f.toFixed(3);
  ctaEl.style.visibility = t >= CTA ? 'visible' : 'hidden'; if (t >= CTA) ctaEl.style.transform = `scale(${1 + .3 * Math.exp(-(t - CTA) * 12)})`;
}

// ------------------------------------------------------------ um quadro, só a partir de t
function luzes(t, set) {
  const [X, M, L] = SET[set]; mood(M); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  lampsNear(L, X, set === 'camas' ? C.position.z : 0);
  if (set === 'camas') { flashLight(1, CX - 1.8, 1.5, ZT, 3, 1.0, .75, .4); flashLight(2, C.position.x, 2.2, C.position.z - 1.5, 3.5, .35, .28, .2); }
  if (set === 'tunel') { flashLight(0, C.position.x, C.position.y - .3, C.position.z - 1, 6, 2.0, 1.8, 1.5); flashLight(1, TX, C.position.y + .5, C.position.z + 3, 6, 1.4, 1.1, .7); }
  if (set === 'gar') flashLight(0, GX, 1.4, 4, 12, 2.4, 1.6, .9);
  if (set === 'banho' || set === 'cozinha') flashLight(0, C.position.x, C.position.y + .4, C.position.z - .3, 4, .7, .65, .6);
  if (set === 'hall') { flashLight(0, HX + .6, .4, -2.4, 3, .5, .6, 1.0); flashLight(1, C.position.x, C.position.y + .3, C.position.z, 3, .25, .28, .45); }
}
function pose(t) {
  const [t0, set, plano] = SHOTS[shotAt(t)];
  poseTudo(t); plano(t, t - t0); luzes(t, set);
  const k = kick(t); C.fov *= 1 - .13 * k; C.rotateZ(.02 * k * Math.sin(t * 50)); C.updateProjectionMatrix();
  air.begin();
  if (set === 'camas') { for (let i = 0; i < 30; i++) { const a = mod(t * .05 + i / 30, 1); air.put(3, C.position.x + 2.5 * Math.sin(i * 3.7), .3 + 2.4 * a, C.position.z - 1 - 6 * mod(i * .41, 1), .03, .6, .5, .35, .5 * Math.sin(a * Math.PI)); }
    if (t >= T_TETO && t < T_ESC) for (let i = 0; i < 120; i++) { const a = mod(t * .4 + i / 120, 1); air.put(0, CX + 2.6 * Math.sin(i * 2.3), 3.1 - 3 * a, ZT - 3 + 10 * mod(i * .37, 1), .25 + .3 * a, .55, .45, .35, .35 * Math.sin(a * Math.PI)); }
    if (t >= SN(11) - .1 && t < SN(12)) for (let i = 0; i < 40; i++) { const a = mod(t * .9 + i / 40, 1); air.put(3, C.position.x + 1.2 * Math.sin(i * 5.3), .95 - .4 * a, C.position.z - .5 - 1.5 * mod(i * .29, 1), .02, .35, .22, .12, 1 - a); } }
  if (set === 'tunel') for (let i = 0; i < 60; i++) { const a = mod(t * .6 + i / 60, 1), p = helena.g.position; air.put(3, TX + .6 * Math.sin(i * 5.1), p.y + 3 - 3.2 * a, p.z - .6 - 2 * mod(i * .37, 1), .03, .4, .3, .2, 1 - a); }
  if (set === 'gar') for (let i = 0; i < 40; i++) { const a = mod(t * .08 + i / 40, 1); air.put(3, GX + 3 * Math.sin(i * 3.1), .3 + 2.2 * a, -3 + 9 * mod(i * .53, 1), .03, 1, .85, .6, .6 * Math.sin(a * Math.PI)); }
  if (set === 'banho') for (let i = 0; i < 50; i++) { const a = mod(i * .618, 1); air.put(1, BX + 1.4 * (a - .5), .47 + .03 * Math.sin(t * 2 + i), -.3 - .6 * mod(i * .37, 1), .06 + .04 * mod(i * .7, 1), 1, 1, 1, .7); }
  air.end();
}
// capas: A = os dois idênticos na mesa ("ELA DISSE MEU FILHO aos dois"); B = o menino que virou a cabeça e sorri
const CAPAS = { A: ['ELA DISSE', 'MEU FILHO', 'aos <span class="red">DOIS</span>'], B: ['QUEM CONTA', 'ISSO?', 'ele jura que <span class="red">NÃO SABE</span>'] };
function poseCapa() {
  const t = SPEC.capa === 'A' ? SN(17) + .2 : EN(28) - .2, set = SPEC.capa === 'A' ? 'cozinha' : 'hall'; poseTudo(t);
  if (SPEC.capa === 'A') cam(KX, 1.1, .85, KX, .98, -1.3, 40); else frente(eu, .5, 0, -.02, 38);
  luzes(t, set); C.updateProjectionMatrix(); air.begin(); air.end();
}
function capa() {
  const c = CAPAS[SPEC.capa]; for (const id of ['cap', 'big', 'top', 'cta', 'parte', 'camui']) $(id).style.visibility = 'hidden';
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  $('l1').innerHTML = c[0]; $('l2').innerHTML = c[1]; $('l3').innerHTML = c[2]; canvas.style.filter = 'contrast(1.1)';
  const a = $('arrow'); a.style.left = '600px'; a.style.top = '1090px'; a.style.transform = 'rotate(10deg)';
}
function renderAt(t) {
  if (SPEC.capa) { stage.render(.5, poseCapa, { ghost: 0 }); capa(); return; }
  const [t0, set] = SHOTS[shotAt(t)]; stage.render(t, pose, { ghost: t - 1 / 45 < t0 ? 0 : .22, back: 1 / 45 }); overlay(t, set);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
