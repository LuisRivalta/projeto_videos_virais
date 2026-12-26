// Capas A (t = 0,5) e B (t = 1,5): mesma imagem, muda o texto. Tudo o que importa entre y 160 e 1120 (miolo 3:4 em 720x1280).
import './torre.js'; import { Palco, Ator, V } from 'anime'; import { CAMISA } from './comum.js'; import './pecas.js'; import { aberto } from './pecas3.js';
const P = new Palco({ dur: 2, cenario: 'torre' }); P.luz({ nevoa: { cor: 0x1a1840, d: .03 }, hemi: { ceu: 0x7a88f0, chao: 0x4a2a34, i: .95 }, sol: { cor: 0x9ab4ff, i: 1, pos: [4.5, 7, 3] }, frente: { cor: 0xffb070, i: .7, pos: [1.5, 1, 5] }, borda: { cor: 0x8aa0ff, i: 1.6 }, grade: { exp: 1.45, vinheta: .8, sat: 1.2 } });
const A = P.ator(new Ator(P.cena, { ...CAMISA, pos: [0, 0], vira: 0 })); A.faz(-1, 'chama'); A.cara(-1, 'medo'); A.abre = () => 1; const pon = (t) => A.trecho(t, 'd')[1].clone().add(V(0, .035, 0));
P.fx.fogo(-1, 9, pon, { esc: .62, luz: .5 }); P.fx.luz(-1, 9, V(-.35, 1.5, 1.0), 0xffa850, .55, () => 1);
const G = aberto(P, -1, 9, V(.1, .97, .72), () => 1); P.antes.push(() => { G.rotation.set(1.05, 0, -.05); G.userData.dir.visible = false; });
P.plano(0, () => ({ p: V(.02, 1.32, 3.1), l: V(.02, 1.06, 0), f: 38, mao: 0 }));
const H = P.hud, poe = (t0, t1, css, html) => { const e = H.novo('', html); e.style.cssText += css; H.item(t0, t1, e, () => {}); };
const ct = 'text-align:center;left:0;right:0;color:#fff;text-transform:uppercase;paint-order:stroke fill;';
poe(-1, 9, 'inset:0;background:linear-gradient(#000c 0,#0006 24%,#0000 42%,#0000 58%,#000c 78%,#000e 100%)', '');
poe(-1, 9, 'left:0;right:0;top:176px;text-align:center', '<span style="background:#e01e2e;color:#fff;font-size:29px;padding:9px 20px;border-radius:9px">VOCÊ NÃO VAI ACREDITAR</span>');
poe(-1, 9, 'left:0;right:0;top:238px;text-align:center', '<span style="background:#0b0a14;color:#ffc22e;font-size:27px;padding:6px 18px;border-radius:9px;border:3px solid #ffc22e">PARTE 3</span>');
poe(-1, 9, 'left:40px;top:500px;transform:rotate(12deg)', '<svg width="190" height="170" viewBox="0 0 190 170"><path d="M14 16 C40 90 80 112 128 116 L120 84 L182 130 L112 164 L124 142 C66 138 18 104 14 16Z" fill="#f0202e" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></svg>');
const faixa = (s) => `<span style="background:#e01e2e;padding:0 22px;border-radius:12px;-webkit-text-stroke:0">${s}</span>`, sub = 'top:1040px;font-size:42px;color:#ffc22e;-webkit-text-stroke:11px #0b0a14';
poe(0, 1, ct + 'top:812px;font-size:80px;line-height:1.16;-webkit-text-stroke:18px #0b0a14', `Existiu outro<br>${faixa('igual a mim')}`); poe(0, 1, ct + sub, 'há trinta anos');
poe(1, 9, ct + 'top:812px;font-size:80px;line-height:1.16;-webkit-text-stroke:18px #0b0a14', `Perdi de<br>${faixa('propósito')}`); poe(1, 9, ct + sub + ';font-size:38px', 'ninguém pode ver meu poder');
P.pronto();
