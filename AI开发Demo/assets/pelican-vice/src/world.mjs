import * as THREE from 'three';
import {
  mulberry32, canvasTexture, cloneRepeat, std, glow, flatPlane, addBox, tubeBetween,
  textTexture, verticalSignTexture
} from './world-helpers.mjs';
import { decoratePier } from './scenery-pier.mjs';
import { decorateNature } from './scenery-nature.mjs';
import { mergeStaticWorld } from './merge-utils.mjs';

export const WORLD = {
  zMin: -160, zMax: 810,
  roadHalf: 14, promenadeEnd: 18.7, sandEnd: 51.5,
  crossZ: [70, 240, 410, 580],
  innerX: [-130, -86, -42],
  park: { minX: -80, maxX: -48, minZ: 248, maxZ: 402 },
  pier: { x0: 24, x1: 186, z: 150, half: 10.5, deckY: 0.06 },
  sunDir: { x: 0.39, y: 0.17, z: 0.9 },
  bounds: { minX: -156, maxXBeach: 50.4, maxXPier: 181, minZ: -149, maxZ: 800 }
};

export const SPRAY_SHACKS = [
  { id: 'ocean', name: 'Spray & Pray — Ocean Drive', short: 'Ocean Drive', triggerX: -11.7, triggerZ: 138, radius: 5.8, minX: -32, maxX: -17.0, minZ: 128, maxZ: 148 },
  { id: 'flamingo', name: 'Spray & Pray — Flamingo Park', short: 'Flamingo Park', triggerX: -87.3, triggerZ: 322, radius: 5.8, minX: -101.6, maxX: -92.3, minZ: 312, maxZ: 332 }
];

const PALETTES = [
  { key: 'coral', wall: '#f2a9a2', trim: '#fff2df', accent: '#f06b84', glass: '#3e748c' },
  { key: 'mint', wall: '#8dd9cc', trim: '#fff3da', accent: '#ff8d78', glass: '#347385' },
  { key: 'butter', wall: '#f4d084', trim: '#fff4d8', accent: '#22b6ae', glass: '#3c7788' },
  { key: 'lilac', wall: '#dcc0ea', trim: '#fff2f9', accent: '#8e66cb', glass: '#466788' },
  { key: 'sky', wall: '#92cae6', trim: '#fff4e3', accent: '#ff945b', glass: '#2e6c87' },
  { key: 'peach', wall: '#f6b997', trim: '#fff1dc', accent: '#30a9a0', glass: '#3e7180' },
  { key: 'sage', wall: '#b8dcb0', trim: '#fff5df', accent: '#f48776', glass: '#3b7376' },
  { key: 'cream', wall: '#f1dbc9', trim: '#ffffff', accent: '#2bb5a8', glass: '#386f83' },
  { key: 'orange', wall: '#eea071', trim: '#fff1d6', accent: '#1f9c9b', glass: '#3c6c86' },
  { key: 'noir', wall: '#28242a', trim: '#d2ad5c', accent: '#ffcb58', glass: '#1f3642' }
];
const PAL_BY_KEY = { coral: 0, pink: 0, mint: 1, butter: 2, yellow: 2, lilac: 3, purple: 3, sky: 4, blue: 4, teal: 4, peach: 5, sage: 6, cream: 7, orange: 8, noir: 9 };

const FRONT_ROW = {
  0: [
    { z0: -134, z1: -82, name: 'HOTEL MARIGOLD', short: 'MARIGOLD', pal: 'coral', floors: 6, roofSign: true, wallBg: '#b93f61' },
    { z0: -77, z1: -2, name: 'TIKI TIDE', short: 'TIKI TIDE', pal: 'mint', floors: 4, wallBg: '#176d76' },
    { z0: 3, z1: 60, name: 'COCONUT CLUB', short: 'COCONUT', pal: 'butter', floors: 4, wallBg: '#c7623e' }
  ],
  1: [
    { z0: 78, z1: 120, name: 'PALMS MOTOR INN', short: 'PALMS', pal: 'sky', floors: 5, wallBg: '#1e6c7e' },
    { z0: 160, z1: 230, name: 'SEA BREEZE', short: 'SEA BREEZE', pal: 'butter', floors: 4, wallBg: '#1c8086' }
  ],
  2: [
    { z0: 248, z1: 312, name: 'THE PELICAN', short: 'PELICAN', pal: 'coral', floors: 5, wallBg: '#8a304b' },
    { z0: 317, z1: 356, name: 'SUNSET TACOS', short: 'TACOS', pal: 'orange', floors: 3, wallBg: '#b8462e' },
    { z0: 361, z1: 402, name: 'VINYL & VINO', short: 'VINYL', pal: 'lilac', floors: 4, wallBg: '#523986' }
  ],
  3: [
    { z0: 420, z1: 436, name: 'CORAL COURT', short: 'CORAL', pal: 'peach', floors: 3, wallBg: '#a54860' },
    { z0: 440, z1: 552, name: 'CASA PESCADO', short: 'CASA PESCADO', pal: 'noir', floors: 4, special: true, roofSign: true },
    { z0: 558, z1: 572, name: 'SALT & SEA', short: 'SALT', pal: 'mint', floors: 3, wallBg: '#19747d' }
  ],
  4: [
    { z0: 590, z1: 662, name: 'FLAMINGO ARMS', short: 'FLAMINGO', pal: 'coral', floors: 5, wallBg: '#b13e5c' },
    { z0: 667, z1: 748, name: 'LAGOON LOUNGE', short: 'LAGOON', pal: 'mint', floors: 4, wallBg: '#1d737a' }
  ]
};

const ROW_RANGES = [[-136, 62], [78, 232], [248, 402], [418, 572], [588, 748]];
const COL_RANGES = [[-156, -136], [-124, -92], [-80, -48], [-36, -20]];

function makeFacadeTexture(pal, floors, seed) {
  return canvasTexture(256, 512, (g, w, h) => {
    g.fillStyle = pal.wall; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 320; i++) {
      g.fillStyle = i % 2 ? 'rgba(255,255,255,.045)' : 'rgba(60,35,25,.04)';
      g.fillRect((i * 73 + seed * 31) % w, (i * 127 + seed * 17) % h, 2 + (i % 3), 1 + (i % 2));
    }
    g.fillStyle = pal.trim; g.fillRect(0, 0, 9, h); g.fillRect(w - 9, 0, 9, h);
    g.fillStyle = pal.trim; g.fillRect(0, 0, w, 18);
    g.fillStyle = pal.accent; g.fillRect(0, 18, w, 5);
    g.fillStyle = 'rgba(45,30,25,.16)'; g.fillRect(0, 23, w, 4);
    for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(48 + k * 40, 10, 4, 0, Math.PI * 2); g.fillStyle = pal.accent; g.fill(); }
    const topPad = 34, groundH = 90, usable = h - topPad - groundH - 4, fh = usable / floors;
    for (let f = 0; f < floors; f++) {
      const y = topPad + f * fh;
      g.fillStyle = 'rgba(60,38,28,.13)'; g.fillRect(9, y + fh - 3, w - 18, 3);
      for (let c = 0; c < 3; c++) {
        const wx = 21 + c * 76, ww = 54, wy = y + fh * 0.19, wh = fh * 0.53;
        g.fillStyle = 'rgba(40,30,30,.2)'; g.fillRect(wx - 2, wy - 1, ww + 10, wh + 10);
        g.fillStyle = pal.trim; g.fillRect(wx - 6, wy - 6, ww + 12, wh + 12);
        const lit = ((f * 7 + c * 3 + seed * 5 + 2) % 13 === 0);
        const wg = g.createLinearGradient(wx, wy, wx + ww, wy + wh);
        if (lit) { wg.addColorStop(0, '#ffe1a6'); wg.addColorStop(1, '#ef9e5d'); }
        else { wg.addColorStop(0, '#5f93aa'); wg.addColorStop(0.52, '#add0d5'); wg.addColorStop(1, '#47778d'); }
        g.fillStyle = wg; g.fillRect(wx, wy, ww, wh);
        g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(wx + ww * 0.12, wy); g.lineTo(wx + ww * 0.42, wy); g.lineTo(wx + ww * 0.16, wy + wh); g.lineTo(wx, wy + wh); g.lineTo(wx, wy + wh * 0.34); g.closePath(); g.fill();
        if (!lit && (f + c + seed) % 3 === 0) { g.fillStyle = 'rgba(255,241,217,.55)'; g.fillRect(wx + 2, wy + 2, ww * 0.24, wh - 4); }
        g.fillStyle = pal.trim; g.fillRect(wx + ww * 0.49, wy, 3, wh); g.fillRect(wx, wy + wh * 0.47, ww, 3);
        g.fillStyle = pal.trim; g.fillRect(wx - 9, wy - 10, ww + 18, 5);
        g.fillStyle = 'rgba(30,20,20,.16)'; g.fillRect(wx - 7, wy - 5, ww + 14, 3);
        if ((f + seed) % 3 === 1) {
          g.fillStyle = pal.accent; g.fillRect(wx - 10, wy + wh + 2, ww + 20, 4);
          for (let b = 0; b < 7; b++) g.fillRect(wx - 8 + b * 10, wy + wh - 8, 2, 12);
        }
      }
    }
    g.fillStyle = 'rgba(255,245,225,.35)'; g.fillRect(12, topPad, 2, usable); g.fillRect(w - 14, topPad, 2, usable);
    const gy = h - groundH;
    g.fillStyle = pal.trim; g.fillRect(0, gy, w, 5);
    const sg = g.createLinearGradient(0, gy + 20, 0, h - 10); sg.addColorStop(0, '#3e7382'); sg.addColorStop(1, '#173440');
    g.fillStyle = sg; g.fillRect(12, gy + 22, w - 24, groundH - 38);
    g.fillStyle = 'rgba(255,233,175,.23)'; g.beginPath(); g.moveTo(30, gy + 24); g.lineTo(82, gy + 24); g.lineTo(44, h - 20); g.lineTo(28, h - 20); g.closePath(); g.fill();
    g.fillStyle = pal.trim; for (let k = 0; k < 4; k++) g.fillRect(18 + k * 59, gy + 22, 4, groundH - 42);
    g.fillStyle = pal.accent; g.fillRect(w - 86, gy + 42, 40, groundH - 52);
    g.fillStyle = '#ffe0a0'; g.fillRect(w - 82, gy + 46, 32, groundH - 62);
    g.fillStyle = pal.trim; g.fillRect(w - 54, gy + 62, 4, 24);
    for (let k = 0; k < 16; k++) { g.fillStyle = k % 2 ? pal.trim : pal.accent; g.fillRect(k * 16, gy + 5, 16, 17); }
    g.fillStyle = 'rgba(25,15,15,.24)'; g.fillRect(0, gy + 22, w, 4);
  });
}

function makeTowerTexture(seed) {
  const glasses = [['#376f8d', '#79afc2', '#254d69'], ['#386e83', '#9cc4c8', '#294e66'], ['#6f6aa0', '#b3a2ce', '#43446e'], ['#9b6f74', '#d7a6a1', '#674754'], ['#3b7781', '#89bdb8', '#295765']];
  const gl = glasses[seed % glasses.length];
  return canvasTexture(256, 512, (g, w, h) => {
    const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, gl[1]); bg.addColorStop(0.48, gl[0]); bg.addColorStop(1, gl[2]); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    const cw = 32, ch = 32;
    for (let row = 0; row < 16; row++) {
      for (let col = 0; col < 8; col++) {
        const x = col * cw, y = row * ch;
        const lit = ((row * 7 + col * 11 + seed * 3) % 17 < 2);
        if (lit) { g.fillStyle = (row + col) % 3 === 0 ? '#ffd08c' : '#ffe5ac'; g.fillRect(x + 4, y + 5, cw - 8, ch - 10); }
        else { g.fillStyle = 'rgba(15,40,58,.22)'; g.fillRect(x + 4, y + 5, cw - 8, ch - 10); }
        g.fillStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.moveTo(x + 5, y + 5); g.lineTo(x + 15, y + 5); g.lineTo(x + 6, y + ch - 6); g.lineTo(x + 5, y + ch - 6); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x, y + 1, cw, 2);
        g.fillStyle = 'rgba(14,34,48,.35)'; g.fillRect(x + 1, y, 2, ch);
      }
    }
  }, { repeat: true });
}

export function buildWorld(scene) {
  const rng = mulberry32(20261217);
  const group = new THREE.Group(); group.name = 'Marigold Shores'; scene.add(group);
  const colliders = [];
  const updaters = [];
  const addCollider = (minX, maxX, minZ, maxZ, h = 3) => { colliders.push({ minX, maxX, minZ, maxZ, h }); };
  const addUpdate = (fn) => updaters.push(fn);

  // ---------- Material library / tiling textures ----------
  const asphalt = canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#4b5260'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1100; i++) { const v = 60 + Math.floor(rng() * 60); g.fillStyle = 'rgba(' + v + ',' + (v + 4) + ',' + (v + 12) + ',' + (0.12 + rng() * 0.18) + ')'; g.fillRect(rng() * w, rng() * h, 1 + rng() * 2.4, 1 + rng() * 2); }
    for (let i = 0; i < 8; i++) { g.strokeStyle = 'rgba(28,30,38,.18)'; g.lineWidth = 1.4; g.beginPath(); let x = rng() * w, y = rng() * h; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (rng() - 0.5) * 34; y += 12 + rng() * 20; g.lineTo(x, y); } g.stroke(); }
  }, { repeat: true });
  const sidewalkTex = canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#e4d1ba'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) { g.fillStyle = i % 2 ? 'rgba(255,248,232,.15)' : 'rgba(110,78,55,.08)'; g.fillRect(rng() * w, rng() * h, 2, 2); }
    g.strokeStyle = 'rgba(126,102,82,.32)'; g.lineWidth = 3; for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(k * 64, 0); g.lineTo(k * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, k * 64); g.lineTo(w, k * 64); g.stroke(); }
    g.strokeStyle = 'rgba(255,249,235,.35)'; g.lineWidth = 1; for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(k * 64 + 2, 0); g.lineTo(k * 64 + 2, h); g.stroke(); }
    g.strokeStyle = 'rgba(170,125,96,.18)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.save(); g.translate(i * 64 + 32, j * 64 + 32); g.rotate(Math.PI / 4); g.strokeRect(-10, -10, 20, 20); g.restore(); }
  }, { repeat: true });
  const promenadeTex = canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#efd2b7'; g.fillRect(0, 0, w, h);
    const cols = ['#e9b5a0', '#f3d9c0', '#e4a28f', '#f1ceb1'];
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = cols[(x + y * 2) % 4]; g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); g.fillStyle = 'rgba(255,244,228,.24)'; g.fillRect(x * 64 + 7, y * 64 + 7, 50, 3); g.strokeStyle = 'rgba(130,86,68,.22)'; g.lineWidth = 2; g.save(); g.translate(x * 64 + 32, y * 64 + 32); g.rotate(Math.PI / 4); g.strokeRect(-11, -11, 22, 22); g.restore(); }
  }, { repeat: true });
  const sandTex = canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#edcf9a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) { g.fillStyle = i % 3 === 0 ? 'rgba(255,244,214,.26)' : 'rgba(146,104,64,.14)'; g.fillRect(rng() * w, rng() * h, 1.2 + rng() * 2.5, 1.2 + rng() * 2); }
    g.strokeStyle = 'rgba(174,130,82,.14)'; g.lineWidth = 2; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(0, k * 30 + 10); g.bezierCurveTo(70, k * 30 + 2, 130, k * 30 + 24, 256, k * 30 + 11); g.stroke(); }
  }, { repeat: true });
  const grassTex = canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#6ea85a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.strokeStyle = i % 3 === 0 ? 'rgba(186,220,124,.34)' : 'rgba(39,95,63,.3)'; g.lineWidth = 1.4; const x = rng() * w, y = rng() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rng() - 0.5) * 5, y - 3 - rng() * 6); g.stroke(); }
    for (let i = 0; i < 16; i++) { g.fillStyle = 'rgba(246,230,153,.32)'; g.beginPath(); g.arc(rng() * w, rng() * h, 1.4, 0, Math.PI * 2); g.fill(); }
  }, { repeat: true });
  const woodTex = canvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = '#b08059'; g.fillRect(0, 0, w, h);
    const planks = 6;
    for (let k = 0; k < planks; k++) { const y = k * h / planks; g.fillStyle = k % 2 ? '#a6744e' : '#b98861'; g.fillRect(0, y, w, h / planks - 3); g.fillStyle = 'rgba(64,38,22,.38)'; g.fillRect(0, y + h / planks - 3, w, 3); for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(78,47,26,.18)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(rng() * w, y + 4 + rng() * 26); g.lineTo(rng() * w, y + 4 + rng() * 26); g.stroke(); } g.fillStyle = 'rgba(255,224,172,.25)'; g.fillRect(0, y + 2, w, 2); g.fillStyle = 'rgba(58,34,22,.32)'; g.fillRect((k * 93 + 40) % w, y, 4, h / planks - 3); }
  }, { repeat: true });
  const textures = { asphalt, sidewalk: sidewalkTex, promenade: promenadeTex, sand: sandTex, grass: grassTex, wood: woodTex };

  // ---------- Ground, streets, markings ----------
  const basePlane = flatPlane(320, 1150, std(0xbba98f, { roughness: 1 }), -55, 350, -0.07); basePlane.receiveShadow = true; group.add(basePlane);
  group.add(flatPlane(154, 980, std(0xffffff, { map: cloneRepeat(sidewalkTex, 15, 86), roughness: 0.93 }), -91, 323, 0.002));
  group.add(flatPlane(35.2, 980, std(0xffffff, { map: cloneRepeat(sandTex, 8, 130), roughness: 0.97 }), 36.0, 323, 0.004));
  group.add(flatPlane(4.85, 980, std(0xffffff, { map: cloneRepeat(promenadeTex, 2, 160), roughness: 0.9 }), 16.42, 323, 0.018));
  group.add(flatPlane(300, 480, std(0xffffff, { map: cloneRepeat(sidewalkTex, 22, 36), roughness: 0.95, color: 0xf3d9bd }), -30, 1050, 0.001));
  group.add(flatPlane(28.5, 980, std(0xffffff, { map: cloneRepeat(asphalt, 4.5, 140), roughness: 0.94 }), 0, 323, 0.02));
  const crossRoadMat = std(0xffffff, { map: cloneRepeat(asphalt, 20, 1.4), roughness: 0.94 });
  for (const cz of WORLD.crossZ) group.add(flatPlane(154, 12.6, crossRoadMat, -91, cz, 0.021));
  const innerRoadMat = std(0xffffff, { map: cloneRepeat(asphalt, 1.4, 140), roughness: 0.94 });
  for (const sx of WORLD.innerX) group.add(flatPlane(10.6, 966, innerRoadMat, sx, 323, 0.021));
  group.add(flatPlane(2.45, 962, std(0xc25f6a, { roughness: 0.9 }), 11.68, 323, 0.026));
  const curbMat = std(0xf3e3cc, { roughness: 0.82 });
  for (const [a, b] of [[-162, 63], [77, 233], [247, 403], [417, 573], [587, 808]]) addBox(group, 0.28, 0.17, b - a, curbMat, -14.15, 0.085, (a + b) / 2, { cast: false });
  addBox(group, 0.28, 0.17, 962, curbMat, 14.15, 0.085, 323, { cast: false });
  addBox(group, 0.28, 0.17, 404, curbMat, 18.72, 0.085, 96, { cast: false });
  addBox(group, 0.28, 0.17, 547, curbMat, 18.72, 0.085, 534.5, { cast: false });

  const whiteMarks = [], yellowMarks = [];
  const wm = (x, z, w, l) => whiteMarks.push({ x, z, w, l });
  const ym = (x, z, w, l) => yellowMarks.push({ x, z, w, l });
  ym(-0.2, 323, 0.13, 956); ym(0.2, 323, 0.13, 956);
  wm(-13.45, 323, 0.15, 956); wm(13.45, 323, 0.15, 956);
  wm(10.38, 323, 0.10, 956); wm(12.98, 323, 0.10, 956);
  for (let z = -151; z <= 798; z += 9) { wm(-7, z, 0.13, 3.8); wm(7, z, 0.13, 3.8); }
  for (const cz of WORLD.crossZ) {
    for (let x = -153; x <= -20; x += 8) ym(x + 1.7, cz, 3.4, 0.12);
    wm(-88, cz - 5.55, 140, 0.1); wm(-88, cz + 5.55, 140, 0.1);
  }
  for (const sx of WORLD.innerX) {
    for (let z = -153; z <= 800; z += 8) ym(sx, z + 1.7, 0.12, 3.4);
    wm(sx - 4.55, 320, 0.1, 956); wm(sx + 4.55, 320, 0.1, 956);
  }
  for (const cz of WORLD.crossZ) {
    for (const dz of [-7.6, 7.6]) for (let x = -12.3; x <= 12.3; x += 1.78) wm(x, cz + dz, 0.8, 2.5);
    for (let z = cz - 4.8; z <= cz + 4.8; z += 1.6) wm(-16.6, z, 2.5, 0.7);
    wm(6.7, cz - 9.3, 12.4, 0.3); wm(-6.7, cz + 9.3, 12.4, 0.3);
  }
  for (const cz of WORLD.crossZ) for (const sx of WORLD.innerX) for (let dz = -4.3; dz <= 4.3; dz += 1.5) wm(sx, cz + dz, 8.4, 0.62);
  const mkMarks = (list, color) => {
    const geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: -1 });
    const inst = new THREE.InstancedMesh(geo, mat, list.length);
    const d = new THREE.Object3D();
    list.forEach((m, i) => { d.position.set(m.x, 0.033, m.z); d.scale.set(m.w, 1, m.l); d.rotation.set(0, 0, 0); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); });
    inst.receiveShadow = true; group.add(inst); return inst;
  };
  mkMarks(whiteMarks, 0xf6ead3); mkMarks(yellowMarks, 0xf5c54e);
  const coverMat = std(0x333a43, { roughness: 0.6, metalness: 0.45 });
  for (const [mx, mz] of [[-3.8, -64], [4.8, 34], [-5, 168], [7.5, 268], [-8, 380], [3, 465], [-2, 640], [8.8, 712]]) {
    const cover = new THREE.Mesh(new THREE.CircleGeometry(0.55, 18), coverMat); cover.rotation.x = -Math.PI / 2; cover.position.set(mx, 0.0315, mz); group.add(cover);
  }
  function roadText(text, sub, x, z, w, l, color = '#f3e4c9', opacity = 0.84) {
    const tex = canvasTexture(1024, 256, (g) => {
      g.clearRect(0, 0, 1024, 256); g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = color; g.font = '900 150px Impact, Arial Black, sans-serif';
      g.fillText(text, 512, sub ? 112 : 132, 990);
      if (sub) { g.font = '700 34px Arial, sans-serif'; g.fillText(sub, 512, 218, 960); }
    });
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, toneMapped: true });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), mat); m.rotation.x = Math.PI / 2; m.scale.x = -1; m.position.set(x, 0.0365, z); group.add(m);
  }
  roadText('OCEAN DRIVE', 'MARIGOLD SHORES  •  EST. 1962', -4.2, -74, 23.5, 5.9, '#f1e3c8', 0.8);
  roadText('PIER 9', 'TURN RIGHT  →', 6.6, 112, 9.5, 3.8, '#f3e6cd', 0.72);
  roadText('CASA PESCADO', 'DON PESCADO  •  PRIVATE RESERVE', -5.4, 487, 22.5, 5.6, '#ffda82', 0.8);
  roadText('SLOW', 'SUNSETS AHEAD', -4.6, 660, 8.5, 4.0, '#f3e6cd', 0.6);
  const bikeTex = canvasTexture(256, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,244,224,.9)'; g.fillStyle = 'rgba(255,244,224,.9)'; g.lineWidth = 14; g.lineCap = 'round';
    g.beginPath(); g.arc(72, 338, 46, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(184, 338, 46, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(72, 338); g.lineTo(120, 258); g.lineTo(166, 338); g.lineTo(110, 338); g.lineTo(154, 270); g.lineTo(184, 338); g.stroke();
    g.beginPath(); g.moveTo(118, 258); g.lineTo(102, 232); g.lineTo(136, 232); g.stroke();
    g.beginPath(); g.moveTo(154, 270); g.lineTo(144, 246); g.lineTo(176, 246); g.stroke();
    g.beginPath(); g.moveTo(128, 132); g.lineTo(190, 190); g.lineTo(128, 190); g.closePath(); g.fill();
    g.fillRect(111, 192, 34, 30);
  });
  const bikeMat = new THREE.MeshBasicMaterial({ map: bikeTex, transparent: true, opacity: 0.78, depthWrite: false, side: THREE.DoubleSide, toneMapped: true });
  const bikeStencilGeo = new THREE.PlaneGeometry(1.3, 2.6); bikeStencilGeo.rotateX(Math.PI / 2);
  const stencilCount = Math.floor(920 / 46);
  const stencils = new THREE.InstancedMesh(bikeStencilGeo, bikeMat, stencilCount);
  { const d = new THREE.Object3D(); for (let i = 0; i < stencilCount; i++) { d.position.set(11.67, 0.0335, -140 + i * 46); d.updateMatrix(); stencils.setMatrixAt(i, d.matrix); } }
  stencils.frustumCulled = false; group.add(stencils);

  // ---------- Dynamic sky, sun, clouds and ocean ----------
  const sunDir = new THREE.Vector3(WORLD.sunDir.x, WORLD.sunDir.y, WORLD.sunDir.z).normalize();
  const skyRig = new THREE.Group(); scene.add(skyRig);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uSunDir: { value: sunDir.clone() } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: [
      'varying vec3 vDir; uniform vec3 uSunDir;',
      'float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }',
      'float noise(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y); }',
      'float fbm(vec2 p){ float v=0.0; float a=0.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.03+vec2(13.1,7.7); a*=0.5; } return v; }',
      'void main(){ vec3 d=normalize(vDir); float h=clamp(d.y,0.0,1.0);',
      ' vec3 horizon=vec3(1.0,0.60,0.34); vec3 low=vec3(0.92,0.37,0.21); vec3 mid=vec3(0.24,0.55,0.74); vec3 high=vec3(0.035,0.22,0.52);',
      ' vec3 col=mix(horizon,low,smoothstep(0.0,0.065,h)); col=mix(col,mid,smoothstep(0.045,0.17,h)); col=mix(col,high,smoothstep(0.13,0.5,h));',
      ' float sd=max(dot(d,normalize(uSunDir)),0.0); col+=vec3(1.0,0.50,0.20)*pow(sd,7.0)*0.22; col+=vec3(1.0,0.78,0.48)*pow(sd,42.0)*0.28;',
      ' float haze=exp(-abs(d.y)*10.0); col=mix(col,vec3(1.0,0.88,0.70),haze*0.32);',
      ' float band=smoothstep(0.035,0.13,h)*(1.0-smoothstep(0.28,0.46,h));',
      ' float n=fbm(vec2(d.x*5.0+d.z*2.2, d.z*8.0+d.y*3.5));',
      ' float clouds=smoothstep(0.54,0.72,n+0.08*sin(d.x*12.0))*band; vec3 cloudCol=mix(vec3(1.0,0.84,0.74),vec3(1.0,0.96,0.88),pow(sd,2.0)); col=mix(col,cloudCol,clouds*0.62);',
      ' col=mix(col,vec3(1.0,0.89,0.72),smoothstep(0.0,0.025,h)*0.22);',
      ' gl_FragColor=vec4(col,1.0);',
      ' #include <tonemapping_fragment>',
      ' #include <colorspace_fragment>',
      '}'
    ].join('\n')
  });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(3200, 36, 24), skyMat); skyDome.frustumCulled = false; skyDome.renderOrder = -100; skyRig.add(skyDome);
  const sunTex = canvasTexture(512, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    let gr = g.createRadialGradient(256, 256, 0, 256, 256, 256); gr.addColorStop(0, 'rgba(255,202,106,.55)'); gr.addColorStop(0.3, 'rgba(255,166,85,.24)'); gr.addColorStop(0.67, 'rgba(255,137,88,.08)'); gr.addColorStop(1, 'rgba(255,130,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    gr = g.createRadialGradient(256, 256, 0, 256, 256, 96); gr.addColorStop(0, 'rgba(255,255,242,1)'); gr.addColorStop(0.45, 'rgba(255,247,207,1)'); gr.addColorStop(0.72, 'rgba(255,216,140,.95)'); gr.addColorStop(0.86, 'rgba(255,186,98,.55)'); gr.addColorStop(1, 'rgba(255,170,85,0)'); g.fillStyle = gr; g.beginPath(); g.arc(256, 256, 98, 0, Math.PI * 2); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.26)'; g.fillRect(180, 272, 152, 6); g.fillRect(192, 286, 128, 5); g.fillRect(204, 299, 104, 4); g.globalCompositeOperation = 'source-over';
  });
  const sunMat = new THREE.SpriteMaterial({ map: sunTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true, fog: false, toneMapped: false });
  const sunSprite = new THREE.Sprite(sunMat);
  sunSprite.position.copy(sunDir).multiplyScalar(1700); sunSprite.scale.set(470, 470, 1); skyRig.add(sunSprite);
  const cloudTex = canvasTexture(512, 192, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { const x = 60 + rng() * 392, y = 70 + rng() * 70, rx = 45 + rng() * 75, ry = 14 + rng() * 18; const gr = g.createRadialGradient(x, y, 1, x, y, rx); gr.addColorStop(0, 'rgba(255,228,212,.55)'); gr.addColorStop(0.55, 'rgba(255,201,184,.26)'); gr.addColorStop(1, 'rgba(255,190,170,0)'); g.save(); g.translate(x, y); g.scale(1, ry / rx); g.translate(-x, -y); g.fillStyle = gr; g.beginPath(); g.arc(x, y, rx, 0, Math.PI * 2); g.fill(); g.restore(); }
  });
  for (let i = 0; i < 7; i++) {
    const sm = new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.4 + rng() * 0.25, depthWrite: false, depthTest: true, fog: false, color: i % 2 ? 0xffd9cc : 0xffe9d7 });
    const s = new THREE.Sprite(sm); s.position.set(-1900 + i * 650 + rng() * 180, 520 + rng() * 500, 2450 + rng() * 230); s.scale.set(850 + rng() * 450, 260 + rng() * 130, 1); skyRig.add(s);
  }
  const oceanGeo = new THREE.PlaneGeometry(1250, 2700, 72, 150); oceanGeo.rotateX(-Math.PI / 2);
  const oceanMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uCam: { value: new THREE.Vector2(0, -90) } },
    vertexShader: [
      'uniform float uTime; varying vec3 vWorld; varying float vLift;',
      'void main(){ vec3 p=position; float w=sin(p.x*0.09+uTime*0.85+p.z*0.035)*0.045+sin(p.z*0.13-uTime*1.05+p.x*0.04)*0.03; p.y+=w; vLift=w; vec4 wp=modelMatrix*vec4(p,1.0); vWorld=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }'
    ].join('\n'),
    fragmentShader: [
      'uniform float uTime; uniform vec2 uCam; varying vec3 vWorld; varying float vLift;',
      'void main(){ float x=vWorld.x; float z=vWorld.z; float dist=x-51.5;',
      ' vec3 shallow=vec3(0.16,0.72,0.68); vec3 mid=vec3(0.055,0.48,0.62); vec3 deep=vec3(0.024,0.25,0.44);',
      ' vec3 col=mix(shallow,mid,smoothstep(0.0,18.0,dist)); col=mix(col,deep,smoothstep(12.0,120.0,dist));',
      ' float w1=sin(x*0.42+sin(z*0.06+uTime*0.24)*2.0-uTime*0.8);',
      ' float w2=sin(z*0.34-x*0.24+uTime*0.55);',
      ' float w3=sin(z*1.05+x*0.6-uTime*1.7+sin(x*0.33+uTime*0.3)*1.4);',
      ' col+=vec3(0.025,0.09,0.085)*(w1*0.5+0.5)*(0.6-0.35*smoothstep(10.0,140.0,dist));',
      ' float lineX=uCam.x+(z-uCam.y)*0.434; float width=18.0+max(0.0,z-uCam.y)*0.10; float corridor=exp(-pow((x-lineX)/width,2.0));',
      ' float sparkle=pow(max(0.0,sin(z*1.25+x*0.8-uTime*2.0)*sin(z*0.67-x*0.5+uTime*1.3)),5.0);',
      ' col+=vec3(1.0,0.74,0.42)*corridor*(0.22+0.9*sparkle);',
      ' float crest=smoothstep(0.72,0.98,w3)*0.22*(1.0-smoothstep(8.0,70.0,dist)); col+=vec3(0.65,0.95,0.92)*crest;',
      ' float far=smoothstep(700.0,1900.0,z); col=mix(col,vec3(0.72,0.68,0.60),far*0.75);',
      ' gl_FragColor=vec4(col,1.0);',
      ' #include <tonemapping_fragment>',
      ' #include <colorspace_fragment>',
      '}'
    ].join('\n')
  });
  const ocean = new THREE.Mesh(oceanGeo, oceanMat); ocean.position.set(51.5 + 625, -0.1, 800); ocean.frustumCulled = false; group.add(ocean);
  const foamTex = canvasTexture(256, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (let k = 0; k < 7; k++) {
      g.strokeStyle = 'rgba(255,255,246,' + (0.28 + rng() * 0.35) + ')'; g.lineWidth = 3 + rng() * 6; g.beginPath();
      for (let x = 0; x <= w; x += 8) { const y = k * 74 + 20 + Math.sin(x * 0.055 + k * 1.3) * 18 + Math.sin(x * 0.13 + k) * 6; if (x === 0) g.moveTo(x, y); else g.lineTo(x, y); } g.stroke();
    }
  }, { repeat: true });
  const foamMat = new THREE.MeshBasicMaterial({ map: cloneRepeat(foamTex, 1, 30), transparent: true, opacity: 0.78, depthWrite: false, color: 0xffffff });
  const foam = flatPlane(6.2, 980, foamMat, 51.9, 323, 0.036, false); foam.renderOrder = 2; group.add(foam);
  group.add(flatPlane(2.6, 980, std(0xc9a77c, { roughness: 0.55, metalness: 0.08, transparent: true, opacity: 0.7 }), 50.2, 323, 0.028, false));

  // ---------- Architecture ----------
  const facadeCache = new Map();
  function facadeTexture(palIdx, floors, seed) {
    const key = palIdx + ':' + floors + ':' + (seed % 3);
    if (!facadeCache.has(key)) facadeCache.set(key, makeFacadeTexture(PALETTES[palIdx], floors, seed % 3));
    return facadeCache.get(key);
  }
  const trimMat = std(0xfff0d8, { roughness: 0.78 });
  const goldMat = std(0xffcd55, { roughness: 0.26, metalness: 0.72 });
  const roofMatCache = new Map();
  function roofMatOf(pi) { if (!roofMatCache.has(pi)) roofMatCache.set(pi, std(new THREE.Color(PALETTES[pi].wall).multiplyScalar(0.86), { roughness: 0.88 })); return roofMatCache.get(pi); }
  function addWallSign(b, x, y, z, w, h, text, bg, fg, accent, side = 1) {
    const tex = textTexture(text, { w: 1024, h: 192, bg, fg, accent, font: '900 104px Impact, Arial Black, sans-serif', border: 8 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    mesh.position.set(x, y, z); mesh.rotation.y = side * Math.PI / 2; b.add(mesh); return mesh;
  }
  function addBuilding(cfg) {
    const { x0, x1, z0, z1, floors, palIdx, name, shortName, wallBg, accent, roofSign, special, seed } = cfg;
    const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const h = 4.3 + floors * 3.05 + 1.25;
    const pal = PALETTES[palIdx];
    const baseTex = facadeTexture(palIdx, floors, seed);
    const texX = cloneRepeat(baseTex, Math.max(1, Math.round(d / 10.5)), 1, THREE.RepeatWrapping, THREE.ClampToEdgeWrapping);
    const texZ = cloneRepeat(baseTex, Math.max(1, Math.round(w / 10.5)), 1, THREE.RepeatWrapping, THREE.ClampToEdgeWrapping);
    const matX = std(0xffffff, { map: texX, roughness: 0.86 });
    const matZ = std(0xffffff, { map: texZ, roughness: 0.86 });
    const rm = roofMatOf(palIdx);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [matX, matX, rm, rm, matZ, matZ]);
    mesh.position.set(cx, h / 2 + 0.02, cz); mesh.castShadow = true; mesh.receiveShadow = true; group.add(mesh);
    addCollider(x0, x1, z0, z1, h);
    addBox(group, w + 0.45, 0.36, d + 0.45, trimMat, cx, h + 0.18, cz);
    addBox(group, w * 0.36, 1.25, d * 0.24, std(new THREE.Color(pal.trim).multiplyScalar(0.94), { roughness: 0.8 }), cx - w * 0.14, h + 1.0, cz + d * 0.18);
    if (!special) {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 1.7, 14), std(0x9b6f52, { roughness: 0.76 })); tank.position.set(cx + w * 0.12, h + 1.2, cz - d * 0.22); tank.castShadow = true; group.add(tank);
      addBox(group, 0.1, 0.8, 0.1, std(0x4e3626), cx + w * 0.12 - 0.5, h + 0.45, cz - d * 0.22);
      addBox(group, 0.1, 0.8, 0.1, std(0x4e3626), cx + w * 0.12 + 0.5, h + 0.45, cz - d * 0.22);
    }
    const accentHex = accent || pal.accent;
    const accentMat = std(accentHex, { roughness: 0.68 });
    if (cfg.frontRow) {
      const awningMat = std(accentHex, { roughness: 0.74 });
      const count = Math.max(2, Math.round(d / 22));
      for (let k = 0; k < count; k++) {
        const az = z0 + (k + 0.5) * d / count;
        const aw = Math.min(d / count * 0.58, 7.2);
        addBox(group, 1.45, 0.11, aw, awningMat, x1 + 0.66, 3.45, az, { rz: -0.25 });
        addBox(group, 0.09, 0.28, aw, std(pal.trim, { roughness: 0.8 }), x1 + 1.31, 3.11, az);
      }
      if (name) {
        const bg = wallBg || '#1c6a75';
        const sw = Math.min(Math.max(6.4, d * 0.36), 12.5);
        const sy = special ? h - 1.6 : h - 1.8;
        addWallSign(group, x1 + 0.07, sy, cz, sw, sw * 0.185, name, bg, '#fff3d6', accentHex, 1);
      }
      if (shortName) {
        const signTex = verticalSignTexture(shortName, { bg: special ? '#161316' : '#18212b', fg: special ? '#ffd96d' : pal.trim, accent: special ? '#ffd055' : accentHex });
        const sh = special ? 8.2 : Math.min(7.4, Math.max(4.8, h * 0.34));
        const sw = sh * 144 / 512;
        const sy = Math.min(h - 2.2, Math.max(6.6, h * 0.56));
        const sz = z0 + Math.min(5.0, d * 0.24);
        const blade = new THREE.Group(); blade.position.set(x1 + 0.72, sy, sz); group.add(blade);
        addBox(blade, 1.7, sh + 0.3, 0.16, std(0x1b1d22, { roughness: 0.5, metalness: 0.3 }), 0, 0, 0);
        const sm = new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false });
        const s1 = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), sm); s1.position.z = 0.1; blade.add(s1);
        const s2 = s1.clone(); s2.position.z = -0.1; s2.rotation.y = Math.PI; blade.add(s2);
        addBox(blade, 0.32, 0.13, 0.38, std(0x343a40, { metalness: 0.4 }), -0.95, sh * 0.34, 0);
        addBox(blade, 0.32, 0.13, 0.38, std(0x343a40, { metalness: 0.4 }), -0.95, -sh * 0.34, 0);
      }
      if (roofSign) {
        const subText = special ? "DON PESCADO'S GOLDEN MILE" : 'MARIGOLD BEACH  •  VACANCY';
        const tex = textTexture(name, { w: 1280, h: 256, bg: special ? '#171417' : '#b43d60', fg: special ? '#ffdd7d' : '#fff1d2', accent: '#ffd15a', sub: subText, font: '900 128px Impact, Arial Black, sans-serif', border: 10 });
        const rw = special ? 13.5 : 11.8, rh = rw * 0.2;
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(rw, rh), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
        sign.position.set(x1 - 2.4, h + 3.4, cz); sign.rotation.y = Math.PI / 2; group.add(sign);
        const back = new THREE.Mesh(new THREE.BoxGeometry(0.24, rh + 0.3, rw + 0.3), std(0x1e2d36, { roughness: 0.6, metalness: 0.3 })); back.position.set(x1 - 2.56, h + 3.4, cz); group.add(back);
        for (const dz of [-rw * 0.34, rw * 0.34]) { addBox(group, 0.16, 3.2, 0.16, std(0x26343d, { metalness: 0.4 }), x1 - 2.7, h + 1.55, cz + dz); addBox(group, 0.12, 0.12, 2.0, std(0x26343d), x1 - 2.66, h + 2.6, cz + dz); }
      }
    } else if (seed % 2 === 0) {
      addBox(group, 0.9, 0.1, Math.min(d * 0.4, 6), accentMat, x1 + 0.45, 3.2, cz + (seed % 3 - 1) * d * 0.15, { rz: -0.22 });
    }
    if (special) {
      const cols = [z0 + 7, z0 + d * 0.34, z0 + d * 0.66, z1 - 7];
      for (const czc of cols) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 4.75, 10), goldMat); col.position.set(x1 + 0.52, 2.42, czc); col.castShadow = true; group.add(col);
        addBox(group, 0.56, 0.24, 0.56, goldMat, x1 + 0.52, 4.84, czc); addBox(group, 0.58, 0.22, 0.58, goldMat, x1 + 0.52, 0.16, czc);
        addCollider(x1, x1 + 0.86, czc - 0.3, czc + 0.3, 4.8);
      }
      const carpet = flatPlane(3.6, 16, std(0xa72e46, { roughness: 0.94 }), x1 + 2.0, z0 + d * 0.5, 0.032, false); group.add(carpet);
      group.add(flatPlane(0.16, 16, std(0xffd15a, { roughness: 0.7 }), x1 + 0.34, z0 + d * 0.5, 0.034, false)); group.add(flatPlane(0.16, 16, std(0xffd15a, { roughness: 0.7 }), x1 + 3.66, z0 + d * 0.5, 0.034, false));
      for (const dz of [z0 + 3.5, z1 - 3.5]) { const fin = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 9), goldMat); fin.position.set(x1 - 1.5, h + 0.75, dz); group.add(fin); addBox(group, 0.6, 0.75, 0.6, std(pal.wall, { roughness: 0.6 }), x1 - 1.5, h + 0.45, dz); }
    }
    return { mesh, h, w, d };
  }

  for (let r = 0; r < 5; r++) {
    for (const cfg of FRONT_ROW[r]) {
      const palIdx = PAL_BY_KEY[cfg.pal] ?? 0;
      addBuilding({ ...cfg, x0: -36, x1: -20, floors: cfg.floors, palIdx, frontRow: true, seed: r * 7 + Math.round(cfg.z0) });
    }
  }
  function intersects(a, b) { return a.x0 < b.x1 && a.x1 > b.x0 && a.z0 < b.z1 && a.z1 > b.z0; }
  const reserved = [
    { x0: -38, x1: -15, z0: 118, z1: 158 },
    { x0: -104, x1: -91, z0: 308, z1: 336 },
    { x0: -80, x1: -48, z0: 248, z1: 402 }
  ];
  function fits(x0, x1, z0, z1) { const rect = { x0, x1, z0, z1 }; return !reserved.some((r) => intersects(rect, r)); }
  for (let r = 0; r < 5; r++) {
    const [rz0, rz1] = ROW_RANGES[r];
    for (let c = 0; c < 3; c++) {
      const [cx0, cx1] = COL_RANGES[c];
      if (r === 2 && c === 2) continue;
      const n = c === 0 ? 3 : (c === 1 ? 3 : 2);
      const gap = 2.4; const span = (rz1 - rz0 - gap * (n - 1)) / n;
      for (let k = 0; k < n; k++) {
        const pz0 = rz0 + k * (span + gap), pz1 = pz0 + span;
        const splitX = c > 0 && rng() < 0.55;
        const pieces = splitX ? [[cx0, (cx0 + cx1) / 2 - 0.9], [(cx0 + cx1) / 2 + 0.9, cx1]] : [[cx0, cx1]];
        for (const [px0, px1] of pieces) {
          const ax0 = px0 + 0.8 + rng() * 0.5, ax1 = px1 - 0.8 - rng() * 0.5, az0 = pz0 + 0.8, az1 = pz1 - 0.8;
          if (ax1 - ax0 < 8 || az1 - az0 < 12) continue;
          if (!fits(ax0, ax1, az0, az1)) continue;
          const floors = Math.max(2, Math.round((r === 4 ? 5 : (c === 1 ? 4 : 3)) + rng() * (c === 1 ? 4 : 3)));
          const palIdx = Math.floor(rng() * 9);
          addBuilding({ x0: ax0, x1: ax1, z0: az0, z1: az1, floors, palIdx, frontRow: false, seed: r * 53 + c * 17 + k * 7 });
        }
      }
    }
  }

  // ---------- Downtown Marigold skyline ----------
  const towerCache = [makeTowerTexture(0), makeTowerTexture(1), makeTowerTexture(2), makeTowerTexture(3), makeTowerTexture(4)];
  const towerAccent = ['#ff8ba8', '#5bd9cb', '#ffd15b', '#b998f2', '#ff9a5a', '#f4e6c9'];
  function addTower(x, z, w, d, h, ti, seed, opts = {}) {
    const tex = towerCache[ti % towerCache.length];
    const tx = cloneRepeat(tex, Math.max(1, Math.round(d / 12)), Math.max(1, Math.round(h / 27)));
    const tz = cloneRepeat(tex, Math.max(1, Math.round(w / 12)), Math.max(1, Math.round(h / 27)));
    const mx = std(0xffffff, { map: tx, roughness: 0.42, metalness: 0.2, emissive: 0x233344, emissiveIntensity: 0.14 });
    const mz = std(0xffffff, { map: tz, roughness: 0.42, metalness: 0.2, emissive: 0x233344, emissiveIntensity: 0.14 });
    const cap = std(0xf0ddc2, { roughness: 0.72 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [mx, mx, cap, cap, mz, mz]); mesh.position.set(x, h / 2, z); group.add(mesh);
    addBox(group, w * 0.74, 2.2, d * 0.74, std(0xf2e1c9, { roughness: 0.7 }), x, h + 1.1, z);
    addBox(group, w * 0.44, 2.6, d * 0.44, std(towerAccent[(ti + 1) % 6], { roughness: 0.62 }), x, h + 3.5, z);
    addBox(group, 0.2, 7.5 + (seed % 4) * 1.7, 0.2, std(0xdedbd2, { metalness: 0.5, roughness: 0.32 }), x, h + 8.0, z);
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 6), glow(0xff697d)); beacon.position.set(x, h + 12.0 + (seed % 4) * 0.85, z); group.add(beacon);
    addBox(group, w * 0.1, Math.min(h * 0.42, 34), 0.13, glow(towerAccent[seed % 6]), x + w * 0.27, h * 0.7, z - d / 2 - 0.08, { cast: false });
    if (opts.sign) {
      const st = textTexture(opts.sign, { w: 1024, h: 192, bg: '#142336', fg: '#ffe7ae', accent: '#ffc45a', font: '900 112px Impact, Arial Black, sans-serif', border: 8 });
      const sp = new THREE.Mesh(new THREE.PlaneGeometry(opts.signW || 13.5, (opts.signW || 13.5) * 0.19), new THREE.MeshBasicMaterial({ map: st, toneMapped: false })); sp.position.set(x, h - (opts.signY || 8), z - d / 2 - 0.13); sp.rotation.y = Math.PI; group.add(sp);
    }
    return mesh;
  }
  const towers = [
    [-29, 888, 25, 23, 96, 0, 1, { sign: 'MARIGOLD', signW: 15, signY: 13 }],
    [22, 916, 21, 22, 78, 2, 2, { sign: 'SUNSET', signW: 9 }],
    [-62, 902, 27, 24, 122, 1, 3], [-96, 882, 26, 23, 68, 2, 4], [-130, 925, 28, 26, 105, 3, 5],
    [-47, 966, 25, 22, 138, 0, 6, { sign: 'VICE', signW: 10 }], [0, 1006, 32, 25, 152, 1, 7, { sign: 'PELICAN', signW: 13 }],
    [43, 974, 23, 24, 92, 3, 8], [-80, 984, 26, 24, 102, 4, 9], [-116, 1005, 26, 24, 134, 2, 10],
    [62, 1028, 25, 24, 116, 1, 11], [-152, 973, 24, 22, 84, 0, 12], [15, 1044, 20, 21, 120, 4, 13],
    [-16, 1058, 24, 22, 128, 3, 14], [-178, 1028, 25, 24, 100, 2, 15], [72, 1086, 30, 26, 118, 0, 16]
  ];
  towers.forEach(([x, z, w, d, h, ti, seed, opts]) => addTower(x, z, w, d, h, ti, seed, opts || {}));
  {
    const tx = cloneRepeat(towerCache[0], 7, 5); const mat = std(0xffffff, { map: tx, roughness: 0.4, metalness: 0.22, emissive: 0x1c3041, emissiveIntensity: 0.14 });
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 13, 98, 20), mat); cyl.position.set(-73, 49, 1048); group.add(cyl);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(11.6, 20, 10), std(0xf3ddc2, { roughness: 0.55, metalness: 0.25 })); dome.position.set(-73, 98, 1048); dome.scale.y = 0.5; group.add(dome);
    addBox(group, 0.24, 16, 0.24, std(0xe4ded1, { metalness: 0.4 }), -73, 110, 1048);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.65, 10, 8), glow(0xff8f79)); orb.position.set(-73, 118, 1048); group.add(orb);
  }
  for (const sx of [-15.4, 15.4]) { addBox(group, 1.0, 8.8, 1.0, trimMat, sx, 4.4, 804); addBox(group, 1.3, 0.6, 1.3, std(0x1d7f85), sx, 0.3, 804); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), std(0xff789a)); cap.position.set(sx, 9.1, 804); group.add(cap); }
  addBox(group, 33.2, 1.15, 1.1, std(0x1d7f85, { roughness: 0.55 }), 0, 8.3, 804);
  {
    const gt = textTexture('DOWNTOWN MARIGOLD', { w: 1536, h: 224, bg: '#176b76', fg: '#fff0ce', accent: '#ffd15b', sub: 'SHOP • DINE • DISAPPEAR', font: '900 120px Impact, Arial Black, sans-serif', border: 8 });
    const gm = new THREE.MeshBasicMaterial({ map: gt, toneMapped: false });
    const gs = new THREE.Mesh(new THREE.PlaneGeometry(23, 3.35), gm); gs.position.set(0, 8.55, 803.42); gs.rotation.y = Math.PI; group.add(gs);
    const gs2 = new THREE.Mesh(new THREE.PlaneGeometry(23, 3.35), gm); gs2.position.set(0, 8.55, 804.58); group.add(gs2);
  }

  // ---------- Scenery ----------
  const ctx = { group, scene, colliders, addCollider, addUpdate, rng, WORLD, SPRAY_SHACKS, textures, addBuilding };
  decoratePier(ctx);
  decorateNature(ctx);
  const mergeInfo = mergeStaticWorld(group);

  // ---------- Collision + surface queries ----------
  function resolveCircle(x, z, r) {
    let hit = false;
    for (let pass = 0; pass < 2; pass++) {
      for (const c of colliders) {
        if (x < c.minX - r || x > c.maxX + r || z < c.minZ - r || z > c.maxZ + r) continue;
        const nx = Math.max(c.minX, Math.min(x, c.maxX));
        const nz = Math.max(c.minZ, Math.min(z, c.maxZ));
        const dx = x - nx, dz = z - nz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        hit = true;
        if (d2 > 0.00001) {
          const d = Math.sqrt(d2); const push = r - d;
          x += (dx / d) * push; z += (dz / d) * push;
        } else {
          const dl = x - c.minX, dr = c.maxX - x, dt = z - c.minZ, db = c.maxZ - z;
          const m = Math.min(dl, dr, dt, db);
          if (m === dl) x = c.minX - r; else if (m === dr) x = c.maxX + r; else if (m === dt) z = c.minZ - r; else z = c.maxZ + r;
        }
      }
    }
    return { x, z, hit };
  }
  function lineBlocked(ax, az, bx, bz) {
    const dx = bx - ax, dz = bz - az;
    for (const c of colliders) {
      if (c.h < 1.8) continue;
      let tmin = 0, tmax = 1;
      let ok = true;
      if (Math.abs(dx) < 1e-7) { if (ax < c.minX || ax > c.maxX) ok = false; }
      else { let t1 = (c.minX - ax) / dx, t2 = (c.maxX - ax) / dx; if (t1 > t2) { const q = t1; t1 = t2; t2 = q; } tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2); if (tmin > tmax) ok = false; }
      if (!ok) continue;
      if (Math.abs(dz) < 1e-7) { if (az < c.minZ || az > c.maxZ) ok = false; }
      else { let t1 = (c.minZ - az) / dz, t2 = (c.maxZ - az) / dz; if (t1 > t2) { const q = t1; t1 = t2; t2 = q; } tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2); if (tmin > tmax) ok = false; }
      if (ok) return true;
    }
    return false;
  }
  function surfaceAt(x, z) {
    const P = WORLD.pier;
    if (x >= 22 && x <= P.x1 && Math.abs(z - P.z) <= P.half) return 'pier';
    if (x > 51.5) return 'water';
    if (x > 18.7) return 'sand';
    if (Math.abs(x) <= 14.25) return 'road';
    if (x > 14.25) return 'promenade';
    for (const cz of WORLD.crossZ) if (Math.abs(z - cz) <= 6.2) return 'road';
    for (const sx of WORLD.innerX) if (Math.abs(x - sx) <= 5.2) return 'road';
    if (x >= WORLD.park.minX && x <= WORLD.park.maxX && z >= WORLD.park.minZ && z <= WORLD.park.maxZ) return 'grass';
    return 'sidewalk';
  }
  function onRoadOrPier(x, z) { const s = surfaceAt(x, z); return s === 'road' || s === 'pier'; }

  // ---------- Animation update ----------
  const camPos = new THREE.Vector2(0, -90);
  function update(time, dt, camera) {
    for (const fn of updaters) fn(dt, time);
    oceanMat.uniforms.uTime.value = time;
    camPos.set(camera.position.x, camera.position.z); oceanMat.uniforms.uCam.value.copy(camPos);
    foamMat.map.offset.y = -time * 0.035;
    skyRig.position.set(camera.position.x, 0, camera.position.z);
  }

  return {
    group, colliders, WORLD, SPRAY_SHACKS, textures, ctx,
    resolveCircle, lineBlocked, surfaceAt, onRoadOrPier, update,
    addCollider, skyRig, oceanMat, sunDir
  };
}
