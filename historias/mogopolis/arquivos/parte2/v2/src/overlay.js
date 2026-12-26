// Camada Reels: legenda, textos gigantes, soco de zoom, flash, escuros, tela final e textos das capas.
import TLD from '../timeline.js';
export const TL = TLD.linhas, END = TLD.total;
export const S = n => TL[n - 1].s, E = n => TL[n - 1].e;
const cl = w => w.toLowerCase().replace(/[.,:!?…]/g, '');
export const WT = (n, w) => { const x = TL[n - 1].w.find(o => cl(o.w) === w); if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };
const smooth = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

const SUB = { 'Íts': "IT'S", 'ôuver': 'OVER', 'mógger': 'MOGGER', 'Tchéd': 'CHAD', 'Míuin': 'MEWING', 'míuin': 'MEWING', 'bléquipil': 'BLACKPILL', 'Ôuver': 'OVER' };   // a voz lê do jeito que se fala
const KEY = /^(velho|mewing|sessenta|calado|língua|pronto|perdi|azul|dormir|vermelha|acordar|preta|blackpill|verdade|nunca|metade|tamanho|topo|partiu|betinho|chad|queixo|queixos|céu|falou|acordou|mandíbulo|primeiro|mogger|furinho|imposto|meu|voando|batata|lisa|clavicular|tudo|bebê|garantia|gigante|mogado|força|beta|over|novo|porta|orgulho|ajuda|betinha|pombo|dente|torto|reparou|fechadura|chave|girou|abriu|alguém|dentro|não)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|que|pra|pro|se|um|uma|em|na|no|dele|foi|íts|boun)$/i;
const CH = [];
TL.forEach(L => {
  let cur = null; const orig = L.texto.split(/\s+/), fim = i => orig.length === L.w.length && /[.,?!]$/.test(orig[i]);   // a legenda quebra na pontuação
  L.w.forEach((w, i) => {
    const raw = w.w.replace(/[.,:!?…]/g, ''), txt = SUB[raw] ?? raw;
    const full = cur && (((cur.words.length >= 3 || cur.len + txt.length > 13) && !cur.glue) || cur.words.length >= 4 || cur.len + txt.length > 17);
    if (!cur || full) { cur = { t: w.t, words: [], len: 0 }; CH.push(cur); }
    cur.words.push(txt); cur.len += txt.length + 1; cur.glue = GLUE.test(raw); if (fim(i) && raw.length > 1) cur = null;
  });
  CH.at(-1).lineEnd = L.e;
});
CH.forEach((c, i) => {
  const nx = CH[i + 1]; c.e = c.lineEnd !== undefined ? c.lineEnd + 0.2 : nx.t; if (nx && c.e > nx.t) c.e = nx.t;
  c.html = c.words.map(w => KEY.test(w) ? `<span class="k">${w.toUpperCase()}</span>` : w.toUpperCase()).join(' ');
});
const R = '#ff2a3a', Y = '#ffe21a', GR = '#5cf07a', PK = '#ff5ab0', CY = '#5ce0ff';
export const BPM = 130 * 4 / 3, B = 60 / BPM, BR = 60 / 130, DROP = E(27) + 0.5;     // o grave entra aqui e os cortes seguem a batida
export const MOG = WT(15, 'mogado'), REV = E(15) + 0.12, FIM = E(28) + 1.75;
const BIG = [
  { t: WT(1, 'betinho') + B * 3 - 0.05, e: WT(1, 'e') - 0.05, txt: 'CHAD', c: R, st: 1 },
  { t: WT(1, 'queixo'), e: E(1) + 0.1, txt: 'QUEIXO', sub: 'NÃO IDENTIFICADO', c: '#fff' },
  { t: WT(2, 'falou'), e: E(2) + 0.2, txt: 'FALOU?!', c: Y, st: 1 },
  { t: WT(4, 'mandíbulo'), e: WT(4, 'primeiro') - 0.1, txt: 'MANDÍBULO', sub: 'O MOGGER ORIGINAL' },
  { t: WT(4, 'mógger'), e: E(4) + 0.15, txt: '10.000 a.C.', c: '#fff' },
  { t: WT(5, 'furinho'), e: E(5) + 0.2, txt: 'CABE TUDO', c: Y, st: 1 },
  { t: WT(8, 'queixos'), e: E(8) + 0.2, txt: 'TCHAU, QUEIXO', c: Y, st: 1 },
  { t: WT(9, 'batata'), e: E(9) + 0.25, txt: 'BATATA', c: '#ffc060', st: 1 },
  { t: WT(10, 'lisa'), e: E(10) + 0.25, txt: 'LISA', c: Y, st: 1 },
  { t: WT(11, 'perdeu'), e: E(11) + 0.1, txt: '-1 QUEIXO', c: R, st: 1 },
  { t: S(12), e: E(12) + 0.25, txt: 'NÃÃÃO!', c: '#fff', st: 1 },
  { t: WT(13, 'queixo'), e: WT(13, 'ainda') - 0.1, txt: 'ÚLTIMO', sub: 'QUEIXO DA CIDADE', c: GR },
  { t: MOG, e: MOG + 0.58, txt: 'MOGADO', c: R, st: 1 },
  { t: MOG + 0.6, e: WT(15, 'voltou') - 0.1, txt: 'BYE BYE', sub: '🤫👋', c: '#fff' },
  { t: WT(15, 'voltou') - 0.05, e: REV - 0.02, nf: [2.15, 1.5], d: 1.0, suf: ' m', c: R },
  { t: REV, e: REV + BR, txt: 'CHAD', c: R }, { t: REV + BR, e: REV + BR * 2, txt: 'CHADLITE', c: Y }, { t: REV + BR * 2, e: REV + BR * 3, txt: 'NORMIE', c: CY }, { t: REV + BR * 3, e: REV + BR * 4, txt: 'SUB 3', c: '#9a9aa8' },
  { t: REV + BR * 4 + 0.3, e: S(16) - 0.18, txt: 'GARANTIA', sub: 'VENCEU AGORA', c: R },
  { t: WT(16, 'íts'), e: WT(16, 'de') - 0.05, txt: "IT'S OVER", c: R },
  { t: WT(16, 'de'), e: E(16) + 0.3, txt: 'DE NOVO', c: R, st: 1 },
  { t: WT(18, 'sem') + 0.05, e: E(18) + 0.1, txt: 'SUB 5', sub: 'EX-MOGGER', c: '#c8c8d8' },
  { t: WT(21, 'mestre') - 0.05, e: WT(21, 'sessenta') - 0.12, txt: 'MESTRE|MEWING', c: Y },
  { t: WT(21, 'sessenta') - 0.05, e: WT(21, 'língua') - 0.16, n: [0, 60], d: 0.8, suf: ' ANOS', sub: 'SEM FALAR NADA', c: '#fff' },
  { t: S(22) - 0.05, e: WT(22, 'perdi') - 0.1, txt: 'ELE FALOU?!', c: Y, st: 1 },
  { t: WT(22, 'míuin'), e: E(22) + 0.3, txt: '-60 ANOS', sub: 'DE MEWING', c: R, st: 1 },
  { t: WT(23, 'dormir') - 0.05, e: E(23) - 1.45, txt: 'DORME', c: '#7ab8ff', st: 1 },
  { t: WT(23, 'acordar') - 0.05, e: E(23) + 0.2, txt: 'ACORDA', c: '#ff6a5a', st: 1 },
  { t: S(25), e: WT(25, 'quem') - 0.14, txt: 'BLACKPILL', sub: 'ITEM LENDÁRIO', c: '#c88aff' },
  { t: WT(25, 'nunca') + 0.05, e: E(25) + 0.2, txt: 'IMUNE', sub: 'A MOGADAS', c: '#c88aff' },
  { t: WT(26, 'metade'), e: WT(26, 'e') - 0.1, txt: 'SÓ METADE', c: '#c88aff', st: 1 },
  { t: WT(26, 'daquele'), e: E(26) + 0.2, txt: 'EFEITO COLATERAL', c: R, st: 1 },
  { t: DROP, e: DROP + B * 3 - 0.02, txt: 'BETA + BATATA', c: '#fff', st: 1 },
  { t: DROP + B * 3, e: DROP + B * 6 - 0.02, txt: 'POMBO AÉREO', c: CY, st: 1 },
  { t: DROP + B * 6, e: DROP + B * 9 - 0.02, txt: '-40 GRAUS', c: '#fff', st: 1 },
];
const beats = (a, n, s = 1) => [...Array(n)].map((_, i) => DROP + B * (a + i * s));
const PUNCH = [0.04, WT(1, 'betinho'), WT(1, 'queixo'), WT(2, 'falou'), S(3), WT(4, 'mandíbulo'), WT(4, 'primeiro'), WT(5, 'furinho'), WT(6, 'cobrar'), S(7), WT(7, 'meu'), WT(8, 'puxou'), WT(8, 'queixos'), WT(9, 'batata'), WT(10, 'lisa'), WT(11, 'perdeu'), S(12), WT(13, 'queixo'), WT(13, 'garantia'), E(14) + 0.08, E(14) + 0.62, MOG, MOG + 0.12, WT(15, 'voltou'),
  ...[0, 1, 2, 3, 4].map(i => REV + BR * i), WT(16, 'íts'), WT(16, 'de'), WT(17, 'bateram'), WT(17, 'bateram') + 0.3, WT(17, 'bateram') + 0.6, WT(18, 'clavicular'), WT(18, 'sem'), WT(21, 'mestre'), WT(21, 'sessenta'), WT(21, 'língua'), S(22), WT(22, 'perdi'), WT(23, 'azul'), WT(23, 'vermelha'), E(24) + 0.06, S(25), WT(25, 'verdade'), WT(25, 'nunca'), WT(26, 'metade'), WT(26, 'daquele'), WT(27, 'topo'), ...[0, 3, 6, 9, 10.5].map(i => DROP + B * i), WT(28, 'partiu'), E(28) + 0.35];
const FLASH = [WT(1, 'betinho'), WT(4, 'mandíbulo'), S(7), WT(8, 'queixos'), WT(11, 'perdeu'), MOG, REV, WT(18, 'clavicular'), S(25) - 0.12, WT(26, 'metade'), DROP, ...[3, 6, 9].map(i => DROP + B * i), E(28) + 0.35];
const FADES = [[FIM - 0.05, FIM + 0.1, END, END + 1, 0.22]];
export const CTA = FIM + 0.05;

const since = (t, list) => { let best = 1e9; for (const p of list) if (t >= p && t - p < best) best = t - p; return best; };
export const kick = t => { const d = since(t, PUNCH); return d < 1.2 ? Math.exp(-d * 6) : 0; };
const $ = id => document.getElementById(id);
const capEl = $('cap'), bigEl = $('big'), flashEl = $('flash'), fadeEl = $('fade'), ctaEl = $('cta'), parteEl = $('parte');
const CAPAS = {
  1000: ['ELE ROUBOU', 'OS QUEIXOS', 'SÓ A BLACKPILL PODE SALVAR<br><b>PARTE 2</b>'],
  1001: ['NÃO TOME A', 'BLACKPILL', 'ELA MOSTRA TODA A VERDADE<br><b>PARTE 2</b>'],
};
function capa(t) {
  const C = CAPAS[Math.floor(t)];
  for (const id of ['cap', 'big', 'cta', 'parte']) $(id).style.visibility = 'hidden';
  flashEl.style.opacity = 0; fadeEl.style.opacity = 0;
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  if (t >= 1001) $('arrow').style.visibility = 'hidden'; $('l1').innerHTML = C[0]; $('l2').innerHTML = C[1]; $('l3').innerHTML = C[2]; $('l2').style.fontSize = `${Math.min(122, Math.floor(960 / C[1].length))}px`;
}
let capNow = null;
export function overlay(t) {
  if (t >= 999) return capa(t);
  const ci = CH.findIndex(c => t >= c.t && t < c.e);
  if (ci !== capNow) { capNow = ci; capEl.innerHTML = ci >= 0 ? CH[ci].html : ''; capEl.style.fontSize = ci >= 0 && t > S(20) - 0.2 && CH[ci].len > 17 ? '50px' : ''; capEl.style.visibility = ci >= 0 ? 'visible' : 'hidden'; }
  if (ci >= 0) capEl.style.transform = `scale(${1 + 0.22 * Math.exp(-(t - CH[ci].t) * 16)})`;
  const G_ = BIG.find(b => t >= b.t && t < b.e);
  bigEl.style.visibility = G_ ? 'visible' : 'hidden';
  if (G_) {
    const d = t - G_.t, q = smooth(G_.t, G_.t + (G_.d ?? 1.0), t), main = G_.n ? (G_.pre ?? '') + Math.round(G_.n[0] + (G_.n[1] - G_.n[0]) * q) + (G_.suf ?? '') : G_.nf ? (G_.nf[0] + (G_.nf[1] - G_.nf[0]) * q).toFixed(2).replace('.', ',') + G_.suf : G_.txt;
    const ls = main.split('|'), long = Math.max(...ls.map(l => l.length));
    bigEl.innerHTML = ls.join('<br>') + (G_.sub ? `<small style="font-size:${Math.min(54, Math.floor(960 / G_.sub.length))}px">${G_.sub}</small>` : '');
    bigEl.style.color = G_.c ?? '#fff'; bigEl.style.fontSize = `${Math.min(ls.length > 1 ? 104 : 128, Math.floor((G_.st ? 850 : 900) / long))}px`;
    bigEl.style.transform = `scale(${1 + 0.6 * Math.exp(-d * 14)}) rotate(${G_.st ? -5 : 0}deg)`; bigEl.style.opacity = Math.min(1, 0.35 + d * 20);
  }
  parteEl.style.visibility = t < S(3) - 0.05 ? 'visible' : 'hidden';
  const df = since(t, FLASH); flashEl.style.opacity = df < 0.18 ? (0.75 * (1 - df / 0.18)).toFixed(3) : 0;
  let f = 0; for (const [a, b, c, d, o] of FADES) if (t >= a && t < d) f = Math.max(f, o * (t < b ? (t - a) / (b - a) : t < c ? 1 : (d - t) / (d - c)));
  fadeEl.style.opacity = f.toFixed(3);
  ctaEl.style.visibility = t >= CTA ? 'visible' : 'hidden'; if (t >= CTA) ctaEl.style.transform = `scale(${1 + 0.3 * Math.exp(-(t - CTA) * 12) + 0.015 * Math.sin((t - CTA) * 6)})`;
}
