// Ticao: bicho de carvao do tamanho de um gato grande, nivel 1. Corpo em brasa coberto de pedras de carvao; duas placas no peito escondem a brasa (o ponto fraco).
// T.abre = (t) => 0..1 abre as placas do peito. T.apaga = (t) => 0..1 esfria o corpo inteiro. new Ticao(P.cena, { pos, vira })
import { Bicho, MOVB, THREE, V, toon, mk, halo, rng, clamp, lerp } from 'anime';
const CAR = 0x2a2230, CLARO = 0x4a4050, BRASA = 0xff6a18;
const PLANTA = {
  nome: 'Tição', cor: 0x2c2430, costas: 0x1c1622, barriga: 0x40303a, pele: 'liso', garra: 0xffa040, porte: .42, nivel: .85, balanco: .9, vida: 100, peso: .8, meio: .3,
  tronco: [[-.2, .34, .12, .12], [-.04, .36, .14, .14], [.12, .38, .15, .16], [.24, .4, .13, .15]], pescoco: [[.28, .5, .11, .12], [.31, .58, .1, .1]], cauda: [[-.32, .37, .07, .07], [-.43, .44, .05, .05], [-.52, .54, .04, .04], [-.57, .65, .012, .012]],
  pernas: [{ em: 'peito', x: .1, z: .01, y: -.06, l1: .15, l2: .16, l3: .05, polo: -1, r: [.066, .044, .036], pata: .05, unha: .5 }, { em: 'quadril', x: .1, z: -.02, y: -.03, l1: .15, l2: .16, l3: .07, polo: 1, r: [.08, .048, .036], pata: .052, unha: .5 }],
  cabeca: { comp: .165, larg: .135, alto: .12, ponta: .5, dentes: 5, presa: .8, boca: 0xff5a10, lingua: 0xffb040, chifres: [[[.085, .08, -.02], [.125, .17, -.03], [.14, .27, -.01]]], corChifre: CAR, rChifre: .042, olho: { cor: 0xff9a20, r: .05, x: .6, y: .34, z: .28, fenda: true, brilho: 2.1, fundo: '#ff7a10' } },
};
export class Ticao extends Bicho {
  constructor(cena, o = {}) { super(cena, { ...PLANTA, ...o, movs: { bote: { ...MOVB.bote, som: 'chute' }, ...o.movs } }); this.abre = () => 0; this.apaga = () => 0; }
  monta(o) {
    super.monta(o); const G = this.G, r = rng(17); this.mat.emissive = new THREE.Color(BRASA); this.mat.emissiveIntensity = 1; this.brasaM = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.3, .3) });
    const mc = [toon(CAR, { traco: .7, esc: 2 }), toon(CLARO, { traco: .7, esc: 2 })], gs = [0, 1, 2].map((s) => { const g = new THREE.IcosahedronGeometry(.5, 1), p = g.attributes.position, q = new Map(), z = rng(5 + s); for (let i = 0; i < p.count; i++) { const k = [p.getX(i), p.getY(i), p.getZ(i)].map((x) => x.toFixed(3)).join(); if (!q.has(k)) q.set(k, .78 + z() * .4); const f = q.get(k); p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f); } g.computeVertexNormals(); return g; });
    this.pedras = []; for (let i = 0; i < 17; i++) { const u = .1 + .84 * i / 16, n = u < .32 ? 5 : 9; for (let j = 0; j < n; j++) { const a = (j + (i % 2) * .5) / n * 6.283; if (u > .56 && u < .8 && Math.cos(a) < -.72) continue; this.pedras.push({ q: mk(gs[(i + j) % 3], mc[r() < .3 ? 1 : 0], G, true), u: u + (r() - .5) * .016, a, s: (u < .32 ? .062 : .098) * (.85 + r() * .4), g: r() * 6 }); } }
    this.cap = Array.from({ length: 9 }, (_, i) => { const q = mk(gs[i % 3], mc[i % 4 ? 0 : 1], this.cab.g, true), a = (i % 3 - 1) * .062, b = Math.floor(i / 3); q.position.set(a, .105 - b * .004 - Math.abs(a) * .35, .05 - b * .065); q.scale.set(.075, .05, .08); q.rotation.y = i; return q; });
    // peito: brasa + duas placas que abrem para os lados
    this.nucleo = new THREE.Group(); G.add(this.nucleo); this.br = new THREE.Mesh(new THREE.IcosahedronGeometry(.062, 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 2.4, .8) })); this.nucleo.add(this.br); this.ha = halo(new THREE.Color(1, .45, .1), .62); this.nucleo.add(this.ha); this.ha.position.z = .06;
    this.placas = [-1, 1].map((s) => { const e = new THREE.Group(); e.position.set(s * .085, 0, -.01); this.nucleo.add(e); for (const [x, y, z, t] of [[-.045, .045, .062, .095], [-.045, -.045, .055, .095], [-.012, 0, .05, .1]]) { const q = mk(gs[t > .098 ? 1 : 0], mc[0], e, true); q.position.set(s * x, y, z); q.scale.set(t * .95, t * 1.05, t * .5); q.rotation.z = s * y * 9; } return { e, s }; });
    this.olhoL = [-1, 1].map((s) => { const h = halo(new THREE.Color(1, .4, .08), .26); h.position.set(s * .088, .045, .1); this.cab.g.add(h); return h; });
  }
  veste(S, t, v) {
    super.veste(S, t, v); const k = this.k, ab = clamp(this.abre(t)), fr = clamp(this.apaga(t)), pu = (1 + .16 * Math.sin(t * 6)) * (1 - fr); this.mat.emissiveIntensity = (1.1 + 1.1 * ab) * pu; this.matP.emissive?.set(BRASA); this.matP.emissiveIntensity = .006 * pu;
    const Y = V(0, 1, 0); for (const { q, u, a, s, g } of this.pedras) { const e = this.naEspinha(S, u), c = Math.cos(a), n = Math.sin(a), d = e.Z.clone().multiplyScalar(c).addScaledVector(e.X, n); q.position.copy(e.p).addScaledVector(e.Z, e.b * .93 * c).addScaledVector(e.X, e.a * .93 * n); q.quaternion.setFromUnitVectors(Y, d.normalize()); q.rotateY(g); q.scale.set(s, s * .52, s).multiplyScalar(k); }
    const f = V(0, 0, 1).applyQuaternion(S.Q.peito), d = V(0, -1, 0).applyQuaternion(S.Q.peito); this.nucleo.position.copy(S.peito).addScaledVector(f, .1 * k).addScaledVector(d, .05 * k); this.nucleo.quaternion.copy(S.Q.peito); this.nucleo.rotateX(.25); this.nucleo.scale.setScalar(k);
    this.br.scale.setScalar(lerp(.8, 1.15, ab) * (1 + .08 * ab * Math.sin(t * 22))); this.br.material.color.setRGB(4 * (1 - fr) + .05, 2.2 * (1 - fr) + .04, .7 * (1 - fr) + .05); this.ha.material.uniforms.i.value = (.08 + .75 * ab) * pu; for (const { e, s } of this.placas) { e.rotation.y = s * ab * 1.5; e.position.x = s * (.085 + .02 * ab); }
    const ol = clamp(S.P.ol) * (1 - fr); for (const h of this.olhoL) h.material.uniforms.i.value = .34 * ol * (1 + .15 * Math.sin(t * 13));
  }
  // centro da brasa do peito
  brasa(t) { const S = this.S(t); return S.peito.clone().add(V(0, -.05, .15).multiplyScalar(this.k).applyQuaternion(S.Q.peito)); }
}
