import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { SHOTS, DURATION } from './shots.js';
import { overlay, kick } from './overlay.js';

const W = 720, H = 1280;
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1);
renderer.setSize(W, H); renderer.localClippingEnabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').prepend(renderer.domElement);

// ---------- shared environment (reflections for the metal) ----------
const SKY_FRAG = `
  uniform vec3 top, mid, horizon, floorC; varying vec3 vDir;
  void main(){
    vec3 d = normalize(vDir);
    float y = d.y;
    vec3 c = y > 0.0 ? mix(mix(horizon, mid, smoothstep(0.0,0.12,y)), top, smoothstep(0.1,0.8,y))
                     : mix(horizon, floorC, smoothstep(0.0,-0.08,y));
    gl_FragColor = vec4(c,1.0);
    #include <colorspace_fragment>
  }`;
export function skyMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      top: { value: new THREE.Color(0x2b78d6) }, mid: { value: new THREE.Color(0x5b9fea) },
      horizon: { value: new THREE.Color(0x92c3f2) }, floorC: { value: new THREE.Color(0xa9cdf1) },
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir = (modelMatrix*vec4(position,1.)).xyz - cameraPosition; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z = gl_Position.w; }`,
    fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, toneMapped: false,
  });
}
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
{
  const s = new THREE.Mesh(new THREE.SphereGeometry(20, 64, 32), skyMaterial());
  s.material.toneMapped = true; envScene.add(s);
  const u = s.material.uniforms;
  u.top.value.set(0x9aa6b6); u.mid.value.set(0xb7c2cf); u.horizon.value.set(0xe2e6ea); u.floorC.value.set(0x5c6066);
  const panel = (w, h, pos, inten) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(inten, inten, inten), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); envScene.add(m);
  };
  panel(8, 4, [-6, 8, 6], 3.2);   // key softbox
  panel(4, 10, [9, 3, -2], 1.6); // rim strip
  panel(10, 3, [0, 4, -9], 1.0);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({ color: 0x7d8fa6 }));
  fl.rotation.x = -Math.PI / 2; fl.position.y = -1.2; fl.material.color.set(0x55595f); envScene.add(fl);
}
const envTex = pmrem.fromScene(envScene, 0.02).texture;

export function makeStage({ shadowSize = 3, sunDir = [-3, 6, 4], sun = 2.3 } = {}) {
  const scene = new THREE.Scene();
  scene.environment = envTex;
  scene.environmentIntensity = 1.0;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(80, 48, 24), skyMaterial());
  sky.frustumCulled = false; sky.renderOrder = -10;
  scene.add(sky); scene.userData.sky = sky;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: 0x1a3a66, opacity: 0.32 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x7f93ad, 0.75); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff3e6, sun);
  key.position.set(...sunDir); key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536);
  const c = key.shadow.camera; c.left = c.bottom = -shadowSize; c.right = c.top = shadowSize; c.near = 0.5; c.far = 30;
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 4;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xdbe9ff, 1.2); rim.position.set(4, 3, -5); scene.add(rim);
  Object.assign(scene.userData, { key, hemi, rim, ground });
  return scene;
}

// ---------- post ----------
const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const composer = new EffectComposer(renderer, rt);
const dummyScene = new THREE.Scene(), dummyCam = new THREE.PerspectiveCamera();
const renderPass = new RenderPass(dummyScene, dummyCam);
const bokeh = new BokehPass(dummyScene, dummyCam, { focus: 2, aperture: 0.002, maxblur: 0.01 });
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.25, 0.4, 1.6);
const grade = new ShaderPass({   // edit: bw preto e branco, red duotônico vermelho, rgb separação de cor, zoom borrão radial, inv negativo
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 0.28 }, bw: { value: 0 }, red: { value: 0 }, rgb: { value: 0 }, zoom: { value: 0 }, inv: { value: 0 }, con: { value: 0 }, vio: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig, bw, red, rgb, zoom, inv, con, vio; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uTime*7.13) * 43758.5453); }
    vec3 px(vec2 u){ vec2 d = (u - 0.5); vec2 o = d * rgb * 0.05 + vec2(rgb * 0.006, 0.0); return vec3(texture2D(tDiffuse, u + o).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - o).b); }
    void main(){ vec3 c = vec3(0.0);
      if (zoom > 0.001) { float j = h(vUv*900.0) / 12.0; for (int i = 0; i < 12; i++) { float k = 1.0 - zoom * 0.22 * (float(i) / 12.0 + j); c += px((vUv - vec2(0.5,0.55)) * k + vec2(0.5,0.55)); } c /= 12.0; } else c = px(vUv);
      vec2 q = vUv - 0.5; q.x *= 0.5625;
      float L = dot(c, vec3(.299,.587,.114)); c = mix(vec3(L), c, 1.22);
      float M = smoothstep(0.06, 0.8, L); 
      c = mix(c, vec3(M), bw);
      c = mix(c, mix(vec3(0.03,0.0,0.01), mix(vec3(0.95,0.02,0.06), vec3(1.0,0.93,0.9), smoothstep(0.5,0.92,M)), smoothstep(0.02,0.5,M)), red);
      c = mix(c, mix(vec3(0.05,0.0,0.14), mix(vec3(0.62,0.1,0.95), vec3(0.8,1.0,1.0), smoothstep(0.45,0.95,M)), smoothstep(0.02,0.5,M)), vio);
      c = mix(c, smoothstep(vec3(0.05), vec3(0.95), c), con);
      c = mix(c, 1.0 - c, inv);
      c *= 1.0 - (uVig + 0.3 * max(bw, max(red, vio))) * smoothstep(0.18, 0.62, length(q));
      c += (h(vUv*1280.0) - 0.5) * (0.018 + 0.05 * max(bw, max(red, vio)));
      gl_FragColor = vec4(c, 1.0); }`,
});
composer.addPass(renderPass);
composer.addPass(bokeh);
composer.addPass(bloom);
composer.addPass(new OutputPass());
composer.addPass(grade);

// ---------- timeline ----------
const hud = document.getElementById('hud');
const built = new Map();
function getShot(i) {
  if (!built.has(i)) built.set(i, SHOTS[i].build({ makeStage, W, H }));
  return built.get(i);
}

window.DURATION = DURATION; window.SHOTS = SHOTS;
const fxC = document.getElementById('fx').getContext('2d'), _v = new THREE.Vector3();
window.renderAt = (t) => {
  let idx = SHOTS.findIndex(s => t >= s.start && t < s.end);
  if (idx < 0) idx = SHOTS.length - 1;
  const def = SHOTS[idx];
  const shot = getShot(idx);
  const lt = t - def.start;
  const cam = shot.camera;
  if (cam.userData.fov0 != null) cam.fov = cam.userData.fov0;
  const r = shot.update(lt, t) || {};
  // soco de zoom e tremida nos impactos (ângulos, então vale em qualquer escala de cena)
  cam.userData.fov0 = cam.fov;
  const k = kick(t);
  cam.fov *= 1 - 0.14 * k;
  if (k > 0.01) { cam.rotateX(0.012 * k * Math.sin(t * 131 + 1)); cam.rotateY(0.012 * k * Math.sin(t * 97)); }
  cam.aspect = W / H; cam.setViewOffset(W, H, 0, r.up ?? 0, W, H);   // sobe a imagem para o rosto não ficar atrás da legenda
  shot.scene.userData.sky.position.copy(cam.position);
  renderPass.scene = bokeh.scene = shot.scene;
  renderPass.camera = bokeh.camera = cam;
  const dof = r.dof || { focus: 3, aperture: 0, maxblur: 0 };
  bokeh.enabled = dof.aperture > 0;
  bokeh.uniforms.focus.value = dof.focus;
  bokeh.uniforms.aperture.value = dof.aperture;
  bokeh.uniforms.maxblur.value = dof.maxblur ?? 0.012;
  bokeh.uniforms.nearClip.value = cam.near; bokeh.uniforms.farClip.value = cam.far;
  bloom.strength = (r.bloom ?? 0.35) * 0.6;
  renderer.toneMappingExposure = r.exposure ?? 1.0;
  grade.uniforms.uTime.value = t; const p = { ...(r.post || {}) }; const kk = kick(t);
  for (const n of ['bw', 'red', 'rgb', 'zoom', 'inv', 'con', 'vio']) grade.uniforms[n].value = (p[n] ?? 0) + (n === 'rgb' ? kk * 0.55 : n === 'zoom' ? kk * 0.3 : 0);
  composer.render();
  fxC.setTransform(1, 0, 0, 1, 0, 0); fxC.globalAlpha = 1; fxC.clearRect(0, 0, W, H);
  if (r.fx) { cam.updateMatrixWorld(); r.fx(fxC, (o, dx = 0, dy = 0, dz = 0) => { if (o.isObject3D) { o.updateWorldMatrix(true, false); _v.set(dx, dy, dz).applyMatrix4(o.matrixWorld); } else _v.set(o[0], o[1], o[2]); _v.project(cam); return [(_v.x + 1) * W / 2, (1 - _v.y) * H / 2]; }); }
  overlay(t);
  hud.textContent = `t=${t.toFixed(2)} shot ${idx}`;
  return idx;
};

// interactive preview: ?t=12.3 for a still, otherwise realtime playback
const qs = new URLSearchParams(location.search);
window.ready = Promise.all([document.fonts.load('900 40px Mont'), document.fonts.load('800 40px Mont')]).then(() => true);
if (qs.has('t')) window.ready.then(() => window.renderAt(parseFloat(qs.get('t'))));
else if (!qs.has('render')) {
  const audio = new Audio('./audio.m4a');
  let t0 = null;
  document.body.addEventListener('click', () => { audio.currentTime = 0; audio.play(); t0 = performance.now(); });
  const loop = () => { const t = t0 ? ((performance.now() - t0) / 1000) % DURATION : 0; window.renderAt(t); requestAnimationFrame(loop); };
  window.ready.then(loop);
}
