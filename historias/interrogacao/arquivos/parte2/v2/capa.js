// Capas A (t = 0,5) e B (t = 1,5): mesma imagem, muda o texto. Tudo o que importa entre y 160 e 1120 (miolo 3:4 em 720x1280).
import './lugar.js'; import { Palco, Ator, V } from 'anime'; import { NOVATO, cracha } from './comum.js'; import { Ticao } from './ticao.js'; import { toco } from './pecas.js';
const P = new Palco({ dur: 2, cenario: 'mata', variante: 'noite' }); P.luz({ nevoa: { cor: 0x183a44, d: .042 }, hemi: { ceu: 0x9cc4e8, chao: 0x5a3a3a, i: 1.5 }, sol: { cor: 0xb8dcff, i: 2 }, frente: { cor: 0xffc890, i: 2, pos: [2, 1, 4] }, borda: { cor: 0xff8a30, i: 1.6 }, grade: { exp: 1.4, vinheta: .8, sat: 1.2 } });
const A = P.ator(new Ator(P.cena, { ...NOVATO, pos: [-.32, 0], vira: 10 })); cracha(A); A.faz(-1, 'dedo'); A.cara(-1, 'medo'); toco(P, A, -1, 9);
const T = P.ator(new Ticao(P.cena, { pos: [.42, .75], vira: -10, esc: 1.1 })); T.sobe(-2, .42, 'l'); T.faz(-1, 'alerta'); T.abre = () => 1;
P.plano(0, () => ({ p: V(.1, 1.2, 3.5), l: V(.06, 1.12, 0), f: 40, mao: 0 }));
const H = P.hud, poe = (t0, t1, css, html) => { const e = H.novo('', html); e.style.cssText += css; H.item(t0, t1, e, () => {}); };
const ct = 'text-align:center;left:0;right:0;color:#fff;text-transform:uppercase;paint-order:stroke fill;';
poe(-1, 9, 'inset:0;background:linear-gradient(#000c 0,#0006 24%,#0000 42%,#0000 58%,#000c 78%,#000e 100%)', '');
poe(-1, 9, 'left:0;right:0;top:176px;text-align:center', '<span style="background:#e01e2e;color:#fff;font-size:29px;padding:9px 20px;border-radius:9px">VOCÊ NÃO VAI ACREDITAR</span>');
poe(-1, 9, 'left:0;right:0;top:238px;text-align:center', '<span style="background:#0b0a14;color:#ffc22e;font-size:27px;padding:6px 18px;border-radius:9px;border:3px solid #ffc22e">PARTE 2</span>');
poe(-1, 9, 'left:452px;top:392px;transform:rotate(38deg)', '<svg width="190" height="170" viewBox="0 0 190 170"><path d="M14 16 C40 90 80 112 128 116 L120 84 L182 130 L112 164 L124 142 C66 138 18 104 14 16Z" fill="#f0202e" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></svg>');
const faixa = (s) => `<span style="background:#e01e2e;padding:0 22px;border-radius:12px;-webkit-text-stroke:0">${s}</span>`, sub = 'top:1040px;font-size:42px;color:#ffc22e;-webkit-text-stroke:11px #0b0a14';
poe(0, 1, ct + 'top:806px;font-size:84px;line-height:1.16;-webkit-text-stroke:18px #0b0a14', `A espada<br>${faixa('quebrou')}`); poe(0, 1, ct + sub, 'e eu não tenho magia');
poe(1, 9, ct + 'top:806px;font-size:84px;line-height:1.16;-webkit-text-stroke:18px #0b0a14', `Perdi pro<br>${faixa('nível 1?')}`); poe(1, 9, ct + sub + ';font-size:38px', 'o mais fraco da floresta');
P.pronto();
