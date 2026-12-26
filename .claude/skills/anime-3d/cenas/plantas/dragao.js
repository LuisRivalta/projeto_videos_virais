// Planta de dragao: so medidas + um enfeite proprio. E um exemplo de criacao, nao um limite (ver CRIACAO.md)
import { THREE, V, toon, mk } from 'anime';
export const DRAGAO = {
  nome: 'Dragão', cor: 0xa82c34, costas: 0x5a1428, barriga: 0xe8b468, pele: { tipo: 'escama', tam: .8 }, garra: 0xf0dcb0, peso: 3, vida: 400, porte: 1.5,
  tronco: [[-.75, 1.4, .34, .38], [-.2, 1.42, .4, .46], [.4, 1.5, .46, .54], [.85, 1.6, .38, .48]],
  pescoco: [[1.15, 1.85, .27, .34], [1.36, 2.2, .21, .26], [1.55, 2.52, .175, .21], [1.8, 2.72, .15, .17]],
  cauda: [[-1.15, 1.28, .27, .3], [-1.6, 1.06, .21, .23], [-2.05, .84, .16, .17], [-2.5, .66, .115, .12], [-2.95, .54, .075, .08], [-3.35, .5, .035, .04]],
  pernas: [{ em: 'peito', x: .34, z: 0, y: -.12, l1: .62, l2: .58, l3: .2, polo: -1, r: [.23, .135, .095], pata: .15 }, { em: 'quadril', x: .34, z: .02, y: -.02, l1: .68, l2: .6, l3: .34, polo: 1, r: [.32, .15, .095], pata: .16 }],
  cabeca: { comp: .74, larg: .24, alto: .23, ponta: .6, olha: -8, olho: { cor: 0xffd030, r: .078, brilho: 1.1 }, chifres: [[[.13, .15, -.16], [.2, .3, -.4], [.24, .36, -.72], [.2, .52, -.98]], [[.2, .02, -.16], [.33, .04, -.34], [.4, .1, -.52]]], corChifre: 0xe8d4a0, rChifre: .055 },
  asas: { braco: .95, ante: 1.25, dedos: [2.3, 2.2, 1.8, 1.35], x: .24, y: .34, z: -.12, cor: 0xe07a3a }, crista: { de: .06, ate: .93, n: 22, h: .26, cor: 0xf0c070 },
  // a parte livre: ponta de lanca em chamas na cauda
  enfeita(b) { const s = mk(new THREE.OctahedronGeometry(1), toon(0xf0c070, { traco: .3 }), b.G); s.scale.set(.05, .16, .28).multiplyScalar(b.k); return (S) => { const e = b.naEspinha(S, 0); s.position.copy(e.p).addScaledVector(e.T, -.12 * b.k); s.quaternion.setFromUnitVectors(V(0, 0, 1), e.T); }; },
};
