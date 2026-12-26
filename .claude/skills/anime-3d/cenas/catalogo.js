// Catalogo de movimentos: cada um roda no seu trecho, com nome na tela. window.CATALOGO diz onde esta cada um.
import { Palco, Ator, Luta, cam, V, MOV, LISTA } from 'anime';
import { ELENCO } from 'anime';
const q = new URLSearchParams(location.search), P = new Palco({ dur: 1, cenario: 'estudio' }), L = new Luta(P);
const ARMA = { espada: 'espada', umamao: 'maca', lanca: 'lanca', pesada: 'machado', adagas: 'adaga', arco: null, pistola: 'pistola', escudo: 'espada', mago: 'cajado' };
const base = { cabelo: ELENCO.kael.cabelo, olhos: ELENCO.kael.olhos, tronco: ELENCO.kael.tronco, calca: ELENCO.kael.calca, pes: ELENCO.kael.pes, luvas: ELENCO.kael.luvas, cachecol: ELENCO.kael.cachecol }, at = {};
const post = (m) => Object.entries(ARMA).find(([k]) => MOV[k].base === m.base || m.nome === k)?.[0] || (m.reacao || m.base === MOV.guarda.base ? 'guarda' : m.loco ? 'parado' : 'parado');
let t = 0; const C = []; for (const n of LISTA) {
  const m = MOV[n], p = post(m), k = p; if (n === 'levantar' || n === 'kipUp') t += .3; let A = at[k]; if (!A) { A = at[k] = P.ator(new Ator(P.cena, { ...base, nome: n, postura: p, pos: [Object.keys(at).length * 12, 0], vira: 0, ...(ARMA[p] ? { arma: ARMA[p] } : {}), ...(p === 'arco' ? { armaE: 'arco' } : p === 'adagas' ? { armaE: 'adaga' } : p === 'escudo' ? { armaE: 'escudo' } : {}) })); A.some(-1e5, false); }
  const d = m.loop ? (m.postura ? 1 : m.loco ? Math.abs(m.loco.L) / m.loco.vel * 2 : 1.4) : Math.max(.5, m.dur), x = .12; A.some(t, true); A.some(t + d + x - .002, false); A.faz(t, p, { mix: 0 }); const r = n === 'levantar' || n === 'kipUp' ? (A.faz(t - .3, 'deitado', { mix: 0 }), A.faz(t + .02, n)) : A.faz(t + .02, n, { noLugar: !!m.loco, dur: m.func && !m.loop ? m.dur : undefined }); if (m.rastro) P.fx.rastro(A, m.parte, t + .02 + m.rastro[0], t + .02 + m.rastro[1], { forca: /arma/.test(m.parte) ? 1 : .55 });
  P.plano(t, cam.corpo(A, { lado: m.loco ? 68 : 58, dist: /voaLonge|lancado|voadora|corteAereo|rolamento|mortal|Mortal|saque/.test(n) ? 6.4 : 5.2, alto: 1.05, mira: 1, ab: 0 })); P.hud.legenda(t, t + d + x, n, { y: 1120 }); C.push({ n, t, d: d + x }); t += d + x;
}
P.dur = t; window.CATALOGO = C; P.pronto();
