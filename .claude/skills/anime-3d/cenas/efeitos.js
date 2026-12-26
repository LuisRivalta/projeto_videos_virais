// Catalogo de magia, flecha e arma de fogo: cada numero e um efeito, com o nome na tela. --q itens=3-5 mostra so esses.
//   node render.mjs folha cenas/efeitos.js folha.png 0 20 40 10 --q itens=0-7
import { Palco, Ator, Luta, cam, V, ELENCO, ELEMENTOS } from 'anime';
const D = 2, lista = [
  ...Object.keys(ELEMENTOS).map((e) => [`bola de ${{ agua: 'água', arcano: 'energia', vento: 'vento' }[e] ?? e}`, 'maga', (L, t, A, B) => L.magia(t, A, 'conjura', B, { elemento: e })]),
  ['espinhos de gelo', 'jessica', (L, t, A, B) => L.magia(t, A, 'tocaChao', B, { forma: 'espinhos', elemento: 'gelo' })],
  ['espinhos de terra', 'kael', (L, t, A, B) => L.magia(t, A, 'tocaChao', B, { forma: 'espinhos', elemento: 'terra' })],
  ['relâmpago', 'maga', (L, t, A, B) => L.magia(t, A, 'ergueMaos', B, { forma: 'relampago', elemento: 'raio' })],
  ['tornado', 'lia', (L, t, A, B) => L.magia(t, A, 'ergueMaos', B, { forma: 'tornado', elemento: 'vento' })],
  ['meteoro', 'maga', (L, t, A, B) => L.magia(t, A, 'conjura', B, { forma: 'meteoro', elemento: 'fogo', forca: 3 })],
  ['feixe de luz', 'jessica', (L, t, A, B) => L.magia(t, A, 'bolaEnergia', B, { forma: 'feixe', elemento: 'luz', dura: .6 })],
  ['prisão de gelo', 'maga', (L, t, A, B) => L.magia(t, A, 'conjura', B, { forma: 'prisao', elemento: 'gelo', dura: .8 })],
  ['pegando fogo', 'kael', (L, t, A, B) => L.magia(t, A, 'lancaMagia', B, { elemento: 'fogo', estado: true, reacao: 'cambaleia', forca: 1 })],
  ['eletrocutado', 'kael', (L, t, A, B) => L.P.fx.estado(t - .3, t + .9, B, 'raio')],
  ['envenenado', 'kael', (L, t, A, B) => L.P.fx.estado(t - .5, t + .9, B, 'veneno')],
  ['barreira', 'maga', (L, t, A, B) => { L.P.fx.barreira(t - .7, t + .9, B, { golpes: [t + .12], raio: 1.35 }); L.dispara(t, A, 'conjura', B, { elemento: 'fogo', defende: true, vel: 12 }); }],
  ['portal', 'maga', (L, t, A, B) => { L.P.fx.portal(t - .8, t + .9, V(A.o.pos[0] + 1.25, 1.15, -.4), { r: 1 }); }],
  ['cura', 'maga', (L, t, A, B) => L.P.fx.cura(t - .8, t + .9, A)],
  ['flecha', 'arqueira', (L, t, A, B) => L.dispara(t, A, 'atiraFlecha', B)],
  ['flecha de fogo', 'arqueira', (L, t, A, B) => L.dispara(t, A, 'atiraFlecha', B, { elemento: 'fogo', estado: true })],
  ['flecha de raio', 'arqueira', (L, t, A, B) => L.dispara(t, A, 'atiraFlecha', B, { elemento: 'raio' })],
  ['chuva de flechas', 'arqueira', (L, t, A, B) => L.magia(t - .4, A, 'atiraFlecha', B, { forma: 'chuva', elemento: 'luz', carga: false, circulo: false })],
  ['pistola', 'atirador', (L, t, A, B) => L.dispara(t, A, 'tiro', B)],
  ['fuzil', 'fuzil', (L, t, A, B) => L.metralha(t - .4, t + .4, A, B)],
  ['escopeta', 'escopeta', (L, t, A, B) => L.dispara(t, A, 'tiroEscopeta', B, { forca: 2 })],
  ['mosquete mágico', 'mosquete', (L, t, A, B) => L.dispara(t, A, 'tiroEscopeta', B, { elemento: 'arcano', forca: 2 })],
];
const so = new URLSearchParams(location.search).get('itens')?.split('-').map(Number), usa = so ? lista.slice(so[0], (so[1] ?? so[0]) + 1) : lista, P = new Palco({ dur: usa.length * D, cenario: 'dungeon', variante: 'cristal' }), L = new Luta(P);
usa.forEach(([nome, quem, f], i) => {
  const t0 = i * D, cx = i * 14, arma = quem in ELENCO ? {} : { arma: quem, postura: undefined }, faz = (o) => { const a = P.ator(new Ator(P.cena, o)); a.some(-1, false); a.some(t0, true); a.some(t0 + D - .001, false); return a; };
  const A = faz({ ...ELENCO[quem in ELENCO ? quem : 'atirador'], ...arma, pos: [cx - 1.25, 0], vira: 90 }), B = faz({ ...ELENCO.bruto, pos: [cx + 1.25, 0], vira: -90, fase: i });
  P.hud.legenda(t0, t0 + D, `<b>${nome}</b>`); P.plano(t0, cam.livre({ p: [cx - .3, 1.5, 7.6], l: [cx + .05, 1.35, 0], f: 48 }, { p: [cx + .5, 1.4, 7.2], l: [cx + .05, 1.35, 0], f: 48 })); P.recentra(t0, [cx, 0]); f(L, t0 + .95, A, B);
});
P.pronto();
