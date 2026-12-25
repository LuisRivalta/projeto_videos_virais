// Camada Reels: legenda, textos gigantes, soco de zoom, flash, escuros, tela final e textos das capas.
import TLD from '../timeline.js';
export const TL = TLD.linhas, END = TLD.total;
export const S = n => TL[n - 1].s, E = n => TL[n - 1].e;
const cl = w => w.toLowerCase().replace(/[.,:!?…]/g, '');
export const WT = (n, w) => { const x = TL[n - 1].w.find(o => cl(o.w) === w); if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };
const smooth = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
export const CTA = E(36) + 0.45;

const KEY = /^(cidade|rabo|cachorro|acabou|rabicópolis|torresmo|caramelo|terremoto|cachorrão|portões|focinho|gelado|estação|trem|expresso|pulgas|turistas|câmera|bem-vindos|fungada|chapéus|pulga|perdeu|imobiliária|terreno|coçava|sentir|sentiu|tapete|sentou|três|metros|arrastão|sumiu|adotou|rádio|veterinário|torre|prateada|termômetro|honra|praça|apitou|trinta|oito|normal|turístico|prefeito|ótimo|banho)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|que|pra|se|um|uma|em|na|no|tem|meio)$/i;
const CH = [];
TL.forEach(L => {
  let cur = null;
  L.w.forEach(w => {
    if (L.n === 35 && cl(w.w) === 'banho') return;   // aqui a palavra cai na praça como um bloco de pedra
    const txt = w.w.replace(/[.,:!?…]/g, '');
    const full = cur && (((cur.words.length >= 3 || cur.len + txt.length > 13) && !GLUE.test(cur.words[cur.words.length - 1])) || cur.words.length >= 4 || cur.len + txt.length > 17);
    if (!cur || full) { cur = { t: w.t, words: [], len: 0 }; CH.push(cur); }
    cur.words.push(txt); cur.len += txt.length + 1;
  });
  cur.lineEnd = L.n === 35 ? WT(35, 'banho') - 0.15 : L.e;
});
CH.forEach((c, i) => {
  const nx = CH[i + 1]; c.e = c.lineEnd !== undefined ? c.lineEnd + 0.2 : nx.t; if (nx && c.e > nx.t) c.e = nx.t;
  c.html = c.words.map(w => KEY.test(w) ? `<span class="k">${w.toUpperCase()}</span>` : w.toUpperCase()).join(' ');
});
const R = '#ff3b2a', Y = '#ffe21a', GR = '#5cf07a';
// textos gigantes: txt (linhas com |), sub (linha amarela), st = carimbo torto, n = contador
const BIG = [
  { t: 0.06, e: WT(1, 'cachorro') - 0.1, txt: 'UMA CIDADE', sub: 'EMBAIXO DO RABO' },
  { t: WT(1, 'cachorro'), e: S(2) - 0.06, txt: 'AQUI!', c: R, st: 1 },
  { t: WT(2, 'quase'), e: E(2) + 0.2, txt: 'QUASE|ACABOU', c: R, st: 1 },
  { t: WT(4, 'torresmo'), e: WT(4, 'vira-lata') + 0.35, txt: 'TORRESMO', c: Y },
  { t: WT(5, 'terremoto'), e: E(5) + 0.3, txt: 'TERREMOTO!', c: R, st: 1 },
  { t: WT(6, 'cachorrão'), e: E(6) + 0.1, txt: 'EITA!', c: Y, st: 1 },
  { t: WT(8, 'encostou'), e: WT(8, 'virou') - 0.25, txt: 'É SÓ UM', sub: 'FOCINHO' },
  { t: WT(12, 'fungada'), e: S(13) - 0.12, txt: 'SNIIIF', c: '#9fe0ff' },
  { t: WT(14, 'perdeu'), e: E(14) + 0.1, txt: 'PERDEU!', c: R, st: 1 },
  { t: WT(15, 'imobiliária') + 0.2, e: E(15) + 0.14, txt: 'ALUGADO', c: R, st: 1 },
  { t: S(16), e: E(16) + 0.18, n: [0, 800], sub: 'COÇANDO' },
  { t: WT(21, 'três'), e: E(21) + 0.65, n: [0, 3], d: 0.6, suf: ' METROS', sub: 'DE ARRASTÃO' },
  { t: WT(22, 'sumiu'), e: E(22) + 0.15, txt: 'SUMIU!', c: Y, st: 1 },
  { t: WT(23, 'adotou'), e: E(23) + 0.35, txt: 'ADOTADO!', c: GR, st: 1 },
  { t: WT(25, 'veterinário'), e: E(25) + 0.42, txt: 'VETERINÁRIO', c: R },
  { t: WT(27, 'termômetro'), e: E(27) + 0.3, txt: 'ALERTA|MÁXIMO', c: R, st: 1 },
  { t: WT(32, 'normal'), e: E(32) + 0.4, txt: 'TUDO|NORMAL', c: GR, st: 1 },
  { t: WT(33, 'ponto'), e: E(33) + 0.3, txt: 'TORRE DE PRATA', sub: 'PONTO TURÍSTICO' },
];
const PUNCH = [0.06, WT(1, 'cachorro'), WT(2, 'quase'), WT(2, 'acabou'), WT(3, 'rabicópolis'), WT(4, 'torresmo'), WT(4, 'caramelo'), WT(5, 'terremoto'), WT(6, 'cachorrão'), S(7) + 0.05, WT(7, 'portões'), WT(8, 'gelado'),
  WT(8, 'estação'), WT(9, 'expresso'), WT(9, 'plataforma'), WT(10, 'pulgas'), WT(10, 'câmera'), S(11) + 0.1, WT(12, 'fungada'), S(13), WT(13, 'chapéus'), WT(14, 'perdeu'), WT(15, 'imobiliária') + 0.2, WT(16, 'coçava'), WT(17, 'acabou'),
  WT(18, 'sentiu'), WT(19, 'tapete'), WT(20, 'sentou'), WT(21, 'três'), WT(21, 'arrastão'), WT(22, 'sumiu'), WT(23, 'adotou'), WT(24, 'rádio'), WT(25, 'veterinário'), WT(26, 'torre'), WT(27, 'termômetro'), WT(28, 'honra'), E(29), WT(30, 'apitou'),
  WT(31, 'meio') + 0.1, WT(32, 'normal'), WT(33, 'ponto'), WT(35, 'banho') + 0.12, S(36) + 0.04];
const FLASH = [WT(1, 'cachorro'), WT(2, 'quase'), S(4), WT(8, 'gelado'), WT(10, 'câmera'), S(13), WT(15, 'imobiliária') + 0.2, WT(21, 'três'), WT(23, 'adotou'), WT(32, 'normal'), WT(33, 'ponto'), WT(35, 'banho') + 0.12];
const FADES = [[E(36) + 0.12, E(36) + 0.2, E(36) + 0.4, E(36) + 0.6, 1], [E(36) + 0.4, E(36) + 0.45, END, END + 1, 0.42]];

const since = (t, list) => { let best = 1e9; for (const p of list) if (t >= p && t - p < best) best = t - p; return best; };
export const kick = t => { const d = since(t, PUNCH); return d < 1.2 ? Math.exp(-d * 6) : 0; };
const $ = id => document.getElementById(id);
const capEl = $('cap'), bigEl = $('big'), flashEl = $('flash'), fadeEl = $('fade'), ctaEl = $('cta'), parteEl = $('parte');
const CAPAS = {
  1000: ['UMA CIDADE', 'EMBAIXO<br>DO RABO', 'DO CACHORRO CARAMELO<br><b>PARTE 1</b>'],
  1001: ['O QUE É', 'AQUILO?!', '800 MORADORES EM PERIGO<br><b>PARTE 1</b>'],
};
function capa(t) {
  const C = CAPAS[Math.floor(t)];
  for (const id of ['cap', 'big', 'cta', 'parte']) $(id).style.visibility = 'hidden';
  flashEl.style.opacity = 0; fadeEl.style.opacity = 0;
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  $('l1').innerHTML = C[0]; $('l2').innerHTML = C[1]; $('l3').innerHTML = C[2]; $('l2').style.fontSize = C[1].includes('<') ? '100px' : '134px';
}
let capNow = null;
export function overlay(t) {
  if (t >= 999) return capa(t);
  const ci = CH.findIndex(c => t >= c.t && t < c.e);
  if (ci !== capNow) { capNow = ci; capEl.innerHTML = ci >= 0 ? CH[ci].html : ''; capEl.style.visibility = ci >= 0 ? 'visible' : 'hidden'; }
  if (ci >= 0) capEl.style.transform = `scale(${1 + 0.22 * Math.exp(-(t - CH[ci].t) * 16)})`;
  const B = BIG.find(b => t >= b.t && t < b.e);
  bigEl.style.visibility = B ? 'visible' : 'hidden';
  if (B) {
    const d = t - B.t, main = B.n ? Math.round(B.n[0] + (B.n[1] - B.n[0]) * smooth(B.t, B.t + (B.d ?? 1.0), t)) + (B.suf ?? '') : B.txt;
    const ls = main.split('|'), long = Math.max(...ls.map(l => l.length));
    bigEl.innerHTML = ls.join('<br>') + (B.sub ? `<small>${B.sub}</small>` : '');
    bigEl.style.color = B.c ?? '#fff'; bigEl.style.fontSize = `${Math.min(ls.length > 1 ? 104 : 128, Math.floor((B.st ? 860 : 900) / long))}px`;
    bigEl.style.transform = `scale(${1 + 0.6 * Math.exp(-d * 14)}) rotate(${B.st ? -5 : 0}deg)`; bigEl.style.opacity = Math.min(1, d * 14);
  }
  parteEl.style.visibility = t < S(4) - 0.05 ? 'visible' : 'hidden';
  const df = since(t, FLASH); flashEl.style.opacity = df < 0.18 ? (0.75 * (1 - df / 0.18)).toFixed(3) : 0;
  let f = 0; for (const [a, b, c, d, o] of FADES) if (t >= a && t < d) f = Math.max(f, o * (t < b ? (t - a) / (b - a) : t < c ? 1 : (d - t) / (d - c)));
  fadeEl.style.opacity = f.toFixed(3);
  ctaEl.style.visibility = t >= CTA ? 'visible' : 'hidden'; if (t >= CTA) ctaEl.style.transform = `scale(${1 + 0.3 * Math.exp(-(t - CTA) * 12) + 0.015 * Math.sin((t - CTA) * 6)})`;
}
