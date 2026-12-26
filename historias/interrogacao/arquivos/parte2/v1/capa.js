// Capas A (t = 0,5) e B (t = 1,5): mesma imagem, muda o texto. Tudo o que importa entre y 160 e 1120 (miolo 3:4 em 720x1280).
import { Palco, Ator, cam, V } from 'anime';
import { OGRO } from './comum.js';
const DAVI = { nome: 'Davi', rasgos: 0, pele: 0xe0a582, cabelo: { tipo: 'curto', cor: 0x5a3622 }, olhos: { olho: 0xb06a2a }, tronco: { tipo: 'moletom', cor: 0xf2b41e, cor2: '#ffffff' }, calca: { tipo: 'justa', cor: 0x2f4668 }, pes: { tipo: 'tenis', cor: 0xf2f2f2 }, detalhe: 0xffffff };
const P = new Palco({ dur: 2, cenario: 'floresta', variante: 'noite' }); P.luz({ suave: 1, nevoa: { cor: 0x12060a, d: .1 }, hemi: { ceu: 0x8a90d8, chao: 0x7a3a20, i: 1 }, sol: { cor: 0xffb478, i: 1.9, pos: [3.4, .5, 2.2] }, frente: { cor: 0x9aa0e8, i: .8, pos: [-2, 2, 4] }, borda: { cor: 0xff6a20, i: 1.3 }, grade: { exp: 1.0, vinheta: .9, sat: 1.15 } });
const A = P.ator(new Ator(P.cena, { ...DAVI, pos: [0, 0], vira: 0 })); A.faz(-1, 'assustado'); A.cara(-1, 'medo'); P.fx.fogo(-2, 9, V(-.75, .75, .35), { esc: 1.1, luz: .35 }); P.fx.fogo(-2, 9, V(.8, .7, .3), { esc: 1, luz: 0 });
const B = P.ator(new Ator(P.cena, { ...OGRO, pos: [.62, -1.5], vira: -14, postura: 'fera' })); B.cara(-1, { base: 'grito', brilho: 1 });
P.plano(0, (t) => { const c = A.S(.5).cabeca; return { p: V(c.x + .1, c.y - .16, c.z + 3), l: V(c.x + .24, c.y + .2, c.z), f: 36, mao: 0 }; });
const H = P.hud, poe = (t0, t1, css, html) => { const e = H.novo('', html); e.style.cssText += css; H.item(t0, t1, e, () => {}); };
const ct = 'text-align:center;left:0;right:0;color:#fff;text-transform:uppercase;paint-order:stroke fill;';
poe(-1, 9, 'inset:0;background:linear-gradient(#000d 0,#0007 24%,#0000 42%,#0000 58%,#000c 78%,#000e 100%)', '');
poe(-1, 9, 'left:0;right:0;top:176px;text-align:center', '<span style="background:#e01e2e;color:#fff;font-size:29px;padding:9px 20px;border-radius:9px">VOCÊ NÃO VAI ACREDITAR</span>');
poe(-1, 9, 'left:0;right:0;top:238px;text-align:center', '<span style="background:#0b0a14;color:#ffc22e;font-size:27px;padding:6px 18px;border-radius:9px;border:3px solid #ffc22e">PARTE 2</span>');
poe(-1, 9, 'left:40px;top:330px', '<svg width="190" height="170" viewBox="0 0 190 170"><path d="M14 16 C40 90 80 112 128 116 L120 84 L182 130 L112 164 L124 142 C66 138 18 104 14 16Z" fill="#f0202e" stroke="#fff" stroke-width="8" stroke-linejoin="round"/></svg>');
const faixa = (s) => `<span style="background:#e01e2e;padding:0 22px;border-radius:12px;-webkit-text-stroke:0">${s}</span>`;
poe(0, 1, ct + 'top:806px;font-size:84px;line-height:1.2;-webkit-text-stroke:18px #0b0a14', `Expulso<br>${faixa('sem poder')}`); poe(0, 1, ct + 'top:1034px;font-size:46px;color:#ffc22e;-webkit-text-stroke:11px #0b0a14', 'na primeira noite');
poe(1, 9, ct + 'top:806px;font-size:88px;line-height:1.2;-webkit-text-stroke:18px #0b0a14', `Não era<br>${faixa('fogueira')}`); poe(1, 9, ct + 'top:1034px;font-size:46px;color:#ffc22e;-webkit-text-stroke:11px #0b0a14', 'e eu cheguei perto');
P.pronto();
