// Um cenario por vez, visto de varios angulos com dois personagens dentro. --q "lugar=taverna&jeito=noite"
import { Palco, Ator, cam, ELENCO } from 'anime';
const q = new URLSearchParams(location.search), P = new Palco({ dur: 8, cenario: q.get('lugar') || 'taverna', variante: q.get('jeito') || undefined, hud: false });
const A = P.ator(new Ator(P.cena, { ...ELENCO.kael, pos: [-.7, .1], vira: 60 })), B = P.ator(new Ator(P.cena, { ...ELENCO.maga, pos: [.8, -.1], vira: -60 }));
P.plano(0, cam.livre({ p: [0, 1.6, 6.2], l: [0, 1.5, 0], f: 50 }, { p: [1, 1.6, 5.6], l: [0, 1.5, 0], f: 50 }));
P.plano(2, cam.livre({ p: [3, 1.5, 3.6], l: [-.8, 1.3, -.8], f: 50 }, { p: [2.4, 1.5, 3.8], l: [-.8, 1.3, -.8], f: 50 }));
P.plano(4, cam.livre({ p: [-3, 1.7, 3.4], l: [.9, 1.3, -.8], f: 50 }, { p: [-2.4, 1.7, 3.6], l: [.9, 1.3, -.8], f: 50 }));
P.plano(5.5, cam.livre({ p: [.4, .5, 4.2], l: [0, 1.7, 0], f: 58 }, { p: [-.4, .5, 4.2], l: [0, 1.7, 0], f: 58 }));
P.plano(7, cam.livre({ p: [0, 1.6, -5.4], l: [0, 1.3, 0], f: 50 }));
P.pronto();
