/* PHI OVERLAY toolbar + overlay host (DOM). Used by the extension content script and the web demo. */
(function (global) {
  'use strict';
  const E = global.PhiEngine;
  const ICONS = {
    select: '<path d="M6 3l12 9-5.2 1.1L15.5 20l-2.6 1.2-2.7-6.8L6 18z" fill="currentColor"/>',
    fibext: '<path d="M3 20l6-9 4 5 8-12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M12 4h10M12 9h10M12 14h10" stroke="currentColor" stroke-width="1.6"/>',
    fibret: '<path d="M3 5h18M3 10h18M3 14h18M3 19h18" stroke="currentColor" stroke-width="1.6"/><path d="M5 19L19 5" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2.5 2"/>',
    spiral: '<path d="M12.5 12.3a1.2 1.2 0 0 1 1.3-1.4 2.4 2.4 0 0 1 2.2 2.6 4 4 0 0 1-4.1 3.7 6.2 6.2 0 0 1-6.1-6.6A9.6 9.6 0 0 1 16 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    grect: '<rect x="2" y="6" width="20" height="12.4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M14.4 6v12.4M14.4 13.2H22M17.2 13.2v5.2" stroke="currentColor" stroke-width="1.3"/>',
    phigrid: '<rect x="3" y="4" width="18" height="16" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9.9 4v16M14.1 4v16M3 10.1h18M3 13.9h18" stroke="currentColor" stroke-width="1.2"/>',
    ruler: '<path d="M3 17L21 7" stroke="currentColor" stroke-width="1.6"/><path d="M4 20l-2-4M10.5 16l-2-4M12.8 14.8l-2.6-4.4M20 11l-2-4" stroke="currentColor" stroke-width="1.5"/>',
    fibcircle: '<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="9.6" fill="none" stroke="currentColor" stroke-width="1.3"/>',
    undo: '<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" transform="translate(0 -3)"/>',
    trash: '<path d="M4 6h16M9 6V4h6v2M6 6l1 14h10l1-14" fill="none" stroke="currentColor" stroke-width="1.7"/>',
    gear: '<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" stroke="currentColor" stroke-width="1.7"/>',
    eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="currentColor"/>',
    close: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    rotate: '<path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4.5h-4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    flip: '<path d="M12 3v18" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2"/><path d="M9 6L3 18h6zM15 6l6 12h-6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  };
  const svg = (name, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${ICONS[name]}</svg>`;

  const CSS = `
  :host{all:initial}
  .phi-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483646;pointer-events:none}
  .phi-canvas.draw{pointer-events:auto;background:rgba(12,10,4,.045);box-shadow:inset 0 0 0 2px rgba(232,181,59,.75)}
  .bar{position:fixed;z-index:2147483647;top:14px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:2px;padding:5px 6px;
    background:rgba(22,20,16,.94);color:#efe6d2;border:1px solid rgba(232,181,59,.35);border-radius:12px;
    box-shadow:0 10px 30px rgba(0,0,0,.35);font:12px/1.2 "Segoe UI",system-ui,-apple-system,"Hiragino Sans","Yu Gothic UI",sans-serif;user-select:none;backdrop-filter:blur(6px)}
  .bar.hidden{display:none}
  .grip{width:12px;height:26px;cursor:grab;display:flex;align-items:center;justify-content:center;opacity:.55}
  .grip:before{content:"";width:4px;height:16px;border-left:2px dotted currentColor;border-right:2px dotted currentColor}
  .b{all:unset;box-sizing:border-box;width:30px;height:30px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;color:#e9dfc8;position:relative}
  .b:hover{background:rgba(255,255,255,.08)}
  .b.on{background:#E8B53B;color:#1a1409}
  .b:focus-visible{outline:2px solid #E8B53B;outline-offset:1px}
  .b[disabled]{opacity:.35;cursor:default}
  .sep{width:1px;height:22px;background:rgba(255,255,255,.12);margin:0 4px}
  .sw{all:unset;width:16px;height:16px;border-radius:50%;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25);margin:0 2px}
  .sw.on{box-shadow:0 0 0 2px #1a1409,0 0 0 3.5px #E8B53B}
  .wd{all:unset;cursor:pointer;width:34px;height:30px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center}
  .wd:hover{background:rgba(255,255,255,.08)}
  .wd i{display:block;width:18px;background:currentColor;border-radius:2px}
  .tg{all:unset;cursor:pointer;padding:0 7px;height:26px;border-radius:7px;display:inline-flex;align-items:center;font-weight:600;letter-spacing:.02em;opacity:.55}
  .tg.on{opacity:1;background:rgba(232,181,59,.16);color:#f4cf72}
  .tg:hover{background:rgba(255,255,255,.08)}
  .tip{position:fixed;z-index:2147483647;pointer-events:none;background:#0d0c0a;color:#f5ecd8;border:1px solid rgba(232,181,59,.35);padding:5px 8px;border-radius:7px;font:12px/1.35 "Segoe UI",system-ui,"Hiragino Sans","Yu Gothic UI",sans-serif;white-space:nowrap;opacity:0;transition:opacity .12s}
  .tip.show{opacity:1}
  .tip kbd{font:inherit;background:rgba(255,255,255,.1);border-radius:4px;padding:0 4px;margin-left:6px;color:#f4cf72}
  .pop{position:fixed;z-index:2147483647;background:rgba(22,20,16,.97);color:#efe6d2;border:1px solid rgba(232,181,59,.35);border-radius:12px;padding:12px 14px;width:300px;
    box-shadow:0 14px 40px rgba(0,0,0,.4);font:12px/1.4 "Segoe UI",system-ui,"Hiragino Sans","Yu Gothic UI",sans-serif}
  .pop h4{margin:0 0 6px;font-size:12px;color:#f4cf72;font-weight:700}
  .pop .chips{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:12px}
  .pop .chip{all:unset;cursor:pointer;padding:3px 8px;border-radius:999px;border:1px solid rgba(255,255,255,.18);font-variant-numeric:tabular-nums}
  .pop .chip.on{background:#E8B53B;color:#1a1409;border-color:#E8B53B}
  .pop .keys{opacity:.75;border-top:1px solid rgba(255,255,255,.1);padding-top:8px;line-height:1.7}
  .pop .keys b{color:#f4cf72;font-weight:600}
  .pop .row{display:flex;gap:6px;margin-bottom:12px}
  .pop .reset{all:unset;cursor:pointer;color:#f4cf72;text-decoration:underline;font-size:11px}
  `;

  /**
   * mount({root, onSave, initial, onClose, closable, mode}) → host API
   * root: ShadowRoot or element to put the overlay into.
   */
  function mount(opts) {
    const root = opts.root;
    const style = document.createElement('style'); style.textContent = CSS; root.appendChild(style);
    const canvas = document.createElement('canvas'); canvas.className = 'phi-canvas'; root.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const bar = document.createElement('div'); bar.className = 'bar'; root.appendChild(bar);
    const tip = document.createElement('div'); tip.className = 'tip'; root.appendChild(tip);
    let pop = null, mode = 'draw', raf = 0;
    const init = opts.initial || {};

    const eng = new E({
      shapes: init.shapes || [], settings: init.settings,
      onChange: () => { opts.onSave && opts.onSave({ shapes: eng.shapes, settings: eng.settings }); syncBar(); },
      onRequestRender: () => schedule(),
      onToolChange: () => syncBar(),
    });

    function schedule() { if (!raf) raf = requestAnimationFrame(render); }
    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr);
      schedule();
    }
    function render() {
      raf = 0;
      const dpr = window.devicePixelRatio || 1;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (mode === 'hidden') return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      eng.render(ctx, { x: 0, y: 0, w: innerWidth, h: innerHeight });
    }

    /* ---- toolbar ---- */
    const T = E.TOOLS;
    bar.innerHTML = `<div class="grip" title=""></div>` +
      T.map(t => `<button class="b" data-tool="${t.id}" data-tip="${t.name}" data-key="${t.key.toUpperCase()}">${svg(t.id)}</button>`).join('') +
      `<span class="sep"></span>` +
      E.COLORS.map(c => `<button class="sw" data-color="${c}" style="background:${c}" data-tip="色"></button>`).join('') +
      `<button class="wd" data-act="width" data-tip="線の太さ"><i></i></button>` +
      `<span class="sep"></span>` +
      `<button class="b" data-act="rotate" data-tip="90°回転(図形)" data-key="R">${svg('rotate', 18)}</button>` +
      `<button class="b" data-act="flip" data-tip="左右反転(図形)" data-key="F">${svg('flip', 18)}</button>` +
      `<button class="tg" data-act="labels" data-tip="数値ラベル">0.618</button>` +
      `<button class="tg" data-act="fills" data-tip="レベル間の塗り">帯</button>` +
      `<button class="tg" data-act="extendRight" data-tip="ラインを右端まで延長">→</button>` +
      `<button class="b" data-act="levels" data-tip="レベル設定と操作方法">${svg('gear', 18)}</button>` +
      `<span class="sep"></span>` +
      `<button class="b" data-act="undo" data-tip="元に戻す" data-key="Ctrl+Z">${svg('undo', 18)}</button>` +
      `<button class="b" data-act="clear" data-tip="全部消す">${svg('trash', 18)}</button>` +
      (opts.passThrough !== false ? `<button class="b" data-act="pass" data-tip="表示だけにしてページを操作" data-key="${opts.passKey || 'Esc'}">${svg('eye', 18)}</button>` : '') +
      (opts.closable !== false ? `<button class="b" data-act="close" data-tip="閉じる(図形は保存されます)">${svg('close', 16)}</button>` : '');

    function syncBar() {
      bar.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === eng.tool));
      bar.querySelectorAll('[data-color]').forEach(b => {
        const sel = eng.sel && eng.get(eng.sel);
        b.classList.toggle('on', b.dataset.color === (sel ? sel.color : eng.settings.color));
      });
      const sel = eng.sel && eng.get(eng.sel);
      const w = sel ? sel.width : eng.settings.width;
      bar.querySelector('.wd i').style.height = Math.max(1, w) + 'px';
      ['labels', 'fills', 'extendRight'].forEach(k => bar.querySelector(`[data-act="${k}"]`).classList.toggle('on', !!eng.settings[k]));
      const box = sel && !sel.pts;
      bar.querySelector('[data-act="rotate"]').disabled = !box;
      bar.querySelector('[data-act="flip"]').disabled = !box;
      bar.querySelector('[data-act="undo"]').disabled = !eng.undoStack.length;
    }

    bar.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tool) return eng.setTool(b.dataset.tool);
      if (b.dataset.color) return eng.setSetting('color', b.dataset.color);
      const a = b.dataset.act;
      if (a === 'width') {
        const sel = eng.sel && eng.get(eng.sel), cur = sel ? sel.width : eng.settings.width;
        const W = E.WIDTHS; eng.setSetting('width', W[(W.indexOf(cur) + 1) % W.length]);
      } else if (a === 'labels' || a === 'fills' || a === 'extendRight') eng.setSetting(a, !eng.settings[a]);
      else if (a === 'rotate') eng.rotateSelected(e.shiftKey ? -1 : 1);
      else if (a === 'flip') eng.flipSelected(e.shiftKey);
      else if (a === 'undo') eng.undo();
      else if (a === 'clear') eng.clearAll();
      else if (a === 'levels') togglePop(b);
      else if (a === 'pass') setMode('view');
      else if (a === 'close') { setMode('hidden'); opts.onClose && opts.onClose(); }
      syncBar();
    });

    // tooltips
    bar.addEventListener('pointerover', e => {
      const b = e.target.closest('[data-tip]'); if (!b) return;
      tip.innerHTML = b.dataset.tip + (b.dataset.key ? `<kbd>${b.dataset.key}</kbd>` : '');
      const r = b.getBoundingClientRect(), br = bar.getBoundingClientRect();
      tip.style.left = Math.max(6, Math.min(innerWidth - 220, r.left)) + 'px';
      tip.style.top = (br.bottom + 6 > innerHeight - 40 ? br.top - 34 : br.bottom + 6) + 'px';
      tip.classList.add('show');
    });
    bar.addEventListener('pointerout', e => { if (!e.relatedTarget || !bar.contains(e.relatedTarget)) tip.classList.remove('show'); });

    // drag the toolbar by its grip
    const grip = bar.querySelector('.grip');
    grip.addEventListener('pointerdown', e => {
      e.preventDefault(); grip.setPointerCapture(e.pointerId);
      const r = bar.getBoundingClientRect(), ox = e.clientX - r.left, oy = e.clientY - r.top;
      const mv = ev => { bar.style.left = Math.max(0, Math.min(innerWidth - r.width, ev.clientX - ox)) + 'px'; bar.style.top = Math.max(0, Math.min(innerHeight - r.height, ev.clientY - oy)) + 'px'; bar.style.transform = 'none'; };
      const upf = () => { grip.removeEventListener('pointermove', mv); grip.removeEventListener('pointerup', upf); };
      grip.addEventListener('pointermove', mv); grip.addEventListener('pointerup', upf);
    });

    function togglePop(btn) {
      if (pop) { pop.remove(); pop = null; return; }
      pop = document.createElement('div'); pop.className = 'pop';
      const chips = (kind, all, on) => all.map(r => `<button class="chip ${on.includes(r) ? 'on' : ''}" data-kind="${kind}" data-r="${r}">${r}</button>`).join('');
      pop.innerHTML = `<h4>フィボ拡張のレベル</h4><div class="chips">${chips('ext', E.EXT_ALL, eng.settings.extLevels)}</div>
        <h4>リトレースメント・サークルのレベル</h4><div class="chips">${chips('ret', E.RET_ALL, eng.settings.retLevels)}</div>
        <div class="row"><button class="reset">レベルを初期値に戻す</button></div>
        <div class="keys"><b>1〜7</b> ツール切替　<b>V</b> 選択<br><b>ドラッグ</b> で引く(クリックで点を順に置いてもOK)<br>
        <b>Delete</b> 削除　<b>D</b> 複製　<b>R</b> 90°回転　<b>F</b> 反転(Shiftで上下)<br><b>矢印</b> 1px移動(Shiftで10px)　<b>Shift+回転ハンドル</b> 15°刻み<br>
        <b>Ctrl+Z / Ctrl+Y</b> 元に戻す / やり直し　<b>Esc</b> 解除</div>`;
      root.appendChild(pop);
      const r = btn.getBoundingClientRect();
      pop.style.left = Math.max(8, Math.min(innerWidth - 316, r.left - 140)) + 'px';
      pop.style.top = (r.bottom + 8 + 330 > innerHeight ? Math.max(8, r.top - 338) : r.bottom + 8) + 'px';
      pop.addEventListener('click', e => {
        const c = e.target.closest('.chip');
        if (c) { eng.toggleLevel(c.dataset.kind, parseFloat(c.dataset.r)); c.classList.toggle('on'); }
        if (e.target.closest('.reset')) {
          const d = E.DEFAULTS; eng.settings.extLevels = d.extLevels; eng.settings.retLevels = d.retLevels; eng.onChange(); schedule();
          pop.remove(); pop = null; togglePop(btn);
        }
      });
    }

    /* ---- pointer + keys ---- */
    const pt = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const mods = e => ({ shift: e.shiftKey, ctrl: e.ctrlKey, meta: e.metaKey, alt: e.altKey });
    canvas.addEventListener('pointerdown', e => {
      if (mode !== 'draw' || e.button !== 0) return;
      if (pop) { pop.remove(); pop = null; }
      canvas.setPointerCapture(e.pointerId);
      const [x, y] = pt(e); eng.down(x, y, mods(e)); syncBar(); e.preventDefault();
    });
    canvas.addEventListener('pointermove', e => {
      if (mode !== 'draw') return;
      const [x, y] = pt(e); eng.move(x, y, mods(e)); canvas.style.cursor = eng.drag && eng.drag.mode === 'move' ? 'grabbing' : eng.cursorAt(x, y);
    });
    canvas.addEventListener('pointerup', e => { if (mode !== 'draw') return; const [x, y] = pt(e); eng.up(x, y, mods(e)); syncBar(); });
    canvas.addEventListener('contextmenu', e => { if (mode === 'draw') { e.preventDefault(); eng.cancelDraft(); } });
    function onKey(e) {
      if (mode !== 'draw') return;
      const tag = (e.composedPath()[0] || {}).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (eng.key(e.key, mods(e))) { e.preventDefault(); e.stopPropagation(); syncBar(); return; }
      if (e.key === 'Escape') { setMode('view'); e.preventDefault(); e.stopPropagation(); }
    }
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('resize', resize);

    function setMode(m) {
      mode = m;
      canvas.classList.toggle('draw', m === 'draw');
      bar.classList.toggle('hidden', m !== 'draw');
      if (m !== 'draw') { eng.cancelDraft(); if (pop) { pop.remove(); pop = null; } tip.classList.remove('show'); }
      opts.onMode && opts.onMode(m);
      schedule();
    }
    resize(); syncBar(); setMode(opts.mode || 'draw');

    return {
      engine: eng, setMode, get mode() { return mode; },
      cycle() { setMode(mode === 'draw' ? 'view' : 'draw'); },
      load(state) { if (state) { if (state.shapes) eng.shapes = state.shapes; if (state.settings) eng.settings = Object.assign(E.DEFAULTS, state.settings); eng.nextId = 1 + eng.shapes.reduce((m, s) => Math.max(m, s.id || 0), 0); syncBar(); schedule(); } },
      destroy() { window.removeEventListener('keydown', onKey, true); window.removeEventListener('resize', resize); root.innerHTML = ''; },
    };
  }
  global.PhiUI = { mount, ICONS, svg };
})(typeof window !== 'undefined' ? window : globalThis);
