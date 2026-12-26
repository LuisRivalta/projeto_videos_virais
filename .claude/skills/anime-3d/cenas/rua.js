// Rua de noite com chuva: andar de frente, sombra de contato, luz suave e reflexo. Boa base para terror e lendas.
import { Palco, Ator, Luta, cam, ELENCO } from 'anime';
const P = new Palco({ dur: 10, cenario: 'rua', variante: 'chuva', hud: false }), L = new Luta(P);
P.som(0, 'ambiente', { tipo: 'chuva', f: 1.1 }); P.som(0, 'trilha', { calma: true, bpm: 62 });
const A = P.ator(new Ator(P.cena, { ...ELENCO.kael, pos: [0, -5.4], vira: 0, postura: 'parado', cara: 'neutro' }));
const B = P.ator(new Ator(P.cena, { ...ELENCO.capuz, pos: [2.0, -3.6], vira: -20, postura: 'pesada' })); B.some(0); B.some(6.1, true);
A.anda(0, 5.2, [0, .4]);
P.plano(0, cam.corrida(A, { lado: [10, 4], dist: [4.6, 3.7], alto: .55, mira: 1.0, f: 40 }));                          // vem andando, poste atras
P.plano(2.5, (t) => { const p = A.posXZ(t); return { p: [p[0] + 1.1, .42, p[1] + 2], l: [p[0], .22, p[1]], f: 34, ab: .8 }; });   // pes no asfalto molhado
P.plano(4.0, cam.rosto(A, { lado: [14, 8], dist: [2.3, 1.8] }));                                                        // cara parada
P.plano(6.1, (t, u) => ({ p: [-.75 - .1 * u, 1.3, 4.1 - .35 * u], l: [.55, .95, -1.6], f: 42, ab: .8, foco: 4 })); P.som(6.1, 'grave', { f: .8 }); P.som(6.1, 'coracao');   // tem alguem atras dele
A.olha(7.6, 155, .5); P.plano(8.2, cam.corpo(B, { lado: [16, 8], dist: [3.4, 2.4], alto: .35, mira: 1.05 })); P.som(8.2, 'tambor', { f: 1 });
L.passos(); P.pronto();
