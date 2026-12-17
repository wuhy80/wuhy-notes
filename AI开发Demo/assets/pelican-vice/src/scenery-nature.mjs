import * as THREE from 'three';
import {
  canvasTexture, cloneRepeat, std, glow, flatPlane, addBox, tubeBetween, textTexture, makePalmLeafGeometry
} from './world-helpers.mjs';

const TAU = Math.PI * 2;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function buildFlamingoStatue() {
  const g = new THREE.Group();
  const pink = std(0xff6f9f, { roughness: 0.6 });
  const light = std(0xffa6c5, { roughness: 0.65 });
  const dark = std(0xdb4a7f, { roughness: 0.65 });
  const charcoal = std(0x2f3039, { roughness: 0.55 });
  const ivory = std(0xfff2db, { roughness: 0.6 });
  // Two long legs; one lifted in a very serious yoga pose.
  const legA = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.25, 6), dark); legA.position.set(0.08, 0.65, 0); g.add(legA);
  const legB1 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.65, 6), dark); legB1.position.set(-0.1, 0.92, 0.05); legB1.rotation.z = -0.55; g.add(legB1);
  const legB2 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.5, 6), dark); legB2.position.set(-0.27, 0.62, 0.17); legB2.rotation.x = 0.9; g.add(legB2);
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), pink); body.scale.set(0.48, 0.35, 0.36); body.position.set(0, 1.42, 0); g.add(body);
  const wing = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 9), light); wing.scale.set(0.34, 0.22, 0.25); wing.position.set(-0.02, 1.5, -0.05); wing.rotation.z = -0.16; g.add(wing);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.42, 7), dark); tail.rotation.x = -Math.PI / 2 - 0.35; tail.position.set(0.02, 1.38, -0.47); g.add(tail);
  const neckPts = [V3(0.22, 1.56, 0.12), V3(0.34, 1.86, 0.16), V3(0.29, 2.19, 0.08), V3(0.12, 2.38, 0.12), V3(0.3, 2.44, 0.2)];
  const neck = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(neckPts), 16, 0.088, 8, false), pink); g.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 12, 9), pink); head.position.set(0.31, 2.45, 0.2); g.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.34, 8), ivory); beak.position.set(0.43, 2.38, 0.25); beak.rotation.z = -1.9; g.add(beak);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 7), charcoal); tip.position.set(0.53, 2.29, 0.25); tip.rotation.z = -2.15; g.add(tip);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 7, 5), charcoal); eye.position.set(0.39, 2.49, 0.31); g.add(eye);
  return g;
}

function buildPark(ctx) {
  const { group, addCollider, addUpdate, rng, WORLD } = ctx;
  const P = WORLD.park;
  const cx = (P.minX + P.maxX) / 2, cz = (P.minZ + P.maxZ) / 2, w = P.maxX - P.minX, d = P.maxZ - P.minZ;
  const lawnMat = std(0xffffff, { map: cloneRepeat(ctx.textures.grass, 5, 24), roughness: 0.95 });
  const lawn = flatPlane(w, d, lawnMat, cx, cz, 0.008); group.add(lawn);
  const pathMat = std(0xffffff, { map: cloneRepeat(ctx.textures.sidewalk, 3, 2), roughness: 0.9, color: 0xf7e6cb });
  group.add(flatPlane(w, 2.25, pathMat, cx, cz, 0.018));
  group.add(flatPlane(2.1, d, pathMat, cx, cz, 0.019));
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(5.6, 32), std(0xf1ddc2, { roughness: 0.9 }));
  plaza.rotation.x = -Math.PI / 2; plaza.position.set(cx, 0.024, 325); plaza.receiveShadow = true; group.add(plaza);
  // Central flamingo fountain.
  const cream = std(0xf8efd9, { roughness: 0.7 });
  const pink = std(0xff6d9d, { roughness: 0.58 });
  const teal = std(0x28a7a5, { roughness: 0.55 });
  const fountain = new THREE.Group(); fountain.position.set(cx, 0, cz); group.add(fountain);
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(3.25, 3.45, 0.62, 28), cream); basin.position.y = 0.31; basin.castShadow = true; fountain.add(basin);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.18, 8, 30), pink); lip.rotation.x = Math.PI / 2; lip.position.y = 0.62; fountain.add(lip);
  const water = new THREE.Mesh(new THREE.CircleGeometry(2.95, 28), std(0x39c2cc, { roughness: 0.14, metalness: 0.2, emissive: 0x0e5f6b, emissiveIntensity: 0.35 }));
  water.rotation.x = -Math.PI / 2; water.position.y = 0.64; fountain.add(water);
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.95, 0.9, 12), cream); plinth.position.y = 0.95; fountain.add(plinth);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.58, 0.4, 10), pink); pedestal.position.y = 1.56; fountain.add(pedestal);
  const statue = buildFlamingoStatue(); statue.position.set(0.2, 1.7, -0.2); statue.scale.setScalar(1.06); statue.rotation.y = -0.25; fountain.add(statue);
  // Water sparkle ring.
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU; const jet = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), glow(0xc8fbff)); jet.position.set(Math.cos(a) * 2.25, 0.7 + (i % 2) * 0.08, Math.sin(a) * 2.25); fountain.add(jet);
  }
  addCollider(cx - 3.35, cx + 3.35, cz - 3.35, cz + 3.35, 1.6);
  // Two smaller lawn flamingos on plinths, doing absolutely nothing useful.
  for (const [fx, fz, s, ry] of [[cx + 10.2, cz - 24, 0.55, 0.5], [cx - 9.2, cz + 36, 0.5, -0.8], [cx + 9.5, cz + 59, 0.5, 0.9]]) {
    const mini = buildFlamingoStatue(); mini.position.set(fx, 0.6, fz); mini.scale.setScalar(s); mini.rotation.y = ry; group.add(mini);
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.72, 0.6, 10), cream); p.position.set(fx, 0.3, fz); p.castShadow = true; group.add(p);
  }
  // Music pavilion.
  const pav = new THREE.Group(); pav.position.set(cx - 8, 0, cz + 51); group.add(pav);
  const platform = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 0.45, 8), cream); platform.position.y = 0.225; platform.castShadow = true; pav.add(platform);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.26; const col = addBox(pav, 0.2, 3.2, 0.2, std(0xfff3dc, { roughness: 0.6 }), Math.cos(a) * 2.75, 2.04, Math.sin(a) * 2.75); }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(4.05, 1.8, 8), teal); roof.position.y = 4.6; roof.rotation.y = 0.39; roof.castShadow = true; pav.add(roof);
  const roofBand = new THREE.Mesh(new THREE.TorusGeometry(3.72, 0.14, 6, 8), pink); roofBand.rotation.x = Math.PI / 2; roofBand.position.y = 3.74; roofBand.rotation.z = 0.39; pav.add(roofBand);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), glow(0xffd567)); finial.position.y = 5.62; pav.add(finial);
  addCollider(cx - 11.4, cx - 4.6, cz + 47.6, cz + 54.4, 3.5);
  // Park entry arch sign.
  const signTex = textTexture('FLAMINGO PARK', { w: 1280, h: 256, bg: '#1e858b', fg: '#fff1d2', accent: '#ffce5c', sub: 'PELICANS WELCOME  •  BIKES BORROWED', font: '900 118px Impact, Arial Black, sans-serif', border: 10 });
  for (const sx of [-3.7, 3.7]) addBox(group, 0.34, 4.1, 0.34, teal, cx + sx, 2.05, P.maxZ - 1.2);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 1.6), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.55, side: THREE.DoubleSide })); sign.position.set(cx, 4.22, P.maxZ - 1.2); sign.rotation.y = Math.PI; group.add(sign);
  addBox(group, 0.26, 0.26, 0.3, teal, cx, 4.22, P.maxZ - 1.2);

  // Lush broadleaf trees, planted with great enthusiasm and poor planning.
  const trunkMat = std(0x80583d, { roughness: 0.9 });
  const leafMats = [std(0x2c8b57, { roughness: 0.86 }), std(0x47aa62, { roughness: 0.84 }), std(0x72bf70, { roughness: 0.82 })];
  const trees = [
    [-72, 264, 1.2], [-55, 272, 1.05], [-72.5, 300, 1.1], [-51, 292, 0.95], [-73, 334, 1.15], [-54, 346, 1.0],
    [-71, 362, 1.05], [-51.5, 388, 1.15], [-76, 393, 0.95], [-56, 315, 0.9], [-77, 305, 0.82], [-50.5, 365, 0.9]
  ];
  const treeCrowns = [];
  for (const [tx, tz, ts] of trees) {
    const tg = new THREE.Group(); tg.position.set(tx, 0, tz); group.add(tg);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * ts, 0.36 * ts, 2.8 * ts, 8), trunkMat); trunk.position.y = 1.4 * ts; trunk.castShadow = true; tg.add(trunk);
    const crown = new THREE.Group(); crown.position.y = 3.2 * ts; crown.userData.dynamic = true; tg.add(crown);
    for (let i = 0; i < 4; i++) {
      const a = i * 1.57 + tz; const fol = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), leafMats[i % 3]);
      fol.scale.set((1.45 + (i % 2) * 0.35) * ts, (1.0 + (i % 3) * 0.14) * ts, (1.3 + (i % 2) * 0.3) * ts);
      fol.position.set(Math.cos(a) * 0.82 * ts, (i === 0 ? 0.55 : 0.2) * ts, Math.sin(a) * 0.82 * ts); fol.castShadow = true; crown.add(fol);
    }
    treeCrowns.push({ crown, phase: tx * 0.31, amp: 0.018 });
  }
  addUpdate((dt, t) => { for (const c of treeCrowns) { c.crown.rotation.z = Math.sin(t * 0.7 + c.phase) * c.amp; c.crown.rotation.x = Math.cos(t * 0.55 + c.phase) * c.amp * 0.7; } });

  // Flower beds.
  const soil = std(0x7e583c, { roughness: 0.95 });
  const flowerCols = [0xff6f99, 0xffd45a, 0xfff2db, 0xa478e8, 0x54d9ca];
  const beds = [[-70, 279], [-57, 287], [-70, 340], [-56, 383], [-68, 392]];
  beds.forEach(([bx, bz], bi) => {
    addBox(group, 4.3, 0.3, 2.3, std(0xe9d5b6, { roughness: 0.85 }), bx, 0.17, bz);
    addBox(group, 3.75, 0.16, 1.8, soil, bx, 0.33, bz);
    for (let i = 0; i < 12; i++) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.13, 6, 5), leafMats[i % 3]); leaf.position.set(bx - 1.6 + (i % 6) * 0.64, 0.44, bz - 0.5 + Math.floor(i / 6) * 1.0); leaf.scale.y = 0.65; group.add(leaf);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.085, 6, 5), std(flowerCols[(i + bi) % flowerCols.length], { roughness: 0.65 })); fl.position.set(leaf.position.x, 0.57, leaf.position.z); group.add(fl);
    }
  });
  // Park benches.
  const benchMat = std(0x267f82, { roughness: 0.65 }); const benchWood = std(0xf2c886, { roughness: 0.74 });
  for (const [bx, bz, ry] of [[cx - 4, cz - 12, Math.PI / 2], [cx + 4, cz - 12, -Math.PI / 2], [cx - 4, cz + 12, Math.PI / 2], [cx + 4, cz + 12, -Math.PI / 2], [cx - 14, cz - 34, 0]]) {
    const b = new THREE.Group(); b.position.set(bx, 0.02, bz); b.rotation.y = ry; group.add(b);
    for (let i = 0; i < 3; i++) addBox(b, 1.85, 0.07, 0.15, benchWood, 0, 0.56, -0.15 + i * 0.16);
    for (let i = 0; i < 2; i++) addBox(b, 1.85, 0.15, 0.06, benchWood, 0, 0.82 + i * 0.18, 0.28);
    addBox(b, 0.1, 0.55, 0.46, benchMat, -0.72, 0.285, 0); addBox(b, 0.1, 0.55, 0.46, benchMat, 0.72, 0.285, 0);
  }
  // Small warm park lamps.
  for (const [lx, lz] of [[cx - 3.8, 302], [cx + 3.8, 302], [cx - 3.8, 349], [cx + 3.8, 349]]) {
    addBox(group, 0.1, 2.7, 0.1, teal, lx, 1.38, lz);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), glow(0xffe4a4)); globe.position.set(lx, 2.82, lz); group.add(globe);
    if (ctx.haloMaterial) { const h = new THREE.Sprite(ctx.haloMaterial); h.position.set(lx, 2.82, lz); h.scale.set(2.1, 2.1, 1); group.add(h); }
  }
}

function buildBeach(ctx) {
  const { group, addCollider, addUpdate, rng, WORLD } = ctx;
  const sand = ctx.textures.sand; const pierZ = WORLD.pier.z;
  // Beach ground is laid down by world; here we dress it.
  const umbrellaCols = [0xff6c8d, 0xffd052, 0x45c8bd, 0xff9956, 0xa27de2, 0xfdf1d8];
  const umbrellaMats = umbrellaCols.map((c) => std(c, { roughness: 0.82, side: THREE.DoubleSide }));
  const whiteMat = std(0xfff4df, { roughness: 0.8 });
  const poleMat = std(0xf7eee1, { roughness: 0.52, metalness: 0.25 });
  const towelMats = [0xff7b9f, 0x3ac7be, 0xffd45c, 0x8a6cdd, 0xff8d56, 0x63bfe6].map((c) => std(c, { roughness: 0.9, side: THREE.DoubleSide }));
  const canopyGeo = new THREE.ConeGeometry(1.95, 0.64, 10, 1, true);
  const poleGeo = new THREE.CylinderGeometry(0.04, 0.055, 2.75, 8);
  function addUmbrella(x, z, ci, extra = false) {
    const g = new THREE.Group(); g.position.set(x, 0.02, z); g.rotation.y = rng() * TAU; group.add(g);
    const tilt = new THREE.Group(); tilt.rotation.z = (rng() - 0.5) * 0.22; tilt.rotation.x = (rng() - 0.5) * 0.14; g.add(tilt);
    const pole = new THREE.Mesh(poleGeo, poleMat); pole.position.y = 1.37; pole.castShadow = true; tilt.add(pole);
    const canopy = new THREE.Mesh(canopyGeo, umbrellaMats[ci % umbrellaMats.length]); canopy.position.y = 2.82; canopy.castShadow = true; tilt.add(canopy);
    const trim = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.055, 6, 12), whiteMat); trim.rotation.x = Math.PI / 2; trim.position.y = 2.52; tilt.add(trim);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.09, 7, 5), whiteMat); knob.position.y = 3.18; tilt.add(knob);
    // Towels and a tiny stripe.
    for (let k = 0; k < 2; k++) {
      const tx = x - 1.55 + k * 2.9 + rng() * 0.45, tz = z + 1.25 + rng() * 0.8;
      const towel = flatPlane(1.05, 1.95, towelMats[(ci + k + 1) % towelMats.length], tx, tz, 0.036, false); towel.rotation.y = (rng() - 0.5) * 0.35; group.add(towel);
      const stripe = flatPlane(1.1, 0.25, whiteMat, tx, tz + 0.42, 0.041, false); stripe.rotation.y = towel.rotation.y; group.add(stripe);
    }
    if (extra) {
      const ball = new THREE.Group(); ball.position.set(x + 1.9, 0.3, z + 0.3); group.add(ball);
      const sb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10), std(umbrellaCols[(ci + 2) % 4], { roughness: 0.55 })); ball.add(sb);
      for (let k = 0; k < 2; k++) { const band = new THREE.Mesh(new THREE.TorusGeometry(0.283, 0.028, 5, 16), whiteMat); band.rotation.x = 0.7 + k * 0.75; ball.add(band); }
    }
  }
  for (let i = 0; i < 26; i++) {
    let z = -124 + i * 35 + rng() * 10;
    if (Math.abs(z - pierZ) < 25) z += 52;
    if (z > 784) z = 776;
    if ([20, 350, 650].some((tz) => Math.abs(z - tz) < 11)) z += 14;
    if (Math.abs(z - 176) < 8) z += 11;
    const x = 23.2 + rng() * 21.5;
    addUmbrella(x, z, i, i % 4 === 0);
    if (x < 33 && i % 2 === 0) addUmbrella(x + 5.0 + rng() * 1.3, z + 4.0 + rng() * 2.0, i + 3, false);
  }
  // Sun-baked low-poly rocks at the shoreline.
  const rockMat = std(0x8f796b, { roughness: 0.94 });
  for (let i = 0; i < 14; i++) {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.46 + rng() * 0.38, 0), rockMat);
    r.position.set(49.8 + rng() * 1.8, 0.16, -142 + i * 66 + rng() * 20); r.rotation.set(rng() * 2, rng() * 3, rng() * 2); r.scale.y = 0.62; group.add(r);
  }

  // Surfboards planted in the sand like a very colorful fence.
  const boardCols = [0xff6d8f, 0xffd55a, 0x36c5bb, 0x596fe2, 0xff9256];
  for (let i = 0; i < 5; i++) {
    const bx = 39.6 + i * 0.85, bz = 114 + i * 0.55;
    const board = new THREE.Mesh(new THREE.CapsuleGeometry(0.23, 1.55, 4, 10), std(boardCols[i], { roughness: 0.42 }));
    board.scale.z = 0.16; board.position.set(bx, 1.05, bz); board.rotation.z = (i % 2 ? -1 : 1) * (0.08 + i * 0.02); board.rotation.x = 0.12; board.castShadow = true; group.add(board);
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 4), std(0xfff1d5)); fin.position.set(bx + 0.13, 0.28, bz + 0.04); fin.rotation.z = -1.1; group.add(fin);
  }

  // Lifeguard towers.
  const towerThemes = [
    { body: 0xfff2da, accent: 0xff6c8a, roof: 0x2db5ad, trim: 0xffd35b },
    { body: 0xffe38a, accent: 0x2ba7ae, roof: 0xff7b58, trim: 0xfff2dc },
    { body: 0xffd3c6, accent: 0x40b9a2, roof: 0x8867d0, trim: 0xffe389 }
  ];
  function buildTower(x, z, ti) {
    const th = towerThemes[ti];
    const g = new THREE.Group(); g.position.set(x, 0.02, z); group.add(g);
    const body = std(th.body, { roughness: 0.76 }); const accent = std(th.accent, { roughness: 0.65 }); const roofM = std(th.roof, { roughness: 0.62 }); const trimM = std(th.trim, { roughness: 0.65 });
    for (const sx of [-1.2, 1.2]) for (const sz of [-1.15, 1.15]) addBox(g, 0.16, 2.25, 0.16, trimM, sx, 1.125, sz);
    tubeBetween(g, V3(-1.2, 0.3, 1.15), V3(1.2, 2.0, 1.15), 0.055, accent, 6);
    tubeBetween(g, V3(1.2, 0.3, -1.15), V3(-1.2, 2.0, -1.15), 0.055, accent, 6);
    addBox(g, 3.35, 0.2, 3.25, trimM, 0, 2.28, 0);
    addBox(g, 2.6, 2.05, 2.45, body, 0, 3.4, 0);
    addBox(g, 2.76, 0.22, 2.62, accent, 0, 2.48, 0);
    const windowMat = std(0x153c49, { roughness: 0.16, metalness: 0.45 });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 0.88), windowMat); win.position.set(-1.315, 3.55, 0); win.rotation.y = -Math.PI / 2; g.add(win);
    const frame = addBox(g, 0.06, 0.12, 1.95, trimM, -1.34, 3.07, 0);
    addBox(g, 0.06, 0.11, 1.95, trimM, -1.34, 4.03, 0);
    addBox(g, 1.95, 0.11, 0.06, trimM, 0, 4.03, -1.24);
    // Roof + finial flag.
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.55, 1.05, 4), roofM); roof.position.set(0, 5.0, 0); roof.rotation.y = Math.PI / 4; roof.scale.z = 0.92; roof.castShadow = true; g.add(roof);
    addBox(g, 0.08, 2.6, 0.08, poleMat, 0.85, 5.8, -0.6);
    const flagGeo = new THREE.PlaneGeometry(1.05, 0.6, 3, 1); flagGeo.translate(0.525, 0, 0);
    const flag = new THREE.Mesh(flagGeo, std(th.accent, { side: THREE.DoubleSide, roughness: 0.7 })); flag.userData.dynamic = true; flag.position.set(0.89, 6.75, -0.6); flag.rotation.y = Math.PI / 2; g.add(flag);
    // Sign facing the boulevard.
    const labelTex = textTexture('LIFEGUARD', { w: 640, h: 130, bg: '#fff2d9', fg: '#1b767c', accent: th.accent, font: '900 76px Impact, Arial Black, sans-serif', border: 7, glow: false });
    const label = new THREE.Mesh(new THREE.PlaneGeometry(2.25, 0.45), new THREE.MeshBasicMaterial({ map: labelTex, toneMapped: false })); label.position.set(-1.33, 4.36, 0); label.rotation.y = -Math.PI / 2; g.add(label);
    // Ramp down the back (toward +Z).
    const ramp = addBox(g, 1.08, 0.12, 4.5, trimM, 0.3, 1.22, 3.45, { rx: -0.52 });
    for (let i = 0; i < 7; i++) addBox(g, 1.12, 0.035, 0.12, accent, 0.3, 0.27 + i * 0.29, 1.7 + i * 0.52, { rx: -0.52 });
    addCollider(x - 1.85, x + 1.85, z - 1.75, z + 1.95, 2.4);
    addUpdate((dt, t) => { flag.rotation.z = Math.sin(t * 3.4 + ti) * 0.1; });
  }
  buildTower(42, 20, 0); buildTower(42, 350, 1); buildTower(41.5, 650, 2);

  // Volleyball net + court.
  const netX = 34.6, netZ = 176;
  for (const sz of [netZ - 5.5, netZ + 5.5]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.55, 8), poleMat); post.position.set(netX, 1.3, sz); post.castShadow = true; group.add(post);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), std(0xff6f8a)); cap.position.set(netX, 2.62, sz); group.add(cap);
  }
  const netTex = canvasTexture(512, 96, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,249,232,.88)'; g.lineWidth = 2.4;
    for (let x = 0; x <= w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y <= h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  });
  const net = new THREE.Mesh(new THREE.PlaneGeometry(11, 0.98), new THREE.MeshStandardMaterial({ map: netTex, transparent: true, side: THREE.DoubleSide, roughness: 0.8, depthWrite: false }));
  net.rotation.y = Math.PI / 2; net.position.set(netX, 1.78, netZ); group.add(net);
  for (const yy of [1.31, 2.25]) { const tape = addBox(group, 0.035, 0.085, 11.15, whiteMat, netX, yy, netZ); }
  // Court lines painted on the sand.
  const lineMat = std(0xecf7ee, { roughness: 0.9, transparent: true, opacity: 0.72 });
  group.add(flatPlane(12.4, 0.13, lineMat, netX, netZ - 6.2, 0.038, false));
  group.add(flatPlane(12.4, 0.13, lineMat, netX, netZ + 6.2, 0.038, false));
  group.add(flatPlane(0.13, 12.5, lineMat, netX - 6.2, netZ, 0.038, false));
  group.add(flatPlane(0.13, 12.5, lineMat, netX + 6.2, netZ, 0.038, false));

  // Two slightly lopsided sandcastles, both with sea views.
  const castleSand = std(0xd3ad73, { roughness: 0.97 });
  for (const [sx, sz, sc] of [[30.5, -18, 1.0], [36, 492, 1.25]]) {
    const c = new THREE.Group(); c.position.set(sx, 0.02, sz); c.scale.setScalar(sc); group.add(c);
    addBox(c, 2.4, 0.65, 2.1, castleSand, 0, 0.325, 0);
    for (const [tx, tz] of [[-1.02, -0.86], [1.02, -0.86], [-1.02, 0.86], [1.02, 0.86], [0, 0.3]]) {
      addBox(c, 0.62, 1.0, 0.62, castleSand, tx, 0.82, tz); addBox(c, 0.8, 0.18, 0.8, castleSand, tx, 1.38, tz);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.62, 4), castleSand); cone.position.set(tx, 1.76, tz); cone.rotation.y = Math.PI / 4; cone.castShadow = true; c.add(cone);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.24), std(0xff6d90, { side: THREE.DoubleSide })); flag.position.set(tx + 0.2, 2.2, tz); c.add(flag);
    }
  }
}

function buildPalms(ctx) {
  const { group, addUpdate, rng, WORLD } = ctx;
  const P = WORLD.pier;
  const trunkTex = canvasTexture(64, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8d6849'); gr.addColorStop(0.5, '#a9825b'); gr.addColorStop(1, '#765438');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) { g.fillStyle = 'rgba(57,35,19,.32)'; g.fillRect(0, y, w, 4); g.fillStyle = 'rgba(255,223,170,.16)'; g.fillRect(0, y + 5, w, 2); }
    for (let i = 0; i < 70; i++) { g.fillStyle = 'rgba(52,31,17,.15)'; g.fillRect((i * 37) % w, (i * 91) % h, 2, 8 + (i % 4) * 2); }
  });
  const trunkMat = std(0xffffff, { map: cloneRepeat(trunkTex, 1, 4), roughness: 0.92 });
  const leafGeo = makePalmLeafGeometry(4.6, 1.42);
  const leafMat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.74, metalness: 0.0 });
  const fronds = [];
  function addPalm(x, z, h, leanX, leanZ, scale = 1) {
    const curve = new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(leanX * 0.18, h * 0.34, leanZ * 0.18), V3(leanX * 0.62, h * 0.7, leanZ * 0.62), V3(leanX, h, leanZ)]);
    const trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 9, 0.21, 7, false), trunkMat);
    trunk.position.set(x, 0.02, z); trunk.scale.setScalar(scale); trunk.castShadow = true; group.add(trunk);
    const tx = x + leanX * scale, ty = 0.02 + h * scale, tz = z + leanZ * scale;
    const palmPhase = rng() * TAU;
    const yaw0 = rng() * TAU;
    const n = 10;
    for (let k = 0; k < n; k++) {
      const isCrown = k < 4;
      const yaw = yaw0 + (k / n) * TAU + (rng() - 0.5) * 0.25;
      const tilt = isCrown ? -0.62 + rng() * 0.2 : 0.02 + (rng() - 0.5) * 0.22 + (k % 2) * 0.1;
      fronds.push({ x: tx, y: ty, z: tz, yaw, tilt, roll: (rng() - 0.5) * 0.18, scale: scale * (isCrown ? 0.74 + rng() * 0.16 : 0.86 + rng() * 0.26), phase: palmPhase, k });
    }
    // A small cluster of coconuts under the crown.
    const cocoMat = std(0x6d4c30, { roughness: 0.9 });
    const coco = new THREE.Mesh(new THREE.SphereGeometry(0.2 * scale, 7, 5), cocoMat); coco.position.set(tx + 0.14 * scale, ty - 0.18 * scale, tz + 0.1 * scale); coco.castShadow = true; group.add(coco);
  }
  // Promenade row.
  for (let z = -146; z <= 790; z += 22.5) {
    if (Math.abs(z - P.z) < 17) continue;
    addPalm(17.05 + rng() * 0.45, z + (rng() - 0.5) * 3.5, 8.1 + rng() * 2.2, -0.55 + rng() * 1.15, -0.6 + rng() * 1.2, 0.93 + rng() * 0.16);
  }
  // City sidewalk row.
  for (let z = -138; z <= 758; z += 26.5) {
    if (WORLD.crossZ.some((cz) => Math.abs(z - cz) < 9.5)) continue;
    if (z > 117 && z < 158) continue;
    addPalm(-16.35 + rng() * 0.35, z + (rng() - 0.5) * 2.5, 7.5 + rng() * 2.0, 0.35 + rng() * 0.65, -0.55 + rng() * 1.1, 0.9 + rng() * 0.16);
  }
  // Scattered beach palms.
  for (let z = -132; z <= 766; z += 37) {
    if (Math.abs(z - P.z) < 20) continue;
    if ([20, 350, 650].some((tz) => Math.abs(z - tz) < 10)) continue;
    if (Math.abs(z - 176) < 9) continue;
    addPalm(22.7 + rng() * 5.2, z + (rng() - 0.5) * 7.5, 5.8 + rng() * 2.3, -0.8 + rng() * 1.6, -0.9 + rng() * 1.8, 0.8 + rng() * 0.16);
  }
  // Flamingo Park palms.
  for (const [px, pz] of [[-74, 258], [-55, 258], [-51.5, 270], [-76, 288], [-52, 303], [-74, 318], [-51.5, 336], [-75, 349], [-52.5, 359], [-75, 382], [-52, 394], [-58, 396]]) {
    addPalm(px, pz, 7.2 + rng() * 2.2, (rng() - 0.5) * 1.8, (rng() - 0.5) * 2.0, 0.86 + rng() * 0.16);
  }
  // One giant hero palm near the start with a postcard silhouette.
  addPalm(21.5, -42, 11.3, 1.4, -0.8, 1.12);
  addPalm(23.6, 292, 10.4, -1.25, 0.75, 1.1);
  addPalm(21.0, 612, 10.7, 1.1, -0.6, 1.1);

  const mesh = new THREE.InstancedMesh(leafGeo, leafMat, fronds.length);
  mesh.castShadow = true; mesh.receiveShadow = false; mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  group.add(mesh);
  const dummy = new THREE.Object3D();
  const euler = new THREE.Euler();
  function updateFronds(t) {
    for (let i = 0; i < fronds.length; i++) {
      const f = fronds[i];
      const sway = Math.sin(t * 0.74 + f.phase + f.k * 0.45);
      const gust = Math.sin(t * 1.5 + f.phase * 2.1 + f.k) * 0.4;
      dummy.position.set(f.x + sway * 0.035, f.y + gust * 0.02, f.z);
      euler.set(f.tilt + sway * 0.03 + gust * 0.018, f.yaw + sway * 0.065 + gust * 0.035, f.roll + sway * 0.035, 'YXZ');
      dummy.quaternion.setFromEuler(euler);
      dummy.scale.setScalar(f.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  updateFronds(0);
  addUpdate((dt, t) => updateFronds(t));
}

function buildBoatsAndGulls(ctx) {
  const { group, addUpdate, rng } = ctx;
  // Sailboats.
  const hullCols = [0xfff0d7, 0xff7c93, 0x3dbbb4, 0xffd260, 0x8a72d8];
  const sailCols = [0xfff3df, 0xffd7c6, 0xfff3df, 0xcff3eb, 0xffe2ec];
  const boats = [];
  const coords = [[96, 120, 7, 0], [160, 395, 10, 1], [128, 545, 8, 2], [235, 205, 12, 3], [188, 690, 9, 4], [92, 700, 7, 2]];
  coords.forEach(([bx, bz, range, ci], i) => {
    const b = new THREE.Group(); b.position.set(bx, 0.05, bz); b.userData.dynamic = true; group.add(b);
    const hullMat = std(hullCols[ci], { roughness: 0.45 });
    const hull = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8), hullMat); hull.scale.set(2.3, 0.42, 0.58); hull.position.y = 0.2; b.add(hull);
    addBox(b, 2.2, 0.12, 0.76, std(0xf5e5ca, { roughness: 0.7 }), -0.1, 0.48, 0);
    addBox(b, 1.0, 0.55, 0.62, std(0xfff0d8, { roughness: 0.72 }), -0.5, 0.78, 0);
    const mastMat = std(0xe7d8bf, { roughness: 0.5, metalness: 0.2 });
    addBox(b, 0.08, 8.2, 0.08, mastMat, 0.3, 4.7, 0);
    addBox(b, 2.5, 0.06, 0.06, mastMat, 1.45, 2.0, 0);
    const mainShape = new THREE.Shape(); mainShape.moveTo(0.36, 1.8); mainShape.lineTo(0.38, 8.55); mainShape.quadraticCurveTo(1.5, 6.0, 2.55, 2.15); mainShape.lineTo(0.36, 1.8);
    const mainMat = new THREE.MeshStandardMaterial({ color: sailCols[ci], roughness: 0.8, side: THREE.DoubleSide });
    const mainSail = new THREE.Mesh(new THREE.ShapeGeometry(mainShape), mainMat); mainSail.position.z = 0.06; b.add(mainSail);
    const jibShape = new THREE.Shape(); jibShape.moveTo(0.25, 8.25); jibShape.lineTo(0.25, 1.2); jibShape.lineTo(-2.1, 1.2); jibShape.lineTo(0.25, 8.25);
    const jib = new THREE.Mesh(new THREE.ShapeGeometry(jibShape), new THREE.MeshStandardMaterial({ color: 0xfff5e6, roughness: 0.8, side: THREE.DoubleSide })); jib.position.z = -0.05; b.add(jib);
    const stripe = addBox(b, 2.1, 0.16, 0.07, std(0x208f96, { roughness: 0.6 }), 0.0, 8.58, 0.02);
    const flagGeo = new THREE.PlaneGeometry(0.72, 0.38, 3, 1); flagGeo.translate(0.36, 0, 0);
    const pennant = new THREE.Mesh(flagGeo, std(0xff6c8d, { side: THREE.DoubleSide })); pennant.position.set(0.34, 8.8, 0); b.add(pennant);
    // Simple white wake.
    const wakeShape = new THREE.Shape(); wakeShape.moveTo(-1.8, -0.45); wakeShape.lineTo(-7.0, -1.5); wakeShape.lineTo(-5.2, 0); wakeShape.lineTo(-7.0, 1.5); wakeShape.lineTo(-1.8, 0.45); wakeShape.lineTo(-1.8, -0.45);
    const wake = new THREE.Mesh(new THREE.ShapeGeometry(wakeShape), new THREE.MeshBasicMaterial({ color: 0xf6fffa, transparent: true, opacity: 0.28, depthWrite: false })); wake.rotation.x = -Math.PI / 2; wake.position.y = -0.02; b.add(wake);
    boats.push({ b, bx, bz, range, phase: i * 1.7, yaw: (rng() - 0.5) * 0.5 });
  });
  addUpdate((dt, t) => {
    for (const bt of boats) {
      bt.b.position.x = bt.bx + Math.sin(t * 0.075 + bt.phase) * bt.range;
      bt.b.position.z = bt.bz + Math.cos(t * 0.06 + bt.phase) * bt.range * 0.7;
      bt.b.position.y = 0.06 + Math.sin(t * 0.8 + bt.phase) * 0.12;
      bt.b.rotation.y = bt.yaw + Math.sin(t * 0.05 + bt.phase) * 0.25;
      bt.b.rotation.z = Math.sin(t * 0.62 + bt.phase) * 0.055;
      bt.b.rotation.x = Math.sin(t * 0.5 + bt.phase * 1.3) * 0.03;
    }
  });
  // Seagulls wheeling over the beach.
  const gullBodyMat = std(0xfff4e6, { roughness: 0.8 });
  const gullWingMat = new THREE.MeshStandardMaterial({ color: 0xf8ede0, roughness: 0.8, side: THREE.DoubleSide });
  const gullTipMat = new THREE.MeshStandardMaterial({ color: 0x4a545b, roughness: 0.8, side: THREE.DoubleSide });
  const beakMat = std(0xffb233, { roughness: 0.55 });
  function wingGeo(mirror) {
    const s = new THREE.Shape();
    const sx = mirror ? -1 : 1;
    s.moveTo(0, 0); s.lineTo(sx * 0.56, 0.34); s.lineTo(sx * 1.25, 0.2); s.lineTo(sx * 1.08, 0.02); s.lineTo(sx * 0.62, -0.16); s.lineTo(0, -0.12); s.lineTo(0, 0);
    const geo = new THREE.ShapeGeometry(s);
    return geo;
  }
  const wingRGeo = wingGeo(false), wingLGeo = wingGeo(true);
  const tipRGeo = (() => { const s = new THREE.Shape(); s.moveTo(0.88, 0.26); s.lineTo(1.42, 0.22); s.lineTo(1.1, -0.04); s.lineTo(0.78, 0.02); s.lineTo(0.88, 0.26); return new THREE.ShapeGeometry(s); })();
  const tipLGeo = (() => { const s = new THREE.Shape(); s.moveTo(-0.88, 0.26); s.lineTo(-1.42, 0.22); s.lineTo(-1.1, -0.04); s.lineTo(-0.78, 0.02); s.lineTo(-0.88, 0.26); return new THREE.ShapeGeometry(s); })();
  const flocks = [
    { x: 18, z: -24, y: 19, r: 19, n: 4, speed: 0.28 },
    { x: 94, z: 255, y: 27, r: 25, n: 4, speed: 0.22 },
    { x: -62, z: 322, y: 21, r: 23, n: 3, speed: 0.3 },
    { x: 26, z: 520, y: 18, r: 20, n: 3, speed: 0.25 },
    { x: 34, z: 710, y: 16, r: 18, n: 3, speed: 0.26 }
  ];
  const gulls = [];
  flocks.forEach((fl, fi) => {
    for (let i = 0; i < fl.n; i++) {
      const g = new THREE.Group(); g.userData.dynamic = true; group.add(g);
      const body = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 7), gullBodyMat); body.scale.set(0.18, 0.14, 0.54); g.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 9, 7), gullBodyMat); head.position.set(0, 0.08, 0.48); g.add(head);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.27, 6), beakMat); beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.05, 0.71); g.add(beak);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 5), gullWingMat); tail.rotation.x = -Math.PI / 2; tail.position.set(0, 0.02, -0.6); g.add(tail);
      const wingR = new THREE.Mesh(wingRGeo, gullWingMat); wingR.rotation.x = -Math.PI / 2; wingR.position.set(0.1, 0.08, 0.05); g.add(wingR);
      const tipR = new THREE.Mesh(tipRGeo, gullTipMat); tipR.rotation.x = -Math.PI / 2; tipR.position.set(0.1, 0.082, 0.05); wingR.add(tipR); tipR.position.set(0.95, 0, 0.03); tipR.rotation.x = 0;
      const wingL = new THREE.Mesh(wingLGeo, gullWingMat); wingL.rotation.x = -Math.PI / 2; wingL.position.set(-0.1, 0.08, 0.05); g.add(wingL);
      const tipL = new THREE.Mesh(tipLGeo, gullTipMat); tipL.rotation.x = 0; wingL.add(tipL); tipL.position.set(-0.95, 0, 0.03);
      g.scale.setScalar(1.15 + (i % 2) * 0.22);
      gulls.push({ g, wingR, wingL, fl, a: (i / fl.n) * TAU + fi * 0.8 + (rng() - 0.5) * 0.3, y: fl.y + (i % 3 - 1) * 2.2, r: fl.r * (0.78 + i * 0.08), phase: rng() * TAU, rate: 4.2 + rng() * 1.6 });
    }
  });
  addUpdate((dt, t) => {
    for (const gu of gulls) {
      gu.a += dt * gu.fl.speed;
      const x = gu.fl.x + Math.cos(gu.a) * gu.r;
      const z = gu.fl.z + Math.sin(gu.a) * gu.r;
      gu.g.position.set(x, gu.y + Math.sin(t * 0.45 + gu.phase) * 1.3, z);
      gu.g.rotation.set(0.08 * Math.sin(t * 0.7 + gu.phase), -gu.a + Math.PI * 0.03, 0.26);
      const flap = Math.sin(t * gu.rate + gu.phase) * 0.55 + 0.06;
      gu.wingR.rotation.z = flap; gu.wingL.rotation.z = -flap;
    }
  });
}

export function decorateNature(ctx) {
  buildPalms(ctx);
  buildBeach(ctx);
  buildPark(ctx);
  buildBoatsAndGulls(ctx);
}
