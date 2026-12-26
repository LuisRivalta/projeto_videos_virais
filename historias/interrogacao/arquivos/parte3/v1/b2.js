// Parte 3, bloco 2 (fim da fala 13): a lembranca do cristal com a interrogacao.
import { Palco, Ator, Luta, cam } from 'anime';
import { TEMPLO, trecho, DESTAQUE, DAVI, MESTRE, cristal } from './comum.js';
const P = new Palco({ cenario: 'templo', variante: 'branco' }), L = new Luta(P), N = P.narra(trecho(1), { destaque: DESTAQUE }), K = cristal(P, 0, 0); P.luz({ ...TEMPLO, suave: 1, contato: 1.1 });
const D = P.ator(new Ator(P.cena, { ...DAVI, pos: [-.74, .12], vira: 90 })), M = P.ator(new Ator(P.cena, { ...MESTRE, pos: [.15, -1.35], vira: -10, postura: 'parado' })); D.faz(-.6, 'mostraMao'); D.cara(-1, 'medo'); M.cara(-1, 'surpresa');
const na = N.W(13, 'não') - .06; K.cor(-.5, 0xff1830, 1.2); K.pergunta(-.5, 99); P.tela(0, 'flash', { dur: .35, f: 1.6 }); P.som(0, 'brilho', { f: .8 }); P.plano(0, cam.livre({ p: [-.4, 1.3, 4], l: [-.15, 1.55, 0], f: 42 }, { p: [-.25, 1.35, 3.5], l: [-.12, 1.6, 0], f: 42 }));
P.plano(na, cam.livre({ p: [.2, 1.45, 2.7], l: [0, 1.7, 0], f: 38 }, { p: [.1, 1.42, 2], l: [0, 1.8, 0], f: 38 })); P.som(na, 'grave', { f: 1.1 }); P.som(na, 'erro', { f: .7 }); P.luz({ grade: { sat: .55, exp: .6, vinheta: 1 } });
L.passos(); P.pronto();
