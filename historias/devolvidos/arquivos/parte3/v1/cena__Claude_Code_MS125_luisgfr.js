// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-171209-860c
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena Devolvidos parte 3
// Assunto            : Cena 3D PS2 da parte 3 da serie Devolvidos
// Origem             : iniciativa do Claude
// Motivo             : Ajustar enquadramentos que sairam ruins na revisao da folha de quadros
// Criado em          : 2026-12-18 16:49:57
// Ultima modificacao : 2026-12-18 17:12:09
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  CENA: "Devolvidos", parte 3. Na cozinha o Caio conta a regra (o orfanato soterrado, a zeladora, "meu filho");   ██
// ██  dez quartos apagam; a dona Cida bate na porta e pergunta pelo outro; a voz do Theo sobe pelo ralo da pia.       ██
// ██  Vem depois do STYLE KIT da skill ps2 (ferramentas\ps2_longo).                                                     ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const TL = SPEC.tl.linhas, END = SPEC.tl.total;
const SN = (n) => TL[n - 1].s, EN = (n) => TL[n - 1].e;
const WTN = (n, w, k = 0) => { const x = TL[n - 1].w.filter((o) => o.w.toLowerCase().includes(w))[k]; if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };

const stage = new Stage($('c')), scene = stage.scene;
const MOOD_IN = { sky: [.16, .15, .2], ground: [.09, .08, .1], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [.03, .03, .05], fogRange: [30, 120], fill: [.22, .21, .26] };
const MOOD_MALL = { sky: [.30, .30, .32], ground: [.16, .15, .15], key: [.1, .1, .1], keyDir: [0, 1, 0], fog: [.10, .11, .12], fogRange: [12, 60], fill: [.3, .3, .32] };
const MOOD_RUINA = { sky: [.3, .3, .3], ground: [.12, .12, .12], key: [.3, .3, .3], keyDir: [.3, 1, .4], fog: [.5, .5, .5], fogRange: [3, 16], fill: [.25, .25, .25] };
mood(MOOD_IN);

// ------------------------------------------------------------ cômodos: caixas com a luz assada (coordenadas locais)
function comodo(X, W, D, H, paredeT, chaoT, luzes, porta = null) {
  const g = group(scene, X, 0, 0), RL = { lamps: luzes }, a = W / 2, b = D / 2;
  new Build().quad([-a, 0, b], [a, 0, b], [a, 0, -b], [-a, 0, -b], Math.ceil(W * 1.5), Math.ceil(D * 1.5), [0, 0, W / 2, D / 2]).mesh(mat({ map: chaoT, baked: true }), g, RL);
  const w = new Build(), u = (L) => [0, 0, L / 2, H / 2], n = (L) => Math.ceil(L * 1.5);
  const frente = (x0, x1, y0, y1) => w.quad([x1, y0, b], [x0, y0, b], [x0, y1, b], [x1, y1, b], n(x1 - x0), 3, [x0 / 2, y0 / 2, x1 / 2, y1 / 2]);
  if (porta === null) frente(-a, a, 0, H); else { frente(-a, porta - .48, 0, H); frente(porta + .48, a, 0, H); frente(porta - .48, porta + .48, 2.1, H); }
  w.quad([-a, 0, -b], [a, 0, -b], [a, H, -b], [-a, H, -b], n(W), 3, u(W)).quad([-a, 0, b], [-a, 0, -b], [-a, H, -b], [-a, H, b], n(D), 3, u(D)).quad([a, 0, -b], [a, 0, b], [a, H, b], [a, H, -b], n(D), 3, u(D));
  w.mesh(mat({ map: paredeT, baked: true }), g, RL);
  new Build().ink('#d8d4cc').quad([-a, H, -b], [a, H, -b], [a, H, b], [-a, H, b], n(W), n(D)).mesh(mat({ baked: true }), g, RL);
  return { g, RL, X, L: luzes.map((l) => ({ ...l, p: [l.p[0] + X, l.p[1], l.p[2]] })) };
}
const papel = (base, risco) => tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, base); for (let x = 0; x < 256; x += 32) { rect(g, x, 0, 12, 256, risco); } speckle(g, 0, 0, 256, 256, 1800, .16, .08, 2); grime(g, 0, 0, 256, 256, 14, .12); });
const madeira = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#6a4a34'); for (let y = 0; y < 256; y += 32) { rect(g, 0, y, 256, 2, '#2a1a12'); for (let i = 0; i < 40; i++) rect(g, rnd() * 256, y + rnd() * 30, 20 + rnd() * 60, 1, 'rgba(30,15,8,.35)'); } speckle(g, 0, 0, 256, 256, 2000, .2, .1, 2); });
const piso = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#b8b2a8'); for (let i = 0; i <= 2; i++) { rect(g, i * 128, 0, 3, 256, '#6a645c'); rect(g, 0, i * 128, 256, 3, '#6a645c'); } speckle(g, 0, 0, 256, 256, 3000, .18, .12, 2); });
const ladrilho = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#d8d0b8'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) rect(g, i * 64, j * 64, 64, 64, '#5a6a5a'); speckle(g, 0, 0, 256, 256, 2500, .2, .1, 2); grime(g, 0, 0, 256, 256, 12, .15); });
const terraT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#4a3020'); for (let i = 0; i < 50; i++) blot(g, rnd() * 256, rnd() * 256, 8 + rnd() * 30, pick([0x2a1a10, 0x6a4a2a, 0x3a2416]), .5); speckle(g, 0, 0, 256, 256, 5000, .35, .12, 3); });
const concreto = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#8a8680'); speckle(g, 0, 0, 128, 128, 2500, .3, .15, 2); grime(g, 0, 0, 128, 128, 10, .3); });
const PANO = (cor) => mat({ map: CLOTH, tint: cor, baked: true });

// sala (x = 200): a porta do apartamento, o corredor verde do prédio lá fora
const SALA = comodo(200, 6, 6, 2.7, papel('#8a8a72', 'rgba(255,250,220,.08)'), madeira, [{ p: [-1.5, 2.3, -1], r: 5.5, c: [1, .72, .4] }, { p: [1.6, 2.0, 3.6], r: 4.2, c: [.45, .75, .5] }, { p: [2.4, 1.4, -2.4], r: 3.5, c: [.3, .36, .7] }], 1.6);
const folha = group(SALA.g, 1.14, 0, 3.05);
{ const s = SALA.g, RL = SALA.RL;
  const h = new Build(); h.quad([.4, 0, 6], [2.8, 0, 6], [2.8, 0, 3], [.4, 0, 3], 3, 4, [0, 0, 2, 3]).quad([.4, 0, 3], [.4, 0, 6], [.4, 2.6, 6], [.4, 2.6, 3], 4, 3, [0, 0, 3, 1.3]).quad([2.8, 0, 6], [2.8, 0, 3], [2.8, 2.6, 3], [2.8, 2.6, 6], 4, 3, [0, 0, 3, 1.3]).quad([.4, 0, 6], [2.8, 0, 6], [2.8, 2.6, 6], [.4, 2.6, 6], 3, 3, [0, 0, 1.2, 1.3]);
  h.mesh(mat({ map: papel('#7a8a78', 'rgba(0,0,0,.06)'), baked: true }), s, RL);
  new Build().ink('#e8fff0').box(.9, .05, .12, 1.6, 2.58, 4.6).mesh(mat({ unlit: true, glow: 1 }), s);
  new Build().ink('#4a3022').box(.08, 2.12, .1, 1.1, 1.06, 3).box(.08, 2.12, .1, 2.1, 1.06, 3).box(1.08, .1, .1, 1.6, 2.15, 3).mesh(mat({ map: madeira, baked: true }), s, RL);
  new Build().ink('#7a5a40').box(.9, 2.05, .05, .45, 1.03, 0).ink('#c8b070').box(.06, .06, .08, .8, 1.0, 0).ink('#101010').box(.025, .025, .07, .45, 1.55, 0).mesh(mat({ map: madeira }), folha);
  new Build().ink('#5a4a6a').box(2.3, .30, .9, -.6, .2, -2.5).box(2.3, .7, .24, -.6, .7, -2.85).box(.24, .55, .9, -1.75, .45, -2.5).box(.24, .55, .9, .55, .45, -2.5).mesh(PANO('#5a4a6a'), s, RL);
}

// quarto (x = 230): cama, criado-mudo
const QUARTO = comodo(230, 4, 4.5, 2.6, papel('#6a7a9a', 'rgba(255,255,255,.07)'), madeira, [{ p: [-.2, .8, -1.8], r: 2.8, c: [1, .6, .3] }, { p: [1.9, 1.8, -.8], r: 4, c: [.3, .38, .8] }, { p: [0, 2.4, 1.6], r: 3.4, c: [.5, .48, .6] }]);
const BED = { x: -1.1 }, QX = 230, BX = QX + BED.x;
{ const s = QUARTO.g, RL = QUARTO.RL;
  new Build().ink('#5a3a28').box(1.0, .3, 1.75, BED.x, .15, -1.33).box(1.0, .7, .08, BED.x, .35, -2.2).mesh(mat({ map: madeira, baked: true }), s, RL);
  new Build().ink('#e8e4dc').box(.92, .14, 1.65, BED.x, .37, -1.33).box(.55, .1, .3, BED.x, .49, -1.98).mesh(PANO('#e8e4dc'), s, RL);
  new Build().ink('#4a3022').box(.45, .55, .4, -.25, .28, -1.95).mesh(mat({ map: madeira, baked: true }), s, RL);
  new Build().box(.06, 1.6, 1.2, 1.96, 1.4, -.8).mesh(mat({ map: CLOTH, tint: '#3a3a6a', baked: true }), s, RL);
  new Build().ink('#9a7a5a').quad([-1.5, .006, .4], [.6, .006, .4], [.6, .006, -.6], [-1.5, .006, -.6], 3, 3).mesh(mat({ map: KNIT, baked: true }), s, RL);
}
const cobertor = group(scene, BX, .6, -.88);
new Build().ink('#3a5a9a').box(.96, .12, .9).mesh(mat({ map: KNIT, tint: '#4a6ab0' }), cobertor);
const abajur = group(scene, QX - .25, .56, -1.95);
new Build().ink('#c8a060').tube(.02, .02, .25, 8).ink('#f0d8a0').at(0, .3, 0).tube(.07, .12, .14, 12).mesh(mat({ unlit: true, glow: 1 }), abajur);

// cozinha (x = 320): mesa, geladeira, pia com o ralo; lâmpada fria pendurada
const KX = 320;
const COZ = comodo(KX, 4, 4, 2.6, papel('#9aa89a', 'rgba(255,255,255,.07)'), ladrilho, [{ p: [0, 2.2, -.15], r: 4.2, c: [.6, .78, .95] }, { p: [1.2, 1.4, -1.6], r: 2.2, c: [.4, .5, .6] }, { p: [-1.5, 1.6, 1.4], r: 2.6, c: [.25, .28, .4] }]);
const SINK = [KX + 1.1, .905, -1.62];
{ const s = COZ.g, RL = COZ.RL;
  new Build().ink('#6a4a34').box(1.2, .05, .8, 0, .76, -.15).box(.05, .74, .05, -.55, .37, -.5).box(.05, .74, .05, .55, .37, -.5).box(.05, .74, .05, -.55, .37, .2).box(.05, .74, .05, .55, .37, .2).mesh(mat({ map: madeira, baked: true }), s, RL);
  new Build().ink('#e8e8e4').box(.75, 1.8, .7, -1.55, .9, -1.5).ink('#a0a0a8').box(.04, .5, .04, -1.2, 1.25, -1.13).mesh(mat({ env: .25, baked: true }), s, RL);    // geladeira
  new Build().ink('#d8d0c0').box(2.8, .9, .6, .5, .45, -1.7).mesh(mat({ map: CLOTH, tint: '#c8c0b0', baked: true }), s, RL);                                        // balcão
  new Build().ink('#9aa0a8').box(.06, .3, .06, 1.1, 1.05, -1.9).box(.06, .04, .22, 1.1, 1.2, -1.8).mesh(mat({ env: .6, baked: true }), s, RL);                       // torneira
  new Build().ink('#2a2a2e').box(.05, .3, .05, 0, 2.45, -.15).mesh(mat({}), s);
  new Build().ink('#d8f0ff').box(.3, .1, .3, 0, 2.25, -.15).mesh(mat({ unlit: true, glow: 1.2 }), s);
}
const raloT = tex(256, 256, (g) => { shade(g, 0, 0, 256, 256, '#a8acb2', '#6a6e74'); g.fillStyle = '#4a4e54'; g.beginPath(); g.arc(128, 128, 58, 0, 6.3); g.fill(); g.fillStyle = '#050304';
  for (let r = 16; r <= 48; r += 16) for (let i = 0; i < 6 + r / 4; i++) { const a = i / (6 + r / 4) * 6.283; g.beginPath(); g.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 5, 2.5, a, 0, 6.3); g.fill(); }
  blot(g, 128, 128, 10, 0x000000, 1); grime(g, 0, 0, 256, 256, 8, .25); blot(g, 150, 150, 20, 0x3a2414, .45); }, { mip: false });
new Build().quad([-.3, 0, .21], [.3, 0, .21], [.3, 0, -.21], [-.3, 0, -.21]).mesh(mat({ map: raloT, env: .3 }), group(scene, ...SINK));

// shopping (x = 0): de dia, vazio
const MALL_L = []; for (let z = 6; z > -48; z -= 9) { MALL_L.push({ p: [-3, 6.6, z], r: 11, c: [.95, .95, .9] }); MALL_L.push({ p: [3, 6.6, z - 4.5], r: 11, c: [.95, .95, .9] }); }
const mall = group(scene, 0, 0, 0), ML = { lamps: MALL_L };
stage.dry.push(new Build().quad([-6, 0, 10], [6, 0, 10], [6, 0, -50], [-6, 0, -50], 10, 40).mesh(wetMat(stage, piso, { metres: 3, wet: .55 }), mall, { lamps: MALL_L, amb: .9 }));
new Build().ink('#2a2a30').quad([-6, 7, -50], [6, 7, -50], [6, 7, 10], [-6, 7, 10], 8, 30).mesh(mat({ baked: true }), mall, ML);
{ const nomes = [['BRINQUEDOS', '#c04040'], ['CALÇADOS', '#3a6a9a'], ['CAFÉ', '#7a5a3a'], ['CINEMA', '#5a3a7a'], ['SORVETES', '#3a8a7a'], ['ÓTICA', '#6a6a3a'], ['PERFUMES', '#8a3a6a'], ['ELETRO', '#3a4a8a']];
  nomes.forEach(([nome, cor], i) => { const lado = i % 2 ? 1 : -1, z = 4 - (i >> 1) * 12 - (i % 2) * 6, T = shopTex(nome, i % 3 ? 'shutter' : 'glass', cor, '#ffe0b0', '#ffffff');
    const x = lado * 5.98; new Build().quad(lado < 0 ? [x, 0, z] : [x, 0, z - 9], lado < 0 ? [x, 0, z - 9] : [x, 0, z], lado < 0 ? [x, 5, z - 9] : [x, 5, z], lado < 0 ? [x, 5, z] : [x, 5, z - 9], 4, 3).mesh(mat({ map: T, baked: true }), mall, ML);
    new Build().ink('#3a3a42').quad(lado < 0 ? [x, 5, z] : [x, 5, z - 9], lado < 0 ? [x, 5, z - 9] : [x, 5, z], lado < 0 ? [x, 7, z - 9] : [x, 7, z], lado < 0 ? [x, 7, z] : [x, 7, z - 9], 4, 1).mesh(mat({ baked: true }), mall, ML); }); }
const MALL_LUZ = MALL_L.map((l) => [l.p[0], 6.9, l.p[2]]);

// escombros (x = 380): o orfanato que desabou em 94, em preto e branco
const RX = 380, RUINA_L = [{ p: [RX + 2, 5, 0], r: 14, c: [.9, .9, .9] }, { p: [RX - 3, 3, -6], r: 10, c: [.6, .6, .6] }];
{ const g = group(scene, RX, 0, 0), RL = { lamps: [{ p: [2, 5, 0], r: 14, c: [.9, .9, .9] }, { p: [-3, 3, -6], r: 10, c: [.6, .6, .6] }] };
  new Build().quad([-12, 0, 8], [12, 0, 8], [12, 0, -20], [-12, 0, -20], 12, 14, [0, 0, 6, 7]).mesh(mat({ map: terraT, baked: true }), g, RL);
  const b = new Build();
  for (let i = 0; i < 46; i++) { const x = rr(-7, 7), z = rr(-14, 2), w = rr(.4, 2.2), h = rr(.15, .8), d = rr(.4, 1.6); b.at(x, h * .4, z, rr(-.5, .5), rr(0, 3), rr(-.4, .4)).box(w, h, d); }
  for (let i = 0; i < 9; i++) { const x = rr(-6, 6), z = rr(-12, -2); b.at(x, 0, z, rr(-.3, .3), 0, rr(-.6, .6)).box(.25, rr(1.5, 3.2), .25, 0, 1.1, 0); }
  b.at(-3, 0, -9, 0, .2, .15).box(5, 2.6, .3, 0, 1.3, 0).at(3.5, 0, -11, 0, -.3, -.2).box(3.5, 1.8, .3, 0, .9, 0);
  b.mesh(mat({ map: concreto, baked: true }), g, RL);
  const cama = new Build().ink('#8a8a8a'); for (const [x, z, r] of [[-1.5, -4, .4], [1.2, -6, -.3], [-.4, -8, 1.2]]) cama.at(x, .15, z, .25, r, .1).box(.9, .12, 1.7).box(.05, .5, .05, -.42, -.2, -.8).box(.05, .5, .05, .42, -.2, .8);
  cama.mesh(mat({ baked: true }), g, RL);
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
const MENINO = { skin: '#e2b08a', hair: '#3a2618' };
const LISTRA = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#d8b040'); for (let y = 0; y < 128; y += 32) rect(g, 0, y, 128, 12, '#3a5a8a'); speckle(g, 0, 0, 128, 128, 600, .15, .1, 2); });
const crianca = () => { const p = person({ ...MENINO, style: 'short', top: '#ffffff', topTex: LISTRA, pants: '#3a4a6a', shoes: '#e8e4dc', head: 1.7, build: .85, lift: .2, moods: ['calm'] }, scene); p.g.scale.setScalar(.6); return p; };
const theo = crianca(), caio = crianca();
for (const p of [theo, caio]) { const H = p.H; new Build().at(0, .66 * H, -.06 * H).ball(.53 * H, .36 * H, .52 * H, 12, 6).at(0, .5 * H, -.3 * H).box(.9 * H, .5 * H, .3 * H).at(0, .86 * H, .36 * H, .3).box(.7 * H, .14 * H, .2 * H).mesh(mat({ map: CLOTH, tint: MENINO.hair, glow: .12 }), p.head, { crease: 60 }); }
function rostoMenino(o) {
  const T = faceTex({ ...MENINO, mood: 'calm' }), g = T.image.getContext('2d'), M = 256;
  for (const s of [-1, 1]) {
    const x = M + s * 31;
    if (o.olhos === 'dorme') { g.fillStyle = MENINO.skin; g.beginPath(); g.ellipse(x, 121, 20, 15, 0, 0, 6.3); g.fill(); g.strokeStyle = '#3a2018'; g.lineWidth = 3; g.beginPath(); g.arc(x, 116, 13, .5, Math.PI - .5); g.stroke(); continue; }
    g.fillStyle = '#f2eadc'; g.beginPath(); g.ellipse(x, 121, 15, 12, 0, 0, 6.3); g.fill();
    g.fillStyle = '#4a2a18'; g.beginPath(); g.arc(x, 121, 8, 0, 6.3); g.fill(); g.fillStyle = '#080406'; g.beginPath(); g.arc(x, 121, 4, 0, 6.3); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 3, 118, 2.2, 0, 6.3); g.fill();
    if (o.chora) { blot(g, x, 132, 12, 0xff8080, .3); g.fillStyle = 'rgba(200,230,255,.85)'; g.fillRect(x + s * 6, 132, 4, 50); blot(g, x + s * 8, 186, 5, 0xd0e8ff, .9); }
  }
  if (o.canto) { blot(g, M + 30, 212, 14, 0x3a2414, .85); g.fillStyle = 'rgba(52,32,18,.9)'; g.fillRect(M + 30, 214, 4, 22); }
  if (o.triste) { g.fillStyle = MENINO.skin; g.beginPath(); g.ellipse(M, 206, 40, 20, 0, 0, 6.3); g.fill(); g.strokeStyle = '#6a2a2a'; g.lineWidth = 4; g.beginPath(); g.moveTo(M - 22, 212); g.quadraticCurveTo(M, 198, M + 22, 212); g.stroke(); }
  T.needsUpdate = true; return T;
}
const ROSTO = { caio: rostoMenino({ canto: true, triste: true }), chora: rostoMenino({ chora: true, canto: true, triste: true }), dorme: rostoMenino({ olhos: 'dorme' }) };
const caioM = faceMat(caio), theoM = faceMat(theo);
const barroM = mat({ map: terraT, tint: '#c89a70', glow: .12 });
const MAOS = [...Array(22)].map((_, i) => {
  const a = i / 22 * 6.283 + rr(-.2, .2), r = rr(.75, 1.25), x = BX + .3 + Math.cos(a) * r * .8, z = .3 + Math.sin(a) * r * .6;
  const g = group(scene, x, 0, z), m = group(g); g.rotation.y = rr(0, 6.28);
  new Build().box(.06, .38, .06, 0, .19, 0).box(.09, .08, .04, 0, .41, 0).at(0, .45, 0, 0, 0, 0).box(.015, .09, .015, -.03, .04, 0).box(.015, .1, .015, -.01, .05, 0).box(.015, .1, .015, .01, .05, 0).box(.015, .09, .015, .03, .04, 0).box(.02, .06, .02, -.05, -.0, 0).mesh(barroM, m);
  return { g, m, x, z, t0: rr(0, .5), w: rr(0, 6) };
});
// dona Cida
const CIDA = { skin: '#c89070', hair: '#dcd8e0', old: true };
const cida = person({ ...CIDA, style: 'bun', top: '#6a4a5a', topTex: KNIT, pants: '#3a3040', head: 1.5, build: 1.12, lift: .2, moods: ['smug'] }, scene);
const cidaFace = (olhos) => { const T = faceTex({ ...CIDA, mood: 'smug' }), g = T.image.getContext('2d'), M = 256;
  g.fillStyle = CIDA.skin; g.beginPath(); g.ellipse(M, 206, 52, 26, 0, 0, 6.3); g.fill();
  g.fillStyle = '#2a0a10'; g.beginPath(); g.moveTo(M - 66, 186); g.quadraticCurveTo(M, 258, M + 66, 186); g.quadraticCurveTo(M, 216, M - 66, 186); g.fill();
  g.fillStyle = '#e6d8b0'; g.beginPath(); g.moveTo(M - 54, 193); g.quadraticCurveTo(M, 234, M + 54, 193); g.quadraticCurveTo(M, 212, M - 54, 193); g.fill();
  if (olhos === 'fecha') for (const s of [-1, 1]) { g.fillStyle = CIDA.skin; g.beginPath(); g.ellipse(M + s * 31, 121, 22, 16, 0, 0, 6.3); g.fill(); g.strokeStyle = '#3a2018'; g.lineWidth = 3; g.beginPath(); g.arc(M + s * 31, 114, 14, .5, Math.PI - .5); g.stroke(); }
  T.needsUpdate = true; return T; };
const CIDA_ABRE = cidaFace(), CIDA_FECHA = cidaFace('fecha'), cidaM = faceMat(cida);
const panela = group(scene);
new Build().ink('#9a9aa6').tube(.16, .16, .18, 14).ink('#3a2a20').at(0, .17, 0).tube(.15, .15, .005, 14).ink('#2a2a30').box(.42, .03, .04, 0, .15, 0).mesh(mat({ env: .6 }), panela);
// a zeladora: silhueta de avental entre os escombros
const zel = person({ skin: '#8a7a70', hair: '#202020', style: 'bun', top: '#2a2a2a', pants: '#2a2a2a', shoes: '#101010', head: 1.3, build: .9, lift: .2, moods: ['calm'] }, scene);
zel.g.scale.setScalar(1.12);
new Build().ink('#d8d8d0').box(.42 * zel.H, 1.1 * zel.H, .04 * zel.H, 0, -.25 * zel.H, .3 * zel.H).mesh(mat({ map: CLOTH }), zel.torso);
const air = new Sprites(300, scene);

// ------------------------------------------------------------ poses (tudo a partir de t)
const v1 = new V3();
const lado = (p, x, z, ry, y = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
const reachW = (p, sd, x, y, z, pole) => { p.g.updateMatrixWorld(true); const a = new V3(x, y, z); p.torso.worldToLocal(a); p.reach(sd, a.x, a.y, a.z, pole); };
const T_DEZ = SN(12) - .1, DZ = (EN(14) + .05 - T_DEZ) / 10;
const T_BATE = WTN(15, 'bateu') - .05, T_ABRE = SN(18) - .1, T_FECHA = WTN(25, 'fechou') - .1, T_FIM = WTN(28, 'nome') + .25;
function poseTudo(t) {
  for (const p of [helena, theo, caio, cida, zel]) p.g.visible = false; panela.visible = false; for (const h of MAOS) h.g.visible = false;
  cobertor.visible = true; cobertor.position.set(BX, .6, -.88);
  // a porta: fechada; a Helena abre para a Cida; fecha na fala 25
  folha.rotation.y = t < T_ABRE ? 0 : t < T_FECHA ? -1.9 : -1.9 * (1 - smooth(T_FECHA, T_FECHA + .5, t));
  // recapitulação: o Theo arrastado, as mãos de barro
  if (t < SN(2) - .1) {
    theo.g.visible = true; const k = smooth(.2, 2.8, t); theo.g.position.set(BX + .4 - .2 * k, .12, .55 - .6 * k); theo.g.rotation.set(-Math.PI / 2, 0, 0); POSE.idle(theo, 0); theoM.uniforms.map.value = ROSTO.dorme;
    for (const s of ['L', 'R']) theo.arm[s].sh.rotation.set(0, 0, theo.arm[s].s * .9);
    for (const h of MAOS) { h.g.visible = true; h.m.position.y = lerp(-.5, -.02, smooth(h.t0, h.t0 + .6, t)); h.m.rotation.set(.25 * Math.sin(t * 5 + h.w), 0, .3 * Math.sin(t * 3.7 + h.w)); }
    cobertor.position.set(BX + .3, .55, -.7);
  }
  if (t >= SN(2) - .1 && t < SN(3) - .1) { caio.g.visible = true; lado(caio, QX + .45, -.95, -Math.PI / 2 - .2); POSE.idle(caio, t * .4); caio.head.rotation.set(-.1, 0, 0); caioM.uniforms.map.value = ROSTO.chora; }
  // cozinha: os dois na mesa
  const naMesa = (t >= SN(3) - .1 && t < SN(5) - .1) || (t >= WTN(7, 'que') - .1 && t < SN(12) - .1);
  if (naMesa) {
    helena.g.visible = caio.g.visible = true; lado(helena, KX - .2, -.8, 0, -.42); helena.setMood(t < SN(5) ? 'focus' : 'shock'); POSE.idle(helena, t * .5); helena.head.rotation.set(0, 0, 0);
    reachW(helena, 'R', KX - .05, .82, -.35, [-.5, -.8, 0]); reachW(helena, 'L', KX - .35, .82, -.38, [.5, -.8, 0]);
    lado(caio, KX + .15, .48, Math.PI, -.12); POSE.idle(caio, t * .3); caio.head.rotation.set(.05, 0, 0); caioM.uniforms.map.value = ROSTO.caio;
    if (t >= SN(9) - .1 && t < SN(10) - .1) { const r = caio.head.localToWorld(new V3(caio.H * .18, caio.H * .2, caio.H * .5)); reachW(caio, 'R', r.x, r.y - .02 * Math.sin(t * 9), r.z, [-.6, -.3, .2]); }
  }
  // escombros: a zeladora entre as camas quebradas
  if (t >= SN(6) - .1 && t < WTN(7, 'que') - .1) { zel.g.visible = true; lado(zel, RX + .4, -7.5, -.1); POSE.idle(zel, 0); zel.head.rotation.set(.1, 0, 0); for (const s of ['L', 'R']) zel.arm[s].sh.rotation.set(0, 0, zel.arm[s].s * .06); }
  // os dez quartos: uma criança dormindo em cada
  if (t >= T_DEZ && t < SN(15) - .1) { theo.g.visible = true; theo.g.position.set(BX, .53, -.55); theo.g.rotation.set(-Math.PI / 2, 0, 0); POSE.idle(theo, 0); theo.head.rotation.set(0, .3 * Math.sin(Math.floor((t - T_DEZ) / DZ) * 2.4), 0); theoM.uniforms.map.value = ROSTO.dorme; for (const s of ['L', 'R']) theo.arm[s].sh.rotation.set(0, 0, theo.arm[s].s * .1); }
  // a porta: batida, olho mágico, a Cida na soleira
  if (t >= SN(15) - .1 && t < SN(17) - .1) {
    helena.g.visible = true; lado(helena, 200.7, 1.2, .35); helena.setMood('shock'); POSE.idle(helena, t); helena.head.rotation.set(0, 0, 0);
    cida.g.visible = panela.visible = true; lado(cida, 201.6, 3.75, Math.PI); POSE.idle(cida, t * .4); cida.head.rotation.set(0, 0, .08); cidaM.uniforms.map.value = CIDA_ABRE;
  }
  if (t >= SN(17) - .1 && t < SN(18) - .1) { caio.g.visible = true; lado(caio, KX - 1.02, -1.35, Math.PI / 2 + .4, -.22); POSE.idle(caio, t * 2); caio.head.rotation.set(0, -.5, 0); caioM.uniforms.map.value = ROSTO.chora;
    for (const s of ['L', 'R']) caio.arm[s].sh.rotation.set(-1.1, 0, caio.arm[s].s * .3); }
  if (t >= SN(18) - .1 && t < WTN(25, 'ouviu') - .1) {
    cida.g.visible = panela.visible = true; lado(cida, 201.6, 3.45, Math.PI); POSE.idle(cida, t * .4);
    const cheira = t >= SN(20) - .1 && t < SN(21) - .1; cida.head.rotation.set(cheira ? -.3 - .05 * Math.sin(t * 6) : -.04, cheira ? .15 * Math.sin(t * 2) : 0, .1); cidaM.uniforms.map.value = cheira ? CIDA_FECHA : CIDA_ABRE;
    if (t >= T_FECHA) cida.g.visible = panela.visible = false;
    helena.g.visible = true; lado(helena, 201.15, 2.1, .25); helena.setMood('shock'); POSE.idle(helena, t); helena.head.rotation.set(0, 0, 0);
    if (t >= T_FECHA) { lado(helena, 201.3, 2.3, .4); reachW(helena, 'R', 201.85, 1.0, 3.05, [-.5, -.8, 0]); }
  }
  if (cida.g.visible) { cida.g.updateMatrixWorld(true); const p = cida.g.position; panela.position.set(p.x, .95, p.z - .4); for (const [sd, dx] of [['L', -.2], ['R', .2]]) reachW(cida, sd, p.x + dx, 1.08, p.z - .4, [0, -1, .3]); }
  // a pia: a Helena escuta o ralo
  if (t >= WTN(25, 'ouviu') - .1) { helena.g.visible = true; lado(helena, SINK[0] - .25, -.85, Math.PI + .25); helena.setMood('shock'); POSE.idle(helena, t * .5); helena.head.rotation.set(.5, 0, 0); helena.torso.rotation.set(.25, 0, 0); }
}

// ------------------------------------------------------------ câmera e planos
const C = stage.cam;
function cam(px, py, pz, lx, ly, lz, fov = 45, roll = 0) { C.position.set(px, py, pz); C.up.set(0, 1, 0); C.lookAt(lx, ly, lz); if (roll) C.rotateZ(roll); C.fov = fov; }
const rosto = (p) => { const v = p.head.getWorldPosition(new V3()), s = p.g.scale.y; v.y += p.H * .5 * s; return v; };
function frente(p, d, side = 0, dy = 0, fov = 40, roll = 0) { const r = rosto(p), a = p.g.rotation.y + p.head.rotation.y, fx = Math.sin(a), fz = Math.cos(a); cam(r.x + fx * d + fz * side, r.y + dy, r.z + fz * d - fx * side, r.x, r.y, r.z, fov, roll); }
const DEZ_CAM = [[1.3, 1.5, .9, -.1], [-.2, 1.1, .8, .2], [.9, .9, -.2, 0], [.4, 1.8, .3, 0], [1.6, 1.0, -.5, .1], [-.3, 1.4, 1.2, -.15], [.7, .75, .6, 0], [1.2, 2.0, 1.4, .1], [.2, .95, .4, -.1], [.6, 1.3, .7, 0]];
const SHOTS = [
  [0, 'quarto', (t, u) => cam(QX + .3, 1.2 - .1 * u, 1.6, BX + .3, .15, .1, 50)],                                                  // arrastado para baixo da cama
  [SN(2) - .1, 'quarto', (t, u) => frente(caio, .55 - .05 * u, .04, -.02, 40)],                                                  // não diga meu filho
  [SN(3) - .1, 'coz', (t, u) => cam(KX + 1.7, 1.9 - .1 * u, 1.7, KX, .8, -.2, 50)],                                              // sentaram na cozinha
  [SN(4) - .1, 'coz', (t, u) => frente(helena, .62 - .05 * u, -.05, 0, 40)],                                                     // explica. agora.
  [SN(5) - .1, 'mall', (t, u) => cam(0, 1.7, 6 - 1.2 * u, 0, 1.4, -30, 50)],                                                     // embaixo do shopping
  [SN(6) - .1, 'ruina', (t, u) => cam(RX - 1.5 + .6 * u, 2.4, 3.5, RX, .6, -6, 52)],                                            // desabou em 94
  [SN(7) - .1, 'ruina', (t, u) => cam(RX + 1.3, 1.3, -2 - 1.2 * u, RX + .4, 1.6, -7.5, 40)],                                     // ficou uma zeladora
  [WTN(7, 'que') - .1, 'coz', (t, u) => frente(caio, .6, .05, -.02, 40)],                                                        // que não deixa ninguém
  [SN(8) - .1, 'coz', (t, u) => frente(caio, .55 - .06 * Math.min(u, 1.5), -.04, -.02, 38)],                                                     // leva uma criança
  [SN(9) - .1, 'coz', (t, u) => frente(caio, .46, .02, -.04, 36)],                                                               // como eu
  [SN(10) - .1, 'coz', (t, u) => { const r = rosto(caio); cam(KX - .8, 1.35, -1.45, r.x, r.y - .05, r.z, 40); }],             // a regra
  [SN(11) - .1, 'coz', (t, u) => frente(caio, .45 - .08 * u, 0, -.02, 38)],                                                      // o verdadeiro apaga
  ...DEZ_CAM.map(([dx, y, dz, roll], k) => [T_DEZ + k * DZ, 'dez', (t, u) => cam(BX + dx * .8, y, -1.05 + dz * .7, BX, .58, -1.45, 44 - 3 * u, roll)]),
  [SN(15) - .1, 'sala', (t, u) => cam(202.2, 1.5, -.2 - .2 * u, 201.6, 1.1, 3.05, 50)],                                       // bateu na porta
  [SN(16) - .1, 'olho', (t, u) => { const r = rosto(cida); cam(201.6, 1.55, 3.12, r.x, r.y - .05, r.z, 100); }],                // olho mágico
  [SN(17) - .1, 'coz', (t, u) => { const r = rosto(caio); cam(r.x + .75, r.y + .15, r.z + .45, r.x, r.y - .05, r.z, 44); }],   // atrás da geladeira
  [SN(18) - .1, 'sala', (t, u) => cam(202.3, 1.45, .7, 201.6, 1.3, 3.4, 46)],                                                    // posso entrar
  [SN(19) - .1, 'sala', (t, u) => frente(cida, 1.0 - .2 * u, .05, -.05, 42)],                                                    // parada na porta
  [SN(20) - .1, 'sala', (t, u) => frente(cida, .72 - .12 * Math.min(u, 1.5), 0, -.02, 38)],                                                       // cheirou o ar
  [SN(21) - .1, 'sala', (t, u) => frente(cida, .58 - .04 * u, 0, -.03, 38)],                                                     // cadê o outro
  [SN(22) - .1, 'sala', (t, u) => frente(helena, .6, .08, 0, 40)],                                                               // que outro
  [SN(23) - .1, 'sala', (t, u) => frente(cida, .5 - .03 * u, 0, -.03, 36)],                                                     // o que dorme na sua cama
  [SN(24) - .1, 'sala', (t, u) => frente(helena, .62 - .05 * Math.min(u, 1.5), -.05, 0, 38)],                                                   // ninguém contou
  [SN(25) - .1, 'sala', (t, u) => cam(200.9, 1.35, 1.2, 201.6, 1.1, 3.05, 46)],                                                 // fechou a porta
  [WTN(25, 'ouviu') - .1, 'coz', (t, u) => cam(SINK[0] - 1.3, 1.6, .6, SINK[0], 1.0, SINK[2], 46)],                             // ouviu a voz
  [SN(26) - .1, 'coz', (t, u) => cam(SINK[0] + .05, 1.6 - .35 * u, SINK[2] + .3, SINK[0], SINK[1], SINK[2], 44)],               // o ralo da pia
  [SN(27) - .1, 'coz', (t, u) => cam(SINK[0] + .02, 1.15 - .1 * u, SINK[2] + .08, SINK[0], SINK[1], SINK[2], 40 - 6 * u)],
  [SN(28) - .1, 'coz', (t, u) => cam(SINK[0] + .01, 1.0 - .03 * u, SINK[2] + .03, SINK[0], SINK[1], SINK[2], 30 - 6 * u)],
];
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; return i; };
const SET = { mall: [0, MOOD_MALL, MALL_L], sala: [200, MOOD_IN, SALA.L], olho: [200, MOOD_IN, SALA.L], quarto: [230, MOOD_IN, QUARTO.L], dez: [230, MOOD_IN, QUARTO.L], coz: [KX, MOOD_IN, COZ.L], ruina: [RX, MOOD_RUINA, RUINA_L] };

// ------------------------------------------------------------ camada Reels
const FALA = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 18, 21, 22, 23, 27, 28];
const KEY = /^(theo|cama|menino|filho|helena|cozinha|explica|agora|shopping|orfanato|desabou|noventa|quatro|crianças|zeladora|ninguém|sozinho|leva|criança|barro|eu|regra|mãe|verdadeiro|apaga|dez|casas|mães|disseram|apagar|bateu|porta|cida|panela|sopa|caio|geladeira|entrar|velha|cheirou|devagar|outro|dorme|nunca|meninos|fechou|voz|ralo|pia|corredor|camas|nome)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|das|dos|que|pro|pra|se|um|uma|em|na|no|nas|nos|por|não|às|só|é|com|para|ele|ela|mas|me|meu|seu|já|tô)$/i;
const SEM_LEGENDA = (n) => n === 10 || n === 11;
const CH = [];
TL.forEach((L) => {
  if (SEM_LEGENDA(L.n)) return;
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
const T_MEU = WTN(10, 'meu'), T_APAGA = WTN(11, 'verdadeiro');
const BIG = [
  { t: WTN(3, 'cozinha'), e: EN(3) + .3, txt: 'A REGRA', stamp: true },
  { t: WTN(6, 'noventa'), e: EN(6) + .3, txt: '1994', red: true },
  { t: WTN(9, 'eu'), e: EN(9) + .35, txt: 'COMO EU', stamp: true },
  { t: WTN(10, 'regra'), e: T_MEU, txt: 'A REGRA', sub: 'É UMA SÓ' },
  { t: T_MEU, e: EN(11) + .45, txt: 'MEU FILHO', red: true, apaga: true },
  { t: WTN(13, 'dez'), e: EN(13) + .2, txt: 'DEZ', stamp: true },
  { t: WTN(24, 'meninos'), e: EN(24) + .45, txt: 'NINGUÉM CONTOU', stamp: true },
  { t: WTN(28, 'nome'), e: END + 1, txt: 'SEU NOME', red: true },
];
const PUNCH = [.2, WTN(1, 'arrastado'), WTN(2, 'filho'), WTN(3, 'cozinha'), WTN(4, 'agora'), WTN(5, 'orfanato'), WTN(6, 'desabou'), WTN(6, 'noventa'), WTN(7, 'zeladora'), WTN(8, 'barro'), WTN(9, 'eu'), T_MEU, T_APAGA,
  WTN(12, 'dez'), WTN(13, 'dez'), WTN(14, 'apagar'), T_BATE, WTN(16, 'cida'), WTN(17, 'escondeu'), WTN(18, 'entrar'), WTN(20, 'cheirou'), WTN(21, 'outro'), WTN(23, 'cama'), WTN(24, 'meninos'), WTN(25, 'fechou'), WTN(26, 'ralo'), WTN(27, 'mãe'), WTN(28, 'nome')];
const FLASH = [WTN(6, 'noventa'), WTN(9, 'eu'), T_APAGA, WTN(13, 'dez'), WTN(21, 'outro'), WTN(28, 'nome')];
const FADES = [[EN(14) + .05, EN(14) + .15, SN(15) - .35, SN(15) - .1, 1], [T_FIM, T_FIM + .05, END, END + 1, 1]];
const CTA = EN(28) + .6;
const since = (t, list) => { let best = 1e9; for (const p of list) if (t >= p && t - p < best) best = t - p; return best; };
const kick = (t) => { const d = since(t, PUNCH); return d < 1.2 ? Math.exp(-d * 6) : 0; };
const capEl = $('cap'), bigEl = $('big'), topEl = $('top'), flashEl = $('flash'), fadeEl = $('fade'), ctaEl = $('cta'), parteEl = $('parte'), camEl = $('camui'), canvas = $('c');
const luzDez = (t) => { const k = Math.floor((t - T_DEZ) / DZ), f = (t - T_DEZ) / DZ - k; return [k, f < .7 ? 1.5 : f < .82 ? .1 + 1.4 * (.5 + .5 * Math.sin(f * 90)) * (1 - (f - .7) / .12) : .08]; };
function overlay(t, set) {
  const ci = CH.findIndex((c) => t >= c.t && t < c.e);
  capEl.innerHTML = ci >= 0 ? CH[ci].html : ''; capEl.style.visibility = ci >= 0 ? 'visible' : 'hidden'; capEl.className = 'stroke' + (ci >= 0 && ehFala(CH[ci]) ? ' outra' : '');
  if (ci >= 0) capEl.style.transform = `scale(${1 + .22 * Math.exp(-(t - CH[ci].t) * 16)})`;
  const B = BIG.find((b) => t >= b.t && t < b.e);
  bigEl.style.visibility = B && t < CTA ? 'visible' : 'hidden';
  if (B) { const d = t - B.t; let txt = B.txt;
    if (B.apaga && t >= T_APAGA) { const n = Math.max(0, B.txt.length - Math.floor((t - T_APAGA) / ((EN(11) - T_APAGA) / B.txt.length))); txt = B.txt.slice(0, n) + `<span style="opacity:.12">${B.txt.slice(n)}</span>`; }
    bigEl.className = 'stroke' + (B.stamp ? ' stamp' : ''); bigEl.style.color = B.red ? '#ff3b2a' : ''; bigEl.innerHTML = txt + (B.sub ? `<small>${B.sub}</small>` : ''); bigEl.style.fontSize = `${Math.min(180, Math.floor((B.stamp ? 1000 : 1300) / B.txt.length))}px`; bigEl.style.transform = `scale(${1 + .6 * Math.exp(-d * 14)}) rotate(${B.stamp ? -6 : 0}deg)`; bigEl.style.opacity = Math.min(1, d * 12); }
  topEl.style.visibility = 'hidden';
  parteEl.style.visibility = t < SN(3) - .1 ? 'visible' : 'hidden';
  camEl.style.visibility = 'hidden';
  canvas.style.clipPath = set === 'olho' ? 'circle(36% at 50% 46%)' : '';
  if (set === 'ruina') canvas.style.filter = 'grayscale(1) contrast(1.35) brightness(1.05)';
  else if (set === 'dez') { const [k, luz] = luzDez(t); canvas.style.filter = `hue-rotate(${k * 36}deg) brightness(${luz.toFixed(3)})`; }
  else if (set === 'olho') canvas.style.filter = 'contrast(1.15) saturate(.8)';
  else canvas.style.filter = '';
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
  lampsNear(L, set === 'mall' ? 0 : X, 0);
  if (set === 'quarto' || set === 'dez') { flashLight(1, QX - .25, .8, -1.6, 2.6, .8, .45, .22); flashLight(2, QX + .8, 2.2, .4, 4.5, .35, .38, .55); }
  if (set === 'coz') { flashLight(1, KX, 2.0, -.15, 3.6, .55, .7, .85); flashLight(2, KX + 1.5, 1.6, 1.2, 3, .3, .35, .45); }
  if (set === 'sala' || set === 'olho') { flashLight(1, 201.6, 2.2, 4.4, 3.2, .4, .7, .45); flashLight(2, 201.2, 1.8, 1.2, 3.4, .7, .55, .35); }
  plano(t, t - t0);
  const k = kick(t) + (t >= T_BATE && t < T_BATE + .9 ? .8 * Math.exp(-((t - T_BATE) % .3) * 12) : 0); C.fov *= 1 - .13 * Math.min(k, 1.2); C.rotateZ(.02 * k * Math.sin(t * 50)); C.updateProjectionMatrix();
  air.begin();
  if (set === 'mall') for (const [x, y, z] of MALL_LUZ) air.put(1, x, y, z, 2.2, .9, .9, .8, .35, { add: 1 });
  if (set === 'ruina') for (let i = 0; i < 40; i++) { const a = mod(t * .08 + i / 40, 1); air.put(0, RX + 8 * Math.sin(i * 7.1), .3 + a * 3, -2 - 10 * mod(i * .37, 1), 1.6, .7, .7, .7, .25 * Math.sin(a * Math.PI)); }
  if (panela.visible) { panela.getWorldPosition(v1); for (let i = 0; i < 8; i++) { const a = mod(t * .6 + i / 8, 1); air.put(0, v1.x + .08 * Math.sin(i * 2.1 + t), v1.y + .2 + a * .6, v1.z, .25 + a * .35, .9, .9, .9, .35 * (1 - a)); } }
  if (set === 'quarto' && t < SN(2)) for (let i = 0; i < 24; i++) { const h = MAOS[i % MAOS.length], a = mod(t * .9 + i / 24, 1); air.put(3, h.x + .05 * Math.sin(i), .02 + a * .3, h.z + .05 * Math.cos(i), .04, .3, .2, .1, .8 * (1 - a)); }
  if (set === 'coz' && t >= SN(26) - .1) air.put(1, SINK[0], SINK[1] + .01, SINK[2], .12, .2, .05, .05, .2 + .15 * Math.sin(t * 7), { add: 1 });
  air.end();
}
// capas: A = o Caio chorando com terra no canto da boca; B = a Cida na porta, de olhos fechados, cheirando o ar
const CAPAS = { A: ['SE A MÃE DISSER', 'MEU FILHO', 'o verdadeiro <span class="red">APAGA</span>'], B: ['ELA SABIA', 'DO OUTRO', 'MENINO. <span class="red">NINGUÉM CONTOU</span>'] };
function poseCapa() {
  mood(MOOD_IN); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  poseTudo(SPEC.capa === 'A' ? SN(9) - .05 : SN(20) + .4);
  if (SPEC.capa === 'A') { caioM.uniforms.map.value = ROSTO.chora; lampsNear(COZ.L, KX, 0); const r = rosto(caio); flashLight(0, r.x, r.y - .3, r.z - .5, 2, 1.4, .8, .45); cam(r.x + .02, r.y - .055, r.z - .62, r.x + .02, r.y - .005, r.z, 40); }
  else { lampsNear(SALA.L, 200, 0); const r = rosto(cida); flashLight(0, r.x, r.y - .4, r.z - .5, 2, 1.3, .8, .45); cam(r.x + .02, r.y - .05, r.z - .7, r.x, r.y + .01, r.z, 40); }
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
