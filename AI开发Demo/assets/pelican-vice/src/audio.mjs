/**
 * Pelican Vice — "Marigold Shores Shuffle"
 * Self-contained procedural Web Audio soundtrack and SFX engine.
 * No imports, no external assets, no AudioContext until init()/unlock().
 *
 * Music: original 32-bar loop in D major at 104 BPM:
 *   A (bars 1-8) / A2 (9-16) / B (17-24) / A3 (25-32)
 *   sunset synthwave + yacht rock + Latin percussion feel.
 * Intensity: 0 = cruise (base layer only), 1 = chase (base + chase layer),
 *            2 = high wanted stars (base + chase + heat layer). Layers are
 *            gated with short linear gain ramps so switching is click-free.
 *
 * update({ speed, maxSpeed, boosting, surface, wanted, sirenDistance }): continuous
 * sounds react to speed / boost / surface; the siren fades in below 160 world
 * units of sirenDistance and stays silent while wanted is 0.
 *
 * Public exports: PelicanAudio (class), audio (shared singleton), default (audio).
 * Debug: in a browser, window.__PELICAN_AUDIO__ points at the instance.
 */

const BPM = 104;
const BARS = 32;
const BAR_STEPS = 16;
const STEP_DUR = 60 / BPM / 4;
const LOOP_STEPS = BARS * BAR_STEPS;
const LOOKAHEAD = 0.16;
const TICK_MS = 25;
const MAX_SFX_VOICES = 48;
const MASTER_LEVEL = 0.96;
const SIREN_RANGE = 160; // world units: siren is fully faded in at 0, silent at >= 160

const CHORDS = {
  Dmaj9:   { bass: 38, pad: [54, 57, 61, 64, 69], arp: [62, 66, 69, 73, 76, 78, 81, 85] },
  Bm9:     { bass: 47, pad: [54, 59, 62, 69, 73], arp: [59, 62, 66, 69, 73, 74, 78, 81] },
  Gmaj9:   { bass: 43, pad: [55, 59, 62, 66, 69], arp: [55, 59, 62, 66, 69, 71, 74, 78] },
  A13:     { bass: 45, pad: [57, 61, 64, 67, 71], arp: [57, 61, 64, 67, 71, 73, 76, 79] },
  A13sus4: { bass: 45, pad: [57, 62, 64, 67, 71], arp: [57, 62, 64, 67, 71, 74, 76, 79] },
  'F#m9':  { bass: 42, pad: [57, 61, 64, 66, 68], arp: [54, 57, 61, 64, 66, 68, 73, 76] },
  B13:     { bass: 47, pad: [59, 63, 66, 68, 69], arp: [59, 63, 66, 68, 69, 71, 75, 78] },
  Em9:     { bass: 40, pad: [55, 59, 62, 64, 66], arp: [52, 55, 59, 62, 64, 66, 67, 71] },
  E13:     { bass: 40, pad: [56, 59, 62, 66, 68], arp: [52, 56, 59, 62, 66, 68, 71, 74] }
};

// One chord per bar.  A: 0-7, A2: 8-15, B: 16-23, A3: 24-31.
const SONG_BARS = [
  'Dmaj9', 'Bm9', 'Gmaj9', 'A13', 'F#m9', 'B13', 'Em9', 'A13',
  'Dmaj9', 'Bm9', 'Em9', 'A13', 'F#m9', 'B13', 'Em9', 'A13',
  'Bm9', 'E13', 'Gmaj9', 'A13', 'F#m9', 'B13', 'Em9', 'A13sus4',
  'Dmaj9', 'Bm9', 'Gmaj9', 'A13', 'F#m9', 'B13', 'Em9', 'A13'
];

function parseBar(row) {
  return row.trim().split(' ').filter(Boolean).map(function (item) {
    const p = item.split(':');
    return { s: Number(p[0]), m: Number(p[1]), l: Number(p[2]) };
  });
}
function parseMelody(rows) { return rows.map(parseBar); }

// Original lead melody.  Each token is step:midi:lengthInSteps (16th grid).
const A_ROWS = [
  '0:78:3 3:81:3 6:83:2 8:81:3 11:78:2 13:76:3',
  '0:74:3 3:76:2 6:78:5 11:81:2 13:78:3',
  '0:83:3 3:81:2 6:78:4 10:81:2 12:83:2 14:86:2',
  '0:83:4 4:81:2 6:76:2 8:78:2 10:76:2 12:73:2 14:76:2',
  '0:78:3 3:81:3 6:85:3 9:83:2 11:81:2 13:80:3',
  '0:81:3 3:78:3 6:75:3 9:78:2 11:81:2 13:83:3',
  '0:79:3 3:83:3 6:81:2 8:79:2 10:78:2 12:76:3 15:74:1',
  '0:76:3 3:73:3 6:76:2 8:79:2 10:83:3 13:81:3'
];
const A2_ROWS = [
  '0:74:2 2:78:2 4:81:3 7:83:1 8:81:2 10:78:2 12:76:2 14:78:2',
  '0:74:4 4:78:2 6:81:2 8:83:3 11:81:2 13:78:3',
  '0:81:2 2:83:2 4:86:4 8:83:2 10:81:2 12:78:2 14:81:2',
  '0:83:3 3:79:2 5:76:3 8:78:2 10:76:2 12:73:2 14:76:2',
  '0:78:2 2:80:2 4:81:3 7:85:1 8:83:2 10:81:2 12:80:2 14:78:2',
  '0:75:2 2:78:2 4:81:2 6:83:2 8:81:3 11:78:2 13:75:3',
  '0:76:2 2:79:2 4:83:3 7:81:1 8:79:2 10:78:2 12:76:2 14:74:2',
  '0:73:3 3:76:3 6:79:2 8:83:4 12:81:4'
];
const B_ROWS = [
  '0:78:4 4:81:3 7:83:5 12:81:2 14:78:2',
  '0:80:3 3:83:3 6:81:2 8:80:3 11:78:2 13:76:3',
  '0:74:3 3:78:3 6:81:2 8:83:4 12:81:2 14:78:2',
  '0:76:3 3:79:3 6:83:2 8:81:4 12:79:2 14:76:2',
  '0:73:3 3:76:3 6:78:2 8:80:4 12:81:2 14:85:2',
  '0:83:3 3:81:3 6:78:2 8:75:4 12:78:2 14:81:2',
  '0:83:3 3:79:3 6:78:2 8:76:4 12:74:2 14:76:2',
  '0:78:4 4:76:2 6:74:2 8:76:4 12:76:2 14:69:2'
];
const A3_ROWS = [
  '0:78:3 3:81:3 6:83:2 8:81:2 10:78:2 12:76:2 14:74:2',
  '0:74:3 3:78:2 5:81:3 8:83:3 11:81:1 12:78:2 14:76:2',
  '0:74:2 2:79:2 4:83:3 7:81:1 8:78:2 10:81:2 12:83:2 14:86:2',
  '0:85:3 3:83:2 5:81:2 7:79:1 8:76:2 10:78:2 12:76:2 14:73:2',
  '0:78:3 3:81:3 6:85:2 8:83:2 10:81:2 12:80:2 14:78:2',
  '0:81:3 3:78:2 5:75:2 7:78:1 8:83:3 11:81:1 12:78:2 14:75:2',
  '0:79:3 3:83:3 6:81:2 8:79:2 10:78:2 12:76:2 14:71:2',
  '0:76:3 3:79:3 6:83:2 8:81:2 10:76:2 12:73:2 14:76:2'
];
const MELODIES = [parseMelody(A_ROWS), parseMelody(A2_ROWS), parseMelody(B_ROWS), parseMelody(A3_ROWS)];

const ARP_PATTERNS = [
  [0, 2, 4, 2, 1, 3, 5, 3, 4, 6, 7, 6, 5, 3, 2, 1],
  [2, 4, 6, 4, 3, 5, 7, 5, 6, 4, 2, 4, 5, 7, 6, 4]
];
const HEAT_ARP_PATTERN = [7, 4, 6, 5, 7, 3, 5, 4];
const KICK_BASE = { 0: 1, 6: 0.72, 8: 0.92, 14: 0.7 };

// [step, semitoneOffsetFromBassRoot, lengthInSteps, velocity]
const BASS_A = [
  [0, 0, 2.2, 1], [3, 0, 1.2, 0.72], [6, 7, 1.5, 0.85], [8, 0, 1.1, 0.92],
  [10, 12, 1.0, 0.8], [12, 7, 1.2, 0.8], [14, 0, 1.4, 0.86]
];
const BASS_A2 = [
  [0, 0, 2.2, 1], [3, 0, 1.2, 0.72], [6, 7, 1.5, 0.85], [8, 0, 1.1, 0.92],
  [10, 12, 1.0, 0.8], [12, 7, 1.2, 0.8], [14, 0, 1.1, 0.82], [15, 0, 0.8, 0.62]
];
const BASS_B = [
  [0, 0, 3.4, 1], [4, 7, 1.6, 0.8], [8, 0, 2.0, 0.95], [11, 12, 1.0, 0.75], [14, 7, 1.5, 0.8]
];
const BASS_PATTERNS = [BASS_A, BASS_A2, BASS_B, BASS_A];

// Conga patterns: [step, isHigh(0/1), velocity]
const CONGA_A_EVEN = [[3, 0, 0.7], [6, 1, 0.65], [11, 0, 0.7], [13, 1, 0.6], [15, 0, 0.35]];
const CONGA_A_ODD = [[2, 0, 0.55], [5, 1, 0.65], [9, 0, 0.6], [11, 1, 0.55], [14, 0, 0.65]];
const CONGA_B_EVEN = [[3, 0, 0.55], [7, 1, 0.45], [13, 0, 0.5]];
const CONGA_B_ODD = [[2, 0, 0.5], [6, 1, 0.45], [11, 0, 0.5]];
const CONGA_CHASE_EVEN = [[2, 1, 0.4], [4, 0, 0.28], [7, 1, 0.45], [10, 1, 0.35], [14, 0, 0.35]];
const CONGA_CHASE_ODD = [[1, 1, 0.3], [3, 0, 0.35], [5, 1, 0.4], [9, 0, 0.3], [12, 1, 0.35], [14, 1, 0.45], [15, 1, 0.25]];

const SNATCH_SEQ = [
  [74, 81],
  [76, 81, 86],
  [78, 81, 86, 90],
  [81, 85, 88, 90, 93],
  [74, 78, 81, 85, 88, 90, 93]
];

export const MUSIC_SPEC = {
  title: 'Marigold Shores Shuffle',
  bpm: BPM,
  key: 'D major',
  bars: BARS,
  stepsPerBar: BAR_STEPS,
  loopSeconds: LOOP_STEPS * STEP_DUR,
  sections: [
    { name: 'A', startBar: 0, bars: 8 },
    { name: 'A2', startBar: 8, bars: 8 },
    { name: 'B', startBar: 16, bars: 8 },
    { name: 'A3', startBar: 24, bars: 8 }
  ],
  chords: SONG_BARS,
  chordTones: CHORDS,
  melodies: MELODIES
};

function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
function clamp01(v) { const n = Number(v); if (!isFinite(n)) return 0; return n < 0 ? 0 : (n > 1 ? 1 : n); }
function wallNow() { return (typeof performance !== 'undefined' && performance && typeof performance.now === 'function') ? performance.now() : Date.now(); }

export class PelicanAudio {
  constructor() {
    this._ctx = null;
    this._wantStart = false;
    this._paused = false;
    this._hidden = false;
    this._silenced = false;
    this._musicEnabled = true;
    this._sfxEnabled = true;
    this._musicVol = 0.72;
    this._sfxVol = 0.82;
    this._intensity = 0;
    this._step = 0;
    this._nextStepTime = 0;
    this._timerId = null;
    this._pauseToken = 0;
    this._activeSfxVoices = 0;
    this._gates = new Map();
    this._lastUpdate = 0;
    this._contLast = 0;
    this._sirenDist = null;
    this._lastError = null;
    this._warnedSchedulerError = false;
    this._telemetry = { speed: 0, maxSpeed: 60, boosting: false, surface: 'road', wanted: 0, sirenDistance: null };
    this._cont = { wind: 0, air: 0, roll: 0, chain: 0, boost: 0, siren: 0, sr: 0, bst: 0, prox: 0 };
    this._noiseBuffer = null;
    if (typeof window !== 'undefined') {
      try { window.__PELICAN_AUDIO__ = this; } catch (err) {}
    }
  }

  // ---------------------------------------------------------------- public lifecycle / settings

  init() {
    if (!this._ctx) {
      const g = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : null);
      const AC = g ? (g.AudioContext || g.webkitAudioContext) : null;
      if (typeof AC !== 'function') return false;
      let ctx = null;
      try { ctx = new AC({ latencyHint: 'interactive' }); }
      catch (err) { try { ctx = new AC(); } catch (err2) { this._lastError = String((err2 && err2.message) || err2); return false; } }
      this._ctx = ctx;
      try { this._buildGraph(); }
      catch (err) {
        this._lastError = String((err && err.stack) || err);
        this._ctx = null;
        try { if (ctx && typeof ctx.close === 'function') ctx.close(); } catch (e) {}
        return false;
      }
      if (typeof window !== 'undefined') {
        try { window.__PELICAN_AUDIO__ = this; } catch (e) {}
      }
    }
    this._kickContext();
    return true;
  }

  unlock() {
    this.init();
    if (this._ctx) this._kickContext();
  }

  start() {
    this._wantStart = true;
    if (this._ctx) this._kickContext();
  }

  setPaused(paused) {
    const p = !!paused;
    if (this._paused === p) return;
    this._paused = p;
    if (this._ctx) this._updateSilenceState();
  }

  setMusicEnabled(on) {
    this._musicEnabled = !!on;
    if (this._ctx && this._musicBus) this._glideBus(this._musicBus.gain, this._musicGainTarget(), 0.06);
  }

  setSfxEnabled(on) {
    this._sfxEnabled = !!on;
    if (this._ctx && this._sfxBus) this._glideBus(this._sfxBus.gain, this._sfxGainTarget(), 0.06);
  }

  setMusicVolume(v) {
    const n = Number(v);
    this._musicVol = clamp01(isFinite(n) ? n : 0);
    if (this._ctx && this._musicBus) this._glideBus(this._musicBus.gain, this._musicGainTarget(), 0.05);
  }

  setSfxVolume(v) {
    const n = Number(v);
    this._sfxVol = clamp01(isFinite(n) ? n : 0);
    if (this._ctx && this._sfxBus) this._glideBus(this._sfxBus.gain, this._sfxGainTarget(), 0.05);
  }

  setIntensity(level) {
    let n = Number(level);
    if (!isFinite(n)) n = 0;
    n = Math.max(0, Math.min(2, Math.round(n)));
    if (n === this._intensity) return;
    this._intensity = n;
    if (this._ctx) this._applyIntensity(this._ctx.currentTime, 0.36);
  }

  update(state) {
    if (!state || typeof state !== 'object') return;
    const te = this._telemetry;
    if (state.speed !== undefined) { const s = Number(state.speed); if (isFinite(s)) te.speed = Math.max(0, s); }
    if (state.maxSpeed !== undefined) { const m = Number(state.maxSpeed); if (isFinite(m) && m > 0) te.maxSpeed = m; }
    if (state.boosting !== undefined) te.boosting = !!state.boosting;
    if (state.surface !== undefined) te.surface = String(state.surface || 'road');
    if (state.wanted !== undefined) te.wanted = state.wanted;
    if (state.sirenDistance !== undefined) te.sirenDistance = state.sirenDistance;
    const c = this._ctx;
    if (!c || c.state !== 'running' || this._paused || this._hidden) return;
    const ms = Date.now();
    if (ms - this._lastUpdate < 30) return;
    this._lastUpdate = ms;
    this._tickContinuous(c.currentTime);
  }

  boost(on) {
    this._telemetry.boosting = !!on;
    const c = this._ctx;
    if (c && c.state === 'running' && !this._paused && !this._hidden) this._tickContinuous(c.currentTime);
  }

  // ---------------------------------------------------------------- one-shot SFX

  uiClick() {
    if (!this._sfxReady('uiClick', 30, 2)) return;
    const c = this._ctx; const t = c.currentTime + 0.006;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.07, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.065);
    g.connect(this._sfxBus);
    const o = this._oscNode('sine', 1120, t, t + 0.08, true);
    o.frequency.exponentialRampToValueAtTime(820, t + 0.05);
    o.connect(g);
    const g2 = c.createGain();
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.linearRampToValueAtTime(0.028, t + 0.002);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    g2.connect(this._sfxBus);
    const o2 = this._oscNode('triangle', 1680, t, t + 0.04, true);
    o2.connect(g2);
  }

  bell() {
    if (!this._sfxReady('bell', 70, 10)) return;
    const t = this._ctx.currentTime + 0.01;
    this._bellStrike(t, 1760, 0.1, -0.12);
    this._bellStrike(t + 0.135, 1760, 0.08, 0.12);
  }

  _bellStrike(t, f, peak, pan) {
    const c = this._ctx;
    const p = this._makePan(pan); p.connect(this._sfxBus);
    const ratios = [1, 2.01, 2.74, 4.07, 5.2];
    const amps = [1, 0.36, 0.22, 0.09, 0.04];
    const decs = [0.75, 0.5, 0.34, 0.2, 0.12];
    for (let i = 0; i < ratios.length; i++) {
      const g = c.createGain();
      const a = Math.max(peak * amps[i], 0.0005);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(a, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, t + decs[i] + 0.03);
      g.connect(p);
      const o = this._oscNode('sine', f * ratios[i], t, t + decs[i] + 0.05, true);
      o.connect(g);
    }
  }

  whoosh() {
    if (!this._sfxReady('whoosh', 110, 3)) return;
    const c = this._ctx; const t = c.currentTime + 0.008; const dur = 0.36;
    const n = this._noiseNode(t, t + dur + 0.05, true);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.1;
    bp.frequency.setValueAtTime(380, t);
    bp.frequency.exponentialRampToValueAtTime(1900, t + dur * 0.45);
    bp.frequency.exponentialRampToValueAtTime(480, t + dur);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.21, t + 0.07);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const p = this._makePan(-0.2);
    if (p.pan) { p.pan.setValueAtTime(-0.35, t); p.pan.linearRampToValueAtTime(0.35, t + dur); }
    p.connect(this._sfxBus);
    n.connect(bp); bp.connect(lp); lp.connect(g); g.connect(p);
  }

  kick(connected) {
    const hit = !!connected;
    if (!this._sfxReady('kick', hit ? 45 : 70, 4)) return;
    const c = this._ctx; const t = c.currentTime + 0.006;
    if (hit) {
      const o = this._oscNode('sine', 152, t, t + 0.28, true);
      o.frequency.exponentialRampToValueAtTime(48, t + 0.16);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.23, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      o.connect(g); g.connect(this._sfxBus);
      const n = this._noiseNode(t, t + 0.1, true);
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 0.8;
      const ng = c.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.linearRampToValueAtTime(0.075, t + 0.003);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      n.connect(bp); bp.connect(ng); ng.connect(this._sfxBus);
    } else {
      const n = this._noiseNode(t, t + 0.21, true);
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.0;
      bp.frequency.setValueAtTime(1050, t);
      bp.frequency.exponentialRampToValueAtTime(330, t + 0.16);
      const ng = c.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.linearRampToValueAtTime(0.055, t + 0.035);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
      n.connect(bp); bp.connect(ng); ng.connect(this._sfxBus);
      const o = this._oscNode('sine', 118, t, t + 0.2, true);
      o.frequency.exponentialRampToValueAtTime(72, t + 0.12);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.04, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
      o.connect(g); g.connect(this._sfxBus);
    }
  }

  impact() {
    if (!this._sfxReady('impact', 55, 5)) return;
    const c = this._ctx; const t = c.currentTime + 0.006;
    const o = this._oscNode('sine', 125, t, t + 0.36, true);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.24);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.26, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(g); g.connect(this._sfxBus);
    const n = this._noiseNode(t, t + 0.18, true);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.6;
    lp.frequency.setValueAtTime(950, t);
    lp.frequency.exponentialRampToValueAtTime(420, t + 0.12);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.linearRampToValueAtTime(0.11, t + 0.004);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
    n.connect(lp); lp.connect(ng); ng.connect(this._sfxBus);
    const o2 = this._oscNode('triangle', 420, t, t + 0.08, true);
    o2.frequency.exponentialRampToValueAtTime(270, t + 0.05);
    const g2 = c.createGain();
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.linearRampToValueAtTime(0.03, t + 0.003);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    o2.connect(g2); g2.connect(this._sfxBus);
  }

  snatch(rarityIndex) {
    let r = Math.floor(Number(rarityIndex) || 0);
    r = Math.max(0, Math.min(4, r));
    const seq = SNATCH_SEQ[r];
    let cost = seq.length * 3;
    if (r >= 2) cost += 6;
    if (r >= 3) cost += 4;
    if (r >= 4) cost += 6;
    if (!this._sfxReady('snatch', 85, cost)) return;
    const c = this._ctx; const t = c.currentTime + 0.012; const gap = r <= 1 ? 0.078 : 0.064;
    for (let i = 0; i < seq.length; i++) {
      this._pluckVoice(seq[i], t + i * gap, 0.2, 0.104 + r * 0.007, this._sfxBus, i % 2 ? 0.28 : -0.28, 1.0, true);
    }
    const end = t + seq.length * gap;
    if (r >= 2) {
      this._epNote(seq[seq.length - 1], end, 0.55, 0.045 + r * 0.005, this._sfxBus, 0.1, true);
      this._epNote(seq[0] - 12, end, 0.5, 0.04, this._sfxBus, -0.1, true);
    }
    if (r >= 3) {
      this._epNote(seq[seq.length - 2], end + 0.01, 0.5, 0.035, this._sfxBus, 0.22, true);
      const o = this._oscNode('sine', 92, t, t + 0.36, true);
      o.frequency.exponentialRampToValueAtTime(46, t + 0.2);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.13, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(g); g.connect(this._sfxBus);
    }
    if (r >= 4) {
      this._pluckVoice(86, t + seq.length * gap, 0.25, 0.08, this._sfxBus, -0.2, 1.0, true);
      this._pluckVoice(93, t + seq.length * gap + 0.08, 0.3, 0.07, this._sfxBus, 0.2, 1.0, true);
    }
  }

  feathers() {
    if (!this._sfxReady('feathers', 95, 5)) return;
    const c = this._ctx; const t = c.currentTime + 0.008;
    const n = this._noiseNode(t, t + 0.46, true);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.8;
    bp.frequency.setValueAtTime(1250, t);
    bp.frequency.linearRampToValueAtTime(2300, t + 0.1);
    bp.frequency.linearRampToValueAtTime(1200, t + 0.4);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    for (let i = 0; i < 6; i++) {
      const a = 0.065 * (1 - i * 0.11); const tt = t + i * 0.045;
      g.gain.linearRampToValueAtTime(a, tt + 0.018);
      g.gain.exponentialRampToValueAtTime(Math.max(a * 0.25, 0.0002), tt + 0.045);
    }
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.44);
    n.connect(bp); bp.connect(lp); lp.connect(g); g.connect(this._sfxBus);
    const chirps = [[0.03, 1500, 980, 0.028], [0.16, 1700, 1120, 0.021]];
    for (let i = 0; i < chirps.length; i++) {
      const q = chirps[i]; const ct = t + q[0];
      const o = this._oscNode('sine', q[1], ct, ct + 0.09, true);
      o.frequency.exponentialRampToValueAtTime(q[2], ct + 0.055);
      const og = c.createGain();
      og.gain.setValueAtTime(0.0001, ct);
      og.gain.linearRampToValueAtTime(q[3], ct + 0.008);
      og.gain.exponentialRampToValueAtTime(0.0001, ct + 0.075);
      o.connect(og); og.connect(this._sfxBus);
    }
  }

  splash() {
    if (!this._sfxReady('splash', 160, 8)) return;
    const c = this._ctx; const t = c.currentTime + 0.01;
    const n = this._noiseNode(t, t + 0.78, true);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.7;
    bp.frequency.setValueAtTime(1700, t);
    bp.frequency.exponentialRampToValueAtTime(430, t + 0.5);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.17, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.64);
    const p = this._makePan(0.12); p.connect(this._sfxBus);
    n.connect(bp); bp.connect(lp); lp.connect(g); g.connect(p);
    const lo = this._oscNode('sine', 190, t, t + 0.36, true);
    lo.frequency.exponentialRampToValueAtTime(62, t + 0.25);
    const lg = c.createGain();
    lg.gain.setValueAtTime(0.0001, t);
    lg.gain.linearRampToValueAtTime(0.11, t + 0.01);
    lg.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    lo.connect(lg); lg.connect(this._sfxBus);
    const drops = [[0.07, 620, 1100, 0.024], [0.14, 820, 1250, 0.02], [0.2, 520, 880, 0.018], [0.29, 960, 1400, 0.014], [0.37, 700, 1050, 0.012]];
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i]; const td = t + d[0];
      const o = this._oscNode('sine', d[1], td, td + 0.12, true);
      o.frequency.exponentialRampToValueAtTime(d[2], td + 0.06);
      const og = c.createGain();
      og.gain.setValueAtTime(0.0001, td);
      og.gain.linearRampToValueAtTime(d[3], td + 0.006);
      og.gain.exponentialRampToValueAtTime(0.0001, td + 0.1);
      o.connect(og); og.connect(this._sfxBus);
    }
  }

  crash(strength) {
    let s = (strength === undefined || strength === null) ? 0.6 : Number(strength);
    if (!isFinite(s)) s = 0.6;
    s = clamp01(s);
    if (s < 0.08) s = 0.08;
    if (!this._sfxReady('crash', 170, 10)) return;
    const c = this._ctx; const t = c.currentTime + 0.008;
    const p = this._makePan(0); p.connect(this._sfxBus);
    const o = this._oscNode('sine', 128, t, t + 0.56, true);
    o.frequency.exponentialRampToValueAtTime(34, t + 0.28);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.2 * (0.45 + 0.55 * s), t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34 + 0.1 * s);
    o.connect(g); g.connect(p);
    const n = this._noiseNode(t, t + 0.58, true);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.6;
    bp.frequency.setValueAtTime(1150, t);
    bp.frequency.exponentialRampToValueAtTime(340, t + 0.3);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4500;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.linearRampToValueAtTime(0.14 * (0.35 + 0.65 * s), t + 0.004);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.2 + 0.25 * s);
    n.connect(bp); bp.connect(lp); lp.connect(ng); ng.connect(p);
    const metal = [317, 487, 743, 1129]; const md = [0.16, 0.13, 0.1, 0.08]; const ma = [0.042, 0.032, 0.026, 0.02];
    for (let i = 0; i < metal.length; i++) {
      const mo = this._oscNode('triangle', metal[i], t, t + md[i] + 0.04, true);
      const mg = c.createGain();
      mg.gain.setValueAtTime(0.0001, t);
      mg.gain.linearRampToValueAtTime(ma[i] * s, t + 0.004);
      mg.gain.exponentialRampToValueAtTime(0.0001, t + md[i]);
      mo.connect(mg); mg.connect(p);
    }
    if (s > 0.5) {
      const n2 = this._noiseNode(t, t + 0.2, true);
      const b2 = c.createBiquadFilter(); b2.type = 'bandpass'; b2.frequency.value = 2800; b2.Q.value = 0.9;
      const g2 = c.createGain();
      g2.gain.setValueAtTime(0.0001, t);
      g2.gain.linearRampToValueAtTime(0.045 * s, t + 0.004);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      n2.connect(b2); b2.connect(g2); g2.connect(p);
    }
    if (s > 0.72) {
      const tw = [[0.04, 2450], [0.08, 3150], [0.13, 3850]];
      for (let i = 0; i < tw.length; i++) {
        const tt = t + tw[i][0];
        const to = this._oscNode('sine', tw[i][1], tt, tt + 0.25, true);
        const tg = c.createGain();
        tg.gain.setValueAtTime(0.0001, tt);
        tg.gain.linearRampToValueAtTime(0.014 * s, tt + 0.004);
        tg.gain.exponentialRampToValueAtTime(0.0001, tt + 0.22);
        to.connect(tg); tg.connect(p);
      }
    }
  }

  contractComplete() {
    if (!this._sfxReady('contractComplete', 300, 24)) return;
    const c = this._ctx; const t = c.currentTime + 0.015;
    this._duckMusic(0.55, 1.35);
    const plan = [[0, 74, 0.16], [0.125, 78, 0.15], [0.25, 81, 0.18], [0.41, 86, 0.5]];
    for (let i = 0; i < plan.length; i++) {
      this._pluckVoice(plan[i][1], t + plan[i][0], plan[i][2], 0.15, this._sfxBus, i % 2 ? 0.22 : -0.22, 1.05, true);
    }
    this._epNote(86, t + 0.42, 0.75, 0.095, this._sfxBus, 0.12, true);
    this._epNote(81, t + 0.42, 0.75, 0.065, this._sfxBus, -0.22, true);
    this._epNote(78, t + 0.42, 0.75, 0.055, this._sfxBus, 0.22, true);
    const b = this._oscNode('sine', mtof(93), t + 0.5, t + 1.42, true);
    const bg = c.createGain();
    bg.gain.setValueAtTime(0.0001, t + 0.5);
    bg.gain.linearRampToValueAtTime(0.022, t + 0.51);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 1.38);
    b.connect(bg); bg.connect(this._sfxBus);
  }

  wantedUp() {
    if (!this._sfxReady('wantedUp', 240, 18)) return;
    const c = this._ctx; const t = c.currentTime + 0.012;
    const seq = [62, 65, 68, 71, 74];
    for (let i = 0; i < seq.length; i++) {
      this._pluckVoice(seq[i], t + i * 0.085, 0.17, 0.108, this._sfxBus, i % 2 ? 0.3 : -0.3, 1.1, true);
    }
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t + 0.05);
    g.gain.linearRampToValueAtTime(0.045, t + 0.18);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.52);
    g.connect(this._sfxBus);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1600; lp.Q.value = 0.8; lp.connect(g);
    const o = this._oscNode('sawtooth', 430, t + 0.05, t + 0.56, true);
    o.frequency.exponentialRampToValueAtTime(920, t + 0.46);
    o.connect(lp);
    const bo = this._oscNode('sine', 108, t, t + 0.38, true);
    bo.frequency.exponentialRampToValueAtTime(48, t + 0.25);
    const bg = c.createGain();
    bg.gain.setValueAtTime(0.0001, t);
    bg.gain.linearRampToValueAtTime(0.13, t + 0.006);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    bo.connect(bg); bg.connect(this._sfxBus);
    this._duckMusic(0.82, 0.35);
  }

  evade() {
    if (!this._sfxReady('evade', 220, 22)) return;
    const c = this._ctx; const t = c.currentTime + 0.012;
    const seq = [81, 78, 74, 69]; const offs = [0, 0.11, 0.22, 0.36];
    for (let i = 0; i < seq.length; i++) {
      this._pluckVoice(seq[i], t + offs[i], 0.22, 0.104, this._sfxBus, i % 2 ? 0.25 : -0.25, 0.95, true);
    }
    this._epNote(62, t + 0.37, 0.8, 0.052, this._sfxBus, -0.15, true);
    this._epNote(66, t + 0.37, 0.8, 0.046, this._sfxBus, 0.15, true);
    this._epNote(69, t + 0.37, 0.8, 0.052, this._sfxBus, 0, true);
    const n = this._noiseNode(t, t + 0.55, true);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.8;
    bp.frequency.setValueAtTime(1500, t);
    bp.frequency.exponentialRampToValueAtTime(500, t + 0.45);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.linearRampToValueAtTime(0.025, t + 0.08);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    n.connect(bp); bp.connect(ng); ng.connect(this._sfxBus);
    this._duckMusic(0.8, 0.95);
  }

  bust() {
    if (!this._sfxReady('bust', 420, 16)) return;
    const c = this._ctx; const t = c.currentTime + 0.02;
    this._duckMusic(0.45, 2.0);
    const notes = [69, 68, 67, 66]; const starts = [0, 0.25, 0.5, 0.78]; const durs = [0.22, 0.22, 0.25, 0.95];
    for (let i = 0; i < notes.length; i++) {
      const st = t + starts[i]; const du = durs[i]; const f = mtof(notes[i]); const stop = st + du + 0.22;
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.2;
      lp.frequency.setValueAtTime(650, st);
      lp.frequency.linearRampToValueAtTime(1650, st + 0.06);
      lp.frequency.exponentialRampToValueAtTime(500, st + du);
      const g = c.createGain(); const peak = i === 3 ? 0.082 : 0.062;
      const hold = st + Math.max(0.1, du - 0.05);
      g.gain.setValueAtTime(0.0001, st);
      g.gain.linearRampToValueAtTime(peak, st + 0.035);
      g.gain.exponentialRampToValueAtTime(peak * 0.72, st + Math.min(0.12, du * 0.4));
      g.gain.setValueAtTime(peak * 0.72, hold);
      g.gain.exponentialRampToValueAtTime(0.0001, stop);
      g.connect(this._sfxBus); lp.connect(g);
      const o1 = this._oscNode('sawtooth', f, st, stop, true); o1.detune.value = -7; o1.connect(lp);
      const o2 = this._oscNode('sawtooth', f, st, stop, true); o2.detune.value = 7; o2.connect(lp);
      if (i === 3) {
        o1.frequency.exponentialRampToValueAtTime(mtof(62), st + du * 0.82);
        o2.frequency.exponentialRampToValueAtTime(mtof(62), st + du * 0.82);
        const lfo = c.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 5.2;
        this._trackSfx(lfo);
        const lg = c.createGain(); lg.gain.value = 13;
        lfo.connect(lg); lg.connect(o1.detune); lg.connect(o2.detune);
        lfo.start(st + 0.08); lfo.stop(stop);
      }
    }
    const bo = this._oscNode('sine', 98, t, t + 0.42, true);
    bo.frequency.exponentialRampToValueAtTime(36, t + 0.28);
    const bg = c.createGain();
    bg.gain.setValueAtTime(0.0001, t);
    bg.gain.linearRampToValueAtTime(0.14, t + 0.006);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
    bo.connect(bg); bg.connect(this._sfxBus);
  }

  restart() {
    this._intensity = 0;
    this._step = 0;
    this._paused = false;
    this._telemetry = { speed: 0, maxSpeed: 60, boosting: false, surface: 'road', wanted: 0, sirenDistance: null };
    this._sirenDist = null;
    this._gates.clear();
    this._lastUpdate = 0;
    this._wantStart = true;
    const c = this._ctx;
    if (!c) return;
    this._stopSchedulerTimer();
    this._applyIntensity(c.currentTime, 0.18);
    if (this._musicDuck) {
      const p = this._musicDuck.gain; const now = c.currentTime;
      this._hold(p, now); p.linearRampToValueAtTime(1, now + 0.12);
    }
    this._updateSilenceState();
    if (!this._hidden && c.state === 'running') this._restartSfx();
    if (c.state === 'running') this._tickContinuous(c.currentTime);
  }

  // ---------------------------------------------------------------- internal lifecycle

  _musicGainTarget() { return this._musicEnabled ? this._musicVol * 1.1 : 0; }
  _sfxGainTarget() { return this._sfxEnabled ? this._sfxVol * 1.3 : 0; }

  _kickContext() {
    const c = this._ctx;
    if (!c) return;
    if (this._paused || this._hidden) return;
    if (c.state === 'running') { this._handleContextRunning(); return; }
    if (c.state === 'closed') return;
    let p = null;
    try { p = c.resume(); } catch (err) { p = null; }
    if (p && typeof p.then === 'function') {
      const self = this;
      p.then(function () { self._handleContextRunning(); }).catch(function () {});
    }
  }

  _handleContextRunning() {
    const c = this._ctx;
    if (!c || c.state !== 'running') return;
    if (!this._wantStart || this._paused || this._hidden) return;
    if (this._timerId !== null) return;
    this._nextStepTime = c.currentTime + 0.06;
    this._contLast = c.currentTime;
    const self = this;
    this._timerId = setInterval(function () { self._schedulerTick(); }, TICK_MS);
    this._schedulerTick();
  }

  _stopSchedulerTimer() {
    if (this._timerId !== null) { clearInterval(this._timerId); this._timerId = null; }
  }

  _handleContextStateChange() {
    const c = this._ctx;
    if (!c) return;
    if (c.state === 'running') { this._handleContextRunning(); return; }
    this._stopSchedulerTimer();
    if (c.state !== 'closed' && this._wantStart && !this._paused && !this._hidden) {
      const self = this;
      setTimeout(function () {
        if (self._ctx && self._ctx.state !== 'running' && self._ctx.state !== 'closed' && !self._paused && !self._hidden) self._kickContext();
      }, 40);
    }
  }

  _handleVisibility() {
    if (typeof document === 'undefined' || !document) return;
    const hidden = !!document.hidden;
    if (hidden === this._hidden) return;
    this._hidden = hidden;
    this._updateSilenceState();
  }

  _updateSilenceState() {
    const c = this._ctx;
    if (!c) return;
    const silence = this._paused || this._hidden;
    this._pauseToken++;
    const token = this._pauseToken;
    this._stopSchedulerTimer();
    if (silence) {
      this._silenced = true;
      this._fadeMaster(0, 0.07);
      const self = this;
      setTimeout(function () {
        if (token !== self._pauseToken || !self._silenced) return;
        const cc = self._ctx;
        if (!cc || cc.state !== 'running') return;
        try {
          const p = cc.suspend();
          if (p && typeof p.catch === 'function') p.catch(function () {});
        } catch (err) {}
      }, 170);
    } else {
      this._silenced = false;
      this._fadeMaster(MASTER_LEVEL, 0.07);
      this._kickContext();
    }
  }

  _fadeMaster(level, seconds) {
    const c = this._ctx;
    if (!c || !this._master) return;
    const now = c.currentTime; const p = this._master.gain;
    if (c.state !== 'running') { p.value = level; return; }
    this._hold(p, now);
    p.linearRampToValueAtTime(level, now + Math.max(0.01, seconds));
  }

  _glideBus(param, value, tc) {
    const c = this._ctx;
    if (!c) return;
    const now = c.currentTime;
    if (c.state !== 'running') {
      try { param.cancelScheduledValues(now); } catch (err) {}
      param.value = value;
      return;
    }
    this._hold(param, now);
    param.setTargetAtTime(value, now, tc);
  }

  _hold(param, now) {
    try {
      if (typeof param.cancelAndHoldAtTime === 'function') { param.cancelAndHoldAtTime(now); return; }
    } catch (err) {}
    try {
      const v = param.value;
      param.cancelScheduledValues(now);
      param.setValueAtTime(v, now);
    } catch (err) {}
  }

  _applyIntensity(now, seconds) {
    const c = this._ctx;
    if (!c || !this._layerChase) return;
    const chase = this._intensity >= 1 ? 1 : 0;
    const heat = this._intensity >= 2 ? 1 : 0;
    const pf = this._intensity >= 2 ? 2300 : (this._intensity >= 1 ? 1800 : 1450);
    if (c.state !== 'running') {
      this._layerChase.gain.value = chase;
      this._layerHeat.gain.value = heat;
      this._padFilter.frequency.value = pf;
      return;
    }
    this._hold(this._layerChase.gain, now);
    this._layerChase.gain.linearRampToValueAtTime(chase, now + seconds);
    this._hold(this._layerHeat.gain, now);
    this._layerHeat.gain.linearRampToValueAtTime(heat, now + seconds);
    this._padFilter.frequency.setTargetAtTime(pf, now, 0.2);
  }

  _duckMusic(factor, holdSec) {
    const c = this._ctx;
    if (!c || !this._musicDuck) return;
    if (c.state !== 'running') return;
    const now = c.currentTime; const p = this._musicDuck.gain;
    this._hold(p, now);
    p.linearRampToValueAtTime(factor, now + 0.05);
    p.setValueAtTime(factor, now + 0.05 + Math.max(0.05, holdSec));
    p.linearRampToValueAtTime(1, now + 0.05 + Math.max(0.05, holdSec) + 0.25);
  }

  // ---------------------------------------------------------------- graph / buffers

  _makeNoiseBuffer() {
    const c = this._ctx; const sr = c.sampleRate || 44100; const len = Math.max(1024, Math.floor(sr * 2));
    const buf = c.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    let seed = 0x51f15e;
    for (let i = 0; i < len; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      data[i] = (seed / 2147483648) - 1;
    }
    return buf;
  }

  _makeSoftCurve() {
    const n = 2048; const curve = new Float32Array(n); const k = 1.3;
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 2 - 1;
      curve[i] = Math.tanh(x * k) / k;
    }
    return curve;
  }

  _buildGraph() {
    const c = this._ctx;
    this._noiseBuffer = this._makeNoiseBuffer();
    this._comp = c.createDynamicsCompressor();
    this._comp.threshold.value = -12;
    this._comp.knee.value = 18;
    this._comp.ratio.value = 3;
    this._comp.attack.value = 0.005;
    this._comp.release.value = 0.22;
    this._safety = c.createWaveShaper();
    this._safety.curve = this._makeSoftCurve();
    this._safety.oversample = '2x';
    this._master = c.createGain(); this._master.gain.value = MASTER_LEVEL;
    this._mix = c.createGain(); this._mix.gain.value = 0.92;
    this._mix.connect(this._comp);
    this._comp.connect(this._safety);
    this._safety.connect(this._master);
    this._master.connect(c.destination);

    this._musicBus = c.createGain();
    this._musicDuck = c.createGain(); this._musicDuck.gain.value = 1;
    this._musicBus.connect(this._musicDuck); this._musicDuck.connect(this._mix);
    this._layerBase = c.createGain(); this._layerBase.gain.value = 1; this._layerBase.connect(this._musicBus);
    this._layerChase = c.createGain(); this._layerChase.gain.value = 0; this._layerChase.connect(this._musicBus);
    this._layerHeat = c.createGain(); this._layerHeat.gain.value = 0; this._layerHeat.connect(this._musicBus);
    this._musicBus.gain.value = this._musicGainTarget();

    this._padBus = c.createGain(); this._padBus.gain.value = 1;
    this._padFilter = c.createBiquadFilter(); this._padFilter.type = 'lowpass';
    this._padFilter.frequency.value = 1450; this._padFilter.Q.value = 0.5;
    this._padBus.connect(this._padFilter); this._padFilter.connect(this._layerBase);
    this._padLfo = c.createOscillator(); this._padLfo.type = 'sine'; this._padLfo.frequency.value = 0.07;
    this._padLfoGain = c.createGain(); this._padLfoGain.gain.value = 210;
    this._padLfo.connect(this._padLfoGain); this._padLfoGain.connect(this._padFilter.frequency);
    this._padLfo.start();

    this._sfxBus = c.createGain(); this._sfxBus.gain.value = this._sfxGainTarget();
    this._sfxBus.connect(this._mix);

    this._buildContinuous();

    if (typeof document !== 'undefined' && document && typeof document.addEventListener === 'function') {
      this._hidden = !!document.hidden;
      const self = this;
      this._onVisibility = function () { self._handleVisibility(); };
      document.addEventListener('visibilitychange', this._onVisibility);
    }
    this._master.gain.value = (this._paused || this._hidden) ? 0 : MASTER_LEVEL;
    this._silenced = !!(this._paused || this._hidden);
    if (this._intensity !== 0) this._applyIntensity(c.currentTime, 0.01);

    const self = this;
    this._onStateChange = function () { self._handleContextStateChange(); };
    c.addEventListener('statechange', this._onStateChange);
    this._contLast = c.currentTime;
  }

  _buildContinuous() {
    const c = this._ctx; const sb = this._sfxBus;
    const makeLoop = () => {
      const s = c.createBufferSource();
      s.buffer = this._noiseBuffer; s.loop = true;
      return s;
    };

    // speed wind — low-passed noise
    this._windSrc = makeLoop();
    this._windLP = c.createBiquadFilter(); this._windLP.type = 'lowpass'; this._windLP.frequency.value = 420; this._windLP.Q.value = 0.5;
    this._windGain = c.createGain(); this._windGain.gain.value = 0;
    this._windSrc.connect(this._windLP); this._windLP.connect(this._windGain); this._windGain.connect(sb);

    // airy band
    this._airSrc = makeLoop();
    this._airBP = c.createBiquadFilter(); this._airBP.type = 'bandpass'; this._airBP.frequency.value = 820; this._airBP.Q.value = 0.9;
    this._airGain = c.createGain(); this._airGain.gain.value = 0;
    this._airSrc.connect(this._airBP); this._airBP.connect(this._airGain); this._airGain.connect(sb);

    // tyre roll — duller on sand / dirt
    this._rollSrc = makeLoop();
    this._rollBP = c.createBiquadFilter(); this._rollBP.type = 'bandpass'; this._rollBP.frequency.value = 230; this._rollBP.Q.value = 0.6;
    this._rollLP = c.createBiquadFilter(); this._rollLP.type = 'lowpass'; this._rollLP.frequency.value = 800; this._rollLP.Q.value = 0.4;
    this._rollGain = c.createGain(); this._rollGain.gain.value = 0;
    this._rollSrc.connect(this._rollBP); this._rollBP.connect(this._rollLP); this._rollLP.connect(this._rollGain); this._rollGain.connect(sb);

    // chain whirr — pitched buzz, low in the mix
    this._chainOsc = c.createOscillator(); this._chainOsc.type = 'sawtooth'; this._chainOsc.frequency.value = 34;
    this._chainBP = c.createBiquadFilter(); this._chainBP.type = 'bandpass'; this._chainBP.frequency.value = 650; this._chainBP.Q.value = 3.0;
    this._chainGain = c.createGain(); this._chainGain.gain.value = 0;
    this._chainOsc.connect(this._chainBP); this._chainBP.connect(this._chainGain); this._chainGain.connect(sb);

    // boost rush
    this._boostSrc = makeLoop();
    this._boostBP = c.createBiquadFilter(); this._boostBP.type = 'bandpass'; this._boostBP.frequency.value = 650; this._boostBP.Q.value = 0.7;
    this._boostLP = c.createBiquadFilter(); this._boostLP.type = 'lowpass'; this._boostLP.frequency.value = 2800;
    this._boostGain = c.createGain(); this._boostGain.gain.value = 0;
    this._boostSrc.connect(this._boostBP); this._boostBP.connect(this._boostLP); this._boostLP.connect(this._boostGain); this._boostGain.connect(sb);

    // siren wail
    this._sirenOsc = c.createOscillator(); this._sirenOsc.type = 'sawtooth'; this._sirenOsc.frequency.value = 780;
    this._sirenLfo = c.createOscillator(); this._sirenLfo.type = 'triangle'; this._sirenLfo.frequency.value = 0.55;
    this._sirenLfoGain = c.createGain(); this._sirenLfoGain.gain.value = 180;
    this._sirenLfo.connect(this._sirenLfoGain); this._sirenLfoGain.connect(this._sirenOsc.frequency);
    this._sirenBP = c.createBiquadFilter(); this._sirenBP.type = 'bandpass'; this._sirenBP.frequency.value = 1050; this._sirenBP.Q.value = 1.0;
    this._sirenLP = c.createBiquadFilter(); this._sirenLP.type = 'lowpass'; this._sirenLP.frequency.value = 1800;
    this._sirenGain = c.createGain(); this._sirenGain.gain.value = 0;
    this._sirenOsc.connect(this._sirenBP); this._sirenBP.connect(this._sirenLP); this._sirenLP.connect(this._sirenGain); this._sirenGain.connect(sb);

    try {
      this._windSrc.start(0); this._airSrc.start(0); this._rollSrc.start(0); this._chainOsc.start(0);
      this._boostSrc.start(0); this._sirenOsc.start(0); this._sirenLfo.start(0);
    } catch (err) {}
  }

  _tickContinuous(now) {
    const c = this._ctx;
    if (!c || c.state !== 'running' || !this._windGain) return;
    if (this._paused || this._hidden) return;
    let dt = now - this._contLast;
    if (!(dt > 0.001)) return;
    this._contLast = now;
    if (dt > 0.25) dt = 0.25;
    const te = this._telemetry; const cc = this._cont;
    let speed = Number(te.speed); if (!isFinite(speed) || speed < 0) speed = 0;
    let maxSpeed = Number(te.maxSpeed); if (!isFinite(maxSpeed) || maxSpeed <= 0) maxSpeed = 50;
    const sr = Math.max(0, Math.min(1, speed / maxSpeed));
    const boost = !!te.boosting;
    const surf = String(te.surface || '').toLowerCase();
    const dull = Math.max(surf.indexOf('sand') >= 0 ? 1 : 0, (surf.indexOf('grass') >= 0 || surf.indexOf('dirt') >= 0) ? 0.55 : 0);
    const moving = sr > 0.015;
    let wanted = te.wanted; let wl = 0;
    if (typeof wanted === 'number') wl = isFinite(wanted) ? Math.max(0, wanted) : 0;
    else if (Array.isArray(wanted)) wl = wanted.length;
    else if (wanted) wl = 1;
    let ds = te.sirenDistance;
    if (typeof ds === 'string' && ds.length) ds = Number(ds);
    if (wl > 0 && typeof ds === 'number' && isFinite(ds)) this._sirenDist = Math.max(0, ds);
    else if (wl <= 0 || ds === null) this._sirenDist = null;
    let proxT = 0;
    if (wl > 0 && this._sirenDist !== null) proxT = clamp01(1 - this._sirenDist / SIREN_RANGE);
    const sirenT = wl > 0 ? Math.pow(proxT, 0.85) * (0.06 + 0.007 * Math.min(wl, 5)) : 0;
    const k = 1 - Math.exp(-dt / 0.11);
    const k2 = 1 - Math.exp(-dt / 0.16);
    const tw = moving ? (0.006 + sr * sr * 0.075) : 0;
    const ta = moving ? (sr * sr * 0.035) : 0;
    const tr = moving ? (sr * 0.052 * (1 - 0.38 * dull)) : 0;
    const tc = moving ? (sr * 0.022 * (1 - 0.6 * dull)) : 0;
    const tb = boost ? 0.105 : 0;
    cc.wind += (tw - cc.wind) * k;
    cc.air += (ta - cc.air) * k;
    cc.roll += (tr - cc.roll) * k;
    cc.chain += (tc - cc.chain) * k;
    cc.boost += (tb - cc.boost) * k;
    cc.siren += (sirenT - cc.siren) * k2;
    cc.sr += (sr - cc.sr) * k2;
    cc.bst += ((boost ? 1 : 0) - cc.bst) * k2;
    cc.prox += (proxT - cc.prox) * k2;
    this._windGain.gain.value = cc.wind;
    this._airGain.gain.value = cc.air;
    this._rollGain.gain.value = cc.roll;
    this._chainGain.gain.value = cc.chain;
    this._boostGain.gain.value = cc.boost;
    this._sirenGain.gain.value = cc.siren;
    this._windLP.frequency.value = 420 + cc.sr * 900 + cc.bst * 320;
    this._airBP.frequency.value = 820 + cc.sr * 800 + cc.bst * 250;
    this._rollBP.frequency.value = (175 + cc.sr * 125) * (1 - 0.25 * dull);
    this._rollLP.frequency.value = (800 + cc.sr * 420) * (1 - 0.55 * dull);
    this._chainOsc.frequency.value = 32 + cc.sr * 36;
    this._chainBP.frequency.value = (560 + cc.sr * 480) * (1 - 0.3 * dull);
    this._boostBP.frequency.value = 600 + cc.sr * 500;
    this._sirenBP.frequency.value = 850 + cc.prox * 700;
    this._sirenLP.frequency.value = 1400 + cc.prox * 1700;
  }

  // ---------------------------------------------------------------- sequencer

  _schedulerTick() {
    const c = this._ctx;
    if (!c || c.state !== 'running') return;
    if (!this._wantStart || this._paused || this._hidden) { this._stopSchedulerTimer(); return; }
    const now = c.currentTime;
    if (this._nextStepTime < now - 0.2) this._nextStepTime = now + 0.05;
    let guard = 0;
    while (this._nextStepTime < now + LOOKAHEAD && guard < 8) {
      const at = Math.max(this._nextStepTime, now + 0.005);
      try { this._scheduleStep(this._step, at); }
      catch (err) {
        this._lastError = String((err && err.stack) || err);
        if (!this._warnedSchedulerError && typeof console !== 'undefined' && console.warn) {
          this._warnedSchedulerError = true;
          console.warn('PelicanAudio scheduler error', err);
        }
      }
      this._step = (this._step + 1) % LOOP_STEPS;
      this._nextStepTime += STEP_DUR;
      guard++;
    }
    try { this._tickContinuous(now); }
    catch (err) { this._lastError = String((err && err.stack) || err); }
  }

  _scheduleStep(step, when) {
    const bar = Math.floor(step / BAR_STEPS);
    const s = step % BAR_STEPS;
    const sec = bar < 8 ? 0 : (bar < 16 ? 1 : (bar < 24 ? 2 : 3));
    const barInSec = bar % 8;
    const chord = CHORDS[SONG_BARS[bar]];
    const level = this._intensity;
    const chase = level >= 1;
    const hot = level >= 2;
    const sw = (s & 1) ? STEP_DUR * 0.07 : 0;
    const t = when + sw;
    const base = this._layerBase; const chaseL = this._layerChase; const heatL = this._layerHeat;
    const barDur = BAR_STEPS * STEP_DUR;

    // ---- pad + cymbal + riser
    if (s === 0) {
      this._playPad(chord, when, barDur, sec);
      if (bar === 0 || bar === 16 || bar === 24) this._dcymbal(when, 0.8, base, 1.25);
      else if (bar === 8) this._dcymbal(when, 0.55, base, 1.0);
      if (chase && (bar === 0 || bar === 8 || bar === 16 || bar === 24)) this._dcymbal(when, 0.65, chaseL, 1.05);
      if (hot && barInSec === 0) this._dcymbal(when, 0.85, heatL, 1.1);
    }
    if (hot && barInSec === 7 && s === 12) this._driser(when, 4 * STEP_DUR, heatL, 0.85);

    // ---- BASE: bass, lead, electric piano comping
    const bp = BASS_PATTERNS[sec];
    for (let i = 0; i < bp.length; i++) {
      const e = bp[i];
      if (e[0] === s) this._playBass(chord.bass + e[1], t, e[2] * STEP_DUR, e[3], base);
    }
    const melody = MELODIES[sec][barInSec];
    const secVel = sec === 2 ? 0.9 : (sec === 1 ? 0.97 : (sec === 3 ? 1.02 : 1.0));
    for (let i = 0; i < melody.length; i++) {
      const n = melody[i];
      if (n.s !== s) continue;
      const acc = (n.s % 4 === 0) ? 1 : ((n.s % 2 === 0) ? 0.88 : 0.8);
      this._playLead(n.m, t, n.l * STEP_DUR * 0.9, secVel * acc, sec);
    }
    const comp = [chord.pad[1], chord.pad[2], chord.pad[3]];
    if (sec === 2) {
      if (s === 0 || s === 6 || s === 11) this._playEpChord(comp, t, s === 11 ? 0.28 : 0.42, s === 0 ? 0.6 : 0.52, base);
    } else if (sec === 1) {
      if (s === 2 || s === 7 || s === 10) this._playEpChord(comp, t, s === 7 ? 0.18 : 0.26, 0.62, base);
    } else {
      if (s === 2 || s === 10) this._playEpChord(comp, t, 0.3, 0.68, base);
      else if (s === 14 && (barInSec & 1)) this._playEpChord([chord.pad[2], chord.pad[3]], t, 0.16, 0.52, base);
    }

    // ---- BASE: drums and Latin percussion
    const shv = (s % 4 === 0 ? 0.9 : 0.58) * (sec === 2 ? 0.82 : 1);
    if ((s & 1) === 0) this._dshaker(t, shv, base);
    const kv = KICK_BASE[s];
    if (kv !== undefined && !(sec === 2 && s === 14)) this._dkick(t, kv * (sec === 2 ? 0.86 : 1), base);
    if (s === 4 || s === 12) this._drim(t, (s === 12 ? 0.95 : 1) * (sec === 2 ? 0.82 : 1), base);
    if (s === 7 && (barInSec & 1) && sec !== 2) this._drim(t, 0.18, base);
    let cg;
    if (sec === 2) cg = (barInSec & 1) ? CONGA_B_ODD : CONGA_B_EVEN;
    else cg = (barInSec & 1) ? CONGA_A_ODD : CONGA_A_EVEN;
    for (let i = 0; i < cg.length; i++) {
      const h = cg[i];
      if (h[0] === s) this._dconga(t, h[2], base, h[1] === 1);
    }

    // ---- CHASE layer (intensity 1+)
    if (chase) {
      if (s === 4 || s === 12) {
        this._dsnare(t, s === 12 ? 0.95 : 0.85, chaseL);
        this._dkick(t, 0.78, chaseL);
      }
      if (s === 7 || s === 15) this._dsnare(t, 0.18, chaseL);
      this._dhat(t, s % 4 === 0 ? 0.8 : (s % 2 === 0 ? 0.58 : 0.36), chaseL, false);
      if (s & 1) this._dshaker(t, 0.36, chaseL);
      if (s === 2 || s === 6 || s === 10 || s === 14) this._dhat(t, 0.7, chaseL, true);
      if ((s & 1) === 0) this._playBass(chord.bass + 12, t, STEP_DUR * 0.78, 0.5, chaseL);
      const ap = ARP_PATTERNS[(barInSec + bar) & 1];
      const arpVel = (s % 4 === 0 ? 1 : (s % 2 === 0 ? 0.7 : 0.52)) * (sec === 2 ? 0.85 : 1);
      this._playArp(chord.arp[ap[s]], t, arpVel, chaseL, s, false);
      const cg2 = (barInSec & 1) ? CONGA_CHASE_ODD : CONGA_CHASE_EVEN;
      for (let i = 0; i < cg2.length; i++) {
        const h = cg2[i];
        if (h[0] === s) this._dconga(t, h[2] * 0.8, chaseL, h[1] === 1);
      }
      if (barInSec % 4 === 3) {
        if (s === 13) this._dtom(t, 178, 0.65, chaseL);
        else if (s === 14) this._dtom(t, 146, 0.8, chaseL);
        else if (s === 15) { this._dtom(t, 112, 0.95, chaseL); this._dsnare(t, 0.3, chaseL); }
      }
    }

    // ---- HEAT layer (intensity 2)
    if (hot) {
      if (s === 4 || s === 12) this._dsnare(t, 0.5, heatL);
      if (s === 3 || s === 7 || s === 11 || s === 15) this._dsnare(t, 0.16, heatL);
      if ((s & 1) === 0) {
        const idx = HEAT_ARP_PATTERN[s >> 1];
        this._playArp(chord.arp[idx], t, 0.62, heatL, s + 2, true);
      }
      let stabs;
      if (sec === 2) stabs = (barInSec & 1) ? [11, 14] : [6];
      else if (sec === 1) stabs = (barInSec & 1) ? [2, 10, 14] : [3, 6, 11];
      else stabs = (barInSec & 1) ? [2, 10, 14] : [6, 11];
      if (stabs.indexOf(s) !== -1) {
        this._stab([chord.pad[1], chord.pad[2], chord.pad[3], chord.pad[4]], t, 1.4 * STEP_DUR, s === 14 ? 0.72 : 0.86, heatL);
      }
      if (barInSec === 7 && s >= 14) this._dsnare(t, s === 14 ? 0.2 : 0.32, heatL);
    }
  }

  // ---------------------------------------------------------------- music voices

  _makePan(pan) {
    const c = this._ctx;
    const v = Math.max(-1, Math.min(1, Number(pan) || 0));
    if (typeof c.createStereoPanner === 'function') {
      const p = c.createStereoPanner(); p.pan.value = v; return p;
    }
    return c.createGain();
  }

  _oscNode(type, freq, when, stopAt, sfx) {
    const c = this._ctx;
    const o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, when);
    if (sfx) this._trackSfx(o);
    o.start(when);
    o.stop(Math.max(when + 0.02, stopAt));
    return o;
  }

  _noiseNode(when, stopAt, sfx) {
    const c = this._ctx;
    const s = c.createBufferSource();
    s.buffer = this._noiseBuffer; s.loop = true;
    if (sfx) this._trackSfx(s);
    s.start(when);
    s.stop(Math.max(when + 0.02, stopAt));
    return s;
  }

  _trackSfx(src) {
    this._activeSfxVoices++;
    let done = false;
    const self = this;
    const dec = function () {
      if (done) return;
      done = true;
      self._activeSfxVoices = Math.max(0, self._activeSfxVoices - 1);
    };
    try { src.addEventListener('ended', dec, { once: true }); } catch (err) {}
  }

  _sfxReady(name, minGapMs, voiceCost) {
    const c = this._ctx;
    if (!c || c.state !== 'running') return false;
    if (!this._sfxEnabled || this._sfxVol <= 0 || this._paused || this._hidden) return false;
    if (this._activeSfxVoices + (voiceCost || 1) > MAX_SFX_VOICES) return false;
    if (minGapMs > 0) {
      const now = wallNow();
      const last = this._gates.get(name);
      if (last !== undefined && now - last < minGapMs) return false;
      this._gates.set(name, now);
    }
    return true;
  }

  _playPad(chord, when, barDur, sec) {
    const c = this._ctx;
    const notes = chord.pad; const n = notes.length;
    const rel = when + barDur - 0.18; const end = when + barDur + 0.72; const stop = end + 0.06;
    const level = sec === 2 ? 0.034 : 0.031;
    for (let i = 0; i < n; i++) {
      const f = mtof(notes[i]);
      const p = this._makePan((i % 2 ? 1 : -1) * (0.12 + 0.04 * i)); p.connect(this._padBus);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(level, when + 0.42);
      g.gain.setValueAtTime(level, rel);
      g.gain.exponentialRampToValueAtTime(0.0001, end);
      g.connect(p);
      const o1 = this._oscNode('sawtooth', f, when, stop, false); o1.detune.value = i % 2 ? 5 : -5; o1.connect(g);
      const o2 = this._oscNode('triangle', f, when, stop, false); o2.detune.value = i % 2 ? -4 : 4; o2.connect(g);
    }
  }

  _playBass(midi, when, durSec, vel, dest) {
    const c = this._ctx; const f = mtof(midi);
    const d = Math.max(0.12, durSec); const stop = when + d + 0.16;
    const out = c.createGain(); out.gain.value = 1; out.connect(dest);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.1;
    lp.frequency.setValueAtTime(460 + 420 * vel, when);
    lp.frequency.exponentialRampToValueAtTime(210, when + Math.min(0.22, d));
    lp.connect(out);
    const env = c.createGain();
    const peak = 0.19 * vel + 0.02; const sus = Math.max(peak * 0.55, 0.001);
    const hold = when + Math.max(0.1, d - 0.025);
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(peak, when + 0.007);
    env.gain.exponentialRampToValueAtTime(sus, when + 0.065);
    env.gain.setValueAtTime(sus, hold);
    env.gain.exponentialRampToValueAtTime(0.0001, stop);
    env.connect(lp);
    const o1 = this._oscNode('triangle', f, when, stop, false); o1.connect(env);
    const sg = c.createGain(); sg.gain.value = 0.34; sg.connect(env);
    const o2 = this._oscNode('sawtooth', f, when, stop, false); o2.detune.value = 5; o2.connect(sg);
  }

  _playLead(midi, when, durSec, vel, sec) {
    const pan = ((midi % 5) - 2) * 0.055;
    this._pluckVoice(midi, when, durSec, 0.118 * vel, this._layerBase, pan, 0.85, false);
    this._epNote(midi, when + 0.004, durSec * 1.03, (sec === 2 ? 0.082 : 0.058) * vel, this._layerBase, -pan * 1.2, false);
  }

  _pluckVoice(midi, when, durSec, peak, dest, pan, bright, sfx) {
    const c = this._ctx; const f = mtof(midi);
    const d = Math.max(0.09, durSec);
    const end = when + d + 0.14; const stop = end + 0.05;
    const p = this._makePan(pan); p.connect(dest);
    const b = Math.max(0.2, Math.min(1.4, bright));
    const g1 = c.createGain();
    g1.gain.setValueAtTime(0.0001, when);
    g1.gain.linearRampToValueAtTime(peak, when + 0.004);
    g1.gain.exponentialRampToValueAtTime(Math.max(peak * 0.34, 0.001), when + 0.075);
    g1.gain.exponentialRampToValueAtTime(0.0001, end);
    g1.connect(p);
    const o1 = this._oscNode('triangle', f, when, stop, sfx); o1.connect(g1);
    const e2 = when + 0.028 + 0.075 * b;
    const g2 = c.createGain();
    g2.gain.setValueAtTime(0.0001, when);
    g2.gain.linearRampToValueAtTime(peak * 0.26 * b, when + 0.003);
    g2.gain.exponentialRampToValueAtTime(0.0001, e2);
    g2.connect(p);
    const o2 = this._oscNode('sine', f * 2, when, e2 + 0.03, sfx); o2.connect(g2);
    if (b > 0.55) {
      const e3 = when + 0.05;
      const g3 = c.createGain();
      g3.gain.setValueAtTime(0.0001, when);
      g3.gain.linearRampToValueAtTime(peak * 0.09 * b, when + 0.002);
      g3.gain.exponentialRampToValueAtTime(0.0001, e3);
      g3.connect(p);
      const o3 = this._oscNode('sine', f * 3, when, e3 + 0.03, sfx); o3.connect(g3);
    }
  }

  _epNote(midi, when, durSec, peak, dest, pan, sfx) {
    const c = this._ctx; const f = mtof(midi); const d = Math.max(0.1, durSec);
    const end = when + d + 0.18; const stop = end + 0.05;
    const p = this._makePan(pan); p.connect(dest);
    const g1 = c.createGain(); const sus = Math.max(peak * 0.44, 0.001);
    g1.gain.setValueAtTime(0.0001, when);
    g1.gain.linearRampToValueAtTime(peak, when + 0.007);
    g1.gain.exponentialRampToValueAtTime(sus, when + 0.17);
    g1.gain.setValueAtTime(sus, when + Math.max(0.18, d));
    g1.gain.exponentialRampToValueAtTime(0.0001, end);
    g1.connect(p);
    const o1 = this._oscNode('sine', f, when, stop, sfx); o1.connect(g1);
    const e2 = when + 0.24;
    const g2 = c.createGain();
    g2.gain.setValueAtTime(0.0001, when);
    g2.gain.linearRampToValueAtTime(peak * 0.24, when + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0001, e2);
    g2.connect(p);
    const o2 = this._oscNode('sine', f * 2, when, e2 + 0.03, sfx); o2.connect(g2);
    const e3 = when + 0.06;
    const g3 = c.createGain();
    g3.gain.setValueAtTime(0.0001, when);
    g3.gain.linearRampToValueAtTime(peak * 0.09, when + 0.002);
    g3.gain.exponentialRampToValueAtTime(0.0001, e3);
    g3.connect(p);
    const o3 = this._oscNode('sine', f * 3, when, e3 + 0.03, sfx); o3.connect(g3);
  }

  _playEpChord(notes, when, durSec, vel, dest) {
    for (let i = 0; i < notes.length; i++) {
      this._epNote(notes[i], when + i * 0.006, durSec, 0.068 * vel, dest, (i - (notes.length - 1) / 2) * 0.22, false);
    }
  }

  _playArp(midi, when, vel, dest, s, soft) {
    const pan = (s % 4 < 2) ? (soft ? 0.26 : -0.32) : (soft ? -0.26 : 0.32);
    this._pluckVoice(midi, when, 0.13, (soft ? 0.03 : 0.045) * vel, dest, pan, soft ? 0.45 : 0.5, false);
  }

  _stab(notes, when, durSec, vel, dest) {
    const c = this._ctx; const d = Math.max(0.13, durSec); const stop = when + d + 0.22;
    for (let i = 0; i < notes.length; i++) {
      const f = mtof(notes[i]);
      const p = this._makePan((i - (notes.length - 1) / 2) * 0.24); p.connect(dest);
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.9;
      lp.frequency.setValueAtTime(650, when);
      lp.frequency.linearRampToValueAtTime(2100, when + 0.05);
      lp.frequency.exponentialRampToValueAtTime(850, when + d + 0.05);
      const g = c.createGain(); const peak = 0.034 * vel;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(peak, when + 0.028);
      g.gain.exponentialRampToValueAtTime(0.0001, stop);
      g.connect(lp); lp.connect(p);
      const o1 = this._oscNode('sawtooth', f, when, stop, false); o1.detune.value = -7; o1.connect(g);
      const o2 = this._oscNode('sawtooth', f, when, stop, false); o2.detune.value = 7; o2.connect(g);
    }
  }

  // ---------------------------------------------------------------- drum voices

  _dkick(when, vel, dest) {
    const c = this._ctx; const v = Math.max(0.01, vel);
    const o = this._oscNode('sine', 142, when, when + 0.3, false);
    o.frequency.exponentialRampToValueAtTime(44, when + 0.13);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(0.27 * v, when + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.27);
    o.connect(g); g.connect(dest);
    const n = this._noiseNode(when, when + 0.04, false);
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, when);
    ng.gain.linearRampToValueAtTime(0.03 * v, when + 0.002);
    ng.gain.exponentialRampToValueAtTime(0.0001, when + 0.022);
    n.connect(hp); hp.connect(ng); ng.connect(dest);
  }

  _dsnare(when, vel, dest) {
    const c = this._ctx; const v = Math.max(0.01, vel);
    const n = this._noiseNode(when, when + 0.23, false);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.7;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6500;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, when);
    ng.gain.linearRampToValueAtTime(0.085 * v, when + 0.003);
    ng.gain.exponentialRampToValueAtTime(0.0001, when + 0.19);
    n.connect(bp); bp.connect(lp); lp.connect(ng); ng.connect(dest);
    const o = this._oscNode('triangle', 190, when, when + 0.14, false);
    o.frequency.exponentialRampToValueAtTime(130, when + 0.08);
    const og = c.createGain();
    og.gain.setValueAtTime(0.0001, when);
    og.gain.linearRampToValueAtTime(0.065 * v, when + 0.004);
    og.gain.exponentialRampToValueAtTime(0.0001, when + 0.12);
    o.connect(og); og.connect(dest);
  }

  _drim(when, vel, dest) {
    const c = this._ctx; const v = Math.max(0.01, vel);
    const n = this._noiseNode(when, when + 0.1, false);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 1.3;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, when);
    ng.gain.linearRampToValueAtTime(0.04 * v, when + 0.002);
    ng.gain.exponentialRampToValueAtTime(0.0001, when + 0.075);
    n.connect(bp); bp.connect(ng); ng.connect(dest);
    const o = this._oscNode('sine', 520, when, when + 0.09, false);
    o.frequency.exponentialRampToValueAtTime(390, when + 0.05);
    const og = c.createGain();
    og.gain.setValueAtTime(0.0001, when);
    og.gain.linearRampToValueAtTime(0.028 * v, when + 0.003);
    og.gain.exponentialRampToValueAtTime(0.0001, when + 0.065);
    o.connect(og); og.connect(dest);
  }

  _dhat(when, vel, dest, open) {
    const c = this._ctx; const v = Math.max(0.01, vel); const dur = open ? 0.16 : 0.045;
    const n = this._noiseNode(when, when + dur + 0.03, false);
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 4300; hp.Q.value = 0.5;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 9000;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime((open ? 0.05 : 0.036) * v, when + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    n.connect(hp); hp.connect(lp); lp.connect(g); g.connect(dest);
  }

  _dshaker(when, vel, dest) {
    const c = this._ctx; const v = Math.max(0.01, vel);
    const n = this._noiseNode(when, when + 0.09, false);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 4800; bp.Q.value = 1.5;
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2400;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(0.038 * v, when + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.07);
    n.connect(bp); bp.connect(hp); hp.connect(g); g.connect(dest);
  }

  _dconga(when, vel, dest, high) {
    const c = this._ctx; const v = Math.max(0.01, vel); const f = high ? 268 : 185;
    const o = this._oscNode('sine', f, when, when + 0.2, false);
    o.frequency.exponentialRampToValueAtTime(f * 0.84, when + 0.12);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime((high ? 0.066 : 0.078) * v, when + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.16);
    o.connect(g); g.connect(dest);
    const n = this._noiseNode(when, when + 0.035, false);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 1.2;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, when);
    ng.gain.linearRampToValueAtTime(0.018 * v, when + 0.002);
    ng.gain.exponentialRampToValueAtTime(0.0001, when + 0.022);
    n.connect(bp); bp.connect(ng); ng.connect(dest);
  }

  _dtom(when, freq, vel, dest) {
    const c = this._ctx; const v = Math.max(0.01, vel);
    const o = this._oscNode('sine', freq, when, when + 0.28, false);
    o.frequency.exponentialRampToValueAtTime(freq * 0.58, when + 0.18);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(0.11 * v, when + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.23);
    o.connect(g); g.connect(dest);
  }

  _dcymbal(when, vel, dest, decaySec) {
    const c = this._ctx; const d = Math.max(0.2, decaySec || 1);
    const n = this._noiseNode(when, when + d + 0.05, false);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 5600; bp.Q.value = 0.35;
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2800;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 9500;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(0.032 * vel, when + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, when + d);
    n.connect(bp); bp.connect(hp); hp.connect(lp); lp.connect(g); g.connect(dest);
  }

  _driser(when, dur, dest, vel) {
    const c = this._ctx; const d = Math.max(0.1, dur); const stop = when + d + 0.06;
    const n = this._noiseNode(when, stop, false);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.4;
    bp.frequency.setValueAtTime(380, when);
    bp.frequency.exponentialRampToValueAtTime(4200, when + d);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6000;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(0.05 * vel, when + d * 0.95);
    g.gain.exponentialRampToValueAtTime(0.0001, stop);
    n.connect(bp); bp.connect(lp); lp.connect(g); g.connect(dest);
  }

  _restartSfx() {
    if (!this._sfxReady('restart', 250, 18)) return;
    const c = this._ctx; const t = c.currentTime + 0.02;
    const n = this._noiseNode(t, t + 0.32, true);
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.0;
    bp.frequency.setValueAtTime(300, t);
    bp.frequency.exponentialRampToValueAtTime(2600, t + 0.24);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.052, t + 0.2);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    n.connect(bp); bp.connect(g); g.connect(this._sfxBus);
    const seq = [62, 66, 69, 74];
    for (let i = 0; i < seq.length; i++) {
      this._pluckVoice(seq[i], t + 0.07 + i * 0.065, 0.2, 0.095, this._sfxBus, i % 2 ? 0.25 : -0.25, 0.9, true);
    }
    this._epNote(86, t + 0.33, 0.45, 0.055, this._sfxBus, 0, true);
  }
}

export const audio = new PelicanAudio();
export default audio;
