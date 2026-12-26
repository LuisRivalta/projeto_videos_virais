// Base do estilo: matematica, sombra de anime, contorno e malhas que dobram sem emenda.
import * as THREE from 'three';
export { THREE };
// lista com nome errado para a cena na hora, em vez de sair um boneco vazio
export const lista = (o, que) => new Proxy(o, { get(a, k) { if (typeof k === 'string' && !(k in a)) throw new Error(`${que} desconhecido: ${k}. Existem: ${Object.keys(a).join(', ')}`); return a[k]; } });
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const RAD = Math.PI / 180;
// ritmos: l linear, s suave, o sai rapido e assenta (golpe), i acelera (descida), b passa do ponto e volta, f seco
export const RITMO = {
  l: (k) => k, s: (k) => k * k * (3 - 2 * k), o: (k) => 1 - (1 - k) ** 3, i: (k) => k ** 2.4,
  b: (k) => { const c = 1.9; return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2; }, f: (k) => 1 - (1 - k) ** 5,
};
// trilha([[t, valor, ritmo?], ...], t): valor pode ser numero ou lista
export function trilha(ks, t) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) {
    const [a, va] = ks[i - 1], [b, vb, r] = ks[i], k = RITMO[r || 's']((t - a) / (b - a));
    return Array.isArray(va) ? va.map((x, j) => lerp(x, vb[j], k)) : lerp(va, vb, k);
  }
  return ks[ks.length - 1][1];
}
// interpola vetores pelo arco (mao e lamina giram em torno do ombro em vez de atravessar o corpo)
export function arco(a, b, k) {
  const la = Math.hypot(...a) || 1e-6, lb = Math.hypot(...b) || 1e-6, u = a.map((x) => x / la), w = b.map((x) => x / lb);
  let c = clamp(u[0] * w[0] + u[1] * w[1] + u[2] * w[2], -1, 1); const L = lerp(la, lb, k);
  if (c > .9995) { const r = u.map((x, i) => lerp(x, w[i], k)), n = Math.hypot(...r); return r.map((x) => x / n * L); }
  if (c < -.995) { const m = [w[0] * .02 - u[2] * .1, w[1], w[2] * .02 + u[0] * .1 + .14], n = Math.hypot(...m); return k < .5 ? arco(a, m.map((x) => x / n * lerp(la, lb, .5)), k * 2) : arco(m.map((x) => x / n * lerp(la, lb, .5)), b, k * 2 - 1); }
  const o = Math.acos(c), s = Math.sin(o), p = Math.sin((1 - k) * o) / s, q = Math.sin(k * o) / s; return u.map((x, i) => (x * p + w[i] * q) * L);
}
// ---------- material de anime ----------
const N = 128, gd = new Uint8Array(N);
for (let i = 0; i < N; i++) { const u = i / (N - 1); gd[i] = 255 * (.42 * ss(.47, .53, u) + .58 * ss(.66, .71, u)); }
const grad = new THREE.DataTexture(gd, N, 1, THREE.RedFormat); grad.minFilter = grad.magFilter = THREE.LinearFilter; grad.needsUpdate = true;
export const luzes = { rimDir: { value: V(-.6, .5, -.6) }, rimCol: { value: new THREE.Color(.25, .5, 1.2) }, sombra: { value: new THREE.Color(.05, .03, .09) }, suave: { value: 0 }, contato: { value: 1 } };
// tracos de lapis para o tecido (como sombreado a mao)
function tracos() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), r = rng(31); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512); g.lineCap = 'round';
  for (let i = 0; i < 1500; i++) { const x = r() * 512, y = r() * 512, l = 20 + r() * 70; g.strokeStyle = `rgba(0,0,0,${.05 + r() * .16})`; g.lineWidth = .8 + r() * 1.8; for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.quadraticCurveTo(x + ox + l * .5 + 3, y + oy + l * .7, x + ox + l * .8, y + oy + l * 1.5); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
let TR; export const texTracos = () => (TR ||= tracos());
// o: { traco (0..1), esc (repeticoes do traco), metal (0..1), brilho (cor emissiva), ...opcoes do MeshToonMaterial }
// luz suave (P.luz({ suave: 1 })): troca os degraus de anime por um degrade macio
const DEGRAU = THREE.ShaderChunk.gradientmap_pars_fragment.replace(/return vec3\( texture2D\( gradientMap, coord \)\.r \);/, 'return vec3( mix( texture2D( gradientMap, coord ).r, smoothstep( .2, 1.02, coord.x ), max( suave, macio ) ) );'); if (!DEGRAU.includes('suave')) throw new Error('three.js mudou: ajuste DEGRAU em base.js');
export function toon(cor, o = {}) {
  const { traco = .5, esc = 3, metal = 0, macio = 0, ...r } = o;
  const m = new THREE.MeshToonMaterial({ color: cor, gradientMap: grad, ...r }); m.defines = { ...(m.defines || {}), USE_UV: '' };
  const u = { rimDir: luzes.rimDir, rimCol: luzes.rimCol, sombraC: luzes.sombra, suave: luzes.suave, tr: { value: texTracos() }, kt: { value: traco }, es: { value: esc }, me: { value: metal }, macio: { value: macio } };
  m.userData.u = u; m.customProgramCacheKey = () => 'anime';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.fragmentShader = 'uniform vec3 rimDir,rimCol,sombraC; uniform sampler2D tr; uniform float kt,es,me,suave,macio;\n' + s.fragmentShader.replace('#include <gradientmap_pars_fragment>', DEGRAU).replace('#include <opaque_fragment>', `
      { vec3 Vv = normalize(vViewPosition); vec3 L = normalize((viewMatrix * vec4(rimDir,0.)).xyz);
        float f = 1. - max(dot(normal, Vv), 0.);
        float lu = dot(outgoingLight, vec3(.3,.6,.1)) / max(dot(diffuseColor.rgb, vec3(.3,.6,.1)), .02);
        float h = texture2D(tr, vUv*es).r; outgoingLight *= 1. - kt*(1.-.6*suave)*(1.-h)*mix(1.5, .5, smoothstep(.25,.9,lu));
        outgoingLight += sombraC * diffuseColor.rgb * (1.-smoothstep(.1,.6,lu));
        if (me > 0.) { vec3 Rf = reflect(-Vv, normal); float b = Rf.y*.5+.5; float k = smoothstep(.50,.53,b)*.55 + smoothstep(.70,.72,b)*.9 - smoothstep(.36,.33,b)*.35; outgoingLight += me*k*(diffuseColor.rgb*.7+.12)*(lu*.75+.12); }
        outgoingLight += rimCol * (diffuseColor.rgb*.8+.12) * smoothstep(mix(.52,.3,suave),mix(.62,.95,suave),f) * smoothstep(.05,.35,dot(normal,L)); }
      #include <opaque_fragment>`);
  };
  return m;
}
export const outMat = (w) => new THREE.ShaderMaterial({ clipping: true,
  side: THREE.BackSide, uniforms: { w: { value: w } },
  vertexShader: 'uniform float w;\n#include <clipping_planes_pars_vertex>\nvoid main(){ vec4 p = modelViewMatrix*vec4(position,1.); vec3 n = normalize(normalMatrix*normal); p.xyz += n*w*min(-p.z,9.); gl_Position = projectionMatrix*p; vec4 mvPosition = p;\n#include <clipping_planes_vertex>\n}',
  fragmentShader: '#include <clipping_planes_pars_fragment>\nvoid main(){\n#include <clipping_planes_fragment>\n gl_FragColor = vec4(.012,.006,.014,1.); }',
});
export const OUT = outMat(.0023), OUTF = outMat(.0014);
export function mk(geo, mat, pai, fino, contorno = true) {
  const g = new THREE.Mesh(geo, mat); g.castShadow = g.receiveShadow = true;
  if (contorno) { const c = new THREE.Mesh(geo, fino ? OUTF : OUT); c.userData.contorno = true; g.add(c); } pai?.add(g); return g;
}
export const semCorte = (m) => { m.traverse((o) => { o.frustumCulled = false; }); return m; };
// ---------- Loft: malha por aneis; cada anel = { p, x, z (eixos), a, b (raios), n (2 = elipse, 4 = quase caixa) } ----------
export class Loft {
  constructor(mat, pai, aneis = 24, seg = 20, { fino = false, uv = [1, 1], contorno = true } = {}) {
    this.R = aneis; this.S = seg; const nv = aneis * (seg + 1), g = this.g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nv * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nv * 3), 3));
    const u = new Float32Array(nv * 2); for (let r = 0; r < aneis; r++) for (let s = 0; s <= seg; s++) { u[(r * (seg + 1) + s) * 2] = s / seg * uv[0]; u[(r * (seg + 1) + s) * 2 + 1] = r / (aneis - 1) * uv[1]; }
    g.setAttribute('uv', new THREE.BufferAttribute(u, 2));
    const ix = []; for (let r = 0; r < aneis - 1; r++) for (let s = 0; s < seg; s++) { const a = r * (seg + 1) + s, b = a + 1, c = a + seg + 1, d = c + 1; ix.push(a, b, c, b, d, c); }
    g.setIndex(ix); this.m = semCorte(mk(g, mat, pai, fino, contorno));
  }
  set(F) {
    const P = this.g.attributes.position.array, S = this.S + 1; let k = 0;
    for (const f of F) for (let s = 0; s < S; s++) {
      const a = (s % this.S) / this.S * Math.PI * 2; let c = Math.cos(a), d = Math.sin(a);
      if (f.n && f.n !== 2) { const e = 2 / f.n; c = Math.sign(c) * Math.abs(c) ** e; d = Math.sign(d) * Math.abs(d) ** e; }
      const X = c * f.a, Z = d * f.b * (d < 0 && f.tras ? f.tras : 1);
      P[k++] = f.p.x + f.x.x * X + f.z.x * Z; P[k++] = f.p.y + f.x.y * X + f.z.y * Z; P[k++] = f.p.z + f.x.z * X + f.z.z * Z;
    }
    this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals();
    const n = this.g.attributes.normal.array; for (let r = 0; r < this.R; r++) { const i = r * S * 3, j = i + this.S * 3; for (let q = 0; q < 3; q++) n[i + q] = n[j + q] = (n[i + q] + n[j + q]) / 2; }
    return this;
  }
}
// curva parada (cabelo, alcas, cabos): pontos + raio(u) + achatamento
export function tubo(mat, pai, pts, raio, { flat = 1, aneis = 22, seg = 14, fino = false, ref = V(0, 0, 1), uv } = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map((q) => (q.isVector3 ? q : V(...q)))), L = c.getLength(), F = [], T = V();
  let X = null; for (let r = 0; r < aneis; r++) {
    const u = .5 - .5 * Math.cos(r / (aneis - 1) * Math.PI), p = c.getPoint(u); c.getTangent(u, T); if (!X) { X = V().crossVectors(Math.abs(T.dot(ref)) > .92 ? V(0, 1, 0) : ref, T).normalize(); } X = X.clone().addScaledVector(T, -X.dot(T)).normalize();
    let R = raio(u); const e = Math.min(u, 1 - u) * L; if (e < R) R *= Math.sqrt(Math.max(1e-5, 1 - (1 - e / R) ** 2)); F.push({ p, x: X, z: V().crossVectors(T, X), a: R, b: R * flat });
  }
  return new Loft(mat, pai, aneis, seg, { fino, uv }).set(F);
}
// caixa com canto redondo, feita de Loft
export function caixa(mat, pai, w, h, d, { n = 6, fino = false, bis = .06 } = {}) {
  const F = [], e = Math.min(w, h, d) * bis * 4; for (const [y, k] of [[-h / 2, .001], [-h / 2, 1 - e / w], [-h / 2 + e * .3, 1 - e * .25 / w], [-h / 2 + e, 1], [h / 2 - e, 1], [h / 2 - e * .3, 1 - e * .25 / w], [h / 2, 1 - e / w], [h / 2, .001]]) F.push({ p: V(0, y, 0), x: V(1, 0, 0), z: V(0, 0, -1), a: w / 2 * k, b: d / 2 * k, n });
  const l = new Loft(mat, pai, 8, 28, { fino }).set(F); return l.m;
}
export const NOISE = 'float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return vn(p)*.55+vn(p*2.1+3.)*.3+vn(p*4.3+7.)*.15;}';
