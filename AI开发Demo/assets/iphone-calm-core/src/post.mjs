// post.mjs — 后期：HDR 渲染（低倍 MSAA）→ 景深 → Bloom → 调色（ACES、冷暖分离、暗角、色散）→ FXAA + 颗粒 + 抖动
import * as THREE from 'three';
import { EffectComposer } from '../../../../scripts/site-assets/pv-factory-3d/vendor/postprocessing/EffectComposer.js';
import { RenderPass } from '../../../../scripts/site-assets/pv-factory-3d/vendor/postprocessing/RenderPass.js';
import { ShaderPass } from '../../../../scripts/site-assets/pv-factory-3d/vendor/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from '../../../../scripts/site-assets/pv-factory-3d/vendor/postprocessing/UnrealBloomPass.js';

// 景深：按物距算弥散圆（像素），黄金角螺旋采样；亮部加权得到 bokeh 光斑。
const DofShader = {
  name: 'LensDof',
  uniforms: {
    tDiffuse: { value: null }, tDepth: { value: null },
    uRes: { value: new THREE.Vector2(1920, 1080) },
    uNear: { value: 0.5 }, uFar: { value: 900 },
    uFocalPx: { value: 2000 }, uAperture: { value: 1 }, uFocus: { value: 40 }, uMax: { value: 26 }, uBokeh: { value: 0.6 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse, tDepth;
    uniform vec2 uRes;
    uniform float uNear, uFar, uFocalPx, uAperture, uFocus, uMax, uBokeh;
    varying vec2 vUv;
    float linDepth(vec2 uv) {
      float ndc = texture2D(tDepth, uv).x * 2.0 - 1.0;
      return (2.0 * uNear * uFar) / (uFar + uNear - ndc * (uFar - uNear));
    }
    float cocAt(float d) {
      return min(uFocalPx * uAperture * abs(1.0 / uFocus - 1.0 / max(d, 1e-3)), uMax);
    }
    void main() {
      float c0 = cocAt(linDepth(vUv));
      vec3 base = texture2D(tDiffuse, vUv).rgb;
      if (c0 < 0.75) { gl_FragColor = vec4(base, 1.0); return; }
      vec3 sum = base; float wsum = 1.0;
      const int N = TAPS;
      for (int i = 0; i < N; i++) {
        float fi = float(i) + 0.5;
        float r = sqrt(fi / float(N));
        float a = fi * 2.39996323;
        vec2 off = vec2(cos(a), sin(a)) * r * c0;
        vec2 uv = vUv + off / uRes;
        vec3 s = texture2D(tDiffuse, uv).rgb;
        float cs = cocAt(linDepth(uv));
        // 清晰的前景不要被拖进虚化的背景；越靠外权重越低
        float w = smoothstep(0.0, c0, cs) * (1.0 - 0.4 * r);
        float lum = dot(s, vec3(0.2126, 0.7152, 0.0722));
        w *= 1.0 + uBokeh * smoothstep(1.2, 5.0, lum);
        sum += s * w; wsum += w;
      }
      gl_FragColor = vec4(sum / wsum, 1.0);
    }`,
};

const GradeShader = {
  name: 'Grade',
  uniforms: {
    tDiffuse: { value: null },
    uExposure: { value: 1.12 }, uTime: { value: 0 }, uVignette: { value: 0.42 }, uCA: { value: 0.0035 }, uSat: { value: 1.06 },
    uWarm: { value: 0 }, uFlash: { value: 0 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uExposure, uVignette, uCA, uSat, uWarm, uFlash;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    vec3 aces(vec3 x) {
      const mat3 IN = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.86713);
      const mat3 OUT = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
      x = IN * x;
      x = (x * (x + 0.0245786) - 0.000090537) / (x * (0.983729 * x + 0.4329510) + 0.238081);
      return clamp(OUT * x, 0.0, 1.0);
    }
    vec3 toSRGB(vec3 c) { return mix(pow(c, vec3(0.41666)) * 1.055 - 0.055, c * 12.92, vec3(lessThanEqual(c, vec3(0.0031308)))); }
    void main() {
      vec2 d = vUv - 0.5;
      float r2 = dot(d, d);
      vec2 ca = d * r2 * uCA;
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + ca).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - ca).b;
      col *= uExposure;
      // 冷暖分离：暗部偏青，亮部偏暖；uWarm 在发热段整体推向橙红
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col *= mix(vec3(0.95, 1.0, 1.06), vec3(1.045, 1.0, 0.955), smoothstep(0.0, 1.6, lum));
      col = mix(col, col * vec3(1.10, 0.93, 0.86), uWarm);
      col += vec3(0.05, 0.012, 0.0) * uFlash;
      col = aces(col);
      float l2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l2), col, uSat);
      col *= 1.0 - uVignette * smoothstep(0.12, 0.72, r2);
      col = toSRGB(max(col, 0.0));
      gl_FragColor = vec4(col, 1.0);
    }`,
};

// FXAA（控制台版）：放在调色之后，在 sRGB 上按亮度找边、顺边两次采样混合。
// 颗粒与抖动也挪到这里——放在调色里会被抗锯齿当成边缘一起抹平。
// MSAA 在核显上代价不小：同一轮实测，HalfFloat + 深度纹理的渲染目标开 2× 采样让帧时间从 23.3ms 涨到 31.8ms，
// 所以抗锯齿主力交给 FXAA，MSAA 只在独显上做低倍补充（是否开启见 main.mjs）。
const FxaaShader = {
  name: 'Fxaa',
  uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1920, 1080) }, uTime: { value: 0 }, uGrain: { value: 0.015 } },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform vec2 uRes;
    uniform float uTime, uGrain;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
    void main() {
      vec2 px = 1.0 / uRes;
      vec3 rgbM = texture2D(tDiffuse, vUv).rgb;
      vec3 rgbNW = texture2D(tDiffuse, vUv + vec2(-1.0, -1.0) * px).rgb;
      vec3 rgbNE = texture2D(tDiffuse, vUv + vec2(1.0, -1.0) * px).rgb;
      vec3 rgbSW = texture2D(tDiffuse, vUv + vec2(-1.0, 1.0) * px).rgb;
      vec3 rgbSE = texture2D(tDiffuse, vUv + vec2(1.0, 1.0) * px).rgb;
      float lM = luma(rgbM), lNW = luma(rgbNW), lNE = luma(rgbNE), lSW = luma(rgbSW), lSE = luma(rgbSE);
      float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
      float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
      vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), ((lNW + lSW) - (lNE + lSE)));
      float dirReduce = max((lNW + lNE + lSW + lSE) * 0.25 * 0.03125, 0.0078125);   // 平坦区域（含颗粒）不响应
      float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
      dir = clamp(dir * rcpDirMin, vec2(-8.0), vec2(8.0)) * px;
      vec3 rgbA = 0.5 * (texture2D(tDiffuse, vUv + dir * (1.0 / 3.0 - 0.5)).rgb + texture2D(tDiffuse, vUv + dir * (2.0 / 3.0 - 0.5)).rgb);
      vec3 rgbB = rgbA * 0.5 + 0.25 * (texture2D(tDiffuse, vUv + dir * -0.5).rgb + texture2D(tDiffuse, vUv + dir * 0.5).rgb);
      float lB = luma(rgbB);
      vec3 col = (lB < lMin || lB > lMax) ? rgbA : rgbB;
      float g = hash(gl_FragCoord.xy + fract(uTime * 7.0) * vec2(173.0, 311.0)) - 0.5;
      col += g * uGrain * (1.0 - 0.55 * luma(col));
      col += (hash(gl_FragCoord.xy * 1.7 + 3.1) - 0.5) / 255.0;
      gl_FragColor = vec4(col, 1.0);
    }`,
};

export function createPost(renderer, scene, camera, { samples = 2, taps = 48 } = {}) {
  const w = 1920, h = 1080;
  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples, depthBuffer: true, stencilBuffer: false });
  rt.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
  const composer = new EffectComposer(renderer, rt);
  // Composer 会连 samples 一起克隆出第二个渲染目标；全屏 pass 不需要多重采样，关掉能省下一大截
  composer.renderTarget2.samples = 0;
  // r169 的 RenderTarget.copy() 对深度纹理调 clone()，而 Texture.copy() 共享 Source，GL 纹理名又按 Source 缓存——
  // 结果两个目标共用同一张深度纹理：0× MSAA 时景深 pass 一边采样它、一边往挂着它的帧缓冲里画，构成反馈环，
  // 驱动直接丢弃绘制（INVALID_OPERATION，画面全黑）。这里给第二个目标换一张真正独立的深度纹理。
  composer.renderTarget2.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
  composer.addPass(new RenderPass(scene, camera));
  const dof = new ShaderPass({ ...DofShader, defines: { TAPS: taps } });
  composer.addPass(dof);
  const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.3, 0.6, 2.0);
  composer.addPass(bloom);
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);
  const fxaa = new ShaderPass(FxaaShader);
  fxaa.needsSwap = false;      // 末个 pass 直接画到屏幕：不交换缓冲，每帧交换次数保持偶数，场景始终画进第一个目标
  composer.addPass(fxaa);

  return {
    composer, dof, bloom, grade, fxaa,
    setSamples(n) {
      const cur = composer.renderTarget1.samples;
      if (cur === n) return;
      // samples 是构造参数：改完必须 dispose，下一次绑定渲染目标时才会按新采样数重建
      composer.renderTarget1.samples = n;
      composer.renderTarget1.dispose();
      for (const p of composer.passes) p.material && (p.material.needsUpdate = true);
    },
    setSize(w2, h2) {
      composer.setSize(w2, h2);
      dof.uniforms.uRes.value.set(w2, h2);
      fxaa.uniforms.uRes.value.set(w2, h2);
    },
    render() {
      // 深度纹理取自本帧 RenderPass 实际写入的缓冲
      dof.uniforms.tDepth.value = composer.readBuffer.depthTexture;
      composer.render();
    },
  };
}
