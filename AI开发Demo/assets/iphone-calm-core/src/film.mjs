// film.mjs — 时间轴与一镜到底的相机轨道。所有动画参数都是片内时间 t 的纯函数。
import * as THREE from 'three';
import { track, sstep, clamp01 } from './math.mjs';
import { buildPhone } from './phone.mjs';
import { buildStudio } from './studio.mjs';
import { createPost } from './post.mjs';
import { buildEffects } from './effects.mjs';
import { buildHud } from './hud.mjs';

export const DURATION = 30;
const S = 5.0;                 // 拆解层间距（cm）
const YAW = -125.5;            // 拆解姿态下机身的偏航角（度）
const d2r = Math.PI / 180;
const Xw = new THREE.Vector3(Math.cos(YAW * d2r), 0, -Math.sin(YAW * d2r));
const Zw = new THREE.Vector3(Math.sin(YAW * d2r), 0, Math.cos(YAW * d2r));
const toWorld = (x, y, z) => new THREE.Vector3().addScaledVector(Xw, x).addScaledVector(Zw, z).setY(y);
const SOC_L = [0.36, 2.83, -0.19 - 2 * S];                 // SoC 顶面中心（拆解后，机身坐标）
const SOC_W = toWorld(...SOC_L);
const CENTER_W = toWorld(0, 0, -2 * S);                    // 重新合体后的机身中心
const HOLD = [1e4, 0];
const SAMPLES = 2;             // 场景渲染目标 MSAA 的最高倍数；实际用几倍由 main.mjs 按 GPU 决定，抗锯齿主力是后期的 FXAA

export function createFilm({ canvas, hud, capture = false }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: capture });
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.5, 900);
  const phone = buildPhone();
  phone.root.rotation.order = 'YXZ';
  scene.add(phone.root);
  const studio = buildStudio(renderer, scene);
  const post = createPost(renderer, scene, camera, { samples: SAMPLES, taps: 48 });
  const effects = buildEffects({ phone, scene, renderer });
  const hudLayer = buildHud(hud);

  const L = phone.layers;
  const baseZ = { screen: 0, frame: 0, battery: -0.05, board: -0.05, taptic: -0.05, camera: -0.05, back: 0 };
  // 每层沿 Z 轴的拆解偏移：依次弹出（缓出 + 轻微回弹），随后前排三层合拢到主板，后两层飞离
  const off = {
    screen: track([[0, 0], [6.5, 0], [7.75, S, 'oBackSoft'], [12.3, S], [15.2, -2 * S, 'ioQuart']]),
    battery: track([[0, 0], [6.6, 0], [7.85, -S, 'oBackSoft'], [12.5, -S], [15.2, -2 * S, 'ioQuart']]),
    board: track([[0, 0], [7.4, 0], [8.65, -2 * S, 'oBackSoft']]),
    frame: track([[0, 0], [12.6, 0], [15.2, -2 * S, 'ioQuart']]),
    taptic: track([[0, 0], [8.0, 0], [9.25, -3 * S, 'oBackSoft'], [12.9, -3 * S], [15.4, -2 * S, 'ioQuart']]),
    camera: track([[0, 0], [8.5, 0], [9.75, -4 * S, 'oBackSoft'], [12.2, -4 * S], [13.9, -4 * S - 26, 'ioCubic']]),
    back: track([[0, 0], [9.0, 0], [10.25, -5 * S, 'oBackSoft'], [12.3, -5 * S], [14.0, -5 * S - 30, 'ioCubic']]),
  };
  const fade = {
    camera: track([[0, 1], [12.25, 1], [13.7, 0, 'ioSine']]),
    back: track([[0, 1], [12.35, 1], [13.8, 0, 'ioSine']]),
  };
  effects.makeLayerTransparent(L.camera);
  effects.makeLayerTransparent(L.back);

  // 机身：转台（连续速度的 Hermite），入场时自下方升起并带回正
  const P = {
    yaw: track([[0, 6], [1.8, -12], [4.0, -90], [6.4, -124.5], [8.6, -125.5]], { mode: 'hermite' }),
    rise: track([[0, -6.5], [2.3, 0, 'oQuint']]),
    pitch: track([[0, 0.2], [2.9, 0, 'oCubic']]),
  };
  // 相机：环绕目标点的球坐标 + 视角 + 画面平移。每一段都是缓入缓出。
  const C = {
    target: track([
      [0, [0, 0.4, 0]], [6.4, [0, -0.3, 0]], [10.8, [6.2, 0.0, 3.9]], [12.2, [6.4, 0.1, 4.0]],
      [15.4, SOC_W.toArray()], [18.2, SOC_W.toArray()], [21.0, [CENTER_W.x, 1.6, CENTER_W.z]], [25.2, [CENTER_W.x, 1.4, CENTER_W.z]],
      [28.2, SOC_W.toArray()],
    ]),
    // 镜头 5 的 az≈50° 接近主板背面法线（YAW 下为 55.6°），芯片版图接近正视；28.2s 后机位锁死，只剩辉光呼吸
    dist: track([[0, 60], [2.3, 43, 'oQuint'], [6.4, 40], [10.8, 52], [12.2, 53], [15.4, 7.2, 'ioQuart'], [18.2, 5.6], [21.0, 29, 'oQuint'], [25.2, 27], [28.2, 4.0]]),
    fov: track([[0, 27], [6.4, 28], [10.8, 30], [12.2, 30], [15.4, 56, 'ioQuint'], [18.2, 36], [21.0, 33], [25.2, 33], [28.2, 38]]),
    az: track([[0, -3], [6.4, 6], [10.8, 11], [12.2, 11], [15.4, 43, 'ioQuart'], [18.2, 37], [21.0, 22], [25.2, 30], [28.2, 50]]),
    el: track([[0, 8], [6.4, 5], [10.8, 7], [12.2, 7], [15.4, 5, 'ioQuart'], [18.2, 13], [21.0, 10], [25.2, 10], [28.2, 14]]),
    roll: track([[0, 1.2], [6.4, 0], [10.8, -7], [12.2, -7], [15.4, -2], [18.2, 0], [25.2, 0], [28.2, -3.5]]),
    shiftX: track([[0, 430], [5.6, 430], [9.2, 20], [12.2, 20], [13.8, 0]]),
    shiftY: track([[0, 10], [5.2, 10], [7.8, 0], [25.2, 0], [28.2, -50]]),
    aperture: track([[0, 1.5], [2.4, 1.0], [12.2, 0.85], [15.4, 0.42], [18.2, 0.3], [21.0, 0.6], [25.2, 0.6], [28.2, 0.14]]),   // 终幕收小光圈：芯片与近邻器件都要读得清
    focusOff: track([[0, 16, 'oQuint'], [1.7, 0]]),
  };
  // 剧情量
  const K = {
    screenOn: track([[0, 1], [1.5, 1], [2.7, 0, 'ioSine']]),
    heat: track([[0, 0], [14.2, 0], [17.8, 1], [19.6, 0.9], [24.6, 0.32], [27.0, 0.24], [HOLD[0], 0.24]]),
    flow: track([[0, 0], [18.0, 0], [19.6, 1], [23.6, 1], [25.4, 0]]),
    frameHeat: track([[0, 0], [19.2, 0], [21.6, 1], [26.0, 0.4], [29.0, 0.18]]),
    xray: track([[0, 0], [25.4, 0], [27.3, 1]]),
    bloom: track([[0, 0.26], [14.0, 0.26], [17.8, 0.5], [19.0, 0.42], [21.0, 0.42], [25.0, 0.36], [27.5, 0.36]]),
    warm: track([[0, 0], [14.2, 0], [17.8, 0.55], [19.5, 0.25], [22.0, 0.05]]),
    flash: track([[0, 0], [17.6, 0], [18.4, 0.5], [19.8, 0]]),
    glowAmt: track([[0, 0.6], [13.5, 0.5], [17.8, 1.1], [21.5, 1.2], [27.5, 0.7]]),
  };

  let W = 1920, H = 1080;
  const tmp = new THREE.Vector3();
  const target = new THREE.Vector3();
  function update(t) {
    phone.root.rotation.y = P.yaw(t) * d2r;
    phone.root.rotation.x = P.pitch(t);
    phone.root.position.y = P.rise(t);
    for (const k in off) L[k].position.z = baseZ[k] + off[k](t);
    for (const k in fade) effects.setLayerOpacity(L[k], fade[k](t));

    const tg = C.target(t), az = C.az(t) * d2r, el = C.el(t) * d2r, dist = C.dist(t);
    camera.position.set(tg[0] + dist * Math.sin(az) * Math.cos(el), tg[1] + dist * Math.sin(el), tg[2] + dist * Math.cos(az) * Math.cos(el));
    camera.up.set(0, 1, 0);
    camera.lookAt(tg[0], tg[1], tg[2]);
    camera.rotateZ(C.roll(t) * d2r);
    camera.fov = C.fov(t);
    camera.setViewOffset(W, H, -C.shiftX(t) * (W / 1920), -C.shiftY(t) * (H / 1080), W, H);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);      // HUD 标注要用「本帧」的相机矩阵投影，不能等 render 时才更新
    target.set(tg[0], tg[1], tg[2]);
    phone.root.updateMatrixWorld(true);

    const heat = K.heat(t);
    phone.socAnchor.getWorldPosition(tmp);
    studio.update(target, dist, tmp);
    const fx = effects.update(t, {
      heat, flow: K.flow(t), frameHeat: K.frameHeat(t), xray: K.xray(t), chipPos: tmp,
      px: H / 2 / Math.tan((camera.fov * d2r) / 2), w: W, h: H,
    });
    studio.heatLight.intensity = 46 * heat * heat * (1 - K.xray(t));
    studio.heatLight.color.setRGB(1, 0.16 + 0.5 * heat, 0.03 + 0.1 * heat);
    phone.mats.screen.emissiveIntensity = K.screenOn(t);
    post.bloom.strength = K.bloom(t);
    post.grade.uniforms.uWarm.value = K.warm(t);
    post.grade.uniforms.uFlash.value = K.flash(t);
    post.fxaa.uniforms.uTime.value = t;
    const cool = K.flow(t);
    studio.coolA.intensity = 90 * cool; studio.coolB.intensity = 110 * cool;
    studio.coolA.position.copy(tmp).addScaledVector(Xw, -6).addScaledVector(Zw, -7).setY(tmp.y + 2);
    studio.coolB.position.copy(tmp).addScaledVector(Xw, 7).addScaledVector(Zw, -9).setY(tmp.y - 7);
    studio.backdrop.material.uniforms.uGlow.value.setRGB(1, 1, 1).lerp(new THREE.Color(0xff6a2a), heat * 0.8).lerp(new THREE.Color(0x3aa8ff), cool * 0.7);
    const du = post.dof.uniforms;
    du.uFocalPx.value = H / 2 / Math.tan((camera.fov * d2r) / 2);
    du.uFocus.value = Math.max(1, dist + C.focusOff(t));
    du.uAperture.value = C.aperture(t) * 0.9;
    du.uMax.value = 26 * (H / 1080);
    du.uNear.value = camera.near; du.uFar.value = camera.far;
    studio.backdrop.material.uniforms.uGlowAmt.value = K.glowAmt(t);
    hudLayer.update(t, camera, phone, { heat, flow: cool, anchors: fx.anchors });
  }

  function resize(cssW, cssH, qualityH = 1080) {
    H = qualityH; W = Math.round((H * 16) / 9);
    renderer.setSize(W, H, false);
    post.setSize(W, H);
    studio.backdrop.material.uniforms.uRes.value.set(W, H);
  }

  let time = 0, playing = false, raf = 0, last = 0, onEnd = null;

  function tick(now) {
    if (!playing) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    time += dt;
    if (time >= DURATION) { time = DURATION; playing = false; update(time); post.render(); if (onEnd) onEnd(); return; }
    update(time);
    post.render();
    raf = requestAnimationFrame(tick);
  }

  async function ready() {
    resize(innerWidth, innerHeight);
    // 预编译 + 预热：把所有会出现的材质/贴图都跑一遍，避免转场时卡顿
    for (const t of [1.2, 5.5, 9.8, 12.0, 16.8, 21.5, 28.0]) { update(t); post.render(); }
    await renderer.compileAsync(scene, camera);
    update(0); post.render();
  }

  const debug = { scene, camera, phone, studio, post, effects, renderer, C, K, P };
  // 仅供本地调试构建（__DEBUG__）使用：正式构建里由 esbuild 常量折叠整段剔除，不会把 THREE 命名空间打进包
  if (__DEBUG__) {
    debug.THREE = THREE;
    debug.ray = (list) => {
      const rc = new THREE.Raycaster(), out = [];
      const layerOf = (o) => { let p = o; for (; p; p = p.parent) for (const k in L) if (L[k] === p) return k; return 'root'; };
      for (const [nx, ny] of list) {
        rc.setFromCamera(new THREE.Vector2(nx, ny), camera);
        out.push({ nx, ny, hits: rc.intersectObjects(scene.children, true).slice(0, 5).map(h => ({ d: +h.distance.toFixed(2), layer: layerOf(h.object), mat: h.object.material?.type, col: h.object.material?.color?.getHexString() })) });
      }
      return out;
    };
  }

  return {
    debug,
    DURATION,
    SAMPLES,
    get time() { return time; },
    get playing() { return playing; },
    get samples() { return post.composer.renderTarget1.samples; },
    setSamples: n => post.setSamples(n),
    rendererName: () => {
      const gl = renderer.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info');
      return ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    },
    update,
    resize,
    render: () => post.render(),
    play() { if (playing) return; if (time >= DURATION) time = 0; playing = true; last = performance.now(); raf = requestAnimationFrame(tick); },
    pause() { playing = false; cancelAnimationFrame(raf); },
    seek(t) { time = Math.max(0, Math.min(DURATION, t)); if (!playing) { update(time); post.render(); } },
    renderAt(t) { this.pause(); time = Math.max(0, Math.min(DURATION, t)); update(time); post.render(); return time; },
    onEnd(fn) { onEnd = fn; },
    ready,
    info: () => ({ w: W, h: H, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, programs: renderer.info.programs?.length }),
  };
}
