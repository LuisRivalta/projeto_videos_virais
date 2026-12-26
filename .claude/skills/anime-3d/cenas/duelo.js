// Demonstracao: Kael x Sombra no lago em chamas. Mostra corrida, clinch, esquiva, combo de punho e chute, magia, salto, combo aereo, aura e golpe final.
import { Palco, Ator, Luta, cam, V } from 'anime';
import { ELENCO } from 'anime';
const P = new Palco({ dur: 24, cenario: 'lago', variante: 'incendio' }), L = new Luta(P);
const A = P.ator(new Ator(P.cena, { ...ELENCO.kael, rasgos: 2, pos: [-7.4, 0], vira: 90, arma: 'katana', postura: 'espada', cara: 'determinado', vida: 100 }));
const B = P.ator(new Ator(P.cena, { ...ELENCO.capuz, pos: [7.4, 0], vira: -90, postura: 'pesada', vida: 170 }));
P.luz({ suave: .35, contato: 1.2 });   // luta: sombra ainda marcada, so um pouco mais macia, e o pe preso no chao
P.som(0, 'trilha', { bpm: 156, sobe: 1 }); P.som(0, 'ambiente', { tipo: 'fogo' });
// 1. investida e clinch
A.anda(0, 1.5, [-.8, 0], { mov: 'ninja' }); B.anda(0, 1.5, [.8, 0], { mov: 'disparar' }); B.cara(0, { base: 'bravo', brilho: 1 });
P.plano(0, cam.corrida(A, { lado: [32, 14], dist: [3.4, 2.5], alto: .42 })); P.plano(.78, cam.corrida(B, { lado: [-34, -16], dist: [3.4, 2.4], alto: .4 }));
P.plano(1.36, cam.dupla(A, B, { gira: [-10, 6], alto: .7, dist: [1.05, .86] })); L.trava(1.56, 2.6, A, B); P.plano(1.98, cam.rosto(A, { lado: [40, 30], dist: [1.9, 1.6], rol: -6 })); P.plano(2.3, cam.rosto(B, { lado: [-34, -26], dist: [2, 1.7], rol: 6 }));
// 2. chute separa; foice passa por cima; combo de punho e perna
P.plano(2.62, cam.dupla(A, B, { gira: [14, 4], alto: .8 })); L.bate(2.86, B, 'chuteFrontal', A, { reacao: 'cambaleia' });
L.bate(3.98, B, 'ceifa', A, { erra: true }); A.faz(3.72, 'abaixa'); A.cara(3.7, 'surpresa'); P.plano(3.5, cam.dupla(A, B, { gira: [-24, -14], alto: .5, dist: .92 })); P.lenta(3.86, .24, .35);
L.bate(4.52, A, 'socoCorpo', B); L.bate(4.88, A, 'cruzado', B, { espelho: false }); L.bate(5.2, A, 'joelhada', B); P.plano(4.36, cam.dupla(A, B, { gira: [18, 30], alto: .9, dist: .84 }));
P.plano(5.36, cam.dupla(A, B, { gira: [-16, -8], alto: .5, dist: [.95, 1.05] })); P.recentra(5.36, A, B); L.bate(5.8, A, 'chuteGiratorio', B, { lenta: .16, tela: true });
// 3. ele levanta e atira laminas de magia
P.plano(6.0, cam.corpo(B, { lado: [82, 70], alto: .55, dist: [5, 4.4] })); B.faz(7.0, 'kipUp'); L.chao(7.45, V(...B.raiz(7.45).pos), .7); P.recentra(6.72, B); P.plano(6.72, cam.corpo(B, { lado: [78, 62], alto: .45, dist: [4.4, 3.6] })); P.plano(7.62, cam.rosto(B, { lado: [-20, -12], dist: [2, 1.6], rol: 4 })); B.cara(7.5, 'furia'); P.fx.aura(B, 7.5, 9.6, { cor: 0x8a30ff, cor2: 0xe0a0ff });
P.plano(8.2, cam.ombro(B, A, { alto: 1.75, dist: 2.1, lado: .7 })); L.dispara(8.6, B, 'ceifa', A, { tipo: 'corte', cor: 0xa040ff, vel: 9, erra: true, em: 'quadril' }); L.salto(8.42, A, 'mortalFrente'); P.lenta(8.86, .22, .4);
P.recentra(9.12, A, B); P.plano(9.12, cam.dupla(A, B, { gira: [-12, 0], alto: .7 })); L.dispara(9.62, B, 'ceifa', A, { tipo: 'corte', cor: 0xa040ff, vel: 12, defende: true });
// 4. A avanca, a pancada racha o lago, combo de espada e corte no ar
A.anda(10.0, 10.75, [B.posXZ(10)[0] - 1.35, 0], { mov: 'disparar' }); A.cara(10, 'grito'); P.recentra(10, A, B); P.plano(10.0, cam.corrida(A, { lado: [62, 84], dist: [2.7, 3.1], alto: .4 }));
P.plano(10.62, cam.dupla(A, B, { gira: [20, 12], alto: .55 })); L.bate(11.3, B, 'esmaga', A, { erra: true }); A.faz(11.06, 'esquivaTras'); { const p = B.trecho(11.3, 'arma')[1]; P.fx.terremoto(11.3, V(p.x, 0, p.z), { forca: 1.7, molhado: true }); P.tremor(11.3, 2); P.som(11.3, 'pesada', { f: 1.2 }); P.som(11.3, 'agua', { f: 1 }); }
P.recentra(11.74, A, B); P.plano(11.74, cam.dupla(A, B, { gira: [-20, -30], alto: .8, dist: .9 })); L.bate(12.02, A, 'corte', B); L.bate(12.42, A, 'corteVolta', B); L.bate(12.86, A, 'corteGiro', B, { reacao: 'levaCara' }); P.plano(12.66, cam.dupla(A, B, { gira: [28, 18], alto: .6, dist: .9 }));
P.recentra(13.12, A, B); P.plano(13.12, cam.dupla(A, B, { gira: [8, -6], alto: .35, dist: [1.12, 1.62] })); L.bate(13.42, A, 'corteSubindo', B, { lenta: .1 }); L.bate(14.12, A, 'corteAereo', B, { tela: true, lenta: .14, forca: 3, dano: 30 });
// 5. a sombra explode, Kael acende
P.recentra(15.1, B); A.vai(15.1, 15.12, [A.posXZ(15.1)[0] - 1.6, .4]); P.plano(15.1, cam.corpo(B, { lado: [-34, -22], alto: [.5, .3], dist: [3.9, 3.1], mira: .8 })); B.faz(15.1, 'levantar'); B.cara(15.1, 'furia'); P.fx.aura(B, 15.6, 17.2, { cor: 0x8a30ff, cor2: 0xf0c0ff, forca: 1.6 }); P.som(15.2, 'sobe'); { const t = 16.3, p = V(...B.raiz(t).pos); P.fx.ondaChao(t, p, { r: 5, cor: 0xc080ff }); P.fx.agua(t, p, { forca: 2 }); P.som(t, 'explosao'); P.som(t, 'rugido', { f: .8 }); P.tremor(t, 2.4, .6); P.tela(t, 'flash', { f: .8, cor: 0xb070ff, dur: .2 }); A.olha(t, B, .05); A.faz(t + .1, 'voaLonge'); A.dano.push([t + .1, 45]); A.cara(t + .1, 'dor'); L.tomba(t + .64, A); }
P.plano(16.36, (t, u) => { const S = A.S(t), c = S.quadril.clone().lerp(S.cabeca, .5), g = (A.raiz(16.36).vira + 78) * Math.PI / 180, d = 5.5 + .3 * u; return { p: V(c.x + Math.sin(g) * d, Math.max(.5, c.y * .8), c.z + Math.cos(g) * d), l: c, f: 36, ab: .9 }; });   // segue o corpo no ar, sem atraso P.plano(16.75, cam.ombro(B, A, { alto: 1.5, dist: 2, lado: .7, mira: .5 })); A.faz(17.5, 'levantar'); P.recentra(17.46, A); P.plano(17.46, cam.corpo(A, { lado: [30, 20], alto: .3, dist: [3.6, 3.0], mira: .75 }));
A.faz(18.4, 'carregar', { mix: .2 }); A.cara(18.4, 'furia'); P.fx.aura(A, 18.5, 21.2, { cor: 0xff7a10, cor2: 0xfff0a0, forca: 1.4 }); P.fx.suga(18.4, 19.4, V(...A.raiz(18.6).pos).add(V(0, 1, 0)), { cor: 0xffb050 }); P.som(18.35, 'carregar'); P.plano(18.7, cam.rosto(A, { lado: [18, 10], dist: [2.1, 1.5], alto: -.05 })); P.tremor(18.9, .5, .9);
// 6. golpe final
B.faz(19.4, 'pesada'); B.vai(19.41, 19.42, [A.posXZ(19)[0] + 4.2, 0]); P.recentra(19.42, A, B); P.plano(19.42, cam.dupla(A, B, { gira: [0, 0], alto: .35, dist: [1, .94], max: 22 })); P.plano(20.02, cam.ombro(B, A, { alto: 1.5, dist: 1.7, lado: .6 })); L.bate(20.52, A, 'saque', B, { alcance: 6, reacao: 'cambaleia', dano: 80, lenta: .3, congela: .3 }); P.som(20.3, 'saque');
P.plano(20.4, cam.dupla(A, B, { gira: [-6, 6], alto: .45, dist: [1.05, 1.15] })); B.faz(21.5, 'desaba'); B.cara(20.6, 'surpresa'); L.chao(22.5, V(...B.raiz(22.5).pos), 1); P.som(22.5, 'queda'); P.recentra(21.35, A, B); P.plano(21.35, cam.dupla(A, B, { gira: [30, 24], alto: .5, dist: .95 })); A.cara(21, 'frio');
P.hud.vida(A, { estilo: 'jogador', nivel: 'NV 12' }); P.hud.vida(B, { nivel: 'NV 47' }); P.hud.combo(L.golpes.filter((t) => t > 4.4 && t < 6)); P.hud.combo(L.golpes.filter((t) => t > 11.9 && t < 14.3));
P.hud.legenda(0, 1.4, 'Ele é nível <b>47</b>'); P.hud.legenda(6.8, 8.1, 'Achei que tinha <b>acabado</b>'); P.hud.legenda(17.5, 18.6, 'Então eu lembrei do <b>golpe</b>'); P.hud.titulo(22.6, 24, '<b>VITÓRIA</b>', { y: 380 }); P.som(22.6, 'nivel');
L.passos(); P.pronto();
