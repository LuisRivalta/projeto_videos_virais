// Dragao contra espadachim na dungeon. A criatura vem de plantas/dragao.js
import { Palco, Ator, Luta, Bicho, cam, V, ELENCO } from 'anime';
import { DRAGAO } from './plantas/dragao.js';
const P = new Palco({ dur: 12.4, cenario: 'dungeon', variante: 'cristal' }), L = new Luta(P), D = P.ator(new Bicho(P.cena, { ...DRAGAO, pos: [1.6, -.6], vira: -70, esc: .8 })), K = P.ator(new Ator(P.cena, { ...ELENCO.kael, pos: [-3.2, .5], vira: 90, arma: 'katana', postura: 'espada' }));
P.plano(0, cam.livre({ p: [-1.9, .5, 3.6], l: [.9, 1.5, -.4], f: 50 }, { p: [-1.2, .7, 3.4], l: [1, 1.5, -.4], f: 50 })); D.cara(0, 'bravo'); D.faz(.7, 'ruge'); P.som(1.2, 'rugido', { f: 1 }); P.tremor(1.25, 1.6, 1); P.tela(1.25, 'linhas', { dur: .6, f: .6 });
P.plano(2.1, cam.rosto(K, { dist: 1.3 })); K.cara(2, 'determinado'); P.plano(2.9, cam.dupla(D, K, { gira: [-14, -4], alto: 1.2, lado: -1 }));
D.olha(2.9, K); L.bate(3.9, D, 'patada', K, { erra: true }); K.faz(3.66, 'abaixa'); L.bate(4.7, D, 'morde', K, { defende: true });
P.recentra(5.4, D, K); P.plano(5.4, cam.dupla(D, K, { gira: [-22, -12], alto: .9, lado: -1, dist: 1.15 })); const q = K.posXZ(6); L.magia(6.4, D, 'sopro', V(q[0], 0, q[1]), { forma: 'sopro', elemento: 'fogo', dura: 1.1, circulo: false, alcance: 5 }); K.faz(6.05, 'esquivaLado'); K.vai(6.05, 6.6, [q[0] + .3, q[1] + 1.9], 'o'); K.cara(6.4, 'medo'); K.cara(7.6, 'bravo'); K.vai(7.62, 7.7, q);
P.recentra(7.7, D, K); P.plano(7.7, cam.dupla(K, D, { gira: [8, -4], alto: 1 })); L.bate(8.6, K, 'corteAereo', D, { em: 'peito', forca: 2, reacao: 'levaCara', lenta: .2 }); L.bate(9.5, K, 'corteAlto', D, { em: 'peito', forca: 3, reacao: 'desaba' });
P.plano(10.6, cam.corpo(K, { lado: [62, 48], alto: [2.1, 1.8], dist: [5.4, 4.6], mira: .8 })); K.cara(10.6, 'confiante'); L.passos(); P.pronto();
