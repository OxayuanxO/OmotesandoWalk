// 手機觸控按鈕列：自動切換（僅在 (pointer:coarse) 觸控裝置上顯示）
// 桌面瀏覽器完全不會出現；手機/平板自動顯示，把鍵盤快捷鍵變成可按的按鈕。
(function () {
  'use strict';
  var mq = window.matchMedia('(pointer:coarse)');
  var KEYS = [
    { label: '互動', code: 'KeyE', hint: 'E' },
    { label: '喝', code: 'KeyF', hint: 'F' },
    { label: '手帳', code: 'KeyN', hint: 'N' },
    { label: '地圖', code: 'KeyM', hint: 'M' },
    { label: '全螢幕', code: '', hint: '⛶', fullscreen: true },
    { label: '暫停', code: 'Escape', hint: 'Esc' },
  ];

  function press(code) {
    window.dispatchEvent(new KeyboardEvent('keydown', { code: code, bubbles: true }));
  }

  function build() {
    if (document.getElementById('touchbar')) return;
    var st = document.createElement('style');
    st.textContent =
      '#touchbar{position:fixed;right:10px;bottom:12px;display:none;flex-direction:column;gap:10px;z-index:40;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}' +
      '#touchbar.on{display:flex}' +
      '#touchbar button{width:58px;height:58px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(10,14,22,.55);color:#fff;font:600 14px/1.1 system-ui,sans-serif;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);touch-action:manipulation;padding:0}' +
      '#touchbar button:active{background:rgba(242,169,0,.7);border-color:#f2a900}';
    document.head.appendChild(st);
    var bar = document.createElement('div');
    bar.id = 'touchbar';
    bar.setAttribute('aria-label', '觸控操作按鈕');
    KEYS.forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = k.label;
      b.title = k.label + '（' + k.hint + '）';
      b.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        if (k.fullscreen) {
          if (document.fullscreenElement) { document.exitFullscreen && document.exitFullscreen(); }
          else if (document.documentElement.requestFullscreen) { document.documentElement.requestFullscreen().catch(function () {}); }
        } else {
          press(k.code);
        }
      });
      bar.appendChild(b);
    });
    document.body.appendChild(bar);
    sync();
  }

  function sync() {
    var bar = document.getElementById('touchbar');
    if (bar) bar.classList.toggle('on', mq.matches);
  }

  if (mq.addEventListener) mq.addEventListener('change', sync);
  else if (mq.addListener) mq.addListener(sync);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
