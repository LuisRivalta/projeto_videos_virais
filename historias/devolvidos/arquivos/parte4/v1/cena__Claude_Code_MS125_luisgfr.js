// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-172338-4817
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena Devolvidos parte 4
// Assunto            : Cena 3D da parte 4: garagem, escada de terra e corredor de camas
// Origem             : iniciativa do Claude
// Motivo             : Corrigir a capa B, que tinha texto sobreposto e nao mostrava os rostos
// Criado em          : 2026-12-18 17:06:16
// Ultima modificacao : 2026-12-18 17:23:38
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  CENA: "Devolvidos", parte 4. A porta cinza da garagem, a escada de terra e o corredor com centenas de camas e   ██
// ██  crianças de olhos abertos; o Theo na cama com a luz acesa, a cama "Helena. Reservada." e a Cida com a sopa.     ██
// ██  Vem depois do STYLE KIT da skill ps2 (ferramentas\ps2_longo). O motor não desenha nada abaixo de y = 0.        ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const TL = SPEC.tl.linhas, END = SPEC.tl.total;
const SN = (n) => TL[n - 1].s, EN = (n) => TL[n - 1].e;
const WTN = (n, w, k = 0) => { const x = TL[n - 1].w.filter((o) => o.w.toLowerCase().includes(w))[k]; if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };

const stage = new Stage($('c')), scene = stage.scene;
const MOOD_IN = { sky: [.16, .15, .2], ground: [.09, .08, .1], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [.03, .03, .05], fogRange: [30, 120], fill: [.22, .21, .26] };
const MOOD_GAR = { sky: [.2, .22, .22], ground: [.1, .1, .1], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [.05, .06, .06], fogRange: [8, 30], fill: [.2, .22, .22] };
const MOOD_TUNEL = { sky: [.05, .04, .04], ground: [.03, .02, .02], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [0, 0, 0], fogRange: [3, 12], fill: [.04, .03, .03] };
const MOOD_CAMAS = { sky: [.22, .17, .12], ground: [.1, .08, .06], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [.03, .02, .015], fogRange: [7, 36], fill: [.26, .2, .15] };
mood(MOOD_IN);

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
const PANO = (cor) => mat({ map: CLOTH, tint: cor, baked: true });

// pia (x = 320): só o ralo, para a lembrança
const SINK = [320, .905, 0];
{ const g = group(scene, 320, 0, 0);
  new Build().ink('#d8d0c0').box(1.6, .9, .8, 0, .45, 0).mesh(mat({ map: CLOTH, tint: '#c8c0b0' }), g);
  const raloT = tex(256, 256, (c) => { shade(c, 0, 0, 256, 256, '#a8acb2', '#6a6e74'); c.fillStyle = '#4a4e54'; c.beginPath(); c.arc(128, 128, 58, 0, 6.3); c.fill(); c.fillStyle = '#050304';
    for (let r = 16; r <= 48; r += 16) for (let i = 0; i < 6 + r / 4; i++) { const a = i / (6 + r / 4) * 6.283; c.beginPath(); c.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 5, 2.5, a, 0, 6.3); c.fill(); }
    blot(c, 128, 128, 10, 0x000000, 1); blot(c, 150, 150, 20, 0x3a2414, .45); }, { mip: false });
  new Build().quad([-.3, .906, .21], [.3, .906, .21], [.3, .906, -.21], [-.3, .906, -.21]).mesh(mat({ map: raloT, env: .3 }), g); }

// garagem (x = 200): vagas vazias, pilares, lâmpadas fluorescentes; no fundo (z = -7) a porta de ferro cinza
const GX = 200, GAR = comodo(GX, 8, 14, 3, concreto, chaoGar, [{ p: [0, 2.8, 3], r: 6, c: [.7, .8, .75] }, { p: [0, 2.8, -4.5], r: 5, c: [.55, .65, .6] }, { p: [-3, 2.5, -1], r: 4, c: [.35, .4, .4] }]);
{ const b = new Build().ink('#8a8a84'); for (const x of [-2.4, 2.4]) for (const z of [3, -2]) b.box(.45, 3, .45, x, 1.5, z); b.mesh(mat({ map: concreto, baked: true }), GAR.g, GAR.RL);
  new Build().ink('#101012').quad([-.55, 0, -6.985], [.55, 0, -6.985], [.55, 2.15, -6.985], [-.55, 2.15, -6.985]).mesh(mat({}), GAR.g);
  new Build().ink('#5a5c60').box(1.25, .08, .1, 0, 2.2, -6.95).box(.08, 2.2, .1, -.62, 1.1, -6.95).box(.08, 2.2, .1, .62, 1.1, -6.95).mesh(mat({ baked: true }), GAR.g, GAR.RL); }
const portaG = group(GAR.g, -.55, 0, -6.93);
new Build().ink('#7a7e82').box(1.1, 2.1, .06, .55, 1.05, 0).ink('#3a3a3e').box(.1, .04, .06, .95, 1.05, .05).mesh(mat({ map: concreto, tint: '#9aa0a8', env: .2 }), portaG);
const TUBOS = [[0, 3], [0, -1], [0, -5]].map(([x, z]) => { const g = group(GAR.g, x, 2.95, z); new Build().ink('#e8fff4').box(1.4, .06, .12).mesh(mat({ unlit: true, glow: 1.3 }), g); return g; });

// escada de terra (x = 260): desce de y = 4 até o chão, para -z, num túnel; só a lanterna ilumina
const TX = 260;
{ const g = group(scene, TX, 0, 0), m = mat({ map: terraT, tint: '#f0d0a8', glow: .12 }), b = new Build();
  for (let i = 0; i < 14; i++) b.box(1.4, .3, .6, 0, 4 - i * .28 - .15, -i * .57 - .3);
  b.quad([-.75, 0, 2], [-.75, 0, -16], [-.75, 7, -16], [-.75, 7, 2], 4, 3, [0, 0, 9, 3]).quad([.75, 0, -16], [.75, 0, 2], [.75, 7, 2], [.75, 7, -16], 4, 3, [0, 0, 9, 3]);
  b.quad([-.75, 6.4, 2], [.75, 6.4, 2], [.75, 2.4, -16], [-.75, 2.4, -16], 2, 8).quad([-.75, .02, -7.7], [.75, .02, -7.7], [.75, .02, -16], [-.75, .02, -16], 2, 6);
  b.mesh(m, g);
}

// o corredor das camas (x = 300): camas pequenas dos dois lados, de z = -2 a -56; a do Theo (esquerda, i = 44) tem luz acesa
const CX = 300, NB = 46, ZB = (i) => -2 - i * 1.2, ZT = ZB(44), ZH = ZB(45), ZC = ZB(23);
const CAMAS_L = []; for (let z = 2; z > -62; z -= 8) CAMAS_L.push({ p: [CX, 2.6, z], r: 7.5, c: [1.3, .95, .55] });
CAMAS_L.push({ p: [CX - 1.8, 1.6, ZT], r: 3.4, c: [1.2, .85, .45] });
const MENINO = { skin: '#e2b08a', hair: '#3a2618' };
function rostoMenino(o) {
  const T = faceTex({ ...MENINO, mood: 'calm', ...(o.skin ? { skin: o.skin } : {}) }), g = T.image.getContext('2d'), M = 256;
  if (o.palido) { g.globalAlpha = .35; rect(g, 0, 0, 512, 256, '#b8c8d8'); g.globalAlpha = 1; }
  for (const s of [-1, 1]) {
    const x = M + s * 31;
    if (o.olhos === 'dorme') { g.fillStyle = o.palido ? '#c8c0c0' : MENINO.skin; g.beginPath(); g.ellipse(x, 121, 20, 15, 0, 0, 6.3); g.fill(); g.strokeStyle = '#3a2018'; g.lineWidth = 3; g.beginPath(); g.arc(x, 116, 13, .5, Math.PI - .5); g.stroke(); continue; }
    g.fillStyle = '#f8f4ec'; g.beginPath(); g.ellipse(x, 121, 16, 14, 0, 0, 6.3); g.fill(); g.fillStyle = '#080406'; g.beginPath(); g.arc(x, 121, 3, 0, 6.3); g.fill(); blot(g, x, 138, 18, 0x40304a, .45);
  }
  if (o.terra) { blot(g, M + 30, 212, 16, 0x3a2414, .9); for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(52,32,18,.9)'; g.fillRect(M + 24 + i * 6, 214, 4, 26 + i * 8); } }
  if (o.canto) { blot(g, M + 30, 212, 14, 0x3a2414, .85); g.fillStyle = 'rgba(52,32,18,.9)'; g.fillRect(M + 30, 214, 4, 22); }
  if (o.triste) { g.fillStyle = MENINO.skin; g.beginPath(); g.ellipse(M, 206, 40, 20, 0, 0, 6.3); g.fill(); g.strokeStyle = '#6a2a2a'; g.lineWidth = 4; g.beginPath(); g.moveTo(M - 22, 212); g.quadraticCurveTo(M, 198, M + 22, 212); g.stroke(); }
  T.needsUpdate = true; return T;
}
const FACE_A = rostoMenino({ palido: true, terra: true }), FACE_B = rostoMenino({ palido: true, terra: true, skin: '#c08a68' });
const placaT = (l1, l2) => tex(256, 128, (g) => { rect(g, 0, 0, 256, 128, '#e8dcc0'); grime(g, 0, 0, 256, 128, 10, .3); rect(g, 0, 0, 256, 6, '#6a5030'); rect(g, 0, 122, 256, 6, '#6a5030'); words(g, l1, 128, 48, 40, '#2a1a10', { max: 236 }); if (l2) words(g, l2, 128, 96, 24, '#4a2a18', { max: 236 }); }, { mip: false });
const PLACA_GEN = tex(256, 128, (g) => { rect(g, 0, 0, 256, 128, '#e0d4b8'); grime(g, 0, 0, 256, 128, 10, .3); rect(g, 30, 30, 196, 14, '#4a3a2a'); rect(g, 50, 76, 156, 10, '#6a5a4a'); }, { mip: false });
const PLACAS = { 10: placaT('PEDRO', 'MÃE DISSE EM 2019'), 12: placaT('ANA', 'MÃE DISSE EM 2012'), 13: placaT('LUCAS', 'MÃE DISSE EM 2016'), 44: placaT('THEO', 'MÃE AINDA NÃO'), 45: placaT('HELENA', 'RESERVADA') };
const PLACA_ESP = { 12: 'R' };                                  // a da Ana fica na fileira da direita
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
    const lado = PLACA_ESP[i] === 'R' ? 1 : -1;
    if (!(PLACAS[i] && s === lado)) { const x = s * 1.035; if (s < 0) pl.quad([x, .2, z + .14], [x, .2, z - .14], [x, .34, z - .14], [x, .34, z + .14]); else pl.quad([x, .2, z - .14], [x, .2, z + .14], [x, .34, z + .14], [x, .34, z - .14]); }
  }
  cama.mesh(mat({ map: madeira, baked: true }), g, RL); lenc.mesh(mat({ map: CLOTH, baked: true }), g, RL); cab.mesh(mat({ baked: true }), g, RL); cab2.mesh(mat({ baked: true }), g, RL); cabelo.mesh(mat({ map: CLOTH, baked: true }), g, RL);
  fa.mesh(mat({ map: FACE_A, baked: true }), g, RL); fb.mesh(mat({ map: FACE_B, baked: true }), g, RL); pl.mesh(mat({ map: PLACA_GEN, baked: true }), g, RL);
  for (const [i, T] of Object.entries(PLACAS)) { const s = PLACA_ESP[i] === 'R' ? 1 : -1, z = ZB(+i), x = s * 1.03, q = new Build();
    if (s < 0) q.quad([x, .18, z + .17], [x, .18, z - .17], [x, .36, z - .17], [x, .36, z + .17]); else q.quad([x, .18, z - .17], [x, .18, z + .17], [x, .36, z + .17], [x, .36, z - .17]);
    q.mesh(mat({ map: T, glow: .35 }), g); }
  for (let z = 2; z > -62; z -= 8) new Build().ink('#ffd890').ball(.1, .1, .1, 8, 6).ink('#2a2a2a').box(.02, .5, .02, 0, .3, 0).mesh(mat({ unlit: true, glow: 1 }), group(g, 0, 2.7, z));
  new Build().ink('#ffe0a0').ball(.12, .12, .12, 8, 6).mesh(mat({ unlit: true, glow: 1.5 }), group(g, -1.8, 1.7, ZT));
}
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
faceMat(theo).uniforms.map.value = rostoMenino({ olhos: 'dorme', palido: true });
faceMat(caio).uniforms.map.value = (() => { const T = faceTex({ ...MENINO, mood: 'calm' }), g = T.image.getContext('2d'), M = 256; blot(g, M + 30, 212, 14, 0x3a2414, .85); g.fillStyle = 'rgba(52,32,18,.9)'; g.fillRect(M + 30, 214, 4, 22); T.needsUpdate = true; return T; })();
const CIDA = { skin: '#c89070', hair: '#dcd8e0', old: true };
const cida = person({ ...CIDA, style: 'bun', top: '#6a4a5a', topTex: KNIT, pants: '#3a3040', head: 1.5, build: 1.12, lift: .2, moods: ['smug'] }, scene);
{ const T = faceTex({ ...CIDA, mood: 'smug' }), g = T.image.getContext('2d'), M = 256;
  g.fillStyle = CIDA.skin; g.beginPath(); g.ellipse(M, 206, 52, 26, 0, 0, 6.3); g.fill();
  g.fillStyle = '#2a0a10'; g.beginPath(); g.moveTo(M - 66, 186); g.quadraticCurveTo(M, 258, M + 66, 186); g.quadraticCurveTo(M, 216, M - 66, 186); g.fill();
  g.fillStyle = '#e6d8b0'; g.beginPath(); g.moveTo(M - 54, 193); g.quadraticCurveTo(M, 234, M + 54, 193); g.quadraticCurveTo(M, 212, M - 54, 193); g.fill();
  blot(g, M - 40, 200, 10, 0x3a2414, .8); T.needsUpdate = true; faceMat(cida).uniforms.map.value = T; }
const panela = group(scene);
new Build().ink('#9a9aa6').tube(.16, .16, .18, 14).ink('#3a2a20').at(0, .17, 0).tube(.15, .15, .005, 14).mesh(mat({ env: .6 }), panela);
const colher = group(scene);
new Build().ink('#c8c8d0').box(.015, .01, .2, 0, 0, -.1).ball(.03, .012, .04, 8, 4).ink('#3a2414').at(0, .01, 0).ball(.025, .01, .032, 8, 4).mesh(mat({ env: .5 }), colher);
const cel = group(scene);
new Build().ink('#14121a').box(.074, .152, .009).ink('#ffffff').box(.02, .02, .004, 0, .06, -.006).mesh(mat({ glow: .3 }), cel);
const air = new Sprites(300, scene);

// ------------------------------------------------------------ poses (tudo a partir de t)
const v1 = new V3();
const lado = (p, x, z, ry, y = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
const reachW = (p, sd, x, y, z, pole) => { p.g.updateMatrixWorld(true); const a = new V3(x, y, z); p.torso.worldToLocal(a); p.reach(sd, a.x, a.y, a.z, pole); };
const T_CEDE = WTN(5, 'cedeu') - .1, T_APAGA = WTN(23, 'apagaram'), T_VOLTA = SN(25) - .05, T_VIRA = WTN(27, 'virou') - .1, T_FIM = WTN(29, 'forte') + .3;
function poseTudo(t) {
  for (const p of [helena, theo, caio, cida]) p.g.visible = false; panela.visible = colher.visible = cel.visible = false;
  portaG.rotation.y = 1.3 * smooth(T_CEDE, T_CEDE + 1.2, t);
  for (const [i, g] of TUBOS.entries()) g.visible = !(i === 2 && hash(Math.floor(t * 11), 3) < .35);
  // garagem: a Helena com o celular, o Caio ao lado
  if (t >= SN(2) - .1 && t < SN(6) - .1) {
    helena.g.visible = caio.g.visible = cel.visible = true;
    const k = smooth(SN(3), SN(4) - .2, t); lado(helena, GX + .1, lerp(2.5, -5.6, k), Math.PI); helena.setMood('focus'); helena.head.rotation.set(0, 0, 0);
    if (k > 0 && k < 1) POSE.walk(helena, t, 0, 1.4); else POSE.idle(helena, t);
    lado(caio, GX + .75, helena.g.position.z + .35, Math.PI - .3); POSE.idle(caio, t * .4); caio.head.rotation.set(-.2, -.4, 0);
    if (t >= SN(4) - .1) caio.head.rotation.set(-.15, .1, 0);
    if (t >= SN(5) - .1) { lado(helena, GX + .3, -6.4, Math.PI); POSE.idle(helena, t); reachW(helena, 'L', GX + .45, 1.15, -6.88 + .3 * smooth(T_CEDE, T_CEDE + 1.2, t), [.5, -.8, 0]); }
    helena.g.updateMatrixWorld(true); reachW(helena, 'R', helena.g.position.x - .25, 1.25, helena.g.position.z - .4, [-.6, -.8, 0]); helena.arm.R.hand.getWorldPosition(v1); cel.position.set(v1.x, v1.y + .05, v1.z - .02); cel.rotation.set(-1.2, Math.PI, 0);
  }
  // corredor: a Helena abraça o Theo, a mão na cama reservada
  if (t >= SN(15) - .1 && t < T_APAGA) {
    theo.g.visible = true; theo.g.rotation.order = 'YXZ'; theo.g.rotation.set(-Math.PI / 2, Math.PI / 2, 0); theo.g.position.set(CX - 1.18, .45, ZT); POSE.idle(theo, 0); theo.head.rotation.set(0, 0, 0);
    for (const s of ['L', 'R']) theo.arm[s].sh.rotation.set(0, 0, theo.arm[s].s * .1); theo.torso.scale.set(1, 1, 1 + .07 * Math.max(0, Math.sin(t * 2.4)));
  }
  if (t >= SN(18) - .1 && t < T_APAGA) {
    helena.g.visible = true; helena.setMood('shock');
    if (t < SN(21) - .1) { lado(helena, CX - .55, ZT + .1, -Math.PI / 2, -.5); POSE.idle(helena, t * .5); helena.torso.rotation.set(.55, 0, 0); helena.head.rotation.set(.3, 0, 0);
      const c = theo.torso.getWorldPosition(new V3()); reachW(helena, 'R', c.x - .05, c.y + .08, c.z + .15, [-.5, -.6, 0]); reachW(helena, 'L', c.x, c.y + .05, c.z - .15, [.5, -.6, 0]);
      if (t >= WTN(18, 'peito') - .1) reachW(helena, 'L', c.x + .02, c.y + .12 + .015 * Math.sin(t * 2.4), c.z, [.5, -.6, 0]); }
    else { lado(helena, CX - .55, ZH + .35, -Math.PI / 2 - .3, -.5); POSE.idle(helena, t * .5); helena.torso.rotation.set(.45, 0, 0); helena.head.rotation.set(.25, 0, 0); reachW(helena, 'L', CX - 1.65, .44, ZH, [.5, -.6, 0]);
      if (t >= SN(22) - .1) { helena.torso.rotation.set(.2, 0, 0); helena.head.rotation.set(0, -1.1, 0); } }
  }
  // a Cida ajoelhada dando sopa de terra; ela vira
  if (t >= T_VOLTA) {
    cida.g.visible = panela.visible = colher.visible = true; const vira = smooth(T_VIRA, T_VIRA + .9, t);
    lado(cida, CX + .75, ZC + .35, Math.PI / 2 - 2.6 * vira, -.48); POSE.idle(cida, t * .3); cida.torso.rotation.set(.35 * (1 - vira), 0, 0); cida.head.rotation.set(.25 * (1 - vira), -.4 * vira, 0);
    panela.position.set(CX + .5, 0, ZC - .25);
    const alvo = vira < .3 ? [CX + 2.13, .64 + .03 * Math.sin(t * 3), ZC] : [CX + .6, 1.1, ZC + .7];
    reachW(cida, 'R', ...alvo, [-.5, -.8, 0]); if (vira > 0) reachW(cida, 'R', lerp(CX + 2.13, CX + .45, vira), lerp(.64, 1.05, vira), lerp(ZC, ZC + .2, vira), [-.5, -.8, 0]);
    cida.arm.R.hand.getWorldPosition(v1); colher.position.copy(v1); colher.rotation.set(0, Math.PI / 2 - 2.6 * vira, 0);
  }
}

// ------------------------------------------------------------ câmera e planos
const C = stage.cam;
function cam(px, py, pz, lx, ly, lz, fov = 45, roll = 0) { C.position.set(px, py, pz); C.up.set(0, 1, 0); C.lookAt(lx, ly, lz); if (roll) C.rotateZ(roll); C.fov = fov; }
const rosto = (p) => { const v = p.head.getWorldPosition(new V3()), s = p.g.scale.y; v.y += p.H * .5 * s; return v; };
function frente(p, d, side = 0, dy = 0, fov = 40, roll = 0) { const r = rosto(p), a = p.g.rotation.y + p.head.rotation.y, fx = Math.sin(a), fz = Math.cos(a); cam(r.x + fx * d + fz * side, r.y + dy, r.z + fz * d - fx * side, r.x, r.y, r.z, fov, roll); }
const placaCam = (i, d = .75, fov = 40) => { const s = PLACA_ESP[i] === 'R' ? 1 : -1, z = ZB(i); cam(CX + s * (1.03 - d), .3, z + .02, CX + s * 1.03, .27, z, fov); };
const rostoCama = (s, i, d = .35, fov = 36) => { const z = ZB(i), hx = CX + s * 2.2; cam(hx - s * d, .62 + d * 1.1, z + .02, hx, .62, z, fov); };
const corre = (t, u) => cam(CX + .05 * Math.sin(t * 17), 1.45 + .04 * Math.sin(t * 23), lerp(-38, ZT + 4.2, smooth(0, 2.6, u)), CX - 1.5, .7, ZT, 50);
const SHOTS = [
  [0, 'pia', (t, u) => cam(SINK[0] + .02, 1.5 - .3 * u, SINK[2] + .15, SINK[0], SINK[1], SINK[2], 40)],                         // a voz saiu do ralo
  [SN(2) - .1, 'gar', (t, u) => frente(helena, .65, -.08, 0, 40)],                                                             // decidiu descer
  [SN(3) - .1, 'gar', (t, u) => cam(GX + 1.4, 1.5, 5.5 - 1.2 * u, GX, 1.1, -7, 50)],                                           // o fundo da garagem
  [WTN(3, 'porta') - .1, 'gar', (t, u) => cam(GX + .35, 1.35, -3.4 - .4 * u, GX, 1.1, -7, 44)],                              // a porta cinza
  [SN(4) - .1, 'gar', (t, u) => frente(caio, .55, .04, -.02, 40)],                                                             // só abre pra mãe
  [SN(5) - .1, 'gar', (t, u) => cam(GX + 1.5, 1.4, -4.8, GX - .2, 1.1, -6.9, 46)],                                             // empurrou, cedeu
  [SN(6) - .1, 'tunel', (t, u) => { const k = Math.min(1, u / 2.6); cam(TX, lerp(4.6, 2.2, k), lerp(1.2, -4.8, k), TX, lerp(3.2, .6, k), lerp(-2.5, -9, k), 56); }],   // escada de terra
  [SN(7) - .1, 'camas', (t, u) => cam(CX, 1.7, 4 - .6 * u, CX, 1.0, -40, 52)],                                                // um corredor enorme
  [SN(8) - .1, 'camas', (t, u) => cam(CX + .3, 1.3, -1 - 1.4 * u, CX - 2, .4, -5 - 1.4 * u, 50)],                             // camas lado a lado
  [SN(9) - .1, 'camas', (t, u) => cam(CX, 2.8, 2 - .8 * u, CX, .3, -22, 55)],                                                  // centenas
  [SN(10) - .1, 'camas', (t, u) => rostoCama(-1, 5, .5 - .08 * Math.min(u, 1.5), 38)],             // olhos abertos
  [WTN(10, 'sem') - .1, 'camas', (t, u) => rostoCama(1, 8, .45, 36)],
  [SN(11) - .1, 'camas', (t, u) => rostoCama(-1, 2, .42 - .1 * Math.min(u, 1.5), 34)],                                        // terra escorrendo
  [SN(12) - .1, 'camas', (t, u) => { const z = -9 - 1.2 * u; cam(CX - .2, .5, z, CX - 1.03, .28, z - 1.2, 50); }],            // a plaquinha
  [SN(13) - .1, 'camas', (t, u) => placaCam(10)],                                                                              // Pedro, 2019
  [WTN(13, 'dois') - .1, 'camas', (t, u) => placaCam(12)],                                                                     // Ana
  [WTN(13, 'dezenove') - .05, 'camas', (t, u) => placaCam(13)],                                                                // Lucas
  [SN(14) - .1, 'camas', (t, u) => cam(CX + .5, 2.4, -6 - u, CX - .5, .4, -30, 52)],                                           // todas disseram
  [SN(15) - .1, 'camas', corre],                                                                                               // a cama com a luz acesa
  [SN(16) - .1, 'camas', (t, u) => placaCam(44, .75 - .08 * Math.min(u, 1.5))],                                               // Theo. Mãe ainda não.
  [SN(17) - .1, 'camas', (t, u) => { const r = theo.head.localToWorld(new V3(0, theo.H * .5, 0)); cam(r.x + .25, r.y + .45, r.z + .08, r.x, r.y, r.z, 38); }],   // pálido, imóvel
  [SN(18) - .1, 'camas', (t, u) => cam(CX + .5, 1.2, ZT + 1.4, CX - 1.4, .6, ZT, 46)],                                        // o abraço
  [WTN(18, 'frio') - .1, 'camas', (t, u) => cam(CX - .15, 1.15, ZT + .85, CX - 1.25, .65, ZT, 42)],                                                   // frio
  [WTN(18, 'mas') - .1, 'camas', (t, u) => { const c = theo.torso.getWorldPosition(new V3()); cam(c.x + .45, c.y + .4, c.z + .3, c.x, c.y + .05, c.z, 40); }],   // o peito subia
  [SN(19) - .1, 'camas', (t, u) => cam(CX - .2, 1.2, ZH + 1.0, CX - 1.75, .45, ZH, 46)],                                       // a cama vazia
  [SN(20) - .1, 'camas', (t, u) => placaCam(45, .78 - .08 * Math.min(u, 1.5))],                                                // Helena. Reservada.
  [SN(21) - .1, 'camas', (t, u) => cam(CX - 1.25, .85, ZH + .55, CX - 1.65, .44, ZH, 40)],                                    // o lençol quente
  [SN(22) - .1, 'camas', (t, u) => cam(CX - .1, 1.1, ZH - .9, CX - .7, .85, ZH + .3, 44)],                                                            // uma colher bateu
  [T_VOLTA, 'camas', (t, u) => { const r = cida.g.position; cam(r.x - .9, 1.35, r.z + 1.4, r.x + 1.0, .6, ZC, 46); }],         // a mulher ajoelhada
  [SN(26) - .1, 'camas', (t, u) => rostoCama(1, 23, .4, 38)],                                                                  // sopa de terra
  [SN(27) - .1, 'camas', (t, u) => { const r = cida.g.position; cam(r.x - .9, 1.2, r.z + 1.3, r.x, .9, r.z, 44); }],           // ela virou
  [SN(28) - .1, 'camas', (t, u) => frente(cida, .7 - .1 * Math.min(u, 1.5), 0, -.02, 40)],                                    // eu trouxe sopa
  [SN(29) - .1, 'camas', (t, u) => frente(cida, .5, 0, -.03, 38)],                                                             // pro Theo ficar forte
];
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; return i; };
const SET = { pia: [320, MOOD_IN, []], gar: [GX, MOOD_GAR, GAR.L], tunel: [TX, MOOD_TUNEL, []], camas: [CX, MOOD_CAMAS, CAMAS_L] };

// ------------------------------------------------------------ camada Reels
const FALA = [4, 24, 28, 29];
const KEY = /^(theo|ralo|pia|helena|descer|garagem|porta|cinza|mãe|filho|empurrou|cedeu|escada|terra|escuro|corredor|enorme|camas|centenas|crianças|olhos|abertos|piscar|boca|plaquinha|pedro|todas|luz|acesa|pálido|imóvel|frio|peito|subia|vazia|reservada|lençol|quente|colher|panela|apagaram|chegou|mulher|ajoelhada|sopa|virou|forte)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|das|dos|que|pro|pra|se|um|uma|em|na|no|nas|nos|por|não|às|só|é|com|para|ele|ela|mas|me|meu|seu|ao|pelo)$/i;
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
CH.forEach((c, i) => { const nx = CH[i + 1]; c.e = c.lineEnd !== undefined ? c.lineEnd + .25 : nx.t; if (nx && c.e > nx.t) c.e = nx.t; const first = ehFala(c) && (!CH[i - 1] || CH[i - 1].n !== c.n), last = ehFala(c) && (!nx || nx.n !== c.n); c.html = (first ? '“' : '') + c.words.map((w) => KEY.test(w) ? `<span class="k">${w.toUpperCase()}</span>` : w.toUpperCase()).join(' ') + (last ? '”' : ''); });
const BIG = [
  { t: WTN(4, 'mãe'), e: EN(4) + .3, txt: 'ABRE SÓ', sub: 'PRA MÃE' },
  { t: WTN(5, 'cedeu'), e: EN(5) + .3, txt: 'CEDEU', stamp: true },
  { t: WTN(9, 'centenas'), e: EN(9) + .3, txt: 'CENTENAS', red: true },
  { t: WTN(10, 'sem'), e: EN(10) + .25, txt: 'SEM PISCAR', stamp: true },
  { t: WTN(14, 'todas'), e: EN(14) + .35, txt: 'TODAS DISSERAM', stamp: true },
  { t: WTN(18, 'frio'), e: WTN(18, 'mas') - .05, txt: 'FRIO', stamp: true },
  { t: WTN(20, 'reservada'), e: EN(20) + .4, txt: 'RESERVADA', red: true },
  { t: WTN(21, 'quente'), e: EN(21) + .3, txt: 'QUENTE', stamp: true },
  { t: WTN(29, 'forte'), e: END + 1, txt: 'FORTE', red: true },
];
const PUNCH = [.2, WTN(1, 'ralo'), WTN(2, 'descer'), WTN(3, 'porta'), WTN(4, 'mãe'), T_CEDE + .1, WTN(6, 'escada'), WTN(7, 'corredor'), WTN(8, 'camas'), WTN(9, 'centenas'), WTN(10, 'abertos'), WTN(10, 'sem'), WTN(11, 'terra'),
  WTN(12, 'plaquinha'), WTN(13, 'pedro'), WTN(13, 'dois'), WTN(13, 'dezenove'), WTN(14, 'todas'), WTN(15, 'luz'), WTN(16, 'theo'), WTN(16, 'não'), WTN(17, 'pálido'), WTN(18, 'frio'), WTN(18, 'peito'), WTN(19, 'vazia'), WTN(20, 'reservada'), WTN(21, 'quente'),
  WTN(22, 'colher'), T_VOLTA, WTN(26, 'terra'), WTN(27, 'virou'), WTN(28, 'sopa'), WTN(29, 'forte')];
const FLASH = [WTN(9, 'centenas'), WTN(14, 'todas'), WTN(20, 'reservada'), T_VOLTA, WTN(29, 'forte')];
const FADES = [[T_APAGA, T_APAGA + .06, T_VOLTA - .02, T_VOLTA, 1], [T_FIM, T_FIM + .05, END, END + 1, 1]];
const CTA = EN(29) + .6;
const since = (t, list) => { let best = 1e9; for (const p of list) if (t >= p && t - p < best) best = t - p; return best; };
const kick = (t) => { const d = since(t, PUNCH); return d < 1.2 ? Math.exp(-d * 6) : 0; };
const capEl = $('cap'), bigEl = $('big'), topEl = $('top'), flashEl = $('flash'), fadeEl = $('fade'), ctaEl = $('cta'), parteEl = $('parte'), camEl = $('camui'), canvas = $('c');
function overlay(t, set) {
  const ci = CH.findIndex((c) => t >= c.t && t < c.e);
  capEl.innerHTML = ci >= 0 ? CH[ci].html : ''; capEl.style.visibility = ci >= 0 ? 'visible' : 'hidden'; capEl.className = 'stroke' + (ci >= 0 && ehFala(CH[ci]) ? ' outra' : '');
  if (ci >= 0) capEl.style.transform = `scale(${1 + .22 * Math.exp(-(t - CH[ci].t) * 16)})`;
  const B = BIG.find((b) => t >= b.t && t < b.e);
  bigEl.style.visibility = B && t < CTA ? 'visible' : 'hidden';
  if (B) { const d = t - B.t; bigEl.className = 'stroke' + (B.stamp ? ' stamp' : ''); bigEl.style.color = B.red ? '#ff3b2a' : ''; bigEl.innerHTML = B.txt + (B.sub ? `<small>${B.sub}</small>` : ''); bigEl.style.fontSize = `${Math.min(180, Math.floor((B.stamp ? 1000 : 1300) / B.txt.length))}px`; bigEl.style.transform = `scale(${1 + .6 * Math.exp(-d * 14)}) rotate(${B.stamp ? -6 : 0}deg)`; bigEl.style.opacity = Math.min(1, d * 12); }
  topEl.style.visibility = 'hidden'; camEl.style.visibility = 'hidden';
  parteEl.style.visibility = t < SN(3) - .1 ? 'visible' : 'hidden';
  canvas.style.filter = set === 'camas' && t >= T_VOLTA ? 'contrast(1.15) saturate(.85)' : '';
  const df = since(t, FLASH); flashEl.style.opacity = df < .2 ? (.85 * (1 - df / .2)).toFixed(3) : 0;
  let f = 0;
  for (const [a, b, c, d, o] of FADES) if (t >= a && t < d) f = Math.max(f, o * (t < b ? (t - a) / (b - a) : t < c ? 1 : (d - t) / (d - c)));
  fadeEl.style.opacity = f.toFixed(3);
  ctaEl.style.visibility = t >= CTA ? 'visible' : 'hidden'; if (t >= CTA) ctaEl.style.transform = `scale(${1 + .3 * Math.exp(-(t - CTA) * 12)})`;
}

// ------------------------------------------------------------ um quadro, só a partir de t
function pose(t) {
  const [t0, set, plano] = SHOTS[shotAt(t)], [X, M, L] = SET[set];
  mood(M); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  poseTudo(t);
  lampsNear(L, X, set === 'camas' ? C.position.z : 0);
  if (set === 'pia') { flashLight(1, 320, 2, .5, 3.5, .55, .7, .85); }
  if (set === 'gar') { flashLight(1, GX, 2.7, -5, 4, .45, .55, .5); if (cel.visible) { cel.getWorldPosition(v1); flashLight(0, v1.x, v1.y + .2, v1.z - 1.0, 4, .9, .9, .85); } }
  plano(t, t - t0);
  if (set === 'tunel') { flashLight(0, C.position.x + .1, C.position.y - .25, C.position.z - 1.1, 6, 2.2, 2.0, 1.7); flashLight(1, C.position.x, C.position.y - .8, C.position.z - 3.2, 4, 1.0, .9, .75); }
  if (set === 'camas') { flashLight(1, CX - 1.8, 1.5, ZT, 3, 1.0, .75, .4); flashLight(2, C.position.x, 2.2, C.position.z - 1.5, 3.5, .35, .28, .2); }
  const k = kick(t); C.fov *= 1 - .13 * k; C.rotateZ(.02 * k * Math.sin(t * 50)); C.updateProjectionMatrix();
  air.begin();
  if (set === 'camas') for (let i = 0; i < 30; i++) { const a = mod(t * .05 + i / 30, 1); air.put(3, CX + 2.5 * Math.sin(i * 3.7), .3 + 2.4 * a, C.position.z - 1 - 6 * mod(i * .41, 1), .03, .6, .5, .35, .5 * Math.sin(a * Math.PI)); }
  if (set === 'tunel') for (let i = 0; i < 20; i++) { const a = mod(t * .1 + i / 20, 1); air.put(3, TX + .6 * Math.sin(i * 5.1), C.position.y - 1 + 2 * a, C.position.z - 1 - 3 * mod(i * .37, 1), .02, .7, .6, .5, .6 * Math.sin(a * Math.PI)); }
  air.end();
}
// capas: A = a plaquinha "HELENA. RESERVADA." na cama vazia; B = o corredor de crianças de olhos abertos
const CAPAS = { A: ['A CAMA TINHA', 'O NOME DELA', 'reservada <span class="red">PRA MÃE</span>'], B: ['CENTENAS DE', 'CRIANÇAS', 'todas de olhos <span class="red">ABERTOS</span>'] };
function poseCapa() {
  mood(MOOD_CAMAS); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  poseTudo(SN(20)); lampsNear(CAMAS_L, CX, ZT); flashLight(1, CX - 1.8, 1.5, ZT, 3, 1.0, .75, .4);
  if (SPEC.capa === 'A') { flashLight(2, CX - .5, .6, ZH + .6, 2, .9, .7, .45); cam(CX - .3, .75, ZH + 1.0, CX - 1.4, .32, ZH - .05, 44); }
  else { flashLight(2, CX - 1.7, 1.4, ZB(5), 3, .8, .6, .4); cam(CX - 1.85, 2.1, ZB(3) + .4, CX - 2.2, .6, ZB(5.6), 40); }
  C.updateProjectionMatrix(); air.begin(); air.end();
}
function capa() {
  const c = CAPAS[SPEC.capa]; for (const id of ['cap', 'big', 'top', 'cta', 'parte', 'camui']) $(id).style.visibility = 'hidden';
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  $('l1').innerHTML = c[0]; $('l2').innerHTML = c[1]; $('l3').innerHTML = c[2];
  const a = $('arrow'); a.style.left = '600px'; a.style.top = '1090px'; a.style.transform = 'rotate(10deg)';
}
function renderAt(t) {
  if (SPEC.capa) { stage.render(.5, poseCapa, { ghost: 0 }); capa(); return; }
  const [t0, set] = SHOTS[shotAt(t)]; stage.render(t, pose, { ghost: t - 1 / 45 < t0 ? 0 : .22, back: 1 / 45 }); overlay(t, set);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
