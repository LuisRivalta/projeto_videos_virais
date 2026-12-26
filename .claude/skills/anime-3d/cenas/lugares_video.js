// Um passeio de 3 s por um lugar, com o nome na tela. --q "lugar=taverna&jeito=noite&nome=Taverna"
import { Palco, Ator, Luta, cam, ELENCO } from 'anime';
const q = new URLSearchParams(location.search), P = new Palco({ dur: 3, cenario: q.get('lugar'), variante: q.get('jeito') || undefined }), A = P.ator(new Ator(P.cena, { ...ELENCO.kael, pos: [-2.2, .6], vira: 90 }));
const L = new Luta(P); A.anda(0, 2.4, [.2, -.2], { mov: 'andar' }); A.olha(2.3, 20, .5); P.hud.legenda(0, 3, `<b>${q.get('nome')}</b>`);
P.plano(0, cam.livre({ p: [1.6, 1.1, 5.4], l: [-.5, 1.6, -1], f: 56 }, { p: [-.6, 1.5, 5], l: [.1, 1.6, -1], f: 56 }, 'l')); L.passos(); P.pronto();
