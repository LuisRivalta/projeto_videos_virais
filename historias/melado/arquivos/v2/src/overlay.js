// [CLAUDE-CODE-AUDIT]
// ID                 : 20261218-151524-b405
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Camada Reels do melado v2
// Assunto            : Legendas, numeros e efeitos remapeados para as 20 falas da v2
// Origem             : solicitacao do usuario
// Motivo             : O video do melado precisava passar de 61 s para monetizar
// Criado em          : 2026-12-18 11:32:13
// Ultima modificacao : 2026-12-18 15:01:24
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Camada Reels: legenda palavra a palavra, números grandes, soco de zoom, flash, escuros e pergunta final.
import TLD from '../timeline.js';

export const TL = TLD.linhas, END = TLD.total;
// v2: 3 falas novas (7, 17, 18). S/E/WT seguem na numeração antiga (1-17) via M; SN/EN/WTN usam a nova (1-20).
const M = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 19, 20];
export const SN = n => TL[n - 1].s, EN = n => TL[n - 1].e;
export const WTN = (n, w) => { const x = TL[n - 1].w.find(o => o.w.toLowerCase().includes(w)); if (!x) throw new Error(`palavra ${w} na fala ${n}`); return x.t; };
export const S = n => SN(M[n]), E = n => EN(M[n]), WT = (n, w) => WTN(M[n], w);
const smooth = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

// legenda: até 3 palavras por bloco; palavra-chave em amarelo
const KEY = /^(tsunami|melado|melaço|boston|1919|gigante|nove|milhões|vazava|marrom|vazamentos|quinze|janeiro|quente|meio-dia|metralhadora|rebites|estourando|onda|oito|metros|cinquenta|casas|carroças|trilhos|sair|afundava|frio|endureceu|vinte|morreram|cheiro|hoje|carregamento|novo|chegar|cento|cinquenta|feridos|1925|auditor|justiça|culpa|empresa)$/i;
const GLUE = /^(e|a|o|os|as|de|da|do|que|pra|se|um|uma|em|na|no|nas|nos|por|não|mais|tem)$/i;
const NOCAP = [2];                       // fala 2 ("de melado") vira número grande, sem legenda
const CH = [];
TL.forEach((L) => {
  if (NOCAP.includes(L.n)) return;
  let cur = null;
  L.w.forEach((w) => {
    const txt = w.w.replace(/[.,:!?…]/g, '');
    const full = cur && (((cur.words.length >= 3 || cur.len + txt.length > 13) && !GLUE.test(cur.words[cur.words.length - 1]))
      || cur.words.length >= 4 || cur.len + txt.length > 16);
    if (!cur || full) { cur = { t: w.t, words: [], len: 0 }; CH.push(cur); }
    cur.words.push(txt); cur.len += txt.length + 1;
  });
  cur.lineEnd = L.e;
});
CH.forEach((c, i) => {
  const nx = CH[i + 1]; c.e = c.lineEnd !== undefined ? c.lineEnd + 0.25 : nx.t; if (nx && c.e > nx.t) c.e = nx.t;
  c.html = c.words.map(w => KEY.test(w) ? `<span class="k">${w.toUpperCase()}</span>` : w.toUpperCase()).join(' ');
});

const BIG = [
  { t: WT(1, 'tsunami'), e: E(1) + 0.03, txt: 'TSUNAMI' },
  { t: S(2), e: S(3) - 0.02, txt: 'DE MELADO', stamp: true },
  { t: WT(3, 'nove'), e: E(3) + 0.1, txt: '8,7', sub: 'MILHÕES DE LITROS' },
  { t: WT(7, 'tiros'), e: E(7) + 0.1, txt: 'TA-TA-TA-TA!', stamp: true },
  { t: WT(9, 'oito'), e: E(9) + 0.1, txt: '8 METROS' },
  { t: WT(10, 'cinquenta'), e: E(10) + 0.1, txt: 'KMH', count: [0, 56], sub: 'KM/H' },
  { t: WT(15, 'vinte'), e: E(15) + 0.6, txt: '21', sub: 'MORTOS', red: true },
  { t: WTN(17, 'cento'), e: EN(17) + 0.3, txt: '150', sub: 'FERIDOS', red: true },
  { t: WTN(18, 'culpa'), e: EN(18) + 0.45, txt: 'CULPADA', stamp: true },
];
const TOP = [
  { t: WT(3, '1919'), e: S(4) - 0.05, txt: 'BOSTON, 1919' },
  { t: S(6), e: E(6) + 0.1, txt: '15/01/1919' },
  { t: SN(7), e: EN(7) + 0.1, txt: 'CARGA NOVA' },
  { t: S(7), e: WT(7, 'tiros'), txt: '12:30' },
  { t: WTN(18, '1925'), e: WTN(18, 'culpa') - 0.05, txt: '1925' },
  { t: S(16), e: E(17) + 0.2, txt: 'ATÉ HOJE' },
];
// rebites estourando: um soco por rebite
export const RIVETS = [0, 1, 2, 3, 4, 5].map(i => S(8) + 0.15 + i * 0.32);
const PUNCH = [0.25, WT(1, 'tsunami'), S(2), WT(3, '1919'), WT(3, 'nove'), WT(4, 'marrom'), WT(6, 'quente'), S(7),
  WT(7, 'tiros'), WT(7, 'tiros') + 0.25, WT(7, 'metralhadora'), WT(7, 'metralhadora') + 0.3, ...RIVETS,
  S(9), WT(9, 'oito'), WT(10, 'cinquenta'), WT(11, 'derruba'), WT(11, 'arrasta'), WT(11, 'entorta'), S(12), WT(13, 'afundava'),
  WT(14, 'endureceu'), WT(15, 'vinte'), WT(17, 'cheiro'),
  SN(7), WTN(7, 'chegar'), WTN(17, 'cento'), WTN(17, 'feridos'), WTN(18, '1925'), WTN(18, 'decidiu'), WTN(18, 'culpa')];
const FLASH = [S(2), WT(3, '1919'), WT(8, 'estourando'), S(9), WT(11, 'derruba'), WTN(18, 'culpa')];
// escuros: [começa, cheio, fim do cheio, acaba, opacidade]
export const FADES = [
  [E(13) + 0.05, E(13) + 0.3, S(14) - 0.05, S(14) + 0.2, 1],
  [E(17) + 0.2, E(17) + 0.5, END, END + 1, 0.55],
];
export const CTA = E(17) + 0.55;

const since = (t, list) => { let best = 1e9; for (const p of list) if (t >= p && t - p < best) best = t - p; return best; };
export const kick = t => { const d = since(t, PUNCH); return d < 1.2 ? Math.exp(-d * 6) : 0; };

const $ = id => document.getElementById(id);
const capEl = $('cap'), bigEl = $('big'), topEl = $('top'), flashEl = $('flash'), fadeEl = $('fade'), ctaEl = $('cta');
let capNow = null, bigNow = null;
// capas A/B: mudam só o texto
const CAPAS = {
  1000: ['UM TSUNAMI DE', 'MELADO', 'QUE <span class="red">DESTRUIU</span><br>UMA CIDADE'],
  1001: ['8 METROS DE', 'MELADO', 'E NINGUÉM<br>CONSEGUIA <span class="red">SAIR</span>'],
};
function capa(t) {
  const C = CAPAS[Math.floor(t)];
  for (const id of ['cap', 'big', 'top', 'cta']) $(id).style.visibility = 'hidden';
  flashEl.style.opacity = 0; fadeEl.style.opacity = 0;
  for (const id of ['shade', 'tag', 'l1', 'l2', 'l3', 'arrow']) $(id).style.visibility = 'visible';
  $('l1').innerHTML = C[0]; $('l2').innerHTML = C[1]; $('l3').innerHTML = C[2];
}
export function overlay(t) {
  if (t >= 999) return capa(t);
  const ci = CH.findIndex(c => t >= c.t && t < c.e);
  if (ci !== capNow) { capNow = ci; capEl.innerHTML = ci >= 0 ? CH[ci].html : ''; capEl.style.visibility = ci >= 0 ? 'visible' : 'hidden'; }
  if (ci >= 0) capEl.style.transform = `scale(${1 + 0.22 * Math.exp(-(t - CH[ci].t) * 16)})`;

  const bi = BIG.findIndex(b => t >= b.t && t < b.e), B = BIG[bi];
  if (bi !== bigNow) { bigNow = bi; bigEl.className = 'stroke' + (B?.stamp ? ' stamp' : ''); bigEl.style.visibility = B ? 'visible' : 'hidden'; bigEl.style.color = B?.red ? '#ff3b2a' : ''; }
  if (B) {
    const d = t - B.t;
    const main = B.count ? String(Math.round(B.count[0] + (B.count[1] - B.count[0]) * smooth(B.t, B.t + 1.1, t))) : B.txt;
    bigEl.innerHTML = main + (B.sub ? `<small>${B.sub}</small>` : '');
    bigEl.style.fontSize = B.stamp ? '' : `${Math.min(128, Math.floor(660 / main.length))}px`;   // palavra longa encolhe para caber
    bigEl.style.transform = `scale(${1 + 0.6 * Math.exp(-d * 14)}) rotate(${B.stamp ? -6 : 0}deg)`; bigEl.style.opacity = Math.min(1, d * 12);
  }
  const T = TOP.find(x => t >= x.t && t < x.e);
  topEl.style.visibility = T ? 'visible' : 'hidden'; if (T) { topEl.textContent = T.txt; topEl.style.transform = `scale(${1 + 0.4 * Math.exp(-(t - T.t) * 14)})`; }

  const df = since(t, FLASH); flashEl.style.opacity = df < 0.2 ? (0.85 * (1 - df / 0.2)).toFixed(3) : 0;
  let f = 0;
  for (const [a, b, c, d, o] of FADES) if (t >= a && t < d) f = Math.max(f, o * (t < b ? (t - a) / (b - a) : t < c ? 1 : (d - t) / (d - c)));
  fadeEl.style.opacity = f.toFixed(3);
  ctaEl.style.visibility = t >= CTA ? 'visible' : 'hidden';
  if (t >= CTA) ctaEl.style.transform = `scale(${1 + 0.3 * Math.exp(-(t - CTA) * 12)})`;
}
