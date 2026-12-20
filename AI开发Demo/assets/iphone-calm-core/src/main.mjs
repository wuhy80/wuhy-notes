// main.mjs — 入口：舞台布局、画质、加载流程、捕获模式
import { createFilm } from './film.mjs';
import { createPlayer } from './player.mjs';

const params = new URLSearchParams(location.search);
const capture = params.get('capture') === '1';
const stage = document.getElementById('stage');
const canvas = document.getElementById('gl');
const hud = document.getElementById('hud');
const ui = document.getElementById('ui');
const toast = document.getElementById('toast');
const loader = document.getElementById('loader');

// 没有保存过画质时按舞台宽度起步：小窗口 / 内嵌 iframe 不必硬渲 1080P（之后仍可按 Q 切换，播放器也会按帧率自适应降档）
const stageW = Math.min(innerWidth, (innerHeight * 16) / 9);
let quality = Number(localStorage.getItem('calm-core-q')) || (stageW < 900 ? 720 : stageW < 1500 ? 900 : 1080);
if (/^\d+$/.test(params.get('q') || '')) quality = Number(params.get('q'));   // ?q= 可指定渲染高度（捕获与播放均可，仅本次生效）
const film = createFilm({ canvas, hud, capture });
window.__film = film;

// 抗锯齿策略：独显先开 2× MSAA（配合后期的 FXAA），卡了再由播放器自动关掉；
// Intel 核显开 MSAA 约多花四分之一帧时间，从一开始就只用 FXAA
let aa = /intel/i.test(film.rendererName()) ? 0 : film.SAMPLES;
film.setSamples(aa);
const dropAA = () => { if (aa <= 0) return false; aa = 0; film.setSamples(0); return true; };

// 舞台固定 16:9，居中留黑边；渲染分辨率由画质档决定，与窗口大小无关
function layout() {
  const w = Math.min(innerWidth, (innerHeight * 16) / 9);
  stage.style.width = w + 'px';
  hud.style.transform = `scale(${w / 1920})`;
  film.resize(w, (w * 9) / 16, quality);
}
addEventListener('resize', layout);
layout();

function setQuality(n) {
  quality = n;
  try { localStorage.setItem('calm-core-q', String(n)); } catch (e) { /* 隐私模式下忽略 */ }
  layout();
}

(async () => {
  try {
    await film.ready();
    if (capture) loader.remove();          // 捕获模式不做淡出，避免截到半透明的载入层
    else { loader.classList.add('done'); setTimeout(() => loader.remove(), 900); }
    window.__filmReady = true;
    createPlayer(film, { stage, ui, toast }, { capture, quality: () => quality, setQuality, autoQuality: params.get('autoq') !== '0', dropAA });
    const t0 = parseFloat(params.get('t'));
    if (capture) { film.renderAt(Number.isFinite(t0) ? t0 : 0); return; }
    if (Number.isFinite(t0)) film.seek(t0);
    if (params.get('pause') !== '1') film.play();
  } catch (err) {
    loader.querySelector('.ld-txt').textContent = '渲染初始化失败：需要支持 WebGL2 的浏览器。' + (err && err.message ? ' ' + err.message : '');
    loader.querySelector('.ld-bar').style.display = 'none';
    console.error(err);
  }
})();
