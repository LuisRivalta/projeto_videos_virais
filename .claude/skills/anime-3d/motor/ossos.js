// Esqueleto: uma pose (numeros simples) vira posicoes de juntas. Funcao pura, sem estado: da para calcular qualquer
// instante fora de ordem (rastros, capa, cabelo e render em paralelo dependem disso).
//
// O personagem olha para +Z; a direita DELE e -X. Unidades: metros, para um corpo de 1,72 m.
// Pose (tudo opcional, completa com a pose de base):
//   q  [x,y,z]      deslocamento do quadril (y 0 = em pe)
//   g  [rx,ry,rz]   gira o corpo inteiro em volta do quadril (mortal, queda, deitado), em graus
//   qr [rx,ry,rz]   quadril      c [..] peito (em relacao ao quadril)      h [..] cabeca (em relacao ao peito)
//                   rx + = inclina para frente, ry + = vira para a esquerda dele (ombro direito avanca), rz + = tomba para a direita dele
//   md, me [fora, cima, frente]  maos em relacao ao ombro; 1 = braco esticado. "fora" e sempre para longe do corpo
//   cd, ce          para onde aponta o cotovelo      dd, de  dedos (0 aberta, 1 punho)
//   pd, pe [fora, cima, frente, ponta, giro]  pes em metros; ponta + = calcanhar sobe; giro = graus para fora
//   jd, je          para onde aponta o joelho (fora, cima, frente)
//   ld, le          direcao da arma na mao direita / esquerda (fora, cima, frente)     du 0..1 segunda mao na arma
import { THREE, V, RAD, lerp, clamp, arco } from './base.js';
export const M = { quadril: .80, coxa: .375, canela: .36, torn: .085, tronco: .44, cab: .235, ombX: .165, braco: .27, ante: .25 };
export const BASE = {
  q: [0, 0, 0], g: [0, 0, 0], qr: [0, 0, 0], c: [0, 0, 0], h: [0, 0, 0],
  md: [.16, -.95, .06], me: [.16, -.95, .06], cd: [.35, -.1, -1], ce: [.35, -.1, -1], dd: .35, de: .35,
  pd: [.1, 0, 0, 0, 10], pe: [.1, 0, 0, 0, 10], jd: [.12, 0, 1], je: [.12, 0, 1],
  ld: [.15, .35, .93], le: [.15, .35, .93], du: 0,
};
export const CAMPOS = Object.keys(BASE), ESF = new Set(['md', 'me', 'cd', 'ce', 'jd', 'je', 'ld', 'le']);
export const pose = (o = {}, b = BASE) => { const r = {}; for (const c of CAMPOS) r[c] = o[c] ?? b[c]; return r; };
export function mistura(a, b, k, campo) {
  const f = (c) => { const x = a[c], y = b[c]; return typeof x === 'number' ? lerp(x, y, k) : ESF.has(c) ? arco(x, y, k) : x.map((v, i) => lerp(v, y[i], k)); };
  if (campo) return f(campo); const r = {}; for (const c of CAMPOS) r[c] = f(c); return r;
}
// troca direita com esquerda
export const espelha = (p) => { const n = ([a, b, c]) => [a, -b, -c]; return { q: [-p.q[0], p.q[1], p.q[2]], g: n(p.g), qr: n(p.qr), c: n(p.c), h: n(p.h), md: p.me, me: p.md, cd: p.ce, ce: p.cd, dd: p.de, de: p.dd, pd: p.pe, pe: p.pd, jd: p.je, je: p.jd, ld: p.le, le: p.ld, du: p.du }; };
const E = new THREE.Euler(0, 0, 0, 'YXZ');
export const quat = ([x, y, z]) => new THREE.Quaternion().setFromEuler(E.set(x * RAD, y * RAD, z * RAD, 'YXZ'));
export function ik(A, alvo, l1, l2, polo) {
  const d = V().subVectors(alvo, A); let L = d.length(); const n = L > 1e-5 ? d.clone().divideScalar(L) : V(0, -1, 0); L = clamp(L, Math.abs(l1 - l2) + .04, (l1 + l2) * .9985);
  const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), y = Math.sqrt(Math.max(0, l1 * l1 - x * x)); const p = polo.clone().addScaledVector(n, -polo.dot(n)); if (p.lengthSq() < 1e-6) p.set(n.y, -n.x, .01); p.normalize();
  return { A: A.clone(), B: A.clone().addScaledVector(n, x).addScaledVector(p, y), C: A.clone().addScaledVector(n, L), eixo: V().crossVectors(n, p).normalize() };
}
export function base3(X, Y, Z) { return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); }
const ortog = (v, n) => v.clone().addScaledVector(n, -v.dot(n)).normalize();
// r = { pos:[x,y,z], vira: graus, esc, ombro (multiplica a largura), pega2 (distancia da 2a mao na arma) }
export function resolve(P, r) {
  const s = r.esc || 1, ox = M.ombX * (r.ombro || 1), Y = quat([0, r.vira, 0]), G = Y.clone().multiply(quat(P.g));
  const H0 = V(P.q[0], M.quadril + P.q[1], P.q[2]), O = V(...r.pos), vy = (v) => v.applyQuaternion(Y).multiplyScalar(s).add(O);
  const hq = vy(H0.clone()), Qp = G.clone().multiply(quat(P.qr)), Qc = Qp.clone().multiply(quat(P.c)), Qm = Qp.clone().slerp(Qc, .5), Qh = Qc.clone().multiply(quat(P.h));
  const v = (x, y, z, Q) => V(x, y, z).multiplyScalar(s).applyQuaternion(Q);
  const cintura = hq.clone().add(v(0, .13, 0, Qp)), peito = cintura.clone().add(v(0, .13, .004, Qm)), nuca = peito.clone().add(v(0, .185, 0, Qc)), cabeca = nuca.clone().add(v(0, .25, .02, Qh));
  const R = { s, Q: { raiz: Y, G, quadril: Qp, meio: Qm, peito: Qc, cabeca: Qh }, quadril: hq, cintura, peito, nuca, cabeca, lado: {} };
  for (const [k, sx, m, c, p, j, l] of [['d', -1, 'md', 'cd', 'pd', 'jd', 'ld'], ['e', 1, 'me', 'ce', 'pe', 'je', 'le']]) {
    const a = P[m], om = peito.clone().add(v(sx * ox, .1, 0, Qc)), dir = (w) => V(sx * w[0], w[1], w[2]).applyQuaternion(G);
    om.add(dir(a).multiplyScalar(.035 * s)).add(v(0, .03 * Math.max(0, a[1]), 0, Qc));   // o ombro acompanha a mao
    const arma = dir(P[l]).normalize(); const L = M.braco + M.ante; let alvo = om.clone().add(dir(a).multiplyScalar(L * s));
    if (k === 'e' && P.du > .001) { const w = R.lado.d; alvo.lerp(w.punho.clone().addScaledVector(w.arma, -(r.pega2 ?? .13) * s), P.du); arma.lerp(w.arma, P.du).normalize(); }
    const b = ik(om, alvo, M.braco * s, M.ante * s, dir(P[c]));
    // mao: Z segue o antebraco, X e o eixo do cabo
    let Z = V().subVectors(b.C, b.B).normalize(); const armada = k === 'd' ? r.armaD : r.armaE || (r.armaD && P.du > .5);
    let X; if (armada) { X = arma.clone(); Z = Math.abs(Z.dot(X)) > .93 ? ortog(V(0, -1, .3).applyQuaternion(Qc), X) : ortog(Z, X); } else { X = b.eixo.clone().multiplyScalar(1); X = ortog(X, Z); const up = V(-sx, .55, 0).applyQuaternion(Qc); X = ortog(up.lerp(X, .25), Z); }
    const punho = b.C.clone().addScaledVector(V().subVectors(b.C, b.B).normalize(), .062 * s);
    // pe: a ponta erguida sobe o tornozelo para o pe girar na bola do pe
    const [fx, fy, fz, pt, gy] = P[p], qd = hq.clone().add(v(sx * .088, -.03, 0, Qp)), pr = pt * RAD, sobe = pt > 0 ? .135 * Math.sin(pr) : -.05 * Math.sin(pr);
    const pl = V(sx * fx, fy + M.torn + sobe, fz - (pt > 0 ? .02 * Math.sin(pr) : 0)).sub(H0).applyQuaternion(quat(P.g)).add(H0); const tz = vy(pl);
    const n = ik(qd, tz, M.coxa * s, M.canela * s, dir(P[j]).add(V(sx * Math.sin(gy * RAD), 0, 0).applyQuaternion(G).multiplyScalar(.4)));
    const Qpe = G.clone().multiply(quat([pt, sx * gy, 0]));
    R.lado[k] = { sx, ombro: om, cotovelo: b.B, pulso: b.C, eixoB: b.eixo, punho, arma, Qmao: base3(X, V().crossVectors(Z, X), Z), dedos: k === 'd' ? P.dd : P.de, coxa: qd, joelho: n.B, torn: n.C, eixoP: n.eixo, Qpe, ponta: n.C.clone().add(V(0, -.04, .15).multiplyScalar(s).applyQuaternion(Qpe)) };
  }
  return R;
}
