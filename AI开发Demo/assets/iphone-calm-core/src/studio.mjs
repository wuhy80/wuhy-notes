// studio.mjs — 深色无限影棚：程序化灯光房烘成 PMREM 环境贴图，再加三盏直接光与剧情光。
// 灯光房按产品摄影的习惯布置：顶前大柔光箱（玻璃面的柔和渐变）、左上主光、右侧补光、
// 顶部长条（金属边框上的长高光）、左右两盏轮廓条灯、底部反弹。
import * as THREE from 'three';

function emitter(room, w, h, hex, intensity, pos) {
  const col = new THREE.Color(hex).multiplyScalar(intensity);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }));
  m.position.set(...pos);
  m.lookAt(0, 0, 0);
  room.add(m);
  m.userData = { w, h, radiance: col.r, dir: m.position.clone().normalize() };
  room.lights.push(m);
  return m;
}

const BackdropShader = {
  vertexShader: /* glsl */`
    void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform vec2 uRes;
    uniform vec3 uGlow;
    uniform float uGlowAmt;
    void main() {
      vec2 p = gl_FragCoord.xy / uRes;
      vec2 d = (p - vec2(0.5, 0.53)) * vec2(uRes.x / uRes.y, 1.0);
      // 黑色渐变：底部近纯黑，上方略亮的钛灰
      vec3 c = mix(vec3(0.0022, 0.0024, 0.0030), vec3(0.0165, 0.0180, 0.0230), smoothstep(0.0, 1.0, p.y));
      float r = length(d);
      c *= 1.0 - 0.5 * smoothstep(0.25, 1.25, r);
      // 主体背后的柔光池
      c += uGlow * uGlowAmt * (1.0 - smoothstep(0.0, 0.9, r)) * 0.11;
      gl_FragColor = vec4(c, 1.0);
    }`,
};

export function buildStudio(renderer, scene) {
  // 竖直玻璃面在转台过程中会镜像「方位角 = 2×偏航」、仰角约 -6° 的环境方向，所以近地平线的光源只用
  // 大而暗的柔光板（成柔和渐变）；亮条灯一律抬到仰角 10° 以上，只照亮金属边框的圆角与侧面。
  const room = new THREE.Scene();
  room.lights = [];
  emitter(room, 170, 80, 0xffffff, 3.0, [0, 80, 60]);       // 顶前大柔光箱
  emitter(room, 72, 52, 0xfff3e4, 6.0, [-78, 50, 84]);      // 主光
  emitter(room, 125, 100, 0xdbe7f6, 0.5, [100, 8, 52]);     // 前右补光板（暗：镜面金属会整面反射它）
  emitter(room, 95, 125, 0xcdd8e6, 0.9, [92, 16, -58]);     // 右后柔光板：磨砂背板的渐变
  emitter(room, 80, 120, 0xcdd8e6, 1.1, [-94, 16, -58]);    // 左后柔光板：熄屏玻璃掠射时的柔和反光
  emitter(room, 130, 62, 0xffffff, 3.0, [62, 74, -30]);     // 后上方柔光箱：背板玻璃上半的柔光
  emitter(room, 150, 40, 0xd0d8e2, 0.8, [-10, -72, -34]);   // 后下方反弹
  emitter(room, 190, 6, 0xffffff, 12, [0, 96, 14]);         // 顶部长条：金属边框上的长高光
  emitter(room, 6, 80, 0xeaf4ff, 9, [-70, 62, -96]);        // 轮廓条 L（抬高）
  emitter(room, 6, 80, 0xffffff, 8, [72, 62, -90]);         // 轮廓条 R（抬高）
  emitter(room, 5, 90, 0xffffff, 7, [0, 60, -112]);         // 正后方竖条（抬高）
  emitter(room, 5, 130, 0xffffff, 6, [-16, 12, 100]);       // 前左侧条：侧视时中框立面上的竖向高光
  emitter(room, 5, 130, 0xffffff, 6, [18, 12, 100]);        // 前右侧条
  emitter(room, 175, 175, 0x34373e, 0.55, [0, -86, 0]);     // 底部反弹
  emitter(room, 240, 150, 0x0d0f14, 1.0, [0, 14, -120]);    // 背景板
  const dome = new THREE.Mesh(new THREE.SphereGeometry(150, 24, 16), new THREE.MeshBasicMaterial({ color: 0x0c0d12, side: THREE.BackSide }));
  room.add(dome);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.02, 1, 400).texture;
  pmrem.dispose();
  scene.environment = env;
  scene.environmentIntensity = 1.0;

  // 背景幕
  const backdrop = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 20), new THREE.ShaderMaterial({
    ...BackdropShader, uniforms: { uRes: { value: new THREE.Vector2(1920, 1080) }, uGlow: { value: new THREE.Color(0x9fb4cc) }, uGlowAmt: { value: 0.6 } },
    side: THREE.BackSide, depthWrite: false,
  }));
  backdrop.renderOrder = -10;
  scene.add(backdrop);

  // 三点式直接光 + 轮廓光
  const key = new THREE.SpotLight(0xfff1e0, 5200, 0, 0.62, 0.85, 2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.00004;
  key.shadow.normalBias = 0.012;
  key.shadow.camera.near = 4;
  key.shadow.camera.far = 160;
  scene.add(key, key.target);

  const rim = new THREE.DirectionalLight(0xd6e9ff, 1.5);
  scene.add(rim, rim.target);
  const fill = new THREE.HemisphereLight(0xaebfd6, 0x0c0d10, 0.55);
  scene.add(fill);

  // 剧情光：芯片热光（暗红→橙红）与冷却青光
  const heatLight = new THREE.PointLight(0xff3300, 0, 9, 2);
  scene.add(heatLight);
  const coolA = new THREE.PointLight(0x46d8ff, 0, 26, 2);
  const coolB = new THREE.PointLight(0x2f8cff, 0, 30, 2);
  scene.add(coolA, coolB);

  // 灯光跟随拍摄目标：主光在目标左上前方，轮廓光在右后上方
  const off = new THREE.Vector3();
  function update(target, dist, chipPos) {
    const k = Math.max(dist, 6) * 0.42 + 9;
    key.position.copy(target).add(off.set(-0.62, 0.86, 0.78).multiplyScalar(k));
    key.target.position.copy(target);
    key.shadow.camera.far = k * 3.2;
    key.shadow.camera.updateProjectionMatrix();
    rim.position.copy(target).add(off.set(34, 22, -46));
    rim.target.position.copy(target);
    heatLight.position.copy(chipPos);
  }
  return { env, backdrop, key, rim, fill, heatLight, coolA, coolB, update, room };
}
