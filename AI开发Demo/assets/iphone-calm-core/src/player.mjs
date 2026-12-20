// player.mjs — 播放控制条、键盘与触摸。捕获模式（?capture=1）下不创建任何界面。
const ICON = {
  play: '<svg viewBox="0 0 16 16"><path d="M4 2.3v11.4c0 .6.7 1 1.2.7l9-5.7c.5-.3.5-1 0-1.3l-9-5.7c-.5-.4-1.2 0-1.2.6z"/></svg>',
  pause: '<svg viewBox="0 0 16 16"><rect x="3" y="2.5" width="3.6" height="11" rx="1"/><rect x="9.4" y="2.5" width="3.6" height="11" rx="1"/></svg>',
  replay: '<svg viewBox="0 0 16 16"><path d="M8 2.2a5.8 5.8 0 1 1-5.5 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M2.2 2.6v4h4z"/></svg>',
  full: '<svg viewBox="0 0 16 16"><path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
};
const CH = [['01', '整机'], ['02', '逐层拆解'], ['03', '核心起势'], ['04', '热有去处'], ['05', '内核透视']];   // 与 hud.mjs 的章节名保持一致
const CUT = [0, 6.4, 12.2, 18.2, 25.2];
const QS = [1080, 900, 720];
const fmt = t => `${String(Math.floor(t / 60)).padStart(2, '0')}:${(t % 60).toFixed(1).padStart(4, '0')}`;

export function createPlayer(film, { stage, ui, toast }, { capture, quality, setQuality, autoQuality = true, dropAA }) {
  if (capture) {
    document.body.classList.add('capture');
    ui.style.display = 'none';
    return {};
  }
  ui.innerHTML = `<div class="bar">
    <button class="b-play" aria-label="播放或暂停" title="播放 / 暂停（空格）">${ICON.play}</button>
    <div class="time"><b>${fmt(0)}</b><span> / ${fmt(film.DURATION)}</span></div>
    <div class="tl" role="slider" aria-label="时间轴" aria-valuemin="0" aria-valuemax="${film.DURATION}" aria-valuenow="0" tabindex="0">
      <div class="tl-fill"></div>${CUT.slice(1).map(c => `<i class="tl-ch" style="left:${(c / film.DURATION) * 100}%"></i>`).join('')}<div class="tl-head"></div>
    </div>
    <div class="chap-name"></div>
    <button class="b-q" title="画质（Q）">${quality()}P</button>
    <button class="b-fs" aria-label="全屏" title="全屏（F）">${ICON.full}</button>
  </div>`;
  const q = s => ui.querySelector(s);
  const bPlay = q('.b-play'), bQ = q('.b-q'), bFs = q('.b-fs'), tl = q('.tl'), fill = q('.tl-fill'), head = q('.tl-head'), name = q('.chap-name'), timeB = q('.time b');
  let toastTimer = 0;
  const say = msg => {
    toast.textContent = msg;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('on'), 1800);
  };
  const ended = () => film.time >= film.DURATION - 1e-4;
  const sync = () => {
    const t = film.time, p = (t / film.DURATION) * 100;
    fill.style.width = p + '%'; head.style.left = p + '%';
    tl.setAttribute('aria-valuenow', t.toFixed(2));
    timeB.textContent = fmt(t);
    bPlay.innerHTML = ended() ? ICON.replay : film.playing ? ICON.pause : ICON.play;
    bPlay.setAttribute('aria-label', ended() ? '重播' : film.playing ? '暂停' : '播放');
    let c = 0;
    for (let i = 0; i < CUT.length; i++) if (t >= CUT[i]) c = i;
    name.textContent = `${CH[c][0]} ${CH[c][1]}`;
  };
  const toggle = () => {
    if (film.playing) film.pause(); else film.play();
    sync();
  };
  const seekTo = e => {
    const r = tl.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    film.seek(f * film.DURATION);
    sync();
  };
  bPlay.addEventListener('click', toggle);
  bQ.addEventListener('click', () => {
    auto = false;                       // 用户手动选过画质，就不再自动降档
    const n = QS[(QS.indexOf(quality()) + 1) % QS.length];
    setQuality(n); bQ.textContent = n + 'P'; say(`渲染分辨率 ${n}P`);
  });
  bFs.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen(); else stage.requestFullscreen?.();
  });
  let drag = false;
  tl.addEventListener('pointerdown', e => { drag = true; tl.setPointerCapture(e.pointerId); seekTo(e); });
  tl.addEventListener('pointermove', e => drag && seekTo(e));
  tl.addEventListener('pointerup', () => { drag = false; });
  film.onEnd(sync);

  // 自适应画质：预热后若平均帧时长仍超过 31ms（约 32fps 以下），先关 MSAA（只留 FXAA），
  // 再逐档降分辨率到 720P 为止。流畅优先；只降不升，也不写入 localStorage。
  let auto = autoQuality, acc = 0, cnt = 0, lastT = 0;
  const probe = now => {
    requestAnimationFrame(probe);
    if (!film.playing || !auto) { lastT = 0; return; }
    if (lastT) {
      const dt = now - lastT;
      if (film.time > 2.5 && dt < 250) { acc += dt; cnt++; }
      if (cnt >= 40) {
        const avg = acc / cnt; acc = 0; cnt = 0;
        let msg = null;
        if (avg > 31) {
          if (dropAA && dropAA()) msg = '帧率偏低，已改用 FXAA 抗锯齿';
          else if (quality() > QS[QS.length - 1]) {
            const n = QS[QS.indexOf(quality()) + 1];
            setQuality(n); bQ.textContent = n + 'P'; msg = `帧率偏低，已自动降至 ${n}P（按 Q 切换）`;
          }
        }
        if (msg) { say(msg); idle(); } else auto = false;
      }
    }
    lastT = now;
  };
  requestAnimationFrame(probe);

  const idle = (() => {
    let timer = 0;
    const wake = () => {
      stage.classList.remove('idle');
      clearTimeout(timer);
      timer = setTimeout(() => { if (film.playing) stage.classList.add('idle'); }, 2600);
    };
    for (const ev of ['pointermove', 'pointerdown', 'keydown', 'touchstart']) addEventListener(ev, wake, { passive: true });
    wake();
    return wake;
  })();

  addEventListener('keydown', e => {
    if (e.target.closest('input,textarea')) return;
    const step = e.shiftKey ? 1 : 0.5;
    switch (e.key) {
      case ' ': case 'k': case 'K': e.preventDefault(); toggle(); break;
      case 'ArrowLeft': film.pause(); film.seek(film.time - step); sync(); break;
      case 'ArrowRight': film.pause(); film.seek(film.time + step); sync(); break;
      case 'Home': film.pause(); film.seek(0); sync(); break;
      case 'End': film.pause(); film.seek(film.DURATION); sync(); break;
      case 'r': case 'R': film.seek(0); film.play(); sync(); say('从头播放'); break;
      case 'f': case 'F': bFs.click(); break;
      case 'q': case 'Q': bQ.click(); break;
      default:
        if (/^[1-5]$/.test(e.key)) { film.seek(CUT[+e.key - 1] + 0.01); sync(); say(`${CH[+e.key - 1][0]} ${CH[+e.key - 1][1]}`); }
    }
    idle();
  });
  stage.addEventListener('click', e => { if (!e.target.closest('#ui')) toggle(); });
  setInterval(sync, 90);
  sync();
  return { sync };
}
