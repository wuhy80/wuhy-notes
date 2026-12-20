// geo.mjs — 几何工具：圆角矩形轮廓、沿轮廓扫掠、带圆角边的面板、法线平滑
import * as THREE from 'three';

// 圆角矩形（Shape，中心在原点）。holes: [{w,h,r,cx,cy}]
export function roundedRect(w, h, r, holes = []) {
  const hw = w / 2, hh = h / 2;
  const s = new THREE.Shape();
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.absarc(hw - r, -hh + r, r, -Math.PI / 2, 0, false);
  s.lineTo(hw, hh - r);
  s.absarc(hw - r, hh - r, r, 0, Math.PI / 2, false);
  s.lineTo(-hw + r, hh);
  s.absarc(-hw + r, hh - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-hw, -hh + r);
  s.absarc(-hw + r, -hh + r, r, Math.PI, Math.PI * 1.5, false);
  for (const o of holes) s.holes.push(roundedRectPath(o.w, o.h, o.r, o.cx || 0, o.cy || 0));
  return s;
}
export function roundedRectPath(w, h, r, cx = 0, cy = 0) {
  const hw = w / 2, hh = h / 2;
  const p = new THREE.Path();
  p.moveTo(cx - hw + r, cy - hh);
  p.lineTo(cx + hw - r, cy - hh);
  p.absarc(cx + hw - r, cy - hh + r, r, -Math.PI / 2, 0, false);
  p.lineTo(cx + hw, cy + hh - r);
  p.absarc(cx + hw - r, cy + hh - r, r, 0, Math.PI / 2, false);
  p.lineTo(cx - hw + r, cy + hh);
  p.absarc(cx - hw + r, cy + hh - r, r, Math.PI / 2, Math.PI, false);
  p.lineTo(cx - hw, cy - hh + r);
  p.absarc(cx - hw + r, cy - hh + r, r, Math.PI, Math.PI * 1.5, false);
  return p;
}
export function circleHole(r, cx = 0, cy = 0) {
  const p = new THREE.Path();
  p.absarc(cx, cy, r, 0, Math.PI * 2, true);
  return p;
}

// 圆角矩形轮廓等距采样：u=0 在右侧边中点，逆时针（从 +Z 看）。
// 返回 [{x, y, nx, ny, u, L}]，L 为周长。
export function roundRectOutline(w, h, r, step = 0.12) {
  const hw = w / 2, hh = h / 2;
  const arcs = Math.PI * r / 2;
  const L = 2 * (w + h) - 8 * r + 4 * arcs;
  const segs = [
    ['line', hw, 0, hw, hh - r, 1, 0],
    ['arc', hw - r, hh - r, 0, Math.PI / 2],
    ['line', hw - r, hh, -hw + r, hh, 0, 1],
    ['arc', -hw + r, hh - r, Math.PI / 2, Math.PI],
    ['line', -hw, hh - r, -hw, -hh + r, -1, 0],
    ['arc', -hw + r, -hh + r, Math.PI, Math.PI * 1.5],
    ['line', -hw + r, -hh, hw - r, -hh, 0, -1],
    ['arc', hw - r, -hh + r, Math.PI * 1.5, Math.PI * 2],
    ['line', hw, -hh + r, hw, 0, 1, 0],
  ];
  const pts = [];
  let acc = 0;
  for (const s of segs) {
    const len = s[0] === 'line' ? Math.hypot(s[3] - s[1], s[4] - s[2]) : arcs;
    const n = Math.max(1, Math.round(len / step));
    const dl = len / n;
    for (let k = 0; k < n; k++) {
      const f = k / n;
      if (s[0] === 'line') {
        pts.push({ x: s[1] + (s[3] - s[1]) * f, y: s[2] + (s[4] - s[2]) * f, nx: s[5], ny: s[6], u: acc / L });
      } else {
        const a = s[3] + (s[4] - s[3]) * f, ca = Math.cos(a), sa = Math.sin(a);
        pts.push({ x: s[1] + r * ca, y: s[2] + r * sa, nx: ca, ny: sa, u: acc / L });
      }
      acc += dl;
    }
  }
  pts.L = L;
  return pts;
}

// 截面点：{d, z, sp, sn}。sp/sn 表示与前一/后一段做平滑（默认 true）；false 即硬边。
function profileNormals(prof, closed) {
  const M = prof.length;
  return prof.map((p, j) => {
    let tx = 0, tz = 0;
    const a = prof[(j - 1 + M) % M], b = prof[(j + 1) % M];
    if ((j > 0 || closed) && p.sp !== false) { tx += p.d - a.d; tz += p.z - a.z; }
    if ((j < M - 1 || closed) && p.sn !== false) { tx += b.d - p.d; tz += b.z - p.z; }
    const l = Math.hypot(tx, tz) || 1;
    // 截面一律按逆时针给出（底边向外 → 侧壁向上 → 顶边向内），外法线 = 切线顺时针转 90°
    return { d: tz / l, z: -tx / l };
  });
}

// 沿闭合轮廓扫掠截面。closedProfile=true 时截面自身闭合（环状体，如中框），不生成端盖。
export function sweep(outline, profile, { closedProfile = false } = {}) {
  const N = outline.length, M = profile.length;
  const pn = profileNormals(profile, closedProfile);
  const pos = new Float32Array(N * M * 3), nor = new Float32Array(N * M * 3), uv = new Float32Array(N * M * 2);
  // v：按截面弧长归一化
  const vAt = [0];
  for (let j = 1; j < M; j++) vAt[j] = vAt[j - 1] + Math.hypot(profile[j].d - profile[j - 1].d, profile[j].z - profile[j - 1].z);
  const vLen = vAt[M - 1] || 1;
  for (let i = 0; i < N; i++) {
    const o = outline[i];
    for (let j = 0; j < M; j++) {
      const k = i * M + j, p = profile[j], n = pn[j];
      pos[k * 3] = o.x + o.nx * p.d;
      pos[k * 3 + 1] = o.y + o.ny * p.d;
      pos[k * 3 + 2] = p.z;
      nor[k * 3] = o.nx * n.d;
      nor[k * 3 + 1] = o.ny * n.d;
      nor[k * 3 + 2] = n.z;
      uv[k * 2] = o.u;
      uv[k * 2 + 1] = vAt[j] / vLen;
    }
  }
  const idx = [];
  for (let i = 0; i < N; i++) {
    const i2 = (i + 1) % N;
    for (let j = 0; j < M - 1; j++) {
      const a = i * M + j, b = i2 * M + j, c = i2 * M + j + 1, d = i * M + j + 1;
      idx.push(a, b, c, a, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// 合并若干几何体（统一转为非索引，要求属性集合一致）
export function mergeGeos(list) {
  const geos = list.map(g => (g.index ? g.toNonIndexed() : g));
  const names = ['position', 'normal', 'uv'].filter(n => geos.every(g => g.attributes[n]));
  const out = new THREE.BufferGeometry();
  for (const n of names) {
    const size = geos[0].attributes[n].itemSize;
    const arr = new Float32Array(geos.reduce((s, g) => s + g.attributes[n].count, 0) * size);
    let o = 0;
    for (const g of geos) { arr.set(g.attributes[n].array, o); o += g.attributes[n].array.length; }
    out.setAttribute(n, new THREE.BufferAttribute(arr, size));
  }
  return out;
}

// 面板/圆角盒：footprint w×h、圆角 r、厚 depth、边缘圆角 bevel，中心在原点，轴向为 Z。
// 正反面 UV = 归一化后的 (x, y)，贴图用 repeat=1/w、offset=0.5 归一化。
export function panel(w, h, r, depth, bevel = 0.02, step = 0.14) {
  const hz = depth / 2, b = Math.min(bevel, depth / 2 - 1e-4, r - 1e-4, w / 2 - 1e-4, h / 2 - 1e-4);
  const S = b > 0.001 ? 5 : 1;
  const prof = [{ d: b > 0.001 ? -b - 0.02 : -0.02, z: -hz, sn: b > 0.001 }];
  if (b > 0.001) {
    for (let k = 0; k <= S; k++) {
      const a = -Math.PI / 2 + (Math.PI / 2) * (k / S);
      prof.push({ d: -b + b * Math.cos(a), z: -hz + b + b * Math.sin(a) });
    }
    prof.push({ d: 0, z: hz - b });
    for (let k = 0; k <= S; k++) {
      const a = (Math.PI / 2) * (k / S);
      prof.push({ d: -b + b * Math.cos(a), z: hz - b + b * Math.sin(a) });
    }
  } else {
    prof.push({ d: 0, z: -hz, sp: false }, { d: 0, z: -hz, sn: false });
    prof.push({ d: 0, z: hz, sp: false }, { d: 0, z: hz, sn: false });
  }
  prof.push({ d: b > 0.001 ? -b - 0.02 : -0.02, z: hz, sp: b > 0.001 });
  const inner = b > 0.001 ? b : 0.0001;
  const outline = roundRectOutline(w - 2 * inner, h - 2 * inner, Math.max(r - inner, 0.002), step);
  const side = sweep(outline, prof);
  const capShape = roundedRect(w - 2 * inner, h - 2 * inner, Math.max(r - inner, 0.002));
  const top = new THREE.ShapeGeometry(capShape, 24);
  top.translate(0, 0, hz);
  const bot = new THREE.ShapeGeometry(capShape, 24);
  bot.rotateX(Math.PI);
  bot.translate(0, 0, -hz);
  // 端盖 UV 同样是原始坐标；扫掠侧面的 v 归一化，这里统一成原始 (x,y)，贴图变换再归一化
  const g = mergeGeos([side, top, bot]);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getY(i));
  return g;
}

// ExtrudeGeometry 结果是平直着色的非索引网格：按位置分桶，在折角阈值内平均面法线，得到平滑法线。
export function smoothNormals(geo, creaseDeg = 62) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const pos = g.attributes.position, n = pos.count;
  const face = new Float32Array(n * 3), out = new Float32Array(n * 3);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3();
  for (let i = 0; i < n; i += 3) {
    a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, i + 1); c.fromBufferAttribute(pos, i + 2);
    e1.subVectors(b, a); e2.subVectors(c, a); e1.cross(e2).normalize();
    for (let k = 0; k < 3; k++) { face[(i + k) * 3] = e1.x; face[(i + k) * 3 + 1] = e1.y; face[(i + k) * 3 + 2] = e1.z; }
  }
  const buckets = new Map();
  const key = i => Math.round(pos.getX(i) * 4000) + ',' + Math.round(pos.getY(i) * 4000) + ',' + Math.round(pos.getZ(i) * 4000);
  for (let i = 0; i < n; i++) {
    const k = key(i);
    if (!buckets.has(k)) buckets.set(k, []);
    buckets.get(k).push(i);
  }
  const cosC = Math.cos((creaseDeg * Math.PI) / 180);
  for (const list of buckets.values()) {
    for (const i of list) {
      let sx = 0, sy = 0, sz = 0;
      for (const j of list) {
        const d = face[i * 3] * face[j * 3] + face[i * 3 + 1] * face[j * 3 + 1] + face[i * 3 + 2] * face[j * 3 + 2];
        if (d >= cosC) { sx += face[j * 3]; sy += face[j * 3 + 1]; sz += face[j * 3 + 2]; }
      }
      const l = Math.hypot(sx, sy, sz) || 1;
      out[i * 3] = sx / l; out[i * 3 + 1] = sy / l; out[i * 3 + 2] = sz / l;
    }
  }
  g.setAttribute('normal', new THREE.BufferAttribute(out, 3));
  return g;
}

// 挤出圆角板（带孔、任意轮廓），z 居中，法线平滑
export function extrude(shape, depth, bevel = 0.01, curveSegments = 20) {
  const b = Math.min(bevel, depth / 2 - 1e-4);
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: depth - 2 * b, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 3, curveSegments,
  });
  g.translate(0, 0, -(depth - 2 * b) / 2);
  return smoothNormals(g, 64);
}

// 扁平排线：宽度沿曲面切平面、厚度沿 up（默认 Z）。Three 自带的 extrudePath 用 Frenet 标架，
// 截面朝向会失控，所以这里自己标架：side = up × tangent，normal = tangent × side。
export function flexRibbon(points, width, thick = 0.022, { up = new THREE.Vector3(0, 0, 1), steps = 36 } = {}) {
  const path = points.isCurve ? points : new THREE.CatmullRomCurve3(points, false, 'centripetal');
  const hw = width / 2, ht = thick / 2;
  const rings = [];
  const c = new THREE.Vector3(), t = new THREE.Vector3(), s = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i <= steps; i++) {
    path.getPoint(i / steps, c);
    path.getTangent(i / steps, t);
    s.crossVectors(up, t).normalize();
    if (s.lengthSq() < 1e-8) s.set(1, 0, 0);
    n.crossVectors(t, s).normalize();
    rings.push([
      c.clone().addScaledVector(s, hw).addScaledVector(n, ht), c.clone().addScaledVector(s, -hw).addScaledVector(n, ht),
      c.clone().addScaledVector(s, -hw).addScaledVector(n, -ht), c.clone().addScaledVector(s, hw).addScaledVector(n, -ht),
    ]);
  }
  const pos = [];
  const quad = (a, b, d, e) => pos.push(...a, ...b, ...d, ...a, ...d, ...e);
  const v = p => [p.x, p.y, p.z];
  for (let i = 0; i < steps; i++) {
    const A = rings[i], B = rings[i + 1];
    quad(A[0], B[0], B[1], A[1]);   // 正面
    quad(A[3], A[2], B[2], B[3]);   // 背面
    quad(A[0], A[3], B[3], B[0]);   // 右侧
    quad(A[1], B[1], B[2], A[2]);   // 左侧
  }
  quad(rings[0][0], rings[0][1], rings[0][2], rings[0][3]);
  quad(rings[steps][1], rings[steps][0], rings[steps][3], rings[steps][2]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  g.computeVertexNormals();
  return g;
}

// 给贴图设置「按尺寸归一化」的变换，使原始坐标 (cm) 落到 [0,1]
export function fitTexture(tex, w, h, { flipX = false } = {}) {
  tex.repeat.set((flipX ? -1 : 1) / w, 1 / h);
  tex.offset.set(0.5, 0.5);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}
