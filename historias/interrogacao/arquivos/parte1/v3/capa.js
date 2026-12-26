// Capas A (t = 0,5) e B (t = 1,5): mesma imagem, muda o texto. Tudo o que importa entre y 160 e 1120 (miolo 3:4 em 720x1280).
import './lugar.js'; import { Palco, Ator, V } from 'anime'; import { NOVATO, cracha } from './comum.js';
const P = new Palco({ dur: 2, cenario: 'patio' }); P.luz({ nevoa: { cor: 0x141a3c, d: .02 }, hemi: { ceu: 0xa8b4f8, chao: 0x7a4a4a, i: 1.25 }, sol: { cor: 0xffd0b0, i: 2.3, pos: [3.4, .6, 2.6] }, frente: { cor: 0x9aa0e8, i: .8, pos: [-2, 2, 4] }, borda: { cor: 0xff3a40, i: 1.4 }, grade: { exp: .74, vinheta: .9, sat: 1.15 } });
const A = P.ator(new Ator(P.cena, { ...NOVATO, pos: [0, 2], vira: 0 })); cracha(A); A.faz(-1, 'assustado'); A.cara(-1, 'medo');
P.plano(0, () => { const c = A.S(.5).cabeca; return { p: V(c.x + .35, c.y - .16, c.z + 2.75), l: V(c.x, c.y + .02, c.z), f: 34, mao: 0 }; });
const H = P.hud, poe = (t0, t1, css, html) => { const e = H.novo('', html); e.style.cssText += css; H.item(t0, t1, e, () => {}); };
const ct = 'text-align:center;left:0;right:0;color:#fff;text-transform:uppercase;paint-order:stroke fill;';
poe(-1, 9, 'inset:0;background:linear-gradient(#000c 0,#0006 24%,#0000 42%,#0000 58%,#000c 78%,#000e 100%)', '');
poe(-1, 9, 'left:0;right:0;top:176px;text-align:center', '<span style="background:#e01e2e;color:#fff;font-size:29px;padding:9px 20px;border-radius:9px">VOCÊ NÃO VAI ACREDITAR</span>');
poe(-1, 9, 'left:0;right:0;top:238px;text-align:center', '<span style="background:#0b0a14;color:#ffc22e;font-size:27px;padding:6px 18px;border-radius:9px;border:3px solid #ffc22e">PARTE 1</span>');
poe(-1, 9, 'left:478px;top:300px;font-size:250px;line-height:1;color:#ff2038;-webkit-text-stroke:26px #fff;paint-order:stroke fill;transform:rotate(9deg);filter:drop-shadow(0 0 26px #ff2038)', '?');
poe(-1, 9, 'left:40px;top:330px', '<svg width="190" height="170" viewBox="0 0 190 170"><path d="M14 16 C40 90 80 112 128 116 L120 84 L182 130 L112 164 L124 142 C66 138 18 104 14 16Z" fill="#f0202e" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></svg>');
const faixa = (s) => `<span style="background:#e01e2e;padding:0 22px;border-radius:12px;-webkit-text-stroke:0">${s}</span>`, sub = 'top:1040px;font-size:42px;color:#ffc22e;-webkit-text-stroke:11px #0b0a14';
poe(0, 1, ct + 'top:800px;font-size:92px;line-height:1.12;-webkit-text-stroke:18px #0b0a14', `Meu poder:<br>${faixa('?')}`); poe(0, 1, ct + sub, 'e só tenho 30 dias');
poe(1, 9, ct + 'top:816px;font-size:76px;line-height:1.24;-webkit-text-stroke:18px #0b0a14', `Quem me<br>${faixa('matriculou?')}`); poe(1, 9, ct + sub + ';font-size:36px', 'um ano antes de eu chegar');
P.pronto();
