/* PHI OVERLAY download page: hero art, practice chart, tool gallery, in-page try mode */
(function () {
  'use strict';
  const PHI = (1 + Math.sqrt(5)) / 2;
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero: golden rectangle, squares and spiral drawn in ---------- */
  function hero() {
    const svg = document.getElementById('heroSvg'); if (!svg) return;
    const W = 1000, H = W / PHI;
    let x = 0, y = 0, w = W, h = H, d = 0;
    const lines = [], arcs = [];
    lines.push(`M0 0H${W}V${H}H0Z`);
    for (let i = 0; i < 9; i++) {
      const s = Math.min(w, h);
      // square at side d (0 left,1 top,2 right,3 bottom), arc inside it
      let sx, sy, cx, cy, a0;
      if (d === 0) { sx = x; sy = y; cx = x + s; cy = y + s; a0 = Math.PI; x += s; w -= s; lines.push(`M${x} ${y}V${y + h}`); }
      else if (d === 1) { sx = x; sy = y; cx = x; cy = y + s; a0 = -Math.PI / 2; y += s; h -= s; lines.push(`M${x} ${y}H${x + w}`); }
      else if (d === 2) { sx = x + w - s; sy = y; cx = sx; cy = y; a0 = 0; w -= s; lines.push(`M${x + w} ${y}V${y + h}`); }
      else { sx = x; sy = y + h - s; cx = x + s; cy = sy; a0 = Math.PI / 2; h -= s; lines.push(`M${x} ${y + h}H${x + w}`); }
      const a1 = a0 + Math.PI / 2;
      arcs.push([cx + s * Math.cos(a0), cy + s * Math.sin(a0), s, cx + s * Math.cos(a1), cy + s * Math.sin(a1)]);
      d = (d + 1) % 4;
    }
    let spiral = `M${arcs[0][0].toFixed(1)} ${arcs[0][1].toFixed(1)}`;
    for (const a of arcs) spiral += `A${a[2].toFixed(1)} ${a[2].toFixed(1)} 0 0 1 ${a[3].toFixed(1)} ${a[4].toFixed(1)}`;
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', reduce ? '' : 'draw-in');
    lines.forEach((p, i) => g.appendChild(path(p, 'rgba(232,181,59,.28)', 1, i * 0.12)));
    g.appendChild(path(spiral, '#E8B53B', 2.2, 0.5));
    // 0.618 labels
    svg.appendChild(g);
    [[W / PHI, 14, '0.618'], [W - 6, H / PHI + 16, '0.382']].forEach(([tx, ty, t]) => {
      const e = document.createElementNS(NS, 'text'); e.setAttribute('x', tx); e.setAttribute('y', ty);
      e.setAttribute('fill', 'rgba(232,181,59,.6)'); e.setAttribute('font-size', '13'); e.setAttribute('text-anchor', 'end');
      e.setAttribute('font-family', 'Cormorant Garamond,serif'); e.textContent = t; svg.appendChild(e);
    });
    function path(dStr, stroke, sw, delay) {
      const p = document.createElementNS(NS, 'path'); p.setAttribute('d', dStr); p.setAttribute('fill', 'none');
      p.setAttribute('stroke', stroke); p.setAttribute('stroke-width', sw); p.setAttribute('stroke-linecap', 'round');
      if (!reduce) { p.style.animationDelay = delay + 's'; }
      requestAnimationFrame(() => { try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 1); } catch (e) { p.style.setProperty('--len', 4000); } });
      return p;
    }
  }

  /* ---------- practice chart (made-up candles: rally, pullback, second leg) ---------- */
  function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function makeCandles() {
    const r = rng(1618), out = []; let p = 100;
    const legs = [[26, -0.25], [34, 1.05], [20, -0.85], [24, 0.7], [16, -0.2]];
    for (const [n, drift] of legs) for (let i = 0; i < n; i++) {
      const o = p, c = o + drift + (r() - 0.5) * 2.4;
      const hi = Math.max(o, c) + r() * 1.3, lo = Math.min(o, c) - r() * 1.3;
      out.push([o, hi, lo, c]); p = c;
    }
    return out;
  }
  const CANDLES = makeCandles();
  function chart() {
    const cv = document.getElementById('chart'); if (!cv) return;
    const ctx = cv.getContext('2d');
    function draw() {
      const dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
      if (!W || !H) return;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const padR = 58, padT = 22, padB = 24, n = CANDLES.length;
      let lo = Infinity, hi = -Infinity; CANDLES.forEach(c => { lo = Math.min(lo, c[2]); hi = Math.max(hi, c[1]); });
      const span = hi - lo; lo -= span * 0.08; hi += span * 0.22;
      const Y = v => padT + (hi - v) / (hi - lo) * (H - padT - padB);
      const step = (W - padR - 12) / n, bw = Math.max(2, step * 0.62);
      ctx.font = '11px "Noto Sans JP",sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const tick = niceStep((hi - lo) / 6);
      for (let v = Math.ceil(lo / tick) * tick; v < hi; v += tick) {
        const y = Math.round(Y(v)) + 0.5;
        ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W - padR, y); ctx.stroke();
        ctx.fillStyle = 'rgba(239,230,210,.38)'; ctx.fillText(v.toFixed(1), W - padR + 8, y);
      }
      for (let i = 0; i < n; i += 12) {
        const x = Math.round(12 + i * step + step / 2) + 0.5;
        ctx.strokeStyle = 'rgba(255,255,255,.035)'; ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, H - padB); ctx.stroke();
      }
      CANDLES.forEach((c, i) => {
        const x = 12 + i * step + step / 2, up = c[3] >= c[0];
        ctx.strokeStyle = ctx.fillStyle = up ? '#2EC4B6' : '#FF5A5F';
        ctx.beginPath(); ctx.moveTo(Math.round(x) + 0.5, Y(c[1])); ctx.lineTo(Math.round(x) + 0.5, Y(c[2])); ctx.stroke();
        const y0 = Y(Math.max(c[0], c[3])), y1 = Y(Math.min(c[0], c[3]));
        ctx.fillRect(x - bw / 2, y0, bw, Math.max(1, y1 - y0));
      });
      const last = CANDLES[n - 1][3], ly = Y(last);
      ctx.fillStyle = '#E8B53B'; ctx.fillRect(W - padR + 2, ly - 9, padR - 4, 18);
      ctx.fillStyle = '#1a1409'; ctx.fillText(last.toFixed(1), W - padR + 8, ly);
      ctx.fillStyle = 'rgba(239,230,210,.5)'; ctx.font = '600 12px "Noto Sans JP",sans-serif';
      ctx.fillText('PRACTICE / 1H', 14, 12);
    }
    function niceStep(x) { const p = Math.pow(10, Math.floor(Math.log10(x))), m = x / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
    draw();
    let t = 0; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(draw, 80); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  }

  /* ---------- tool gallery: each thumbnail is drawn by the real engine ---------- */
  const TOOL_TEXT = {
    fibext: ['フィボ拡張', '1', '始点→終点→押し目の3点で、次の波の到達目安(1.0・1.618・2.618…)を引きます。'],
    fibret: ['フィボ・リトレースメント', '2', '高値と安値の2点で、押し目・戻りの目安(0.382・0.5・0.618…)を引きます。'],
    spiral: ['黄金螺旋', '3', '写真やデザインの構図に。回転・反転で向きを4方向×裏表に変えられます。'],
    grect: ['黄金長方形', '4', '1:1.618の長方形と、中の正方形の分割線。ロゴや余白の比率確認に。'],
    phigrid: ['ファイグリッド', '5', '三分割法の黄金比版。0.382 / 0.618の位置に縦横の線を引きます。'],
    ruler: ['黄金分割ルーラー', '6', '2点の間を0.382・0.5・0.618で分け、1.618の延長も点線で示します。'],
    fibcircle: ['フィボ・サークル', '7', '中心から、半径の0.382倍・0.618倍…の同心円を描きます。'],
  };
  function sampleShape(type, W, H) {
    const base = { id: 1, type, color: '#E8B53B', width: 1.5 };
    const box = (w, h) => Object.assign(base, { cx: W / 2, cy: H * 0.57, w, h, a: 0, fx: false, fy: false });
    switch (type) {
      case 'fibext': return Object.assign(base, { pts: [[W * 0.1, H * 0.92], [W * 0.3, H * 0.72], [W * 0.42, H * 0.82]] });
      case 'fibret': return Object.assign(base, { pts: [[W * 0.24, H * 0.1], [W * 0.72, H * 0.9]] });
      case 'spiral': case 'grect': { const h = H * 0.72; return box(h * PHI, h); }
      case 'phigrid': return box(W * 0.78, H * 0.72);
      case 'ruler': return Object.assign(base, { pts: [[W * 0.08, H * 0.72], [W * 0.52, H * 0.42]] });
      case 'fibcircle': return Object.assign(base, { pts: [[W * 0.5, H * 0.5], [W * 0.5 + H * 0.42, H * 0.5]] });
    }
  }
  const THUMB_SETTINGS = {
    fibext: { extLevels: [0, 0.618, 1, 1.618, 2.618, 3.618] },
    fibret: { retLevels: [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1] },
    fibcircle: { retLevels: [0.382, 0.618, 1], labels: false },
    spiral: { labels: false },
  };
  function gallery() {
    const grid = document.getElementById('toolGrid'); if (!grid || !window.PhiEngine) return;
    Object.keys(TOOL_TEXT).forEach(type => {
      const [name, key, desc] = TOOL_TEXT[type];
      const el = document.createElement('div'); el.className = 'tool';
      el.innerHTML = `<canvas width="300" height="120" aria-hidden="true" style="width:100%;height:120px;margin-bottom:21px"></canvas><h3>${name}<kbd>${key}</kbd></h3><p>${desc}</p>`;
      grid.appendChild(el);
      const cv = el.querySelector('canvas');
      const paint = () => {
        const dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 300, H = 120;
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const eng = new PhiEngine({ shapes: [sampleShape(type, W, H)], settings: Object.assign({ labels: true, fills: true }, THUMB_SETTINGS[type] || {}) });
        eng.render(ctx, { x: 0, y: 0, w: W, h: H });
      };
      paint(); window.addEventListener('resize', paint);
    });
  }

  /* ---------- try it on this page ---------- */
  const KEY = 'phi-overlay-demo';
  let ui = null;
  function start() {
    if (!window.PhiUI) return;
    if (ui) { ui.setMode('draw'); return; }
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none';
    document.body.appendChild(host);
    const root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    const fix = document.createElement('style'); fix.textContent = '.phi-canvas.draw,.bar,.pop{pointer-events:auto}'; root.appendChild(fix);
    let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    let t = 0;
    ui = PhiUI.mount({
      root, initial: saved || {}, mode: 'draw', closable: true,
      onSave: st => { clearTimeout(t); t = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }, 400); },
      onMode: m => { const f = document.getElementById('floatTry'); if (f) f.classList.toggle('show', m !== 'draw'); },
    });
    if (!ui.engine.shapes.length) ui.engine.setTool('fibext');
  }
  function bindTry() {
    const go = scroll => () => {
      if (scroll) { const d = document.getElementById('demo'); if (d) d.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
      start();
    };
    const a = document.getElementById('tryBtn'), b = document.getElementById('tryBtn2'), f = document.getElementById('floatTry');
    a && a.addEventListener('click', go(true));
    b && b.addEventListener('click', go(false));
    f && f.addEventListener('click', go(false));
    window.addEventListener('keydown', e => {
      if (e.altKey && e.shiftKey && (e.key === 'G' || e.key === 'g' || e.code === 'KeyG')) { e.preventDefault(); if (ui) ui.cycle(); else start(); }
    });
  }

  hero(); chart(); gallery(); bindTry();
})();
