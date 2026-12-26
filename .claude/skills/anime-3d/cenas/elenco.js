// Vitrine de personagens: todos os cabelos, roupas, chapeus e armas. Folha: node render.mjs folha cenas/elenco.js elenco.png
import { Palco, Ator, cam, V } from 'anime';
import { ELENCO } from 'anime';
const nomes = Object.keys(ELENCO), P = new Palco({ dur: nomes.length, cenario: 'estudio', variante: 'claro' });
nomes.forEach((n, i) => { const A = P.ator(new Ator(P.cena, { ...ELENCO[n], pos: [i * 5, 0], fase: i })); A.some(-1e5, false); A.some(i, true); A.some(i + 1, false); P.plano(i, cam.corpo(A, { lado: [18, 40], dist: 3.7 / 1 * 1.05, alto: 1, mira: .98 })); P.hud.legenda(i, i + 1, n, { y: 1090 }); });
P.pronto();
