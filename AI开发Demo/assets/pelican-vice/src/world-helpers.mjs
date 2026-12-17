import * as THREE from 'three';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function canvasTexture(w, h, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = opts.anisotropy ?? 8;
  if (opts.repeat) { tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; }
  if (opts.wrapS) tex.wrapS = opts.wrapS;
  if (opts.wrapT) tex.wrapT = opts.wrapT;
  return tex;
}

export function cloneRepeat(tex, rx, ry, wrapS = THREE.RepeatWrapping, wrapT = THREE.RepeatWrapping) {
  const t = tex.clone();
  t.wrapS = wrapS; t.wrapT = wrapT;
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return t;
}

export function std(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.02, ...extra });
}

export function glow(color, extra = {}) {
  return new THREE.MeshBasicMaterial({ color, toneMapped: false, ...extra });
}

export function flatPlane(w, d, material, x, z, y = 0, receive = true) {
  const geo = new THREE.PlaneGeometry(w, d);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = receive;
  return mesh;
}

export function addBox(parent, w, h, d, material, x, y, z, opts = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  if (opts.ry) mesh.rotation.y = opts.ry;
  if (opts.rx) mesh.rotation.x = opts.rx;
  if (opts.rz) mesh.rotation.z = opts.rz;
  mesh.castShadow = opts.cast !== false;
  mesh.receiveShadow = opts.receive !== false;
  parent.add(mesh);
  return mesh;
}

export function tubeBetween(parent, a, b, radius, material, segments = 8) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, segments), material);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  m.castShadow = true; parent.add(m); return m;
}

export function textTexture(text, opts = {}) {
  const {
    w = 1024, h = 192, bg = '#1e2935', fg = '#fff0cc', accent = '#ffca58',
    font = '900 110px Impact, Arial Black, sans-serif', sub = '', subColor = '#ffffff',
    border = 10, transparent = false, size = null, glow = true
  } = opts;
  return canvasTexture(w, h, (g) => {
    if (!transparent) {
      g.fillStyle = bg;
      g.beginPath(); g.roundRect(border, border, w - border * 2, h - border * 2, 24); g.fill();
      g.strokeStyle = accent; g.lineWidth = border;
      g.beginPath(); g.roundRect(border, border, w - border * 2, h - border * 2, 24); g.stroke();
    }
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const fs = size || Math.floor(h * (sub ? 0.48 : 0.58));
    g.font = font.replace(/\d+px/, fs + 'px');
    if (glow) { g.shadowColor = accent; g.shadowBlur = 18; }
    g.fillStyle = fg;
    g.fillText(text, w / 2, h * (sub ? 0.44 : 0.52), w - 70);
    g.shadowBlur = 0;
    if (sub) {
      g.font = '700 ' + Math.floor(fs * 0.34) + 'px Arial, sans-serif';
      g.fillStyle = subColor;
      g.fillText(sub, w / 2, h * 0.78, w - 70);
    }
  });
}

export function verticalSignTexture(text, opts = {}) {
  const { bg = '#1c2833', fg = '#fff0d0', accent = '#ffca58' } = opts;
  const chars = Array.from(text.replace(/\s+/g, '').toUpperCase()).slice(0, 12);
  return canvasTexture(144, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = bg; g.beginPath(); g.roundRect(5, 5, w - 10, h - 10, 18); g.fill();
    g.strokeStyle = accent; g.lineWidth = 8; g.shadowColor = accent; g.shadowBlur = 18;
    g.beginPath(); g.roundRect(11, 11, w - 22, h - 22, 14); g.stroke();
    for (let i = 0; i < 5; i++) {
      const y = 28 + i * (h - 56) / 4;
      g.fillStyle = accent; g.beginPath(); g.arc(w / 2, y, 7, 0, Math.PI * 2); g.fill();
    }
    g.shadowBlur = 12; g.shadowColor = fg;
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const fs = Math.min(62, Math.floor(438 / Math.max(chars.length, 1) * 0.88));
    g.font = '900 ' + fs + 'px Impact, Arial Black, sans-serif';
    const top = 34, usable = h - 68;
    chars.forEach((ch, i) => {
      const y = top + (i + 0.5) * usable / chars.length;
      g.fillText(ch, w / 2, y + 2);
    });
  });
}

export function makePalmLeafGeometry(len = 4.2, width = 0.95) {
  const geo = new THREE.PlaneGeometry(width, len, 3, 9);
  const pos = geo.attributes.position;
  const colors = [];
  const cBase = new THREE.Color(0x2f7e4c);
  const cTip = new THREE.Color(0x72bf65);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const t = THREE.MathUtils.clamp(pos.getY(i) / len + 0.5, 0, 1);
    const w = Math.sin(Math.PI * Math.pow(t, 0.72)) * 1.0 + 0.03;
    pos.setX(i, pos.getX(i) * w);
    pos.setZ(i, t * len);
    pos.setY(i, -Math.pow(t, 2.1) * len * 0.5 + Math.sin(t * Math.PI) * 0.34);
    tmp.copy(cBase).lerp(cTip, Math.pow(t, 1.3));
    colors.push(tmp.r, tmp.g, tmp.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}
