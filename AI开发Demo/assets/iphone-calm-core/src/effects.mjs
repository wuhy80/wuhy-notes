// effects.mjs — 剧情效果：SoC 发热与 PCB 热扩散、石墨烯层、冷却流（粒子/流带/雾团/体积光）、边框散热辉光、
// 拆解虚线、X 光芯片内部结构。
import * as THREE from 'three';
import { noiseTexture } from './textures.mjs';
import { sstep, clamp01 } from './math.mjs';

const RAMP_GLSL = /* glsl */`
  // 暗红 → 红 → 橙红 → 亮橙（HDR，供 Bloom 提亮）
  vec3 heatRamp(float h) {
    vec3 c = vec3(0.0);
    c = mix(c, vec3(0.36, 0.012, 0.0), smoothstep(0.0, 0.25, h));
    c = mix(c, vec3(1.7, 0.10, 0.010), smoothstep(0.25, 0.60, h));
    c = mix(c, vec3(2.6, 0.52, 0.06), smoothstep(0.60, 1.00, h));
    c = mix(c, vec3(3.8, 1.25, 0.25), smoothstep(1.00, 1.35, h));
    return c;
  }
  // 蓝 → 青 → 白：冷却介质沿路径带走热量
  vec3 coolRamp(float t) {
    vec3 blue = vec3(0.06, 0.28, 1.0), cyan = vec3(0.22, 0.92, 1.0), white = vec3(1.0);
    return t < 0.5 ? mix(blue, cyan, smoothstep(0.0, 0.5, t)) : mix(cyan, white, smoothstep(0.45, 1.0, t));
  }
`;

// 给内置 PBR 材质打补丁：注入 uniform 与着色器片段，并给独立的程序缓存键
function patch(mat, key, uniforms, { vert = s => s, frag = s => s } = {}) {
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = vert(shader.vertexShader);
    shader.fragmentShader = frag(shader.fragmentShader);
  };
  mat.customProgramCacheKey = () => key;
  mat.needsUpdate = true;
}
const worldPosVert = s => s
  .replace('#include <common>', '#include <common>\nvarying vec3 vThermPos;')
  .replace('#include <project_vertex>', '#include <project_vertex>\nvThermPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
const worldPosFrag = s => s.replace('#include <common>', '#include <common>\nvarying vec3 vThermPos;');

// 屏幕空间条带：两端点为世界坐标，按像素定宽（虚线、体积光共用）
const STRIP_VERT = /* glsl */`
  attribute float aAlong;
  attribute float aSide;
  uniform vec3 uA, uB;
  uniform float uWidth;
  uniform vec2 uRes;
  varying float vAlong, vSide;
  void main() {
    vec4 ca = projectionMatrix * viewMatrix * vec4(uA, 1.0);
    vec4 cb = projectionMatrix * viewMatrix * vec4(uB, 1.0);
    vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
    vec2 d = (cb.xy / cb.w - ca.xy / cb.w) * aspect;
    float l = length(d);
    d = l > 1e-6 ? d / l : vec2(1.0, 0.0);
    vec2 n = vec2(-d.y, d.x) / aspect;
    vec4 c = mix(ca, cb, aAlong);
    c.xy += n * (aSide * uWidth * 2.0 / uRes.y) * c.w;
    vAlong = aAlong; vSide = aSide;
    gl_Position = c;
  }`;
function stripMesh(frag, uniforms) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3));
  g.setAttribute('aAlong', new THREE.BufferAttribute(new Float32Array([0, 1, 1, 0, 0, 1]), 1));
  g.setAttribute('aSide', new THREE.BufferAttribute(new Float32Array([-1, -1, 1, -1, 1, 1]), 1));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    vertexShader: STRIP_VERT, fragmentShader: frag, uniforms,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  }));
  m.frustumCulled = false;
  return m;
}
const DASH_FRAG = /* glsl */`
  uniform float uOpacity, uDashes, uScroll;
  uniform vec3 uColor;
  varying float vAlong, vSide;
  void main() {
    float dash = step(0.5, fract(vAlong * uDashes + uScroll));
    float a = dash * smoothstep(0.0, 0.75, 1.0 - abs(vSide)) * uOpacity;
    if (a <= 0.002) discard;
    // 加法混合按 SrcAlpha 加权：alpha 再写 a 会把亮度乘两遍（0.6 → 0.36），细线就淹没了
    gl_FragColor = vec4(uColor * a, 1.0);
  }`;
const SHAFT_FRAG = /* glsl */`
  uniform float uOpacity, uTime;
  uniform vec3 uColor;
  varying float vAlong, vSide;
  void main() {
    float e = clamp(1.0 - abs(vSide), 0.0, 1.0);
    float a = e * e * e * smoothstep(0.0, 0.3, vAlong) * (1.0 - smoothstep(0.5, 1.0, vAlong)) * uOpacity;
    a *= 0.75 + 0.25 * sin(vAlong * 9.0 - uTime * 1.3);
    gl_FragColor = vec4(uColor * a, a);
  }`;

export function buildEffects({ phone, scene }) {
  const noise = noiseTexture();
  const U = {
    uHeat: { value: 0 }, uTime: { value: 0 }, uNoise: { value: noise }, uFrameHeat: { value: 0 },
    uChipPos: { value: new THREE.Vector3() }, uMask: { value: phone.pcbMask },
  };

  // ---------- 层透明度（飞离的摄像头模组与背板） ----------
  const layerMats = new Map();
  function makeLayerTransparent(group) {
    const cache = new Map();
    group.traverse(o => {
      if (!o.isMesh) return;
      const src = o.material;
      if (!cache.has(src)) {
        const m = src.clone();
        m.userData.baseOpacity = src.transparent ? src.opacity : 1;
        m.transparent = true;
        cache.set(src, m);
      }
      o.material = cache.get(src);
    });
    layerMats.set(group, [...cache.values()]);
  }
  function setLayerOpacity(group, a) {
    const list = layerMats.get(group);
    if (!list) return;
    group.visible = a > 0.004;
    for (const m of list) m.opacity = m.userData.baseOpacity * a;
  }

  // ---------- SoC 发热 ----------
  patch(phone.mats.socTop, 'heat-soc', U, {
    frag: s => worldPosFrag(s)
      .replace('#include <common>', '#include <common>\n' + RAMP_GLSL + 'uniform float uHeat, uTime, uXray; uniform sampler2D uNoise;')
      .replace('#include <emissivemap_fragment>', /* glsl */`#include <emissivemap_fragment>
        {
          vec2 p = vMapUv * 2.0 - 1.0;
          float r = length(p);
          float n1 = texture2D(uNoise, vMapUv * 1.6 + vec2(uTime * 0.010, -uTime * 0.016)).r;
          float n2 = texture2D(uNoise, vMapUv * 4.1 + vec2(-uTime * 0.028, uTime * 0.014)).g;
          float core = 1.0 - smoothstep(0.1, 1.2, r);          // GLSL 的 smoothstep 要求 edge0 < edge1，反序是未定义行为
          float h = uHeat * (0.22 + 0.78 * core) * (0.5 + 1.0 * n1) * (0.65 + 0.7 * n2);
          h *= 1.0 - 0.78 * smoothstep(0.06, 0.2, diffuseColor.r);       // 激光丝印处保持暗，字才读得出来
          totalEmissiveRadiance += heatRamp(h) * (1.0 - uXray);
        }`),
  });
  U.uXray = { value: 0 };
  phone.mats.socTop.transparent = true;

  // ---------- PCB 热扩散 ----------
  patch(phone.pcbMat, 'heat-pcb', U, {
    vert: worldPosVert,
    frag: s => worldPosFrag(s)
      .replace('#include <common>', '#include <common>\n' + RAMP_GLSL + 'uniform float uHeat, uTime, uXray; uniform vec3 uChipPos; uniform sampler2D uMask;')
      .replace('#include <emissivemap_fragment>', /* glsl */`#include <emissivemap_fragment>
        {
          diffuseColor.rgb *= 1.0 - 0.55 * uXray;                 // X 光模式下板面退暗，让 die 成为唯一焦点
          float r = distance(vThermPos, uChipPos);
          float front = 2.3 * uHeat + 0.001;
          float fall = pow(1.0 - smoothstep(0.0, front, r), 1.6);        // 离芯片越远衰减越快
          float traces = texture2D(uMask, vMapUv).r;                       // 铜走线导热更好
          float ring = 0.5 + 0.5 * sin(r * 34.0 - uTime * 5.5);          // 向外扩散的同心热波
          float t = fall * (0.22 + 1.0 * traces) * (0.8 + 0.5 * ring * ring);
          totalEmissiveRadiance += heatRamp(t * 0.95) * 0.5;
        }`),
  });

  // ---------- 中框：受热辉光 ----------
  patch(phone.mats.band, 'heat-band', U, {
    vert: worldPosVert,
    frag: s => worldPosFrag(s)
      .replace('#include <common>', '#include <common>\nuniform float uFrameHeat;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.30, 0.05) * uFrameHeat * (0.12 + 0.88 * smoothstep(-7.5, 6.5, vThermPos.y)) * 1.4;'),
  });
  const halo = new THREE.Mesh(phone.bandMesh.geometry, new THREE.ShaderMaterial({
    vertexShader: /* glsl */`
      varying vec3 vN, vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalMatrix * normal; vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      uniform float uFrameHeat;
      varying vec3 vN, vV;
      void main() {
        float f = clamp(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        f = f * f * f;
        float a = f * uFrameHeat;
        gl_FragColor = vec4(vec3(1.0, 0.36, 0.08) * a * 1.3, a);
      }`,
    uniforms: { uFrameHeat: U.uFrameHeat },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  halo.scale.set(1.012, 1.012, 1.3);
  phone.layers.frame.add(halo);

  // ---------- 石墨烯导热层 ----------
  const rb = phone.boardRv;
  const graphene = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 1.95), new THREE.ShaderMaterial({
    uniforms: { uOn: { value: 0 }, uTime: U.uTime, uHeat: U.uHeat, uChip: { value: new THREE.Vector2(-0.36, -1.37) } },
    vertexShader: /* glsl */`
      varying vec2 vP;
      void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */`
      uniform float uOn, uTime, uHeat;
      uniform vec2 uChip;
      varying vec2 vP;
      float hexDist(vec2 p) { p = abs(p); return max(dot(p, normalize(vec2(1.0, 1.73))), p.x); }
      vec4 hexCoords(vec2 uv) {
        vec2 r = vec2(1.0, 1.73), h = r * 0.5;
        vec2 a = mod(uv, r) - h, b = mod(uv - h, r) - h;
        vec2 gv = dot(a, a) < dot(b, b) ? a : b;
        return vec4(gv, uv - gv);
      }
      void main() {
        vec4 hc = hexCoords(vP * 7.0);
        float edge = 1.0 - smoothstep(0.44, 0.5, hexDist(hc.xy));
        float r = distance(vP, uChip - vec2(0.0, 0.0));
        float pulse = 0.5 + 0.5 * sin(r * 9.0 - uTime * 4.0);
        float heat = (1.0 - smoothstep(0.2, 2.4, r)) * uHeat;
        vec3 c = mix(vec3(0.35, 0.75, 1.0), vec3(1.0, 0.55, 0.25), heat) * (0.3 + 0.7 * pulse * heat);
        float a = uOn * (0.018 + 0.3 * edge) * (0.55 + 0.45 * heat);
        gl_FragColor = vec4(c * a, a);
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  }));
  graphene.position.set(-0.36, -1.37, 0.62);
  rb.add(graphene);

  // ---------- 冷却流 ----------
  const CHIP = [-0.36, -1.37, 0.17];
  const v3 = a => new THREE.Vector3(...a);
  const CURVES = [
    [CHIP, [-0.30, -0.90, 0.52], [-0.20, -0.20, 0.72], [0.00, 1.20, 0.62], [0.20, 2.40, 0.32], [0.30, 2.95, 0.06]],
    [[-0.20, -1.37, 0.17], [0.40, -1.30, 0.46], [1.30, -1.10, 0.62], [2.20, -0.90, 0.52], [2.90, -0.80, 0.26], [3.40, -0.70, 0.06]],
    [[-0.60, -1.37, 0.17], [-1.30, -1.20, 0.46], [-2.00, -1.00, 0.62], [-2.60, -0.90, 0.52], [-3.00, -0.85, 0.26], [-3.40, -0.80, 0.06]],
    [[-0.50, -1.60, 0.17], [-1.00, -2.40, 0.52], [-1.60, -3.60, 0.62], [-2.20, -5.20, 0.52], [-2.80, -7.00, 0.36], [-3.10, -9.20, 0.2], [-3.3, -10.9, 0.06]],
    [[0.00, -1.70, 0.17], [0.50, -2.60, 0.52], [1.10, -4.00, 0.62], [1.70, -5.80, 0.52], [2.30, -7.60, 0.36], [2.80, -9.40, 0.2], [3.1, -10.9, 0.06]],
    [[-0.70, -1.50, 0.17], [-1.20, -1.00, 0.52], [-1.60, 0.00, 0.72], [-2.00, 1.20, 0.62], [-2.60, 2.20, 0.4], [-3.1, 2.8, 0.06]],
    [[-0.70, -1.50, 0.17], [-1.40, -1.80, 0.42], [-2.20, -2.40, 0.52], [-3.00, -3.00, 0.32], [-3.4, -3.4, 0.06]],
  ].map(pts => new THREE.CatmullRomCurve3(pts.map(v3), false, 'centripetal'));
  const NC = CURVES.length, NS = 96;
  const cdata = new Float32Array(NS * NC * 4);
  CURVES.forEach((c, i) => { for (let k = 0; k < NS; k++) { const p = c.getPoint(k / (NS - 1)); cdata.set([p.x, p.y, p.z, 1], (i * NS + k) * 4); } });
  const curveTex = new THREE.DataTexture(cdata, NS, NC, THREE.RGBAFormat, THREE.FloatType);
  curveTex.minFilter = curveTex.magFilter = THREE.NearestFilter;
  curveTex.needsUpdate = true;

  const flowU = { uPhase: { value: 0 }, uTime: U.uTime, uGain: { value: 1 }, uNoise: U.uNoise };
  const COUNT = 2600;
  const pg = new THREE.BufferGeometry();
  const pos = new Float32Array(COUNT * 3), aCurve = new Float32Array(COUNT), aRand = new Float32Array(COUNT * 4);
  let seed = 12345;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < COUNT; i++) {
    aCurve[i] = i % NC;
    aRand[i * 4] = rnd();                                   // 相位
    aRand[i * 4 + 1] = rnd() < 0.55 ? 0.12 + rnd() * 0.14 : 0.5 + rnd() * 0.8;    // 尺寸
    aRand[i * 4 + 2] = rnd();                               // 环绕角
    aRand[i * 4 + 3] = rnd();                               // 散开幅度
  }
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pg.setAttribute('aCurve', new THREE.BufferAttribute(aCurve, 1));
  pg.setAttribute('aRand', new THREE.BufferAttribute(aRand, 4));
  const particles = new THREE.Points(pg, new THREE.ShaderMaterial({
    uniforms: { ...flowU, uCurves: { value: curveTex }, uCount: { value: NC }, uPx: { value: 1000 }, uFlow: { value: 0 } },
    vertexShader: /* glsl */`
      attribute float aCurve;
      attribute vec4 aRand;
      uniform sampler2D uCurves;
      uniform float uCount, uPhase, uTime, uPx, uFlow;
      uniform sampler2D uNoise;
      varying float vT, vFade, vSoft;
      vec3 curveAt(float c, float t) { return texture2D(uCurves, vec2(t, (c + 0.5) / uCount)).xyz; }
      void main() {
        float t = fract(aRand.x + uPhase * (0.55 + 0.5 * fract(aRand.y * 7.31)));
        vec3 p = curveAt(aCurve, t);
        vec3 tan = normalize(curveAt(aCurve, min(t + 0.02, 1.0)) - curveAt(aCurve, max(t - 0.02, 0.0)) + 1e-5);
        vec3 side = normalize(cross(tan, vec3(0.0, 0.0, 1.0)) + 1e-4);
        vec3 up = normalize(cross(side, tan));
        float sw = texture2D(uNoise, vec2(aRand.z, fract(t * 0.5 + uTime * 0.03 + aRand.w))).g;   // 慢变扰流
        float ang = aRand.z * 6.2832 + t * 11.0 + sw * 5.0;
        float rad = (0.05 + 0.3 * aRand.w) * (0.25 + 1.1 * t) * (0.6 + 0.8 * sw) * uFlow;   // 越走越散
        p += (side * cos(ang) + up * sin(ang)) * rad;
        p.z += 0.12 * t * t;                                             // 轻微上浮
        vT = t;
        vSoft = aRand.y;
        // 锋面经过后才显形；离开芯片时淡入，接近末端时淡出
        vFade = smoothstep(aRand.x, aRand.x + 0.25, uPhase) * smoothstep(0.0, 0.06, t) * (1.0 - smoothstep(0.7, 1.0, t));
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aRand.y * uPx / max(-mv.z, 0.5);
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uNoise;
      uniform float uTime, uGain;
      varying float vT, vFade, vSoft;
      ${RAMP_GLSL}
      void main() {
        vec2 q = gl_PointCoord * 2.0 - 1.0;
        float r = length(q);
        if (r > 1.0) discard;
        float n = texture2D(uNoise, gl_PointCoord * 0.9 + vec2(uTime * 0.05, -uTime * 0.08)).g;
        float big = step(0.4, vSoft);
        float a = (1.0 - smoothstep(0.2 * (1.0 - big), 1.0, r)) * mix(0.4 + 1.0 * n, 0.2 + 1.3 * n, big);
        a *= vFade * uGain * mix(0.1, 0.085, big);
        vec3 col = coolRamp(vT) * (0.8 + 0.9 * (1.0 - r));
        gl_FragColor = vec4(col * (1.0 + 0.5 * step(vSoft, 0.4)), a);
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  particles.frustumCulled = false;
  rb.add(particles);

  const ribbonU = { ...flowU, uHead: { value: 0 } };
  const ribbons = CURVES.map((c, i) => {
    const m = new THREE.Mesh(new THREE.TubeGeometry(c, 110, 0.05, 7, false), new THREE.ShaderMaterial({
      uniforms: ribbonU,
      vertexShader: /* glsl */`
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */`
        uniform sampler2D uNoise;
        uniform float uTime, uHead, uGain;
        varying vec2 vUv;
        ${RAMP_GLSL}
        void main() {
          float flow = texture2D(uNoise, vec2(vUv.x * 2.6 - uTime * 0.5, vUv.y + uTime * 0.08)).g;
          float head = 1.0 - smoothstep(uHead - 0.3, uHead + 0.1, vUv.x);
          float a = head * (0.25 + 0.75 * flow) * 0.05 * uGain * (1.0 - smoothstep(0.75, 1.0, vUv.x));
          gl_FragColor = vec4(coolRamp(vUv.x) * a * 1.2, a);
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    m.frustumCulled = false;
    rb.add(m);
    return m;
  });

  // 雾团：从芯片表面升腾的白色半透明流体（面向相机的公告板，FBM 噪声）
  const MIST = 18;
  const mists = [];
  const mistBase = new THREE.Vector3(CHIP[0], CHIP[1], CHIP[2] + 0.1);
  for (let i = 0; i < MIST; i++) {
    const u = { uTime: U.uTime, uNoise: U.uNoise, uOn: { value: 0 }, uSeed: { value: (i * 0.618) % 1 }, uCenter: { value: mistBase.clone().add(new THREE.Vector3(((i * 0.37) % 1) * 1.5 - 0.75, ((i * 0.53) % 1) * 0.9 - 0.45, 0)) }, uSize: { value: 1.3 + ((i * 0.71) % 1) * 1.4 } };
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
      uniforms: u,
      vertexShader: /* glsl */`
        uniform float uTime, uSeed, uSize;
        uniform vec3 uCenter;
        varying vec2 vMapUv;
        varying float vLife;
        void main() {
          float life = fract(uSeed + uTime * 0.19);
          vec3 c = uCenter + vec3((uSeed - 0.5) * 0.6, life * 1.6, life * 0.7);
          float s = uSize * (0.55 + life * 0.9);
          vec4 mv = modelViewMatrix * vec4(c, 1.0);
          mv.xy += position.xy * s;
          vMapUv = position.xy + 0.5; vLife = life;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        uniform sampler2D uNoise;
        uniform float uTime, uOn;
        varying vec2 vMapUv;
        varying float vLife;
        void main() {
          vec2 q = vMapUv * 2.0 - 1.0;
          float r = length(q);
          float n = texture2D(uNoise, vMapUv * 0.85 + vec2(uTime * 0.03, -uTime * 0.05)).b;
          n = n * 0.7 + 0.3 * texture2D(uNoise, vMapUv * 1.9 - vec2(uTime * 0.06, uTime * 0.04)).a;
          float a = (1.0 - smoothstep(0.15, 1.0, r)) * smoothstep(0.2, 0.95, n) * uOn;
          a *= smoothstep(0.0, 0.18, vLife) * (1.0 - smoothstep(0.55, 1.0, vLife)) * 0.2;
          if (a <= 0.002) discard;
          gl_FragColor = vec4(vec3(0.86, 0.94, 1.0), a);
        }`,
      transparent: true, depthWrite: false,
    }));
    m.frustumCulled = false;
    rb.add(m);
    mists.push(u);
  }

  // 体积光：两道扫过主板的柔光束
  const shaftA = stripMesh(SHAFT_FRAG, { uA: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector3() }, uWidth: { value: 90 }, uRes: { value: new THREE.Vector2(1920, 1080) }, uOpacity: { value: 0 }, uTime: U.uTime, uColor: { value: new THREE.Color(0x8fdcff) } });
  const shaftB = stripMesh(SHAFT_FRAG, { uA: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector3() }, uWidth: { value: 150 }, uRes: { value: new THREE.Vector2(1920, 1080) }, uOpacity: { value: 0 }, uTime: U.uTime, uColor: { value: new THREE.Color(0x5fb6ff) } });
  scene.add(shaftA, shaftB);
  const SHAFTS = [
    { m: shaftA, a: [-5.5, 9.0, 7.0], b: [3.0, -7.0, 2.2] },
    { m: shaftB, a: [6.5, 10.0, 8.0], b: [-4.0, -9.0, 2.5] },
  ];

  // ---------- 拆解虚线：机身轮廓外的上下两根导轨，加每层一根短刻线 ----------
  // 贴着四角螺柱穿层的线会被近处的大件整段挡住；挪到机身轮廓之外，沿拆解轴贯通全部七层
  const dashU = () => ({ uA: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector3() }, uWidth: { value: 3.0 }, uRes: { value: new THREE.Vector2(1920, 1080) }, uOpacity: { value: 0 }, uDashes: { value: 24 }, uScroll: { value: 0 }, uColor: { value: new THREE.Color(0x9fd8ff) } });
  const rails = [1, -1].map(sy => {
    const m = stripMesh(DASH_FRAG, dashU());
    m.userData.rail = sy;
    scene.add(m);
    return m;
  });
  const ticks = [];
  for (const key of Object.keys(phone.layers)) for (const sy of [1, -1]) {
    const m = stripMesh(DASH_FRAG, dashU());
    m.material.uniforms.uWidth.value = 2.2;
    m.material.uniforms.uDashes.value = 1.5;
    m.userData.layer = phone.layers[key];
    m.userData.sy = sy;
    scene.add(m);
    ticks.push(m);
  }

  // ---------- X 光：芯片内部结构 ----------
  const ORANGE = [1.0, 0.42, 0.1], AMBER = [1.0, 0.66, 0.22], CYAN = [0.22, 0.78, 1.0], VIOLET = [0.7, 0.48, 1.0], GOLD = [1.0, 0.78, 0.42], PALE = [0.85, 0.95, 1.0];
  const xray = new THREE.Group();
  xray.position.z = 0.144;
  phone.socGroup.add(xray);
  const xU = { uTime: U.uTime };
  const blocks = [];
  const blockMat = (c, line = false) => new THREE.ShaderMaterial({
    uniforms: { ...xU, uColor: { value: new THREE.Color(...c) }, uHalf: { value: new THREE.Vector2(0.1, 0.1) }, uOn: { value: 0 }, uPulse: { value: 1 }, uLine: { value: line ? 1 : 0 } },
    vertexShader: /* glsl */`
      varying vec3 vL, vN;
      void main() {
        vL = position; vN = normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor;
      uniform vec2 uHalf;
      uniform float uOn, uPulse, uTime, uLine;
      varying vec3 vL, vN;
      float sdRR(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      void main() {
        if (uOn <= 0.001) discard;
        float d = sdRR(vL.xy, uHalf, min(0.012, min(uHalf.x, uHalf.y) * 0.6));
        float top = smoothstep(0.3, 0.9, vN.z);
        // 走线块只留边缘；实心块的顶面是半透明发光面，侧面压暗，叠起来才有「分层台阶」的立体感
        // （smoothstep 的两个边界必须从小到大：写成 (0.012, 0.0) 时内部填充恒为 0，整块 die 只剩边框）
        float fill = smoothstep(0.0, 0.012, -d) * (1.0 - uLine);
        float edge = 1.0 - smoothstep(0.0, 0.03, -d);
        vec2 g = abs(fract(vL.xy / 0.05 + 0.5) - 0.5) * 0.05;
        float grid = (1.0 - smoothstep(0.0, 0.006, min(g.x, g.y))) * (1.0 - uLine) * 0.55;
        float along = uHalf.x > uHalf.y ? (vL.x / uHalf.x + 1.0) * 0.5 : (vL.y / uHalf.y + 1.0) * 0.5;
        // 流动高光只沿边缘跑：乘上 edge，否则整面边框块会被一道竖带扫过
        float run = (1.0 - smoothstep(0.0, 0.06, abs(fract(along * 1.0 - uTime * 0.45) - 0.5))) * uLine * edge;
        float sc = (vL.y - (fract(uTime * 0.3) * 2.0 - 1.0) * 0.6) * 12.0;
        float scan = exp(-sc * sc);
        float face = mix(0.22, 1.0, top);
        vec3 c = (uColor * (0.42 * fill + 0.5 * grid + 0.5 * run) + uColor * edge * mix(1.25, 0.95, uLine) + vec3(1.0) * scan * 0.2 * fill * top) * face;
        float a = uOn * (0.36 * fill + 0.55 * edge + 0.35 * grid + 0.6 * run) * mix(0.6, 1.0, top);
        gl_FragColor = vec4(c * uOn * uPulse, a);
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const addBlock = (x, y, w, h, z, d, c, { line = false, t0 = 0, name = '' } = {}) => {
    const g = new THREE.BoxGeometry(w, h, d);
    g.translate(0, 0, z + d / 2);
    const m = new THREE.Mesh(g, blockMat(c, line));
    m.material.uniforms.uHalf.value.set(w / 2, h / 2);
    m.position.set(x, y, 0);
    m.userData = { t0, name, anchor: new THREE.Vector3(x, y, z + d) };
    xray.add(m);
    blocks.push(m);
    return m;
  };
  // 底层：裸片衬底（整片、近中性暗色，不抢各功能区的颜色）与缓存分层台阶
  addBlock(0, 0, 1.16, 1.04, 0.000, 0.006, [0.2, 0.2, 0.24], { t0: 25.9, name: 'slc-floor' });
  addBlock(0, 0, 1.32, 1.20, 0.004, 0.004, PALE, { line: true, t0: 25.75 });   // 裸片边框
  addBlock(0.31, -0.43, 0.52, 0.15, 0.006, 0.014, GOLD, { t0: 26.0, name: 'slc' });
  addBlock(0.31, -0.43, 0.36, 0.09, 0.020, 0.014, AMBER, { t0: 26.15, name: 'slc-l2' });
  // 互联总线与边带
  addBlock(-0.325, -0.29 + 0.805 / 2, 0.012, 0.805, 0.006, 0.004, PALE, { line: true, t0: 26.3 });
  addBlock(0.01, 0.0725, 1.16, 0.009, 0.006, 0.004, PALE, { line: true, t0: 26.35 });
  addBlock(0.01, -0.332, 1.16, 0.009, 0.006, 0.004, PALE, { line: true, t0: 26.4 });
  addBlock(0, 0.527, 1.14, 0.026, 0.006, 0.004, CYAN, { line: true, t0: 26.5 });
  addBlock(0.585, 0, 0.026, 1.04, 0.006, 0.004, CYAN, { line: true, t0: 26.5 });
  addBlock(-0.02, 0, 0.032, 0.96, 0.006, 0.005, [0.5, 0.68, 0.8], { line: true, t0: 26.2, name: 'fabric' });   // 互联总线：走线块渲染成双轨；两端留空，不与边框线叠成亮点
  // CPU：2 性能核 + 4 能效核
  addBlock(-0.455, 0.315, 0.235, 0.40, 0.006, 0.03, ORANGE, { t0: 26.45, name: 'cpu-p' });
  addBlock(-0.195, 0.315, 0.235, 0.40, 0.006, 0.03, ORANGE, { t0: 26.5, name: 'cpu-p' });
  for (const x of [-0.455, -0.195]) for (const y of [-0.01, -0.115]) addBlock(x, y, 0.17, 0.085, 0.006, 0.022, AMBER, { t0: 26.6, name: 'cpu-e' });
  addBlock(-0.325, -0.40, 0.495, 0.22, 0.006, 0.016, AMBER, { t0: 26.55, name: 'cpu-l2' });
  addBlock(-0.325, -0.215, 0.40, 0.07, 0.006, 0.02, GOLD, { t0: 26.65, name: 'cpu-l2' });
  // 缓存分层：叠在核心上的 L1
  addBlock(-0.455, 0.19, 0.17, 0.09, 0.036, 0.014, PALE, { t0: 26.9, name: 'l1' });
  addBlock(-0.195, 0.19, 0.17, 0.09, 0.036, 0.014, PALE, { t0: 26.95, name: 'l1' });
  // GPU：6 核 3×2
  for (const x of [0.135, 0.31, 0.485]) for (const y of [0.40, 0.17]) addBlock(x, y, 0.165, 0.19, 0.006, 0.03, CYAN, { t0: 26.7, name: 'gpu' });
  addBlock(0.31, -0.005, 0.52, 0.07, 0.006, 0.018, AMBER, { t0: 26.8, name: 'gpu-l2' });
  // NPU：16 个神经引擎核 8×2
  for (const y of [-0.135, -0.265]) for (let k = 0; k < 8; k++) addBlock(0.075 + k * 0.0671, y, 0.056, 0.10, 0.006, 0.026, VIOLET, { t0: 26.85 + k * 0.03, name: 'npu' });
  const anchors = {};
  for (const b of blocks) if (b.userData.name && !anchors[b.userData.name]) {
    const o = new THREE.Object3D();
    o.position.copy(b.userData.anchor);
    xray.add(o);
    anchors[b.userData.name] = o;
  }
  // 标注引线落在各功能区的视觉中心，而不是该名称下第一个小块的角上
  for (const [name, x, y, z] of [['cpu-p', -0.325, 0.33, 0.045], ['l1', -0.325, 0.19, 0.07], ['cpu-e', -0.325, -0.062, 0.035], ['gpu', 0.31, 0.285, 0.045], ['npu', 0.31, -0.2, 0.045], ['slc', 0.31, -0.43, 0.03]]) {
    if (anchors[name]) anchors[name].position.set(x, y, z);
  }

  // 冷却流的相位：流量的积分（查表，保证与时间轴一致）
  const PH = new Float32Array(30 * 120 + 2);
  const flowTrack = t => sstep(18.0, 19.6, t) * (1 - sstep(23.6, 25.4, t));
  for (let i = 1; i < PH.length; i++) PH[i] = PH[i - 1] + flowTrack(i / 120) * (0.42 / 120);
  const phaseAt = t => { const f = Math.max(0, Math.min(PH.length - 2, t * 120)); const i = Math.floor(f); return PH[i] + (PH[i + 1] - PH[i]) * (f - i); };

  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
  function setStrip(m, a, b) { m.material.uniforms.uA.value.copy(a); m.material.uniforms.uB.value.copy(b); }

  function update(t, st) {
    U.uTime.value = t;
    U.uHeat.value = st.heat;
    U.uChipPos.value.copy(st.chipPos);
    U.uFrameHeat.value = st.frameHeat;
    U.uXray.value = st.xray;
    phone.mats.socTop.opacity = 1 - 0.9 * st.xray;
    graphene.material.uniforms.uOn.value = sstep(17.2, 18.6, t) * (1 - sstep(25.4, 26.4, t));
    graphene.material.uniforms.uHeat.value = st.heat;

    const flow = st.flow;
    const ph = phaseAt(t);
    flowU.uPhase.value = ph;
    flowU.uGain.value = sstep(18.0, 19.2, t) * (1 - sstep(24.2, 25.4, t));
    particles.material.uniforms.uFlow.value = flow;
    particles.material.uniforms.uPx.value = st.px;
    ribbonU.uHead.value = ph * 1.6;
    particles.visible = flowU.uGain.value > 0.004;
    for (const r of ribbons) r.visible = particles.visible;
    const mistOn = sstep(18.0, 19.0, t) * (1 - sstep(20.8, 22.6, t));
    for (const u of mists) u.uOn.value = mistOn;
    const shaftOn = sstep(18.6, 20.0, t) * (1 - sstep(23.4, 25.0, t));
    for (const s of SHAFTS) {
      s.m.material.uniforms.uOpacity.value = shaftOn * 0.2;
      s.m.visible = shaftOn > 0.004;
      rb.localToWorld(tmpA.set(...s.a)); rb.localToWorld(tmpB.set(...s.b));
      setStrip(s.m, tmpA, tmpB);
      s.m.material.uniforms.uRes.value.set(st.w, st.h);
    }
    // 虚线：从屏幕总成背面穿到背板内侧
    const dOn = sstep(6.9, 8.0, t) * (1 - sstep(12.3, 13.3, t));
    for (const m of [...rails, ...ticks]) {
      m.visible = dOn > 0.004;
      m.material.uniforms.uScroll.value = t * 0.12;
      m.material.uniforms.uRes.value.set(st.w, st.h);
    }
    const RY = phone.DIM.H / 2 + 0.95;
    for (const m of rails) {
      m.material.uniforms.uOpacity.value = dOn * 0.62;
      tmpA.set(0, m.userData.rail * RY, 0.147 + phone.layers.screen.position.z);
      tmpB.set(0, m.userData.rail * RY, -0.345 + phone.layers.back.position.z);
      phone.root.localToWorld(tmpA); phone.root.localToWorld(tmpB);
      setStrip(m, tmpA, tmpB);
    }
    for (const m of ticks) {
      const layer = m.userData.layer, sy = m.userData.sy;
      m.material.uniforms.uOpacity.value = dOn * 0.5;
      const z = layer.position.z + (layer === phone.layers.screen ? 0.07 : layer === phone.layers.back ? -0.17 : -0.02);
      tmpA.set(0, sy * RY, z); tmpB.set(0, sy * (phone.DIM.H / 2 + 0.1), z);
      phone.root.localToWorld(tmpA); phone.root.localToWorld(tmpB);
      setStrip(m, tmpA, tmpB);
    }
    // X 光：按层级依次点亮；定格后辉光呼吸一次
    for (const b of blocks) b.material.uniforms.uOn.value = sstep(b.userData.t0, b.userData.t0 + 0.5, t);
    xray.visible = st.xray > 0.004;
    const br = t > 28.3 ? Math.sin(Math.PI * clamp01((t - 28.3) / 1.5)) : 0;
    for (const b of blocks) b.material.uniforms.uPulse.value = 1 + 0.75 * br;
    return { anchors, phase: ph };
  }

  return { update, makeLayerTransparent, setLayerOpacity, U, xrayAnchors: anchors, flow: flowTrack };
}
