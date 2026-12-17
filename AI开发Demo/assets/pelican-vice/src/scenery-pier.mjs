import * as THREE from 'three';
import {
  mulberry32, canvasTexture, cloneRepeat, std, glow, flatPlane, addBox, tubeBetween,
  textTexture, verticalSignTexture
} from './world-helpers.mjs';

const TAU = Math.PI * 2;

function buildTelescope(parent, x, z, faceAngle = -0.7) {
  const g = new THREE.Group();
  const metal = std(0x2c6f78, { metalness: 0.5, roughness: 0.4 });
  const dark = std(0x26333c, { metalness: 0.4, roughness: 0.45 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, 1.1, 10), metal); base.position.y = 0.55; g.add(base);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.45, 8), dark); neck.position.y = 1.22; g.add(neck);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.82, 12), std(0xf0b33a, { metalness: 0.55, roughness: 0.32 }));
  barrel.rotation.x = 1.08; barrel.position.set(0, 1.52, 0.18); g.add(barrel);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(0.125, 12), glow(0xa4ecf5)); glass.position.set(0, 1.81, 0.36); glass.rotation.x = -0.48; g.add(glass);
  g.position.set(x, 0.06, z); g.rotation.y = faceAngle; parent.add(g);
}

function buildPier(ctx) {
  const { group, addCollider, addUpdate, rng } = ctx;
  const P = ctx.WORLD.pier;
  const woodTex = ctx.textures.wood;
  const deckMat = std(0xffffff, { map: cloneRepeat(woodTex, 38, 5), roughness: 0.88 });
  const deck = addBox(group, P.x1 - P.x0, 0.24, P.half * 2, deckMat, (P.x0 + P.x1) / 2, P.deckY - 0.12, P.z, { cast: false });
  deck.receiveShadow = true;
  const trim = std(0xf4ead3, { roughness: 0.76 });
  const teal = std(0x218b8e, { roughness: 0.58, metalness: 0.18 });
  const pink = std(0xff6f98, { roughness: 0.55 });
  const railMat = std(0xf8f1e3, { roughness: 0.55, metalness: 0.22 });
  // Edge curbs.
  for (const s of [-1, 1]) addBox(group, P.x1 - 26, 0.18, 0.3, trim, (P.x1 + 26) / 2, 0.13, P.z + s * (P.half - 0.16));
  // Railings along both edges.
  const postGeo = new THREE.BoxGeometry(0.1, 1.05, 0.1);
  const postMat = std(0xfaf3e4, { roughness: 0.6 });
  const posts = [];
  for (let x = 30; x <= P.x1 - 1; x += 4.5) { posts.push([x, P.z - P.half + 0.28], [x, P.z + P.half - 0.28]); }
  const postMesh = new THREE.InstancedMesh(postGeo, postMat, posts.length);
  const tmp = new THREE.Object3D();
  posts.forEach((p, i) => { tmp.position.set(p[0], 0.62, p[1]); tmp.rotation.set(0, 0, 0); tmp.scale.set(1, 1, 1); tmp.updateMatrix(); postMesh.setMatrixAt(i, tmp.matrix); });
  postMesh.castShadow = true; group.add(postMesh);
  for (const s of [-1, 1]) {
    addBox(group, P.x1 - 30, 0.09, 0.11, railMat, (P.x1 + 30) / 2, 1.16, P.z + s * (P.half - 0.28));
    addBox(group, P.x1 - 30, 0.055, 0.06, railMat, (P.x1 + 30) / 2, 0.68, P.z + s * (P.half - 0.28));
    addCollider(30, P.x1 - 1.2, P.z + s * (P.half - 0.28) - 0.1, P.z + s * (P.half - 0.28) + 0.1, 1.2);
  }
  // Pilings marching out into the sea.
  const pileGeo = new THREE.CylinderGeometry(0.34, 0.4, 2.8, 8);
  const pileMat = std(0x5f4635, { roughness: 0.92 });
  const piles = [];
  for (let x = 33; x <= P.x1; x += 11.5) piles.push([x, P.z - P.half + 0.7], [x, P.z + P.half - 0.7]);
  const pileMesh = new THREE.InstancedMesh(pileGeo, pileMat, piles.length);
  piles.forEach((p, i) => { tmp.position.set(p[0], -1.15, p[1]); tmp.scale.set(1, 1, 1); tmp.updateMatrix(); pileMesh.setMatrixAt(i, tmp.matrix); });
  pileMesh.castShadow = false; group.add(pileMesh);

  // Iconic Pier 9 gateway.
  const archX = 28.5;
  for (const s of [-1, 1]) {
    const az = P.z + s * (P.half + 0.45);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 7.9, 12), trim);
    post.position.set(archX, 3.98, az); post.castShadow = true; group.add(post);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.52, 12, 10), pink); cap.position.set(archX, 8.08, az); group.add(cap);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, 0.55, 12), teal); base.position.set(archX, 0.3, az); group.add(base);
  }
  addBox(group, 0.9, 0.95, (P.half + 0.45) * 2 + 0.9, teal, archX, 7.75, P.z, { cast: true });
  const pierSignTex = textTexture('PIER 9', { w: 1280, h: 256, bg: '#176c76', fg: '#fff4cf', accent: '#ffd25a', sub: 'MARIGOLD BEACH  •  EST. 1962', font: '900 140px Impact, Arial Black, sans-serif', border: 10 });
  const signMat = new THREE.MeshBasicMaterial({ map: pierSignTex, toneMapped: false });
  const ps1 = new THREE.Mesh(new THREE.PlaneGeometry(13.5, 2.7), signMat); ps1.position.set(archX - 0.47, 7.86, P.z); ps1.rotation.y = -Math.PI / 2; group.add(ps1);
  const ps2 = ps1.clone(); ps2.position.x = archX + 0.47; ps2.rotation.y = Math.PI / 2; group.add(ps2);
  const bulbGeo = new THREE.SphereGeometry(0.1, 8, 6);
  const bulbMat = glow(0xffdf8a);
  for (let i = 0; i < 16; i++) {
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(archX - 0.5, 8.28, P.z - P.half - 0.2 + i * ((P.half * 2 + 0.4) / 15));
    group.add(bulb);
  }

  // A-frame supports and rotation axle for the ferris wheel.
  const WX = 140, WY = 20, WZ = P.z, WR = 14.2;
  const steel = std(0xf7efdf, { roughness: 0.48, metalness: 0.25 });
  for (const zs of [-3.4, 3.4]) {
    const zz = WZ + zs;
    for (const s of [-1, 1]) {
      tubeBetween(group, new THREE.Vector3(WX + s * 8.3, 0.06, zz), new THREE.Vector3(WX, WY, zz), 0.24, steel, 8);
      tubeBetween(group, new THREE.Vector3(WX + s * 5.9, 8.2, zz), new THREE.Vector3(WX + s * 2.2, 16.8, zz), 0.13, pink, 6);
    }
    tubeBetween(group, new THREE.Vector3(WX - 8.3, 0.15, zz), new THREE.Vector3(WX + 8.3, 0.15, zz), 0.16, teal, 8);
  }
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 8.3, 14), teal);
  axle.rotation.x = Math.PI / 2; axle.position.set(WX, WY, WZ); group.add(axle);
  for (const sx of [-8.3, 8.3]) for (const sz of [-3.4, 3.4]) addCollider(WX + sx - 0.45, WX + sx + 0.45, WZ + sz - 0.45, WZ + sz + 0.45, 0.3);
  const wheel = new THREE.Group(); wheel.position.set(WX, WY, WZ); wheel.userData.dynamic = true; group.add(wheel);
  const rimMat = std(0xfff5e2, { roughness: 0.36, metalness: 0.3 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(WR, 0.25, 8, 72), rimMat); wheel.add(rim);
  const inner = new THREE.Mesh(new THREE.TorusGeometry(WR * 0.74, 0.14, 7, 56), std(0xff6f9c, { roughness: 0.4, metalness: 0.2 })); wheel.add(inner);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.8, 18), rimMat); hub.rotation.x = Math.PI / 2; wheel.add(hub);
  const hubCap = new THREE.Mesh(new THREE.CircleGeometry(0.8, 18), glow(0xffd867)); hubCap.position.z = -0.43; hubCap.rotation.y = Math.PI; wheel.add(hubCap);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.09, WR - 0.3, 0.09), steel);
    spoke.position.set(-Math.sin(a) * (WR - 0.3) / 2, Math.cos(a) * (WR - 0.3) / 2, 0);
    spoke.rotation.z = a; wheel.add(spoke);
  }
  // Ring bulbs in rotating wheel space.
  const lightGeo = new THREE.SphereGeometry(0.16, 8, 6);
  const lightMat = new THREE.MeshBasicMaterial({ toneMapped: false });
  const wheelLights = new THREE.InstancedMesh(lightGeo, lightMat, 48);
  const cols = [0xffe29a, 0xff7da9, 0x7ef3e5, 0xffe29a, 0xffa45d, 0xffe29a];
  const col = new THREE.Color();
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * TAU;
    const r = i % 2 === 0 ? WR + 0.05 : WR * 0.74;
    tmp.position.set(Math.cos(a) * r, Math.sin(a) * r, -0.3); tmp.rotation.set(0, 0, 0); tmp.scale.setScalar(i % 2 === 0 ? 1 : 0.72); tmp.updateMatrix();
    wheelLights.setMatrixAt(i, tmp.matrix); wheelLights.setColorAt(i, col.setHex(cols[i % cols.length]));
  }
  wheelLights.instanceColor.needsUpdate = true; wheel.add(wheelLights);
  // Upright gondolas. Each rides around the rim while staying level.
  const gondolas = [];
  const gpalette = [0xff6b89, 0xffd35c, 0x36c9be, 0xff9853, 0x9f7ee8, 0x5abfe9, 0xfff0d3];
  for (let i = 0; i < 12; i++) {
    const baseA = (i / 12) * TAU;
    const g = new THREE.Group(); g.userData.dynamic = true;
    const c1 = std(gpalette[i % gpalette.length], { roughness: 0.55 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.95, 1.55), c1); body.position.y = 0.08; body.castShadow = true; g.add(body);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.82, 12, 8), rimMat); dome.scale.set(1.05, 0.45, 1.0); dome.position.y = 0.65; g.add(dome);
    const floor = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.12, 1.65), teal); floor.position.y = -0.42; g.add(floor);
    for (let w = -1; w <= 1; w++) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.38, 0.04), std(0x193c4b, { roughness: 0.2, metalness: 0.4 }));
      win.position.set(w * 0.45, 0.16, -0.79); g.add(win);
    }
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.1, 6), steel); rod.position.y = 1.18; g.add(rod);
    g.position.set(WX + Math.cos(baseA) * WR, WY + Math.sin(baseA) * WR - 1.8, WZ);
    group.add(g); gondolas.push({ g, a: baseA });
  }
  // Little arched gateway for the wheel.
  for (const s of [-1, 1]) addBox(group, 0.32, 5.4, 0.32, teal, 111, 2.76, P.z + s * 6.6);
  addBox(group, 0.42, 0.42, 13.8, teal, 111, 5.45, P.z);
  const ferrisTex = textTexture('FERRIS & FRIENDS', { w: 1024, h: 160, bg: '#fff2d3', fg: '#1e7579', accent: '#ff6f96', sub: 'RIDE THE SUNSET  •  TICKETS $1', font: '900 86px Impact, Arial Black, sans-serif', border: 8 });
  const ferrisSign = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 1.38), new THREE.MeshBasicMaterial({ map: ferrisTex, toneMapped: false }));
  ferrisSign.position.set(110.75, 5.55, P.z); ferrisSign.rotation.y = -Math.PI / 2; group.add(ferrisSign);

  // A toy coaster looping in the distance behind the wheel.
  const coasterPts = [[84, 3.3], [96, 7.5], [108, 13], [117, 17], [126, 10], [136, 5.2], [146, 12.5], [156, 19.5], [166, 16], [176, 10], [187, 5.5]];
  const coasterCurve = new THREE.CatmullRomCurve3(coasterPts.map((p) => new THREE.Vector3(p[0], p[1], P.z + 23)), false, 'catmullrom', 0.4);
  const coasterMat = glow(0xff769d);
  const track = new THREE.Mesh(new THREE.TubeGeometry(coasterCurve, 110, 0.2, 6, false), coasterMat); group.add(track);
  const track2 = new THREE.Mesh(new THREE.TubeGeometry(coasterCurve, 110, 0.07, 5, false), glow(0xffdf79)); track2.position.y = 0.3; group.add(track2);
  const supportMat = std(0xffe7c7, { roughness: 0.65 });
  for (const p of coasterPts) {
    const pt = coasterCurve.getPoint(p[0] === 96 ? 0.1 : THREE.MathUtils.clamp((p[0] - 84) / 103, 0.02, 0.98));
    tubeBetween(group, new THREE.Vector3(p[0], 0.05, P.z + 23), new THREE.Vector3(p[0], Math.max(1.5, p[1] - 0.25), P.z + 23), 0.09, supportMat, 6);
  }

  // Boardwalk shops tucked to the edges so the middle stays rideable.
  function buildBooth(x, z, faceDir, theme, title, sub, bodyColor, accentColor) {
    const b = new THREE.Group(); b.position.set(x, 0.06, z); group.add(b);
    const bodyMat = std(bodyColor, { roughness: 0.75 });
    const accMat = std(accentColor, { roughness: 0.68 });
    addBox(b, 6.0, 3.05, 4.0, bodyMat, 0, 1.525, 0);
    addBox(b, 6.4, 0.22, 4.4, trim, 0, 3.15, 0);
    addBox(b, 5.4, 1.1, 0.34, accMat, 0, 0.55, faceDir * 1.9);
    addBox(b, 6.6, 0.14, 0.8, accMat, 0, 3.42, faceDir * 2.15, { rx: -faceDir * 0.24 });
    const windowMat = std(0x163c4b, { roughness: 0.18, metalness: 0.4 });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.45), windowMat);
    win.position.set(0, 2.05, faceDir * 2.015); if (faceDir < 0) win.rotation.y = Math.PI; b.add(win);
    const shelf = addBox(b, 4.5, 0.11, 0.55, trim, 0, 1.25, faceDir * 2.15);
    const sTex = textTexture(title, { w: 768, h: 160, bg: theme === 'tiki' ? '#f16f8d' : '#1f848c', fg: '#fff3d5', accent: '#ffd35d', sub, font: '900 86px Impact, Arial Black, sans-serif', border: 8 });
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.0), new THREE.MeshBasicMaterial({ map: sTex, toneMapped: false }));
    sign.position.set(0, 3.9, faceDir * 2.0); if (faceDir < 0) sign.rotation.y = Math.PI; b.add(sign);
    // striped canopy poles
    for (const sx of [-2.8, 2.8]) addBox(b, 0.12, 3.4, 0.12, teal, sx, 1.7, faceDir * 2.7);
    addCollider(x - 3.15, x + 3.15, Math.min(z - 2.15, z + faceDir * 2.8), Math.max(z + 2.15, z + faceDir * 2.8), 3.4);
    return b;
  }
  buildBooth(58, P.z + 7.15, -1, 'tiki', 'TIKI SCOOP', 'COCONUT • MANGO • REGRET', '#ffd27d', '#ff6e90');
  buildBooth(94, P.z - 7.15, 1, 'vinyl', 'VINYL & VICE', 'RECORDS • SUNGLASSES • TAPES', '#7bd6cb', '#ff79a5');

  // Strings of warm bulb lights down the pier.
  const bulbPositions = [];
  const wireMat = std(0x26363c, { roughness: 0.7 });
  for (const side of [-1, 1]) {
    const pz = P.z + side * 9.6;
    for (let x = 39; x <= 183; x += 24) {
      addBox(group, 0.12, 4.7, 0.12, teal, x, 2.4, pz);
      addBox(group, 0.3, 0.08, 0.3, glow(0xffe19a), x, 4.8, pz);
    }
    for (let x = 39; x < 183; x += 24) {
      addBox(group, 24, 0.025, 0.025, wireMat, x + 12, 4.63, pz, { cast: false });
      for (let j = 1; j < 24; j++) {
        const t = j / 24; const sag = Math.sin(t * Math.PI) * 0.38;
        bulbPositions.push([x + t * 24, 4.63 - sag, pz]);
      }
    }
  }
  const stringBulbGeo = new THREE.SphereGeometry(0.075, 6, 5);
  const stringBulbs = new THREE.InstancedMesh(stringBulbGeo, glow(0xffded0), bulbPositions.length);
  bulbPositions.forEach((p, i) => { tmp.position.set(...p); tmp.scale.setScalar(1); tmp.rotation.set(0, 0, 0); tmp.updateMatrix(); stringBulbs.setMatrixAt(i, tmp.matrix); });
  group.add(stringBulbs);

  // Viewing telescopes and resting benches.
  buildTelescope(group, 180, P.z - 5, -0.7); buildTelescope(group, 171, P.z + 5.2, 0.5);
  const benchMat = std(0x2b8784, { roughness: 0.72 });
  for (const bx of [46, 78, 122, 160]) {
    const side = bx === 78 ? 1 : -1;
    const bz = P.z + side * 8.8;
    const g = new THREE.Group(); g.position.set(bx, 0.06, bz); group.add(g);
    addBox(g, 1.9, 0.11, 0.52, benchMat, 0, 0.55, 0);
    addBox(g, 1.9, 0.55, 0.1, benchMat, 0, 0.86, side * 0.26);
    for (const sx of [-0.75, 0.75]) addBox(g, 0.1, 0.55, 0.46, teal, sx, 0.275, 0);
  }

  // Animate it all: wheel, level gondolas, bulbs twinkle, nearby flags.
  let wheelAngle = 0;
  addUpdate((dt, t) => {
    wheelAngle += dt * 0.115;
    wheel.rotation.z = wheelAngle;
    for (const gd of gondolas) {
      const a = gd.a + wheelAngle;
      gd.g.position.set(WX + Math.cos(a) * WR, WY + Math.sin(a) * WR - 1.8, WZ);
      gd.g.rotation.z = Math.sin(t * 1.4 + gd.a * 3) * 0.035;
    }
    stringBulbs.material.color.setHex(Math.sin(t * 2.2) > -0.2 ? 0xffdfa0 : 0xffc07a);
  });
}

function buildLamp(ctx, x, z, armSide, bannerIndex) {
  const { group } = ctx;
  const poleMat = std(0x1e7379, { roughness: 0.46, metalness: 0.42 });
  const cream = std(0xffedc8, { roughness: 0.55 });
  const g = new THREE.Group(); g.position.set(x, 0.03, z); group.add(g);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 0.7, 10), poleMat); base.position.y = 0.35; g.add(base);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.095, 5.6, 8), poleMat); pole.position.y = 3.35; pole.castShadow = true; g.add(pole);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 6, 12), cream); collar.rotation.x = Math.PI / 2; collar.position.y = 5.9; g.add(collar);
  tubeBetween(g, new THREE.Vector3(0, 5.88, 0), new THREE.Vector3(armSide * 0.82, 6.14, 0), 0.048, poleMat, 6);
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 9), glow(0xffe8ad)); globe.position.set(armSide * 0.9, 6.1, 0); globe.scale.set(1, 1.14, 1); g.add(globe);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.17, 10), poleMat); cap.position.set(armSide * 0.9, 6.42, 0); g.add(cap);
  if (ctx.haloMaterial) {
    const halo = new THREE.Sprite(ctx.haloMaterial); halo.position.set(armSide * 0.9, 6.1, 0); halo.scale.set(2.9, 2.9, 1); g.add(halo);
  }
  if (bannerIndex >= 0 && ctx.bannerMaterials && ctx.bannerMaterials.length) {
    const mat = ctx.bannerMaterials[bannerIndex % ctx.bannerMaterials.length];
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.85), mat);
    banner.position.set(armSide * 0.45, 4.55, 0); g.add(banner);
    addBox(g, 0.95, 0.05, 0.05, poleMat, armSide * 0.45, 5.48, 0);
    addBox(g, 0.95, 0.05, 0.05, poleMat, armSide * 0.45, 3.62, 0);
  }
  return g;
}

function makeBanners(ctx) {
  const designs = [
    { bg: '#ff6c8d', ink: '#fff2d3', accent: '#1db8b0', a: 'OCEAN', b: 'DRIVE' },
    { bg: '#1c9d9f', ink: '#fff3d5', accent: '#ffd25c', a: 'MARIGOLD', b: 'BEACH' },
    { bg: '#ffd35a', ink: '#1e6271', accent: '#ff6f91', a: 'PELICAN', b: 'VICE' },
    { bg: '#7c65c7', ink: '#fff2dc', accent: '#ffb75d', a: 'PIER 9', b: 'SUNSETS' }
  ];
  return designs.map((d) => {
    const tex = canvasTexture(256, 640, (g, w, h) => {
      g.fillStyle = d.bg; g.fillRect(0, 0, w, h);
      g.fillStyle = d.accent; g.fillRect(0, 0, w, 18); g.fillRect(0, h - 18, w, 18);
      g.save(); g.translate(w / 2, h / 2); g.rotate(Math.PI / 2);
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = d.ink;
      g.font = '900 78px Impact, Arial Black, sans-serif';
      g.fillText(d.a + '  ' + d.b, 0, 6, h - 80);
      g.restore();
      g.beginPath(); g.arc(w / 2, 92, 34, 0, TAU); g.fillStyle = d.accent; g.fill();
      g.beginPath(); g.arc(w / 2, h - 86, 26, 0, TAU); g.fillStyle = d.ink; g.fill();
    });
    return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.78, side: THREE.DoubleSide });
  });
}

function buildShelter(ctx, x, z) {
  const { group } = ctx;
  const teal = std(0x21777d, { roughness: 0.52, metalness: 0.25 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xa9e3df, transparent: true, opacity: 0.3, roughness: 0.12, metalness: 0.25 });
  const g = new THREE.Group(); g.position.set(x, 0.02, z); group.add(g);
  for (const sz of [-2.1, 2.1]) { addBox(g, 0.09, 2.65, 0.09, teal, 0, 1.32, sz); addBox(g, 0.09, 2.65, 0.09, teal, -1.05, 1.32, sz); }
  addBox(g, 3.2, 0.1, 5.1, teal, 0.5, 2.7, 0, { cast: true });
  addBox(g, 2.4, 0.08, 4.6, glass, 0.48, 2.62, 0, { cast: false });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.9), glass); back.position.set(-1.07, 1.45, 0); back.rotation.y = Math.PI / 2; g.add(back);
  addBox(g, 0.44, 0.09, 2.6, std(0xf3c34f), 0.25, 0.68, 0);
  for (const sz of [-0.95, 0.95]) addBox(g, 0.38, 0.64, 0.09, teal, 0.25, 0.35, sz);
  const signTex = textTexture('MARIGOLD TROLLEY', { w: 640, h: 120, bg: '#1e747d', fg: '#fff1d1', accent: '#ffcf5c', font: '900 58px Impact, Arial Black, sans-serif', border: 6, glow: false });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.55), new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false })); sign.position.set(0.05, 2.98, -2.35); g.add(sign);
  // Tiny route map poster.
  const posterTex = canvasTexture(256, 384, (gc, w, h) => {
    gc.fillStyle = '#fff0cf'; gc.fillRect(0, 0, w, h); gc.fillStyle = '#ff6e8e'; gc.fillRect(0, 0, w, 66);
    gc.fillStyle = '#fff4dd'; gc.font = '900 40px Impact, sans-serif'; gc.textAlign = 'center'; gc.fillText('THE SUNNY 9', w / 2, 46);
    gc.strokeStyle = '#1d9697'; gc.lineWidth = 10; gc.beginPath(); gc.moveTo(30, 104); gc.lineTo(30, 330); gc.stroke();
    gc.fillStyle = '#1d9697';
    for (let i = 0; i < 7; i++) { gc.beginPath(); gc.arc(30, 108 + i * 36, 11, 0, TAU); gc.fill(); gc.fillStyle = '#294b58'; gc.font = '700 20px Arial'; gc.textAlign = 'left'; gc.fillText(['HOTEL MARIGOLD', 'PIER 9', 'FLAMINGO PARK', 'CASA PESCADO', 'SUNSET TACOS', 'LAGOON LOUNGE', 'DOWNTOWN'][i], 56, 115 + i * 36); gc.fillStyle = '#1d9697'; }
  });
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.28), new THREE.MeshBasicMaterial({ map: posterTex, toneMapped: false })); poster.position.set(-1.005, 1.5, -1.3); poster.rotation.y = Math.PI / 2; g.add(poster);
}

function buildShack(ctx, s) {
  const { group, addCollider, addUpdate } = ctx;
  const x0 = s.minX, x1 = s.maxX, z0 = s.minZ, z1 = s.maxZ, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0, h = 4.7;
  const navy = std(0x152631, { roughness: 0.58, metalness: 0.2 });
  const teal = std(0x1d9b9c, { roughness: 0.52, metalness: 0.18 });
  const yellow = std(0xffd14f, { roughness: 0.52 });
  const pink = std(0xff6e96, { roughness: 0.55 });
  const b = new THREE.Group(); group.add(b);
  const floor = flatPlane(w, d, std(0x2999a0, { roughness: 0.6 }), cx, cz, 0.045); b.add(floor);
  addBox(b, 0.42, h, d, navy, x0 + 0.21, h / 2, cz);
  addBox(b, w, h, 0.4, navy, cx, h / 2, z0 + 0.2);
  addBox(b, w, h, 0.4, navy, cx, h / 2, z1 - 0.2);
  // Interior back wall graphic panel.
  const wallTex = canvasTexture(512, 384, (g, cw, ch) => {
    g.fillStyle = '#103746'; g.fillRect(0, 0, cw, ch);
    for (let i = 0; i < 14; i++) { g.strokeStyle = i % 2 ? '#27b7bc' : '#ff7097'; g.lineWidth = 9; g.beginPath(); g.arc(256, 190, 40 + i * 16, 0, TAU); g.stroke(); }
    g.fillStyle = '#fff1cf'; g.font = '900 66px Impact, sans-serif'; g.textAlign = 'center'; g.fillText('FRESH PAINT', 256, 178);
    g.font = '900 46px Impact, sans-serif'; g.fillStyle = '#ffd358'; g.fillText('NO QUESTIONS', 256, 230);
    g.font = '700 22px Arial'; g.fillStyle = '#a5ece7'; g.fillText('5 MINUTES  •  ONE NEW ALIBI', 256, 326);
  });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(d * 0.72, 3.2), new THREE.MeshBasicMaterial({ map: wallTex, toneMapped: false }));
  panel.position.set(x0 + 0.45, 2.25, cz); panel.rotation.y = Math.PI / 2; b.add(panel);
  // Roof.
  addBox(b, w + 0.8, 0.42, d + 0.8, navy, cx + 0.15, h + 0.18, cz);
  addBox(b, w + 0.95, 0.2, d + 0.95, pink, cx + 0.18, h + 0.48, cz);
  // Art-deco stripes on front edge.
  for (let i = 0; i < 10; i++) addBox(b, 0.22, 0.95, d / 10 - 0.12, i % 2 ? yellow : pink, x1 + 0.24, h - 0.56, z0 + (i + 0.5) * d / 10);
  // Glowing portal posts.
  const tubeMat = glow(0x51f1e5); const tubeMat2 = glow(0xff6e9e);
  for (const zz of [z0 + 0.34, z1 - 0.34]) addBox(b, 0.26, 3.9, 0.26, tubeMat, x1 + 0.22, 1.98, zz, { cast: false });
  addBox(b, 0.28, 0.28, d, tubeMat2, x1 + 0.24, 4.08, cz, { cast: false });
  // Marquee sign above the roof, readable from the boulevard.
  const signTex = textTexture('SPRAY & PRAY', { w: 1280, h: 256, bg: '#16232e', fg: '#ffe999', accent: '#49ece0', sub: 'FRESH PAINT  •  LOST HEAT  •  NO QUESTIONS', font: '900 126px Impact, Arial Black, sans-serif', border: 10 });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(13.5, d * 0.72), Math.min(13.5, d * 0.72) * 0.2), new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false }));
  sign.position.set(x1 + 0.22, h + 1.72, cz); sign.rotation.y = Math.PI / 2; b.add(sign);
  addBox(b, 0.16, 1.3, 0.16, navy, x1 - 0.7, h + 0.8, cz - d * 0.28);
  addBox(b, 0.16, 1.3, 0.16, navy, x1 - 0.7, h + 0.8, cz + d * 0.28);
  // A painted wash bay on the tarmac.
  const tx = s.triggerX, tz = s.triggerZ;
  const ringTex = canvasTexture(512, 512, (g, cw, ch) => {
    g.clearRect(0, 0, cw, ch); g.translate(256, 256);
    g.strokeStyle = 'rgba(255,221,108,.9)'; g.lineWidth = 12; g.setLineDash([26, 18]); g.beginPath(); g.arc(0, 0, 224, 0, TAU); g.stroke();
    g.setLineDash([]); g.fillStyle = 'rgba(23,184,180,.24)'; g.beginPath(); g.arc(0, 0, 205, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,233,165,.95)'; g.font = '900 58px Impact, sans-serif'; g.textAlign = 'center'; g.fillText('WASH BAY', 0, -12);
    g.font = '700 27px Arial'; g.fillStyle = 'rgba(255,245,220,.9)'; g.fillText('SLOW DOWN INSIDE', 0, 34);
  });
  const bay = new THREE.Mesh(new THREE.CircleGeometry(s.radius, 40), new THREE.MeshBasicMaterial({ map: ringTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, opacity: 0.88 }));
  bay.rotation.x = Math.PI / 2; bay.scale.x = -1; bay.position.set(tx, 0.047, tz); b.add(bay);
  addCollider(x0, x1 + 0.25, z0, z1, h + 0.6);
  // Floating soap bubbles.
  const bubbles = [];
  const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xaeeff7, transparent: true, opacity: 0.23, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  for (let i = 0; i < 9; i++) {
    const bubble = new THREE.Mesh(new THREE.SphereGeometry(0.12 + (i % 3) * 0.06, 10, 7), bubbleMat); bubble.userData.dynamic = true;
    bubble.position.set(x1 + 1.1 + (i % 4) * 1.0, 1.2 + (i % 5) * 0.7, z0 + 2 + (i * 3.7) % (d - 4));
    bubble.castShadow = false; b.add(bubble); bubbles.push({ m: bubble, phase: i * 1.37, y: bubble.position.y, x: bubble.position.x });
  }
  addUpdate((dt, t) => {
    for (const bub of bubbles) {
      bub.m.position.y = bub.y + Math.sin(t * 1.3 + bub.phase) * 0.28;
      bub.m.position.x = bub.x + Math.sin(t * 0.7 + bub.phase) * 0.18;
    }
  });
}

export function decoratePier(ctx) {
  const { group, rng, WORLD } = ctx;
  // Soft halo and banners shared by the street lamps.
  const haloTex = canvasTexture(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,231,168,.95)'); gr.addColorStop(0.28, 'rgba(255,202,112,.5)'); gr.addColorStop(1, 'rgba(255,180,90,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  ctx.haloMaterial = new THREE.SpriteMaterial({ map: haloTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0.7 });
  ctx.bannerMaterials = makeBanners(ctx);

  buildPier(ctx);
  for (const s of ctx.SPRAY_SHACKS) buildShack(ctx, s);

  // Lamps down the city sidewalk.
  let bi = 0;
  for (let z = -126; z <= 770; z += 36) {
    if (WORLD.crossZ.some((cz) => Math.abs(z - cz) < 9)) continue;
    if (z > 118 && z < 158) continue;
    buildLamp(ctx, -15.2, z, 1, bi % 4); bi++;
  }
  // Lamps along the promenade, facing back toward the boulevard.
  let bj = 0;
  for (let z = -108; z <= 758; z += 44) {
    if (Math.abs(z - WORLD.pier.z) < 17) continue;
    buildLamp(ctx, 19.35, z, -1, (bj + 1) % 4); bj++;
  }

  // Benches along the promenade.
  const benchMat = std(0x2e7d82, { roughness: 0.66 });
  const benchWood = std(0xf6cc8a, { roughness: 0.72 });
  for (const z of [-122, -68, -14, 38, 108, 182, 310, 368, 438, 518, 602, 678, 736]) {
    if (Math.abs(z - WORLD.pier.z) < 15) continue;
    const g = new THREE.Group(); g.position.set(17.75, 0.03, z); group.add(g);
    for (let i = 0; i < 4; i++) addBox(g, 0.16, 0.055, 2.0, benchWood, 0.22 - i * 0.17, 0.56, 0);
    for (let i = 0; i < 3; i++) addBox(g, 0.055, 0.15, 2.0, benchWood, -0.45, 0.82 + i * 0.18, 0);
    addBox(g, 0.08, 0.56, 0.1, benchMat, 0, 0.28, -0.8); addBox(g, 0.08, 0.56, 0.1, benchMat, 0, 0.28, 0.8);
    addBox(g, 0.08, 0.66, 0.1, benchMat, -0.42, 0.84, -0.8); addBox(g, 0.08, 0.66, 0.1, benchMat, -0.42, 0.84, 0.8);
  }

  // Planters and hydrants dressing the city sidewalk.
  const planterMat = std(0xf1dec3, { roughness: 0.82 });
  const leafMat = std(0x2e8b5a, { roughness: 0.8 });
  const bloomCols = [0xff6e95, 0xffd257, 0xfff2dd, 0x4cd5ca];
  const planterZ = [-112, -44, 22, 102, 178, 210, 272, 356, 450, 538, 606, 644, 722, 756];
  planterZ.forEach((z, idx) => {
    if (WORLD.crossZ.some((cz) => Math.abs(z - cz) < 8)) return;
    if (z > 118 && z < 156) return;
    const g = new THREE.Group(); g.position.set(-18.5, 0.02, z); group.add(g);
    addBox(g, 1.15, 0.55, 1.65, planterMat, 0, 0.275, 0);
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), leafMat); bush.position.y = 0.78; bush.scale.set(0.86, 0.62, 1.16); g.add(bush);
    for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.095, 6, 5), std(bloomCols[(i + idx) % 4], { roughness: 0.7 })); f.position.set(Math.sin(i * 2.1) * 0.43, 0.94 + (i % 2) * 0.16, -0.62 + i * 0.24); g.add(f); }
  });
  const hydMat = std(0xe85b4f, { roughness: 0.55 });
  for (const z of [-72, 42, 204, 330, 472, 632, 734]) {
    const g = new THREE.Group(); g.position.set(-14.9, 0.03, z); group.add(g);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.5, 9), hydMat); body.position.y = 0.25; g.add(body);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.135, 8, 6), hydMat); cap.position.y = 0.52; g.add(cap);
    for (const sx of [-1, 1]) { const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.28, 8), hydMat); nozzle.rotation.z = Math.PI / 2; nozzle.position.set(sx * 0.17, 0.32, 0); g.add(nozzle); }
  }
  // Two retro trolley stops.
  buildShelter(ctx, -18.15, -22);
  buildShelter(ctx, -18.15, 286);
}
