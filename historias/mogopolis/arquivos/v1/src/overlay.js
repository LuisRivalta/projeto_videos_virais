// Camada Reels: legenda, textos gigantes, soco de zoom, flash, escuros, tela final e textos das capas.
import TLD from '../timeline.js';
export const TL = TLD.linhas, END = TLD.total;
export const S = n => TL[n - 1].s, E = n => TL[n - 1].e;
const cl = w => w.toLowerCase().replace(/[.,:!?…]/g, '');
export const WT = (n, w) => { const x = TL[n - 1].w.find(o => cl(o.w) === w); if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };
const smooth = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

const SUB = { 'Íts': "IT'S", 'ôuver': 'OVER', 'míuin': 'MEWING', 'boun': 'BONE', 'ismáshin': 'SMASHING', 'Tchéd': 'CHAD' };   // a voz lê do jeito que se fala
const KEY = /^(queixo|dinheiro|mogópolis|clavicular|dois|metros|dez|cheiroso|maxilar|pão|toda|mulher|espelho|betinho|metro|meio|dente|torto|coxinha|vencida|presa|não|encontrado|cruzaram|over|betinha|mogado|sobrou|beta|vingança|mewing|língua|vinte|quatro|horas|bolo|gelo|cara|academia|arrego|bone|smashing|galo|trinta|nada|crec|chad|praça|encararam|primeira|dono|escureceu|nuvem)$/i;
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
export const BPM = 130 * 4 / 3, B = 60 / BPM, DROP = E(21) + 0.8;     // o grave entra aqui e os cortes seguem a batida
export const MOG1 = WT(13, 'mogado'), MOG2 = WT(25, 'mogado'), FIM = E(29) + 1.25;
const BIG = [
  { t: WT(1, 'vale'), e: E(1) + 0.1, txt: 'APROVADO', c: GR, st: 1 },
  { t: WT(3, 'clavicular'), e: S(4) - 0.1, txt: 'CLAVICULAR', sub: 'O MOGGER' },
  { t: WT(4, 'dois'), e: WT(4, 'cheiroso') - 0.06, txt: '2,10 m', c: '#fff' },
  { t: WT(4, 'cheiroso'), e: WT(4, 'com') - 0.1, txt: 'CHEIROSO', c: PK, st: 1 },
  { t: WT(4, 'corta'), e: E(4) + 0.18, txt: 'CORTA PÃO', c: Y, st: 1 },
  { t: WT(5, 'quer'), e: E(5) + 0.18, txt: 'TODAS', c: PK, st: 1 },
  { t: WT(6, 'espelho'), e: E(6) + 0.3, txt: 'AMOR PRÓPRIO', c: PK, st: 1 },
  { t: WT(7, 'betinho'), e: E(7) + 0.18, txt: 'BETINHO', sub: 'SUB 3', c: '#fff' },
  { t: WT(8, 'um'), e: WT(8, 'dente') - 0.06, txt: '1,50 m', c: R },
  { t: WT(8, 'dente') + 0.1, e: WT(8, 'cheiro') - 0.08, txt: 'TLEC!', c: Y, st: 1 },
  { t: WT(8, 'coxinha'), e: E(8) + 0.15, txt: 'FEDEU', c: '#a8f03a', st: 1 },
  { t: WT(9, 'presa'), e: E(9) + 0.35, txt: 'PREY EYES', c: Y, st: 1 },
  { t: WT(10, 'não'), e: E(10) + 0.3, txt: 'ERRO 404', sub: 'QUEIXO NÃO ENCONTRADO', c: R },
  { t: WT(12, 'íts'), e: E(12) + 0.28, txt: "IT'S OVER", c: R },
  { t: MOG1, e: MOG1 + 0.96, txt: 'MOGADO', c: R, st: 1 },
  { t: MOG1 + 1.0, e: WT(13, 'sobrou') - 0.08, txt: 'BYE BYE', sub: '🤫👋', c: '#fff' },
  { t: WT(13, 'sobrou'), e: E(13) + 0.35, txt: 'ZERO', sub: 'BETAS RESTANTES', c: R },
  { t: WT(15, 'míuin'), e: WT(15, 'língua') - 0.06, txt: 'MEWING', sub: 'FASE 1', c: CY },
  { t: WT(15, 'vinte'), e: E(15) + 0.15, txt: '24 HORAS', c: Y },
  { t: E(16) + 0.18, e: S(17) - 0.12, txt: '🤫🧏', c: '#fff' },
  { t: WT(17, 'gelo'), e: E(17) + 0.3, txt: 'GELO', sub: 'FASE 2', c: CY },
  { t: S(18), e: WT(18, 'esteira') - 0.08, txt: 'ACADEMIA', sub: 'FASE 3', c: Y },
  { t: WT(18, 'arrego'), e: E(18) + 0.2, txt: 'ARREGO!', c: R, st: 1 },
  { t: WT(19, 'boun'), e: WT(19, 'só') - 0.06, txt: 'BONESMASHING', sub: 'FASE 4', c: Y },
  { t: WT(19, 'galo'), e: E(19) + 0.42, txt: 'COCORICÓ!', c: R, st: 1 },
  { t: S(20), e: WT(20, 'e') - 0.1, n: [1, 30], d: 0.75, pre: 'DIA ' },
  { t: WT(20, 'nada'), e: E(20) + 0.35, txt: 'NADA.', c: '#c8c8d8' },
  { t: WT(21, 'crec'), e: DROP - 0.12, txt: 'CREC', c: '#fff' },
  { t: DROP + B * 4, e: DROP + B * 6 - 0.02, txt: 'HUNTER EYES', c: '#fff' },
  { t: DROP + B * 6, e: DROP + B * 8 - 0.02, nf: [1.5, 2.15], d: B * 1.7, suf: ' m' },
  { t: DROP + B * 10, e: DROP + B * 11, txt: 'SUB 3', c: '#9a9aa8' },
  { t: DROP + B * 11, e: DROP + B * 12, txt: 'NORMIE', c: CY },
  { t: DROP + B * 12, e: DROP + B * 13, txt: 'CHADLITE', c: Y },
  { t: DROP + B * 13, e: DROP + B * 16, txt: 'CHAD', c: R, st: 1 },
  { t: WT(22, 'tchéd'), e: E(22) + 0.12, txt: 'CHAD', c: Y, st: 1 },
  { t: WT(25, 'primeira'), e: WT(25, 'o') - 0.06, txt: '1ª VEZ', c: '#fff' },
  { t: MOG2, e: MOG2 + 1.18, txt: 'MOGADO', c: R, st: 1 },
  { t: MOG2 + 1.22, e: S(26) - 0.24, txt: 'BYE BYE', sub: '🤫👋', c: '#fff' },
  { t: WT(26, 'trocou'), e: E(26) + 0.25, txt: 'TRAÍDO', c: PK, st: 1 },
];
const beats = (a, n, s = 1) => [...Array(n)].map((_, i) => DROP + B * (a + i * s));
const PUNCH = [0.04, WT(1, 'queixo'), WT(1, 'vale'), WT(2, 'mogópolis'), WT(3, 'manda'), WT(3, 'clavicular'), WT(4, 'dois'), WT(4, 'cheiroso'), WT(4, 'corta'), WT(5, 'quer'), WT(6, 'espelho'), WT(7, 'betinho'), WT(8, 'dente') + 0.1, WT(8, 'coxinha'), WT(9, 'presa'), WT(10, 'não'), WT(11, 'cruzaram'), WT(12, 'íts'), MOG1 - 0.25, MOG1 + 0.35, WT(13, 'sobrou'),
  WT(14, 'vingança'), WT(15, 'míuin'), WT(15, 'vinte'), WT(17, 'gelo'), WT(18, 'esteira'), WT(18, 'arrego'), WT(19, 'boun') + 0.12, WT(19, 'ismáshin'), WT(19, 'galo'), WT(20, 'nada'), WT(21, 'crec'), ...beats(0, 5, 2), ...beats(9, 8), MOG1 + 1.3, MOG1 + 1.55, MOG2 + 1.55, MOG2 + 1.8, WT(22, 'tchéd'), WT(23, 'praça'), WT(24, 'encararam'), WT(25, 'primeira'), MOG2, MOG2 + 0.12, MOG2 + 0.85, WT(26, 'trocou'), WT(27, 'escureceu'), WT(29, 'queixo')];
const FLASH = [WT(1, 'queixo'), WT(3, 'clavicular'), WT(7, 'betinho'), MOG1 - 0.25, WT(14, 'ele'), WT(15, 'míuin'), WT(17, 'gelo'), DROP, ...beats(4, 6, 2), WT(22, 'tchéd'), MOG2, WT(29, 'queixo')];
const FADES = [[FIM - 0.05, FIM + 0.1, END, END + 1, 0.45]];
export const CTA = FIM + 0.05;

const since = (t, list) => { let best = 1e9; for (const p of list) if (t >= p && t - p < best) best = t - p; return best; };
export const kick = t => { const d = since(t, PUNCH); return d < 1.2 ? Math.exp(-d * 6) : 0; };
const $ = id => document.getElementById(id);
const capEl = $('cap'), bigEl = $('big'), flashEl = $('flash'), fadeEl = $('fade'), ctaEl = $('cta'), parteEl = $('parte');
const CAPAS = {
  1000: ['ELE FOI', 'MOGADO', 'E VOLTOU IRRECONHECÍVEL<br><b>PARTE 1</b>'],
  1001: ['A CIDADE', 'DO QUEIXO', 'E ELE NASCEU SEM NENHUM<br><b>PARTE 1</b>'],
};
function capa(t) {
  const C = CAPAS[Math.floor(t)];
  for (const id of ['cap', 'big', 'cta', 'parte']) $(id).style.visibility = 'hidden';
  flashEl.style.opacity = 0; fadeEl.style.opacity = 0;
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  $('l1').innerHTML = C[0]; $('l2').innerHTML = C[1]; $('l3').innerHTML = C[2]; $('l2').style.fontSize = `${Math.min(122, Math.floor(960 / C[1].length))}px`;
}
let capNow = null;
export function overlay(t) {
  if (t >= 999) return capa(t);
  const ci = CH.findIndex(c => t >= c.t && t < c.e);
  if (ci !== capNow) { capNow = ci; capEl.innerHTML = ci >= 0 ? CH[ci].html : ''; capEl.style.visibility = ci >= 0 ? 'visible' : 'hidden'; }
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
