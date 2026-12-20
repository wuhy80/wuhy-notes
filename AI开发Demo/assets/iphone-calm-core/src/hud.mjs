// hud.mjs — 2D 叠加层：章节标题、图层标注、读数、图例、X 光标注、片尾。
// 全部按 1920×1080 设计坐标排版，随舞台等比缩放；透明度与位移都是片内时间 t 的纯函数。
import * as THREE from 'three';
import { sstep, clamp01, lerp } from './math.mjs';

const CHAPTERS = [
  { t0: 0.0, t1: 6.4, n: '01', cn: '整机', en: 'THE OBJECT', accent: '#e9eef4' },
  { t0: 6.4, t1: 12.2, n: '02', cn: '逐层拆解', en: 'SEVEN LAYERS, ONE AXIS', accent: '#cfe6f5' },
  { t0: 12.2, t1: 18.2, n: '03', cn: '核心起势', en: 'HEAT, FROM THE CORE', accent: '#ff7a3d' },
  { t0: 18.2, t1: 25.2, n: '04', cn: '热有去处', en: 'WHERE THE HEAT GOES', accent: '#5be0ff' },
  { t0: 25.2, t1: 30.01, n: '05', cn: '内核透视', en: 'INSIDE THE SILICON', accent: '#cfe6f5' },
];
// side 决定标注在上排还是下排：按部件在画面里的高低来分，引线才短；dx 是个别标注的横向微调
const LAYERS = [
  { key: 'screen', num: '01', cn: '屏幕总成', en: 'DISPLAY ASSEMBLY', side: 'top', at: 7.6 },
  { key: 'frame', num: '02', cn: '不锈钢中框', en: 'STAINLESS FRAME', side: 'bot', at: 8.3 },
  { key: 'battery', num: '03', cn: '电池', en: 'BATTERY', side: 'top', at: 7.9 },
  { key: 'board', num: '04', cn: '逻辑主板', en: 'LOGIC BOARD', side: 'bot', at: 8.9 },
  { key: 'taptic', num: '05', cn: 'Taptic Engine', en: 'HAPTIC ACTUATOR', side: 'bot', at: 9.5 },
  { key: 'camera', num: '06', cn: '摄像头模组', en: 'CAMERA MODULE', side: 'top', at: 10.0 },
  { key: 'back', num: '07', cn: '背板玻璃', en: 'BACK GLASS', side: 'top', at: 10.6, dx: 44 },
];
const CALLS = [
  // 左列接 CPU 区、右列接 GPU / NPU / 缓存区；纵向次序与各区块在芯片上的排布一致，引线互不交叉
  { name: 'cpu-p', side: 'L', y: 340, cn: 'CPU 核心簇', en: '2P + 4E CORES', at: 26.75 },
  { name: 'l1', side: 'L', y: 470, cn: '性能核 · L1', en: 'PERFORMANCE CORE', at: 27.05 },
  { name: 'cpu-e', side: 'L', y: 596, cn: '能效核', en: 'EFFICIENCY CORES', at: 27.3 },
  { name: 'gpu', side: 'R', y: 340, cn: 'GPU', en: '6-CORE GRAPHICS', at: 26.9 },
  { name: 'npu', side: 'R', y: 484, cn: '神经引擎', en: '16-CORE NEURAL ENGINE', at: 27.15 },
  { name: 'slc', side: 'R', y: 626, cn: '缓存分层', en: 'L1 / L2 / SYSTEM LEVEL CACHE', at: 27.4 },
];
const pad = n => String(n).padStart(2, '0');

export function buildHud(root) {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 1920 1080');
  svg.setAttribute('preserveAspectRatio', 'none');
  root.appendChild(svg);
  // 聚焦暗角：先于文字层加入，压在引线之上、所有文字之下
  const focus = document.createElement('div');
  focus.className = 'focus';
  root.appendChild(focus);
  const dom = document.createElement('div');
  root.appendChild(dom);

  const el = (cls, html, parent = dom) => {
    const e = document.createElement('div');
    e.className = cls;
    if (html) e.innerHTML = html;
    parent.appendChild(e);
    return e;
  };
  const path = (cls) => {
    const p = document.createElementNS(svgNS, 'path');
    p.setAttribute('class', cls);
    svg.appendChild(p);
    return p;
  };
  const dot = (cls) => {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('r', '3.2');
    c.setAttribute('class', cls);
    svg.appendChild(c);
    return c;
  };
  const show = (e, a, dx = 0, dy = 0) => {
    e.style.opacity = a < 0.004 ? '0' : a.toFixed(3);
    if (dx || dy || e._moved) { e.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`; e._moved = dx || dy; }
  };
  const inOut = (t, a, b, c, d) => sstep(a, b, t) * (1 - sstep(c, d, t));

  // 常驻：四角括线与时间码
  const frame = el('corners', '<i></i><i></i><i></i><i></i>');
  const tc = el('tc', '<b>00:00:00:00</b><span>A CALM CORE</span>');

  // 章节标题
  const chaps = CHAPTERS.map(c => {
    const e = el('chap', `<div class="chap-n" style="color:${c.accent}"><i></i><b>${c.n}</b><span>/ 05</span></div><div class="chap-cn">${c.cn}</div><div class="chap-en" style="color:${c.accent}">${c.en}</div>`);
    e.querySelector('.chap-n i').style.background = c.accent;
    e.style.setProperty('--accent', c.accent);
    return e;
  });
  // 片名
  const title = el('title', '<div class="t-kicker">iPhone · 内部结构与散热系统</div><div class="t-cn">冷静的核心</div><div class="t-en">A CALM CORE</div><div class="t-rule"></div><div class="t-meta">30″ 概念短片 · 五个镜头 · 一镜到底</div>');

  // 图层标注
  const tags = LAYERS.map(l => {
    const e = el('tag ' + l.side, `<b>${l.num}</b><div><span>${l.cn}</span><small>${l.en}</small></div>`);
    return { e, line: path('lead'), dot: dot('lead-dot'), ...l };
  });

  // 读数（发热 / 散热）
  const heat = el('read heat', '<div class="r-k">THERMAL LOAD · 热负载</div><div class="r-big"><span>014</span><i>%</i></div><div class="r-bar"><i></i></div><div class="r-k">DIE TEMP · 核心温度</div><div class="r-mid"><span>31</span><i>°C</i></div><div class="r-note">示意数据 · 非实测</div>');
  const cool = el('read cool', '<div class="r-k">COOLING · 散热</div><div class="r-big"><span>ACTIVE</span></div><div class="r-k">FRAME · 中框温度</div><div class="r-mid"><span>44</span><i>°C</i></div><div class="r-bar"><i></i></div><div class="r-note">示意数据 · 非实测</div>');
  const legend = el('legend', '<div class="l-k">冷却流 · 蓝 → 青 → 白</div><div class="l-bar"></div><div class="l-ticks"><span>芯片</span><span>石墨烯层</span><span>中框 / 边框</span></div><div class="l-note">气流与体积雾为可视化示意，并非真实蒸汽</div>');

  // X 光标注
  const calls = CALLS.map(c => ({ e: el('call ' + c.side, `<span class="c-cn">${c.cn}</span><span class="c-en">${c.en}</span>`), line: path('lead call-line'), dot: dot('lead-dot call-dot'), ...c }));
  const end = el('end', '<div class="e-cn">冷静的核心</div><div class="e-tag">热，被有序地带走。</div><div class="e-note">非官方概念演示 · 结构、气流与数据均为可视化示意，与 Apple 无关联</div>');

  const v = new THREE.Vector3();
  const proj = (obj, camera) => {
    obj.getWorldPosition(v);
    v.project(camera);
    return [(v.x + 1) * 960, (1 - v.y) * 540];
  };

  function update(t, camera, phone, st) {
    // 时间码（30fps）
    const f = Math.floor(t * 30 + 1e-4);
    tc.querySelector('b').textContent = `00:00:${pad(Math.floor(f / 30))}:${pad(f % 30)}`;

    for (let i = 0; i < CHAPTERS.length; i++) {
      const c = CHAPTERS[i];
      const ain = sstep(c.t0 + 0.35, c.t0 + 1.15, t), aout = sstep(c.t1 - 0.75, c.t1 - 0.2, t);
      const a = i === CHAPTERS.length - 1 ? ain : ain * (1 - aout);
      show(chaps[i], a, (1 - ain) * -26, aout * -10);
    }
    show(title, inOut(t, 0.75, 1.95, 5.0, 5.8), 0, (1 - sstep(0.75, 1.95, t)) * 14);
    title.querySelector('.t-cn').style.letterSpacing = `${lerp(0.3, 0.08, sstep(0.9, 2.6, t))}em`;
    title.querySelector('.t-en').style.letterSpacing = `${lerp(0.9, 0.52, sstep(1.0, 2.8, t))}em`;

    // 镜头 2：图层标注。同一排里按锚点横坐标排序并向右推开，相邻标注不会压字
    const tout = 1 - sstep(11.9, 12.6, t);
    const rows = { top: [], bot: [] };
    for (const g of tags) {
      g.a = sstep(g.at, g.at + 0.55, t) * tout;
      [g.ax, g.ay] = proj(phone.anchors[g.key], camera);
      g.w = g.e.offsetWidth || 220;
      if (g.a > 0.004) rows[g.side].push(g);
    }
    for (const side in rows) {
      const row = rows[side].sort((p, q) => p.ax - q.ax);
      let edge = 70;
      for (const g of row) { g.x = Math.max(edge, g.ax - g.w / 2 + (g.dx || 0)); edge = g.x + g.w + 26; }
      edge = 1848;
      for (let i = row.length - 1; i >= 0; i--) { row[i].x = Math.min(row[i].x, edge - row[i].w); edge = row[i].x - 26; }
    }
    for (const g of tags) {
      if (!(g.a > 0.004)) { show(g.e, 0); g.line.style.opacity = 0; g.dot.style.opacity = 0; continue; }
      const top = g.side === 'top';
      const y = top ? 76 : 930, x = g.x, w = g.w, ax = g.ax, ay = g.ay;   // 两排都让开上下导轨虚线
      g.e.style.left = x + 'px'; g.e.style.top = y + 'px';
      show(g.e, g.a, 0, (1 - sstep(g.at, g.at + 0.55, t)) * (top ? 10 : -10));
      const ty = top ? y + 62 : y - 8;
      const my = top ? Math.min(ay - 18, ty + 70) : Math.max(ay + 18, ty - 70);
      g.line.setAttribute('d', `M${x + w / 2} ${ty} L${x + w / 2} ${my} L${ax} ${ay}`);
      g.line.style.opacity = g.a * 0.75;
      g.dot.setAttribute('cx', ax); g.dot.setAttribute('cy', ay);
      g.dot.style.opacity = g.a;
    }

    // 镜头 3：热负载读数
    const load = Math.round(14 + 84 * st.heat), temp = Math.round(31 + 61 * st.heat);
    heat.querySelector('.r-big span').textContent = String(load).padStart(3, '0');
    heat.querySelector('.r-mid span').textContent = temp;
    heat.querySelector('.r-bar i').style.width = (load * 0.82) + '%';
    show(heat, inOut(t, 14.3, 15.1, 18.2, 19.1));
    // 镜头 4：散热读数与图例
    const ft = Math.round(lerp(44, 37, sstep(19.5, 24.5, t)));
    cool.querySelector('.r-mid span').textContent = ft;
    cool.querySelector('.r-bar i').style.width = (lerp(86, 40, sstep(19.5, 24.5, t))) + '%';
    show(cool, inOut(t, 18.8, 19.6, 24.4, 25.2));
    show(legend, inOut(t, 18.9, 19.8, 24.5, 25.3), 0, (1 - sstep(18.9, 19.8, t)) * 12);

    // 镜头 5：X 光标注
    for (const c of calls) {
      const a = sstep(c.at, c.at + 0.5, t);
      const obj = st.anchors && st.anchors[c.name];
      if (!obj) { show(c.e, 0); continue; }
      const [ax, ay] = proj(obj, camera);
      const x = c.side === 'L' ? 132 : 1456;
      c.e.style.left = x + 'px'; c.e.style.top = c.y + 'px';
      show(c.e, a, (1 - a) * (c.side === 'L' ? -16 : 16), 0);
      const w = c.e.offsetWidth || 300;
      const ex = c.side === 'L' ? x + w + 14 : x - 14;
      const ex2 = c.side === 'L' ? ex + 26 : ex - 26;
      const lead = `M${ex} ${c.y + 16} L${ex2} ${c.y + 16} L${ax} ${ay}`;
      c.line.setAttribute('d', lead);
      c.line.style.opacity = a * 0.85;
      c.dot.setAttribute('cx', ax); c.dot.setAttribute('cy', ay);
      c.dot.style.opacity = a;
    }
    show(end, sstep(28.55, 29.35, t), 0, (1 - sstep(28.55, 29.35, t)) * 14);
    // X 光聚焦：画面在芯片位置收拢成一束亮区，周围器件退到暗处
    const fa = sstep(25.5, 27.2, t);
    const [cx, cy] = proj(phone.socAnchor, camera);
    // 透明区要罩住整块 die（约 290px），暗区只压外围器件，所以止点放到 30% / 76%
    focus.style.background = `radial-gradient(circle at ${cx.toFixed(0)}px ${cy.toFixed(0)}px, rgba(0,0,0,0) 0 30%, rgba(0,0,0,${(0.74 * fa).toFixed(3)}) 76%)`;
    focus.style.opacity = fa < 0.004 ? '0' : '1';
    frame.style.opacity = 1;
  }

  return { update };
}
