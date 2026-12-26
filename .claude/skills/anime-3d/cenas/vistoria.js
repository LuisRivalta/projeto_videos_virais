// Vistoria de cenarios: um segundo em cada um, aberto e em close. ?c=nome/variante
import { Palco, Ator, cam } from 'anime';
import { ELENCO } from 'anime';
const [c, v] = (new URLSearchParams(location.search).get('c') || 'floresta/noite').split('/');
const P = new Palco({ dur: 3, cenario: c, variante: v }), A = P.ator(new Ator(P.cena, { ...ELENCO.kael, pos: [-.9, 0], vira: 60, arma: 'katana', postura: 'espada', cara: 'determinado' })), B = P.ator(new Ator(P.cena, { ...ELENCO.capuz, pos: [.9, 0], vira: -60, postura: 'pesada' }));
P.plano(0, cam.dupla(A, B, { gira: [-8, 8], alto: .8 })); P.plano(1, cam.rosto(A, { lado: 22 })); P.plano(2, cam.corpo(B, { lado: 25, alto: .3, dist: 3.4 }));
P.pronto();
