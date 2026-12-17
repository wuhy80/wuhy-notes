import * as THREE from 'three';
import { buildWorld, WORLD, SPRAY_SHACKS } from './world.mjs';
import { createRiderRig, BIKE_SPECS, PELICAN_STYLES, RARITY, SEAT_Y, SEAT_Z, disposeObject } from './models.mjs';
import { audio } from './audio.mjs';

const TAU = Math.PI * 2;
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const approach = (cur, target, delta) => cur < target ? Math.min(target, cur + delta) : Math.max(target, cur - delta);
const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const rand = (a = 1, b = 0) => b + Math.random() * (a - b);
const fmt = (n) => Math.round(n).toLocaleString('en-US');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dot = (a, b) => a * b;

const IDS = [
  'app', 'game', 'scene-fx', 'world-labels', 'hud', 'hud-left', 'cash-value', 'rank-chip', 'contract-card', 'contract-num',
  'contract-reward', 'contract-title', 'contract-desc', 'contract-bar', 'contract-hint', 'wanted-panel', 'wanted-stars',
  'wanted-status', 'wanted-timer', 'heat-fill', 'sound-nudge', 'music-btn', 'pause-btn', 'minimap', 'district-chip',
  'district-name', 'bike-card', 'bike-rarity', 'bike-name', 'bike-blurb', 'stat-speed-fill', 'stat-speed-val',
  'stat-accel-fill', 'stat-accel-val', 'stat-grip-fill', 'stat-grip-val', 'speedo', 'speed-ring', 'speed-value',
  'boost-fill', 'bust-meter', 'bust-pct', 'bust-fill', 'streak-chip', 'streak-mult', 'context-hint', 'context-key',
  'context-text', 'context-sub', 'tutorial-strip', 'toast-stack', 'big-banner', 'banner-kicker', 'banner-title',
  'banner-sub', 'touch-controls', 'btn-grab', 'pause-overlay', 'pause-clock', 'pause-title', 'pause-sub', 'pause-cash',
  'pause-ride', 'pause-rank', 'pause-best', 'resume-btn', 'restart-btn', 'music-toggle', 'music-vol', 'music-vol-val',
  'sfx-toggle', 'sfx-vol', 'sfx-vol-val', 'touch-select', 'quality-select', 'bust-overlay', 'bust-case', 'bust-title',
  'bust-quote', 'bust-bike', 'bust-bail', 'bust-streak', 'bust-cash', 'bust-continue-btn', 'bust-restart-btn', 'loading',
  'loading-text', 'fatal', 'fatal-text', 'speed-lines', 'siren-vignette', 'wash-overlay', 'wash-title', 'wash-sub'
];
const el = {};
IDS.forEach((id) => { el[id] = document.getElementById(id); });

const SAVE_KEY = 'pelican-vice-save-v1';
let settings = { musicOn: true, sfxOn: true, musicVol: 72, sfxVol: 82, touchMode: 'auto', quality: 'high' };
let record = { bestBankroll: 0, totalStolen: 0, totalKicks: 0, cleanGetaways: 0, contractsDone: 0, busts: 0 };
try {
  const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
  if (saved && saved.settings) Object.assign(settings, saved.settings);
  if (saved && saved.record) Object.assign(record, saved.record);
} catch (err) { /* Local storage can be unavailable in private or embedded contexts. */ }
let saveTimer = 0;
function persist() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify({ settings, record })); } catch (err) {}
}
function persistSoon() { if (saveTimer) return; saveTimer = setTimeout(() => { saveTimer = 0; persist(); }, 250); }

const coarseQuery = window.matchMedia ? window.matchMedia('(pointer: coarse)') : { matches: false };
const hoverNoneQuery = window.matchMedia ? window.matchMedia('(hover: none)') : { matches: false };
const isCoarse = !!coarseQuery.matches || ((navigator.maxTouchPoints || 0) > 0 && !!hoverNoneQuery.matches);
const appEl = el.app;
let renderer, scene, camera, world, sunLight, hemiLight, fillLight;
let pixelRatio = 1;

function showFatal(message) {
  if (el.fatal) {
    el.fatal.hidden = false;
    if (message) el['fatal-text'].textContent = message;
  }
  if (el.loading) el.loading.classList.add('leaving');
}

function initEngine() {
  try {
    renderer = new THREE.WebGLRenderer({ canvas: el.game, antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance' });
  } catch (err) {
    showFatal('WebGL could not start here. Try a current browser with hardware acceleration enabled.');
    return false;
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x9dc8de, 1);
  scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf6c492, 140, 1480);
  camera = new THREE.PerspectiveCamera(57, window.innerWidth / Math.max(1, window.innerHeight), 0.12, 5000);
  scene.add(camera);

  hemiLight = new THREE.HemisphereLight(0xd2efff, 0xf0c18e, 1.12);
  scene.add(hemiLight);
  sunLight = new THREE.DirectionalLight(0xffd2a0, 2.55);
  sunLight.position.set(58, 82, -30);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.left = -56; sunLight.shadow.camera.right = 56;
  sunLight.shadow.camera.top = 56; sunLight.shadow.camera.bottom = -56;
  sunLight.shadow.camera.near = 6; sunLight.shadow.camera.far = 250;
  sunLight.shadow.bias = -0.00055; sunLight.shadow.normalBias = 0.04;
  scene.add(sunLight); scene.add(sunLight.target);
  fillLight = new THREE.DirectionalLight(0x9edbff, 0.34);
  fillLight.position.set(-30, 25, 18);
  scene.add(fillLight);

  world = buildWorld(scene);
  applyQuality();
  return true;
}

function applyQuality() {
  if (!renderer) return;
  const dpr = window.devicePixelRatio || 1;
  const high = settings.quality !== 'performance';
  pixelRatio = high ? Math.min(dpr, isCoarse ? 1.5 : 2) : Math.min(dpr, 1);
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.shadowMap.enabled = high;
  if (sunLight) {
    sunLight.castShadow = high;
    const size = (isCoarse || !high) ? 1024 : 2048;
    if (sunLight.shadow.mapSize.x !== size) {
      sunLight.shadow.mapSize.set(size, size);
      if (sunLight.shadow.map) { sunLight.shadow.map.dispose(); sunLight.shadow.map = null; }
    }
    renderer.shadowMap.needsUpdate = true;
  }
  if (camera) { camera.aspect = window.innerWidth / Math.max(1, window.innerHeight); camera.updateProjectionMatrix(); }
  if (world) world.update(0, 0, camera);
}

// ---------- Game constants & state ----------
const START = { x: 4.8, z: -90, yaw: 0, speed: 7.2 };
const SURF_FACTOR = { road: 1, pier: 1, promenade: 0.9, sidewalk: 0.86, grass: 0.74, sand: 0.58, water: 0.2 };
const RANK_TIERS = [
  { at: 0, chip: 'BEACH BUM', name: 'Beach Bum' },
  { at: 1200, chip: 'BIKE BANDIT', name: 'Bike Bandit' },
  { at: 3800, chip: 'SUNSET MENACE', name: 'Sunset Menace' },
  { at: 9000, chip: 'PELICAN VIP', name: 'Pelican VIP' },
  { at: 18000, chip: 'VICE LEGEND', name: 'Vice Legend' }
];
const CONTRACTS = [
  { title: 'Fresh Meat', desc: 'Pull alongside any rider and snatch their bike.', hint: 'Match speed, then press E to grab.', reward: 350, type: 'steal', goal: 1 },
  { title: 'Feathers Fly', desc: 'Kick a pelican clean off their bike.', hint: 'Pull close · SHIFT or K to kick.', reward: 500, type: 'kick', goal: 1 },
  { title: 'Heat Check', desc: 'Reach 2★ of patrol heat, then give them the slip.', hint: 'Break line of sight — or roll into a Spray & Pray bay.', reward: 900, type: 'evade', goalStars: 2 },
  { title: 'The Big One', desc: "Steal Don Pescado's golden Marlin Mach 5.", hint: 'Follow the gold diamond · he cruises Casa Pescado.', reward: 2500, type: 'stealDon', goal: 1 },
  { title: 'Vice Legend', desc: 'Stack 3★ of patrol heat, then vanish in one piece.', hint: 'The bigger the heat, the bigger the legend.', reward: 4000, type: 'evade', goalStars: 3, repeat: true }
];
const HEAT_LINES = ['', 'PATROL ALERT', 'HOT PURSUIT', 'FULL MANHUNT', 'CITYWIDE LOOKOUT', 'MAXIMUM VICE'];

const game = {
  mode: 'loading', rawTime: 0, worldTime: 0, time: 0, runTime: 0,
  cash: 0, rep: 0, stolen: 0, kicks: 0, cleanGetaways: 0, streak: 0, streakTimer: 0,
  contractIndex: 0, legendRepeats: 0, contractsDone: 0,
  heat: 0, peakHeat: 0, evadeTimer: 0, bust: 0, washTimer: 0, washTotal: 0, washShack: null,
  anyCopLos: false, nearestChaseDist: Infinity, hitStop: 0, shake: 0, hitFlash: 0,
  runBusts: 0, tutorialHidden: false, tutorialStart: 0,
  grabCand: null, kickCand: null, nearestRider: null, shackHint: null, nearShack: null,
  bannerTimer: 0, introToastShown: false, audioUnlocked: false, mapAccum: 0, hudAccum: 0, districtAccum: 0,
  lastDistrict: '', lastHeatStars: 0, lastIntensity: 0, cache: {}, pendingClean: null
};

const player = {
  rig: null, rider: null, spec: BIKE_SPECS.guava,
  x: START.x, z: START.z, yaw: START.yaw, speed: START.speed, boost: 100, boosting: false, wasBoosting: false,
  lean: 0, pitch: 0, steerVisual: 0, kickT: 0, kickSide: 1, kickCooldown: 0, grabCooldown: 0, collideCooldown: 0,
  invuln: 0, accel: 0, squash: 0, boostLock: 0
};

let riders = [];
let cops = [];
let looseBikes = [];
let ragdolls = [];
let respawns = [];
let copRespawns = [];
let quips = [];
let floaties = [];
let rings = [];
let labels = new Map();
let labelToken = 0;

const camPos = new THREE.Vector3();
const camLook = new THREE.Vector3();
const camDesired = new THREE.Vector3();
const camDesiredLook = new THREE.Vector3();
let camSnap = true;

const keys = Object.create(null);
const touchHeld = { left: false, right: false, pedal: false, brake: false, boost: false };
const touchPointers = new Map();

function baseHeight(surface) { return surface === 'pier' ? 0.075 : 0.05; }
function getStars() { return game.heat > 0.04 ? clamp(Math.ceil(game.heat - 0.001), 1, 5) : 0; }
function evadeNeed(stars) { return 2.4 + Math.max(0, stars - 1) * 0.62; }
function rankFor(rep) { let r = RANK_TIERS[0]; for (const tier of RANK_TIERS) if (rep >= tier.at) r = tier; return r; }
function currentContract() { return CONTRACTS[clamp(game.contractIndex, 0, CONTRACTS.length - 1)]; }
function contractReward() { const c = currentContract(); return c.reward + (c.repeat ? game.legendRepeats * 1000 : 0); }

function keepOnLand(nx, nz, fromX, fromZ) {
  const P = WORLD.pier, B = WORLD.bounds;
  let hit = false;
  if (nx < B.minX) { nx = B.minX; hit = true; }
  if (nx > B.maxXPier) { nx = B.maxXPier; hit = true; }
  if (nz < B.minZ) { nz = B.minZ; hit = true; }
  if (nz > B.maxZ) { nz = B.maxZ; hit = true; }
  if (nx > 50.5) {
    if (Math.abs(fromZ - P.z) <= P.half - 0.2 && fromX >= P.x0) {
      const lo = P.z - P.half + 0.34, hi = P.z + P.half - 0.34;
      if (nz < lo) { nz = lo; hit = true; }
      if (nz > hi) { nz = hi; hit = true; }
    } else { nx = 50.5; hit = true; }
  }
  return { x: nx, z: nz, hit };
}

// ---------- Tiling UI feedback ----------
function flashScreen(colorClass = '') {
  el.flash = el.flash || (() => { const d = document.createElement('div'); d.id = 'flash'; document.getElementById('app').appendChild(d); return d; })();
  el.flash.className = colorClass;
  void el.flash.offsetWidth;
  el.flash.classList.add('go');
}

function isCompactScreen() { return window.innerWidth <= 720 || window.innerHeight <= 520; }
function positionToastStack() {
  if (isCompactScreen()) {
    const r = el['hud-left'].getBoundingClientRect();
    el['toast-stack'].style.top = Math.round(Math.max(r.bottom + 10, 70)) + 'px';
  } else {
    el['toast-stack'].style.top = '';
  }
}
function toast(opts) {
  const o = typeof opts === 'string' ? { title: opts } : opts;
  positionToastStack();
  const node = document.createElement('div');
  node.className = 'toast';
  node.style.setProperty('--toast-accent', o.accent || '#ffd45c');
  const icon = document.createElement('span'); icon.className = 'toast-icon'; icon.textContent = o.icon || '★';
  const copy = document.createElement('div'); copy.className = 'toast-copy';
  if (o.kicker) { const k = document.createElement('span'); k.className = 'toast-kicker'; k.textContent = o.kicker; copy.appendChild(k); }
  const title = document.createElement('strong'); title.className = 'toast-title'; title.textContent = o.title || ''; copy.appendChild(title);
  if (o.sub) { const sub = document.createElement('span'); sub.className = 'toast-sub'; sub.textContent = o.sub; copy.appendChild(sub); }
  node.appendChild(icon); node.appendChild(copy);
  const maxToasts = isCompactScreen() ? 2 : 3;
  while (el['toast-stack'].children.length >= maxToasts) el['toast-stack'].firstElementChild.remove();
  el['toast-stack'].appendChild(node);
  const life = o.duration || 4200;
  setTimeout(() => { node.classList.add('out'); setTimeout(() => node.remove(), 340); }, life);
}

function bigBanner(kicker, title, sub, theme = '') {
  if (isCompactScreen()) return;
  el['banner-kicker'].textContent = kicker;
  el['banner-title'].textContent = title;
  el['banner-sub'].textContent = sub;
  el['big-banner'].className = 'big-banner ' + (theme || '');
  void el['big-banner'].offsetWidth;
  el['big-banner'].classList.add('show');
  clearTimeout(game.bannerTimer);
  game.bannerTimer = setTimeout(() => {
    el['big-banner'].classList.add('out');
    setTimeout(() => { if (el['big-banner'].classList.contains('out')) el['big-banner'].className = 'big-banner hidden'; }, 330);
  }, 3100);
}

function addFloaty(text, x, y, z, cls = '') {
  const d = document.createElement('div'); d.className = 'floaty ' + cls; d.textContent = text;
  el['world-labels'].appendChild(d);
  floaties.push({ el: d, pos: new THREE.Vector3(x, y, z), life: 1.28, maxLife: 1.28 });
}

function addQuip(anchor, text, life = 2.35) {
  if (!text) return;
  const d = document.createElement('div'); d.className = 'quip'; d.textContent = text;
  el['world-labels'].appendChild(d);
  quips.push({ el: d, anchor, life, maxLife: life });
  while (quips.length > 5) { const q = quips.shift(); q.el.remove(); }
}

function projectPoint(x, y, z) {
  const v = new THREE.Vector3(x, y, z).project(camera);
  return { x: (v.x * 0.5 + 0.5) * window.innerWidth, y: (-v.y * 0.5 + 0.5) * window.innerHeight, nx: v.x, ny: v.y, z: v.z, visible: v.z < 1 && v.z > -1 };
}

// ---------- Feather / confetti particle pool ----------
const MAX_PARTICLES = 280;
const particles = [];
let particleCursor = 0;
let featherMesh = null;
const _pm = new THREE.Object3D();
const _pcol = new THREE.Color();
const PARTICLE_PALETTE = [0xfff8ec, 0xfff2d8, 0xffd45a, 0xff7d9c, 0x49d9cc, 0xff9b4e, 0xe8ddce];

function initParticles() {
  const geo = new THREE.PlaneGeometry(0.13, 0.37, 1, 3);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const yy = pos.getY(i) + 0.185, t = yy / 0.37;
    pos.setX(i, pos.getX(i) * (0.35 + Math.sin(t * Math.PI) * 0.8));
    pos.setZ(i, Math.sin(t * Math.PI) * 0.04);
  }
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0.0, side: THREE.DoubleSide });
  featherMesh = new THREE.InstancedMesh(geo, mat, MAX_PARTICLES);
  featherMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  featherMesh.frustumCulled = false; featherMesh.castShadow = false; featherMesh.receiveShadow = false;
  scene.add(featherMesh);
  _pm.scale.setScalar(0.0001); _pm.updateMatrix();
  for (let i = 0; i < MAX_PARTICLES; i++) {
    particles.push({ active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0, sx: 0, sy: 0, sz: 0, life: 0, maxLife: 1, size: 1, grav: 5.5, drag: 1.3, flutter: 0, phase: 0, water: false });
    featherMesh.setMatrixAt(i, _pm.matrix);
    featherMesh.setColorAt(i, _pcol.setHex(0xffffff));
  }
  featherMesh.instanceColor.needsUpdate = true;
  featherMesh.instanceMatrix.needsUpdate = true;
}

function spawnFeatherBurst(pos, count = 30, colors = PARTICLE_PALETTE, opts = {}) {
  if (!featherMesh) return;
  const power = opts.power || 1;
  let added = 0;
  for (let n = 0; n < count * 3 && added < count; n++) {
    let idx = -1;
    for (let k = 0; k < MAX_PARTICLES; k++) {
      const j = (particleCursor + k) % MAX_PARTICLES;
      if (!particles[j].active) { idx = j; particleCursor = (j + 1) % MAX_PARTICLES; break; }
    }
    if (idx < 0) return;
    const p = particles[idx];
    const ang = Math.random() * TAU, out = (0.8 + Math.random() * 3.8) * power;
    p.active = true;
    p.x = pos.x + rand(0.45, -0.45); p.y = pos.y + rand(0.55, -0.1); p.z = pos.z + rand(0.45, -0.45);
    p.vx = Math.cos(ang) * out + (opts.vx || 0); p.vz = Math.sin(ang) * out + (opts.vz || 0);
    p.vy = (opts.up || 1) * (2.2 + Math.random() * 4.4) * (opts.water ? 1.25 : 1);
    p.rx = Math.random() * TAU; p.ry = Math.random() * TAU; p.rz = Math.random() * TAU;
    p.sx = rand(10, -10); p.sy = rand(8, -8); p.sz = rand(8, -8);
    p.maxLife = (opts.life || 1) * (1.35 + Math.random() * 1.25); p.life = p.maxLife;
    p.size = (opts.size || 1) * (0.62 + Math.random() * 0.7);
    p.grav = opts.water ? 12 : (opts.grav || 5.6); p.drag = opts.water ? 0.7 : 1.25;
    p.flutter = opts.water ? 0 : (2.5 + Math.random() * 4); p.phase = Math.random() * TAU;
    p.water = !!opts.water;
    p.color = colors[Math.floor(Math.random() * colors.length)];
    featherMesh.setColorAt(idx, _pcol.setHex(p.color));
    added++;
  }
  featherMesh.instanceColor.needsUpdate = true;
}

function updateParticles(dt) {
  if (!featherMesh) return;
  const t = game.rawTime;
  let any = false;
  for (let i = 0; i < MAX_PARTICLES; i++) {
    const p = particles[i];
    if (!p.active) continue;
    any = true;
    p.life -= dt;
    if (p.life <= 0) {
      p.active = false; _pm.position.set(0, -50, 0); _pm.scale.setScalar(0.0001); _pm.quaternion.identity(); _pm.updateMatrix(); featherMesh.setMatrixAt(i, _pm.matrix); continue;
    }
    p.vy -= p.grav * dt;
    if (p.flutter) { p.vx += Math.sin(t * 3.8 + p.phase) * p.flutter * dt; p.vz += Math.cos(t * 3.2 + p.phase) * p.flutter * dt; }
    const dragK = Math.exp(-p.drag * dt);
    p.vx *= dragK; p.vz *= dragK; if (p.water) p.vy *= dragK;
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    if (!p.water && p.y < 0.055) { p.y = 0.055; p.vy = 0; p.vx *= 0.78; p.vz *= 0.78; p.sx *= 0.8; p.sz *= 0.8; }
    if (p.water && p.y < 0.03) { p.life = Math.min(p.life, 0.08); }
    p.rx += p.sx * dt; p.ry += p.sy * dt; p.rz += p.sz * dt;
    const s = p.size * clamp(p.life / p.maxLife * 2.8, 0, 1);
    _pm.position.set(p.x, p.y, p.z); _pm.rotation.set(p.rx, p.ry, p.rz); _pm.scale.setScalar(s); _pm.updateMatrix();
    featherMesh.setMatrixAt(i, _pm.matrix);
  }
  featherMesh.instanceMatrix.needsUpdate = any || game._featherDirty;
  game._featherDirty = any;
}

function spawnSplashRing(x, z) {
  const geo = new THREE.RingGeometry(0.48, 0.72, 28);
  const mat = new THREE.MeshBasicMaterial({ color: 0xf4fffb, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, mat); mesh.rotation.x = -Math.PI / 2; mesh.position.set(x, 0.08, z); scene.add(mesh);
  rings.push({ mesh, life: 0.9, maxLife: 0.9 });
}
function updateRings(dt) {
  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i]; r.life -= dt;
    if (r.life <= 0) { scene.remove(r.mesh); r.mesh.geometry.dispose(); r.mesh.material.dispose(); rings.splice(i, 1); continue; }
    const k = 1 - r.life / r.maxLife;
    r.mesh.scale.setScalar(1 + k * 5.5); r.mesh.material.opacity = (1 - k) * 0.8;
  }
}


// ---------- Audio / record helpers ----------
function applyAudioSettings() {
  audio.setMusicEnabled(!!settings.musicOn);
  audio.setSfxEnabled(!!settings.sfxOn);
  audio.setMusicVolume(clamp(Number(settings.musicVol) || 0, 0, 100) / 100);
  audio.setSfxVolume(clamp(Number(settings.sfxVol) || 0, 0, 100) / 100);
}
function unlockAudio() {
  if (game.audioUnlocked) return;
  applyAudioSettings();
  try { audio.unlock(); audio.start(); } catch (err) {}
  game.audioUnlocked = true;
  document.body.classList.add('audio-on');
  if (el['sound-nudge']) el['sound-nudge'].classList.add('is-hidden');
  audio.setPaused(game.mode === 'paused');
}
function noteBankroll() {
  if (game.cash > record.bestBankroll) record.bestBankroll = game.cash;
  persistSoon();
}
function addCash(amount) {
  game.cash = Math.max(0, Math.round(game.cash + amount));
  if (game.cash > record.bestBankroll) record.bestBankroll = game.cash;
  persistSoon();
}
function updateRankAndRecordBanner() {
  // Rank is derived from rep; callers show their own banner when it changes.
}

// ---------- Rider roster & routes ----------
const HOTEL_LOOP = [{ x: -8.6, z: 226 }, { x: -8.6, z: 86 }, { x: -20, z: 75 }, { x: -42, z: 88 }, { x: -42, z: 232 }, { x: -24, z: 237 }];
const PARK_LOOP = [{ x: -46, z: 244 }, { x: -82, z: 244 }, { x: -82, z: 407 }, { x: -46, z: 407 }];
const CASA_LOOP = [{ x: -8.6, z: 420 }, { x: -8.6, z: 580 }, { x: -24, z: 584 }, { x: -42, z: 578 }, { x: -42, z: 424 }, { x: -30, z: 409 }, { x: -12, z: 409 }, { x: -8.6, z: 420 }];

function lineRoute(x, z, dir) { return { type: 'line', x, z, dir }; }
function loopRoute(points, x, z, yaw, wp) { return { type: 'loop', points, x, z, yaw, wp }; }

const RIDER_TEMPLATES = [
  { id: 'mildred', name: 'Mildred Beakley', style: 'mildred', spec: 'seafoam', cruise: 8.2, quip: 'I JUST WAXED THAT, DEAR!', route: lineRoute(9.2, -62, 1) },
  { id: 'chad', name: 'Chad Tidewater', style: 'chad', spec: 'banana', cruise: 16.0, quip: "BRO, THAT'S MY CARBON!", route: lineRoute(4.85, 26, 1) },
  { id: 'dwayne', name: "Dwayne 'The Gull' Sanders", style: 'dwayne', spec: 'tangerine', cruise: 11.0, quip: 'I WAS GONNA RACE THAT!', route: lineRoute(-4.85, -24, -1) },
  { id: 'bianca', name: 'Bianca La Plume', style: 'bianca', spec: 'flamingo', cruise: 10.6, quip: 'DO YOU KNOW WHO MY ACCOUNTANT IS?', route: loopRoute(HOTEL_LOOP, -8.6, 226, Math.PI, 1) },
  { id: 'kelp', name: 'Captain Kelp', style: 'kelp', spec: 'kelp', cruise: 10.5, quip: 'SHIVER ME PEDALS!', route: loopRoute(PARK_LOOP, -82, 300, 0, 2) },
  { id: 'trixie', name: 'Trixie Marlin', style: 'trixie', spec: 'marlin3', cruise: 22.5, quip: 'CATCH ME IF YOU CAN, CHUMP!', route: lineRoute(9.45, 112, 1) },
  { id: 'kai', name: 'Kai Manta', style: 'kai', spec: 'manta', cruise: 25.0, quip: 'DUDE. NOT THE MANTA.', route: lineRoute(9.75, 290, 1) },
  { id: 'lola', name: 'Lola Lagoon', style: 'lola', spec: 'ruby', cruise: 19.5, quip: 'OH, YOU ABSOLUTE SEAGULL!', route: lineRoute(-9.2, 452, -1) },
  { id: 'gary', name: 'Gary Gull', style: 'gary', spec: 'banana', cruise: 16.0, quip: 'MY MUM GAVE ME THAT BELL!', route: lineRoute(4.86, 520, 1) },
  { id: 'marge', name: 'Big Marge', style: 'marge', spec: 'tangerine', cruise: 11.2, quip: "I'LL SIT ON YOU!", route: loopRoute(PARK_LOOP, -46, 345, Math.PI, 0) },
  { id: 'poppy', name: 'Poppy Paddle', style: 'poppy', spec: 'flamingo', cruise: 11.5, quip: 'RUDE! EXTREMELY RUDE!', route: loopRoute(HOTEL_LOOP, -42, 160, 0, 4) },
  { id: 'wally', name: 'Wally Waddle', style: 'wally', spec: 'seafoam', cruise: 9.5, quip: 'I ONLY JUST LEARNED TO STEER!', route: lineRoute(-4.86, 630, -1) },
  { id: 'don', name: 'Don Pescado', style: 'don', spec: 'marlin5', cruise: 19.0, quip: 'YOU HAVE MADE A POWERFUL ENEMY, FISHBREATH.', route: loopRoute(CASA_LOOP, -8.6, 444, 0, 1), isDon: true }
];

const COP_TEMPLATES = [
  { id: 'cop-a', name: 'Officer Pearl', x: -8.6, z: -44, yaw: Math.PI, laneX: -8.6, patrolDir: -1, cruise: 10.0 },
  { id: 'cop-b', name: 'Officer Barnacle', x: 8.6, z: 286, yaw: 0, laneX: 8.6, patrolDir: 1, cruise: 10.8 },
  { id: 'cop-c', name: 'Officer Pelicano', x: -4.8, z: 610, yaw: Math.PI, laneX: -4.8, patrolDir: -1, cruise: 10.4 }
];

function disposeRig(rig) {
  if (!rig || !rig.root) return;
  scene.remove(rig.root);
  disposeObject(rig.root);
}

function spawnPlayerRig(specId, styleId = 'sonny') {
  if (player.rig) disposeRig(player.rig);
  const rig = createRiderRig(BIKE_SPECS[specId], PELICAN_STYLES[styleId]);
  scene.add(rig.root);
  player.rig = rig; player.rider = rig.rider; player.spec = BIKE_SPECS[specId];
  rig.update(0.001, { speed: 0, steer: 0, pedaling: false, kickT: 0, kickSide: 1, boosting: false, accel: 0 });
}

function resetPlayerAtStart(specId = 'guava') {
  spawnPlayerRig(specId, 'sonny');
  player.x = START.x; player.z = START.z; player.yaw = START.yaw; player.speed = START.speed; player.boost = 100;
  player.boosting = false; player.wasBoosting = false; player.lean = 0; player.pitch = 0; player.steerVisual = 0;
  player.kickT = 0; player.kickSide = 1; player.kickCooldown = 0; player.grabCooldown = 0; player.collideCooldown = 0.3; player.invuln = 1.5;
  player.accel = 0;
  player.rig.root.position.set(player.x, baseHeight(world.surfaceAt(player.x, player.z)), player.z);
  player.rig.root.rotation.y = player.yaw;
  camSnap = true;
}

function spawnRider(template) {
  const rig = createRiderRig(BIKE_SPECS[template.spec], PELICAN_STYLES[template.style]);
  scene.add(rig.root);
  const r = template.route;
  const isLine = r.type === 'line';
  const x = r.x, z = r.z, yaw = isLine ? (r.dir > 0 ? 0 : Math.PI) : r.yaw;
  const npc = {
    id: template.id, template, name: template.name, quip: template.quip, spec: BIKE_SPECS[template.spec], rig,
    x, z, yaw, speed: template.cruise, cruise: template.cruise, wp: r.wp || 0, route: r,
    phase: Math.random() * TAU, isDon: !!template.isDon, isCop: false, state: 'riding'
  };
  riders.push(npc);
  npc.rig.root.position.set(x, baseHeight(world.surfaceAt(x, z)), z);
  npc.rig.root.rotation.y = yaw;
  npc.rig.update(0.016, { speed: npc.speed, steer: 0, pedaling: true, boosting: false, kickT: 0, kickSide: 1, accel: 0 });
  return npc;
}

function spawnCop(template) {
  const rig = createRiderRig(BIKE_SPECS.interceptor, PELICAN_STYLES.pearl);
  scene.add(rig.root);
  const cop = {
    id: template.id, template, name: template.name, spec: BIKE_SPECS.interceptor, rig, x: template.x, z: template.z, yaw: template.yaw,
    laneX: template.laneX, patrolDir: template.patrolDir, cruise: template.cruise, speed: template.cruise,
    state: 'patrol', los: false, lastSeenX: template.x, lastSeenZ: template.z, respawnAt: 0, isCop: true
  };
  cops.push(cop);
  placeCopVisual(cop, 0.016, 0);
  return cop;
}

function placeCopVisual(cop, dt, steer) {
  if (!cop.rig) return;
  const surf = world.surfaceAt(cop.x, cop.z);
  cop.rig.root.position.set(cop.x, baseHeight(surf), cop.z);
  cop.rig.root.rotation.y = cop.yaw;
  cop.rig.lean.rotation.z = lerp(cop.rig.lean.rotation.z, -steer * 0.29 * clamp(cop.speed / 13, 0, 1), 1 - Math.exp(-dt * 8));
  cop.rig.lean.rotation.x = lerp(cop.rig.lean.rotation.x, 0, 1 - Math.exp(-dt * 6));
  cop.rig.root.rotation.order = 'YXZ';
}

function resetCopsToTemplates() {
  for (const cop of cops) {
    if (!cop.rig) continue;
    const t = cop.template;
    cop.x = t.x; cop.z = t.z; cop.yaw = t.yaw; cop.speed = t.cruise; cop.state = 'patrol'; cop.los = false;
    cop.lastSeenX = t.x; cop.lastSeenZ = t.z;
  }
}

function clearDynamicWorld() {
  for (const npc of riders) if (npc.rig) disposeRig(npc.rig);
  for (const cop of cops) if (cop.rig) disposeRig(cop.rig);
  for (const l of looseBikes) if (l.rig) disposeRig(l.rig);
  for (const r of ragdolls) { if (r.group.parent) r.group.parent.remove(r.group); disposeObject(r.group); }
  if (player.rig) { disposeRig(player.rig); player.rig = null; player.rider = null; }
  for (const ring of rings) { scene.remove(ring.mesh); ring.mesh.geometry.dispose(); ring.mesh.material.dispose(); }
  riders = []; cops = []; looseBikes = []; ragdolls = []; respawns = []; copRespawns = []; rings = [];
  for (const p of particles) p.active = false;
  game._featherDirty = true;
  clearWorldUi();
}

// ---------- Input reads ----------
function isForwardInput() { return !!(keys.KeyW || keys.ArrowUp || touchHeld.pedal); }
function isBackInput() { return !!(keys.KeyS || keys.ArrowDown || touchHeld.brake); }
function isBoostInput() { return !!(keys.Space || touchHeld.boost); }
function steerInputValue() { return ((keys.KeyA || keys.ArrowLeft || touchHeld.left) ? 1 : 0) - ((keys.KeyD || keys.ArrowRight || touchHeld.right) ? 1 : 0); }
function clearHeldInputs() {
  for (const k of Object.keys(keys)) keys[k] = false;
  for (const k of Object.keys(touchHeld)) touchHeld[k] = false;
  touchPointers.clear();
  document.querySelectorAll('.tbtn.is-down').forEach((b) => b.classList.remove('is-down'));
}

function syncPlayerRig(dt, pedaling, boosting, accel) {
  const P = player;
  if (!P.rig) return;
  const surf = world.surfaceAt(P.x, P.z);
  P.rig.root.position.set(P.x, baseHeight(surf), P.z);
  P.rig.root.rotation.order = 'YXZ';
  P.rig.root.rotation.y = P.yaw;
  const kickPose = P.kickT > 0 ? Math.sin((1 - P.kickT) * Math.PI) : 0;
  P.rig.lean.rotation.z = P.lean - P.kickSide * kickPose * 0.055;
  P.rig.lean.rotation.x = P.pitch;
  P.rig.update(dt, { speed: P.speed, steer: P.steerVisual, pedaling, boosting, kickT: P.kickT, kickSide: P.kickSide, accel });
}

function updatePlayer(dt) {
  const P = player;
  P.kickT = Math.max(0, P.kickT - dt * 2.9);
  P.kickCooldown = Math.max(0, P.kickCooldown - dt);
  P.grabCooldown = Math.max(0, P.grabCooldown - dt);
  P.collideCooldown = Math.max(0, P.collideCooldown - dt);
  P.invuln = Math.max(0, P.invuln - dt);
  if (game.washTimer > 0) {
    P.speed = approach(P.speed, 0, 34 * dt);
    P.boosting = false;
    P.lean = lerp(P.lean, 0, 1 - Math.exp(-dt * 8));
    P.steerVisual = lerp(P.steerVisual, 0, 1 - Math.exp(-dt * 10));
    P.pitch = lerp(P.pitch, 0, 1 - Math.exp(-dt * 8));
    if (P.wasBoosting) { audio.boost(false); P.wasBoosting = false; }
    syncPlayerRig(dt, false, false, 0);
    return;
  }
  const forward = isForwardInput(), back = isBackInput(), steerInput = steerInputValue(), boostHeld = isBoostInput();
  const surf = world.surfaceAt(P.x, P.z);
  const surfFactor = SURF_FACTOR[surf] || 1;
  const maxSpeed = P.spec.topSpeed * surfFactor;
  const boosting = boostHeld && forward && P.boost > 1.5 && P.speed > 1.0;
  const topSpeed = boosting ? maxSpeed * 1.24 : maxSpeed;
  let accel = 0;
  if (forward) {
    if (P.speed < topSpeed) {
      const torque = clamp(1 - Math.max(0, P.speed) / Math.max(1, topSpeed) * 0.6, 0.16, 1);
      accel = P.spec.accel * torque * (boosting ? 1.48 : 1) * (P.speed < 0 ? 2.1 : 1);
      P.speed += accel * dt;
    }
  } else if (!back) {
    const drag = (surf === 'sand' ? 2.2 : surf === 'grass' ? 1.7 : (surf === 'sidewalk' || surf === 'promenade') ? 1.15 : 0.78) + Math.abs(P.speed) * 0.024;
    P.speed = approach(P.speed, 0, drag * dt);
  }
  if (back) {
    if (P.speed > 0.35) { P.speed = Math.max(0, P.speed - 27 * dt); accel = -24; }
    else { P.speed = Math.max(-6.2, P.speed - 6.3 * dt); accel = -6; }
  }
  if (boosting) { P.boost = Math.max(0, P.boost - 27.5 * dt); P.speed += P.spec.accel * 0.24 * dt; }
  else { P.boost = Math.min(100, P.boost + (game.heat > 0.05 ? 9.2 : 8.0) * dt); }
  if (P.speed > topSpeed) P.speed = approach(P.speed, topSpeed, (Math.abs(P.speed) > topSpeed + 5 ? 18 : 8.5) * dt);
  P.boosting = boosting; P.accel = accel;
  const speedAbs = Math.abs(P.speed);
  const speedNorm = clamp(speedAbs / P.spec.topSpeed, 0, 1.35);
  const turnRate = P.spec.handling * (1.92 - 0.46 * clamp(speedNorm, 0, 1.2)) * clamp(speedAbs / 2.2, 0.2, 1);
  P.yaw += steerInput * turnRate * dt;
  const fx = Math.sin(P.yaw), fz = Math.cos(P.yaw);
  let nx = P.x + fx * P.speed * dt, nz = P.z + fz * P.speed * dt;
  const keep = keepOnLand(nx, nz, P.x, P.z);
  nx = keep.x; nz = keep.z;
  const res = world.resolveCircle(nx, nz, 0.74);
  let collided = false;
  if (res.hit) { collided = true; nx = res.x; nz = res.z; }
  if (collided || keep.hit) {
    if (P.collideCooldown <= 0) {
      const strength = clamp(speedAbs / 26, 0.25, 1);
      if (collided && speedAbs > 3.5) P.speed = -P.speed * 0.16; else P.speed *= 0.42;
      P.collideCooldown = 0.5; game.shake = Math.max(game.shake, 3.5 + strength * 7.5);
      audio.crash(strength);
      if (collided && speedAbs > 7 && surf !== 'sand') {
        toast({ kicker: 'OOF!', title: 'MIND THE PAINTWORK', sub: 'Marigold Shores’ finest stucco is load-bearing.', accent: '#ff9b7d', icon: '!', duration: 2200 });
      }
    } else if (speedAbs > 2) P.speed *= 0.72;
  }
  P.x = nx; P.z = nz;
  P.lean = lerp(P.lean, -steerInput * (0.1 + 0.34 * clamp(speedAbs / 22, 0, 1)) * clamp(speedAbs / 3.5, 0, 1), 1 - Math.exp(-dt * 9));
  P.steerVisual = lerp(P.steerVisual, steerInput, 1 - Math.exp(-dt * 13));
  P.pitch = lerp(P.pitch, clamp(-accel * 0.0072, -0.08, 0.09) + (back ? 0.025 : 0) - (boosting ? 0.025 : 0), 1 - Math.exp(-dt * 6.5));
  syncPlayerRig(dt, forward, boosting, accel);
  if (P.wasBoosting !== boosting) { audio.boost(boosting); P.wasBoosting = boosting; }
}

// ---------- Interaction candidates ----------
function collectInteractions() {
  const P = player;
  const fx = Math.sin(P.yaw), fz = Math.cos(P.yaw), rx = -Math.cos(P.yaw), rz = Math.sin(P.yaw);
  let bestGrab = null, bestKick = null, nearest = null, nearestD = Infinity;
  const evalItem = (o) => {
    const dx = o.x - P.x, dz = o.z - P.z;
    const dist = Math.hypot(dx, dz), fwd = dx * fx + dz * fz, right = dx * rx + dz * rz;
    return { dx, dz, dist, fwd, right };
  };
  for (const npc of riders) {
    if (!npc.rig || npc.state !== 'riding') continue;
    const e = evalItem(npc);
    const item = { kind: 'rider', npc, spec: npc.spec, name: npc.name, ...e };
    if (e.fwd > -3.5 && e.dist < nearestD) { nearest = item; nearestD = e.dist; }
    if (P.grabCooldown <= 0 && npc.speed > 1.2 && e.dist < 5.4 && Math.abs(e.right) < 3.15 && e.fwd > -2.2 && e.fwd < 4.6 && Math.abs(P.speed - npc.speed) < 7.6) {
      if (!bestGrab || e.dist < bestGrab.dist) bestGrab = item;
    }
    if (e.dist < 6.5 && Math.abs(e.right) < 4.15 && e.fwd > -3.2 && e.fwd < 4.9) {
      if (!bestKick || e.dist < bestKick.dist) bestKick = item;
    }
  }
  for (const cop of cops) {
    if (!cop.rig || cop.state === 'down') continue;
    const e = evalItem(cop);
    const item = { kind: 'cop', npc: cop, spec: BIKE_SPECS.interceptor, name: cop.name, ...e };
    if (e.dist < 5.7 && Math.abs(e.right) < 3.9 && e.fwd > -3.0 && e.fwd < 4.6) {
      if (!bestKick || e.dist < bestKick.dist) bestKick = item;
    }
  }
  for (const l of looseBikes) {
    if (l.source !== 'kick' || l.age < 0.22 || !l.rig) continue;
    const e = evalItem(l);
    const item = { kind: 'loose', loose: l, spec: l.spec, name: l.fromNpc ? l.fromNpc.name : 'Empty bike', ...e };
    if (P.grabCooldown <= 0 && e.dist < 5.4 && Math.abs(e.right) < 3.5 && e.fwd > -2.5 && e.fwd < 4.6 && Math.abs(P.speed - l.speed) < 15) {
      if (!bestGrab || e.dist < bestGrab.dist) bestGrab = item;
    }
  }
  game.grabCand = bestGrab; game.kickCand = bestKick; game.nearestRider = nearest;
  return { grab: bestGrab, kick: bestKick, nearest };
}

function performGrab() {
  if (game.mode !== 'playing' || game.washTimer > 0) return;
  const c = collectInteractions().grab;
  if (!c) return;
  if (c.kind === 'rider') stealFromRider(c.npc);
  else if (c.kind === 'loose') stealLooseBike(c.loose);
}

function performKick() {
  if (game.mode !== 'playing' || game.washTimer > 0 || player.kickCooldown > 0) return;
  const c = collectInteractions().kick;
  player.kickCooldown = 0.62; player.kickT = 1;
  if (!c) {
    player.kickSide = 1;
    audio.whoosh(); audio.kick(false);
    return;
  }
  player.kickSide = c.right >= 0 ? -1 : 1;
  kickTarget(c);
}


// ---------- Kick / steal / ragdoll / loose bikes ----------
function retireRider(npc, delay) {
  const idx = riders.indexOf(npc);
  if (idx >= 0) riders.splice(idx, 1);
  const wait = delay != null ? delay : (npc.isDon ? 26 : 8 + Math.random() * 7);
  respawns.push({ template: npc.template, at: game.time + wait });
}

function addFeathersAt(x, z, rarity) {
  const rareCols = [[0xfff8ec, 0xfff1dc, 0xffd45a, 0x49d9cc, 0xff9b4e], [0xfff8ec, 0xaef1dd, 0xffd45a, 0x58dcc2, 0xfff1dc], [0xfff8ec, 0x7fd7ff, 0xffe48c, 0x54c4ff, 0xfff1dc], [0xfff8ec, 0xff7dde, 0x54efff, 0xffd45a, 0xbc8cff], [0xfff9e8, 0xffd45a, 0xffb83e, 0x1b191b, 0xfff2c0]];
  const cols = rareCols[clamp(rarity || 0, 0, 4)];
  spawnFeatherBurst({ x, y: 1.42, z }, 26 + (rarity || 0) * 7, cols, { power: 1.0, vx: Math.sin(player.yaw) * 2, vz: Math.cos(player.yaw) * 2, up: 1.05 });
  if ((rarity || 0) >= 3) spawnFeatherBurst({ x, y: 1.6, z }, 16, [0xffd45a, 0xfff2c0, 0xffbe4b], { power: 0.7, up: 1.5, life: 1.1, size: 0.7, grav: -0.4 });
}

function spawnRagdoll(pelCtrl, opts = {}) {
  if (!pelCtrl) return null;
  const group = pelCtrl.group;
  if (group.parent !== scene) scene.attach(group);
  const sign = Math.random() < 0.5 ? -1 : 1;
  const rd = {
    group, vx: opts.vx || 0, vy: opts.vy || 5.2, vz: opts.vz || 0,
    sx: rand(6.5, 2.8) * (Math.random() < 0.5 ? -1 : 1), sy: rand(5, 1.8) * sign, sz: rand(7.2, 2.8) * sign,
    life: 0, bounces: 0, kicked: !!opts.kicked, inWater: false, seed: Math.random() * TAU
  };
  ragdolls.push(rd);
  if (opts.quip) addQuip(group, opts.quip, 2.55);
  const gp = group.position;
  spawnFeatherBurst({ x: gp.x, y: gp.y - 0.2, z: gp.z }, 14, PARTICLE_PALETTE, { power: 0.85, up: 0.85, size: 0.86 });
  return rd;
}

function updateRagdolls(dt) {
  for (let i = ragdolls.length - 1; i >= 0; i--) {
    const rd = ragdolls[i], g = rd.group;
    rd.life += dt;
    if (rd.life > 6.6) { removeRagdoll(i); continue; }
    if (Math.hypot(g.position.x - player.x, g.position.z - player.z) > 190) { removeRagdoll(i); continue; }
    if (rd.inWater) {
      g.position.y -= dt * 0.6;
      g.rotation.z += rd.sz * dt * 0.25;
      if (rd.life > 2.3) { g.position.y = -1.8; }
      continue;
    }
    rd.vy -= 23 * dt;
    let nx = g.position.x + rd.vx * dt, ny = g.position.y + rd.vy * dt, nz = g.position.z + rd.vz * dt;
    nx = clamp(nx, -158, 200); nz = clamp(nz, -155, 810);
    // Only collide with walls when the tumbling bird is still above ground level.
    if (ny < 2.4) {
      const res = world.resolveCircle(nx, nz, 0.38);
      if (res.hit) { nx = res.x; nz = res.z; rd.vx *= -0.34; rd.vz *= -0.34; }
    }
    if (world.surfaceAt(nx, nz) === 'water' && ny < 1.12) {
      rd.inWater = true; rd.vx = 0; rd.vz = 0; rd.vy = 0;
      g.position.set(nx, Math.min(ny, 0.7), nz);
      spawnFeatherBurst({ x: nx, y: 0.2, z: nz }, 34, [0xecffff, 0x7fe4f3, 0xffffff, 0x35bad8, 0xbff5ff], { water: true, power: 1.35, up: 1.35, life: 1.0, size: 1.05 });
      spawnSplashRing(nx, nz); spawnSplashRing(nx + 0.25, nz - 0.12);
      audio.splash();
      addCash(150); game.rep += 35;
      addFloaty('SPLASH! +$150', nx, 1.9, nz, 'aqua');
      if (rd.kicked) toast({ kicker: 'SPLASH BONUS · +$150', title: 'SEA BIRD, MEET SEA', sub: 'Style points: impeccable. Insurance claim: pending.', accent: '#53e5d8', icon: '≈', duration: 3600 });
      noteBankroll();
      continue;
    }
    const floorY = 0.55;
    if (ny < floorY && rd.vy < 0) {
      ny = floorY;
      if (rd.bounces < 2 && Math.abs(rd.vy) > 4.0) {
        rd.vy = -rd.vy * 0.34; rd.bounces++; rd.vx *= 0.56; rd.vz *= 0.56;
        game.shake = Math.max(game.shake, 2.4);
        spawnFeatherBurst({ x: nx, y: 0.15, z: nz }, 5, PARTICLE_PALETTE, { power: 0.5, up: 0.4, size: 0.72 });
      } else {
        rd.vy = 0; rd.vx *= Math.exp(-dt * 6); rd.vz *= Math.exp(-dt * 6);
      }
    }
    g.position.set(nx, ny, nz);
    if (ny > floorY + 0.02 || rd.bounces < 2) {
      g.rotation.x += rd.sx * dt; g.rotation.y += rd.sy * dt; g.rotation.z += rd.sz * dt;
    }
    if (rd.bounces >= 2) { rd.sx *= Math.exp(-dt * 4); rd.sy *= Math.exp(-dt * 4); rd.sz *= Math.exp(-dt * 4); }
  }
}
function removeRagdoll(i) {
  const rd = ragdolls[i]; if (!rd) return;
  if (rd.group.parent) rd.group.parent.remove(rd.group);
  disposeObject(rd.group);
  ragdolls.splice(i, 1);
}

function kickTarget(c) {
  const npc = c.npc, isCop = c.kind === 'cop';
  const rig = npc.rig;
  if (!rig) return;
  const pelCtrl = rig.rider; rig.rider = null;
  let group = null;
  if (pelCtrl) { group = pelCtrl.group; scene.attach(group); }
  const loose = {
    rig, spec: isCop ? BIKE_SPECS.interceptor : npc.spec, x: npc.x, z: npc.z, yaw: npc.yaw, speed: npc.speed * 0.82 + 3.0,
    source: 'kick', fromNpc: npc, fromCop: isCop, age: 0, seed: Math.random() * TAU, lean: 0, hits: 0
  };
  looseBikes.push(loose);
  npc.rig = null;
  if (isCop) { npc.state = 'down'; npc.los = false; npc.respawnAt = game.time + 15; copRespawns.push(npc); }
  else retireRider(npc);
  const sideRight = c.right >= 0 ? 1 : -1;
  const fx = Math.sin(player.yaw), fz = Math.cos(player.yaw), rx = -Math.cos(player.yaw), rz = Math.sin(player.yaw);
  const odx = sideRight * rx + fx * 0.42, odz = sideRight * rz + fz * 0.42;
  const ol = Math.hypot(odx, odz) || 1;
  const power = 4.8 + Math.abs(player.speed) * 0.13;
  const vx = (odx / ol) * power + fx * (2.1 + Math.abs(player.speed) * 0.15);
  const vz = (odz / ol) * power + fz * (2.1 + Math.abs(player.speed) * 0.15);
  if (pelCtrl) spawnRagdoll(pelCtrl, { vx, vz, vy: 7.9 + Math.min(2.2, Math.abs(player.speed) * 0.055), kicked: true, quip: isCop ? 'YOU ARE SO BUSTED!' : npc.quip });
  const cols = isCop ? [0x3edbd0, 0xfff8ec, 0xffd45a, 0x23384a, 0xff5c87] : [0xfff8ec, 0xf2e3d1, 0xffd45a, 0x35d2c4, 0xff7c9c, 0xff9d53];
  spawnFeatherBurst({ x: npc.x, y: 1.4, z: npc.z }, 50, cols, { power: 1.35, vx: fx * 3.2, vz: fz * 3.2, up: 1.18 });
  audio.kick(true); audio.feathers();
  game.shake = Math.max(game.shake, 7.5); game.hitStop = 0.065;
  flashScreen('');
  addFloaty(isCop ? 'COP TIPPED!' : 'KICKED!', npc.x, 2.55, npc.z, 'pink');
  game.kicks++; record.totalKicks++; noteBankroll();
  const gain = isCop ? 1.55 : 0.62 + (npc.spec ? npc.spec.rarity * 0.11 : 0);
  addHeat(gain, isCop ? 'You just kicked a Bay Patrol officer. Bold.' : (npc.isDon ? 'Don Pescado is going to remember that.' : 'A witness saw the whole graceful thing.'));
  if (player.rider) player.rider.squawk();
  contractEvent('kick', { npc, isCop });
  if (isCop) toast({ kicker: 'BAY PATROL ALERT', title: 'OFFICER DOWN — BOLD MOVE', sub: 'That will add a star to your permanent record.', accent: '#ff7b8a', icon: '★', duration: 3300 });
}

function stealFromRider(npc) {
  const oldRig = player.rig, oldCtrl = player.rider, oldSpec = player.spec, oldSpeed = player.speed;
  const targetRig = npc.rig;
  if (!targetRig || !oldRig || !oldCtrl) return;
  const targetCtrl = targetRig.rider; targetRig.rider = null;
  if (targetCtrl) { scene.attach(targetCtrl.group); spawnRagdoll(targetCtrl, { vx: Math.sin(npc.yaw) * npc.speed * 0.55 + Math.sin(player.yaw) * 2.2, vz: Math.cos(npc.yaw) * npc.speed * 0.55 + Math.cos(player.yaw) * 2.2, vy: 4.9, kicked: false, quip: npc.quip }); }
  // The player's bird hops straight onto the stolen bike.
  oldRig.rider = null;
  targetRig.lean.add(oldCtrl.group);
  oldCtrl.group.position.set(0, SEAT_Y, SEAT_Z);
  oldCtrl.group.rotation.set(0, 0, 0);
  targetRig.rider = oldCtrl;
  looseBikes.push({ rig: oldRig, spec: oldSpec, x: player.x, z: player.z, yaw: player.yaw, speed: oldSpeed * 0.55 + 1.0, source: 'swap', fromNpc: null, age: 0, seed: Math.random() * TAU, lean: 0, hits: 0 });
  player.rig = targetRig; player.rider = oldCtrl; player.spec = npc.spec;
  player.x = npc.x; player.z = npc.z; player.yaw = npc.yaw;
  player.speed = clamp(npc.speed, 4.5, npc.spec.topSpeed * 0.95) + 1.5;
  player.boost = Math.min(100, player.boost + 28);
  player.lean = 0; player.pitch = 0; player.steerVisual = 0; player.grabCooldown = 0.65; player.kickCooldown = 0; player.collideCooldown = 0.35; player.invuln = 0.9;
  const spec = npc.spec;
  retireRider(npc); npc.rig = null;
  game.streak = game.streakTimer > 0 ? game.streak + 1 : 1; game.streakTimer = 42;
  const mult = 1 + Math.min(game.streak - 1, 4) * 0.25;
  const payout = Math.round(spec.payout * mult);
  addCash(payout); game.rep += Math.round(payout * 0.32);
  game.stolen++; record.totalStolen++;
  addHeat(0.82 + spec.rarity * 0.23 + (npc.isDon ? 0.75 : 0), npc.isDon ? 'Don Pescado is calling in favors.' : 'Somebody saw you. Somebody always sees you.');
  audio.snatch(spec.rarity); audio.feathers();
  addFeathersAt(npc.x, npc.z, spec.rarity);
  game.shake = Math.max(game.shake, 5.5); game.hitStop = 0.04;
  flashScreen('aqua');
  addFloaty('+$' + fmt(payout), npc.x, 2.45, npc.z, spec.rarity >= 3 ? 'pink' : '');
  toast({ kicker: 'BIKE SNATCHED · +$' + fmt(payout), title: spec.name, sub: npc.name + ' is having a worse afternoon.' + (mult > 1 ? '  Snatch streak ×' + mult.toFixed(2) : ''), accent: RARITY[spec.rarity].css, icon: '»', duration: 4300 });
  if (player.rider) player.rider.squawk();
  contractEvent('steal', { npc, spec, empty: false });
  updateBikeCard(); updateContractHud(); updateRankChip(); updateLiveHud(true); persistSoon();
}

function stealLooseBike(loose) {
  const idx = looseBikes.indexOf(loose); if (idx < 0) return;
  const oldRig = player.rig, oldCtrl = player.rider, oldSpec = player.spec, oldSpeed = player.speed;
  const newRig = loose.rig;
  if (!newRig || !oldRig || !oldCtrl) return;
  looseBikes.splice(idx, 1);
  oldRig.rider = null;
  newRig.lean.add(oldCtrl.group);
  oldCtrl.group.position.set(0, SEAT_Y, SEAT_Z); oldCtrl.group.rotation.set(0, 0, 0);
  newRig.rider = oldCtrl;
  looseBikes.push({ rig: oldRig, spec: oldSpec, x: player.x, z: player.z, yaw: player.yaw, speed: oldSpeed * 0.45, source: 'swap', fromNpc: null, age: 0, seed: Math.random() * TAU, lean: 0, hits: 0 });
  player.rig = newRig; player.rider = oldCtrl; player.spec = loose.spec;
  player.x = loose.x; player.z = loose.z; player.yaw = loose.yaw; player.speed = clamp(loose.speed + 4.6, 4.5, loose.spec.topSpeed);
  player.boost = Math.min(100, player.boost + 20); player.lean = 0; player.pitch = 0; player.steerVisual = 0;
  player.grabCooldown = 0.65; player.kickCooldown = 0; player.collideCooldown = 0.3; player.invuln = 0.8;
  const isCopBike = loose.fromCop || loose.spec.id === 'interceptor';
  const fromNpc = loose.fromNpc;
  game.streak = game.streakTimer > 0 ? game.streak + 1 : 1; game.streakTimer = 42;
  const mult = 1 + Math.min(game.streak - 1, 4) * 0.25;
  const payout = Math.round((isCopBike ? 350 : loose.spec.payout * 0.9) * mult);
  addCash(payout); game.rep += Math.round(payout * 0.3);
  game.stolen++; record.totalStolen++;
  addHeat(isCopBike ? 1.25 : 0.3 + loose.spec.rarity * 0.12, isCopBike ? 'A stolen patrol bike turns heads.' : 'A tidy bit of grand theft bicycle.');
  audio.snatch(Math.max(1, loose.spec.rarity));
  spawnFeatherBurst({ x: player.x, y: 1.4, z: player.z }, 14, PARTICLE_PALETTE, { power: 0.8, up: 0.9, size: 0.8 });
  addFloaty('+$' + fmt(payout), loose.x, 2.2, loose.z, 'aqua');
  toast({ kicker: 'EMPTY BIKE HIJACKED · +$' + fmt(payout), title: loose.spec.name, sub: isCopBike ? 'You are now wanted on a patrol bike. Incredible.' : 'Kick first, hop on second. A classic two-step.', accent: isCopBike ? '#ff7b8a' : RARITY[loose.spec.rarity].css, icon: '⇢', duration: 4200 });
  if (player.rider) player.rider.squawk();
  contractEvent('steal', { npc: fromNpc, spec: loose.spec, empty: true });
  updateBikeCard(); updateContractHud(); updateRankChip(); updateLiveHud(true); persistSoon();
}

function updateLooseBikes(dt) {
  for (let i = looseBikes.length - 1; i >= 0; i--) {
    const l = looseBikes[i];
    if (!l.rig) { looseBikes.splice(i, 1); continue; }
    l.age += dt;
    const r = l.rig.root;
    const nearLoose = Math.hypot(l.x - player.x, l.z - player.z) < 125;
    r.visible = nearLoose;
    if (!nearLoose) { if (l.age > 45 || (l.source === 'swap' && l.age > 26)) { disposeRig(l.rig); l.rig = null; looseBikes.splice(i, 1); } continue; }
    l.speed = Math.max(0, l.speed - (1.7 + (l.speed > 8 ? 1.8 : 0)) * dt);
    if (l.speed > 0.08) {
      const fx = Math.sin(l.yaw), fz = Math.cos(l.yaw);
      let nx = l.x + fx * l.speed * dt, nz = l.z + fz * l.speed * dt;
      const k = keepOnLand(nx, nz, l.x, l.z); nx = k.x; nz = k.z;
      if (k.hit) l.speed *= 0.5;
      if (world.surfaceAt(nx, nz) === 'water' && l.x > 51) {
        spawnSplashRing(nx, nz); disposeRig(l.rig); l.rig = null; looseBikes.splice(i, 1); continue;
      }
      const res = world.resolveCircle(nx, nz, 0.58);
      if (res.hit) { l.speed *= 0.42; l.yaw += (l.seed > Math.PI ? 0.9 : -0.9); l.hits++; }
      l.x = res.x; l.z = res.z;
      l.yaw += Math.sin(l.age * 1.5 + l.seed) * 0.16 * clamp(l.speed / 9, 0, 1) * dt;
    }
    const leanTarget = l.speed < 1.7 ? (l.seed > Math.PI ? 0.45 : -0.45) : Math.sin(l.age * 1.9 + l.seed) * 0.035;
    l.lean = lerp(l.lean, leanTarget, 1 - Math.exp(-dt * 4));
    const surf = world.surfaceAt(l.x, l.z);
    if (r) {
      r.position.set(l.x, baseHeight(surf), l.z);
      r.rotation.y = l.yaw;
      l.rig.lean.rotation.z = l.lean;
      l.rig.lean.rotation.x = 0;
      l.rig.update(dt, { speed: l.speed, steer: 0, pedaling: false, boosting: false, kickT: 0, kickSide: 1, accel: 0 });
    }
    if (l.age > 45 || (l.source === 'swap' && l.age > 26)) { disposeRig(l.rig); l.rig = null; looseBikes.splice(i, 1); }
  }
}

// ---------- Riders movement ----------
function updateRiders(dt) {
  const P = player;
  for (const npc of riders) {
    const r = npc.route;
    let steerVis = 0, diff = 0;
    const pd = Math.hypot(P.x - npc.x, P.z - npc.z);
    let panic = 1;
    if (pd < 11 && P.speed > npc.speed + 1.0) panic = 1.09;
    if (npc.isDon && pd < 16) panic = Math.max(panic, 1.16);
    if (r.type === 'line') {
      npc.speed = approach(npc.speed, npc.cruise * panic, 5 * dt);
      npc.yaw = r.dir > 0 ? 0 : Math.PI;
      npc.x = r.x;
      npc.z += r.dir * npc.speed * dt;
      if (r.dir > 0 && npc.z > 766) npc.z = -137;
      else if (r.dir < 0 && npc.z < -139) npc.z = 766;
    } else {
      const pts = r.points;
      let wp = pts[npc.wp];
      let dx = wp.x - npc.x, dz = wp.z - npc.z, ds = Math.hypot(dx, dz);
      if (ds < 4.2) { npc.wp = (npc.wp + 1) % pts.length; wp = pts[npc.wp]; dx = wp.x - npc.x; dz = wp.z - npc.z; ds = Math.hypot(dx, dz); }
      const desired = Math.atan2(dx, dz);
      diff = wrapAngle(desired - npc.yaw);
      npc.yaw += clamp(diff, -2.3 * dt, 2.3 * dt);
      const slow = Math.abs(diff) > 0.6 ? 0.64 : (Math.abs(diff) > 0.25 ? 0.84 : 1);
      npc.speed = approach(npc.speed, npc.cruise * slow * panic, 5 * dt);
      let nx = npc.x + Math.sin(npc.yaw) * npc.speed * dt, nz = npc.z + Math.cos(npc.yaw) * npc.speed * dt;
      const res = world.resolveCircle(nx, nz, 0.58);
      if (res.hit && npc.speed > 3) { npc.speed *= 0.6; if (Math.random() < 0.05) npc.speed = 5; }
      npc.x = res.x; npc.z = res.z;
      steerVis = clamp(diff * 1.4, -1, 1);
    }
    const rig = npc.rig;
    if (!rig) continue;
    const nearPlayer = Math.hypot(npc.x - P.x, npc.z - P.z) < 155;
    rig.root.visible = nearPlayer;
    if (!nearPlayer) continue;
    const surf = world.surfaceAt(npc.x, npc.z);
    rig.root.position.set(npc.x, baseHeight(surf), npc.z);
    rig.root.rotation.order = 'YXZ';
    rig.root.rotation.y = npc.yaw;
    rig.lean.rotation.z = lerp(rig.lean.rotation.z, -steerVis * 0.25 * clamp(npc.speed / 12, 0, 1), 1 - Math.exp(-dt * 8));
    rig.lean.rotation.x = lerp(rig.lean.rotation.x, 0, 1 - Math.exp(-dt * 7));
    rig.update(dt, { speed: npc.speed, steer: steerVis, pedaling: true, boosting: false, kickT: 0, kickSide: 1, accel: 0 });
    if (npc.isDon && game.contractIndex === 3 && pd < 128) {
      game.sparkleAccum = (game.sparkleAccum || 0) + dt;
      if (game.sparkleAccum > 0.085) {
        game.sparkleAccum = 0;
        spawnFeatherBurst({ x: npc.x + rand(0.85, -0.85), y: 1.45 + Math.random() * 1.4, z: npc.z + rand(0.85, -0.85) }, 1, [0xffd45a, 0xfff2b6, 0xffb844], { power: 0.15, up: 0.42, life: 0.8, size: 0.44, grav: -1.1 });
      }
    }
  }
}

function updateRespawns(dt) {
  for (let i = respawns.length - 1; i >= 0; i--) {
    const r = respawns[i];
    if (game.time < r.at) continue;
    const rt = r.template.route;
    const d = Math.hypot(player.x - rt.x, player.z - rt.z);
    if (d < 30) { r.at = game.time + 3; continue; }
    respawns.splice(i, 1);
    spawnRider(r.template);
  }
}

// ---------- Bay Patrol ----------
function steerChaser(cop, tx, tz, dt, topSpeed, aggressive, distTarget) {
  const dx = tx - cop.x, dz = tz - cop.z, dist = Math.hypot(dx, dz) || 1;
  const desired = Math.atan2(dx, dz);
  const offsets = [0, 0.28, -0.28, 0.55, -0.55, 0.85, -0.85, 1.2, -1.2, 1.65, -1.65, 2.1, -2.1, 2.55, -2.55];
  let chosen = desired + 2.4;
  for (let k = 0; k < offsets.length; k++) {
    const ang = desired + offsets[k];
    const nx = cop.x + Math.sin(ang) * 4.8, nz = cop.z + Math.cos(ang) * 4.8;
    if (nx < WORLD.bounds.minX + 1 || nx > WORLD.bounds.maxXPier - 1 || nz < WORLD.bounds.minZ + 1 || nz > WORLD.bounds.maxZ - 1) continue;
    if (world.surfaceAt(nx, nz) === 'water' && !(Math.abs(nz - WORLD.pier.z) <= WORLD.pier.half && nx >= 22)) continue;
    if (world.lineBlocked(cop.x, cop.z, nx, nz)) continue;
    const rr = world.resolveCircle(nx, nz, 0.82);
    if (Math.hypot(rr.x - nx, rr.z - nz) > 0.26) continue;
    chosen = ang; break;
  }
  const diff = wrapAngle(chosen - cop.yaw);
  const maxTurn = 2.65;
  const turn = clamp(diff, -maxTurn * dt, maxTurn * dt);
  cop.yaw += turn;
  let wanted = topSpeed;
  if (Math.abs(diff) > 0.9) wanted *= 0.62; else if (Math.abs(diff) > 0.45) wanted *= 0.84;
  if (dist < 4.5 && aggressive) wanted *= 0.76;
  const sf = SURF_FACTOR[world.surfaceAt(cop.x, cop.z)] || 1;
  wanted *= Math.max(0.6, sf);
  cop.speed = approach(cop.speed, wanted, (wanted > cop.speed ? 11.5 : 17) * dt);
  let nx = cop.x + Math.sin(cop.yaw) * cop.speed * dt, nz = cop.z + Math.cos(cop.yaw) * cop.speed * dt;
  const k = keepOnLand(nx, nz, cop.x, cop.z); nx = k.x; nz = k.z;
  const res = world.resolveCircle(nx, nz, 0.68);
  if (res.hit) cop.speed *= 0.74;
  cop.x = res.x; cop.z = res.z;
  return { steer: clamp(turn / (maxTurn * dt + 1e-5), -1, 1), diff };
}

function respawnCop(cop) {
  const t = cop.template;
  const rig = createRiderRig(BIKE_SPECS.interceptor, PELICAN_STYLES.pearl);
  scene.add(rig.root); cop.rig = rig;
  let z = clamp(player.z + (t.patrolDir > 0 ? -155 : 155), -132, 760);
  cop.x = t.laneX; cop.z = z; cop.yaw = t.patrolDir > 0 ? 0 : Math.PI; cop.speed = t.cruise;
  cop.state = getStars() > 0 ? 'chase' : 'patrol'; cop.los = false; cop.lastSeenX = player.x; cop.lastSeenZ = player.z; cop.respawnAt = 0;
}

function updateCops(dt) {
  let anyLos = false, nearest = Infinity;
  const stars = getStars();
  for (const cop of cops) {
    if (!cop.rig || cop.state === 'down') {
      if (!cop.rig && cop.respawnAt > 0 && game.time >= cop.respawnAt) respawnCop(cop);
      continue;
    }
    const dx = player.x - cop.x, dz = player.z - cop.z, d = Math.hypot(dx, dz);
    if (stars > 0) {
      if (cop.state !== 'chase' && (d < 225 || stars >= 2)) { cop.state = 'chase'; cop.lastSeenX = player.x; cop.lastSeenZ = player.z; cop.los = false; }
    } else if (cop.state === 'chase') { cop.state = 'patrol'; cop.los = false; }
    let steer = 0, flashing = false;
    if (cop.state === 'chase') {
      const sees = d < 118 && !world.lineBlocked(cop.x, cop.z, player.x, player.z);
      cop.los = sees;
      if (sees) {
        cop.lastSeenX = player.x + Math.sin(player.yaw) * Math.max(0, player.speed) * 0.2;
        cop.lastSeenZ = player.z + Math.cos(player.yaw) * Math.max(0, player.speed) * 0.2;
        anyLos = true;
      }
      nearest = Math.min(nearest, d);
      const search = !sees && Math.hypot(cop.lastSeenX - cop.x, cop.lastSeenZ - cop.z) < 5.5;
      const top = (21.6 + Math.min(5, stars) * 2.05) * (sees ? 1 : (search ? 0.36 : 0.63));
      const r = steerChaser(cop, cop.lastSeenX, cop.lastSeenZ, dt, top, sees, d);
      steer = r.steer; flashing = true;
    } else {
      cop.los = false;
      if (Math.abs(cop.x - cop.laneX) > 1.3) {
        const r = steerChaser(cop, cop.laneX, cop.z + cop.patrolDir * 32, dt, cop.cruise, false, 0);
        steer = r.steer;
      } else {
        cop.x = approach(cop.x, cop.laneX, 3.2 * dt);
        cop.yaw += clamp(wrapAngle((cop.patrolDir > 0 ? 0 : Math.PI) - cop.yaw), -2.6 * dt, 2.6 * dt);
        cop.speed = approach(cop.speed, cop.cruise, 6 * dt);
        cop.z += Math.cos(cop.yaw) * cop.speed * dt;
        if (cop.patrolDir > 0 && cop.z > 772) cop.z = -137;
        if (cop.patrolDir < 0 && cop.z < -139) cop.z = 768;
        const k = keepOnLand(cop.x, cop.z, cop.x, cop.z); cop.x = k.x; cop.z = k.z;
      }
    }
    const nearCop = d < 220;
    cop.rig.root.visible = nearCop;
    if (!nearCop) continue;
    placeCopVisual(cop, dt, steer);
    cop.rig.update(dt, { speed: cop.speed, steer: steer * 0.85, pedaling: true, boosting: flashing && cop.speed > cop.cruise * 1.15, kickT: 0, kickSide: 1, accel: 0 });
    if (cop.rig.siren) {
      const phase = Math.sin(game.rawTime * 19 + (cop.id === 'cop-a' ? 0 : (cop.id === 'cop-b' ? 2.1 : 4.2)));
      if (flashing) {
        cop.rig.siren.redMat.color.setHex(phase > 0 ? 0xff3f5e : 0x571a25);
        cop.rig.siren.blueMat.color.setHex(phase > 0 ? 0x1a3b72 : 0x3f9cff);
      } else {
        cop.rig.siren.redMat.color.setHex(0x52212a);
        cop.rig.siren.blueMat.color.setHex(0x1d3350);
      }
    }
  }
  game.anyCopLos = anyLos; game.nearestChaseDist = nearest;
}

// ---------- Heat, contracts, washing, busting ----------
function addHeat(amount, reason) {
  const before = getStars();
  game.heat = Math.min(5, game.heat + amount);
  game.peakHeat = Math.max(game.peakHeat, game.heat);
  const after = getStars();
  if (after > before) {
    audio.wantedUp();
    if (!isCompactScreen()) toast({ kicker: 'PATROL HEAT', title: '★'.repeat(after) + ' — ' + HEAT_LINES[after], sub: reason || 'The Bay Patrol wants a word.', accent: '#ff7b8a', icon: '★', duration: 3700 });
    for (const cop of cops) {
      if (!cop.rig || cop.state === 'down') continue;
      const d = Math.hypot(player.x - cop.x, player.z - cop.z);
      if (after >= 2 || d < 235) { cop.state = 'chase'; cop.lastSeenX = player.x; cop.lastSeenZ = player.z; }
    }
  }
  updateContractHud(); updateWantedHud();
}

function contractEvent(type, data) {
  const c = currentContract();
  let done = false;
  if (c.type === 'steal' && type === 'steal') done = true;
  else if (c.type === 'kick' && type === 'kick' && data && !data.isCop) done = true;
  else if (c.type === 'stealDon' && type === 'steal' && data && data.npc && data.npc.template && data.npc.template.id === 'don') done = true;
  else if (c.type === 'evade' && type === 'evade' && data && data.stars >= c.goalStars) done = true;
  if (done) completeContract(); else updateContractHud();
}

function completeContract() {
  const c = currentContract();
  const reward = contractReward();
  const beforeRank = rankFor(game.rep);
  addCash(reward);
  game.rep += Math.round(reward * 0.32);
  game.contractsDone++; record.contractsDone++;
  const title = c.title;
  if (c.repeat) game.legendRepeats++;
  else game.contractIndex = Math.min(CONTRACTS.length - 1, game.contractIndex + 1);
  const afterRank = rankFor(game.rep);
  audio.contractComplete();
  flashScreen('');
  const nextLine = c.repeat ? ('Bonus round ' + game.legendRepeats + ' banked — the next reward just grew by $1,000.') : ('Next on the list: ' + currentContract().title + '.');
  bigBanner('VICE LIST CLEARED', title, '+$' + fmt(reward) + '  ·  ' + nextLine, 'gold');
  toast({ kicker: 'VICE LIST CLEARED', title: title, sub: '+$' + fmt(reward) + ' wired to your sunny little bankroll.', accent: '#ffd45c', icon: '★', duration: 4700 });
  if (afterRank.at > beforeRank.at) {
    setTimeout(() => { if (game.mode === 'playing') toast({ kicker: 'RANK UP', title: afterRank.chip, sub: 'Marigold Shores is starting to whisper your name.', accent: '#ffa2c2', icon: '↑', duration: 4200 }); }, 800);
  }
  el['contract-card'].classList.remove('flash'); void el['contract-card'].offsetWidth; el['contract-card'].classList.add('flash');
  updateContractHud(); updateRankChip(); updateBikeCard(); noteBankroll(); persistSoon();
}

function cleanGetaway(method = 'stealth', meta = {}) {
  const stars = getStars();
  if (stars <= 0) return;
  const bonus = method === 'wash' ? 0 : (stars * 180 + 100);
  if (bonus > 0) addCash(bonus);
  game.cleanGetaways++; record.cleanGetaways++;
  const fee = meta.fee || 0;
  game.heat = 0; game.peakHeat = 0; game.evadeTimer = 0; game.bust = 0; game.anyCopLos = false; game.nearestChaseDist = Infinity; game.lastEvadeStars = stars;
  for (const cop of cops) {
    if (!cop.rig || cop.state === 'down') continue;
    cop.state = 'patrol'; cop.los = false;
    if (Math.abs(cop.x - cop.laneX) > 28) {
      cop.x = cop.laneX; cop.z = clamp(player.z + cop.patrolDir * 70, -130, 760); cop.yaw = cop.patrolDir > 0 ? 0 : Math.PI; cop.speed = cop.cruise;
    }
  }
  if (player.wasBoosting) { audio.boost(false); player.wasBoosting = false; }
  audio.evade();
  if (method === 'wash') bigBanner('FRESH PAINT', stars + '★ HEAT WASHED OFF', 'Clean feathers, lighter wallet. Spray & Pray fee −$' + fmt(fee) + '.', 'aqua');
  else bigBanner('CLEAN GETAWAY', stars + '★ HEAT LOST', 'You vanished like a complimentary mint. +$' + fmt(bonus), 'aqua');
  addFloaty(method === 'wash' ? 'CLEAN!' : '+$' + fmt(bonus), player.x, 2.9, player.z, 'aqua');
  toast({ kicker: 'CLEAN GETAWAY', title: stars + '★ HEAT LOST', sub: method === 'wash' ? 'Spray & Pray: fresh paint, clean slate.' : 'You vanished like a complimentary mint.', accent: '#52e3d5', icon: '✓', duration: 3500 });
  updateWantedHud();
  noteBankroll();
  contractEvent('evade', { stars, method });
  persistSoon();
}

function handleWanted(dt) {
  const stars = getStars();
  if (stars === 0) { game.evadeTimer = 0; game.peakHeat = 0; game.bust = Math.max(0, game.bust - 30 * dt); return; }
  if (game.washTimer > 0) { game.bust = Math.max(0, game.bust - 14 * dt); return; }
  if (!game.anyCopLos) game.evadeTimer += dt; else game.evadeTimer = 0;
  const need = evadeNeed(stars);
  if (game.evadeTimer >= need) { cleanGetaway('stealth'); return; }
  let danger = false;
  for (const cop of cops) {
    if (cop.state === 'chase' && cop.rig && cop.los) {
      const d = Math.hypot(player.x - cop.x, player.z - cop.z);
      if (d < 7.6) danger = true;
    }
  }
  if (danger) {
    game.bust = Math.min(100, game.bust + (43 + stars * 3.6 + (game.bust > 0 ? 8 : 0)) * dt);
    game.shake = Math.max(game.shake, 1.8);
  } else game.bust = Math.max(0, game.bust - 25 * dt);
  if (game.bust >= 100) triggerBust();
}

const BUST_QUOTES = [
  'Book ’em, Pearl. And somebody feed that bird.',
  'A pelican with a bicycle obsession. I have seen everything now.',
  'You have the right to remain silent. You do not have the right to one more bell.',
  'Tell it to the judge, sunshine. He cycles too.',
  'You stole the wrong bike, pal. Well — technically every bike was the wrong bike.'
];

function triggerBust() {
  if (game.mode !== 'playing') return;
  const stars = getStars();
  const bail = Math.min(game.cash, Math.max(200, Math.round(game.cash * 0.2 / 10) * 10));
  addCash(-bail);
  game.heat = 0; game.peakHeat = 0; game.evadeTimer = 0; game.bust = 0; game.streak = 0; game.streakTimer = 0;
  game.washTimer = 0; game.washShack = null; el['wash-overlay'].classList.remove('on');
  game.mode = 'busted'; game.runBusts++; record.busts++;
  for (const cop of cops) { cop.state = cop.rig ? 'patrol' : 'down'; cop.los = false; }
  if (player.wasBoosting) { audio.boost(false); player.wasBoosting = false; }
  clearHeldInputs(); audio.setPaused(false); audio.start(); audio.setIntensity(0); audio.bust();
  el['bust-case'].textContent = 'CASE #' + String(Math.floor(1000 + Math.random() * 8999));
  el['bust-quote'].textContent = '“' + BUST_QUOTES[Math.floor(Math.random() * BUST_QUOTES.length)] + '”';
  el['bust-bike'].textContent = player.spec.name;
  el['bust-bail'].textContent = bail > 0 ? '−$' + fmt(bail) : '$0 — lucky bird';
  el['bust-streak'].textContent = 'Reset (' + (stars > 0 ? stars + '★ heat' : 'ice cold') + ')';
  el['bust-cash'].textContent = '$' + fmt(game.cash);
  el['bust-overlay'].classList.remove('hidden');
  appEl.dataset.mode = 'busted';
  game.shake = 0; game.hitStop = 0;
  updateWantedHud(); updateLiveHud(true);
  noteBankroll(); persistSoon();
  setTimeout(() => { try { el['bust-continue-btn'].focus({ preventScroll: true }); } catch (err) {} }, 80);
}

function continueAfterBust() {
  if (game.mode !== 'busted') return;
  el['bust-overlay'].classList.add('hidden'); appEl.dataset.mode = 'playing'; game.mode = 'playing';
  spawnPlayerRig('guava', 'sonny');
  player.x = START.x; player.z = START.z; player.yaw = START.yaw; player.speed = 5.8; player.boost = 100;
  player.boosting = false; player.wasBoosting = false; player.lean = 0; player.pitch = 0; player.steerVisual = 0;
  player.kickT = 0; player.kickCooldown = 0.3; player.grabCooldown = 0.3; player.collideCooldown = 0.3; player.invuln = 1.6;
  game.heat = 0; game.peakHeat = 0; game.evadeTimer = 0; game.bust = 0; game.washTimer = 0; game.washShack = null;
  game.streak = 0; game.streakTimer = 0; game.anyCopLos = false; game.nearestChaseDist = Infinity; game.hitStop = 0; game.shake = 0;
  for (const cop of cops) {
    if (!cop.rig) continue;
    const t = cop.template;
    if (Math.hypot(player.x - cop.x, player.z - cop.z) < 32 || cop.state === 'chase') { cop.x = t.x; cop.z = t.z; cop.yaw = t.yaw; cop.speed = t.cruise; }
    cop.state = 'patrol'; cop.los = false;
  }
  clearHeldInputs(); camSnap = true; lastNow = performance.now();
  audio.setPaused(false); audio.unlock(); audio.start(); audio.setIntensity(0); audio.boost(false);
  updateBikeCard(); updateContractHud(); updateRankChip(); updateWantedHud(); updateLiveHud(true); updateTutorial(true);
  toast({ kicker: 'OUT ON BAIL', title: 'BACK ON THE STREET', sub: 'A shiny new Guava Cruiser and a clean slate. Your Vice List survived.', accent: '#ffd45c', icon: '✓', duration: 4800 });
  noteBankroll(); persistSoon();
}

function startWash(shack) {
  game.washTimer = 1.65; game.washTotal = 1.65; game.washShack = shack;
  player.speed = 0; player.boosting = false; player.boost = Math.min(100, player.boost + 18); player.grabCooldown = 0.4; player.kickCooldown = 0.3;
  audio.boost(false); audio.whoosh();
  el['wash-overlay'].classList.add('on');
  el['wash-title'].textContent = 'FRESH PAINT';
  el['wash-sub'].textContent = 'Scrubbing the heat off your feathers at ' + shack.short + '…';
  clearHeldInputs();
}
function updateWash(dt) {
  if (game.washTimer <= 0) return;
  game.washTimer -= dt;
  if (game.washTimer <= 0) finishWash();
}
function finishWash() {
  const fee = Math.min(game.cash, 150);
  game.washTimer = 0; game.washShack = null; el['wash-overlay'].classList.remove('on');
  if (fee > 0) addCash(-fee);
  audio.splash();
  player.invuln = 1.0; player.collideCooldown = 0.3;
  cleanGetaway('wash', { fee });
}
function updateSprayTrigger(dt) {
  game.shackHint = null; game.nearShack = null;
  if (game.heat <= 0.04) return;
  let best = null, bestD = Infinity;
  for (const s of SPRAY_SHACKS) { const d = Math.hypot(player.x - s.triggerX, player.z - s.triggerZ); if (d < bestD) { bestD = d; best = s; } }
  game.nearShack = best;
  if (best && bestD < 38) game.shackHint = best;
  if (best && game.washTimer <= 0 && bestD <= best.radius && Math.abs(player.speed) < 4.8) startWash(best);
}

function updatePlaying(rawDt) {
  if (game.mode !== 'playing') return;
  let dt = rawDt;
  if (game.hitStop > 0) { game.hitStop -= rawDt; dt = rawDt * 0.07; }
  game.runTime += rawDt;
  if (game.streakTimer > 0) { game.streakTimer -= rawDt; if (game.streakTimer <= 0) game.streak = 0; }
  updatePlayer(dt);
  updateRiders(dt);
  updateLooseBikes(dt);
  updateCops(dt);
  handleWanted(dt);
  if (game.mode !== 'playing') { updateCamera(rawDt, false); return; }
  updateRagdolls(dt);
  updateWash(rawDt);
  updateSprayTrigger(rawDt);
  updateRespawns(dt);
  updateCamera(rawDt, false);
  game.shake *= Math.exp(-rawDt * 7.2);
  updateTutorial(false);
}


// ---------- Camera ----------
const sunDirWorld = new THREE.Vector3(WORLD.sunDir.x, WORLD.sunDir.y, WORLD.sunDir.z).normalize();

function getCameraPose(outPos, outLook) {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const portrait = aspect < 0.82;
  const speedN = clamp(Math.abs(player.speed) / 36, 0, 1.25);
  const boosting = player.boosting ? 1 : 0;
  const back = (portrait ? 8.15 : 6.85) + speedN * (portrait ? 0.8 : 0.9) + boosting * (portrait ? 0.3 : 0.38);
  const right = (portrait ? 3.05 : 3.95) + speedN * 0.25;
  const up = (portrait ? 3.85 : 3.16) + speedN * 0.16;
  const yaw = player.yaw, cs = Math.cos(yaw), sn = Math.sin(yaw);
  // Try a few shoulder positions before giving up and pulling the camera in.
  const cands = [{ r: right, b: back }, { r: right * 0.32, b: back * 0.92 }, { r: -right * 0.65, b: back * 0.86 }, { r: -right * 1.15, b: back * 0.8 }, { r: 0, b: back * 0.62 }];
  let best = null;
  for (let ci = 0; ci < cands.length; ci++) {
    const c = cands[ci];
    const lx = -c.r, lz = -c.b;
    const wx = player.x + lx * cs + lz * sn;
    const wz = player.z - lx * sn + lz * cs;
    if (!world.lineBlocked(player.x, player.z, wx, wz)) { best = { wx, wz, t: 1 }; break; }
    if (ci === 0) {
      let tBest = 0.34;
      for (let i = 8; i >= 5; i--) { const t = i / 10; const sx = player.x + (wx - player.x) * t, sz = player.z + (wz - player.z) * t; if (!world.lineBlocked(player.x, player.z, sx, sz)) { tBest = t; break; } }
      best = { wx, wz, t: tBest };
    }
  }
  if (!best) best = { wx: player.x + 1.1 * sn - 3.5 * cs, wz: player.z - 1.1 * cs - 3.5 * sn, t: 1 };
  const camT = best.t;
  const extraUp = camT < 0.9 ? (0.9 - camT) * 1.7 : 0;
  outPos.set(player.x + (best.wx - player.x) * camT, 1.48 + (up - 1.48) * camT + extraUp, player.z + (best.wz - player.z) * camT);
  const tx = portrait ? 1.85 : 2.5, tz = (portrait ? 7.3 : 8.35) + speedN * 0.65;
  outLook.set(player.x + tx * cs + tz * sn, 1.4 + (portrait ? 0.24 : 0), player.z - tx * sn + tz * cs);
}

function snapCamera() {
  camSnap = true;
  getCameraPose(camPos, camLook);
  if (camera) {
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    camera.fov = aspect < 0.82 ? 68 : (aspect < 1.25 ? 62 : 57);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }
}

function updateCamera(dt) {
  getCameraPose(camDesired, camDesiredLook);
  if (camSnap) { camPos.copy(camDesired); camLook.copy(camDesiredLook); camSnap = false; }
  const k = 1 - Math.exp(-dt * 7.0), kl = 1 - Math.exp(-dt * 9.2);
  camPos.lerp(camDesired, k); camLook.lerp(camDesiredLook, kl);
  const sh = game.shake;
  const ox = Math.sin(game.rawTime * 97 + 1) * sh * 0.05, oy = Math.cos(game.rawTime * 83) * sh * 0.055, oz = Math.sin(game.rawTime * 71) * sh * 0.04;
  camera.position.set(camPos.x + ox, Math.max(0.7, camPos.y + oy), camPos.z + oz);
  camera.lookAt(camLook.x + ox * 0.35, camLook.y + oy * 0.35, camLook.z);
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const baseFov = aspect < 0.82 ? 68 : (aspect < 1.25 ? 62 : 57);
  const speedN = clamp(Math.abs(player.speed) / 36, 0, 1.3);
  const targetFov = baseFov + speedN * 4.0 + (player.boosting ? 5.0 : 0);
  camera.fov = lerp(camera.fov, targetFov, 1 - Math.exp(-dt * 4.2));
  camera.updateProjectionMatrix();
  // Keep the long golden-hour shadows following the hero.
  sunLight.position.set(player.x + 58, 82, player.z - 26);
  sunLight.target.position.set(player.x, 0, player.z + 6);
  sunLight.target.updateMatrixWorld();
  fillLight.position.set(player.x - 30, 25, player.z + 18);
}

// ---------- UI state helpers ----------
const hudCache = {};
function setText(idOrNode, text, key) {
  const node = typeof idOrNode === 'string' ? el[idOrNode] : idOrNode;
  if (!node) return;
  const k = key || node.id;
  if (hudCache[k] !== text) { node.textContent = text; hudCache[k] = text; }
}
function clearHudCache() { for (const k of Object.keys(hudCache)) delete hudCache[k]; }

function clearWorldUi() {
  for (const q of quips) if (q.el && q.el.parentNode) q.el.parentNode.removeChild(q.el);
  quips = [];
  for (const f of floaties) if (f.el && f.el.parentNode) f.el.parentNode.removeChild(f.el);
  floaties = [];
  for (const L of labels.values()) if (L.el && L.el.parentNode) L.el.parentNode.removeChild(L.el);
  labels.clear(); labelToken++;
  while (el['toast-stack'].firstChild) el['toast-stack'].removeChild(el['toast-stack'].firstChild);
  clearTimeout(game.bannerTimer);
  el['big-banner'].className = 'big-banner hidden';
  el['context-hint'].classList.add('hidden');
  el['wanted-panel'].classList.add('hidden');
  el['bust-meter'].classList.add('hidden');
  el['streak-chip'].classList.add('hidden');
  el['bust-overlay'].classList.add('hidden');
  el['pause-overlay'].classList.add('hidden');
  el['wash-overlay'].classList.remove('on');
  el['tutorial-strip'].classList.remove('fade');
  if (el['big-banner'].classList.contains('out')) el['big-banner'].classList.remove('out');
}

// ---------- HUD updating ----------
function updateRankChip() {
  const r = rankFor(game.rep);
  setText(el['rank-chip'], r.chip, 'rank-chip');
  setText(el['pause-rank'], r.name, 'pause-rank');
}
function updateBikeCard() {
  const spec = player.spec, rar = RARITY[spec.rarity];
  el['bike-card'].className = 'bike-card rarity-' + spec.rarity;
  el['bike-rarity'].textContent = rar.name;
  el['bike-rarity'].style.color = rar.css;
  el['bike-rarity'].style.borderColor = rar.css + '99';
  el['bike-rarity'].style.background = rar.css + '1c';
  el['bike-name'].textContent = spec.name;
  el['bike-blurb'].textContent = spec.blurb;
  el['stat-speed-val'].textContent = String(Math.round(spec.topSpeed * 3.6));
  el['stat-accel-val'].textContent = spec.accel.toFixed(1);
  el['stat-grip-val'].textContent = spec.handling.toFixed(2);
  el['stat-speed-fill'].style.width = clamp(spec.topSpeed / 40 * 100, 12, 100) + '%';
  el['stat-accel-fill'].style.width = clamp(spec.accel / 17 * 100, 12, 100) + '%';
  el['stat-grip-fill'].style.width = clamp(spec.handling / 1.25 * 100, 22, 100) + '%';
}

function updateContractHud(force = false) {
  const c = currentContract();
  const reward = contractReward();
  const idx = game.contractIndex;
  const num = c.repeat ? ('BONUS ' + String(game.legendRepeats + 1).padStart(2, '0')) : ('0' + (idx + 1) + ' / 04');
  setText(el['contract-num'], num, 'contract-num');
  setText(el['contract-reward'], '$' + fmt(reward), 'contract-reward');
  setText(el['contract-title'], c.title, 'contract-title');
  setText(el['contract-desc'], c.desc, 'contract-desc');
  setText(el['contract-hint'], c.hint, 'contract-hint');
  let pct = 100;
  if (c.type === 'evade') pct = clamp(game.peakHeat / c.goalStars * 100, 0, 100);
  else pct = 0;
  if (hudCache.contractPct !== pct) { el['contract-bar'].style.width = pct + '%'; hudCache.contractPct = pct; }
}

function updateWantedHud() {
  const stars = getStars();
  if (stars <= 0 || game.heat <= 0.04) {
    el['wanted-panel'].classList.add('hidden');
    el['bust-meter'].classList.add('hidden');
    return;
  }
  el['wanted-panel'].classList.remove('hidden');
  let html = '';
  for (let i = 1; i <= 5; i++) html += '<i class="' + (i <= stars ? 'on' : '') + '"></i>';
  if (hudCache.starsHtml !== html) { el['wanted-stars'].innerHTML = html; hudCache.starsHtml = html; }
  const need = evadeNeed(stars);
  const hiding = game.evadeTimer > 0.001 && !game.anyCopLos;
  const isEvading = hiding || (!game.anyCopLos && game.washTimer <= 0);
  el['wanted-panel'].classList.toggle('evading', isEvading);
  let status, timer;
  if (game.washTimer > 0) { status = 'FRESH PAINT IN PROGRESS'; timer = Math.max(0, game.washTimer).toFixed(1) + 's'; }
  else if (hiding) { status = 'LOSING THEM — STAY HIDDEN'; timer = Math.max(0, need - game.evadeTimer).toFixed(1) + 's'; }
  else if (game.anyCopLos) { status = 'SEEN — BREAK LINE OF SIGHT'; timer = isFinite(game.nearestChaseDist) ? Math.round(game.nearestChaseDist) + 'm' : ''; }
  else { status = 'SHAKE THE PATROL'; timer = ''; }
  setText(el['wanted-status'], status, 'wanted-status');
  setText(el['wanted-timer'], timer, 'wanted-timer');
  const heatPct = clamp(game.heat / 5 * 100, 0, 100).toFixed(1) + '%';
  if (hudCache.heatPct !== heatPct) { el['heat-fill'].style.width = heatPct; hudCache.heatPct = heatPct; }
  if (game.bust > 0.8) {
    el['bust-meter'].classList.remove('hidden');
    const bp = clamp(game.bust, 0, 100);
    if (hudCache.bustPct !== bp) { el['bust-fill'].style.width = bp + '%'; el['bust-pct'].textContent = Math.round(bp) + '%'; hudCache.bustPct = bp; }
  } else el['bust-meter'].classList.add('hidden');
}

function updateLiveHud(force = false) {
  if (force) clearHudCache();
  const cash = fmt(game.cash);
  if (hudCache.cash !== cash) {
    const old = hudCache.cash;
    el['cash-value'].textContent = cash; hudCache.cash = cash;
    if (old !== undefined && game.cash > Number(String(old).replace(/,/g, ''))) {
      const box = el['cash-value'].closest('.cash-box');
      if (box) { box.classList.remove('bump'); void box.offsetWidth; box.classList.add('bump'); }
    }
  }
  updateRankChip(); updateBikeCard();
  const kmh = Math.round(Math.abs(player.speed) * 3.6);
  if (hudCache.kmh !== kmh) {
    el['speed-value'].textContent = String(kmh); hudCache.kmh = kmh;
    const off = (320.44 * (1 - clamp(kmh / 150, 0, 1))).toFixed(1);
    el['speed-ring'].style.strokeDashoffset = off;
  }
  el['speed-ring'].style.stroke = player.boosting ? '#4ce3d5' : (kmh > 125 ? '#ff8b6b' : '#ffd45c');
  const boost = clamp(player.boost, 0, 100).toFixed(1) + '%';
  if (hudCache.boost !== boost) { el['boost-fill'].style.width = boost; hudCache.boost = boost; }
  el['speedo'].querySelector('.speedo-main').classList.toggle('boosting', player.boosting);
  el['speedo'].querySelector('.boost-box').classList.toggle('active', player.boosting);
  const showStreak = game.streak >= 2 && game.streakTimer > 0;
  const shouldShow = showStreak && !game.tutorialHidden ? showStreak : showStreak;
  if (hudCache.streakShow !== shouldShow) { el['streak-chip'].classList.toggle('hidden', !shouldShow); hudCache.streakShow = shouldShow; }
  if (showStreak) setText(el['streak-mult'], '×' + (1 + Math.min(game.streak - 1, 4) * 0.25).toFixed(2), 'streak-mult');
  updateWantedHud();
  if (game.mode === 'playing') {
    // Speed-lines are a seasoning, not a meal.
    const sl = clamp((Math.abs(player.speed) / player.spec.topSpeed - 0.82) * 0.42 + (player.boosting ? 0.54 : 0), 0, 0.8);
    const slStr = sl.toFixed(2);
    if (hudCache.speedLines !== slStr) { el['speed-lines'].style.opacity = slStr; hudCache.speedLines = slStr; }
    const sv = getStars() > 0 && (game.anyCopLos || game.nearestChaseDist < 70) ? clamp(0.26 + (game.bust / 100) * 0.45, 0, 0.7) : 0;
    const svStr = sv.toFixed(2);
    if (hudCache.siren !== svStr) { el['siren-vignette'].style.opacity = svStr; hudCache.siren = svStr; }
  }
}

function updateTutorial(force) {
  if (game.tutorialHidden) return;
  if (force) { el['tutorial-strip'].classList.remove('fade'); return; }
  if (game.runTime > 34 || game.stolen > 0 || game.kicks > 0 || game.heat > 0.1) {
    game.tutorialHidden = true;
    el['tutorial-strip'].classList.add('fade');
  }
}

// ---------- World labels, quips and floats ----------
function getLabel(key) {
  let L = labels.get(key);
  if (!L) {
    const wrap = document.createElement('div'); wrap.className = 'world-label';
    const tag = document.createElement('div'); tag.className = 'npc-tag';
    const pin = document.createElement('div'); pin.className = 'tag-pin';
    wrap.appendChild(tag); wrap.appendChild(pin);
    el['world-labels'].appendChild(wrap);
    L = { el: wrap, tag, pin, content: '', classes: '', rarity: '', token: 0 };
    labels.set(key, L);
  }
  return L;
}

function setLabel(key, html, classes, rarityCss, screen, token) {
  const L = getLabel(key);
  L.token = token;
  if (!screen) { if (L.el.style.display !== 'none') L.el.style.display = 'none'; return; }
  if (L.content !== html) { L.tag.innerHTML = html; L.content = html; }
  if (L.classes !== classes) { L.tag.className = classes; L.classes = classes; }
  if (L.rarity !== rarityCss) { L.tag.style.setProperty('--rarity', rarityCss); L.pin.style.borderTopColor = rarityCss; L.rarity = rarityCss; }
  if (L.el.style.display === 'none') L.el.style.display = 'flex';
  L.el.style.transform = 'translate(' + Math.round(screen.x) + 'px,' + Math.round(screen.y) + 'px) translate(-50%,-100%)';
}

function projectLabelPoint(x, y, z, clampEdge) {
  const v = new THREE.Vector3(x, y, z).project(camera);
  if (v.z > 1 || v.z < -1) return null;
  let nx = v.x, ny = v.y;
  if (clampEdge) {
    const narrow = window.innerWidth <= 720;
    nx = clamp(nx, narrow ? -0.58 : -0.86, narrow ? 0.58 : 0.86); ny = clamp(ny, -0.62, 0.78);
  } else if (nx < -1.07 || nx > 1.07 || ny < -1.07 || ny > 1.08) return null;
  return { x: (nx * 0.5 + 0.5) * window.innerWidth, y: (-ny * 0.5 + 0.5) * window.innerHeight };
}

function setContextHint(show, key, text, sub, cls) {
  const hint = el['context-hint'];
  if (hudCache.ctxShow !== show) { hint.classList.toggle('hidden', !show); hudCache.ctxShow = show; }
  if (!show) return;
  setText(el['context-key'], key, 'context-key');
  setText(el['context-text'], text, 'context-text');
  setText(el['context-sub'], sub || '', 'context-sub');
  const cc = 'context-hint ' + (cls || '');
  if (hudCache.ctxClass !== cc) { hint.className = cc + (show ? '' : ' hidden'); hudCache.ctxClass = cc; }
}

function updateOverlayLayer(dt) {
  if (game.mode === 'playing') {
    const inter = collectInteractions();
    const touch = document.body.classList.contains('touch-on');
    const grab = inter.grab, kick = inter.kick;
    // Context strip.
    if (grab) {
      const loose = grab.kind === 'loose';
      setContextHint(true, 'E', loose ? 'HOP ON — EMPTY BIKE' : 'GRAB BIKE', grab.spec.name, loose ? 'aqua' : '');
    } else if (kick) {
      setContextHint(true, 'SHIFT', kick.kind === 'cop' ? 'KICK BAY PATROL' : 'KICK RIDER', kick.name, 'danger');
    } else if (game.shackHint && game.washTimer <= 0 && getStars() > 0) {
      const d = Math.round(Math.hypot(player.x - game.shackHint.triggerX, player.z - game.shackHint.triggerZ));
      setContextHint(true, 'WASH', 'SPRAY & PRAY — ROLL IN SLOW', d + 'm · under 17 km/h', 'aqua');
    } else setContextHint(false, '', '', '', '');
    el['btn-grab'].classList.toggle('ready', !!grab);
    const kickBtn = document.querySelector('#touch-controls [data-action="kick"]');
    if (kickBtn) kickBtn.classList.toggle('ready', !!kick);

    labelToken++;
    const token = labelToken;
    const flags = new Map();
    const flag = (key, init) => {
      let f = flags.get(key);
      if (!f) { f = { npc: null, loose: null, shack: null, grab: false, kick: false, donTarget: false, cop: false }; flags.set(key, f); }
      if (init) Object.assign(f, init);
      return f;
    };
    if (inter.nearest && inter.nearest.dist < 62) flag('r-' + inter.nearest.npc.id, { npc: inter.nearest.npc });
    if (grab && grab.kind === 'rider') flag('r-' + grab.npc.id, { npc: grab.npc, grab: true });
    if (kick && kick.kind === 'rider') flag('r-' + kick.npc.id, { npc: kick.npc, kick: true });
    if (kick && kick.kind === 'cop') flag('c-' + kick.npc.id, { npc: kick.npc, kick: true, cop: true });
    if (grab && grab.kind === 'loose') flag('l-' + grab.loose.seed, { loose: grab.loose, grab: true });
    for (const l of looseBikes) {
      if (l.source !== 'kick' || l.age > 40) continue;
      if (Math.hypot(l.x - player.x, l.z - player.z) < 34) flag('l-' + l.seed, { loose: l });
    }
    let don = null;
    if (game.contractIndex === 3) don = riders.find((r) => r.isDon && r.rig);
    if (don) flag('r-' + don.id, { npc: don, donTarget: true });
    if (getStars() > 0 && game.washTimer <= 0) {
      for (const sh of SPRAY_SHACKS) {
        const ds = Math.hypot(player.x - sh.triggerX, player.z - sh.triggerZ);
        if (ds < 105 || sh === game.nearShack) flag('s-' + sh.id, { shack: sh });
      }
    }
    for (const [key, f] of flags) {
      if (f.npc) {
        const npc = f.npc;
        const dist = Math.hypot(npc.x - player.x, npc.z - player.z);
        const yBase = baseHeight(world.surfaceAt(npc.x, npc.z));
        const edgeWanted = f.donTarget;
        const scr = projectLabelPoint(npc.x, yBase + (f.cop ? 3.2 : 3.28) + (f.donTarget ? 0.15 : 0), npc.z, edgeWanted);
        if (!scr) { setLabel(key, '', '', '', null, token); continue; }
        const rarityCss = f.cop ? '#ff9aa5' : RARITY[npc.spec.rarity].css;
        const top = f.donTarget ? 'BIG ONE' : (f.cop ? 'BAY PATROL' : RARITY[npc.spec.rarity].name);
        let html = '<div class="tag-top"><span>' + top + '</span><span>' + Math.round(dist) + 'm</span></div><b>' + esc(npc.spec.name) + '</b><em>' + esc(npc.name) + '</em>';
        if (f.grab && f.kick) html += '<div class="tag-prompt"><kbd>E</kbd> GRAB · <kbd>SHIFT</kbd> KICK</div>';
        else if (f.grab) html += '<div class="tag-prompt"><kbd>E</kbd> GRAB</div>';
        else if (f.kick) html += '<div class="tag-prompt"><kbd>SHIFT</kbd> KICK</div>';
        const cls = 'npc-tag' + ((f.grab || f.kick) ? ' in-range' : '') + (f.donTarget ? ' don' : '') + (f.cop ? ' alert' : '');
        setLabel(key, html, cls, rarityCss, scr, token);
      } else if (f.loose) {
        const l = f.loose, dist = Math.hypot(l.x - player.x, l.z - player.z);
        const scr = projectLabelPoint(l.x, baseHeight(world.surfaceAt(l.x, l.z)) + 2.15, l.z, false);
        if (!scr) { setLabel(key, '', '', '', null, token); continue; }
        let html = '<div class="tag-top"><span>EMPTY BIKE</span><span>' + Math.round(dist) + 'm</span></div><b>' + esc(l.spec.name) + '</b><em>' + (l.fromCop ? 'Bay Patrol issue' : 'Still rolling. Hop on.') + '</em>';
        if (f.grab) html += '<div class="tag-prompt"><kbd>E</kbd> GRAB IT</div>';
        setLabel(key, html, 'npc-tag loose' + (f.grab ? ' in-range' : ''), RARITY[l.spec.rarity].css, scr, token);
      } else if (f.shack) {
        const sh = f.shack, dist = Math.hypot(player.x - sh.triggerX, player.z - sh.triggerZ);
        const scr = projectLabelPoint(sh.maxX + 0.8, 6.75, sh.triggerZ, true);
        if (!scr) { setLabel(key, '', '', '', null, token); continue; }
        let html = '<div class="tag-top"><span>SPRAY &amp; PRAY</span><span>' + Math.round(dist) + 'm</span></div><b>' + esc(sh.short) + '</b><em>' + (dist <= sh.radius ? 'SLOW DOWN IN THE BAY' : 'FRESH PAINT · LOST HEAT') + '</em>';
        setLabel(key, html, 'npc-tag shack-tag', '#5be5d7', scr, token);
      }
    }
    for (const L of labels.values()) { if (L.token !== token) { if (L.el.style.display !== 'none') L.el.style.display = 'none'; } }
  } else {
    for (const L of labels.values()) { if (L.el.style.display !== 'none') L.el.style.display = 'none'; }
  }

  // Quips and floating score pops.
  for (let i = quips.length - 1; i >= 0; i--) {
    const q = quips[i]; q.life -= dt;
    if (q.life <= 0) { q.el.remove(); quips.splice(i, 1); continue; }
    const a = q.anchor;
    const px = a.isObject3D ? a.position.x : a.x, py = (a.isObject3D ? a.position.y + 1.65 : a.y), pz = a.isObject3D ? a.position.z : a.z;
    const s = projectPoint(px, py + (1 - q.life / q.maxLife) * 0.25, pz);
    if (s.visible && s.z < 1) { q.el.style.display = ''; q.el.style.transform = 'translate(' + Math.round(s.x) + 'px,' + Math.round(s.y) + 'px) translate(-50%,-100%)'; }
    else q.el.style.display = 'none';
  }
  for (let i = floaties.length - 1; i >= 0; i--) {
    const f = floaties[i]; f.life -= dt;
    if (f.life <= 0) { f.el.remove(); floaties.splice(i, 1); continue; }
    const k = 1 - f.life / f.maxLife;
    const s = projectPoint(f.pos.x, f.pos.y + k * 2.1, f.pos.z);
    if (s.visible && s.z < 1) { f.el.style.display = ''; f.el.style.transform = 'translate(' + Math.round(s.x) + 'px,' + Math.round(s.y) + 'px) translate(-50%,-50%)'; }
    else f.el.style.display = 'none';
  }
}

// ---------- Minimap & district ----------
const mapCanvas = el.minimap;
const mapCtx = mapCanvas.getContext('2d');
const mapNorthEl = document.querySelector('.map-north');
function mapPos(wx, wz) {
  const dx = wx - player.x, dz = wz - player.z, cs = Math.cos(player.yaw), sn = Math.sin(player.yaw), sc = 1.28;
  return { x: 180 + (-cs * dx + sn * dz) * sc, y: 180 + (-sn * dx - cs * dz) * sc };
}
function districtAt(x, z) {
  if (x >= 22 && x <= WORLD.pier.x1 && Math.abs(z - WORLD.pier.z) <= WORLD.pier.half + 1) return 'PIER 9';
  if (x > 18.7) return 'MARIGOLD BEACH';
  if (x < -14.2) {
    if (x >= -80 && x <= -48 && z >= 248 && z <= 402) return 'FLAMINGO PARK';
    if (x > -38 && x < -17 && z >= 430 && z <= 558) return 'CASA PESCADO';
    if (z > 580) return 'UPTOWN';
    if (z > 400) return 'MIDTOWN';
    if (x < -92) return 'THE BACKSTREETS';
    return 'CORAL COURT';
  }
  return 'OCEAN DRIVE';
}
function updateDistrict() {
  const d = districtAt(player.x, player.z);
  if (d !== game.lastDistrict) {
    game.lastDistrict = d; el['district-name'].textContent = d;
    if (!hudCache.district) hudCache.district = true; else if (game.mode === 'playing') {
      // Small location pulse on the chip is enough; avoid toast spam for every street corner.
      const chip = el['district-chip']; chip.style.transform = 'scale(1.05)'; setTimeout(() => { chip.style.transform = ''; }, 180);
    }
  }
}
function drawMapArrow(wx, wz, color, glyph) {
  const m = mapPos(wx, wz); let dx = m.x - 180, dy = m.y - 180; const d = Math.hypot(dx, dy);
  if (d < 150) return;
  dx /= d; dy /= d;
  const x = 180 + dx * 148, y = 180 + dy * 148;
  mapCtx.save(); mapCtx.translate(x, y); mapCtx.rotate(Math.atan2(dy, dx));
  mapCtx.fillStyle = color; mapCtx.strokeStyle = '#10253a'; mapCtx.lineWidth = 4;
  mapCtx.beginPath(); mapCtx.moveTo(12, 0); mapCtx.lineTo(-8, -8); mapCtx.lineTo(-4, 0); mapCtx.lineTo(-8, 8); mapCtx.closePath(); mapCtx.fill(); mapCtx.stroke();
  mapCtx.restore();
  if (glyph) { mapCtx.fillStyle = '#10253a'; mapCtx.font = '900 10px Arial'; mapCtx.textAlign = 'center'; mapCtx.textBaseline = 'middle'; }
}
function drawMinimap() {
  const g = mapCtx, S = 360, C = 180, R = 167, sc = 1.28;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, S, S);
  g.save(); g.beginPath(); g.arc(C, C, R, 0, TAU); g.clip();
  g.fillStyle = '#1a8099'; g.fillRect(0, 0, S, S);
  const cs = Math.cos(player.yaw), sn = Math.sin(player.yaw);
  const a = -cs * sc, b = -sn * sc, c = sn * sc, d = -cs * sc;
  g.save();
  g.transform(a, b, c, d, C - (a * player.x + c * player.z), C - (b * player.x + d * player.z));
  // City base, sea, sand, park, streets.
  g.fillStyle = '#9b8d82'; g.fillRect(-178, -180, 234, 1060);
  g.fillStyle = '#efd6a7'; g.fillRect(18.7, -180, 32.8, 1040);
  g.fillStyle = '#f4ddbd'; g.fillRect(14.2, -180, 4.5, 1040);
  g.fillStyle = '#197f9c'; g.fillRect(51.5, -180, 420, 1040);
  g.fillStyle = '#5ec77b'; g.fillRect(-80, 248, 32, 154);
  g.fillStyle = '#405a72'; g.fillRect(-170, -180, 155.8, 1010);
  for (const cz of WORLD.crossZ) g.fillRect(-170, cz - 6.2, 155.8, 12.4);
  for (const sx of WORLD.innerX) g.fillRect(sx - 5.2, -180, 10.4, 1010);
  g.fillRect(-14.25, -180, 28.5, 1010);
  g.fillStyle = '#bd5f6b'; g.fillRect(10.45, -180, 2.45, 1010);
  g.fillStyle = '#b68c5e'; g.fillRect(22, WORLD.pier.z - WORLD.pier.half, 164, WORLD.pier.half * 2);
  g.strokeStyle = 'rgba(255,242,214,.3)'; g.lineWidth = 0.5; g.strokeRect(22, WORLD.pier.z - WORLD.pier.half, 164, WORLD.pier.half * 2);
  // Main boulevard lane lines.
  g.strokeStyle = 'rgba(255,211,96,.86)'; g.lineWidth = 0.55;
  g.beginPath(); g.moveTo(-0.45, -150); g.lineTo(-0.45, 800); g.moveTo(0.45, -150); g.lineTo(0.45, 800); g.stroke();
  g.strokeStyle = 'rgba(240,230,211,.38)'; g.lineWidth = 0.35;
  for (const lx of [-7, 7]) { g.setLineDash([3.5, 4.2]); g.beginPath(); g.moveTo(lx, -150); g.lineTo(lx, 800); g.stroke(); }
  g.setLineDash([]);
  // Building footprints.
  g.fillStyle = 'rgba(30,42,62,.68)'; g.strokeStyle = 'rgba(255,242,218,.16)'; g.lineWidth = 0.35;
  for (const col of world.colliders) { if (col.h >= 10) { g.fillRect(col.minX, col.minZ, col.maxX - col.minX, col.maxZ - col.minZ); g.strokeRect(col.minX, col.minZ, col.maxX - col.minX, col.maxZ - col.minZ); } }
  // Fountain ring and park paths.
  g.fillStyle = 'rgba(241,222,194,.72)'; g.fillRect(-80, 323.9, 32, 2.2); g.fillRect(-65, 248, 2, 154);
  g.fillStyle = '#ff7fa0'; g.beginPath(); g.arc(-64, 325, 2.6, 0, TAU); g.fill();
  g.restore();

  // Icons drawn upright in screen space.
  const stars = getStars();
  // Shacks.
  for (const sh of SPRAY_SHACKS) {
    const m = mapPos(sh.triggerX, sh.triggerZ), dist = Math.hypot(m.x - C, m.y - C);
    const near = Math.hypot(player.x - sh.triggerX, player.z - sh.triggerZ) < 75;
    if (dist < R - 8) {
      if (stars > 0) { const pulse = 8.5 + Math.sin(game.rawTime * 5) * 2.3; g.beginPath(); g.arc(m.x, m.y, pulse + 3, 0, TAU); g.strokeStyle = 'rgba(88,236,223,.65)'; g.lineWidth = 2.5; g.stroke(); }
      g.beginPath(); g.arc(m.x, m.y, 9, 0, TAU); g.fillStyle = stars > 0 ? '#ffd45c' : 'rgba(255,212,92,.7)'; g.fill(); g.strokeStyle = '#12283e'; g.lineWidth = 2.5; g.stroke();
      g.fillStyle = '#142a40'; g.font = '900 11px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('S', m.x, m.y + 0.5);
    } else if (stars > 0 && near) drawMapArrow(sh.triggerX, sh.triggerZ, '#48e4d6', 'S');
    else if (stars > 0 && sh === game.nearShack) drawMapArrow(sh.triggerX, sh.triggerZ, '#48e4d6', 'S');
  }
  // Loose rolling bikes.
  for (const l of looseBikes) {
    if (l.source !== 'kick') continue;
    const m = mapPos(l.x, l.z); if (Math.hypot(m.x - C, m.y - C) > R - 10) continue;
    g.save(); g.translate(m.x, m.y); g.rotate(Math.PI / 4); g.fillStyle = '#fff2d8'; g.strokeStyle = '#1a354b'; g.lineWidth = 2.5; g.fillRect(-5, -5, 10, 10); g.strokeRect(-5, -5, 10, 10); g.restore();
  }
  // Patrol riders.
  for (const cop of cops) {
    if (!cop.rig || cop.state === 'down') continue;
    const m = mapPos(cop.x, cop.z); if (Math.hypot(m.x - C, m.y - C) > R - 10) continue;
    const flash = Math.sin(game.rawTime * 16) > 0;
    g.beginPath(); g.arc(m.x, m.y, 7, 0, TAU); g.fillStyle = flash ? '#ff4c70' : '#399bff'; g.fill(); g.strokeStyle = '#fff5df'; g.lineWidth = 2.2; g.stroke();
    if (cop.state === 'chase') { g.beginPath(); g.arc(m.x, m.y, 11, 0, TAU); g.strokeStyle = flash ? 'rgba(255,76,112,.55)' : 'rgba(57,155,255,.55)'; g.lineWidth = 2; g.stroke(); }
  }
  // Civilian riders.
  for (const npc of riders) {
    if (!npc.rig) continue;
    const m = mapPos(npc.x, npc.z), dm = Math.hypot(m.x - C, m.y - C);
    if (dm > R - 10) continue;
    const isTarget = npc.isDon && game.contractIndex === 3;
    if (isTarget) {
      g.save(); g.translate(m.x, m.y); g.rotate(Math.PI / 4);
      g.fillStyle = '#ffd45a'; g.strokeStyle = '#12283e'; g.lineWidth = 3; g.fillRect(-7, -7, 14, 14); g.strokeRect(-7, -7, 14, 14); g.restore();
      g.fillStyle = '#12283e'; g.font = '900 9px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('D', m.x, m.y + 0.5);
    } else {
      g.beginPath(); g.arc(m.x, m.y, npc.spec.rarity >= 3 ? 7 : (npc.spec.rarity >= 2 ? 6 : 5), 0, TAU);
      g.fillStyle = RARITY[npc.spec.rarity].css; g.fill(); g.strokeStyle = '#11263b'; g.lineWidth = 2.2; g.stroke();
    }
  }
  // Big One off-map arrow.
  if (game.contractIndex === 3) {
    const don = riders.find((r) => r.isDon);
    if (don) drawMapArrow(don.x, don.z, '#ffd45a', 'D');
  }
  // Player arrow at dead centre, always pointing up.
  g.save(); g.translate(C, C);
  g.beginPath(); g.arc(0, 0, 15, 0, TAU); g.fillStyle = 'rgba(255,106,142,.18)'; g.fill();
  g.beginPath(); g.moveTo(0, -13); g.lineTo(10, 10); g.lineTo(0, 5); g.lineTo(-10, 10); g.closePath();
  g.fillStyle = '#ff6b8e'; g.fill(); g.strokeStyle = '#fff5df'; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke();
  g.restore();
  g.restore();
  // Tiny inner rim sheen.
  g.beginPath(); g.arc(C, C, R - 2, 0, TAU); g.strokeStyle = 'rgba(7,22,39,.55)'; g.lineWidth = 5; g.stroke();
}
function updateMinimap(dt) {
  game.mapAccum += dt; game.districtAccum += dt;
  if (game.districtAccum > 0.18) { game.districtAccum = 0; updateDistrict(); updateMinimapCompass(); }
  if (game.mapAccum > 0.065) { game.mapAccum = 0; drawMinimap(); }
}
function updateMinimapCompass() {
  if (!mapNorthEl) return;
  const sn = Math.sin(player.yaw), cs = Math.cos(player.yaw);
  mapNorthEl.style.left = (50 + 39 * sn) + '%';
  mapNorthEl.style.top = (50 - 39 * cs) + '%';
  mapNorthEl.style.transform = 'translate(-50%, -50%)';
}

// ---------- Full run initialisation ----------
function startRun(initial = false) {
  game.mode = 'loading'; appEl.dataset.mode = 'loading';
  clearDynamicWorld();
  clearHeldInputs();
  clearTimeout(game.bannerTimer);
  game.cash = 0; game.rep = 0; game.stolen = 0; game.kicks = 0; game.cleanGetaways = 0; game.streak = 0; game.streakTimer = 0;
  game.contractIndex = 0; game.legendRepeats = 0; game.contractsDone = 0;
  game.heat = 0; game.peakHeat = 0; game.evadeTimer = 0; game.bust = 0; game.washTimer = 0; game.washTotal = 0; game.washShack = null;
  game.anyCopLos = false; game.nearestChaseDist = Infinity; game.hitStop = 0; game.shake = 0; game.runBusts = 0;
  game.runTime = 0; game.time = 0; game.tutorialHidden = false; game.introToastShown = false; game.mapAccum = 0; game.districtAccum = 0;
  game.grabCand = null; game.kickCand = null; game.nearestRider = null; game.shackHint = null; game.nearShack = null;
  game.lastDistrict = ''; game.lastHeatStars = 0; game.lastIntensity = 0; game.pendingClean = null; game.sparkleAccum = 0;
  clearHudCache();
  el['tutorial-strip'].classList.remove('fade');
  el['wash-overlay'].classList.remove('on');
  el['context-hint'].classList.add('hidden');
  updateBikeCard();
  resetPlayerAtStart('guava');
  cops = [];
  for (const t of COP_TEMPLATES) spawnCop(t);
  riders = [];
  for (const t of RIDER_TEMPLATES) spawnRider(t);
  syncPlayerRig(0.016, false, false, 0);
  for (const npc of riders) updateRiders(0.0001);
  for (const cop of cops) updateCops(0.0001);
  game.mode = 'playing'; appEl.dataset.mode = 'playing';
  audio.setPaused(false);
  audio.setIntensity(0);
  audio.boost(false);
  if (game.audioUnlocked) audio.restart();
  updateBikeCard(); updateContractHud(true); updateRankChip(); updateWantedHud(); updateLiveHud(true); updateTutorial(true);
  snapCamera();
  updateMinimapCompass(); updateDistrict(); drawMinimap();
  lastNow = performance.now();
  setTimeout(() => {
    if (game.mode === 'playing' && game.stolen === 0 && game.contractIndex === 0) {
      toast({ kicker: 'MARIGOLD SHORES · 6:42 PM', title: 'THE SUNNY SIDE OF STOLEN', sub: isCoarse ? 'Mildred Beakley is just ahead. Ride up beside her and tap GRAB.' : 'Mildred Beakley is just ahead on a Seafoam Step-Thru. Pull alongside and press E.', accent: '#ffd45c', icon: '☀', duration: 5800 });
    }
  }, initial ? 650 : 420);
  persistSoon();
}


// ---------- Pause menu, settings, events ----------
let lastNow = performance.now();

function applySettingsToUi() {
  el['music-toggle'].setAttribute('aria-checked', settings.musicOn ? 'true' : 'false');
  el['sfx-toggle'].setAttribute('aria-checked', settings.sfxOn ? 'true' : 'false');
  el['music-vol'].value = String(settings.musicVol);
  el['sfx-vol'].value = String(settings.sfxVol);
  el['music-vol-val'].textContent = settings.musicVol + '%';
  el['sfx-vol-val'].textContent = settings.sfxVol + '%';
  el['touch-select'].value = settings.touchMode;
  el['quality-select'].value = settings.quality;
  el['music-btn'].classList.toggle('muted', !settings.musicOn);
  updateTouchMode();
}

function updateTouchMode() {
  const on = settings.touchMode === 'on' || (settings.touchMode === 'auto' && isCoarse);
  document.body.classList.toggle('touch-on', on);
}

function pauseGame() {
  if (game.mode !== 'playing') return;
  game.mode = 'paused'; appEl.dataset.mode = 'paused';
  clearHeldInputs();
  if (player.wasBoosting) { player.wasBoosting = false; player.boosting = false; audio.boost(false); }
  audio.setPaused(true);
  el['pause-cash'].textContent = '$' + fmt(game.cash);
  el['pause-ride'].textContent = player.spec.name;
  el['pause-rank'].textContent = rankFor(game.rep).name;
  el['pause-best'].textContent = '$' + fmt(record.bestBankroll);
  const where = districtAt(player.x, player.z);
  el['pause-sub'].textContent = getStars() > 0
    ? 'Sonny Beaks is catching his breath in ' + where + '. The patrol is still looking, but the sun will wait.'
    : 'Sonny Beaks is taking five in ' + where + '. The patrol can wait.';
  el['pause-clock'].textContent = '6:42 PM';
  applySettingsToUi();
  el['pause-overlay'].classList.remove('hidden');
  setTimeout(() => { try { el['resume-btn'].focus({ preventScroll: true }); } catch (err) {} }, 70);
}

function resumeGame() {
  if (game.mode !== 'paused') return;
  el['pause-overlay'].classList.add('hidden');
  game.mode = 'playing'; appEl.dataset.mode = 'playing';
  audio.setPaused(false);
  if (game.audioUnlocked) { audio.unlock(); audio.start(); }
  lastNow = performance.now(); clearHeldInputs();
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
}

function togglePause() { if (game.mode === 'playing') pauseGame(); else if (game.mode === 'paused') resumeGame(); }

function toggleMusic() {
  unlockAudio();
  settings.musicOn = !settings.musicOn;
  applyAudioSettings(); applySettingsToUi(); persist();
  audio.uiClick();
  if (settings.musicOn) audio.start();
}

function applyQualityAndPersist() {
  try { applyQuality(); } catch (err) {}
  persist();
}

function bindUi() {
  el['music-btn'].addEventListener('click', () => { toggleMusic(); el['music-btn'].blur(); });
  el['pause-btn'].addEventListener('click', () => { unlockAudio(); audio.uiClick(); pauseGame(); el['pause-btn'].blur(); });
  el['sound-nudge'].addEventListener('click', () => { unlockAudio(); audio.uiClick(); el['sound-nudge'].blur(); });
  el['resume-btn'].addEventListener('click', () => { unlockAudio(); audio.uiClick(); resumeGame(); });
  el['restart-btn'].addEventListener('click', () => {
    unlockAudio(); audio.uiClick();
    el['pause-overlay'].classList.add('hidden');
    startRun(false);
    audio.restart(); audio.setPaused(false);
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  });
  el['bust-continue-btn'].addEventListener('click', () => { unlockAudio(); audio.uiClick(); continueAfterBust(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
  el['bust-restart-btn'].addEventListener('click', () => {
    unlockAudio(); audio.uiClick();
    el['bust-overlay'].classList.add('hidden');
    startRun(false);
    audio.restart(); audio.setPaused(false);
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  });
  el['music-toggle'].addEventListener('click', () => { unlockAudio(); settings.musicOn = !settings.musicOn; applyAudioSettings(); applySettingsToUi(); persist(); audio.uiClick(); });
  el['sfx-toggle'].addEventListener('click', () => { unlockAudio(); settings.sfxOn = !settings.sfxOn; applyAudioSettings(); applySettingsToUi(); persist(); audio.uiClick(); });
  el['music-vol'].addEventListener('input', (e) => {
    settings.musicVol = clamp(Number(e.target.value) || 0, 0, 100);
    el['music-vol-val'].textContent = settings.musicVol + '%'; audio.setMusicVolume(settings.musicVol / 100); persistSoon();
  });
  el['sfx-vol'].addEventListener('input', (e) => {
    settings.sfxVol = clamp(Number(e.target.value) || 0, 0, 100);
    el['sfx-vol-val'].textContent = settings.sfxVol + '%'; audio.setSfxVolume(settings.sfxVol / 100); persistSoon();
  });
  el['touch-select'].addEventListener('change', (e) => { settings.touchMode = e.target.value; updateTouchMode(); persist(); });
  el['quality-select'].addEventListener('change', (e) => { settings.quality = e.target.value; applyQualityAndPersist(); });
  el['quality-select'].addEventListener('change', () => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });

  // Sound must be unlocked by a human gesture in modern browsers.
  document.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });

  // Touch buttons: press-and-hold for riding, tap for one-shot actions.
  document.querySelectorAll('#touch-controls [data-action]').forEach((btn) => {
    const action = btn.dataset.action;
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      unlockAudio();
      try { btn.setPointerCapture(e.pointerId); } catch (err) {}
      if (action === 'kick' || action === 'grab') {
        if (action === 'kick') performKick(); else performGrab();
        btn.classList.add('is-down');
        setTimeout(() => btn.classList.remove('is-down'), 140);
        return;
      }
      touchPointers.set(e.pointerId, { action, btn });
      touchHeld[action] = true; btn.classList.add('is-down');
    });
    const release = (e) => {
      const t = touchPointers.get(e.pointerId);
      if (t) { touchHeld[t.action] = false; t.btn.classList.remove('is-down'); touchPointers.delete(e.pointerId); }
    };
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  });

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });
  window.addEventListener('blur', () => { clearHeldInputs(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (game.mode === 'playing') pauseGame(); clearHeldInputs(); } });
  window.addEventListener('resize', onResize);
  window.addEventListener('beforeunload', persist);
  el.game.addEventListener('contextmenu', (e) => e.preventDefault());
}

function focusables(container) {
  return Array.from(container.querySelectorAll('button, select, input, [tabindex]:not([tabindex="-1"])')).filter((n) => !n.disabled && !n.hidden && n.offsetParent !== null);
}

function onKeyDown(e) {
  unlockAudio();
  const tag = (e.target && e.target.tagName) || '';
  const editing = tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA';
  if (e.code === 'Escape' || (e.code === 'KeyP' && !editing)) {
    if (game.mode === 'playing') { e.preventDefault(); pauseGame(); return; }
    if (game.mode === 'paused') { e.preventDefault(); resumeGame(); return; }
  }
  if (game.mode === 'paused') {
    if (e.code === 'Tab') {
      const list = focusables(el['pause-overlay']); if (!list.length) return;
      const first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    return;
  }
  if (game.mode === 'busted') {
    if (e.code === 'Tab') {
      const list = focusables(el['bust-overlay']); if (!list.length) return;
      const first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    return;
  }
  if (game.mode !== 'playing' || editing) return;
  if (e.code === 'KeyM') { if (!e.repeat) toggleMusic(); return; }
  if (e.code === 'Tab') return;
  const handled = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyK', 'KeyE'];
  if (handled.indexOf(e.code) >= 0) e.preventDefault();
  if (e.repeat) return;
  keys[e.code] = true;
  if (e.code === 'KeyE') performGrab();
  else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyK') performKick();
  else if (e.code === 'KeyB') { audio.bell(); if (player.rider) player.rider.squawk(); }
}

function onResize() {
  if (!renderer || !camera) return;
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
  camera.updateProjectionMatrix();
  updateTouchMode();
  if (!isCompactScreen()) { el['toast-stack'].style.top = ''; }
}

// ---------- Main loop ----------
let frameCount = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (!renderer || !world) return;
  const rawDt = Math.min(0.05, Math.max(0.0005, (now - lastNow) / 1000));
  lastNow = now;
  game.rawTime += rawDt; game.worldTime += rawDt;
  if (game.mode === 'playing') updatePlaying(rawDt);
  else if (game.mode === 'busted') {
    game.shake *= Math.exp(-rawDt * 5);
    updateCamera(rawDt);
    audio.update({ speed: 0, maxSpeed: 1, boosting: false, surface: 'road', wanted: 0, sirenDistance: 9999 });
  }
  world.update(game.worldTime, rawDt, camera);
  updateParticles(rawDt);
  updateRings(rawDt);
  if (game.mode !== 'paused' && game.mode !== 'loading') {
    updateOverlayLayer(rawDt);
    updateMinimap(rawDt);
    if (game.mode === 'playing') {
      updateLiveHud(false);
      const st = getStars();
      audio.update({
        speed: Math.abs(player.speed), maxSpeed: player.spec.topSpeed * (player.boosting ? 1.24 : 1), boosting: player.boosting,
        surface: world.surfaceAt(player.x, player.z), wanted: st,
        sirenDistance: st > 0 && isFinite(game.nearestChaseDist) ? game.nearestChaseDist : 9999
      });
      const targetIntensity = st <= 0 ? 0 : (st <= 2 ? 1 : 2);
      if (targetIntensity !== game.lastIntensity) { game.lastIntensity = targetIntensity; audio.setIntensity(targetIntensity); }
    }
  }
  renderer.render(scene, camera);
  frameCount++;
  if (frameCount === 2) {
    if (el.loading && !el.loading.classList.contains('leaving')) {
      el.loading.classList.add('leaving');
      setTimeout(() => el.loading.classList.add('hidden'), 650);
    }
  }
}

function boot() {
  if (!initEngine()) return;
  initParticles();
  applyAudioSettings();
  applySettingsToUi();
  bindUi();
  startRun(true);
  // Expose a small debug handle for QA and the curious.
  window.__PELICAN__ = {
    game, player, world, camera, scene, renderer, get riders() { return riders; }, get cops() { return cops; }, get looseBikes() { return looseBikes; }, get ragdolls() { return ragdolls; },
    actions: { grab: performGrab, kick: performKick, startRun, pause: pauseGame, resume: resumeGame, continueAfterBust, triggerBust, cleanGetaway, addHeat, completeContract, startWash },
    debug: {
      teleport(x, z, yaw = 0, speed = 8) {
        player.x = x; player.z = z; player.yaw = yaw; player.speed = speed; player.lean = 0; player.steerVisual = 0; camSnap = true; snapCamera();
        if (player.rig) { player.rig.root.position.set(x, baseHeight(world.surfaceAt(x, z)), z); player.rig.root.rotation.y = yaw; }
      },
      setHeat(h) { game.heat = h; game.peakHeat = Math.max(game.peakHeat, h); updateWantedHud(); updateContractHud(); },
      collect: collectInteractions,
      nearestDon() { return riders.find((r) => r.isDon) || null; },
      info() { return { mode: game.mode, cash: game.cash, heat: game.heat, stars: getStars(), contractIndex: game.contractIndex, riders: riders.length, cops: cops.length, loose: looseBikes.length, fpsFrames: frameCount }; }
    }
  };
  // One synchronous render paints the first frame while the loading card fades away.
  snapCamera();
  world.update(game.worldTime, 0.016, camera);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
try { boot(); } catch (err) {
  try { console.error(err); } catch (e) {}
  showFatal('Something went sideways while building Marigold Shores: ' + String(err && err.message ? err.message : err));
}
