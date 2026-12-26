// MODELO para copiar para historias/<nome>/arquivos/vN/cena.js. Com narracao: descomente as duas linhas marcadas e use N.S / N.W no lugar dos numeros.
import { Palco, Ator, Luta, cam, V, ELENCO } from 'anime';
// import tl from './timeline.js';                                   // <- narracao
const P = new Palco({ dur: 9, cenario: 'floresta', variante: 'noite' }), L = new Luta(P);
// const N = P.narra(tl, { destaque: ['espada', 'sombra'] });        // <- narracao: legenda pronta e duracao do audio. N.S(3) = comeco da fala 3; N.W(3, 'espada') = a palavra
P.som(0, 'ambiente', { tipo: 'noite' });
// 1. o heroi anda pela mata
const A = P.ator(new Ator(P.cena, { ...ELENCO.kael, pos: [0, -3.2], vira: 0, arma: 'katana', postura: 'espada' })); A.guardaArma(0); A.postura(0, 'parado'); A.guardaArma(3.0, true); A.postura(3.0, 'espada');
A.anda(0, 2.4, [0, 0]); P.plano(0, cam.corrida(A, { lado: [30, 16], dist: [3.6, 2.8], alto: .5 }));
// 2. percebe a sombra e saca a espada
const B = P.ator(new Ator(P.cena, { ...ELENCO.capuz, pos: [3.6, 0], vira: -90, postura: 'pesada' }));
A.olha(2.5, B); A.cara(2.5, 'surpresa'); P.plano(2.5, cam.rosto(A, { lado: [30, 20], dist: [1.9, 1.6] })); A.cara(3.0, 'determinado'); P.som(3.0, 'saque');
// 3. um ataque, uma defesa, um contra-ataque
B.anda(3.3, 4.2, [1.4, 0], { mov: 'disparar' }); P.plano(3.3, cam.corrida(B, { lado: [-30, -18], alto: .35 })); P.plano(4.1, cam.dupla(A, B, { gira: [-10, 4], alto: .7 }));
L.bate(4.7, B, 'ceifa', A, { defende: true }); L.bate(5.4, A, 'corteLateral', B); L.bate(6.0, A, 'corteAlto', B, { reacao: 'voaLonge', tela: true, lenta: .2 });
P.plano(7.0, cam.corpo(A, { lado: [40, 20], alto: .3, dist: [3.6, 3] })); A.cara(7, 'frio');
L.passos(); P.pronto();
