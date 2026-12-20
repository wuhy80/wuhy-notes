// math.mjs — 缓动、关键帧轨道、可平铺噪声、随机数
// 约定：全片所有动画都是「片内时间 t 的纯函数」，便于逐帧捕获与拖动时间轴。

export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const clamp01 = x => (x < 0 ? 0 : x > 1 ? 1 : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const sq = t => t * t;
const cu = t => t * t * t;

// 缓动函数族。没有一项是线性：全片关键帧默认 ioCubic。
export const E = {
  ioCubic: t => (t < 0.5 ? 4 * cu(t) : 1 - Math.pow(-2 * t + 2, 3) / 2),
  ioSine: t => -(Math.cos(Math.PI * t) - 1) / 2,
  ioQuart: t => (t < 0.5 ? 8 * sq(sq(t)) : 1 - Math.pow(-2 * t + 2, 4) / 2),
  ioQuint: t => (t < 0.5 ? 16 * sq(cu(t)) : 1 - Math.pow(-2 * t + 2, 5) / 2),
  ioExpo: t => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(-2 * t + 10)) / 2),
  oCubic: t => 1 - Math.pow(1 - t, 3),
  oQuart: t => 1 - Math.pow(1 - t, 4),
  oQuint: t => 1 - Math.pow(1 - t, 5),
  oExpo: t => (t >= 1 ? 1 : 1 - Math.pow(2, -9 * t)),
  iCubic: t => cu(t),
  iQuart: t => sq(sq(t)),
  // 缓出 + 轻微回弹（过冲）：只用于拆解部件的弹出
  oBack: t => {
    const s = 1.18, c = s + 1;
    return 1 + c * cu(t - 1) + s * sq(t - 1);
  },
  oBackSoft: t => {
    const s = 0.62, c = s + 1;
    return 1 + c * cu(t - 1) + s * sq(t - 1);
  },
};

// 关键帧轨道。keys = [[time, value, ease?], ...]，ease 是「到达该关键点」这一段用的缓动。
// value 可以是数字或数组。mode='hermite' 时改用带切线的 Hermite：速度在关键点连续，
// 首尾切线为 0（整体仍是缓入缓出），适合需要连续流速的转台、环绕等长镜头。
export function track(keys, { mode = 'ease' } = {}) {
  const n = keys.length;
  const ts = keys.map(k => k[0]);
  const vs = keys.map(k => (Array.isArray(k[1]) ? k[1] : [k[1]]));
  const dim = vs[0].length;
  const hermite = mode === 'hermite';
  const ms = vs.map((v, i) => v.map((_, c) => (
    !hermite || i === 0 || i === n - 1 ? 0 : (vs[i + 1][c] - vs[i - 1][c]) / (ts[i + 1] - ts[i - 1])
  )));
  const out = new Array(dim);
  const pack = () => (dim === 1 ? out[0] : out.slice());
  return t => {
    if (t <= ts[0]) return dim === 1 ? vs[0][0] : vs[0].slice();
    if (t >= ts[n - 1]) return dim === 1 ? vs[n - 1][0] : vs[n - 1].slice();
    let i = 0;
    while (i < n - 2 && t >= ts[i + 1]) i++;
    const h = ts[i + 1] - ts[i], u = (t - ts[i]) / h;
    const fn = E[keys[i + 1][2]] || E.ioCubic;
    const e = hermite ? 0 : fn(u);
    for (let c = 0; c < dim; c++) {
      const p0 = vs[i][c], p1 = vs[i + 1][c];
      if (hermite) {
        const m0 = ms[i][c] * h, m1 = ms[i + 1][c] * h;
        const u2 = u * u, u3 = u2 * u;
        out[c] = (2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * p1 + (u3 - u2) * m1;
      } else out[c] = p0 + (p1 - p0) * e;
    }
    return pack();
  };
}

// mulberry32
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash2(x, y, s) {
  let h = Math.imul(x, 0x27d4eb2d) ^ Math.imul(y, 0x165667b1) ^ Math.imul(s, 0x9e3779b1);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
const fade = t => cu(t) * (t * (t * 6 - 15) + 10);

// 可平铺 value noise：x,y 取值范围 [0,period) 时首尾无缝
export function vnoise(x, y, period, seed) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = fade(xf), v = fade(yf);
  const x0 = ((xi % period) + period) % period, y0 = ((yi % period) + period) % period;
  const x1 = (x0 + 1) % period, y1 = (y0 + 1) % period;
  const a = hash2(x0, y0, seed), b = hash2(x1, y0, seed);
  const c = hash2(x0, y1, seed), d = hash2(x1, y1, seed);
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}
export function fbm(x, y, period, seed, oct = 4, gain = 0.5) {
  let s = 0, amp = 1, norm = 0, f = 1, p = period;
  for (let o = 0; o < oct; o++) {
    s += amp * vnoise(x * f, y * f, p, seed + o * 101);
    norm += amp;
    amp *= gain;
    f *= 2;
    p *= 2;
  }
  return s / norm;
}
