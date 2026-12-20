// textures.mjs — 全部贴图都由代码在加载时生成（Canvas / DataTexture），不依赖任何外部图片。
import * as THREE from 'three';
import { fbm, rng, clamp01, lerp } from './math.mjs';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}
function toTex(c, { srgb = true, wrap = 'clamp', aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = wrap === 'repeat' ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.anisotropy = aniso;
  return t;
}
function dataTex(data, w, h, { srgb = false } = {}) {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

// 磨砂玻璃背板：粗糙度云图（G 通道）+ 细颗粒法线
export function frostedMaps(size = 512) {
  const n = size * size;
  const rough = new Uint8Array(n * 4), nrm = new Uint8Array(n * 4), hgt = new Float32Array(n);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const cloud = fbm((x / size) * 16, (y / size) * 16, 16, 11, 4);
      const grain = fbm((x / size) * 192, (y / size) * 192, 192, 23, 2);
      rough[i * 4 + 1] = clamp01(0.46 + (cloud - 0.5) * 0.34 + (grain - 0.5) * 0.26) * 255;
      rough[i * 4 + 3] = 255;
      hgt[i] = grain * 0.78 + cloud * 0.22;
    }
  }
  const k = 2.6;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const hx = hgt[y * size + ((x + 1) % size)] - hgt[y * size + ((x - 1 + size) % size)];
      const hy = hgt[((y + 1) % size) * size + x] - hgt[((y - 1 + size) % size) * size + x];
      const l = Math.hypot(hx * k, hy * k, 1);
      nrm[i * 4] = (-hx * k / l * 0.5 + 0.5) * 255;
      nrm[i * 4 + 1] = (-hy * k / l * 0.5 + 0.5) * 255;
      nrm[i * 4 + 2] = (1 / l * 0.5 + 0.5) * 255;
      nrm[i * 4 + 3] = 255;
    }
  }
  return { rough: dataTex(rough, size, size), normal: dataTex(nrm, size, size) };
}

// 不锈钢中框：沿周向拉丝。vSide = 外侧面（z 从 -h 到 +h）在 v 轴上的范围。
// 返回 color（RGB）与 rm（G=粗糙度，B=金属度）两张贴图。
export function bandMaps(vSide) {
  const W = 4096, H = 256;
  const [cc, g] = makeCanvas(W, H), [rc, r] = makeCanvas(W, H);
  const ci = g.createImageData(W, H), ri = r.createImageData(W, H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W, v = y / H, i = (y * W + x) * 4;
      const streak = fbm(u * 768, v * 40, 768, 5, 3);
      const low = fbm(u * 24, v * 6, 24, 9, 3);
      const rough = clamp01(0.17 + (streak - 0.5) * 0.12 + (low - 0.5) * 0.08);
      ci.data[i] = 166; ci.data[i + 1] = 169; ci.data[i + 2] = 175; ci.data[i + 3] = 255;
      ri.data[i] = 0; ri.data[i + 1] = rough * 255; ri.data[i + 2] = 255; ri.data[i + 3] = 255;
    }
  }
  g.putImageData(ci, 0, 0); r.putImageData(ri, 0, 0);
  const L = 41.96, pxcm = W / L;
  const vAt = z => lerp(vSide[0], vSide[1], (z + 0.415 - 0.085) / (2 * (0.415 - 0.085)));
  // 天线断点：两条长边各两条
  g.fillStyle = '#4d4e51'; r.fillStyle = 'rgb(0,150,40)';
  for (const u of [0.114, 0.886, 0.386, 0.614]) {
    const x = u * W;
    g.fillRect(x - 3, 0, 6, H); r.fillRect(x - 3, 0, 6, H);
  }
  // 底部：USB-C 口、扬声器孔、麦克风孔、五角螺丝
  const bottom = 0.75 * W, y0 = vAt(0) * H, ypx = (H * (vSide[1] - vSide[0])) / (2 * (0.415 - 0.085));
  g.fillStyle = '#050506'; r.fillStyle = 'rgb(0,235,0)';
  const rr = (cx, cy, w, h, rad) => { g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2, w, h, rad); g.fill(); r.beginPath(); r.roundRect(cx - w / 2, cy - h / 2, w, h, rad); r.fill(); };
  rr(bottom, y0, 0.9 * pxcm, 0.33 * ypx, 0.16 * ypx);
  g.fillStyle = '#2a2b2e'; rr(bottom, y0 - 0.02 * ypx, 0.74 * pxcm, 0.21 * ypx, 0.1 * ypx);
  g.fillStyle = '#050506';
  for (const s of [-1, 1]) {
    for (let k = 0; k < 6; k++) {
      const x = bottom + s * (0.78 + k * 0.185) * pxcm;
      g.beginPath(); g.arc(x, y0, 0.052 * ypx, 0, Math.PI * 2); g.fill();
    }
    const sx = bottom + s * 2.25 * pxcm;
    g.beginPath(); g.arc(sx, y0, 0.115 * ypx, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(sx, y0, 0.05 * ypx, 0, Math.PI * 2); g.fill();
  }
  // 顶部：麦克风孔
  const top = 0.25 * W;
  for (const dx of [-0.35, 0.35]) { g.beginPath(); g.arc(top + dx * pxcm, y0, 0.05 * ypx, 0, Math.PI * 2); g.fill(); }
  return { color: toTex(cc), rm: toTex(rc, { srgb: false }) };
}

// 锁屏：深色壁纸 + 9:41。屏幕熄灭时这张图只是发光贴图，玻璃仍是纯黑镜面。
export function screenTexture() {
  const W = 720, H = 1560;
  const [c, g] = makeCanvas(W, H);
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const inset = 16, rad = 150;
  g.save();
  g.beginPath(); g.roundRect(inset, inset, W - inset * 2, H - inset * 2, rad); g.clip();
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#07090f'); bg.addColorStop(0.55, '#0b0e16'); bg.addColorStop(1, '#04050a');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'lighter';
  const blob = (x, y, r, col, a) => {
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, col.replace('A', a)); rg.addColorStop(1, col.replace('A', '0'));
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
  };
  blob(210, 1210, 560, 'rgba(255,96,40,A)', 0.62);
  blob(560, 1010, 500, 'rgba(255,160,80,A)', 0.38);
  blob(470, 1360, 470, 'rgba(60,210,255,A)', 0.46);
  blob(110, 900, 420, 'rgba(40,110,255,A)', 0.4);
  // 热流环：几条同心弧线，模糊成光带
  g.filter = 'blur(14px)';
  g.lineWidth = 10;
  for (let k = 0; k < 7; k++) {
    g.strokeStyle = k % 2 ? 'rgba(255,150,90,0.34)' : 'rgba(110,220,255,0.30)';
    g.beginPath();
    g.ellipse(330, 1150, 150 + k * 62, 92 + k * 40, -0.5, 0, Math.PI * 2);
    g.stroke();
  }
  g.filter = 'none';
  g.globalCompositeOperation = 'source-over';
  // 顶部状态
  g.fillStyle = 'rgba(255,255,255,0.92)';
  g.font = '600 26px "Segoe UI", -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
  g.textAlign = 'left'; g.fillText('9:41', 48, 62);
  g.textAlign = 'right';
  for (let k = 0; k < 4; k++) g.fillRect(520 + k * 16, 52 - k * 5, 9, 8 + k * 5);
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 3;
  g.beginPath(); g.arc(646, 50, 11, Math.PI * 1.2, Math.PI * 1.8); g.stroke();
  g.beginPath(); g.arc(646, 50, 6.5, Math.PI * 1.2, Math.PI * 1.8); g.stroke();
  g.beginPath(); g.roundRect(666, 38, 40, 20, 5); g.stroke();
  g.fillRect(669, 41, 26, 14); g.fillRect(708, 43, 3, 10);
  // 日期与时间
  g.textAlign = 'center';
  g.fillStyle = 'rgba(255,255,255,0.78)';
  g.font = '500 32px "Segoe UI", -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
  g.fillText('12月20日 星期六', W / 2, 262);
  g.fillStyle = 'rgba(255,255,255,0.97)';
  g.font = '600 232px "Segoe UI Variable Display", "Segoe UI", -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
  g.fillText('9:41', W / 2, 462);
  // 锁形图标
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 4;
  g.beginPath(); g.arc(W / 2, 126, 11, Math.PI, 0); g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.85)';
  g.beginPath(); g.roundRect(W / 2 - 17, 126, 34, 25, 7); g.fill();
  // 底部快捷键与 Home 指示条
  const key = (x, draw) => {
    g.fillStyle = 'rgba(255,255,255,0.13)';
    g.beginPath(); g.arc(x, 1436, 50, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.92)'; g.strokeStyle = 'rgba(255,255,255,0.92)'; g.lineWidth = 3.5; draw();
  };
  key(122, () => { g.beginPath(); g.roundRect(112, 1408, 20, 22, 3); g.fill(); g.fillRect(114, 1434, 16, 30); g.beginPath(); g.arc(122, 1468, 8, 0, Math.PI); g.fill(); });
  key(598, () => { g.beginPath(); g.roundRect(576, 1420, 44, 32, 6); g.stroke(); g.beginPath(); g.moveTo(586, 1420); g.lineTo(592, 1412); g.lineTo(604, 1412); g.lineTo(610, 1420); g.stroke(); g.beginPath(); g.arc(598, 1436, 8, 0, Math.PI * 2); g.stroke(); });
  g.fillStyle = 'rgba(255,255,255,0.92)';
  g.beginPath(); g.roundRect(W / 2 - 130, 1512, 260, 8, 4); g.fill();
  g.restore();
  // 灵动岛（纯黑）+ 前置镜头
  g.fillStyle = '#000';
  g.beginPath(); g.roundRect(W / 2 - 106, 22, 212, 63, 31); g.fill();
  g.fillStyle = '#0b0d12'; g.beginPath(); g.arc(W / 2 + 70, 53, 11, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#161a22'; g.beginPath(); g.arc(W / 2 + 70, 53, 5, 0, Math.PI * 2); g.fill();
  return toTex(c);
}

// 逻辑板：阻焊层、走线、过孔、焊盘、丝印；mask 的 R 通道是铜分布（热扩散 shader 用）。
// parts: [{x,y,w,h,ref,kind}]，主板背面视角坐标（cm），原点在板中心。
export function pcbMaps(parts, W = 5.3, H = 4.5) {
  const w = 1600, h = Math.round((w * H) / W), s = w / W;
  const [c, g] = makeCanvas(w, h), [mc, m] = makeCanvas(w, h);
  const rand = rng(77);
  const X = x => (x + W / 2) * s, Y = y => (h / 2 - y) * s;
  g.fillStyle = '#0a1410'; g.fillRect(0, 0, w, h);
  m.fillStyle = '#000'; m.fillRect(0, 0, w, h);
  // 铜皮
  for (let k = 0; k < 14; k++) {
    const rw = 300 + rand() * 700, rh = 200 + rand() * 500, x = rand() * (w - rw), y = rand() * (h - rh);
    g.fillStyle = 'rgba(22,44,32,0.55)'; g.beginPath(); g.roundRect(x, y, rw, rh, 30); g.fill();
    m.fillStyle = 'rgba(70,70,70,0.5)'; m.beginPath(); m.roundRect(x, y, rw, rh, 30); m.fill();
  }
  // 走线
  const both = (draw, style, width) => { for (const [ctx, col] of [[g, style], [m, 'rgba(255,255,255,0.75)']]) { ctx.strokeStyle = col; ctx.lineWidth = width; ctx.beginPath(); draw(ctx); ctx.stroke(); } };
  for (let k = 0; k < 520; k++) {
    let x = rand() * w, y = rand() * h;
    both(ctx => {
      ctx.moveTo(x, y);
      let ang = Math.floor(rand() * 8) * (Math.PI / 4);
      for (let seg = 0; seg < 4; seg++) {
        const len = 60 + rand() * 220;
        x = Math.min(w, Math.max(0, x + Math.cos(ang) * len)); y = Math.min(h, Math.max(0, y + Math.sin(ang) * len));
        ctx.lineTo(x, y); ang += (rand() < 0.5 ? -1 : 1) * Math.PI / 4;
      }
    }, 'rgba(58,116,84,0.5)', 2.2);
  }
  // 过孔
  for (let k = 0; k < 1100; k++) {
    const x = rand() * w, y = rand() * h;
    g.fillStyle = '#1c4530'; g.beginPath(); g.arc(x, y, 4.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#03060a'; g.beginPath(); g.arc(x, y, 2.3, 0, Math.PI * 2); g.fill();
    m.fillStyle = 'rgba(255,255,255,0.9)'; m.beginPath(); m.arc(x, y, 4.2, 0, Math.PI * 2); m.fill();
  }
  // 小阻容
  const free = (x, y) => parts.every(p => Math.abs(x - p.x) > p.w / 2 + 0.12 || Math.abs(y - p.y) > p.h / 2 + 0.1);
  for (let k = 0; k < 420; k++) {
    const x = (rand() - 0.5) * (W - 0.2), y = (rand() - 0.5) * (H - 0.2);
    if (!free(x, y)) continue;
    const horiz = rand() < 0.5, bw = 0.055 * s, bh = 0.028 * s;
    const px = X(x), py = Y(y);
    g.fillStyle = '#b9bcc0';
    g.fillRect(px - (horiz ? bw : bh) / 2, py - (horiz ? bh : bw) / 2, horiz ? bw : bh, horiz ? bh : bw);
    g.fillStyle = '#26231f';
    g.fillRect(px - (horiz ? bw * 0.28 : bh) / 2, py - (horiz ? bh : bw * 0.28) / 2, horiz ? bw * 0.28 : bh, horiz ? bh : bw * 0.28);
  }
  // 器件焊盘、丝印框与位号
  for (const p of parts) {
    const px = X(p.x), py = Y(p.y), pw = p.w * s, ph = p.h * s;
    if (p.kind === 'conn') {
      g.fillStyle = '#d3b15c';
      for (let k = 0; k < 14; k++) g.fillRect(px - pw / 2 + 4 + k * ((pw - 8) / 14), py - ph / 2, (pw - 8) / 28, ph);
    }
    g.strokeStyle = 'rgba(225,232,225,0.5)'; g.lineWidth = 1.4;
    g.strokeRect(px - pw / 2 - 5, py - ph / 2 - 5, pw + 10, ph + 10);
    if (p.ref) {
      g.fillStyle = 'rgba(225,232,225,0.62)';
      g.font = `600 15px Consolas, "Cascadia Mono", monospace`;
      g.textAlign = 'left'; g.fillText(p.ref, px - pw / 2 - 5, py + ph / 2 + 19);
    }
  }
  g.fillStyle = 'rgba(225,232,225,0.5)';
  g.font = '600 15px Consolas, "Cascadia Mono", monospace';
  g.fillText('MAIN BOARD  ·  890-0001-A', X(-2.55), Y(-2.0));
  g.font = '600 13px Consolas, "Cascadia Mono", monospace';
  g.fillText('DESIGNED IN CALIFORNIA  ·  ASSEMBLED IN CHINA', X(0.2), Y(-2.0));
  return { color: toTex(c), mask: toTex(mc, { srgb: false }) };
}

// 电池 pouch 背面的印刷标签
export function batteryTexture() {
  const S = 1024;
  const [c, g] = makeCanvas(S, S);
  g.fillStyle = '#14161a'; g.fillRect(0, 0, S, S);
  const grad = g.createLinearGradient(0, 0, S, S);
  grad.addColorStop(0, 'rgba(255,255,255,0.05)'); grad.addColorStop(0.5, 'rgba(0,0,0,0)'); grad.addColorStop(1, 'rgba(255,255,255,0.04)');
  g.fillStyle = grad; g.fillRect(0, 0, S, S);
  g.fillStyle = '#1b1e23';
  g.beginPath(); g.roundRect(64, 64, S - 128, S - 128, 26); g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.1)'; g.lineWidth = 2; g.stroke();
  g.fillStyle = 'rgba(232,236,240,0.88)';
  g.font = '600 44px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
  g.fillText('锂离子聚合物电池', 112, 190);
  g.fillStyle = 'rgba(200,206,214,0.7)';
  g.font = '500 27px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
  g.fillText('Li-ion Polymer Battery', 112, 236);
  g.fillStyle = 'rgba(232,236,240,0.86)';
  g.font = '600 31px Consolas, "Cascadia Mono", monospace';
  g.fillText('3.85 V ⎓ 13.7 Wh', 112, 318);
  g.fillText('3582 mAh (min 3478)', 112, 364);
  // 条码
  const rand = rng(31);
  g.fillStyle = '#e8ecf0';
  let x = 112;
  while (x < 640) { const w = 2 + rand() * 7; if (rand() < 0.55) g.fillRect(x, 430, w, 120); x += w + 2 + rand() * 5; }
  g.font = '500 24px Consolas, monospace'; g.fillText('APN 616-00XXXX  ·  2026-09', 112, 596);
  // 简易标识：禁止丢弃、Li-ion、回收三角
  g.strokeStyle = 'rgba(232,236,240,0.8)'; g.lineWidth = 4;
  g.strokeRect(760, 128, 150, 70); g.font = '600 30px "Segoe UI", sans-serif'; g.fillText('Li-ion', 786, 175);
  g.beginPath(); g.arc(800, 292, 50, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(765, 257); g.lineTo(835, 327); g.stroke();
  g.beginPath(); g.moveTo(788, 262); g.lineTo(788, 250); g.lineTo(812, 250); g.lineTo(812, 262); g.moveTo(778, 264); g.lineTo(822, 264); g.moveTo(784, 268); g.lineTo(788, 318); g.lineTo(812, 318); g.lineTo(816, 268); g.stroke();
  g.beginPath(); g.moveTo(900, 262); g.lineTo(930, 318); g.lineTo(870, 318); g.closePath(); g.stroke();
  g.fillStyle = 'rgba(200,206,214,0.55)';
  g.font = '400 19px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
  const lines = ['警告：请勿刺穿、挤压、跌落或火烧。', '请交由专业回收渠道处理，不可作为生活垃圾丢弃。', 'Do not disassemble. Use only in the designated device.', '充电温度范围 0°C – 35°C  ·  Serialized / Traced'];
  lines.forEach((s, i) => g.fillText(s, 112, 690 + i * 36));
  // 两条黑色拉伸胶条
  g.fillStyle = '#0b0c0e';
  g.beginPath(); g.roundRect(330, 820, 150, 170, 10); g.fill();
  g.beginPath(); g.roundRect(560, 820, 150, 170, 10); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.28)'; g.font = '500 22px "Segoe UI", "PingFang SC", sans-serif';
  g.fillText('PULL', 382, 866); g.fillText('PULL', 612, 866);
  return toTex(c);
}

export function tapticTexture() {
  const [c, g] = makeCanvas(512, 352);
  g.fillStyle = '#7c7e84'; g.fillRect(0, 0, 512, 352);
  const img = g.getImageData(0, 0, 512, 352);
  for (let y = 0; y < 352; y++) for (let x = 0; x < 512; x++) {
    const v = 0.5 + (fbm(x / 512 * 6, y / 352 * 300, 6, 3, 2) - 0.5) * 0.22;
    const i = (y * 512 + x) * 4;
    img.data[i] *= v; img.data[i + 1] *= v; img.data[i + 2] *= v;
  }
  g.putImageData(img, 0, 0);
  g.fillStyle = 'rgba(40,42,46,0.55)';
  g.font = '600 40px "Segoe UI", sans-serif'; g.fillText('TAPTIC ENGINE', 40, 96);
  g.font = '500 22px Consolas, monospace'; g.fillText('LINEAR RESONANT ACTUATOR · 170 Hz', 40, 134);
  g.strokeStyle = 'rgba(40,42,46,0.4)'; g.lineWidth = 3;
  g.strokeRect(36, 180, 440, 130);
  return toTex(c);
}

export function socTopTexture() {
  const [c, g] = makeCanvas(512, 512);
  g.fillStyle = '#0b0b0d'; g.fillRect(0, 0, 512, 512);
  const img = g.getImageData(0, 0, 512, 512);
  for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) {
    const v = (fbm(x / 512 * 64, y / 512 * 64, 64, 17, 3) - 0.5) * 0.07 + 1;
    const i = (y * 512 + x) * 4;
    img.data[i] *= v; img.data[i + 1] *= v; img.data[i + 2] *= v;
  }
  g.putImageData(img, 0, 0);
  g.fillStyle = 'rgba(200,205,212,0.55)';
  g.font = '600 62px "Bahnschrift", "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
  g.textAlign = 'center';
  g.fillText('A-SERIES', 256, 250);
  g.fillStyle = 'rgba(200,205,212,0.36)';
  g.font = '500 22px Consolas, "Cascadia Mono", monospace';
  g.fillText('SoC  ·  3 nm  ·  2450-A3', 256, 292);
  g.textAlign = 'left';
  g.font = '500 17px Consolas, monospace';
  g.fillText('APL-0001', 40, 70); g.fillText('N2026-09', 40, 94);
  // 数据矩阵
  const rand = rng(9);
  for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) {
    const edge = y === 0 || x === 0 || y === 11 || x === 11;
    g.fillStyle = edge ? 'rgba(200,205,212,0.6)' : rand() < 0.5 ? 'rgba(200,205,212,0.5)' : 'rgba(0,0,0,0)';
    g.fillRect(380 + x * 8, 392 + y * 8, 8, 8);
  }
  return toTex(c);
}

// 给流体 shader 用的可平铺 FBM 噪声（RGBA 四个独立通道）
export function noiseTexture(size = 256) {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = (y * size + x) * 4, u = x / size, v = y / size;
    data[i] = fbm(u * 6, v * 6, 6, 1, 5) * 255;
    data[i + 1] = fbm(u * 14, v * 14, 14, 2, 4) * 255;
    data[i + 2] = fbm(u * 3, v * 3, 3, 3, 5) * 255;
    data[i + 3] = fbm(u * 28, v * 28, 28, 4, 3) * 255;
  }
  return dataTex(data, size, size);
}
