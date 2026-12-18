// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-164332-1f11
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena Devolvidos parte 1
// Assunto            : Cena 3D PS2 da parte 1 da serie Devolvidos (shopping, casa, quarto, banheiro, corredor e camera noturna)
// Origem             : iniciativa do Claude
// Motivo             : Corrigir os planos do banho e da vizinha que sairam ruins no render e enquadrar a capa
// Criado em          : 2026-12-18 16:12:05
// Ultima modificacao : 2026-12-18 16:43:32
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  CENA: "Devolvidos", parte 1. O Theo some 40 minutos no shopping e volta com terra na boca; o cachorro rosna, a    ██
// ██  água do banho fica marrom, a dona Cida sabe de tudo; às 3h ele está no corredor e, na câmera, dormindo na cama.  ██
// ██  Vem depois do STYLE KIT da skill ps2 (ferramentas\ps2_longo).                                                     ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const TL = SPEC.tl.linhas, END = SPEC.tl.total;
const SN = (n) => TL[n - 1].s, EN = (n) => TL[n - 1].e;
const WTN = (n, w, k = 0) => { const x = TL[n - 1].w.filter((o) => o.w.toLowerCase().includes(w))[k]; if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };

const stage = new Stage($('c')), scene = stage.scene;
const MOOD_IN = { sky: [.16, .15, .2], ground: [.09, .08, .1], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [.03, .03, .05], fogRange: [30, 120], fill: [.22, .21, .26] };
const MOOD_MALL = { sky: [.30, .30, .32], ground: [.16, .15, .15], key: [.1, .1, .1], keyDir: [0, 1, 0], fog: [.10, .11, .12], fogRange: [12, 60], fill: [.3, .3, .32] };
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
const azulejo = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#cfe0dc'); for (let i = 0; i <= 4; i++) { rect(g, i * 64, 0, 3, 256, '#8aa09c'); rect(g, 0, i * 64, 256, 3, '#8aa09c'); } speckle(g, 0, 0, 256, 256, 1500, .12, .1, 2); grime(g, 0, 128, 256, 128, 10, .15); });
const piso = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#b8b2a8'); for (let i = 0; i <= 2; i++) { rect(g, i * 128, 0, 3, 256, '#6a645c'); rect(g, 0, i * 128, 256, 3, '#6a645c'); } speckle(g, 0, 0, 256, 256, 3000, .18, .12, 2); });
const PANO = (cor) => mat({ map: CLOTH, tint: cor, baked: true });

// sala (x = 200): porta para o corredor do prédio em x = 1.6, mesa com o prato
const SALA = comodo(200, 6, 6, 2.7, papel('#8a8a72', 'rgba(255,250,220,.08)'), madeira, [{ p: [-1.5, 2.3, -1], r: 5.5, c: [1, .72, .4] }, { p: [1.6, 2.0, 3.6], r: 4.2, c: [.45, .75, .5] }, { p: [2.4, 1.4, -2.4], r: 3.5, c: [.3, .36, .7] }], 1.6);
{ const s = SALA.g, RL = SALA.RL;
  const h = new Build(); h.quad([.4, 0, 6], [2.8, 0, 6], [2.8, 0, 3], [.4, 0, 3], 3, 4, [0, 0, 2, 3]).quad([.4, 0, 3], [.4, 0, 6], [.4, 2.6, 6], [.4, 2.6, 3], 4, 3, [0, 0, 3, 1.3]).quad([2.8, 0, 6], [2.8, 0, 3], [2.8, 2.6, 3], [2.8, 2.6, 6], 4, 3, [0, 0, 3, 1.3]).quad([.4, 0, 6], [2.8, 0, 6], [2.8, 2.6, 6], [.4, 2.6, 6], 3, 3, [0, 0, 1.2, 1.3]);
  h.mesh(mat({ map: papel('#7a8a78', 'rgba(0,0,0,.06)'), baked: true }), s, RL);                                     // corredor do prédio (luz verde)
  new Build().ink('#e8fff0').box(.9, .05, .12, 1.6, 2.58, 4.6).mesh(mat({ unlit: true, glow: 1 }), s);
  new Build().ink('#4a3022').box(.08, 2.12, .1, 1.1, 1.06, 3).box(.08, 2.12, .1, 2.1, 1.06, 3).box(1.08, .1, .1, 1.6, 2.15, 3).mesh(mat({ map: madeira, baked: true }), s, RL);
  const folha = group(s, 1.14, 0, 3.05); folha.rotation.y = -1.9; new Build().ink('#7a5a40').box(.9, 2.05, .05, .45, 1.03, 0).mesh(mat({ map: madeira }), folha);   // porta aberta
  new Build().ink('#5a3a28').box(1.5, .06, .9, -1.2, .76, -1).box(.06, .74, .06, -1.85, .37, -1.35).box(.06, .74, .06, -.55, .37, -1.35).box(.06, .74, .06, -1.85, .37, -.65).box(.06, .74, .06, -.55, .37, -.65).mesh(mat({ map: madeira, baked: true }), s, RL);
  new Build().ink('#5a4a6a').box(2.3, .30, .9, -.6, .2, -2.5).box(2.3, .7, .24, -.6, .7, -2.85).box(.24, .55, .9, -1.75, .45, -2.5).box(.24, .55, .9, .55, .45, -2.5).mesh(PANO('#5a4a6a'), s, RL);
}
const prato = group(scene, 200 - 1.2, .79, -.85);
new Build().ink('#f2efe8').tube(.16, .19, .025, 16).mesh(mat({}), prato);
{ const b = new Build().ink('#c8241c'); for (const [x, z] of [[-.05, -.03], [.06, .02], [0, .07], [-.07, .06]]) b.at(x, .03, z).tube(.045, .045, .014, 10); b.mesh(mat({ glow: .15 }), prato);
  const c = new Build().ink('#f0d070'); for (const [x, z] of [[-.05, -.03], [.06, .02], [0, .07], [-.07, .06]]) c.at(x, .045, z).tube(.02, .02, .002, 6); c.mesh(mat({}), prato); }
const garfo = group(prato, .1, .03, -.1); new Build().ink('#c8c8d0').box(.015, .006, .17).mesh(mat({ env: .5 }), garfo); garfo.rotation.y = .6;

// quarto (x = 230): cama, criado-mudo com o relógio, câmera no canto do teto
const QUARTO = comodo(230, 4, 4.5, 2.6, papel('#6a7a9a', 'rgba(255,255,255,.07)'), madeira, [{ p: [-.2, .8, -1.8], r: 2.8, c: [1, .6, .3] }, { p: [1.9, 1.8, -.8], r: 4, c: [.3, .38, .8] }, { p: [0, 2.4, 1.6], r: 3.4, c: [.5, .48, .6] }]);
const BED = { x: -1.1, z0: -2.15, z1: -.55 };
{ const s = QUARTO.g, RL = QUARTO.RL;
  new Build().ink('#5a3a28').box(1.0, .3, 1.75, BED.x, .15, -1.33).box(1.0, .7, .08, BED.x, .35, -2.2).mesh(mat({ map: madeira, baked: true }), s, RL);
  new Build().ink('#e8e4dc').box(.92, .14, 1.65, BED.x, .37, -1.33).box(.55, .1, .3, BED.x, .49, -1.98).mesh(PANO('#e8e4dc'), s, RL);
  new Build().ink('#4a3022').box(.45, .55, .4, -.25, .28, -1.95).mesh(mat({ map: madeira, baked: true }), s, RL);
  new Build().ink('#202024').box(.22, .1, .12, -.75, 2.48, 2.15 - .08).mesh(mat({}), group(s, 2.65, 0, 0));          // a câmera
  new Build().ink('#1a1418').box(.2, .08, .07).mesh(mat({}), group(s, -.25, .6, -1.9));
  const cortina = mat({ map: CLOTH, tint: '#3a3a6a', baked: true }); new Build().box(.06, 1.6, 1.2, 1.96, 1.4, -.8).mesh(cortina, s, RL);
  new Build().ink('#9a7a5a').quad([-1.5, .006, .4], [.6, .006, .4], [.6, .006, -.6], [-1.5, .006, -.6], 3, 3).mesh(mat({ map: KNIT, baked: true }), s, RL);
}
const LEDT = tex(160, 64, (g) => { rect(g, 0, 0, 160, 64, '#140406'); words(g, '03:00', 80, 34, 44, '#ff2a1a', { max: 150 }); }, { mip: false });
new Build().quad([-.09, -.035, 0], [.09, -.035, 0], [.09, .035, 0], [-.09, .035, 0]).mesh(mat({ map: LEDT, unlit: true, glow: 1.5 }), group(scene, 230 - .25, .6, -1.86));
const cobertor = group(scene, 230 + BED.x, .6, -.88);
new Build().ink('#3a5a9a').box(.96, .12, .9).mesh(mat({ map: KNIT, tint: '#4a6ab0' }), cobertor);

// banheiro (x = 260): banheira com a água que fica marrom
const BANHO = comodo(260, 3, 3, 2.5, azulejo, azulejo, [{ p: [0, 2.35, 0], r: 4.5, c: [.85, .95, 1] }, { p: [-1, 1.2, -1.2], r: 2.5, c: [.35, .5, .6] }]);
new Build().ink('#f4f2ee').box(1.7, .55, .08, -.45, .275, -.62).box(1.7, .55, .08, -.45, .275, -1.46).box(.08, .55, .8, -1.26, .275, -1.04).box(.08, .55, .8, .36, .275, -1.04).box(1.7, .06, .84, -.45, .02, -1.04).mesh(mat({ env: .3, baked: true }), BANHO.g, BANHO.RL);
const aguaT = tex(128, 128, (g) => { rect(g, 0, 0, 128, 128, '#ffffff'); for (let i = 0; i < 40; i++) blot(g, rnd() * 128, rnd() * 128, 6 + rnd() * 18, 0xbfbfbf, .4); });
const aguaM = mat({ map: aguaT, tint: '#8ab8d0', glow: .3, env: .4 });
new Build().quad([-1.22, 0, -.66], [.32, 0, -.66], [.32, 0, -1.42], [-1.22, 0, -1.42], 4, 2).mesh(aguaM, group(scene, 260, .44, 0));

// corredor (x = 290): estreito, comprido, o menino de frente para a parede do fundo
const CORR = comodo(290, 1.8, 10, 2.6, papel('#7a6a5a', 'rgba(0,0,0,.08)'), madeira, [{ p: [.6, .35, -.5], r: 3.6, c: [.9, .5, .25] }, { p: [0, 2.2, -4.2], r: 3.2, c: [.22, .28, .55] }, { p: [0, 2.2, 3.5], r: 3, c: [.25, .25, .4] }]);
{ const b = new Build().ink('#3a2a20'); for (const z of [-2.8, .5, 3]) { b.quad([-.895, 0, z + .45], [-.895, 0, z - .45], [-.895, 2.05, z - .45], [-.895, 2.05, z + .45]); } for (const z of [-1.3, 1.8]) b.quad([.895, 0, z - .45], [.895, 0, z + .45], [.895, 2.05, z + .45], [.895, 2.05, z - .45]); b.mesh(mat({ map: madeira, baked: true }), CORR.g, CORR.RL); }
new Build().ink('#ffb060').box(.08, .06, .03, .86, .35, -.5).mesh(mat({ unlit: true, glow: 1 }), CORR.g);

// shopping (x = 0): corredor largo e vazio, lojas fechadas, escada rolante parada que só sobe
const MALL_L = []; for (let z = 6; z > -48; z -= 9) { MALL_L.push({ p: [-3, 6.6, z], r: 11, c: [.95, .95, .9] }); MALL_L.push({ p: [3, 6.6, z - 4.5], r: 11, c: [.95, .95, .9] }); }
const mall = group(scene, 0, 0, 0), ML = { lamps: MALL_L };
stage.dry.push(new Build().quad([-6, 0, 10], [6, 0, 10], [6, 0, -50], [-6, 0, -50], 10, 40).mesh(wetMat(stage, piso, { metres: 3, wet: .55 }), mall, { lamps: MALL_L, amb: .9 }));
new Build().ink('#2a2a30').quad([-6, 7, -50], [6, 7, -50], [6, 7, 10], [-6, 7, 10], 8, 30).mesh(mat({ baked: true }), mall, ML);
{ const nomes = [['BRINQUEDOS', '#c04040'], ['CALÇADOS', '#3a6a9a'], ['CAFÉ', '#7a5a3a'], ['CINEMA', '#5a3a7a'], ['SORVETES', '#3a8a7a'], ['ÓTICA', '#6a6a3a'], ['PERFUMES', '#8a3a6a'], ['ELETRO', '#3a4a8a']];
  nomes.forEach(([nome, cor], i) => { const lado = i % 2 ? 1 : -1, z = 4 - (i >> 1) * 12 - (i % 2) * 6, T = shopTex(nome, i % 3 ? 'shutter' : 'glass', cor, '#ffe0b0', '#ffffff');
    const x = lado * 5.98; new Build().quad(lado < 0 ? [x, 0, z] : [x, 0, z - 9], lado < 0 ? [x, 0, z - 9] : [x, 0, z], lado < 0 ? [x, 5, z - 9] : [x, 5, z], lado < 0 ? [x, 5, z] : [x, 5, z - 9], 4, 3).mesh(mat({ map: T, baked: true }), mall, ML);
    new Build().ink('#3a3a42').quad(lado < 0 ? [x, 5, z] : [x, 5, z - 9], lado < 0 ? [x, 5, z - 9] : [x, 5, z], lado < 0 ? [x, 7, z - 9] : [x, 7, z], lado < 0 ? [x, 7, z] : [x, 7, z - 9], 4, 1).mesh(mat({ baked: true }), mall, ML); }); }
{ const b = new Build(), x = 2.2; b.ink('#6a6a72'); for (let i = 0; i < 26; i++) { const k = i / 26; b.box(1.1, .04, .42, x, k * 4.5 + .02, -18 - k * 10); }
  b.ink('#2a2a30').beam([x - .62, .9, -17.6], [x - .62, 5.4, -28], .07).beam([x + .62, .9, -17.6], [x + .62, 5.4, -28], .07);
  b.ink('#8a8a92').beam([x - .62, 0, -18], [x - .62, 4.5, -28], .12, .3).beam([x + .62, 0, -18], [x + .62, 4.5, -28], .12, .3);
  b.ink('#4a4a52').box(12, .35, 22, 0, 4.4, -39).ink('#9a9aa2').box(12, .9, .06, 0, 5.0, -28.03);
  b.mesh(mat({ env: .25, baked: true }), mall, ML); }
new Build().ink('#3a2a22').box(.9, .45, .9, -2.5, .22, -9).box(.9, .45, .9, 3.6, .22, -4).mesh(mat({ map: madeira, baked: true }), mall, ML);   // bancos
const MALL_LUZ = MALL_L.map((l) => [l.p[0], 6.9, l.p[2]]);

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
const theo = crianca(), caio = crianca();                // na parte 1 os dois são "o Theo"; o Caio só ganha nome na parte 2
for (const p of [theo, caio]) { const H = p.H; new Build().at(0, .66 * H, -.06 * H).ball(.53 * H, .36 * H, .52 * H, 12, 6).at(0, .5 * H, -.3 * H).box(.9 * H, .5 * H, .3 * H).at(0, .86 * H, .36 * H, .3).box(.7 * H, .14 * H, .2 * H).mesh(mat({ map: CLOTH, tint: MENINO.hair, glow: .12 }), p.head, { crease: 60 }); }
const camisa = (p) => { let m = null; p.torso.traverse((o) => { const u = o.material && o.material.uniforms; if (u && u.map && u.map.value === LISTRA) m = o.material; }); return m; };
const CAMISA = camisa(caio);
function semCamisa(nu) { if (!CAMISA) return; CAMISA.uniforms.map.value = nu ? WHITE : LISTRA; CAMISA.uniforms.uTint.value.set(...(nu ? hex(MENINO.skin) : [1, 1, 1])); }
function rostoMenino(o) {
  const T = faceTex({ ...MENINO, mood: 'calm' }), g = T.image.getContext('2d'), M = 256;
  for (const s of [-1, 1]) {
    const x = M + s * 31;
    if (o.olhos === 'dorme') { g.fillStyle = MENINO.skin; g.beginPath(); g.ellipse(x, 121, 20, 15, 0, 0, 6.3); g.fill(); g.strokeStyle = '#3a2018'; g.lineWidth = 3; g.beginPath(); g.arc(x, 116, 13, .5, Math.PI - .5); g.stroke(); continue; }
    g.fillStyle = '#f2eadc'; g.beginPath(); g.ellipse(x, 121, 15, 12, 0, 0, 6.3); g.fill();
    if (o.olhos === 'mortos') { g.fillStyle = '#6a6a70'; g.beginPath(); g.arc(x, 122, 8, 0, 6.3); g.fill(); g.fillStyle = '#4a4a50'; g.beginPath(); g.arc(x, 122, 4, 0, 6.3); g.fill(); blot(g, x, 136, 16, 0x5a3048, .35); }
    else if (o.olhos === 'brilho') { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, 121, 15, 12, 0, 0, 6.3); g.fill(); g.fillStyle = '#101010'; g.beginPath(); g.arc(x, 121, 2.5, 0, 6.3); g.fill(); }
    else { g.fillStyle = '#4a2a18'; g.beginPath(); g.arc(x, 121, 8, 0, 6.3); g.fill(); g.fillStyle = '#080406'; g.beginPath(); g.arc(x, 121, 4, 0, 6.3); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 3, 118, 2.2, 0, 6.3); g.fill(); }
  }
  if (o.sorri) {
    g.fillStyle = MENINO.skin; g.beginPath(); g.ellipse(M, 206, 46, 24, 0, 0, 6.3); g.fill();
    g.fillStyle = '#240810'; g.beginPath(); g.moveTo(M - 56, 188); g.quadraticCurveTo(M, 254, M + 56, 188); g.quadraticCurveTo(M, 214, M - 56, 188); g.fill();
    g.fillStyle = '#e8dcc0'; g.beginPath(); g.moveTo(M - 46, 195); g.quadraticCurveTo(M, 230, M + 46, 195); g.quadraticCurveTo(M, 212, M - 46, 195); g.fill();
  }
  if (o.terra) {
    blot(g, M, 210, 40, 0x3a2414, .95); blot(g, M - 20, 222, 22, 0x4a2c18, .8);
    g.fillStyle = '#2a1a0e'; g.beginPath(); g.ellipse(M, 206, 26, 13, 0, 0, 6.3); g.fill();
    for (let i = 0; i < 7; i++) { const x = M + rr(-30, 30), y = 214 + rr(0, 8), L = rr(16, 40); g.fillStyle = 'rgba(52,32,18,.9)'; g.fillRect(x, y, rr(3, 6), L); blot(g, x + 2, y + L, 5, 0x3a2414, .9); }
    for (let i = 0; i < 60; i++) rect(g, M + rr(-55, 55), rr(190, 250), 2, 2, 'rgba(40,24,12,.9)');
  }
  T.needsUpdate = true; return T;
}
const ROSTO = {
  terra: rostoMenino({ olhos: 'mortos', terra: true }), sujo: rostoMenino({ olhos: 'mortos', terra: false }),
  sorri: rostoMenino({ olhos: 'mortos', sorri: true }), dorme: rostoMenino({ olhos: 'dorme' }), brilho: rostoMenino({ olhos: 'brilho' }),
};
const caioM = faceMat(caio), theoM = faceMat(theo);
// dona Cida: velha, coque branco, óculos, sorriso largo demais
const CIDA = { skin: '#c89070', hair: '#dcd8e0', old: true };
const cida = person({ ...CIDA, style: 'bun', top: '#6a4a5a', topTex: KNIT, pants: '#3a3040', head: 1.5, build: 1.12, lift: .2, moods: ['smug'] }, scene);
{ const T = faceTex({ ...CIDA, mood: 'smug' }), g = T.image.getContext('2d'), M = 256;
  g.fillStyle = CIDA.skin; g.beginPath(); g.ellipse(M, 206, 52, 26, 0, 0, 6.3); g.fill();
  g.fillStyle = '#2a0a10'; g.beginPath(); g.moveTo(M - 66, 186); g.quadraticCurveTo(M, 258, M + 66, 186); g.quadraticCurveTo(M, 216, M - 66, 186); g.fill();
  g.fillStyle = '#e6d8b0'; g.beginPath(); g.moveTo(M - 54, 193); g.quadraticCurveTo(M, 234, M + 54, 193); g.quadraticCurveTo(M, 212, M - 54, 193); g.fill();
  T.needsUpdate = true; faceMat(cida).uniforms.map.value = T; }
const panela = group(scene);
new Build().ink('#9a9aa6').tube(.16, .16, .18, 14).ink('#3a2a20').at(0, .17, 0).tube(.15, .15, .005, 14).ink('#2a2a30').box(.42, .03, .04, 0, .15, 0).mesh(mat({ env: .6 }), panela);
// o cachorro (caramelo, de caixas)
const dog = group(scene), dogHead = group(dog, 0, .42, .32), dogTail = group(dog, 0, .42, -.3);
const dogDentes = group(dogHead);
{ const c = mat({ map: CLOTH, tint: '#ffffff', glow: .3 }), b = new Build().ink('#d09048');
  b.box(.26, .24, .6, 0, .36, 0).ink('#f0e4d0').box(.2, .14, .1, 0, .32, .27); for (const [x, z] of [[-.09, .22], [.09, .22], [-.09, -.22], [.09, -.22]]) b.ink('#d09048').box(.07, .26, .07, x, .13, z).ink('#f0e4d0').box(.075, .05, .08, x, .02, z + .01); b.mesh(c, dog);
  new Build().ink('#d09048').box(.22, .2, .22, 0, 0, .04).ink('#e8d8c0').box(.12, .1, .16, 0, -.04, .2).ink('#1a1010').box(.05, .04, .03, 0, -.0, .285).ink('#6a3a1a').box(.06, .13, .05, -.09, .14, -.02).box(.06, .13, .05, .09, .14, -.02)
    .ink('#f8f4ec').box(.045, .035, .01, -.06, .045, .152).box(.045, .035, .01, .06, .045, .152).ink('#0a0808').box(.022, .028, .01, -.06, .045, .158).box(.022, .028, .01, .06, .045, .158).mesh(c, dogHead);
  new Build().ink('#5a0a10').box(.11, .03, .1, 0, -.09, .21).ink('#ffffff').box(.1, .025, .012, 0, -.075, .275).mesh(mat({ glow: .4 }), dogDentes); }
new Build().ink('#d09048').box(.04, .04, .22, 0, 0, -.1).mesh(mat({ map: CLOTH, glow: .3 }), dogTail);
const cel = group(scene), telaT = tex(128, 256, (g) => { shade(g, 0, 0, 128, 256, '#0a140c', '#102a14'); rect(g, 8, 40, 112, 150, '#1a3a1e'); g.fillStyle = '#6ad06a'; g.fillRect(20, 120, 88, 40); g.beginPath(); g.arc(40, 110, 16, 0, 6.3); g.fill(); words(g, '● CAM QUARTO', 64, 24, 13, '#ff6a6a'); words(g, '03:00', 64, 220, 22, '#d8ffd8'); }, { mip: false });
new Build().ink('#14121a').box(.074, .152, .009).mesh(mat({ env: .4 }), cel);
new Build().quad([-.033, -.07, .0052], [.033, -.07, .0052], [.033, .07, .0052], [-.033, .07, .0052]).mesh(mat({ map: telaT, unlit: true, glow: 1.3 }), cel);
const air = new Sprites(300, scene);

// ------------------------------------------------------------ poses (tudo a partir de t)
const v1 = new V3();
const lado = (p, x, z, ry) => { p.g.position.set(x, 0, z); p.g.rotation.set(0, ry, 0); };
const T_ROSNA = WTN(9, 'rosnou') - .1, T_FOGE = WTN(9, 'fugiu') - .05, T_MARROM = WTN(10, 'marrom') - .1, T_VIRA = WTN(26, 'virou') - .1, T_ABRE = WTN(28, 'abriu');
function poseTudo(t) {
  for (const p of [helena, theo, caio, cida]) p.g.visible = false; dog.visible = panela.visible = cel.visible = false;
  semCamisa(t >= SN(10) - .1 && t < SN(13) - .1);
  // shopping: a Helena procurando
  if (t < SN(3) - .1 || (t >= SN(6) - .1 && t < SN(7) - .1)) { helena.g.visible = true; lado(helena, -1, -6, .3 * Math.sin(t * 1.3)); POSE.idle(helena, t); helena.setMood('shock'); helena.head.rotation.set(0, .9 * Math.sin(t * 2.1), 0); }
  // sala: o menino na porta, depois a mesa
  if (t >= SN(3) - .1 && t < SN(6) - .1) { caio.g.visible = true; lado(caio, 201.6, 3.3, Math.PI); POSE.idle(caio, t * .3); caio.head.rotation.set(.05, 0, 0); caioM.uniforms.map.value = ROSTO.terra; }
  if (t >= SN(7) - .1 && t < SN(8) - .1) { caio.g.visible = true; lado(caio, 200 - 1.2, -.3, Math.PI); POSE.idle(caio, t * .3); caio.head.rotation.set(.35, 0, 0); caioM.uniforms.map.value = ROSTO.sujo;
    caio.g.updateMatrixWorld(true); const g = garfo.getWorldPosition(new V3()); caio.torso.worldToLocal(g.set(g.x, g.y + .02 + .18 * Math.max(0, Math.sin((t - SN(7)) * 2.2)), g.z + .05)); caio.reach('R', g.x, g.y, g.z, [-.6, -.6, -.2]); }
  // quarto: o cachorro rosna e foge para debaixo da cama
  if (t >= SN(8) - .1 && t < SN(10) - .1) {
    caio.g.visible = dog.visible = true; lado(caio, 230 + .8, 1.4, Math.PI + .5); POSE.idle(caio, t * .3); caio.head.rotation.set(.3, 0, 0); caioM.uniforms.map.value = ROSTO.sujo;
    const k = smooth(T_FOGE, T_FOGE + .9, t), x0 = 230 + .2, z0 = .3, x1 = 230 + BED.x, z1 = -1.2;
    dog.position.set(lerp(x0, x1, k), 0, lerp(z0, z1, k)); dog.rotation.y = k > 0 ? Math.atan2(x1 - x0, z1 - z0) : Math.atan2(caio.g.position.x - x0, caio.g.position.z - z0);
    const rosna = t >= T_ROSNA && k === 0; dogDentes.visible = rosna; dogHead.rotation.set(rosna ? .35 : 0, 0, 0); dog.position.y = rosna ? -.05 : 0; dogTail.rotation.set(rosna ? .6 : -.5, .4 * Math.sin(t * (rosna ? 3 : 12)), 0);
    if (k > 0 && k < 1) dog.position.y = .03 * Math.abs(Math.sin(t * 16)); if (k >= 1) dog.position.y = -.12;
  }
  // banheiro: a água marrom, a Helena esfregando
  if (t >= SN(10) - .1 && t < SN(13) - .1) {
    caio.g.visible = helena.g.visible = true; caio.g.position.set(260 - .6, -.3, -1.04); caio.g.rotation.set(0, Math.PI / 2, 0); POSE.idle(caio, t * .2); caio.head.rotation.set(.1, 0, 0); caioM.uniforms.map.value = ROSTO.sujo;
    helena.g.position.set(260 - .55, -.55, -.1); helena.g.rotation.set(0, Math.PI, 0); POSE.idle(helena, t); helena.setMood('focus'); helena.head.rotation.set(.45, 0, 0);
    helena.g.updateMatrixWorld(true); caio.g.updateMatrixWorld(true); const s = .04 * Math.sin(t * 9);
    for (const [sd, dx] of [['L', -.08], ['R', .1]]) { const a = caio.torso.getWorldPosition(new V3()); a.set(a.x + dx + s, a.y + .12, a.z + .1); helena.torso.worldToLocal(a); helena.reach(sd, a.x, a.y, a.z, [0, -1, 0]); }
  }
  const k = smooth(T_MARROM, T_MARROM + .8, t); aguaM.uniforms.uTint.value.set(lerp(.54, .36, k), lerp(.72, .22, k), lerp(.82, .10, k));
  // a porta: dona Cida com a panela
  if (t >= SN(13) - .1 && t < SN(16) - .1) {
    cida.g.visible = panela.visible = true; lado(cida, 201.6, 3.45, Math.PI); POSE.idle(cida, t * .4); cida.head.rotation.set(-.04, 0, .1);
    cida.g.updateMatrixWorld(true); panela.position.set(201.6, .95, 3.05); for (const [sd, dx] of [['L', -.2], ['R', .2]]) { const a = new V3(201.6 + dx, 1.08, 3.05); cida.torso.worldToLocal(a); cida.reach(sd, a.x, a.y, a.z, [0, -1, .3]); }
    helena.g.visible = true; lado(helena, 201.0, 1.5, .3); POSE.idle(helena, t); helena.setMood('shock'); helena.head.rotation.set(0, 0, 0);
  }
  // quarto à noite: o Theo dormindo (é ele que aparece na câmera)
  if (t >= SN(16) - .1) {
    theo.g.visible = true; theo.g.position.set(230 + BED.x, .53, -.55); theo.g.rotation.set(-Math.PI / 2, 0, 0); POSE.idle(theo, 0); theo.head.rotation.set(0, .7 * smooth(T_ABRE, T_ABRE + .6, t), 0);
    for (const s of ['L', 'R']) theo.arm[s].sh.rotation.set(0, 0, theo.arm[s].s * .1); theo.torso.scale.set(1, 1, 1 + .06 * Math.sin(t * 2.6));
    theoM.uniforms.map.value = t >= T_ABRE ? ROSTO.brilho : ROSTO.dorme;
  }
  if (t >= SN(16) - .1 && t < SN(19) - .1) { helena.g.visible = true; helena.g.position.set(230 - .15, -.35, -.6); helena.g.rotation.set(0, -Math.PI / 2 - .3, 0); POSE.idle(helena, t * .5); helena.setMood('calm'); helena.head.rotation.set(.25, 0, 0); }
  // corredor: o menino de frente para a parede; a Helena com o celular
  if (t >= SN(19) - .1) {
    caio.g.visible = true; lado(caio, 290, -4.62, Math.PI); POSE.idle(caio, 0); for (const s of ['L', 'R']) caio.arm[s].sh.rotation.set(0, 0, caio.arm[s].s * .04);
    caio.head.rotation.set(0, Math.PI * .92 * smooth(T_VIRA, EN(26), t), 0); caioM.uniforms.map.value = ROSTO.sorri;
    helena.g.visible = t >= SN(22) - .1; lado(helena, 290 + .1, 2.6, Math.PI); POSE.idle(helena, t * .6); helena.setMood('shock'); helena.head.rotation.set(.1, 0, 0);
    if (helena.g.visible) { cel.visible = true; helena.g.updateMatrixWorld(true); const a = new V3(290 + .05, 1.25, 2.25); helena.torso.worldToLocal(a); helena.reach('R', a.x, a.y, a.z, [-.6, -.8, 0]); helena.arm.R.hand.getWorldPosition(v1); cel.position.set(v1.x, v1.y + .05, v1.z - .02); cel.rotation.set(-.3, 0, 0); }
  }
}

// ------------------------------------------------------------ câmera e planos
const C = stage.cam;
function cam(px, py, pz, lx, ly, lz, fov = 45, roll = 0) { C.position.set(px, py, pz); C.up.set(0, 1, 0); C.lookAt(lx, ly, lz); if (roll) C.rotateZ(roll); C.fov = fov; }
const rosto = (p) => { const v = p.head.getWorldPosition(new V3()), s = p.g.scale.y; v.y += p.H * .5 * s; return v; };
function frente(p, d, side = 0, dy = 0, fov = 40, roll = 0) { const r = rosto(p), a = p.g.rotation.y + p.head.rotation.y, fx = Math.sin(a), fz = Math.cos(a); cam(r.x + fx * d + fz * side, r.y + dy, r.z + fz * d - fx * side, r.x, r.y, r.z, fov, roll); }
const CAMQ = [230 + 1.9, 2.42, 2.05];                                                       // a câmera do quarto
const NOITE = 'cam';
const SHOTS = [
  [0, 'mall', (t, u) => cam(0, 1.7, 8 - 1.2 * u, 0, 1.4, -30, 50)],                                                            // 40 minutos
  [SN(2) - .08, 'mall', (t, u) => frente(helena, 1.4 - .3 * u, .3, -.05, 44)],                                                 // sumiu no shopping
  [WTN(2, 'sumiu') - .08, 'mall', (t, u) => cam(-4.5, 2.4, 2, -1, 1.2, -6, 48)],
  [SN(3) - .1, 'sala', (t, u) => cam(201.6 - .2, 1.15, .2 + .3 * u, 201.6, .75, 3.3, 46)],                                    // voltou sozinho
  [WTN(3, 'sem') - .08, 'sala', (t, u) => frente(caio, .75 - .1 * u, 0, -.02, 40)],                                            // sem chorar
  [WTN(4, 'boca') - .1, 'sala', (t, u) => frente(caio, .48 - .05 * u, 0, -.07, 36)],                                           // boca cheia de terra
  [SN(5) - .1, 'sala', (t, u) => frente(caio, .55 - .05 * u, .04, -.02, 40)],                                                  // a moça me levou
  [SN(6) - .1, 'mall', (t, u) => cam(2.2 + .3, 1.2, -13.5 - .8 * u, 2.2, .6, -22, 46)],                                        // não tem andar de baixo
  [SN(7) - .1, 'sala', (t, u) => cam(200 - 1.2 + .25, 1.35, -.35, 200 - 1.2, .79, -.88, 44)],                                   // comeu tomate
  [WTN(7, 'theo') - .1, 'sala', (t, u) => frente(caio, .55, .1, -.05, 40)],                                                    // o Theo odiava tomate
  [SN(8) - .1, 'quarto', (t, u) => cam(230 - .9, 1.1, 2.0, 230 + .5, .45, .7, 50)],                                            // chamou o cachorro
  [T_ROSNA - .05, 'quarto', (t, u) => { const h = dogHead.getWorldPosition(new V3()), a = dog.rotation.y; cam(h.x + Math.sin(a + .6) * 1.1, h.y + .12, h.z + Math.cos(a + .6) * 1.1, h.x, h.y - .1, h.z, 44); }],   // rosnou
  [T_FOGE - .05, 'quarto', (t, u) => cam(230 - .1, .3, .9, 230 + BED.x, .2, -1.2, 50)],                                        // fugiu para debaixo da cama
  [SN(10) - .1, 'banho', (t, u) => cam(260 + .9, 1.6, .9, 260 - .5, .55, -1.04, 50)],                                         // o banho
  [T_MARROM - .05, 'banho', (t, u) => cam(260 - .2, 1.35 - .1 * u, -.15, 260 - .6, .5, -1.04, 48)],                           // marrom
  [SN(11) - .1, 'banho', (t, u) => cam(260 - .6 + .55, .85, -1.04 + .45, 260 - .6, .58, -1.04, 40)],                          // barro escorrendo
  [SN(12) - .1, 'banho', (t, u) => cam(260 + .28, .95, -1.0, 260 - .6, .62, -.85, 44)],                                       // a pele limpa
  [SN(13) - .1, 'sala', (t, u) => cam(202.3, 1.45, .5, 201.6, 1.3, 3.4, 46)],                                                  // dona Cida na porta
  [SN(14) - .1, 'sala', (t, u) => frente(cida, .75 - .1 * u, 0, -.02, 40)],                                                     // vi que o menino voltou
  [SN(15) - .1, 'sala', (t, u) => frente(helena, .7, -.1, 0, 40)],                                                             // ninguém sabia
  [WTN(15, 'ninguém') - .1, 'sala', (t, u) => frente(cida, .9 - .3 * Math.min(u, 1.6), 0, -.01, 38)],
  [SN(16) - .1, 'quarto', (t, u) => cam(230 + BED.x + .1, 1.35, .35 - .2 * u, 230 + BED.x, .5, -1.5, 48)],                                       // à noite
  [SN(17) - .1, 'quarto', (t, u) => frente(helena, .75, .1, 0, 40)],                                                           // ela ficou olhando
  [SN(18) - .1, 'quarto', (t, u) => cam(230 - .25, .64, -1.62, 230 - .25, .6, -1.86, 40)],                                    // 03:00
  [SN(19) - .1, 'corr', (t, u) => cam(290 + .1, 1.5, 1.8 - .6 * u, 290, 1.0, -4.6, 40)],                                       // um barulho no corredor
  [SN(20) - .1, 'corr', (t, u) => cam(290 + .2, 1.1, -2.2 - .5 * u, 290, .7, -4.62, 44)],                                     // de frente para a parede
  [SN(21) - .1, 'corr', (t, u) => { const r = rosto(caio); cam(r.x + .42, r.y, r.z - .26, r.x, r.y - .02, r.z - .1, 46); }], // sorrindo para o reboco
  [SN(22) - .1, 'corr', (t, u) => frente(helena, .7, .15, -.05, 42)],                                                          // abriu a câmera
  [SN(23) - .1, 'corr', (t, u) => frente(helena, .56 - .06 * u, 0, -.02, 36)],                                                 // o sangue gelou
  [SN(24) - .1, NOITE, (t, u) => cam(...CAMQ, 230 + BED.x, .45, -1.3, 56 - 4 * u)],                                           // na tela, dormindo
  [SN(25) - .05, NOITE, (t, u) => cam(...CAMQ, 230 + BED.x, .5, -1.65, 30 - 3 * u)],                                          // respirando
  [SN(26) - .1, 'corr', (t, u) => { const r = rosto(caio); cam(290 - .15, r.y + .1, r.z + 1.5 - .3 * u, r.x, r.y - .05, r.z, 38); }],   // virou a cabeça
  [SN(27) - .1, 'corr', (t, u) => frente(caio, .5, 0, 0, 38)],                                                                 // mãe, não vai lá
  [SN(28) - .1, NOITE, (t, u) => { const h = theo.head.localToWorld(new V3(0, theo.H * .5, 0)); cam(...CAMQ, h.x, h.y, h.z, 26 - 8 * u); }],   // abriu os olhos
  [SN(29) - .1, NOITE, (t, u) => { const h = theo.head.localToWorld(new V3(0, theo.H * .5, 0)); cam(h.x + .32, h.y + .55, h.z + .12, h.x, h.y, h.z, 34); }],          // ele mente (o zoom da câmera)
];
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; return i; };
const SET = { mall: [0, MOOD_MALL, MALL_L], sala: [200, MOOD_IN, SALA.L], quarto: [230, MOOD_IN, QUARTO.L], cam: [230, MOOD_IN, QUARTO.L], banho: [260, MOOD_IN, BANHO.L], corr: [290, MOOD_IN, CORR.L] };

// ------------------------------------------------------------ camada Reels
const FALA = [5, 14, 27, 29];
const KEY = /^(quarenta|minutos|theo|sumiu|shopping|sozinho|chorar|boca|terra|moça|embaixo|baixo|tomate|odiava|cachorro|rosnou|cama|marrom|barro|limpa|cida|sopa|deus|helena|ninguém|noite|dormiu|olhando|barulho|corredor|parede|imóvel|sorrindo|câmera|celular|sangue|gelou|dormia|respirando|cabeça|devagar|olhos|mente|mãe)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|das|que|pro|pra|se|um|uma|em|na|no|nas|nos|por|não|às|só|é|com|para|ele|ela|mas)$/i;
const SEM_LEGENDA = (n) => n === 1 || n === 18;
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
const BIG = [
  { t: WTN(1, 'quarenta'), e: SN(2) + .2, txt: '40 MIN', red: true },
  { t: WTN(4, 'terra'), e: EN(4) + .3, txt: 'TERRA', stamp: true },
  { t: WTN(6, 'não'), e: EN(6) + .2, txt: 'NÃO EXISTE', sub: 'ANDAR DE BAIXO' },
  { t: WTN(9, 'rosnou'), e: WTN(9, 'fugiu'), txt: 'GRRR', stamp: true },
  { t: WTN(10, 'marrom'), e: EN(10) + .3, txt: 'BARRO', stamp: true },
  { t: WTN(15, 'ninguém'), e: EN(15) + .35, txt: 'NINGUÉM SABIA', stamp: true },
  { t: WTN(18, 'três'), e: EN(18) + .3, txt: '03:00', red: true },
  { t: WTN(24, 'dormia'), e: EN(25) + .2, txt: 'AO MESMO TEMPO', sub: 'NA CAMA E NO CORREDOR' },
  { t: WTN(29, 'mente'), e: END + 1, txt: 'ELE MENTE', stamp: true },
];
const PUNCH = [.2, WTN(1, 'quarenta'), WTN(2, 'sumiu'), WTN(3, 'sem'), WTN(4, 'terra'), WTN(5, 'embaixo'), WTN(6, 'não'), WTN(7, 'odiava'), WTN(9, 'rosnou'), WTN(10, 'marrom'), WTN(11, 'barro'), WTN(12, 'limpa'),
  WTN(13, 'bateu'), WTN(14, 'voltou'), WTN(15, 'ninguém'), WTN(18, 'três'), WTN(19, 'barulho'), WTN(21, 'sorrindo'), WTN(23, 'gelou'), WTN(24, 'dormia'), WTN(26, 'virou'), WTN(27, 'não'), T_ABRE, WTN(29, 'mente')];
const FLASH = [WTN(4, 'terra'), WTN(10, 'marrom'), WTN(15, 'ninguém'), WTN(23, 'gelou'), T_ABRE];
const TMENTE = WTN(29, 'mente');
const FADES = [[TMENTE + .25, TMENTE + .3, END, END + 1, 1]];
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
  topEl.style.visibility = 'hidden';
  parteEl.style.visibility = t < SN(3) - .1 ? 'visible' : 'hidden';
  const noite = set === NOITE; camEl.style.visibility = noite && t < CTA ? 'visible' : 'hidden';
  canvas.style.filter = noite ? 'grayscale(1) sepia(1) hue-rotate(60deg) saturate(2.4) brightness(1.6) contrast(1.2)' : '';
  if (noite) $('camh').textContent = `03:0${Math.min(9, Math.floor((t - SN(24)) / 6))}:${String(Math.floor(t * 1.7) % 60).padStart(2, '0')}`;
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
  if (set === 'corr') { flashLight(1, 290, 2.2, -3.4, 3.6, .28, .34, .6); flashLight(2, 290 + .4, .9, -4.0, 1.4, .35, .3, .4); }
  if (set === 'corr' && t >= SN(22) - .1) { cel.getWorldPosition(v1); flashLight(0, v1.x, v1.y + .1, v1.z - .15, 2.4, .5, .75, .55); }
  if (set === 'quarto' && t < SN(16) - .1) { flashLight(1, 230 + 1.6, 1.8, -.6, 6, 1.0, .95, .85); flashLight(2, 230, 2.3, 1.2, 5, .6, .6, .6); }
  if (set === 'quarto' && t >= SN(16) - .1) flashLight(1, 230 - .25, .8, -1.6, 2.4, .7, .4, .2);
  if (set === 'sala' && t >= SN(13) - .1 && t < SN(16) - .1) { panela.getWorldPosition(v1); }
  plano(t, t - t0);
  const k = kick(t); C.fov *= 1 - .13 * k; C.rotateZ(.02 * k * Math.sin(t * 50)); C.updateProjectionMatrix();
  air.begin();
  if (set === 'mall') for (const [x, y, z] of MALL_LUZ) air.put(1, x, y, z, 2.2, .9, .9, .8, .35, { add: 1 });
  if (cida.g.visible && set === 'sala') { panela.getWorldPosition(v1); for (let i = 0; i < 8; i++) { const a = mod(t * .6 + i / 8, 1); air.put(0, v1.x + .08 * Math.sin(i * 2.1 + t), v1.y + .2 + a * .6, v1.z, .25 + a * .35, .9, .9, .9, .35 * (1 - a)); } }
  if (set === 'banho' && t >= T_MARROM) { caio.torso.getWorldPosition(v1); for (let i = 0; i < 14; i++) { const a = mod(t * 1.3 + i / 14, 1); air.put(3, v1.x + .18 * Math.sin(i * 1.7), v1.y + .1 - a * .5, v1.z + .1 * Math.cos(i * 2.3), .05, .3, .17, .08, .9); } }
  air.end();
}
// capa: o menino de frente, terra escorrendo da boca, olhos mortos, luz quente de baixo, a porta aberta atrás
const CAPAS = { A: ['O MENINO VOLTOU', 'COM TERRA', 'NA BOCA <span class="red">DEPOIS DE 40 MIN</span>'], B: ['TINHA DOIS', 'FILHOS', 'NA CASA. SÓ UM <span class="red">ERA DELA</span>'] };
function poseCapa() {
  mood(MOOD_IN); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  for (const p of [helena, theo, cida]) p.g.visible = false; dog.visible = panela.visible = cel.visible = false;
  caio.g.visible = true; lado(caio, 201.6, 3.3, Math.PI); POSE.idle(caio, 0); caio.head.rotation.set(.02, 0, .06); caioM.uniforms.map.value = ROSTO.terra;
  lampsNear(SALA.L, 200, 0); flashLight(0, 201.6, .35, 2.6, 2.2, 1.6, .8, .4);
  const r = rosto(caio); cam(r.x - .02, r.y - .055, r.z - .62, r.x - .02, r.y - .005, r.z, 40);
  C.updateProjectionMatrix(); air.begin(); air.end();
}
function capa() {
  const c = CAPAS[SPEC.capa]; for (const id of ['cap', 'big', 'top', 'cta', 'parte', 'camui']) $(id).style.visibility = 'hidden';
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  $('l1').innerHTML = c[0]; $('l2').innerHTML = c[1]; $('l3').innerHTML = c[2];
  const a = $('arrow'); a.style.left = '600px'; a.style.top = '1090px'; a.style.transform = 'rotate(10deg)';   // aponta a boca
}
function renderAt(t) {
  if (SPEC.capa) { stage.render(.5, poseCapa, { ghost: 0 }); capa(); return; }
  const [t0, set] = SHOTS[shotAt(t)]; stage.render(t, pose, { ghost: t - 1 / 45 < t0 ? 0 : .22, back: 1 / 45 }); overlay(t, set);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
