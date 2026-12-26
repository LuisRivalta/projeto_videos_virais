// Por dentro da torre dos grimorios (noite): salao redondo com estantes ate o alto, escada de rodinha, mesa de leitura, mezanino e janelas com lua. Nao tem luz propria: quem usa chama P.luz.
// Uso: import './torre.js' e new Palco({ cenario: 'torre' }). A acao acontece em volta de (0, 0); a camera fica em +Z. Estante do caderno: ESTANTE (angulo 0, ao fundo).
import { THREE, V, rng, Kit, moveis, cenarios } from 'anime';
const MAD = 0x6e4428, ESC = 0x3a2216, PED = 0x7d7690, OUR = 0xe0ae3c, LIV = [0x9a2c36, 0x2b5492, 0x2c7450, 0xb8842a, 0x643688, 0x844628, 0xcfc09a, 0x24304e];
export const RAIO = 4.7;
// uma estante cheia: w largura, h altura, n prateleiras; deixa um vao se vago = [prateleira, x0, x1]
function cheia(k, { w = 2.1, h = 3.3, n = 7, d = .36, vago } = {}) {
  const r = k.r; k.cx('madeira', w, h, .04, ESC, [0, h / 2, -d / 2]); for (const s of [-1, 1]) { k.cx('madeira', .09, h + .08, d + .05, MAD, [s * w / 2, h / 2, 0]); k.cx('madeira', .15, .14, d + .1, MAD, [s * w / 2, h + .06, 0]); }
  k.cx('madeira', w + .2, .12, d + .14, MAD, [0, h + .1, 0]); k.cx('metal', w - .1, .03, .02, OUR, [0, h - .02, d / 2 + .03]);
  const P = h / n; for (let p = 0; p < n; p++) { const y = p * P + .03; k.cx('madeira', w, .045, d, MAD, [0, y, 0]); let x = -w / 2 + .07; while (x < w / 2 - .12) { const e = .035 + r() * .055, a = P * (.6 + r() * .24); if (vago && vago[0] === p && x + e > vago[1] && x < vago[2]) { x += e; continue; } if (r() < .93) { const c = LIV[r() * 8 | 0]; k.cx('liso', e - .004, a, d * .68, c, [x + e / 2, y + .02 + a / 2, .02 + r() * .025], r() < .1 ? [0, 0, 7] : undefined, { seca: true, varia: .22 }); if (e > .055) for (const q of [.22, .78]) k.cx('metal', e, .012, .01, OUR, [x + e / 2, y + .02 + a * q, .02 + d * .34 + .02], undefined, { seca: true, varia: 0 }); } x += e; } }
}
cenarios.torre = (P) => {
  const S = P.cena, k = new Kit(S, 63), r = rng(63), H = 3.4;
  k.pisoTabua?.(-7, -7, 7, 10); if (!k.pisoTabua) k.pisoPedra(-8, -8, 8, 11, { cor: 0x6a5a62, lado: .7, torto: .01 });
  k.em(0, .012, .2, 0, () => { k.cil('panoP', 2.5, 2.5, .02, 0x7a2036, [0, 0, 0], undefined, { lados: 48, varia: 0 }); k.cil('panoP', 2.2, 2.2, .024, 0x23305e, [0, .002, 0], undefined, { lados: 48, varia: 0 }); k.toro('metalP', 2.32, .014, OUR, [0, .012, 0], [90, 0, 0], { lados: 48 }); });
  const N = 12; for (let a = 0; a < 3; a++) { const y = a * (H + .55); for (let i = 0; i < N; i++) { const g = i * 360 / N; k.em(0, y, 0, 180 + g, () => k.em(0, 0, RAIO + .3, 180, () => { const jan = a === 0 && (i === 2 || i === 10); 
      if (jan) { k.cx('pedra', 2.5, H + .3, .3, PED, [0, H / 2, -.45], undefined, { seca: true }); k.em(0, 1.05, -.27, 0, () => moveis.janela(k, { w: 1.2, h: 1.9, ceu: [.45, .7, 1.9], pedra: PED })); k.cx('madeira', 1.7, .1, .5, MAD, [0, .5, 0]); k.cx('pano', 1.6, .1, .44, 0x7a2036, [0, .6, 0]); for (const s of [-1, 1]) k.cx('madeira', .1, .5, .44, MAD, [s * .75, .25, 0]); }
      else cheia(k, { vago: a === 0 && i === 0 ? [0, -.24, .1] : undefined }); }));
      k.em(0, y, 0, 180 + g + 15, () => { k.cil('pedra', .17, .2, H + .1, PED, [0, H / 2, RAIO + .28], undefined, { lados: 16 }); k.cx('pedra', .5, .22, .5, PED, [0, .11, RAIO + .28]); k.cx('pedra', .5, .24, .5, PED, [0, H - .02, RAIO + .28]); }); }
    k.toro('madeira', RAIO + .1, .16, MAD, [0, y + H + .28, 0], [90, 0, 0], { lados: 64 }); k.toro('metal', RAIO - .05, .03, OUR, [0, y + H + .42, 0], [90, 0, 0], { lados: 64 });
    if (a) for (let i = 0; i < 60; i++) k.em(0, y - .1, 0, i * 6, () => k.cx('madeira', .04, .62, .04, MAD, [0, .3, RAIO - .28], undefined, { seca: true })); if (a) k.toro('madeira', RAIO - .28, .045, MAD, [0, y + .52, 0], [90, 0, 0], { lados: 64 }); }
  // mesa de leitura, livros abertos, pilhas, escada, balde e pano
  k.em(-2.5, 0, -.9, 38, () => { moveis.mesa(k, { w: 1.5, d: .75 }); k.em(-.45, .77, .05, 20, () => moveis.livro(k)); k.em(.05, .77, 0, -12, () => moveis.papel?.(k)); k.em(.3, .77, .2, 40, () => moveis.livro(k, { cor: 0x2b5492 })); k.em(0, 0, .75, 180, () => moveis.cadeira(k)); });
  for (const [x, z, n, g] of [[2.7, -2.3, 7, 10], [3.1, -1.7, 4, 40], [-3.1, -2.4, 5, -20], [1.7, -3.5, 3, 5]]) for (let i = 0; i < n; i++) k.em(x + (r() - .5) * .06, .02 + i * .062, z, g + (r() - .5) * 40, () => moveis.livro(k, { cor: LIV[r() * 8 | 0], w: .26, d: .34, h: .055 }));
  k.em(1.55, 0, -3.55, 0, () => { for (const s of [-1, 1]) k.cx('madeira', .07, 3.7, .07, MAD, [s * .25, 1.8, 0], [-11, 0, 0]); for (let i = 0; i < 10; i++) k.cx('madeira', .5, .045, .06, MAD, [0, .3 + i * .34, .28 - i * .066]); });
  k.em(2.4, 0, -.4, 0, () => { k.cil('madeira', .17, .13, .28, MAD, [0, .14, 0]); k.toro('metal', .165, .012, 0x4a4a58, [0, .24, 0], [90, 0, 0]); k.cx('pano', .2, .02, .3, 0xd8d0c0, [.1, .29, 0], [0, 20, 14]); });
  for (const s of [1, -1]) k.raio([s * 3.9, 2.8, -2.2], [s * .6, 0, .4], 1, [.12, .2, .5]);
  const f = k.fim(); return { chao: () => 0, atualiza(t, c) { f(t, c); } };
};
