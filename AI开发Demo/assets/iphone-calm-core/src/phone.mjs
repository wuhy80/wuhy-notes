// phone.mjs — iPhone 整机与七层内部件。单位 cm，机身坐标：+Y 上、+X 机身右侧、+Z 屏幕。
// 「背面视角组」rv()：绕 Y 转 180°，使组内 +X = 从背面看的右手边、+Z 朝向背面，贴图文字不会镜像。
import * as THREE from 'three';
import { panel, sweep, roundRectOutline, roundedRect, roundedRectPath, circleHole, extrude, flexRibbon, fitTexture } from './geo.mjs';
import * as TX from './textures.mjs';

export const DIM = { W: 7.19, H: 14.69, D: 0.83, R: 1.07, wall: 0.13 };
const hw = DIM.W / 2, hh = DIM.H / 2, hz = DIM.D / 2, T = DIM.wall;
const C = 0.085, CI = 0.02; // 外缘圆角、内角圆角

const rv = parent => {
  const g = new THREE.Group();
  g.rotation.y = Math.PI;
  parent.add(g);
  return g;
};

// 中框截面（逆时针：内壁向下 → 后缘 → 外后圆角 → 外侧面向上 → 外前圆角 → 前缘）
function bandProfile(bulge) {
  const pts = [];
  const arc = (cx, cz, r, a0, a1, n) => {
    for (let k = 0; k <= n; k++) {
      const a = a0 + ((a1 - a0) * k) / n;
      pts.push({ d: cx + r * Math.cos(a), z: cz + r * Math.sin(a) });
    }
  };
  arc(-T + CI, -hz + CI, CI, Math.PI, Math.PI * 1.5, 3);
  pts.push({ d: -C, z: -hz });
  arc(-C, -(hz - C), C, -Math.PI / 2, 0, 10);
  const flat = hz - C;
  for (let k = 1; k < 6; k++) {
    const f = k / 6;
    pts.push({ d: bulge * Math.sin(Math.PI * f), z: -flat + 2 * flat * f });
  }
  pts.push({ d: 0, z: flat });
  arc(-C, hz - C, C, 0, Math.PI / 2, 10);
  pts.push({ d: -T + CI, z: hz });
  arc(-T + CI, hz - CI, CI, Math.PI / 2, Math.PI, 3);
  // v 轴范围：外侧面的下端 (0, -flat) 到上端 (0, flat)
  let acc = 0;
  const v = pts.map((p, i) => {
    if (i) acc += Math.hypot(p.d - pts[i - 1].d, p.z - pts[i - 1].z);
    return acc;
  });
  const iBot = pts.findIndex(p => p.d === 0 && Math.abs(p.z + flat) < 1e-6);
  const iTop = pts.findIndex(p => p.d === 0 && Math.abs(p.z - flat) < 1e-6);
  pts.vSide = [v[iBot] / acc, v[iTop] / acc];
  return pts;
}

// Simple Icons 的 Apple 路径（24×24，y 向下）→ 三个 Shape
function appleShape(k) {
  const d = 'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.03 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.56-1.702';
  const s = new THREE.Shape();
  const tok = d.match(/[a-zA-Z]|-?\d*\.?\d+/g);
  const P = (x, y) => [(x - 12) * k, (12 - y) * k];
  let i = 0, cx = 0, cy = 0;
  const num = () => parseFloat(tok[i++]);
  while (i < tok.length) {
    const c = tok[i++];
    if (c === 'M' || c === 'm') {
      const x = num(), y = num();
      if (c === 'm') { cx += x; cy += y; } else { cx = x; cy = y; }
      s.moveTo(...P(cx, cy));
    } else if (c === 'c' || c === 'C') {
      const v = [];
      for (let n = 0; n < 6; n++) v.push(num());
      const a = c === 'c' ? [cx, cy] : [0, 0];
      s.bezierCurveTo(...P(a[0] + v[0], a[1] + v[1]), ...P(a[0] + v[2], a[1] + v[3]), ...P(a[0] + v[4], a[1] + v[5]));
      cx = a[0] + v[4]; cy = a[1] + v[5];
    } else if (c === 'z' || c === 'Z') s.closePath();
  }
  return s;
}

function lens(M) {
  const g = new THREE.Group();
  const lathe = (pts, mat, seg = 80) => {
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), mat);
    g.add(m);
    return m;
  };
  lathe([[0.60, 0], [0.82, 0], [0.85, 0.03], [0.85, 0.15], [0.81, 0.19], [0.66, 0.205], [0.60, 0.19]], M.lensRing);
  lathe([[0.60, 0.19], [0.52, 0.04], [0.44, 0.0]], M.matte);
  lathe([[0.44, 0.0], [0.37, 0.035], [0.27, 0.062], [0.14, 0.076], [0.0, 0.081]], M.lensDome);
  const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), M.matte);
  pupil.rotation.x = -Math.PI / 2; pupil.position.y = 0.086; g.add(pupil);
  const cover = new THREE.Mesh(new THREE.CircleGeometry(0.605, 64), M.sapphire);
  cover.rotation.x = -Math.PI / 2; cover.position.y = 0.197; g.add(cover);
  g.rotation.x = Math.PI / 2; // 轴向指向背面视角的 +Z
  return g;
}

export function buildPhone() {
  const root = new THREE.Group();
  const frosted = TX.frostedMaps();
  frosted.rough.repeat.set(0.5, 1); frosted.normal.repeat.set(4, 8);
  const prof = bandProfile(0.012);
  const band = TX.bandMaps(prof.vSide);
  band.color.wrapS = THREE.RepeatWrapping; band.rm.wrapS = THREE.RepeatWrapping;
  const screenTex = fitTexture(TX.screenTexture(), 6.93, 14.43);

  // ---------- 材质 ----------
  const M = {};
  M.band = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, map: band.color, roughnessMap: band.rm, metalnessMap: band.rm, roughness: 1, metalness: 1,
    anisotropy: 0.72, envMapIntensity: 1.1,
  });
  M.glass = new THREE.MeshPhysicalMaterial({ color: 0x030304, roughness: 0.035, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, ior: 1.52 });
  M.screen = new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.05, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, emissive: 0xffffff, emissiveMap: screenTex, emissiveIntensity: 1 });
  M.frosted = new THREE.MeshPhysicalMaterial({
    color: 0x2d2f34, roughness: 1, metalness: 0, roughnessMap: frosted.rough, normalMap: frosted.normal, normalScale: new THREE.Vector2(0.22, 0.22),
    clearcoat: 0.55, clearcoatRoughness: 0.26, sheen: 0.6, sheenColor: new THREE.Color(0x3a3e44), sheenRoughness: 0.75, ior: 1.5, envMapIntensity: 1,
  });
  M.plateau = M.frosted.clone();
  M.plateau.clearcoat = 0.6; M.plateau.clearcoatRoughness = 0.16;
  M.logo = new THREE.MeshPhysicalMaterial({ color: 0xd9dadc, roughness: 0.05, metalness: 1, envMapIntensity: 1.2 });
  M.lensRing = new THREE.MeshPhysicalMaterial({ color: 0xd4d6d9, roughness: 0.07, metalness: 1, envMapIntensity: 1.1 });
  M.lensDome = new THREE.MeshPhysicalMaterial({ color: 0x05070a, roughness: 0.03, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.02, iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessRange: [140, 520] });
  M.sapphire = new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.02, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, ior: 1.77, transparent: true, opacity: 0.16, depthWrite: false });
  M.matte = new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: 0.75, metalness: 0.1 });
  M.alu = new THREE.MeshStandardMaterial({ color: 0x8d9095, roughness: 0.38, metalness: 1 });
  M.aluDark = new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.45, metalness: 1 });
  M.tin = new THREE.MeshStandardMaterial({ color: 0xb4b7bc, roughness: 0.44, metalness: 1 });
  M.chip = new THREE.MeshPhysicalMaterial({ color: 0x121316, roughness: 0.42, metalness: 0.05, clearcoat: 0.25, clearcoatRoughness: 0.3 });
  M.die = new THREE.MeshPhysicalMaterial({ color: 0x2a2d36, roughness: 0.12, metalness: 0.7, clearcoat: 1, clearcoatRoughness: 0.05 });
  M.flex = new THREE.MeshPhysicalMaterial({ color: 0x8e4618, roughness: 0.42, metalness: 0.1, clearcoat: 0.6, clearcoatRoughness: 0.25, side: THREE.DoubleSide });
  M.gold = new THREE.MeshStandardMaterial({ color: 0xe0b860, roughness: 0.28, metalness: 1 });
  M.battery = new THREE.MeshPhysicalMaterial({ color: 0x1a1c20, roughness: 0.36, metalness: 0.25, clearcoat: 0.3, clearcoatRoughness: 0.4, normalMap: frosted.normal, normalScale: new THREE.Vector2(0.12, 0.12) });
  M.steelBrushed = new THREE.MeshPhysicalMaterial({ color: 0x9a9ca0, roughness: 0.4, metalness: 1, anisotropy: 0.55 });
  M.gunmetal = new THREE.MeshStandardMaterial({ color: 0x53565b, roughness: 0.36, metalness: 1 });
  M.pcbEdge = new THREE.MeshStandardMaterial({ color: 0x0c1812, roughness: 0.6, metalness: 0.1 });
  M.film = new THREE.MeshStandardMaterial({ color: 0x191b1f, roughness: 0.5, metalness: 0.35 });
  M.graphite = new THREE.MeshStandardMaterial({ color: 0x24262a, roughness: 0.62, metalness: 0.25 });
  M.socTop = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, map: fitTexture(TX.socTopTexture(), 1.3, 1.17), roughness: 0.34, metalness: 0.2, clearcoat: 0.5, clearcoatRoughness: 0.2,
    emissive: 0x000000,
  });

  // ---------- 01 屏幕总成 ----------
  const screen = new THREE.Group(); root.add(screen);
  const glass = new THREE.Mesh(panel(6.95, 14.45, 0.99, 0.08, 0.035, 0.1), M.glass);
  glass.position.z = hz - 0.028; screen.add(glass);
  const face = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(6.93, 14.43, 0.98), 40), M.screen);
  face.position.z = hz + 0.0125; screen.add(face);
  const disp = new THREE.Mesh(panel(6.91, 14.41, 0.97, 0.20, 0.03), M.film);
  disp.position.z = hz - 0.168; screen.add(disp);
  {
    const g = rv(screen); g.position.z = hz - 0.268;
    const rimShape = roundedRect(6.88, 14.38, 0.965);
    rimShape.holes.push(roundedRectPath(6.58, 14.08, 0.815));
    const rim = new THREE.Mesh(extrude(rimShape, 0.014, 0.004), M.aluDark); rim.position.z = 0.007; g.add(rim);
    const fid = new THREE.Mesh(panel(3.7, 0.7, 0.22, 0.09, 0.03), M.matte); fid.position.set(0, 6.5, 0.047); g.add(fid);
    for (const x of [-1.05, 0, 1.05]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.022, 10, 40), M.alu); ring.position.set(x, 6.5, 0.095); g.add(ring);
      const eye = new THREE.Mesh(new THREE.CircleGeometry(0.17, 32), M.lensDome); eye.position.set(x, 6.5, 0.094); g.add(eye);
    }
    for (const x of [-0.95, 0.95]) {
      const flex = new THREE.Mesh(flexRibbon([new THREE.Vector3(x, -6.6, 0.012), new THREE.Vector3(x, -7.0, 0.03), new THREE.Vector3(x, -7.3, 0.2), new THREE.Vector3(x, -7.35, 0.42)], 0.66), M.flex);
      g.add(flex);
      const con = new THREE.Mesh(panel(0.72, 0.34, 0.05, 0.1, 0.02), M.matte); con.position.set(x, -7.34, 0.45); g.add(con);
    }
  }

  // ---------- 02 中框 ----------
  const frame = new THREE.Group(); root.add(frame);
  const outline = roundRectOutline(DIM.W, DIM.H, DIM.R, 0.1);
  const bandGeo = sweep(outline, prof, { closedProfile: true });
  {
    const tg = new Float32Array(outline.length * prof.length * 4);
    for (let i = 0; i < outline.length; i++) {
      const o = outline[i];
      for (let j = 0; j < prof.length; j++) {
        const k = i * prof.length + j;
        tg[k * 4] = -o.ny; tg[k * 4 + 1] = o.nx; tg[k * 4 + 2] = 0; tg[k * 4 + 3] = 1;
      }
    }
    bandGeo.setAttribute('tangent', new THREE.BufferAttribute(tg, 4));
  }
  const bandMesh = new THREE.Mesh(bandGeo, M.band); frame.add(bandMesh);
  {
    const inner = roundedRect(DIM.W - 2 * T, DIM.H - 2 * T, DIM.R - T);
    inner.holes.push(roundedRectPath(DIM.W - 2 * T - 0.66, DIM.H - 2 * T - 0.66, DIM.R - T - 0.33));
    const ledge = new THREE.Mesh(extrude(inner, 0.06, 0.012), M.aluDark); frame.add(ledge);
    const g = rv(frame);
    const bossGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.5, 20);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const b = new THREE.Mesh(bossGeo, M.aluDark); b.rotation.x = Math.PI / 2; b.position.set(sx * (hw - 0.78), sy * (hh - 0.78), 0); frame.add(b);
      const s = new THREE.Mesh(new THREE.CircleGeometry(0.1, 24), M.alu); s.position.set(-sx * (hw - 0.78), sy * (hh - 0.78), 0.252); g.add(s);
    }
    const ear = new THREE.Mesh(panel(2.2, 0.36, 0.12, 0.2, 0.03), M.matte); ear.position.set(0, 6.55, 0.08); g.add(ear);
    const speaker = new THREE.Mesh(panel(2.4, 1.55, 0.12, 0.5, 0.05), M.matte); speaker.position.set(1.75, -6.0, 0.02); g.add(speaker);
    const grille = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(2.0, 1.15, 0.08)), M.graphite); grille.position.set(1.75, -6.0, 0.272); g.add(grille);
  }
  // 侧键
  const button = (len, x, y, mat, thick = 0.075) => {
    const geo = extrude(roundedRect(len, 0.36, 0.09), thick, 0.028, 10);
    geo.applyMatrix4(new THREE.Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1));
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, 0);
    if (x < 0) m.scale.x = -1;
    frame.add(m);
    return m;
  };
  button(0.6, hw - 0.03, 4.35, M.band);
  button(1.05, hw - 0.03, 3.05, M.band);
  button(1.05, hw - 0.03, 1.75, M.band);
  button(1.95, -(hw - 0.03), 2.3, M.band);
  button(1.15, hw + 0.004, -2.7, M.glass, 0.018);

  // ---------- 03 电池 ----------
  const battery = new THREE.Group(); battery.position.set(0, -1.5, -0.05); root.add(battery);
  {
    const g = rv(battery);
    const pouch = new THREE.Mesh(panel(6.2, 6.2, 0.42, 0.46, 0.11, 0.2), M.battery); g.add(pouch);
    const label = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(5.84, 5.84, 0.34)), new THREE.MeshStandardMaterial({ map: fitTexture(TX.batteryTexture(), 5.84, 5.84), roughness: 0.5, metalness: 0.1 }));
    label.position.z = 0.2315; g.add(label);
    const flex = new THREE.Mesh(flexRibbon([new THREE.Vector3(1.5, 3.0, 0.02), new THREE.Vector3(1.56, 3.6, 0.05), new THREE.Vector3(1.5, 4.15, 0.12)], 0.9), M.flex); g.add(flex);
    const con = new THREE.Mesh(panel(0.96, 0.36, 0.05, 0.12, 0.02), M.matte); con.position.set(1.5, 4.24, 0.13); g.add(con);
    const pads = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.14), M.gold); pads.position.set(1.5, 4.1, 0.192); g.add(pads);
  }

  // ---------- 04 逻辑主板（背面视角） ----------
  const board = new THREE.Group(); board.position.set(0, 4.2, -0.05); root.add(board);
  const rb = rv(board);
  const L = new THREE.Shape();
  const BW = 5.3, BH = 4.5, br = 0.28;
  L.moveTo(-BW / 2 + br, -BH / 2);
  L.lineTo(BW / 2 - br, -BH / 2); L.absarc(BW / 2 - br, -BH / 2 + br, br, -Math.PI / 2, 0, false);
  L.lineTo(BW / 2, BH / 2 - br); L.absarc(BW / 2 - br, BH / 2 - br, br, 0, Math.PI / 2, false);
  L.lineTo(br, BH / 2); L.absarc(br, BH / 2 - br, br, Math.PI / 2, Math.PI, false);
  L.lineTo(0, -0.5 + br); L.absarc(-br, -0.5 + br, br, 0, Math.PI / 2, false);
  L.lineTo(-BW / 2 + br, -0.5); L.absarc(-BW / 2 + br, -0.5 - br, br, Math.PI / 2, Math.PI, false);
  L.lineTo(-BW / 2, -BH / 2 + br); L.absarc(-BW / 2 + br, -BH / 2 + br, br, Math.PI, Math.PI * 1.5, false);
  // 器件表：背面视角坐标（cm）
  const PARTS = [
    { ref: 'U3700', kind: 'soc', x: -0.36, y: -1.37, w: 1.45, h: 1.32 },
    { ref: 'U2A00', kind: 'chip', x: -2.02, y: -1.37, w: 0.9, h: 1.2, z: 0.11 },
    { ref: 'U1500', kind: 'chip', x: -1.33, y: -1.37, w: 0.36, h: 1.1, z: 0.07 },
    { ref: 'U1400', kind: 'chip', x: 0.72, y: -1.37, w: 0.5, h: 1.1, z: 0.07 },
    { ref: 'U6410', kind: 'open', x: 1.78, y: -1.37, w: 1.4, h: 1.55 },
    { ref: 'U3900', kind: 'open', x: 1.3, y: -0.02, w: 2.25, h: 0.98 },
    { ref: 'U1850', kind: 'shield', x: 1.3, y: 1.38, w: 2.25, h: 1.56 },
    { ref: 'J9500', kind: 'conn', x: 0.75, y: -2.06, w: 0.9, h: 0.3 },
    { ref: 'J6100', kind: 'conn', x: -0.35, y: -2.06, w: 0.8, h: 0.3 },
    { ref: 'J7200', kind: 'conn', x: -1.35, y: -0.68, w: 0.62, h: 0.26 },
  ];
  const pcb = TX.pcbMaps(PARTS, BW, BH);
  const pcbMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, map: fitTexture(pcb.color, BW, BH), roughness: 0.42, metalness: 0.25, clearcoat: 0.55, clearcoatRoughness: 0.25,
  });
  const pcbFace = new THREE.Mesh(new THREE.ShapeGeometry(L, 24), pcbMat); pcbFace.position.z = 0.0405; rb.add(pcbFace);
  const pcbBody = new THREE.Mesh(extrude(L, 0.08, 0.008), M.pcbEdge); rb.add(pcbBody);
  const shield = (w, h, open) => {
    const g = new THREE.Group();
    if (open) {
      const s = roundedRect(w, h, 0.1);
      s.holes.push(roundedRectPath(w - 0.08, h - 0.08, 0.07));
      g.add(new THREE.Mesh(extrude(s, 0.13, 0.012), M.tin));
    } else {
      g.add(new THREE.Mesh(panel(w, h, 0.1, 0.13, 0.045), M.tin));
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.035, 16), M.matte); dot.position.z = 0.067; g.add(dot);
    }
    return g;
  };
  const chip = (w, h, z, mat = M.chip) => new THREE.Mesh(panel(w, h, Math.min(0.035, w * 0.08), z, Math.min(0.02, z * 0.3)), mat);
  let soc = null, socAnchor = null, socGroup = null;
  for (const p of PARTS) {
    const grp = new THREE.Group(); grp.position.set(p.x, p.y, 0.041); rb.add(grp);
    if (p.kind === 'soc') {
      const sub = chip(p.w, p.h, 0.05, M.matte); sub.position.z = 0.025; grp.add(sub);
      soc = chip(1.3, 1.17, 0.09, M.socTop); soc.position.z = 0.05 + 0.045; grp.add(soc);
      socGroup = grp;
      socAnchor = new THREE.Object3D(); socAnchor.position.set(0, 0, 0.14); grp.add(socAnchor);
    } else if (p.kind === 'chip') {
      const c = chip(p.w, p.h, p.z); c.position.z = p.z / 2; grp.add(c);
    } else if (p.kind === 'shield') {
      grp.add(shield(p.w, p.h, false));
    } else if (p.kind === 'open') {
      grp.add(shield(p.w, p.h, true));
      if (p.ref === 'U6410') {
        const d1 = chip(0.62, 0.62, 0.08, M.die); d1.position.set(-0.2, 0.2, 0.04); grp.add(d1);
        const d2 = chip(0.4, 0.4, 0.07); d2.position.set(0.33, -0.3, 0.035); grp.add(d2);
        const d3 = chip(0.3, 0.3, 0.06); d3.position.set(-0.33, -0.36, 0.03); grp.add(d3);
      } else {
        for (let k = 0; k < 5; k++) {
          const d = chip(0.3, 0.36, 0.07, k % 2 ? M.die : M.chip); d.position.set(-0.86 + k * 0.43, 0.02, 0.035); grp.add(d);
        }
      }
    } else if (p.kind === 'conn') {
      const c = chip(p.w, p.h, 0.1); c.position.z = 0.05; grp.add(c);
      const pads = new THREE.Mesh(new THREE.PlaneGeometry(p.w * 0.86, p.h * 0.5), M.gold); pads.position.z = 0.101; grp.add(pads);
    }
  }
  rb.add(new THREE.Mesh(flexRibbon([new THREE.Vector3(-1.35, -0.5, 0.07), new THREE.Vector3(-1.42, 0.05, 0.1), new THREE.Vector3(-1.62, 0.45, 0.07), new THREE.Vector3(-1.8, 0.72, 0.05)], 0.34), M.flex));
  // 板正面（朝中框）：石墨导热片
  const front = new THREE.Mesh(new THREE.ShapeGeometry(L, 24), M.pcbEdge); front.rotation.y = Math.PI; front.position.z = -0.0405; rb.add(front);
  const grap = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(2.6, 1.5, 0.1)), M.graphite); grap.rotation.y = Math.PI; grap.position.set(-0.5, -1.2, -0.0425); rb.add(grap);

  // ---------- 05 Taptic Engine ----------
  const taptic = new THREE.Group(); taptic.position.set(1.45, -5.75, -0.05); root.add(taptic);
  {
    const g = rv(taptic);
    const body = new THREE.Mesh(panel(2.6, 1.75, 0.14, 0.5, 0.06), M.steelBrushed); g.add(body);
    // 贴标面接近镜面时会整条反射顶部长条灯，在暗场里成了一条过曝白带；改成偏哑光的印刷面
    const label = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(2.5, 1.65, 0.11)), new THREE.MeshStandardMaterial({ map: fitTexture(TX.tapticTexture(), 2.5, 1.65), roughness: 0.62, metalness: 0.12 }));
    label.position.z = 0.2505; g.add(label);
  }

  // ---------- 06 摄像头模组 ----------
  const camera = new THREE.Group(); camera.position.set(1.8, 5.27, -0.05); root.add(camera);
  {
    const g = rv(camera);
    const body = new THREE.Mesh(panel(3.3, 2.95, 0.5, 0.52, 0.08), M.gunmetal); body.position.z = 0.16; g.add(body);
    for (const [x, y] of [[-0.78, 1.06], [-0.78, -0.66], [0.94, 0.2]]) {
      const l = lens(M); l.position.set(x, y, 0.42); g.add(l);
    }
    g.add(new THREE.Mesh(flexRibbon([new THREE.Vector3(1.5, 1.2, -0.02), new THREE.Vector3(2.2, 1.55, -0.02), new THREE.Vector3(2.9, 1.95, 0.0)], 0.5), M.flex));
    const con = new THREE.Mesh(panel(0.56, 0.3, 0.05, 0.09, 0.02), M.matte); con.position.set(2.95, 1.98, 0.0); con.rotation.z = 0.47; g.add(con);
  }

  // ---------- 07 背板玻璃 ----------
  const back = new THREE.Group(); root.add(back);
  {
    const g = rv(back);
    const glassBack = new THREE.Mesh(panel(6.93, 14.43, 0.98, 0.07, 0.03, 0.1), M.frosted); glassBack.position.z = 0.38; g.add(glassBack);
    const logo = new THREE.Mesh(extrude(appleShape(0.0675), 0.006, 0.002), M.logo); logo.position.set(0, -0.55, 0.4155); g.add(logo);
    const PC = [-1.72, 5.47], PS = 3.55;
    const ps = roundedRect(PS, PS, 1.0);
    for (const [x, y] of [[0.86, 0.86], [0.86, -0.86], [-0.86, 0]]) ps.holes.push(circleHole(0.67, x, y));
    const plateau = new THREE.Mesh(extrude(ps, 0.14, 0.055, 40), M.plateau); plateau.position.set(PC[0], PC[1], 0.485); g.add(plateau);
    for (const [x, y] of [[0.86, 0.86], [0.86, -0.86], [-0.86, 0]]) {
      const l = lens(M); l.position.set(PC[0] + x, PC[1] + y, 0.555); g.add(l);
    }
    const lidarRing = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.03, 12, 48), M.lensRing); lidarRing.position.set(PC[0] - 0.86, PC[1] + 0.86, 0.565); g.add(lidarRing);
    const lidar = new THREE.Mesh(new THREE.CircleGeometry(0.3, 40), M.lensDome); lidar.position.set(PC[0] - 0.86, PC[1] + 0.86, 0.566); g.add(lidar);
    const flashRing = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.03, 12, 48), M.matte); flashRing.position.set(PC[0] - 0.86, PC[1] - 0.86, 0.565); g.add(flashRing);
    const flash = new THREE.Mesh(new THREE.CircleGeometry(0.3, 40), new THREE.MeshPhysicalMaterial({ color: 0xf2e6cc, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.05 })); flash.position.set(PC[0] - 0.86, PC[1] - 0.86, 0.566); g.add(flash);
    const mic = new THREE.Mesh(new THREE.CircleGeometry(0.05, 16), M.matte); mic.position.set(PC[0] - 0.86, PC[1], 0.557); g.add(mic);
  }

  const layers = { screen, frame, battery, board, taptic, camera, back };
  const anchors = {
    screen: new THREE.Object3D(), frame: new THREE.Object3D(), battery: new THREE.Object3D(), board: new THREE.Object3D(),
    taptic: new THREE.Object3D(), camera: new THREE.Object3D(), back: new THREE.Object3D(),
  };
  anchors.screen.position.set(0, 5.2, hz - 0.268); screen.add(anchors.screen);
  anchors.frame.position.set(-hw, -3.0, 0); frame.add(anchors.frame);
  anchors.battery.position.set(-2.0, 0.9, 0.24); layers.battery.add(anchors.battery);
  anchors.board.position.set(-1.6, 0.3, 0.3); board.add(anchors.board);
  anchors.taptic.position.set(-1.0, -0.2, 0.26); taptic.add(anchors.taptic);
  anchors.camera.position.set(0.9, -1.2, 0.6); camera.add(anchors.camera);
  anchors.back.position.set(-1.9, -2.6, 0.45); back.add(anchors.back);

  return { root, layers, anchors, mats: M, bandMesh, pcbMat, pcbMask: fitTexture(pcb.mask, BW, BH), soc, socAnchor, socGroup, boardRv: rb, DIM };
}
