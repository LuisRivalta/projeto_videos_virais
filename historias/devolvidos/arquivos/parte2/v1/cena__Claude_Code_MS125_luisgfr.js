// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-170224-6106
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena Devolvidos parte 2
// Assunto            : Cena 3D PS2 da parte 2 da serie Devolvidos
// Origem             : solicitacao do usuario
// Motivo             : Usuario pediu para produzir todos os episodios da serie Devolvidos, um de cada vez
// Criado em          : 2026-12-18 17:02:24
// Ultima modificacao : 2026-12-18 16:35:04
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
// ██  CENA: "Devolvidos", parte 2. O Theo da cama abre a boca e sai a voz de uma mulher; o menino do corredor diz que   ██
// ██  se chama Caio; mãos de barro saem do assoalho e levam o Theo para debaixo da cama: só terra e uma escada.         ██
// ██  Vem depois do STYLE KIT da skill ps2 (ferramentas\ps2_longo).                                                     ██
// ██████████████████████████████████████████████████████████████████████████████████████████████████████████████████████
const TL = SPEC.tl.linhas, END = SPEC.tl.total;
const SN = (n) => TL[n - 1].s, EN = (n) => TL[n - 1].e;
const WTN = (n, w, k = 0) => { const x = TL[n - 1].w.filter((o) => o.w.toLowerCase().includes(w))[k]; if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };

const stage = new Stage($('c')), scene = stage.scene;
const MOOD_IN = { sky: [.16, .15, .2], ground: [.09, .08, .1], key: [0, 0, 0], keyDir: [0, 1, 0], fog: [.03, .03, .05], fogRange: [30, 120], fill: [.22, .21, .26] };
mood(MOOD_IN);

// ------------------------------------------------------------ cômodos: caixas com a luz assada (coordenadas locais); buraco = [x0, z0, x1, z1] no chão
function comodo(X, W, D, H, paredeT, chaoT, luzes, porta = null, buraco = null) {
  const g = group(scene, X, 0, 0), RL = { lamps: luzes }, a = W / 2, b = D / 2, ch = new Build();
  const chao = (x0, z0, x1, z1) => { if (x1 - x0 > .01 && z1 - z0 > .01) ch.quad([x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0], Math.ceil((x1 - x0) * 1.5), Math.ceil((z1 - z0) * 1.5), [x0 / 2, z0 / 2, x1 / 2, z1 / 2]); };
  if (!buraco) chao(-a, -b, a, b); else { const [x0, z0, x1, z1] = buraco; chao(-a, -b, x0, b); chao(x1, -b, a, b); chao(x0, -b, x1, z0); chao(x0, z1, x1, b); }
  ch.mesh(mat({ map: chaoT, baked: true }), g, RL);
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
const terraT = tex(256, 256, (g) => { rect(g, 0, 0, 256, 256, '#4a3020'); for (let i = 0; i < 50; i++) blot(g, rnd() * 256, rnd() * 256, 8 + rnd() * 30, pick([0x2a1a10, 0x6a4a2a, 0x3a2416]), .5); speckle(g, 0, 0, 256, 256, 5000, .35, .12, 3); });
const PANO = (cor) => mat({ map: CLOTH, tint: cor, baked: true });

// sala (x = 200): só a porta, para a lembrança da parte 1
const SALA = comodo(200, 6, 6, 2.7, papel('#8a8a72', 'rgba(255,250,220,.08)'), madeira, [{ p: [-1.5, 2.3, -1], r: 5.5, c: [1, .72, .4] }, { p: [1.6, 2.0, 3.6], r: 4.2, c: [.45, .75, .5] }, { p: [2.4, 1.4, -2.4], r: 3.5, c: [.3, .36, .7] }], 1.6);
{ const s = SALA.g, RL = SALA.RL;
  const h = new Build(); h.quad([.4, 0, 6], [2.8, 0, 6], [2.8, 0, 3], [.4, 0, 3], 3, 4, [0, 0, 2, 3]).quad([.4, 0, 3], [.4, 0, 6], [.4, 2.6, 6], [.4, 2.6, 3], 4, 3, [0, 0, 3, 1.3]).quad([2.8, 0, 6], [2.8, 0, 3], [2.8, 2.6, 3], [2.8, 2.6, 6], 4, 3, [0, 0, 3, 1.3]).quad([.4, 0, 6], [2.8, 0, 6], [2.8, 2.6, 6], [.4, 2.6, 6], 3, 3, [0, 0, 1.2, 1.3]);
  h.mesh(mat({ map: papel('#7a8a78', 'rgba(0,0,0,.06)'), baked: true }), s, RL);
  new Build().ink('#e8fff0').box(.9, .05, .12, 1.6, 2.58, 4.6).mesh(mat({ unlit: true, glow: 1 }), s);
  new Build().ink('#4a3022').box(.08, 2.12, .1, 1.1, 1.06, 3).box(.08, 2.12, .1, 2.1, 1.06, 3).box(1.08, .1, .1, 1.6, 2.15, 3).mesh(mat({ map: madeira, baked: true }), s, RL);
  const folha = group(s, 1.14, 0, 3.05); folha.rotation.y = -1.9; new Build().ink('#7a5a40').box(.9, 2.05, .05, .45, 1.03, 0).mesh(mat({ map: madeira }), folha);
}

// quarto (x = 230): a cama agora tem pés
const CAMA = [], BED = { x: -1.1 };
const QUARTO = comodo(230, 4, 4.5, 2.6, papel('#6a7a9a', 'rgba(255,255,255,.07)'), madeira, [{ p: [-.2, .8, -1.8], r: 2.8, c: [1, .6, .3] }, { p: [1.9, 1.8, -.8], r: 4, c: [.3, .38, .8] }, { p: [0, 2.4, 1.6], r: 3.4, c: [.5, .48, .6] }]);
{ const s = QUARTO.g, RL = QUARTO.RL;
  const cama = new Build().ink('#5a3a28').box(1.0, .1, 1.75, BED.x, .33, -1.33).box(1.0, .75, .08, BED.x, .38, -2.2);
  for (const [x, z] of [[-.45, -2.15], [.45, -2.15], [-.45, -.5], [.45, -.5]]) cama.box(.07, .3, .07, BED.x + x, .15, z); CAMA.push(cama.mesh(mat({ map: madeira, baked: true }), s, RL));
  CAMA.push(new Build().ink('#e8e4dc').box(.92, .14, 1.65, BED.x, .45, -1.33).box(.55, .1, .3, BED.x, .57, -1.98).mesh(PANO('#e8e4dc'), s, RL));
  new Build().ink('#4a3022').box(.45, .55, .4, -.25, .28, -1.95).mesh(mat({ map: madeira, baked: true }), s, RL);
  new Build().ink('#202024').box(.22, .1, .12, -.75, 2.48, 2.15 - .08).mesh(mat({}), group(s, 2.65, 0, 0));
  new Build().ink('#1a1418').box(.2, .08, .07).mesh(mat({}), group(s, -.25, .6, -1.9));
  new Build().box(.06, 1.6, 1.2, 1.96, 1.4, -.8).mesh(mat({ map: CLOTH, tint: '#3a3a6a', baked: true }), s, RL);
  new Build().ink('#9a7a5a').quad([-1.5, .006, .4], [.6, .006, .4], [.6, .006, -.6], [-1.5, .006, -.6], 3, 3).mesh(mat({ map: KNIT, baked: true }), s, RL);
}
// o poço debaixo da cama (x = 320): o motor não desenha nada abaixo de y = 0, então o assoalho deste cenário fica em y = 3
const PY = 3, POCO = (() => {
  const g = group(scene, 320, 0, 0), RL = { lamps: [{ p: [0, PY + 1.4, .9], r: 3.2, c: [.45, .4, .5] }, { p: [0, .9, -.3], r: 2.6, c: [1, .5, .15] }] };
  const [x0, z0, x1, z1] = [-.36, -.7, .36, .7], A = 2, ch = new Build();
  const q = (a, b, c, d) => ch.quad([a, PY, d], [b, PY, d], [b, PY, c], [a, PY, c], Math.ceil((b - a) * 1.5), Math.ceil((d - c) * 1.5), [a / 2, c / 2, b / 2, d / 2]);
  q(-A, x0, -A, A); q(x1, A, -A, A); q(x0, x1, -A, z0); q(x0, x1, z1, A); ch.mesh(mat({ map: madeira, baked: true }), g, RL);
  const p = new Build(), F = .3;
  p.quad([x0, F, z0], [x1, F, z0], [x1, PY, z0], [x0, PY, z0], 2, 6).quad([x1, F, z1], [x0, F, z1], [x0, PY, z1], [x1, PY, z1], 2, 6).quad([x0, F, z1], [x0, F, z0], [x0, PY, z0], [x0, PY, z1], 2, 6).quad([x1, F, z0], [x1, F, z1], [x1, PY, z1], [x1, PY, z0], 2, 6).quad([x0, F, z1], [x1, F, z1], [x1, F, z0], [x0, F, z0], 2, 2);
  p.mesh(mat({ map: terraT, tint: '#8a6040', baked: true }), g, RL);
  new Build().ink('#5a3a28').box(.07, .3, .07, -.45, PY + .15, -.6).box(.07, .3, .07, .45, PY + .15, -.6).mesh(mat({ map: madeira, baked: true }), g, RL);
  const degT = tex(128, 128, (c) => { rect(c, 0, 0, 128, 128, '#d8b088'); for (let y = 0; y < 128; y += 16) rect(c, 0, y, 128, 2, '#7a5434'); speckle(c, 0, 0, 128, 128, 900, .25, .1, 2); grime(c, 0, 0, 128, 128, 8, .2); });
  const TOM = ['#ffffff', '#d0b8a8', '#a08070', '#705040', '#4a3428', '#2a1a12'];
  for (let i = 0; i < 6; i++) { const w = x1 - x0 - .04, y = PY - .28 - i * .28, z = z1 - .11 - i * .22;
    new Build().box(w, .05, .22, 0, y, z).mesh(mat({ map: degT, tint: TOM[i], unlit: true, glow: 1 }), g);
    new Build().box(w, .28, .02, 0, y + .14, z + .11).mesh(mat({ map: degT, tint: TOM[i], unlit: true, glow: .45 }), g); }
  return { L: RL.lamps.map((l) => ({ ...l, p: [l.p[0] + 320, l.p[1], l.p[2]] })) };
})();
const LEDT = tex(160, 64, (g) => { rect(g, 0, 0, 160, 64, '#140406'); words(g, '03:01', 80, 34, 44, '#ff2a1a', { max: 150 }); }, { mip: false });
new Build().quad([-.09, -.035, 0], [.09, -.035, 0], [.09, .035, 0], [-.09, .035, 0]).mesh(mat({ map: LEDT, unlit: true, glow: 1.5 }), group(scene, 230 - .25, .6, -1.86));
const cobertor = group(scene, 230 + BED.x, .68, -.88);
new Build().ink('#3a5a9a').box(.96, .12, .9).mesh(mat({ map: KNIT, tint: '#4a6ab0' }), cobertor);

// corredor (x = 290)
const CORR = comodo(290, 1.8, 10, 2.6, papel('#7a6a5a', 'rgba(0,0,0,.08)'), madeira, [{ p: [.6, .35, -.5], r: 3.6, c: [.9, .5, .25] }, { p: [0, 2.2, -4.2], r: 3.2, c: [.22, .28, .55] }, { p: [0, 2.2, 3.5], r: 3, c: [.25, .25, .4] }]);
{ const b = new Build().ink('#3a2a20'); for (const z of [-2.8, .5, 3]) { b.quad([-.895, 0, z + .45], [-.895, 0, z - .45], [-.895, 2.05, z - .45], [-.895, 2.05, z + .45]); } for (const z of [-1.3, 1.8]) b.quad([.895, 0, z - .45], [.895, 0, z + .45], [.895, 2.05, z + .45], [.895, 2.05, z - .45]); b.mesh(mat({ map: madeira, baked: true }), CORR.g, CORR.RL); }
new Build().ink('#ffb060').box(.08, .06, .03, .86, .35, -.5).mesh(mat({ unlit: true, glow: 1 }), CORR.g);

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
  if (o.palido) { g.globalAlpha = .35; rect(g, 0, 0, 512, 256, '#b8c8d8'); g.globalAlpha = 1; }
  for (const s of [-1, 1]) {
    const x = M + s * 31;
    g.fillStyle = '#f2eadc'; g.beginPath(); g.ellipse(x, 121, 15, 12, 0, 0, 6.3); g.fill();
    if (o.olhos === 'mortos') { g.fillStyle = '#6a6a70'; g.beginPath(); g.arc(x, 122, 8, 0, 6.3); g.fill(); g.fillStyle = '#4a4a50'; g.beginPath(); g.arc(x, 122, 4, 0, 6.3); g.fill(); blot(g, x, 136, 16, 0x5a3048, .35); }
    else if (o.olhos === 'fixo') { g.fillStyle = '#f8f4ec'; g.beginPath(); g.ellipse(x, 121, 16, 14, 0, 0, 6.3); g.fill(); g.fillStyle = '#080406'; g.beginPath(); g.arc(x, 121, 3, 0, 6.3); g.fill(); blot(g, x, 138, 18, 0x40304a, .45); }
    else { g.fillStyle = '#4a2a18'; g.beginPath(); g.arc(x, 121, 8, 0, 6.3); g.fill(); g.fillStyle = '#080406'; g.beginPath(); g.arc(x, 121, 4, 0, 6.3); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 3, 118, 2.2, 0, 6.3); g.fill(); }
    if (o.chora) { blot(g, x, 132, 12, 0xff8080, .3); g.fillStyle = 'rgba(200,230,255,.85)'; g.fillRect(x + s * 6, 132, 4, 50); blot(g, x + s * 8, 186, 5, 0xd0e8ff, .9); }
  }
  if (o.boca) { g.fillStyle = MENINO.skin; g.beginPath(); g.ellipse(M, 206, 46, 24, 0, 0, 6.3); g.fill(); g.fillStyle = '#0a0204'; g.beginPath(); g.ellipse(M, 212, 30, 36, 0, 0, 6.3); g.fill(); blot(g, M, 212, 28, 0x000000, .9); }
  if (o.canto) { blot(g, M + 30, 212, 14, 0x3a2414, .85); g.fillStyle = 'rgba(52,32,18,.9)'; g.fillRect(M + 30, 214, 4, 22); }
  if (o.triste) { g.fillStyle = MENINO.skin; g.beginPath(); g.ellipse(M, 206, 40, 20, 0, 0, 6.3); g.fill(); g.strokeStyle = '#6a2a2a'; g.lineWidth = 4; g.beginPath(); g.moveTo(M - 22, 212); g.quadraticCurveTo(M, 198, M + 22, 212); g.stroke(); }
  T.needsUpdate = true; return T;
}
const ROSTO = {
  terra: (() => { const T = rostoMenino({ olhos: 'mortos' }), g = T.image.getContext('2d'), M = 256; blot(g, M, 210, 40, 0x3a2414, .95); g.fillStyle = '#2a1a0e'; g.beginPath(); g.ellipse(M, 206, 26, 13, 0, 0, 6.3); g.fill(); for (let i = 0; i < 7; i++) { const x = M + rr(-30, 30), y = 214 + rr(0, 8), L = rr(16, 40); g.fillStyle = 'rgba(52,32,18,.9)'; g.fillRect(x, y, rr(3, 6), L); } T.needsUpdate = true; return T; })(),
  fixo: rostoMenino({ olhos: 'fixo', palido: true }), boca: rostoMenino({ olhos: 'fixo', palido: true, boca: true }),
  chora: rostoMenino({ chora: true, canto: true, triste: true }), caio: rostoMenino({ canto: true, triste: true }),
};
const caioM = faceMat(caio), theoM = faceMat(theo);
// as mãos de barro: braços finos de criança saindo do assoalho em volta da cama
const barroM = mat({ map: terraT, tint: '#c89a70', glow: .12 });
const MAOS = [...Array(26)].map((_, i) => {
  const a = i / 26 * 6.283 + rr(-.2, .2), r = rr(.75, 1.25), x = 230 + BED.x + Math.cos(a) * r * .85, z = -1.3 + Math.sin(a) * r * 1.1;
  const g = group(scene, x, 0, z), m = group(g); g.rotation.y = rr(0, 6.28);
  new Build().box(.06, .38, .06, 0, .19, 0).box(.09, .08, .04, 0, .41, 0).at(0, .45, 0, 0, 0, 0).box(.015, .09, .015, -.03, .04, 0).box(.015, .1, .015, -.01, .05, 0).box(.015, .1, .015, .01, .05, 0).box(.015, .09, .015, .03, .04, 0).box(.02, .06, .02, -.05, -.0, 0).mesh(barroM, m);
  return { g, m, x, z, t0: rr(0, 1.1), w: rr(0, 6) };
});
const cel = group(scene), telaT = tex(128, 256, (g) => { shade(g, 0, 0, 128, 256, '#0a140c', '#102a14'); rect(g, 8, 40, 112, 150, '#1a3a1e'); g.fillStyle = '#6ad06a'; g.fillRect(20, 120, 88, 40); g.beginPath(); g.arc(40, 110, 16, 0, 6.3); g.fill(); words(g, '● CAM QUARTO', 64, 24, 13, '#ff6a6a'); words(g, '03:01', 64, 220, 22, '#d8ffd8'); }, { mip: false });
new Build().ink('#14121a').box(.074, .152, .009).mesh(mat({ env: .4 }), cel);
new Build().quad([-.033, -.07, .0052], [.033, -.07, .0052], [.033, .07, .0052], [-.033, .07, .0052]).mesh(mat({ map: telaT, unlit: true, glow: 1.3 }), cel);
const air = new Sprites(300, scene);

// ------------------------------------------------------------ poses (tudo a partir de t)
const v1 = new V3();
const lado = (p, x, z, ry, y = 0) => { p.g.position.set(x, y, z); p.g.rotation.set(0, ry, 0); };
const reachW = (p, sd, x, y, z, pole) => { p.g.updateMatrixWorld(true); const a = new V3(x, y, z); p.torso.worldToLocal(a); p.reach(sd, a.x, a.y, a.z, pole); };
const QX = 230, BX = QX + BED.x;
const T_ABRE = WTN(6, 'abriu') - .05, T_TREME = WTN(14, 'tremeu') - .1, T_DESL = WTN(15, 'deslizar') - .2, T_MAOS = WTN(17, 'mãos') - .3, T_PE = WTN(20, 'agarrou') - .1, T_SOME = WTN(21, 'sumiu') - .1;
function theoPos(t) {                                         // [x, y, z, rotação em z] do Theo deitado
  if (t < T_DESL) return [BX, .61, -.55, 0];
  if (t < T_MAOS) { const k = smooth(T_DESL, T_MAOS, t); return [BX + .7 * k, lerp(.61, .12, smooth(.5, 1, k)), -.55, -.4 * k]; }
  if (t < T_SOME) { const k = smooth(T_MAOS, T_PE, t); return [BX + .7 - .3 * k, .12, -.4, 0]; }
  const k = smooth(T_SOME, T_SOME + .45, t); return [BX + .4 - .4 * k, .12 - 1.8 * smooth(.4, 1, k), -.4 - .5 * k, 0];
}
function poseTudo(t) {
  for (const p of [helena, theo, caio]) p.g.visible = false; cel.visible = false;
  // a cama: o Theo de olhos abertos; a voz sai da boca dele; depois as mãos o levam
  const [tx, ty, tz, tr] = theoPos(t), treme = t >= T_TREME && t < T_SOME + .3 ? .012 * Math.sin(t * 61) : 0;
  theo.g.visible = t < T_SOME + .5; theo.g.position.set(tx + treme, ty, tz); theo.g.rotation.set(-Math.PI / 2, 0, tr); POSE.idle(theo, 0); theo.head.rotation.set(0, 0, 0);
  for (const s of ['L', 'R']) theo.arm[s].sh.rotation.set(0, 0, theo.arm[s].s * (t >= T_DESL ? .9 : .1));
  theoM.uniforms.map.value = t >= T_ABRE && t < EN(8) + .3 ? ROSTO.boca : ROSTO.fixo;
  const oco = t >= SN(24) - .1 && t < SN(27) - .1; for (const m of CAMA) m.visible = !oco; cobertor.visible = !oco;
  cobertor.position.set(BX + treme * .7, .68 + Math.abs(treme), -.88); cobertor.rotation.z = t >= T_DESL ? -.25 * smooth(T_DESL, T_MAOS, t) : 0;
  for (const h of MAOS) { const up = smooth(T_MAOS + h.t0, T_MAOS + h.t0 + .7, t) * (1 - smooth(T_SOME + .3, T_SOME + 1.2, t)); h.g.visible = up > 0; h.m.position.y = lerp(-.5, -.02, up); h.m.rotation.set(.25 * Math.sin(t * 5 + h.w), 0, .3 * Math.sin(t * 3.7 + h.w)); }
  // corredor (fala 2 e 3): o menino de costas; a Helena corre
  if (t < SN(4) - .1) {
    caio.g.visible = true; lado(caio, 290, -4.62, Math.PI); POSE.idle(caio, 0); caio.head.rotation.set(0, Math.PI * .92, 0); caioM.uniforms.map.value = ROSTO.caio;
    if (t >= SN(3) - .1) { helena.g.visible = true; const k = (t - SN(3)) / (EN(3) - SN(3)); lado(helena, 290 + .1, lerp(2.4, -.8, clamp(k)), Math.PI); POSE.walk(helena, t, 0, 1.6); helena.setMood('shock'); }
  }
  if (t < SN(2) - .1) { caio.g.visible = true; lado(caio, 201.6, 3.3, Math.PI); POSE.idle(caio, t * .3); caio.head.rotation.set(.05, 0, 0); caioM.uniforms.map.value = ROSTO.terra; }
  // quarto: a Helena ao lado da cama, o Caio atrás dela
  if (t >= SN(4) - .1) {
    helena.g.visible = true; caio.g.visible = t >= SN(9) - .1; caioM.uniforms.map.value = t >= SN(10) - .1 ? ROSTO.chora : ROSTO.caio;
    if (t < SN(11) - .1) { lado(helena, QX - .15, -1.15, -Math.PI / 2); helena.setMood('shock'); POSE.idle(helena, t); helena.head.rotation.set(.35, 0, 0); }
    else if (t < SN(19) - .1) { lado(helena, QX - .15, -1.15, Math.PI / 2 - .3); helena.setMood('shock'); POSE.idle(helena, t); helena.head.rotation.set(0, 0, 0); }
    else if (t < SN(22) - .1) { lado(helena, tx + .55, tz + .7, Math.PI + .6, -.5); helena.setMood('shock'); POSE.idle(helena, t * 2); helena.head.rotation.set(.4, 0, 0);
      const [fx, fy, fz] = t < T_SOME ? [tx + .05, ty + .05, tz + .05] : [BX + .45, .2, -.45]; reachW(helena, 'R', fx, fy, fz, [-.5, -.8, 0]); reachW(helena, 'L', fx + .05, fy + .05, fz + .1, [.5, -.8, 0]); }
    else { lado(helena, BX + .75, -1.3, -Math.PI / 2, -.62); helena.setMood('shock'); POSE.idle(helena, t * .5); helena.head.rotation.set(.75, 0, 0); helena.torso.rotation.set(.5, 0, 0); }
    if (t < SN(14) - .1) { lado(caio, QX + .45, -.95, t < SN(10) - .1 ? -Math.PI / 2 : -Math.PI / 2 - .2); POSE.idle(caio, t * .4); caio.head.rotation.set(-.2, 0, 0);
      if (t < SN(11) - .1) { const h = helena.torso.getWorldPosition(new V3()); reachW(caio, 'L', h.x + .15, h.y - .05, h.z + .1, [.6, -.8, 0]); reachW(caio, 'R', h.x + .15, h.y - .15, h.z - .1, [-.6, -.8, 0]); } }
    else if (t < SN(27) - .1) { lado(caio, QX + .7, .2, -Math.PI / 2 - .5); POSE.idle(caio, t * .4); caio.head.rotation.set(-.1, 0, 0); }
    else { lado(caio, BX + 1.15, -.85, -Math.PI / 2 - .8); POSE.idle(caio, t * 3); caio.head.rotation.set(-.15, 0, 0);
      helena.g.updateMatrixWorld(true); const h = helena.arm.L.hand.getWorldPosition(new V3()); reachW(caio, 'R', h.x + .02, h.y + .03, h.z, [-.6, -.8, 0]); reachW(caio, 'L', h.x - .02, h.y + .06, h.z + .02, [.6, -.8, 0]); }
  }
}

// ------------------------------------------------------------ câmera e planos
const C = stage.cam;
function cam(px, py, pz, lx, ly, lz, fov = 45, roll = 0) { C.position.set(px, py, pz); C.up.set(0, 1, 0); C.lookAt(lx, ly, lz); if (roll) C.rotateZ(roll); C.fov = fov; }
const rosto = (p) => { const v = p.head.getWorldPosition(new V3()), s = p.g.scale.y; v.y += p.H * .5 * s; return v; };
const rostoDeitado = (p) => p.head.localToWorld(new V3(0, p.H * .5, 0));
function frente(p, d, side = 0, dy = 0, fov = 40, roll = 0) { const r = rosto(p), a = p.g.rotation.y + p.head.rotation.y, fx = Math.sin(a), fz = Math.cos(a); cam(r.x + fx * d + fz * side, r.y + dy, r.z + fz * d - fx * side, r.x, r.y, r.z, fov, roll); }
const sobreTheo = (d, fov) => { const r = rostoDeitado(theo); cam(r.x + .08, r.y + d, r.z + .12, r.x, r.y, r.z, fov); };
const CAMQ = [230 + 1.9, 2.42, 2.05];
const NOITE = 'cam';
const SHOTS = [
  [0, 'sala', (t, u) => frente(caio, .55 - .1 * Math.min(u, 1.5), 0, -.06, 38)],                                                                 // terra na boca
  [SN(2) - .08, 'corr', (t, u) => cam(290 + .1, 1.4, 1.2 - .4 * u, 290, 1.0, -4.6, 40)],                                          // um no corredor
  [WTN(2, 'um', 1) - .08, NOITE, (t, u) => cam(...CAMQ, BX, .5, -1.3, 50 - 4 * u)],                                               // um na cama
  [SN(3) - .1, 'corr', (t, u) => { const r = rosto(helena); cam(r.x + .2 + .03 * Math.sin(t * 19), r.y + .1 + .03 * Math.sin(t * 23), r.z - 1.3, r.x, r.y - .05, r.z, 50); }],   // correu
  [SN(4) - .1, 'quarto', (t, u) => cam(QX - .3, 1.7, -.2, BX, .55, -1.5, 46)],                                                    // olhos abertos
  [WTN(5, 'gelado') - .1, 'quarto', (t, u) => sobreTheo(.6 - .08 * u, 40)],                                                    // gelado
  [SN(6) - .1, 'quarto', (t, u) => sobreTheo(.55, 40)],                                                                            // a boca abriu
  [SN(7) - .1, 'quarto', (t, u) => sobreTheo(.62 - .1 * u, 38)],                                                                  // voz de mulher
  [SN(8) - .1, 'quarto', (t, u) => sobreTheo(.45, 40)],                                                                            // devolve o meu
  [SN(9) - .1, 'quarto', (t, u) => cam(QX + 1.5, 1.4, .9, QX - .1, 1.0, -1.1, 46)],                                               // a puxou para trás
  [SN(10) - .1, 'quarto', (t, u) => frente(caio, .55 - .05 * u, .05, -.02, 40)],                                                  // não toca
  [SN(11) - .1, 'quarto', (t, u) => frente(helena, .65, -.08, 0, 40)],                                                            // quem é você
  [SN(12) - .1, 'quarto', (t, u) => frente(caio, .6, .05, -.02, 40)],                                                             // meu nome é Caio
  [SN(13) - .1, 'quarto', (t, u) => frente(caio, .5 - .08 * Math.min(u, 1.2), 0, -.03, 38)],                                                    // trinta anos
  [SN(14) - .1, 'quarto', (t, u) => cam(QX + .6, 1.3, .6, BX, .45, -1.2, 48)],                                                    // o colchão tremeu
  [SN(15) - .1, 'quarto', (t, u) => cam(QX + .4, .9, .3, BX + .3, .4, -.8, 46)],                                                  // deslizar
  [SN(16) - .1, 'quarto', (t, u) => cam(BX + 1.1, .18, .2, BX, .15, -1.3, 50)],                                                   // puxava por baixo
  [SN(17) - .1, 'quarto', (t, u) => cam(BX + 1.6, 1.0 + .3 * u, .9, BX + .2, .1, -1.2, 52)],                                     // mãos
  [WTN(17, 'pequenas') - .1, 'quarto', (t, u) => cam(BX + 1.0, .75, .15, BX + .45, .12, -.6, 42)],       // sujas de barro
  [SN(18) - .1, 'quarto', (t, u) => cam(BX + 1.3, .12, -.2, BX + .3, .2, -1.4, 50)],                                              // saindo do assoalho
  [SN(19) - .1, 'quarto', (t, u) => frente(helena, .6, .1, 0, 42)],                                                               // Theo! Theo!
  [SN(20) - .1, 'quarto', (t, u) => cam(BX + .5, 1.6, 1.0, BX + .4, .1, -.45, 46)],                                              // agarrou o pé
  [SN(21) - .1, 'quarto', (t, u) => cam(BX + .4, 1.7, 1.1, BX + .2, 0, -.7, 50)],                                                 // sumiu
  [SN(22) - .1, 'quarto', (t, u) => cam(QX + 1.6, 1.8, 1.9, BX, .4, -1.2, 52)],                                                   // silêncio
  [SN(23) - .1, 'quarto', (t, u) => cam(BX + 1.6, .5, -.3, BX + .6, .3, -1.3, 46)],                                               // olhou embaixo
  [SN(24) - .1, 'poco', (t, u) => cam(320.7, PY + 1.3, 1.25, 320, PY - .5, 0, 50 - 6 * u)],                                   // só terra, uma escada
  [WTN(24, 'escada') - .1, 'poco', (t, u) => cam(320.05, PY + 1.5, 1.0, 320, PY - 1.0, -.25, 44 - 6 * u)],
  [SN(25) - .1, 'poco', (t, u) => cam(320.02, PY + .55 - .45 * Math.min(u, 1.5), .45 - .2 * Math.min(u, 1.5), 320, .9, -.7, 48)],                                      // do fundo
  [SN(27) - .1, 'quarto', (t, u) => cam(BX + 2.2, 1.1, .4, BX + .9, .55, -1.0, 44)],   // a mão dela
  [SN(28) - .1, 'quarto', (t, u) => frente(caio, .5 - .06 * u, 0, -.02, 38)],                                                     // não diz
];
const shotAt = (t) => { let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1][0]) i++; return i; };
const SET = { sala: [200, SALA.L], quarto: [230, QUARTO.L], cam: [230, QUARTO.L], corr: [290, CORR.L], poco: [320, POCO.L] };

// ------------------------------------------------------------ camada Reels
const FALA = [8, 10, 11, 12, 13, 19, 26, 28];
const KEY = /^(theo|terra|boca|dois|corredor|cama|helena|quarto|abertos|piscar|gelado|sozinha|voz|mulher|devolve|meu|menino|puxou|toca|dentro|você|filho|caio|trinta|anos|volta|colchão|tremeu|deslizar|baixo|mãos|dezenas|barro|assoalho|agarrou|pé|sumiu|silêncio|embaixo|chão|escada|descendo|fundo|cantarolou|diz|apertou|tremendo|deus)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|das|dos|que|pro|pra|se|um|uma|em|na|no|nas|nos|por|não|às|só|é|com|para|ele|ela|mas|me|meu|seu)$/i;
const SEM_LEGENDA = () => false;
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
  { t: WTN(2, 'dois'), e: WTN(2, 'um') - .05, txt: 'DOIS', stamp: true },
  { t: WTN(5, 'gelado'), e: EN(5) + .3, txt: 'GELADO', stamp: true },
  { t: WTN(7, 'mulher'), e: EN(7) + .25, txt: 'DE MULHER', red: true },
  { t: WTN(12, 'caio'), e: EN(12) + .25, txt: 'CAIO', stamp: true },
  { t: WTN(13, 'trinta'), e: EN(13) + .3, txt: '30 ANOS', red: true },
  { t: WTN(17, 'mãos'), e: WTN(17, 'dezenas'), txt: 'MÃOS', stamp: true },
  { t: WTN(21, 'sumiu'), e: EN(21) + .3, txt: 'SUMIU', stamp: true },
  { t: WTN(24, 'terra'), e: WTN(24, 'e', 1) - .05, txt: 'SÓ TERRA', red: true },
  { t: WTN(28, 'diz', 1), e: END + 1, txt: 'NÃO DIZ', stamp: true },
];
const PUNCH = [.2, WTN(1, 'terra'), WTN(2, 'dois'), WTN(2, 'um', 1), WTN(3, 'correu'), WTN(4, 'abertos'), WTN(5, 'gelado'), WTN(6, 'abriu'), WTN(7, 'mulher'), WTN(8, 'devolve'), WTN(9, 'puxou'), WTN(10, 'toca'),
  WTN(11, 'você'), WTN(12, 'caio'), WTN(13, 'trinta'), WTN(14, 'tremeu'), WTN(15, 'deslizar'), WTN(17, 'mãos'), WTN(17, 'barro'), WTN(18, 'assoalho'), WTN(19, 'theo'), WTN(20, 'agarrou'), WTN(21, 'sumiu'), WTN(24, 'terra'), WTN(24, 'escada'), WTN(26, 'filho'), WTN(28, 'diz', 1)];
const FLASH = [WTN(5, 'gelado'), WTN(8, 'devolve'), WTN(13, 'trinta'), WTN(17, 'mãos'), WTN(21, 'sumiu')];
const TNAO = WTN(28, 'diz', 1);
const FADES = [[EN(8) + .05, EN(8) + .1, EN(8) + .55, EN(8) + .6, 1], [TNAO + .25, TNAO + .3, END, END + 1, 1]];
const CTA = EN(28) + .6;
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
  if (noite) $('camh').textContent = `03:01:${String(Math.floor(t * 1.7) % 60).padStart(2, '0')}`;
  const df = since(t, FLASH); flashEl.style.opacity = df < .2 ? (.85 * (1 - df / .2)).toFixed(3) : 0;
  let f = 0;
  for (const [a, b, c, d, o] of FADES) if (t >= a && t < d) f = Math.max(f, o * (t < b ? (t - a) / (b - a) : t < c ? 1 : (d - t) / (d - c)));
  fadeEl.style.opacity = f.toFixed(3);
  ctaEl.style.visibility = t >= CTA ? 'visible' : 'hidden'; if (t >= CTA) ctaEl.style.transform = `scale(${1 + .3 * Math.exp(-(t - CTA) * 12)})`;
}

// ------------------------------------------------------------ um quadro, só a partir de t
function pose(t) {
  const [t0, set, plano] = SHOTS[shotAt(t)], [X, L] = SET[set];
  mood(MOOD_IN); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  poseTudo(t);
  lampsNear(L, X, 0);
  if (set === 'corr') { flashLight(1, 290, 2.2, -3.4, 3.6, .28, .34, .6); flashLight(2, 290, 1.8, 0, 4, .3, .28, .3); }
  if (set === 'quarto') { flashLight(1, QX - .25, .8, -1.6, 2.6, .8, .45, .22); flashLight(2, QX + .8, 2.2, .4, 4.5, .35, .38, .55); }
  if (set === 'poco') flashLight(3, 320, 1.2, -.2, 2.6, 1.0, .5, .2);
  plano(t, t - t0);
  const k = kick(t); C.fov *= 1 - .13 * k; C.rotateZ(.02 * k * Math.sin(t * 50)); C.updateProjectionMatrix();
  air.begin();
  if (set === 'quarto' && t >= T_MAOS && t < T_SOME + 1) for (let i = 0; i < 30; i++) { const h = MAOS[i % MAOS.length], a = mod(t * .9 + i / 30, 1); air.put(3, h.x + .05 * Math.sin(i), .02 + a * .3, h.z + .05 * Math.cos(i), .04, .3, .2, .1, .8 * (1 - a)); }
  if (set === 'poco') for (let i = 0; i < 8; i++) air.put(1, 320 + .1 * Math.sin(i * 2.3), .8 + .05 * Math.sin(t + i), -.25 + .08 * Math.cos(i), .7, 1, .5, .15, .55 + .15 * Math.sin(t * 3 + i), { add: 1 });
  air.end();
}
// capa: o Theo deitado, olhos fixos e a boca escancarada de onde sai a voz
const CAPAS = { A: ['ELE NÃO É', 'SEU FILHO', 'e sabe o <span class="red">SEU NOME</span>'], B: ['A VOZ SAIU', 'DA BOCA', 'DELE. ERA <span class="red">DE MULHER</span>'] };
function poseCapa() {
  mood(MOOD_IN); for (let k = 0; k < 6; k++) flashLight(k, 0, -99, 0, 1, 0, 0, 0);
  for (const p of [helena, caio]) p.g.visible = false; cel.visible = false; for (const h of MAOS) h.g.visible = false;
  theo.g.visible = true; theo.g.position.set(BX, .61, -.55); theo.g.rotation.set(-Math.PI / 2, 0, 0); POSE.idle(theo, 0); theo.head.rotation.set(0, 0, 0); theoM.uniforms.map.value = ROSTO.boca;
  lampsNear(QUARTO.L, 230, 0); const r = rostoDeitado(theo); flashLight(0, r.x + .2, r.y + .35, r.z + .3, 1.6, 1.6, .8, .4);
  cam(r.x + .05, r.y + .5, r.z + .2, r.x, r.y, r.z - .02, 40); C.up.set(0, 0, -1); C.lookAt(r.x, r.y, r.z - .02);
  C.updateProjectionMatrix(); air.begin(); air.end();
}
function capa() {
  const c = CAPAS[SPEC.capa]; for (const id of ['cap', 'big', 'top', 'cta', 'parte', 'camui']) $(id).style.visibility = 'hidden';
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  $('l1').innerHTML = c[0]; $('l2').innerHTML = c[1]; $('l3').innerHTML = c[2];
  const a = $('arrow'); a.style.left = '640px'; a.style.top = '1010px'; a.style.transform = 'rotate(10deg)';
}
function renderAt(t) {
  if (SPEC.capa) { stage.render(.5, poseCapa, { ghost: 0 }); capa(); return; }
  const [t0, set] = SHOTS[shotAt(t)]; stage.render(t, pose, { ghost: t - 1 / 45 < t0 ? 0 : .22, back: 1 / 45 }); overlay(t, set);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);