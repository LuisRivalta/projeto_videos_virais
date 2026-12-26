// Elenco e pecas da parte 2. Cada bloco (b1, b2) tem um cenario; o tempo e o da narracao inteira, cortado por trecho().
import { THREE, V, toon, mk, caixa, halo, clamp, ELENCO } from 'anime';
import tl from './timeline.js';
const q30 = (x) => Math.round(x * 30) / 30;
export const T = [0, q30(tl.linhas[8].s - .08), q30(tl.total)];   // bloco 1: templo; bloco 2: portao e floresta
export const DESTAQUE = ['interrogação', 'boa', 'era', 'magia', 'nada', 'faísca', 'Rick', 'fogo', 'minuto', 'trabalho', 'qualquer', 'coisa', 'muro', 'protege', 'hoje', 'floresta', 'portão', 'cara', 'Frio', 'fome', 'celular', 'sinal', 'laranja', 'fogueira', 'comida', 'ogro', 'brasa', 'Correr', 'soquei', 'panela', 'queimou', 'piscou', 'tapa', 'árvore', 'levantar', 'punho', 'chamas'];
// corta a narracao por palavra: uma fala pode comecar num bloco e terminar no outro
export const trecho = (k) => { const a = T[k], b = T[k + 1]; return { total: b - a, linhas: tl.linhas.map((l) => { const w = l.w.map((q, i) => ({ ...q, w: pontua(l, i), t: q.t - a })).filter((q) => q.t >= -.02 && q.t < b - a - .02); if (w.length) w[w.length - 1].w = w[w.length - 1].w.replace(/[.,!?:]+$/, ''); return { ...l, w, s: Math.max(0, l.s - a), e: Math.min(b, l.e) - a }; }).filter((l) => l.w.length) }; };
const pontua = (l, i) => { const p = l.texto.split(/\s+/), w = l.w[i].w; return p.length === l.w.length && i < p.length - 1 ? p[i] : w; };
// templo com menos branco, para as cores dos poderes aparecerem
export const TEMPLO = { nevoa: { cor: 0xb4c4e6, d: .022 }, grade: { exp: .7, sat: 1.25, vinheta: .55 } };
export const DAVI = { nome: 'Davi', rasgos: 0, pele: 0xe0a582, cabelo: { tipo: 'curto', cor: 0x5a3622 }, olhos: { olho: 0xb06a2a }, tronco: { tipo: 'moletom', cor: 0xf2b41e, cor2: '#ffffff' }, calca: { tipo: 'justa', cor: 0x2f4668 }, pes: { tipo: 'tenis', cor: 0xf2f2f2 }, detalhe: 0xffffff };
export const OGRO = { ...ELENCO.bruto, nome: 'Ogro de brasa', rasgos: 0, arma: null, armaE: null, pele: 0x9a2c20, musculo: 1.2, larg: 1.2, esc: 1.4, cabelo: { tipo: 'careca', cor: 0x2a0c08 }, olhos: { olho: 0xffb020, sobL: 40, blush: 0 }, cara: { base: 'bravo', brilho: 1 }, chapeu: { tipo: 'chifres', cor: 0x2a1a1c }, calca: { tipo: 'bufante', cor: 0x3a2230 }, detalhe: 0xff7a20 };
export const RICK = { nome: 'Rick', rasgos: 0, capa: { cor: 0x5a1a24, comp: .8 }, pele: 0xeab692, cabelo: { tipo: 'espetado', cor: 0xf0cc50 }, olhos: { olho: 0xd84a20 }, cara: 'confiante', tronco: { tipo: 'jaqueta', cor: 0xb8242c, cor2: '#f0c040' }, calca: { tipo: 'justa', cor: 0x2a2430 }, pes: { tipo: 'bota', cor: 0x3a2620 }, detalhe: 0xf0c040, cinto: { cor: 0xf0c040 }, fase: 1.3 };
export const LINA = { nome: 'Lina', rasgos: 0, capa: { cor: 0x2a5a9a, comp: .8 }, pele: 0xf2c4a6, cabelo: { tipo: 'longo', cor: 0x9adcf4 }, olhos: { cilios: true, olho: 0x3a90d8 }, tronco: { tipo: 'quimono', cor: 0xeef4fc, cor2: '#3a86d8' }, calca: { tipo: 'justa', cor: 0x2a4a80 }, saia: { cor: 0x3a78c8, comp: .5, abre: .1 }, pes: { tipo: 'bota', cor: 0x2a4a80 }, detalhe: 0x3a86d8, cinto: { cor: 0x3a86d8, pontas: true }, fase: 2.4 };
export const BENTO = { nome: 'Bento', rasgos: 0, capa: { cor: 0x4a2a7a, comp: .8 }, pele: 0x8a5a3c, musculo: .6, larg: 1.05, cabelo: { tipo: 'moicano', cor: 0x7a3ad0 }, olhos: { olho: 0xe8c020 }, cara: 'confiante', tronco: { tipo: 'regata', cor: 0x2a2634, cor2: '#e8c020' }, calca: { tipo: 'larga', cor: 0x4a3a6a }, pes: { tipo: 'bota', cor: 0x2a2030 }, bracadeira: { cor: 0xe8c020 }, detalhe: 0xe8c020, fase: 3.1 };
export const MESTRE = { nome: 'Mestra', rasgos: 0, pele: 0xd8a488, cabelo: { tipo: 'coque', cor: 0xb8b8c4 }, olhos: { cilios: true, olho: 0x6a5a90 }, cara: 'frio', tronco: { tipo: 'quimono', cor: 0xf4f0e6, cor2: '#d8a030' }, calca: { tipo: 'justa', cor: 0xe8e0d0 }, saia: { cor: 0xf4f0e6, comp: .85, abre: .1 }, pes: { tipo: 'bota', cor: 0xb08a40 }, detalhe: 0xd8a030, cinto: { cor: 0xd8a030, pontas: true }, capa: { cor: 0x4a3a80, comp: 1 }, arma: { tipo: 'cajado', brilho: 0xffe0a0 }, fase: .6 };
// textura com o "?" (ou outra letra) que flutua no cristal
const letra = (s, cor) => { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.font = '800 430px M, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = cor; g.shadowBlur = 46; g.lineJoin = 'round'; g.lineWidth = 44; g.strokeStyle = '#1a0810'; g.strokeText(s, 256, 276); g.shadowBlur = 0; g.fillStyle = cor; g.fillText(s, 256, 276); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
// cristal da cerimonia: pedestal + pedra que muda de cor. estados: [[t, cor, forca]]; pergunta(t0,t1) mostra o "?"
export function cristal(P, x = 0, z = 0) {
  const G = new THREE.Group(), pedra = toon(0xe8e6f0, { traco: .5, esc: 4 }), ouro = toon(0xe8b840, { metal: .6 }); G.position.set(x, 0, z); P.cena.add(G);
  const b = caixa(pedra, G, .62, .14, .62); b.position.y = .07; const c = mk(new THREE.CylinderGeometry(.17, .23, .74, 32), pedra, G); c.position.y = .5; const an = mk(new THREE.TorusGeometry(.2, .03, 12, 40), ouro, G); an.rotation.x = Math.PI / 2; an.position.y = .88;
  const mat = new THREE.MeshStandardMaterial({ color: 0x7f9ad0, roughness: .12, metalness: .1, emissive: 0xffffff, emissiveIntensity: 0, flatShading: true }), g = new THREE.Group(); g.position.y = 1.3; G.add(g);
  const o = mk(new THREE.OctahedronGeometry(.25, 0), mat, g); o.scale.set(.82, 1.3, .82); for (let i = 0; i < 3; i++) { const q = mk(new THREE.OctahedronGeometry(.075, 0), mat, g), a = i * 2.09; q.position.set(Math.cos(a) * .27, -.2, Math.sin(a) * .27); q.scale.y = 1.6; }
  const h = halo(new THREE.Color(1, 1, 1), 1.5); g.add(h); const fora = [], CT = new THREE.Color(), est = [[-1, 0xaac4ff, .25]], perg = [];
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(.62, .62), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, depthTest: false })); pl.position.y = 2.05; pl.renderOrder = 20; pl.visible = false; G.add(pl); let tex;
  P.antes.push((t) => { let i = 0; while (i + 1 < est.length && est[i + 1][0] <= t) i++; const [t0, cor, f] = est[i], k = clamp((t - t0) / .12), pulso = 1 + .12 * Math.sin(t * 9), pico = t0 > 0 ? Math.max(0, 1 - (t - t0) / .35) : 0; G.visible = !fora.some(([a, b]) => t >= a && t < b); mat.color.set(0x7f9ad0).lerp(CT.set(cor), clamp(f - .3)); mat.emissive.set(cor); mat.emissiveIntensity = f * k * pulso * .8 + pico * f; h.material.uniforms.c.value.set(cor); h.material.uniforms.i.value = f * k * .22 + pico * .3; g.rotation.y = t * .9; g.position.y = 1.3 + Math.sin(t * 1.6) * .03;
    const q = perg.find(([a, b]) => t >= a && t < b); pl.visible = !!q; if (q) { pl.material.map = (tex ||= letra('?', '#ff2038')); const u = clamp((t - q[0]) / .16); pl.scale.setScalar((.4 + .6 * u) * (1 + .25 * Math.max(0, 1 - Math.abs(u - 1) * 6)) + .03 * Math.sin(t * 8)); pl.quaternion.copy(P.cam.quaternion); } });
  return { topo: V(x, 1.32, z), cor: (t, c, f = 1) => { est.push([t, c, f]); est.sort((a, b) => a[0] - b[0]); P.fx.luz(t, 1.1, V(x, 1.4, z + .3), c, 3 * f); }, some: (a, b) => fora.push([a, b]), pergunta: (a, b) => perg.push([a, b]) };
}
export const carimbo = (P, t0, t1, html, y = 430, tam = 118) => { P.hud.titulo(t0, t1, html, { y, tam }); };

// celular na mao de A (ou caido no chao entre os tempos de chao); tela acesa com a conversa
export function celular(P, A, de, ate, chao) {
  const G = new THREE.Group(); P.cena.add(G); const c = document.createElement('canvas'); c.width = 256; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#101a34'; g.fillRect(0, 0, 256, 512); g.textAlign = 'center'; g.fillStyle = '#ffffff'; g.font = '800 70px M, sans-serif'; g.fillText('23:47', 128, 128); g.strokeStyle = '#ff4a5a'; g.lineWidth = 15; g.beginPath(); g.arc(128, 262, 56, 0, 7); g.moveTo(89, 223); g.lineTo(167, 301); g.stroke(); g.fillStyle = '#ff6a78'; g.font = '800 40px M, sans-serif'; g.fillText('SEM SINAL', 128, 396); g.fillStyle = '#b8c4e8'; g.font = '800 30px M, sans-serif'; g.fillText('bateria 6%', 128, 456);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const corpo = caixa(toon(0x1a1c2c, { metal: .4 }), G, .085, .165, .012, { fino: true }), tela = new THREE.Mesh(new THREE.PlaneGeometry(.076, .152), new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(.62, .64, .72) })); tela.position.z = .0085; G.add(tela); G.scale.setScalar(1.35);
  P.antes.push((u) => { const nc = chao && u >= chao[0] && u < chao[1]; G.visible = nc || (u >= de && u < ate); if (nc) { G.position.copy(chao[2]); G.rotation.set(-Math.PI / 2, 0, .5); return; } const [a, m] = A.trecho(u, 'd'), v = A.raiz(u).vira * Math.PI / 180; G.position.copy(m).add(V(0, .085, 0)); G.rotation.set(0, v + Math.PI, 0); G.rotateX(-.55); });
  return G;
}
// caminhao que vem pela rua no sentido +z. z(t) = posicao da frente
export function caminhao(P, z, de, ate) {
  const C = new THREE.Group(); P.cena.add(C); C.rotation.y = Math.PI / 2; const verm = toon(0xb82c34, { traco: .4 }), cin = toon(0x9aa0b8, { metal: .5 }), pre = toon(0x14141c, {}), vid = toon(0x3a5a8a, { metal: .6 });
  const pec = (m, w, h, d, x, y, zz) => { const q = caixa(m, C, w, h, d); q.position.set(x, y, zz); }; pec(verm, 1.7, 2.1, 2.2, .85, 1.55, 0); pec(cin, 5, 2.7, 2.3, 4.5, 1.95, 0); pec(vid, .06, .8, 1.8, -.02, 1.95, 0); pec(cin, .2, .3, 2.25, -.06, .6, 0); for (let i = 0; i < 4; i++) pec(pre, .05, .05, 1.1, -.02, .95 + i * .11, 0);
  for (const x of [.9, 3.6, 5.9]) for (const zz of [-1, 1]) { const r = mk(new THREE.CylinderGeometry(.48, .48, .3, 28).rotateX(Math.PI / 2), pre, C); r.position.set(x, .48, zz); }
  for (const zz of [-.8, .8]) { const f = new THREE.Mesh(new THREE.CircleGeometry(.17, 24).rotateY(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.6, 3.6) })); f.position.set(-.08, .95, zz); C.add(f); const h = halo(new THREE.Color(1, .92, .7), 2.6); h.position.set(-.25, .95, zz); C.add(h); }
  P.antes.push((t) => { C.visible = t >= de && t < ate; C.position.set(0, 0, z(t)); }); return C;
}

// portao da cidade: muro de pedra e duas folhas de madeira. abre(t) = 1 aberto, 0 fechado; some depois de ate
export function portao(P, z, ate, abre) {
  const G = new THREE.Group(); G.position.z = z; P.cena.add(G); const pd = toon(0x5a6080, { traco: .8, esc: 4 }), pe = toon(0x464c6a, { traco: .8, esc: 4 }), md = toon(0x5a3a28, { traco: .9, esc: 5 }), fe = toon(0x2a2c3c, { metal: .7 });
  const pec = (m, pai, w, h, d, x, y, zz = 0) => { const q = caixa(m, pai, w, h, d); q.position.set(x, y, zz); return q; };
  for (const s of [-1, 1]) { pec(pd, G, 6, 4.4, .5, s * 4.35, 2.2); for (let i = 0; i < 6; i++) pec(pe, G, .56 + (i % 2) * .16, .52, .66, s * 1.52, .27 + i * .54); for (let i = 0; i < 5; i++) pec(pd, G, .62, .5, .56, s * (1.7 + i * 1.15), 4.6); for (let i = 0; i < 9; i++) pec(pe, G, .7, .3, .56, s * (2.4 + (i * 1.7) % 3), .5 + i * .42); }
  pec(pd, G, 2.8, 1.35, .5, 0, 3.75); pec(pe, G, 3.4, .36, .7, 0, 3.2); pec(pd, G, .62, .5, .56, 0, 4.6);
  const luzT = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 3.2), new THREE.MeshBasicMaterial({ color: new THREE.Color(.8, .4, .13) })); luzT.position.set(0, 1.6, -.3); G.add(luzT);
  const folhas = [-1, 1].map((s) => { const f = new THREE.Group(); f.position.set(s * 1.26, 0, .1); G.add(f); for (let i = 0; i < 4; i++) pec(md, f, .3, 3.05, .14, -s * (.17 + i * .305), 1.54); for (const y of [.55, 1.5, 2.5]) pec(fe, f, 1.2, .13, .2, -s * .62, y); const a = mk(new THREE.TorusGeometry(.11, .025, 10, 24), fe, f); a.position.set(-s * 1.02, 1.25, .13); return [f, s]; });
  P.antes.push((t) => { G.visible = t < ate; const k = abre(t); for (const [f, s] of folhas) f.rotation.y = s * k * 1.75; });
  return G;
}
