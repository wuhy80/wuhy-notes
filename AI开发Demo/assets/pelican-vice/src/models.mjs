import * as THREE from 'three';
import { mergeDirect } from './merge-utils.mjs';

export const RARITY = [
  { name: 'COMMON', color: '#fff0d2', css: '#ffd28a' },
  { name: 'UNCOMMON', color: '#75ead0', css: '#65e0c1' },
  { name: 'RARE', color: '#70cbff', css: '#54c4ff' },
  { name: 'EPIC', color: '#ff83df', css: '#ff69d2' },
  { name: 'LEGENDARY', color: '#ffd45a', css: '#ffd45a' },
];

export const BIKE_SPECS = {
  guava: {
    id: 'guava', name: 'Guava Cruiser', rarity: 0, style: 'cruiser',
    frame: 0xff6b8b, accent: 0x22c7bd, tire: 0xf8e7c8, rim: 0xffd16b, saddle: 0xffe9cf,
    basket: true, fish: true, fenders: true, streamers: true, flag: 0x20bfb4,
    topSpeed: 22.5, accel: 10.5, handling: 1.14, payout: 180,
    blurb: 'Basket, bell, beach-ready.'
  },
  seafoam: {
    id: 'seafoam', name: 'Seafoam Step-Thru', rarity: 0, style: 'cruiser',
    frame: 0x31b7a7, accent: 0xffe2a0, tire: 0xf7ebd5, rim: 0xf2ce74, saddle: 0xf6dfbd,
    basket: true, fish: false, fenders: true, streamers: false, flag: 0xffd975,
    topSpeed: 21.8, accel: 10.2, handling: 1.12, payout: 210,
    blurb: 'A sensible ride for unreasonable behavior.'
  },
  tangerine: {
    id: 'tangerine', name: 'Tangerine Tank', rarity: 0, style: 'road',
    frame: 0xff8b3d, accent: 0x26323d, tire: 0x282d35, rim: 0xffc84d, saddle: 0x23282f,
    thick: true, topSpeed: 24.0, accel: 11.6, handling: 1.06, payout: 290,
    blurb: 'Loud paint. Louder exhaust.'
  },
  kelp: {
    id: 'kelp', name: 'Kelp Hauler', rarity: 0, style: 'cruiser',
    frame: 0x3f8061, accent: 0xe7c477, tire: 0xf1e0c3, rim: 0xd7b56b, saddle: 0x6b4128,
    basket: true, crate: true, surfboard: 0xf7c35b, fenders: true, streamers: false,
    topSpeed: 23.0, accel: 10.4, handling: 1.02, payout: 270,
    blurb: 'Smells faintly of low tide.'
  },
  banana: {
    id: 'banana', name: 'Banana Bolt', rarity: 1, style: 'road',
    frame: 0xffd83d, accent: 0x22303b, tire: 0x252a31, rim: 0xf7f0de, saddle: 0x262a2f,
    drops: true, topSpeed: 28.5, accel: 12.6, handling: 0.98, payout: 520,
    blurb: 'Slippery fast, suspiciously curved.'
  },
  flamingo: {
    id: 'flamingo', name: 'Flamingo Express', rarity: 1, style: 'cruiser',
    frame: 0xff5aa8, accent: 0xffd56b, tire: 0xfcf0e1, rim: 0xffd56b, saddle: 0xfaeee1,
    basket: true, fish: false, fenders: true, streamers: true, flag: 0xff6aac,
    longTail: true, topSpeed: 25.5, accel: 11.4, handling: 1.22, payout: 640,
    blurb: 'Sheer pink menace with a ribbon on top.'
  },
  ruby: {
    id: 'ruby', name: 'Ruby Rocket', rarity: 2, style: 'road',
    frame: 0xcf274f, accent: 0xffd16b, tire: 0x24262c, rim: 0xffd16b, saddle: 0x221f24,
    drops: true, battery: true, stripe: 0xffd16b,
    topSpeed: 31.5, accel: 13.6, handling: 0.98, payout: 1100,
    blurb: 'Roller-derby pedigree. Zero chill.'
  },
  marlin3: {
    id: 'marlin3', name: 'Marlin Mach 3', rarity: 2, style: 'aero',
    frame: 0x1c9cbc, accent: 0xfff2da, tire: 0x242c35, rim: 0xfb7cac, saddle: 0x22262d,
    battery: true, neon: 0xff5ba7, deepRim: true, topSpeed: 33.0, accel: 14.0, handling: 0.93, payout: 1250,
    blurb: 'Tour-de-coast speed with a naughty little battery.'
  },
  manta: {
    id: 'manta', name: 'Manta 9000', rarity: 3, style: 'aero',
    frame: 0x2948b9, accent: 0x50f3ff, tire: 0x1c222c, rim: 0x50f3ff, saddle: 0x1b1e30,
    battery: true, neon: 0xa358ff, deepRim: true, stripe: 0x50f3ff, fin: true,
    topSpeed: 37.0, accel: 16.0, handling: 0.9, payout: 2400,
    blurb: 'Electric-blue dream machine. Catches everything but feelings.'
  },
  marlin5: {
    id: 'marlin5', name: 'Marlin Mach 5', rarity: 4, style: 'aero',
    frame: 0xffc84a, accent: 0x1b191b, tire: 0x1e1b20, rim: 0xffe299, saddle: 0x1a1719,
    battery: true, neon: 0xffc84a, deepRim: true, gold: true, crown: true, streamers: true,
    topSpeed: 40.0, accel: 17.0, handling: 0.95, payout: 5000,
    blurb: "Don Pescado's solid-gold pride and joy."
  },
  interceptor: {
    id: 'interceptor', name: 'Bay Patrol Interceptor', rarity: 2, style: 'patrol',
    frame: 0xf3f4e8, accent: 0x34b39d, tire: 0x232a31, rim: 0xc9d5d3, saddle: 0x24292c,
    battery: true, patrol: true, topSpeed: 30.0, accel: 13.5, handling: 0.94, payout: 0,
    blurb: 'Official Bay Patrol issue. Please do not steal.'
  }
};

export const PELICAN_STYLES = {
  sonny: {
    shirt: 0xff5879, accent: 0x21c9c1, secondary: 0xffe27d, pants: 0x218d96,
    hat: 'none', glasses: 'aviator', frame: 0xffd35f, lens: 0x16323c, crest: 0xffe6a6,
    scarf: 0xffcf5c, scale: 1.05, flowers: true, star: true, name: 'Sonny Beaks'
  },
  mildred: {
    shirt: 0x2ca99f, accent: 0xffe6a5, secondary: 0xff7e76, pants: 0x277472,
    hat: 'sunhat', glasses: 'shades', frame: 0x29282b, lens: 0x253039, crest: 0xf6f0e1,
    pearls: true, scale: 0.98, flowers: true, name: 'Mildred Beakley'
  },
  chad: {
    shirt: 0xff943d, accent: 0x23b7bd, secondary: 0xffe571, pants: 0x1d6e8a,
    hat: 'visor', glasses: 'shades', frame: 0x1b2228, lens: 0x162733, crest: 0xffdf86,
    scale: 1.02, stripes: true, name: 'Chad Tidewater'
  },
  bianca: {
    shirt: 0xa46bdb, accent: 0xff71b7, secondary: 0xffe48d, pants: 0x623d90,
    hat: 'sunhat', glasses: 'aviator', frame: 0xffe08a, lens: 0x3f1e46, crest: 0xf9e3ff,
    scarf: 0xff8ec8, scale: 0.98, pearls: true, name: 'Bianca La Plume'
  },
  dwayne: {
    shirt: 0xffa72e, accent: 0x282d35, secondary: 0x7bd8c4, pants: 0x2b3137,
    hat: 'headband', glasses: 'none', crest: 0xffd378, scale: 1.1, eyebrows: true,
    chain: true, beard: true, name: "Dwayne 'The Gull' Sanders"
  },
  kelp: {
    shirt: 0x3e8363, accent: 0xf1ca79, secondary: 0xd95d4a, pants: 0x5d4b36,
    hat: 'captain', glasses: 'none', crest: 0xf3ead4, scale: 1.0,
    eyebrows: true, beard: true, pipe: false, name: 'Captain Kelp'
  },
  trixie: {
    shirt: 0x24272e, accent: 0xff5b9c, secondary: 0x5be3df, pants: 0x2d3039,
    hat: 'headband', glasses: 'aviator', frame: 0xff5b9c, lens: 0xff86c3, crest: 0xf7f0e4,
    scarf: 0xff5b9c, scale: 1.0, stripes: true, name: 'Trixie Marlin'
  },
  kai: {
    shirt: 0x536be0, accent: 0x56f0e8, secondary: 0xffffff, pants: 0x292a62,
    hat: 'surf', glasses: 'visor', frame: 0x1e2439, lens: 0x4eeaf8, crest: 0xe8e2ff,
    scale: 1.02, flowers: true, lei: true, name: 'Kai Manta'
  },
  lola: {
    shirt: 0xbd3154, accent: 0xffd16b, secondary: 0xff8da7, pants: 0x511d35,
    hat: 'none', glasses: 'aviator', frame: 0xffd16b, lens: 0x4d1827, crest: 0xffe9b8,
    scarf: 0xffd16b, scale: 0.97, star: true, name: 'Lola Lagoon'
  },
  gary: {
    shirt: 0x30a7c5, accent: 0xffda54, secondary: 0xf56d57, pants: 0x235889,
    hat: 'none', glasses: 'shades', frame: 0x1e2a35, lens: 0x142a38, crest: 0xffe492,
    scale: 1.0, stripes: true, name: 'Gary Gull'
  },
  marge: {
    shirt: 0xe37845, accent: 0x5bc3ad, secondary: 0xffe18b, pants: 0x76412e,
    hat: 'sunhat', glasses: 'shades', frame: 0xf3e4c8, lens: 0x2a2e35, crest: 0xf7f0e6,
    scale: 1.03, pearls: true, lei: true, name: 'Big Marge'
  },
  poppy: {
    shirt: 0xff7eaf, accent: 0x8b5cd6, secondary: 0xffe681, pants: 0x7a3d69,
    hat: 'none', glasses: 'aviator', frame: 0xffe681, lens: 0x4a2444, crest: 0xffe7f5,
    scarf: 0x8b5cd6, scale: 0.93, flowers: true, name: 'Poppy Paddle'
  },
  wally: {
    shirt: 0x63a37e, accent: 0xf4d27f, secondary: 0xe87758, pants: 0x4e5948,
    hat: 'bucket', glasses: 'none', crest: 0xeee7d9, scale: 1.02, beard: true,
    name: 'Wally Waddle'
  },
  don: {
    shirt: 0xf3efe4, accent: 0x17171a, secondary: 0xffca4d, pants: 0x1b1b20,
    hat: 'fedora', glasses: 'shades', frame: 0xffcf55, lens: 0x1c1a1d, crest: 0xf3ead8,
    chain: true, scale: 1.06, goldWatch: true, name: 'Don Pescado'
  },
  pearl: {
    shirt: 0x3bb59e, accent: 0xffe7a5, secondary: 0xf6f3e5, pants: 0x266b62,
    hat: 'police', glasses: 'shades', frame: 0x1f2a30, lens: 0x18242e, crest: 0xf2ead8,
    scale: 1.0, badge: true, name: 'Officer Pearl'
  }
};

export const SEAT_Y = 0.945;
export const SEAT_Z = -0.275;
export const BB_Y = 0.43;
export const BB_Z = 0.02;
export const CRANK_R = 0.17;
export const WHEEL_R = 0.38;

const Y_AXIS = new THREE.Vector3(0, 1, 0);
const X_AXIS = new THREE.Vector3(1, 0, 0);

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }

function standard(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.02, ...extra });
}

function glow(color, extra = {}) {
  return new THREE.MeshBasicMaterial({ color, toneMapped: false, ...extra });
}

function tubeMesh(a, b, r, material, segments = 8) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, segments), material);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(Y_AXIS, dir.normalize());
  return m;
}

function pathTube(points, r, material, segments = 16, radial = 8) {
  const curve = points.length === 3
    ? new THREE.QuadraticBezierCurve3(points[0], points[1], points[2])
    : new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, segments, r, radial, false), material);
}

function leafGeometry(len = 0.4, width = 0.14) {
  const g = new THREE.PlaneGeometry(width, len, 2, 5);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) + len / 2;
    const t = y / len;
    const taper = Math.pow(Math.sin(Math.PI * clamp(t, 0.001, 0.999)), 0.65);
    pos.setX(i, pos.getX(i) * (0.2 + taper));
    pos.setY(i, y);
    pos.setZ(i, Math.sin(t * Math.PI) * 0.03);
  }
  g.computeVertexNormals();
  return g;
}

function addLeaf(parent, geometry, material, pos, rot = [0, 0, 0]) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(...pos);
  m.rotation.set(...rot);
  parent.add(m);
  return m;
}

function makeTextTexture(text, bg, fg, w = 256, h = 96) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = fg;
  ctx.font = `900 ${Math.floor(h * 0.55)}px Arial Black, Impact, sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildWheel(spec, mats, isFront = false) {
  const group = new THREE.Group();
  const tireTube = spec.thick ? 0.058 : (spec.style === 'road' ? 0.038 : 0.048);
  const torusR = WHEEL_R - tireTube - 0.008;
  const tire = new THREE.Mesh(new THREE.TorusGeometry(torusR, tireTube, 10, 30), mats.tire);
  tire.rotation.y = Math.PI / 2;
  group.add(tire);
  // A little tread / whitewall stripe for the cruisers.
  if (spec.style === 'cruiser') {
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(torusR + 0.018, 0.015, 6, 28), mats.whitewall);
    stripe.rotation.y = Math.PI / 2;
    group.add(stripe);
  }
  const rimR = Math.max(0.21, torusR - tireTube - 0.022);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(rimR, spec.deepRim ? 0.034 : 0.018, 8, 28), mats.rim);
  rim.rotation.y = Math.PI / 2;
  group.add(rim);
  const spokeCount = spec.deepRim ? 6 : 8;
  const spokeLen = rimR * 2;
  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.012, spokeLen, 0.012), mats.spoke);
    spoke.rotation.x = (i / 4) * Math.PI;
    group.add(spoke);
  }
  if (spec.deepRim) {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(rimR * 0.8, rimR * 0.8, 0.022, 20), mats.accent);
    disc.rotation.z = Math.PI / 2;
    disc.material = mats.dark;
    group.add(disc);
    const ringTrim = new THREE.Mesh(new THREE.TorusGeometry(rimR * 0.65, 0.012, 5, 24), mats.accent);
    ringTrim.rotation.y = Math.PI / 2;
    group.add(ringTrim);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.15, 12), mats.chrome);
  hub.rotation.z = Math.PI / 2;
  group.add(hub);
  return group;
}

function buildBikeModel(spec, mats) {
  const bike = new THREE.Group();
  const add = (m) => { bike.add(m); return m; };
  const isRoad = spec.style === 'road' || spec.style === 'aero';
  const isCruiser = spec.style === 'cruiser';
  const tubeR = isRoad ? 0.029 : 0.042;
  const a = (x, y, z) => new THREE.Vector3(x, y, z);
  const rearAxle = a(0, WHEEL_R, -0.56);
  const frontAxle = a(0, WHEEL_R, 0.56);
  const bb = a(0, BB_Y, BB_Z);
  const seatTop = a(0, 0.84, -0.235);
  const headTop = a(0, 0.92, 0.40);
  const headLow = a(0, 0.72, 0.455);

  // Frame triangle / step-through curves.
  add(tubeMesh(bb, seatTop, tubeR, mats.frame));
  add(tubeMesh(bb, headLow, tubeR + (spec.battery ? 0.012 : 0), mats.frame));
  add(tubeMesh(seatTop, headTop, tubeR, mats.frame));
  add(tubeMesh(headLow, headTop, tubeR + 0.012, mats.frame));
  for (const s of [-1, 1]) {
    add(tubeMesh(a(s * 0.055, BB_Y, BB_Z), a(s * 0.055, WHEEL_R, -0.56), 0.023, mats.frame));
    add(tubeMesh(a(s * 0.055, WHEEL_R, -0.56), a(s * 0.035, 0.82, -0.23), 0.021, mats.frame));
  }
  if (isCruiser) {
    // Sweeping twin top tubes give the beach cruisers their relaxed silhouette.
    add(pathTube([a(0, 0.66, -0.17), a(0, 0.62, 0.1), a(0, 0.77, 0.39)], tubeR * 0.82, mats.frame));
    add(pathTube([a(0, 0.77, -0.2), a(0, 0.73, 0.06), a(0, 0.86, 0.39)], tubeR * 0.75, mats.frame));
  }
  // Bottom bracket shell and rear fender.
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.16, 12), mats.frame);
  shell.rotation.z = Math.PI / 2; shell.position.copy(bb); add(shell);
  if (spec.fenders) {
    for (const fp of [[0, WHEEL_R, -0.56, 0.72], [0, WHEEL_R, 0.56, 0.7]]) {
      const fender = new THREE.Mesh(new THREE.TorusGeometry(WHEEL_R - 0.005, 0.032, 6, 24, Math.PI * fp[3]), mats.frame);
      fender.rotation.y = Math.PI / 2; fender.rotation.x = -0.05; fender.position.set(fp[0], fp[1], fp[2]);
      if (fp[2] < 0) add(fender);
    }
  }
  // Gold / accent lug bands.
  if (spec.gold) {
    for (const p of [bb, seatTop, headTop, headLow]) {
      const lug = new THREE.Mesh(new THREE.SphereGeometry(isRoad ? 0.048 : 0.06, 10, 8), mats.chrome);
      lug.position.copy(p); add(lug);
    }
  }
  // Seatpost and saddle.
  add(tubeMesh(a(0, 0.82, -0.24), a(0, SEAT_Y - 0.02, SEAT_Z + 0.02), 0.028, mats.chrome));
  const saddle = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8), mats.saddle);
  saddle.scale.set(0.17, 0.052, isRoad ? 0.24 : 0.27);
  saddle.position.set(0, SEAT_Y + 0.005, SEAT_Z); add(saddle);
  // Battery / down tube fairing.
  if (spec.battery) {
    const pack = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.34, 4, 8), mats.dark);
    pack.position.set(0, 0.6, 0.255); pack.rotation.x = -0.74; add(pack);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.26, 0.025), glow(spec.neon || spec.accent));
    strip.position.set(0.066, 0.615, 0.285); strip.rotation.x = -0.74; add(strip);
    const strip2 = strip.clone(); strip2.position.x = -0.066; add(strip2);
  }
  if (spec.stripe) {
    const decal = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.045, 0.62), mats.accent);
    decal.position.set(0, 0.87, 0.09); decal.rotation.x = 0.24; add(decal);
  }
  // Crank group (spins with the pedals).
  const crank = new THREE.Group();
  crank.position.copy(bb);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.016, 6, 20), mats.chrome);
  ring.rotation.y = Math.PI / 2; ring.position.x = -0.11; crank.add(ring);
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.03, CRANK_R, 0.036), mats.chrome);
    arm.position.set(s * 0.125, s * CRANK_R / 2, 0); crank.add(arm);
    const pedal = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.03, 0.085), mats.dark);
    pedal.position.set(s * 0.215, s * CRANK_R, 0); crank.add(pedal);
  }
  add(crank);
  // Chain line.
  const chain = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.018, 0.97), mats.dark);
  chain.position.set(-0.125, 0.405, -0.27); add(chain);

  // Wheels.
  const rearWheel = buildWheel(spec, mats, false); rearWheel.position.copy(rearAxle); add(rearWheel);
  // Steering fork assembly lives around the head tube.
  const fork = new THREE.Group();
  fork.position.set(0, 0.9, 0.42);
  const fadd = (m) => { fork.add(m); return m; };
  fadd(tubeMesh(a(0, 0.0, 0.02), a(0, 0.17, 0.04), 0.034, mats.chrome));
  for (const s of [-1, 1]) {
    fadd(tubeMesh(a(s * 0.06, 0.0, 0.03), a(s * 0.06, WHEEL_R - 0.9, 0.14), isRoad ? 0.026 : 0.034, mats.frame));
  }
  // Handlebars.
  const barY = 0.2, barZ = 0.07;
  fadd(tubeMesh(a(-0.33, barY, barZ), a(0.33, barY, barZ), 0.026, mats.chrome));
  for (const s of [-1, 1]) {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.14, 10), mats.dark);
    grip.rotation.z = Math.PI / 2; grip.position.set(s * 0.3, barY, barZ); fadd(grip);
    if (spec.drops) {
      fadd(pathTube([a(s * 0.31, barY, barZ), a(s * 0.31, barY - 0.02, barZ + 0.13), a(s * 0.31, barY - 0.16, barZ + 0.09)], 0.023, mats.dark));
    }
  }
  if (spec.streamers) {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const col = i === 0 ? 0xffdf6e : (i === 1 ? 0x3bd9cc : 0xff7c9a);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.28, 0.012), standard(col, { roughness: 0.5 }));
        strip.position.set(s * (0.365 + i * 0.012), barY - 0.14, barZ - 0.03);
        strip.rotation.z = s * (0.15 + i * 0.09); strip.rotation.x = -0.1; fadd(strip);
      }
    }
  }
  // Front headlight + number plate.
  const lampMat = glow(0xfff2b0);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 8), lampMat);
  lamp.position.set(0, 0.07, 0.17); lamp.scale.z = 0.75; fadd(lamp);
  if (spec.patrol) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.045, 0.075), mats.dark);
    bar.position.set(0, barY + 0.07, barZ - 0.01); fadd(bar);
    const redMat = glow(0xff334d); const blueMat = glow(0x2b8dff);
    const r = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 8), redMat); r.position.set(-0.13, barY + 0.105, barZ - 0.01); fadd(r);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 8), blueMat); b.position.set(0.13, barY + 0.105, barZ - 0.01); fadd(b);
    for (const s of [-1, 1]) {
      const pannier = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.3, 0.32), mats.frame);
      pannier.position.set(s * 0.23, 0.55, -0.62); add(pannier);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.16, 0.24), mats.accent);
      panel.position.set(s * 0.32, 0.55, -0.62); add(panel);
    }
    bike.userData.siren = { redMat, blueMat, lampMat };
  }
  // Front basket with the catch of the day.
  if (spec.basket) {
    const basket = new THREE.Group();
    basket.position.set(0, -0.02, 0.31);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.27, 0.31), mats.basket);
    body.position.y = 0.05; basket.add(body);
    const inner = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.03, 0.24), mats.dark);
    inner.position.y = 0.185; basket.add(inner);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.035, 0.35), mats.basketRim);
    rim.position.y = 0.195; basket.add(rim);
    // Wicker weave hints.
    for (let i = -1; i <= 1; i++) {
      const weave = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.018, 0.012), mats.basketRim);
      weave.position.set(0, 0.06 + i * 0.06, 0.158); basket.add(weave);
    }
    if (spec.fish) {
      const fish = new THREE.Group();
      const bodyF = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), standard(0x8ad5ea, { metalness: 0.35, roughness: 0.35 }));
      bodyF.scale.set(0.085, 0.17, 0.055); bodyF.rotation.x = -0.45; fish.add(bodyF);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 4), standard(0x53b6d5, { metalness: 0.3, roughness: 0.4 }));
      tail.position.y = 0.21; tail.scale.z = 0.3; fish.add(tail);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 5), mats.dark); eye.position.set(0.052, 0.09, 0.04); fish.add(eye);
      fish.position.set(0.04, 0.13, 0); mergeDirect(fish); basket.add(fish);
    }
    mergeDirect(basket);
    fadd(basket);
  }
  if (spec.crate) {
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.3, 0.36), mats.basket);
    crate.position.set(0, 0.66, -0.64); add(crate);
    for (let i = 0; i < 3; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.02, 0.38), mats.basketRim);
      slat.position.set(0, 0.56 + i * 0.1, -0.64); add(slat);
    }
  }
  if (spec.surfboard) {
    const board = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 1.15, 4, 10), standard(spec.surfboard, { roughness: 0.4 }));
    deck.scale.z = 0.32; board.add(deck);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.05, 0.045), standard(0x27c4c0, { roughness: 0.45 }));
    stripe.position.z = 0.045; board.add(stripe);
    board.position.set(0.32, 1.12, -0.56); board.rotation.z = -0.23; board.rotation.x = -0.18;
    mergeDirect(board);
    add(board);
  }
  if (spec.fin) {
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.4, 4), mats.accent);
    fin.position.set(0, 0.88, -0.7); fin.rotation.x = 0.75; fin.scale.z = 0.32; add(fin);
  }
  if (spec.flag) {
    const pole = tubeMesh(a(0.2, 0.7, -0.63), a(0.2, 1.72, -0.69), 0.014, mats.chrome, 6); add(pole);
    const flagMat = standard(spec.flag, { side: THREE.DoubleSide, roughness: 0.75 });
    const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.lineTo(0.4, -0.06); shape.lineTo(0.28, -0.16); shape.lineTo(0.42, -0.26); shape.lineTo(0, -0.24); shape.closePath();
    const flagGeo = new THREE.ShapeGeometry(shape);
    const flag = new THREE.Mesh(flagGeo, flagMat);
    flag.position.set(0.2, 1.7, -0.69); flag.rotation.y = Math.PI / 2; flag.userData.baseY = Math.PI / 2; add(flag);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), mats.chrome); finial.position.set(0.2, 1.75, -0.69); add(finial);
    bike.userData.flags = [flag]; bike.userData.flagBase = [Math.PI / 2];
  }
  if (spec.longTail) {
    const pole = tubeMesh(a(0.25, 0.7, -0.66), a(0.25, 2.0, -0.74), 0.014, mats.chrome, 6); add(pole);
    const ribbonGeo = new THREE.PlaneGeometry(0.17, 0.58, 2, 5);
    const ribbon = new THREE.Mesh(ribbonGeo, standard(spec.accent, { side: THREE.DoubleSide }));
    ribbon.position.set(0.25, 1.76, -0.7); ribbon.rotation.y = Math.PI / 2; add(ribbon);
    bike.userData.flags = [ribbon]; bike.userData.flagBase = [Math.PI / 2];
  }
  if (spec.crown) {
    const crown = new THREE.Group();
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.085, 0.09, 10, 1, true), mats.chrome);
    band.material.side = THREE.DoubleSide; crown.add(band);
    for (let i = 0; i < 5; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.13, 5), mats.chrome);
      const ang = (i / 5) * Math.PI * 2;
      spike.position.set(Math.cos(ang) * 0.085, 0.1, Math.sin(ang) * 0.085); crown.add(spike);
    }
    crown.position.set(0, barY + 0.08, barZ + 0.14); crown.scale.setScalar(0.9); mergeDirect(crown); fadd(crown);
  }
  // A little badge plate for the patrol.
  if (spec.patrol) {
    const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.12), new THREE.MeshBasicMaterial({ map: makeTextTexture('BAY PATROL', '#f7f3e4', '#1d6f66'), toneMapped: true }));
    tag.position.set(0, 0.32, -0.9); tag.rotation.y = Math.PI; add(tag);
  }

  const frontWheel = buildWheel(spec, mats, true);
  frontWheel.position.set(0, WHEEL_R - 0.9, 0.14);
  fork.add(frontWheel);
  if (spec.fenders) {
    const frontFender = new THREE.Mesh(new THREE.TorusGeometry(WHEEL_R - 0.005, 0.032, 6, 24, Math.PI * 0.72), mats.frame);
    frontFender.rotation.y = Math.PI / 2; frontFender.rotation.x = -0.05;
    frontFender.position.copy(frontWheel.position); fork.add(frontFender);
  }
  bike.add(fork);
  bike.userData.fork = fork;
  bike.userData.rearWheel = rearWheel;
  bike.userData.frontWheel = frontWheel;
  bike.userData.crank = crank;
  return bike;
}

function buildPelican(style) {
  const group = new THREE.Group();
  const s = style || PELICAN_STYLES.sonny;
  const white = standard(0xfff8ec, { roughness: 0.86 });
  const warm = standard(0xf1e3d2, { roughness: 0.9 });
  const shirtMat = standard(s.shirt, { roughness: 0.82 });
  const accentMat = standard(s.accent, { roughness: 0.72 });
  const secondaryMat = standard(s.secondary || 0xffe27d, { roughness: 0.7 });
  const pantsMat = standard(s.pants || s.accent, { roughness: 0.82 });
  const legMat = standard(0xff9b32, { roughness: 0.66 });
  const legDark = standard(0xdc7624, { roughness: 0.7 });
  const billMat = standard(0xffb331, { roughness: 0.46, metalness: 0.02 });
  const billTipMat = standard(0xee6b2f, { roughness: 0.45 });
  const pouchMat = standard(0xff8e52, { roughness: 0.58 });
  const pouchLight = standard(0xffb178, { roughness: 0.62 });
  const dark = standard(0x1d2329, { roughness: 0.55 });
  const gold = standard(0xffcf58, { roughness: 0.28, metalness: 0.72 });
  const leafGeoShort = leafGeometry(0.34, 0.13);
  const leafGeoMid = leafGeometry(0.46, 0.16);
  const leafGeoLong = leafGeometry(0.58, 0.18);
  const featherMat = new THREE.MeshStandardMaterial({ color: 0xfff7ea, roughness: 0.9, side: THREE.DoubleSide });
  const featherShadeMat = new THREE.MeshStandardMaterial({ color: 0xe8dccb, roughness: 0.9, side: THREE.DoubleSide });
  let scarfTailMeshes = [];
  const crestMat = new THREE.MeshStandardMaterial({ color: s.crest || 0xffe6a6, roughness: 0.85, side: THREE.DoubleSide });

  const torso = new THREE.Group();
  group.add(torso);
  torso.rotation.x = 0.14;

  // Round, slightly pear-shaped body dressed in a loud shirt.
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), shirtMat);
  body.scale.set(0.42, 0.52, 0.46); body.position.set(0, 0.48, 0.0); body.rotation.x = 0.16; torso.add(body);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), shirtMat);
  belly.scale.set(0.36, 0.35, 0.36); belly.position.set(0, 0.31, 0.08); torso.add(belly);
  // White chest bib / open collar.
  const bib = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), white);
  bib.scale.set(0.2, 0.29, 0.075); bib.position.set(0, 0.55, 0.345); bib.rotation.x = -0.15; torso.add(bib);
  const collarL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.26, 0.04), accentMat);
  collarL.position.set(-0.13, 0.72, 0.3); collarL.rotation.z = -0.45; collarL.rotation.x = -0.3; torso.add(collarL);
  const collarR = collarL.clone(); collarR.position.x = 0.13; collarR.rotation.z = 0.45; torso.add(collarR);
  // Loud floral / stripe details on the shirt.
  if (s.flowers) {
    const spots = [[-0.27, 0.56, 0.26], [0.27, 0.47, 0.26], [-0.23, 0.33, 0.3], [0.31, 0.66, 0.14], [-0.33, 0.7, 0.1], [0.18, 0.3, 0.34], [-0.31, 0.42, 0.19], [0.3, 0.38, 0.2]];
    spots.forEach((p, i) => {
      const flower = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 5), i % 2 ? secondaryMat : accentMat);
      flower.position.set(...p); torso.add(flower);
      if (i % 2 === 0) {
        const center = new THREE.Mesh(new THREE.SphereGeometry(0.014, 5, 4), secondaryMat);
        center.position.set(p[0], p[1], p[2] + 0.024); torso.add(center);
      }
    });
  }
  if (s.stripes) {
    for (const y of [0.34, 0.56, 0.72]) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.4 - (y - 0.34) * 0.22, 0.022, 5, 20, Math.PI * 0.95), accentMat);
      band.position.set(0, y, 0); band.rotation.x = Math.PI / 2; band.rotation.z = Math.PI * 0.025; band.scale.z = 1.08; torso.add(band);
    }
  }
  // Tail fan.
  const tailGroup = new THREE.Group(); tailGroup.position.set(0, 0.38, -0.34); torso.add(tailGroup);
  addLeaf(tailGroup, leafGeoMid, featherMat, [0, 0, 0], [-1.78, 0, 0]);
  addLeaf(tailGroup, leafGeoLong, featherShadeMat, [-0.09, -0.02, -0.01], [-1.88, 0.28, -0.1]);
  addLeaf(tailGroup, leafGeoLong, featherMat, [0.09, -0.02, -0.01], [-1.88, -0.28, 0.1]);
  // Wing arms made of sleeve + forearm feathers, reaching to the bars.
  const armParts = [];
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Vector3(side * 0.35, 0.66, 0.11);
    const grip = new THREE.Vector3(side * 0.3, 0.115, 0.69);
    const dir = new THREE.Vector3().subVectors(grip, shoulder);
    const len = dir.length();
    const sleeveLen = len * 0.46;
    const foreLen = len * 0.54;
    const joint = shoulder.clone().addScaledVector(dir, 0.46);
    const shoulderBall = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 10), shirtMat);
    shoulderBall.position.copy(shoulder); shoulderBall.scale.set(1, 0.95, 1); torso.add(shoulderBall);
    const sleeve = tubeMesh(shoulder, joint, 0.105, shirtMat, 10); sleeve.scale.z = 1.0; torso.add(sleeve);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.022, 6, 14), accentMat);
    cuff.position.copy(joint); cuff.quaternion.setFromUnitVectors(Y_AXIS, dir.clone().normalize()); torso.add(cuff);
    const forearm = tubeMesh(joint, grip, 0.072, white, 10); torso.add(forearm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), white);
    hand.position.copy(grip); hand.scale.set(1.05, 0.8, 1.05); torso.add(hand);
    for (let i = -1; i <= 1; i++) {
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.16, 5), featherShadeMat);
      tip.position.set(grip.x + i * 0.045, grip.y - 0.06, grip.z - 0.05);
      tip.rotation.x = 2.25; tip.rotation.z = i * 0.2; torso.add(tip);
    }
    armParts.push({ shoulder, grip });
  }

  // Neck.
  const neck1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.22, 5, 12), white);
  neck1.position.set(0, 0.82, 0.13); neck1.rotation.x = 0.38; torso.add(neck1);
  const neckRuff = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.055, 7, 18, Math.PI * 1.25), white);
  neckRuff.position.set(0, 0.79, 0.16); neckRuff.rotation.x = Math.PI / 2 - 0.25; neckRuff.rotation.z = -Math.PI * 0.62; torso.add(neckRuff);
  if (s.scarf) {
    const scarfMat = new THREE.MeshStandardMaterial({ color: s.scarf, roughness: 0.8, side: THREE.DoubleSide });
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.048, 6, 18), scarfMat);
    scarfRing.position.set(0, 0.78, 0.15); scarfRing.rotation.x = Math.PI / 2 - 0.35; torso.add(scarfRing);
    const scarfKnot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), scarfMat); scarfKnot.position.set(-0.13, 0.76, 0.22); torso.add(scarfKnot);
    const tails = [];
    for (let i = 0; i < 2; i++) {
      const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.66, 1, 5), scarfMat);
      sc.geometry.translate(0, -0.3, 0);
      sc.position.set(-0.15 - i * 0.035, 0.75, 0.18); sc.rotation.x = 1.25 + i * 0.15; sc.rotation.z = 0.18 + i * 0.16;
      torso.add(sc); tails.push(sc);
    }
    group.userData.scarfTails = tails; scarfTailMeshes = tails;
  }
  if (s.chain) {
    const chain = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.022, 6, 22, Math.PI * 1.15), gold);
    chain.position.set(0, 0.74, 0.16); chain.rotation.x = Math.PI / 2 - 0.3; chain.rotation.z = Math.PI * 0.92; torso.add(chain);
  }
  if (s.lei) {
    for (let i = 0; i < 11; i++) {
      const ang = (i / 11) * Math.PI * 2;
      const col = i % 3 === 0 ? 0xff6e9f : (i % 3 === 1 ? 0xffe06d : 0xfff7ea);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.06, 7, 5), standard(col, { roughness: 0.7 }));
      fl.position.set(Math.cos(ang) * 0.26, 0.72 - Math.sin(ang) * 0.08, 0.17 + Math.sin(ang) * 0.13); torso.add(fl);
    }
  }

  // Head and that magnificent beak.
  const head = new THREE.Group();
  head.position.set(0, 1.01, 0.22); torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), white);
  skull.scale.set(0.26, 0.238, 0.27); skull.position.set(0, 0.03, 0); head.add(skull);
  const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), white); cheekL.position.set(-0.17, 0.0, 0.08); head.add(cheekL);
  const cheekR = cheekL.clone(); cheekR.position.x = 0.17; head.add(cheekR);
  // Eyes.
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.064, 12, 10), standard(0xffffff, { roughness: 0.3 }));
    eye.position.set(side * 0.125, 0.085, 0.21); eye.scale.set(0.82, 1, 0.72); head.add(eye);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 8), standard(0x1b1a1d, { roughness: 0.25 }));
    pupil.position.set(side * 0.138, 0.088, 0.264); head.add(pupil);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 5), glow(0xffffff));
    glint.position.set(side * 0.126, 0.105, 0.289); head.add(glint);
    // Angled eyebrow for permanent swagger.
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.025, 0.03), dark);
    brow.position.set(side * 0.125, 0.165, 0.22); brow.rotation.z = side * 0.18; brow.rotation.y = side * 0.2; head.add(brow);
  }
  // Eyewear.
  if (s.glasses !== 'none' && s.glasses !== 'visor') {
    const frameMat = standard(s.frame || 0xffd35f, { roughness: 0.3, metalness: 0.65 });
    const lensMat = standard(s.lens || 0x16323c, { roughness: 0.08, metalness: 0.55 });
    for (const side of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), lensMat);
      lens.scale.set(0.105, 0.066, 0.028); lens.position.set(side * 0.125, 0.087, 0.252); lens.rotation.y = side * 0.22; head.add(lens);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.074, 0.014, 6, 16), frameMat);
      rim.scale.set(1.3, 0.86, 1); rim.position.set(side * 0.125, 0.087, 0.267); rim.rotation.y = side * 0.22; head.add(rim);
      const temple = tubeMesh(new THREE.Vector3(side * 0.2, 0.1, 0.24), new THREE.Vector3(side * 0.255, 0.1, 0.04), 0.013, frameMat, 6); head.add(temple);
      const shine = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.012, 0.01), glow(0xffffff));
      shine.position.set(side * 0.115 - 0.015, 0.112, 0.282); shine.rotation.z = -0.45; head.add(shine);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.025), frameMat); bridge.position.set(0, 0.097, 0.272); head.add(bridge);
  } else if (s.glasses === 'visor') {
    const visorMat = standard(s.lens || 0x35dbe8, { roughness: 0.12, metalness: 0.55 });
    const visor = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), visorMat);
    visor.scale.set(0.275, 0.13, 0.25); visor.position.set(0, 0.09, 0.055); head.add(visor);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.03, 0.035), dark); frame.position.set(0, 0.14, 0.24); head.add(frame);
    const glint = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.017, 0.01), glow(0xffffff)); glint.position.set(-0.08, 0.125, 0.285); glint.rotation.z = -0.25; head.add(glint);
  }
  // The great orange bill.
  const beak = new THREE.Group(); beak.position.set(0, -0.005, 0.17); head.add(beak);
  const billGeo = new THREE.CylinderGeometry(0.062, 0.178, 0.82, 10, 2);
  billGeo.rotateX(Math.PI / 2);
  billGeo.scale(1, 0.46, 1);
  const bill = new THREE.Mesh(billGeo, billMat); bill.position.set(0, 0.015, 0.46); beak.add(bill);
  const billRidge = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.028, 0.66), standard(0xffcb55, { roughness: 0.42 }));
  billRidge.position.set(0, 0.068, 0.51); beak.add(billRidge);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), billTipMat);
  tip.scale.set(0.95, 0.62, 1.0); tip.position.set(0, 0.0, 0.875); beak.add(tip);
  const hook = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.15, 7), billTipMat);
  hook.position.set(0, -0.065, 0.89); hook.rotation.x = Math.PI + 0.28; beak.add(hook);
  const beakNostrilL = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 5), dark); beakNostrilL.position.set(-0.052, 0.055, 0.23); beak.add(beakNostrilL);
  const beakNostrilR = beakNostrilL.clone(); beakNostrilR.position.x = 0.052; beak.add(beakNostrilR);
  const pouchGroup = new THREE.Group(); pouchGroup.position.set(0, -0.01, 0.08); beak.add(pouchGroup);
  const pouchMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 22, 16), pouchMat);
  pouchMesh.scale.set(0.163, 0.205, 0.46); pouchMesh.position.set(0, -0.135, 0.345); pouchGroup.add(pouchMesh);
  const pouchHighlight = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), pouchLight);
  pouchHighlight.scale.set(0.1, 0.115, 0.26); pouchHighlight.position.set(0, -0.12, 0.405); pouchGroup.add(pouchHighlight);
  const pouchRimL = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.63, 8), billMat);
  pouchRimL.rotation.x = Math.PI / 2; pouchRimL.scale.set(0.9, 1, 0.55); pouchRimL.position.set(-0.125, -0.04, 0.4); pouchGroup.add(pouchRimL);
  const pouchRimR = pouchRimL.clone(); pouchRimR.position.x = 0.125; pouchGroup.add(pouchRimR);
  // A slight wobble hinge on the lower jaw.
  const pouchBaseY = 1;

  // Feather crest / hats.
  const crestGroup = new THREE.Group(); crestGroup.position.set(0, 0.21, -0.03); head.add(crestGroup);
  addLeaf(crestGroup, leafGeoMid, crestMat, [0, 0, 0], [-1.08, 0.15, 0.02]);
  addLeaf(crestGroup, leafGeoLong, crestMat, [-0.06, -0.01, -0.03], [-1.32, 0.42, 0.16]);
  addLeaf(crestGroup, leafGeoMid, crestMat, [0.07, -0.01, -0.02], [-1.25, -0.35, -0.15]);
  addLeaf(crestGroup, leafGeoShort, crestMat, [0.0, -0.03, -0.06], [-1.52, 0.05, 0.0]);

  const hat = s.hat || 'none';
  if (hat === 'sunhat') {
    const straw = standard(0xf2db9f, { roughness: 0.84 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.45, 0.032, 24), straw);
    brim.position.set(0, 0.245, 0.02); brim.rotation.z = -0.06; head.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.255, 0.16, 18), straw);
    crown.position.set(0.01, 0.33, 0.0); crown.rotation.z = -0.06; head.add(crown);
    const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.258, 0.258, 0.055, 18), secondaryMat);
    ribbon.position.set(0.01, 0.285, 0.0); ribbon.rotation.z = -0.06; head.add(ribbon);
  } else if (hat === 'fedora') {
    const felt = standard(s.accent, { roughness: 0.86 });
    const bandMat = standard(s.secondary || 0xffca4d, { roughness: 0.4, metalness: 0.35 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.034, 24), felt);
    brim.position.set(0, 0.245, 0.02); brim.rotation.z = 0.08; brim.rotation.x = 0.06; head.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.225, 0.2, 18), felt);
    crown.position.set(0.01, 0.355, -0.005); crown.rotation.z = 0.08; head.add(crown);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.228, 0.228, 0.06, 18), bandMat);
    band.position.set(0.01, 0.29, -0.005); band.rotation.z = 0.08; head.add(band);
  } else if (hat === 'captain') {
    const capWhite = standard(0xf7f3e8, { roughness: 0.72 });
    const peak = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.032, 22), capWhite);
    peak.position.set(0, 0.26, 0.03); peak.rotation.z = -0.05; head.add(peak);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.24, 0.14, 18), capWhite);
    crown.position.set(0, 0.33, 0.01); crown.rotation.z = -0.05; head.add(crown);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.243, 0.243, 0.045, 18), dark); band.position.set(0, 0.28, 0.01); head.add(band);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.032, 0.2), dark); visor.position.set(0, 0.256, 0.27); visor.rotation.x = 0.16; head.add(visor);
    const badge = new THREE.Mesh(new THREE.CircleGeometry(0.055, 10), gold); badge.position.set(0, 0.36, 0.243); head.add(badge);
  } else if (hat === 'police') {
    const navy = standard(0x1d4050, { roughness: 0.75 });
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.245, 0.16, 20), navy);
    crown.position.set(0, 0.335, 0.01); crown.rotation.z = -0.03; head.add(crown);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.23, 0.055, 20), navy); top.position.set(0, 0.43, 0.01); head.add(top);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.045, 20), standard(0xffd35f, { roughness: 0.3, metalness: 0.6 })); band.position.set(0, 0.27, 0.01); head.add(band);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.03, 0.21), dark); visor.position.set(0, 0.242, 0.275); visor.rotation.x = 0.17; head.add(visor);
    const badge = new THREE.Mesh(new THREE.CircleGeometry(0.062, 10), gold); badge.position.set(0, 0.34, 0.258); head.add(badge);
  } else if (hat === 'visor') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.045, 7, 22, Math.PI), accentMat);
    band.position.set(0, 0.21, 0.01); band.rotation.x = Math.PI / 2; band.rotation.z = Math.PI; band.scale.z = 1.06; head.add(band);
    const bill = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.03, 16, 1, false, -0.75, 1.5), accentMat);
    bill.position.set(0, 0.225, 0.14); bill.rotation.x = 0.15; head.add(bill);
  } else if (hat === 'headband') {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.044, 7, 22), accentMat);
    band.position.set(0, 0.17, 0.01); band.rotation.x = Math.PI / 2; head.add(band);
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), accentMat); knot.position.set(0.25, 0.18, -0.07); head.add(knot);
    for (let i = 0; i < 2; i++) {
      const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.02, 0.3), accentMat);
      ribbon.position.set(0.27 + i * 0.04, 0.17 - i * 0.03, -0.21); ribbon.rotation.x = 0.35 + i * 0.2; ribbon.rotation.y = 0.15; head.add(ribbon);
    }
  } else if (hat === 'bucket') {
    const olive = standard(0x7b9268, { roughness: 0.9 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 0.035, 22), olive); brim.position.set(0, 0.23, 0.01); head.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.255, 0.17, 18), olive); crown.position.set(0, 0.315, 0.01); head.add(crown);
  } else if (hat === 'surf') {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.22, 0.08, 16), accentMat); cap.position.set(0, 0.31, -0.01); head.add(cap);
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 8), accentMat); top.position.set(0, 0.345, -0.01); top.scale.y = 0.45; head.add(top);
  }
  // Beards: a fistful of chin feathers for the old salts.
  if (s.beard) {
    const beardMat = new THREE.MeshStandardMaterial({ color: 0xf7f0e4, roughness: 0.9, side: THREE.DoubleSide });
    for (let i = -2; i <= 2; i++) {
      addLeaf(head, leafGeoShort, beardMat, [i * 0.06, -0.13, 0.13], [2.72, 0, i * 0.2]);
    }
  }
  if (s.pearls) {
    const pearlMat = standard(0xfff4de, { roughness: 0.18, metalness: 0.35 });
    for (let i = 0; i < 11; i++) {
      const ang = -0.35 + (i / 10) * (Math.PI + 0.7);
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), pearlMat);
      pearl.position.set(Math.sin(ang) * 0.24, 0.77 - Math.abs(Math.cos(ang)) * 0.02 - 0.06, 0.24 - Math.cos(ang) * 0.11 + 0.11);
      torso.add(pearl);
    }
  }

  // Legs and webbed feet. These are IK-driven every frame.
  const legThighMat = pantsMat;
  const thighGeo = new THREE.CapsuleGeometry(0.078, 0.324, 4, 10);
  const shinGeo = new THREE.CapsuleGeometry(0.05, 0.38, 4, 8);
  const legs = {};
  for (const side of [-1, 1]) {
    const thigh = new THREE.Mesh(thighGeo, legThighMat);
    const shin = new THREE.Mesh(shinGeo, legMat);
    const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 6), legMat);
    const foot = new THREE.Group();
    const sole = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 7), legMat);
    sole.scale.set(0.105, 0.045, 0.205); foot.add(sole);
    for (let i = -1; i <= 1; i++) {
      const toe = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 5), legMat);
      toe.scale.set(0.045, 0.034, 0.115); toe.position.set(i * 0.06, 0.0, 0.15); toe.rotation.y = i * -0.32; foot.add(toe);
    }
    const webMat = new THREE.MeshStandardMaterial({ color: 0xffa43f, roughness: 0.72, side: THREE.DoubleSide });
    const webShape = new THREE.Shape();
    webShape.moveTo(-0.075, 0.06); webShape.quadraticCurveTo(0, 0.28, 0.075, 0.06); webShape.quadraticCurveTo(0, 0.1, -0.075, 0.06);
    const web = new THREE.Mesh(new THREE.ShapeGeometry(webShape), webMat);
    web.rotation.x = -Math.PI / 2; web.position.set(0, 0.005, 0.07); foot.add(web);
    group.add(thigh, shin, kneeCap, foot);
    legs[side] = { thigh, shin, kneeCap, foot };
  }

  const state = {
    t: 0, squawkT: 0, pouchScale: pouchMesh.scale.clone(),
    torsoBaseX: 0.14, headBaseY: 1.01
  };
  const _hip = new THREE.Vector3();
  const _target = new THREE.Vector3();
  const _dir = new THREE.Vector3();
  const _knee = new THREE.Vector3();
  const _base = new THREE.Vector3();
  const _perp = new THREE.Vector3();
  const _hint = new THREE.Vector3();
  const _mid = new THREE.Vector3();
  const _q = new THREE.Quaternion();
  const HIP_Y = 0.12, HIP_Z = 0.03, HIP_X = 0.2;
  const L1 = 0.48, L2 = 0.48;

  function solveLeg(side, footTarget, kickSide, kickPose, footKickRot) {
    const leg = legs[side];
    _hip.set(side * HIP_X, HIP_Y, HIP_Z);
    _target.copy(footTarget);
    _dir.subVectors(_target, _hip);
    let dist = _dir.length();
    const maxLen = L1 + L2 - 0.004;
    if (dist > maxLen) { _dir.multiplyScalar(maxLen / dist); dist = maxLen; _target.copy(_hip).add(_dir); }
    dist = Math.max(0.06, dist);
    _dir.normalize();
    const a = (L1 * L1 - L2 * L2 + dist * dist) / (2 * dist);
    const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    _base.copy(_hip).addScaledVector(_dir, a);
    _hint.set(side * 0.22, 0.05, 1.0);
    _perp.copy(_hint).addScaledVector(_dir, -_hint.dot(_dir));
    if (_perp.lengthSq() < 0.0001) _perp.set(0, 1, 0);
    _perp.normalize();
    _knee.copy(_base).addScaledVector(_perp, h);
    // thigh
    _mid.addVectors(_hip, _knee).multiplyScalar(0.5);
    leg.thigh.position.copy(_mid);
    _dir.subVectors(_knee, _hip).normalize();
    _q.setFromUnitVectors(Y_AXIS, _dir); leg.thigh.quaternion.copy(_q);
    leg.thigh.scale.set(1, Math.max(0.4, _hip.distanceTo(_knee) / 0.48), 1);
    // shin
    _mid.addVectors(_knee, _target).multiplyScalar(0.5);
    leg.shin.position.copy(_mid);
    _dir.subVectors(_target, _knee).normalize();
    _q.setFromUnitVectors(Y_AXIS, _dir); leg.shin.quaternion.copy(_q);
    leg.shin.scale.set(1, Math.max(0.4, _knee.distanceTo(_target) / 0.48), 1);
    leg.kneeCap.position.copy(_knee);
    leg.foot.position.copy(_target);
    leg.foot.rotation.set(0.08 * (1 - kickPose) - side * footKickRot * 0.15, side * kickPose * 0.55, side * (0.06 + kickPose * 0.35));
  }

  function update(dt, input) {
    state.t += dt;
    const speed = input.speed || 0;
    const steer = input.steer || 0;
    const pedaling = input.pedaling !== false && Math.abs(speed) > 0.15;
    const boosting = input.boosting ? 1 : 0;
    const kickT = clamp(input.kickT || 0, 0, 1);
    const kickSide = input.kickSide || 1;
    const kickPose = kickT > 0 ? Math.pow(Math.sin((1 - kickT) * Math.PI), 0.8) : 0;
    const phase = input.phase || 0;
    state.squawkT = Math.max(0, state.squawkT - dt * 2.3);
    const t = state.t;
    const speedN = clamp(Math.abs(speed) / 32, 0, 1);
    const idle = clamp(1 - speedN * 3, 0, 1);
    // Torso bobbing and leaning.
    torso.position.y = Math.sin(phase * 2) * 0.015 * (pedaling ? 1 : 0.2) + Math.sin(t * 1.7) * 0.006 * idle;
    torso.position.x = Math.sin(phase) * 0.014 * (pedaling ? 1 : 0) + steer * 0.055;
    torso.rotation.x = state.torsoBaseX + speedN * 0.11 + boosting * 0.09 - kickPose * 0.06 + Math.sin(phase * 2 + 0.5) * 0.018 * (pedaling ? 1 : 0);
    torso.rotation.z = steer * 0.16 - kickSide * kickPose * 0.2;
    torso.rotation.y = -kickSide * kickPose * 0.24 + Math.sin(phase * 2) * 0.025 * (pedaling ? 1 : 0);
    // Head.
    head.rotation.y = steer * 0.36 + Math.sin(t * 0.8) * 0.28 * idle;
    head.rotation.x = -0.03 + Math.sin(t * 1.7 + 0.7) * 0.035 * idle - speedN * 0.05 + Math.sin(phase * 2) * 0.025 * (pedaling ? 1 : 0);
    head.rotation.z = -steer * 0.07;
    head.position.y = state.headBaseY + Math.sin(phase * 2 + 1.0) * 0.012 * (pedaling ? 1 : 0) - boosting * 0.018;
    // Beak and wobbly pouch.
    const squawk = Math.pow(state.squawkT, 0.8);
    pouchGroup.rotation.x = 0.04 + squawk * 0.38 + Math.sin(phase * 2 + 0.8) * 0.025 * (pedaling ? 1 : 0) + boosting * 0.03;
    const wob = 1 + Math.sin(phase * 2 + 0.6) * 0.045 * (pedaling ? 1 : 0) + boosting * 0.07 + (input.accel || 0) * 0.005;
    pouchMesh.scale.set(state.pouchScale.x * (1 + (wob - 1) * 0.4), state.pouchScale.y * wob, state.pouchScale.z);
    pouchHighlight.scale.set(0.1, 0.115 * wob, 0.26);
    beak.rotation.x = -0.02 + squawk * 0.03;
    // Legs: feet ride the pedals at the crank phase, unless this bird is winding up a kick.
    for (const side of [-1, 1]) {
      const cy = Math.cos(phase) * CRANK_R * side;
      const cz = Math.sin(phase) * CRANK_R * side;
      _mid.set(side * 0.225, BB_Y + cy - SEAT_Y, BB_Z + cz - SEAT_Z);
      if (kickPose > 0.001 && side === kickSide) {
        _mid.x += side * 0.95 * kickPose;
        _mid.y += 0.32 * kickPose;
        _mid.z += 0.12 * kickPose;
      }
      solveLeg(side, _mid, kickSide, side === kickSide ? kickPose : 0, side === kickSide ? kickPose : 0);
    }
    // Scarf / tail flutter.
    const scarfTails = group.userData.scarfTails;
    if (scarfTails) {
      scarfTails.forEach((sc, i) => {
        sc.rotation.x = 1.2 + speedN * 0.42 + Math.sin(t * (4.5 + speedN * 6) + i * 1.1) * (0.1 + speedN * 0.15);
        sc.rotation.z = 0.16 + i * 0.16 + Math.sin(t * 3.2 + i) * 0.12;
      });
    }
    if (tailGroup) {
      tailGroup.rotation.x = Math.sin(t * 2.2) * 0.035 + speedN * 0.1;
      tailGroup.rotation.z = steer * 0.12;
    }
  }

  // Bake static feathers, shirt details and accessories down to a handful of draw calls.
  group.updateMatrixWorld(true);
  mergeDirect(torso, new Set(scarfTailMeshes), false);
  mergeDirect(head, null, false);
  mergeDirect(crestGroup, null, false);
  mergeDirect(beak, new Set([pouchGroup]), false);
  mergeDirect(tailGroup, null, false);
  for (const side of [-1, 1]) mergeDirect(legs[side].foot, null, false);
  // Freeze the pelican in a neat riding pose if it is ever detached without an update.
  update(0, { speed: 0, steer: 0, pedaling: false, phase: 0 });
  group.userData.pelican = true;
  return {
    group, torso, head, pouchGroup, pouchMesh, beak, legs, squawk() { state.squawkT = 1; }, update
  };
}

export function createRiderRig(spec, style, opts = {}) {
  const root = new THREE.Group();
  const lean = new THREE.Group();
  root.add(lean);
  const frameColor = new THREE.Color(spec.frame);
  const mats = {
    frame: standard(spec.frame, { roughness: spec.gold ? 0.24 : 0.4, metalness: spec.gold ? 0.74 : 0.32 }),
    accent: standard(spec.accent, { roughness: 0.4, metalness: 0.25 }),
    chrome: standard(spec.gold ? 0xffd56b : 0xd9dde0, { roughness: 0.24, metalness: 0.8 }),
    dark: standard(0x23282d, { roughness: 0.66, metalness: 0.12 }),
    tire: standard(spec.tire, { roughness: 0.88 }),
    whitewall: standard(0xfff2d8, { roughness: 0.88 }),
    rim: standard(spec.rim, { roughness: 0.28, metalness: 0.62 }),
    spoke: standard(0xd8d6d0, { roughness: 0.3, metalness: 0.78 }),
    saddle: standard(spec.saddle, { roughness: 0.72 }),
    basket: standard(0xc99252, { roughness: 0.84 }),
    basketRim: standard(0xedbd76, { roughness: 0.78 })
  };
  const bike = buildBikeModel(spec, mats);
  lean.add(bike);
  const rider = buildPelican(style);
  rider.group.position.set(0, SEAT_Y, SEAT_Z);
  lean.add(rider.group);
  let phase = 0;
  let spin = 0;
  let t = 0;
  const rig = {
    spec, root, lean, bike, rider, mats,
    siren: bike.userData.siren || null,
    flags: bike.userData.flags || [], flagBases: bike.userData.flagBase || [],
    phase,
    update(dt, input = {}) {
      t += dt;
      const speed = input.speed || 0;
      const steer = clamp(input.steer || 0, -1, 1);
      spin += speed * dt / WHEEL_R;
      const rw = rig.bike.userData.rearWheel, fw = rig.bike.userData.frontWheel, fork = rig.bike.userData.fork, crank = rig.bike.userData.crank;
      rw.rotation.x = spin; fw.rotation.x = spin;
      fork.rotation.y = steer * 0.42;
      const pedaling = input.pedaling !== false && Math.abs(speed) > 0.15;
      if (pedaling) phase += speed * dt / (CRANK_R * 2.25);
      crank.rotation.x = phase;
      rig.phase = phase;
      if (rig.rider) rig.rider.update(dt, { ...input, speed, steer, phase, pedaling });
      const flutter = rig.flags;
      for (let i = 0; i < flutter.length; i++) {
        flutter[i].rotation.z = Math.sin(t * 5.2 + i) * 0.09 + steer * 0.08;
        flutter[i].rotation.y = (rig.flagBases[i] || 0) + Math.sin(t * 4.3 + i * 1.8) * 0.18;
      }
    }
  };
  root.updateMatrixWorld(true);
  mergeDirect(bike, null, false);
  mergeDirect(bike.userData.rearWheel, null, false);
  mergeDirect(bike.userData.frontWheel, null, false);
  mergeDirect(bike.userData.fork, new Set([bike.userData.frontWheel]), false);
  mergeDirect(bike.userData.crank, null, false);
  root.traverse((obj) => {
    if (obj.isMesh) { obj.castShadow = true; obj.receiveShadow = false; }
  });
  return rig;
}

export function disposeObject(obj) {
  if (!obj) return;
  obj.traverse((o) => {
    if (o.isMesh) {
      if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose();
      if (o.material) {
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        ms.forEach((m) => { if (m && m.map && !m.userData.keepMap) m.map.dispose?.(); if (m) m.dispose?.(); });
      }
    }
  });
}
