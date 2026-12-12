/* PHI OVERLAY page (app.u-aim.com/golden/)
 * - hero reel: a scripted "ghost hand" drives the real PhiEngine, tool by tool
 * - tool stage: same scenes, then the visitor can draw on it themselves
 * - golden tiling, practice chart with guides, level rail, reveals
 * - "try it on this page": mounts the same overlay UI as the extension */
(function () {
  'use strict';
  const PHI = (1 + Math.sqrt(5)) / 2;
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const $ = id => document.getElementById(id);
  const E = window.PhiEngine, U = window.PhiUI;
  const GOLD = '#E8B53B';

  /* ---------- helpers ---------- */
  function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  function fit(cv) {
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
    const pw = Math.round(W * dpr), ph = Math.round(H * dpr);
    if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, W, H, dpr };
  }
  function onVisible(el, cb, opts) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting, e)), opts || { threshold: 0.12 }).observe(el);
  }

  /* ---------- candles ---------- */
  function makeCandles(seed, legs, vol = 2.4) {
    const r = rng(seed), out = []; let p = 100;
    for (const [n, drift] of legs) for (let i = 0; i < n; i++) {
      const o = p, c = o + drift + (r() - 0.5) * vol;
      const hi = Math.max(o, c) + r() * vol * 0.55, lo = Math.min(o, c) - r() * vol * 0.55;
      out.push([o, hi, lo, c]); p = c;
    }
    return out;
  }
  function swings(C, legs) {
    const out = []; let b = -1;
    for (const [n, drift] of legs) {
      b += n; let best = null;
      for (let i = Math.max(0, b - 7); i <= Math.min(C.length - 1, b + 7); i++) {
        const v = drift < 0 ? C[i][2] : C[i][1];
        if (!best || (drift < 0 ? v < best.v : v > best.v)) best = { i, v, low: drift < 0 };
      }
      out.push(best);
    }
    return out;
  }
  function drawChart(ctx, W, H, C, o = {}) {
    const padR = o.axis === false ? 10 : 54, padT = 26, padB = 18, padL = 8, n = C.length;
    let lo = Infinity, hi = -Infinity; C.forEach(c => { lo = Math.min(lo, c[2]); hi = Math.max(hi, c[1]); });
    const span = hi - lo; lo -= span * (o.below == null ? 0.1 : o.below); hi += span * (o.above == null ? 0.3 : o.above);
    const step = (W - padR - padL) / n, bw = Math.max(1.5, step * 0.6);
    const X = i => padL + (i + 0.5) * step, Y = v => padT + (hi - v) / (hi - lo) * (H - padT - padB);
    ctx.fillStyle = o.bg || '#0b0a08'; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W * 0.7, H * 0.2, 0, W * 0.7, H * 0.2, W * 0.8);
    g.addColorStop(0, 'rgba(232,181,59,.05)'); g.addColorStop(1, 'rgba(232,181,59,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.font = '500 10px "JetBrains Mono",monospace'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const raw = (hi - lo) / 6, p10 = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p10;
    const tick = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p10;
    const tagY = Y(C[n - 1][3]);
    for (let v = Math.ceil(lo / tick) * tick; v < hi; v += tick) {
      const y = Math.round(Y(v)) + 0.5;
      ctx.strokeStyle = 'rgba(241,232,212,.045)'; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W - padR, y); ctx.stroke();
      if (o.axis !== false && Math.abs(y - tagY) > 13) { ctx.fillStyle = 'rgba(241,232,212,.32)'; ctx.fillText(v.toFixed(1), W - padR + 8, y); }
    }
    for (let i = 0; i < n; i += 12) {
      const x = Math.round(X(i)) + 0.5;
      ctx.strokeStyle = 'rgba(241,232,212,.03)'; ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, H - padB); ctx.stroke();
    }
    C.forEach((c, i) => {
      const x = X(i), up = c[3] >= c[0];
      ctx.strokeStyle = ctx.fillStyle = up ? '#2EC4B6' : '#FF5A5F';
      ctx.globalAlpha = 0.92;
      ctx.beginPath(); ctx.moveTo(Math.round(x) + 0.5, Y(c[1])); ctx.lineTo(Math.round(x) + 0.5, Y(c[2])); ctx.stroke();
      const y0 = Y(Math.max(c[0], c[3])), y1 = Y(Math.min(c[0], c[3]));
      ctx.fillRect(x - bw / 2, y0, bw, Math.max(1, y1 - y0));
      ctx.globalAlpha = 1;
    });
    if (o.axis !== false) {
      const last = C[n - 1][3], ly = Y(last);
      ctx.fillStyle = GOLD; ctx.fillRect(W - padR + 2, ly - 8, padR - 4, 16);
      ctx.fillStyle = '#17120a'; ctx.fillText(last.toFixed(1), W - padR + 7, ly + 0.5);
    }
    if (o.label) { ctx.fillStyle = 'rgba(241,232,212,.45)'; ctx.font = '500 10.5px "JetBrains Mono",monospace'; ctx.fillText(o.label, 12, 13); }
    return { X, Y, step };
  }

  /* ---------- photo backdrop: dusk sea, sun at the spiral's eye, horizon on 0.618 ---------- */
  function drawPhoto(ctx, W, H, o) {
    const hz = o.horizon, sun = o.sun, r = rng(o.seed || 89);
    const sky = ctx.createLinearGradient(0, 0, 0, hz);
    sky.addColorStop(0, '#120f1c'); sky.addColorStop(0.45, '#3a2230'); sky.addColorStop(0.8, '#a4563a'); sky.addColorStop(1, '#e39a4c');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hz + 1);
    // stars
    for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * hz * 0.45; ctx.fillStyle = `rgba(255,240,220,${0.15 + r() * 0.5})`; ctx.fillRect(x, y, r() < 0.15 ? 1.6 : 1, r() < 0.15 ? 1.6 : 1); }
    // glow + sun
    const sr = Math.max(6, Math.min(W, H) * 0.045);
    const glow = ctx.createRadialGradient(sun[0], sun[1], 0, sun[0], sun[1], Math.min(W, H) * 0.55);
    glow.addColorStop(0, 'rgba(255,214,140,.55)'); glow.addColorStop(0.25, 'rgba(240,150,80,.22)'); glow.addColorStop(1, 'rgba(240,150,80,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffe2a8'; ctx.beginPath(); ctx.arc(sun[0], sun[1], sr, 0, Math.PI * 2); ctx.fill();
    // ridges
    const ridge = (base, amp, col, k) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, hz);
      for (let x = 0; x <= W; x += 3) {
        const t = x / W, y = base - amp * (0.55 * Math.sin(t * k * 3.1 + 1.3) + 0.3 * Math.sin(t * k * 7.7 + 0.4) + 0.15 * Math.sin(t * k * 17 + 2));
        ctx.lineTo(x, Math.min(hz, y));
      }
      ctx.lineTo(W, hz); ctx.closePath(); ctx.fill();
    };
    ridge(hz - H * 0.09, H * 0.07, 'rgba(70,34,40,.85)', 1.2);
    ridge(hz - H * 0.035, H * 0.045, 'rgba(36,20,24,.95)', 1.9);
    // sea
    const sea = ctx.createLinearGradient(0, hz, 0, H);
    sea.addColorStop(0, '#5b3330'); sea.addColorStop(0.3, '#24171a'); sea.addColorStop(1, '#0c0a0c');
    ctx.fillStyle = sea; ctx.fillRect(0, hz, W, H - hz);
    for (let i = 0; i < 46; i++) {
      const y = hz + 3 + Math.pow(r(), 1.6) * (H - hz - 4), d = (y - hz) / (H - hz);
      const w = (14 + r() * 40) * (1 + d * 2.2) * (W / 600), x = sun[0] + (r() - 0.5) * (30 + d * W * 0.22);
      ctx.fillStyle = `rgba(255,${190 + r() * 40 | 0},130,${(0.55 - d * 0.45) * (0.4 + r() * 0.6)})`;
      ctx.fillRect(x - w / 2, y, w, 1 + d * 1.4);
    }
    // lighthouse on the 0.382 vertical
    if (o.light) {
      const lx = o.light, s = H / 420;
      ctx.fillStyle = '#100b0d';
      ctx.beginPath(); ctx.moveTo(lx - 46 * s, hz + 2); ctx.quadraticCurveTo(lx - 10 * s, hz - 18 * s, lx + 40 * s, hz + 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(lx - 7 * s, hz - 8 * s); ctx.lineTo(lx - 4.5 * s, hz - 62 * s); ctx.lineTo(lx + 4.5 * s, hz - 62 * s); ctx.lineTo(lx + 7 * s, hz - 8 * s); ctx.fill();
      ctx.fillRect(lx - 7 * s, hz - 70 * s, 14 * s, 8 * s);
      ctx.fillStyle = '#ffd98c'; ctx.fillRect(lx - 4 * s, hz - 68 * s, 8 * s, 5 * s);
      ctx.fillStyle = '#100b0d'; ctx.beginPath(); ctx.moveTo(lx - 8 * s, hz - 70 * s); ctx.lineTo(lx, hz - 79 * s); ctx.lineTo(lx + 8 * s, hz - 70 * s); ctx.fill();
      const beam = ctx.createLinearGradient(lx, 0, lx - W * 0.4, 0);
      beam.addColorStop(0, 'rgba(255,220,150,.22)'); beam.addColorStop(1, 'rgba(255,220,150,0)');
      ctx.fillStyle = beam; ctx.beginPath(); ctx.moveTo(lx, hz - 66 * s); ctx.lineTo(lx - W * 0.4, hz - 110 * s); ctx.lineTo(lx - W * 0.4, hz - 40 * s); ctx.fill();
    }
    // grain
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(0, 0, W, H);
  }

  /* ---------- design backdrop: an editorial layout drawn as blocks ---------- */
  function drawWire(ctx, W, H) {
    ctx.fillStyle = '#ece3cf'; ctx.fillRect(0, 0, W, H);
    const m = Math.round(W * 0.06), ink = '#1d1914', soft = 'rgba(29,25,20,.14)', mid = 'rgba(29,25,20,.5)';
    // top bar
    ctx.fillStyle = ink; ctx.fillRect(m, m * 0.7, W * 0.12, 6);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = mid; ctx.fillRect(W - m - (4 - i) * W * 0.07, m * 0.7, W * 0.045, 4); }
    const x0 = m, x1 = W - m, cw = x1 - x0, top = m * 1.8, area = H - top - m * 0.9;
    const split = x0 + cw / PHI;
    // headline block (left .618)
    ctx.fillStyle = ink;
    const lh = Math.max(9, area * 0.075);
    [0.96, 0.82, 0.58].forEach((k, i) => ctx.fillRect(x0, top + i * lh * 1.45, (split - x0 - m * 0.5) * k, lh));
    const ty = top + 3 * lh * 1.45 + lh * 0.5;
    for (let i = 0; i < 4; i++) { ctx.fillStyle = soft; ctx.fillRect(x0, ty + i * lh * 0.62, (split - x0 - m * 0.5) * (i === 3 ? 0.5 : 0.92), lh * 0.24); }
    const by = ty + 4 * lh * 0.62 + lh * 0.3;
    ctx.fillStyle = '#c98a1c'; ctx.beginPath(); const bw = cw * 0.16, bh = lh * 1.15;
    if (ctx.roundRect) ctx.roundRect(x0, by, bw, bh, bh / 2); else ctx.rect(x0, by, bw, bh); ctx.fill();
    // image block (right .382), golden proportioned
    const ih = Math.min(area * 0.66, (x1 - split) * PHI), iw = ih / PHI, ix = x1 - iw;
    const g = ctx.createLinearGradient(ix, top, x1, top + ih); g.addColorStop(0, '#2b2219'); g.addColorStop(1, '#6b4a24');
    ctx.fillStyle = g; ctx.fillRect(ix, top, iw, ih);
    ctx.fillStyle = 'rgba(246,210,122,.85)'; ctx.beginPath(); ctx.arc(ix + iw * 0.5, top + ih * 0.382, iw * 0.16, 0, Math.PI * 2); ctx.fill();
    // card row
    const cy = top + Math.max(ih, by + bh - top) + m * 0.55, ch = H - m * 0.8 - cy;
    if (ch > 18) { const gap = cw * 0.03, w3 = (cw - 2 * gap) / 3; for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(29,25,20,.08)'; ctx.fillRect(x0 + i * (w3 + gap), cy, w3, ch); ctx.fillStyle = mid; ctx.fillRect(x0 + i * (w3 + gap) + 10, cy + 10, w3 * 0.5, 5); } }
    return { x0, x1, top, split, img: { x: ix, y: top, w: iw, h: ih }, head: { y: top + lh * 0.5 }, cardsY: cy };
  }

  /* ---------- spiral eye of a box shape ---------- */
  function spiralEye(s) {
    const sq = E.goldenSquares(s.w, s.h, 40), q = sq[sq.length - 1];
    let u = q.qx + q.s / 2, v = q.qy + q.s / 2;
    if (s.fx) u = -u; if (s.fy) v = -v;
    const c = Math.cos(s.a || 0), sn = Math.sin(s.a || 0);
    return [s.cx + u * c - v * sn, s.cy + u * sn + v * c];
  }

  /* ---------- scenes: backdrop + ghost-hand script, for each of the 7 tools ---------- */
  const LEG_A = [[22, -0.3], [34, 1.1], [20, -0.9], [26, 0.75], [12, -0.1]];
  const LEG_B = [[16, -0.35], [40, 1.0], [26, -0.9], [16, 0.35]];
  const CANDLES_A = makeCandles(1618, LEG_A), CANDLES_B = makeCandles(233, LEG_B);
  const SW_A = swings(CANDLES_A, LEG_A), SW_B = swings(CANDLES_B, LEG_B);

  const TOOLS = [
    { id: 'fibext', key: '1', name: 'フィボ拡張', hint: '安値 → 高値 → 押し目の3点で引く', desc: '始点→終点→押し目の3点で、次の波の到達目安(1.0・1.618・2.618…)を引きます。TradingViewの「トレンドベースのフィボナッチ・エクステンション」と同じ引き方です。' },
    { id: 'fibret', key: '2', name: 'フィボ・リトレースメント', hint: '安値と高値の2点で引く', desc: '高値と安値の2点で、押し目・戻りの目安(0.382・0.5・0.618…)を引きます。' },
    { id: 'spiral', key: '3', name: '黄金螺旋', hint: 'ドラッグで置いて、F で反転', desc: '写真やデザインの構図に。主役を螺旋の目に合わせます。R で90°回転、F で反転して、向きを8通りに変えられます。' },
    { id: 'grect', key: '4', name: '黄金長方形', hint: 'ドラッグすると 1:1.618 を保つ', desc: '1:1.618の長方形と、中の正方形の分割線。画像の切り抜きや、ロゴ・余白の比率確認に。' },
    { id: 'phigrid', key: '5', name: 'ファイグリッド', hint: '0.382 / 0.618 の位置に線', desc: '三分割法の黄金比版。0.382 / 0.618 の位置に縦横の線を引きます。水平線や主役の位置合わせに。' },
    { id: 'ruler', key: '6', name: '黄金分割ルーラー', hint: '2点の間を 0.382・0.5・0.618 で分ける', desc: '2点の間を0.382・0.5・0.618で分け、1.618の延長も点線で示します。段組みや値幅の確認に。' },
    { id: 'fibcircle', key: '7', name: 'フィボ・サークル', hint: '中心から半径の 0.382倍・0.618倍…', desc: '中心から、半径の0.382倍・0.618倍…の同心円を描きます。時間と値幅の目安や、放射状の構図に。' },
  ];
  const TOOL_BY = Object.fromEntries(TOOLS.map(t => [t.id, t]));

  // build(W,H) → { paint(ctx), steps:[...], settings }
  function scene(id, W, H) {
    const pad = Math.round(W * 0.05);
    if (id === 'fibext' || id === 'fibret' ) {
      const A = id === 'fibext', C = A ? CANDLES_A : CANDLES_B, sw = A ? SW_A : SW_B;
      let geo = null;
      const paint = ctx => { geo = drawChart(ctx, W, H, C, { label: A ? 'PHI/USD · 1H' : 'PHI/USD · 4H', above: A ? 0.95 : 0.15 }); return geo; };
      return {
        paint, needsGeo: true,
        settings: A ? { extLevels: [0, 0.618, 1, 1.618] } : { retLevels: [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1] },
        steps: g => {
          const P = k => [g.X(sw[k].i), g.Y(sw[k].v) + (sw[k].low ? 3 : -3)];
          return A
            ? [['at', W * 0.55, H * 0.7], ['move', ...P(0), 800], ['click'], ['move', ...P(1), 900], ['click'], ['move', ...P(2), 800], ['click'], ['wait', 700], ['desel'], ['wait', 2200]]
            : [['at', W * 0.3, H * 0.8], ['move', ...P(0), 800], ['click'], ['move', ...P(1), 1000], ['click'], ['wait', 700], ['desel'], ['wait', 2200]];
        },
      };
    }
    if (id === 'spiral' || id === 'phigrid' || id === 'fibcircle') {
      const bw = W - 2 * pad, bh = bw / PHI, by = (H - bh) / 2;
      const box = { cx: W / 2, cy: by + bh / 2, w: bw, h: bh, a: 0, fx: true, fy: false };
      const sun = spiralEye(box), horizon = H * 0.618;
      const paint = ctx => drawPhoto(ctx, W, H, { sun, horizon: Math.max(horizon, sun[1] + H * 0.12), light: W * 0.382 });
      if (id === 'spiral') return {
        paint, settings: { labels: false },
        steps: () => [['at', W * 0.3, H * 0.3], ['move', pad, by, 700], ['down'], ['move', W - pad, by + bh, 1300], ['up'], ['wait', 600], ['key', 'F'], ['wait', 900], ['desel'], ['wait', 2000]],
      };
      if (id === 'phigrid') return {
        paint, settings: {},
        steps: () => [['at', W * 0.5, H * 0.5], ['move', 2, 2, 700], ['down'], ['move', W - 2, H - 2, 1300], ['up'], ['wait', 700], ['desel'], ['wait', 2200]],
      };
      return {
        paint, settings: { retLevels: [0.236, 0.382, 0.618, 1, 1.618] },
        steps: () => [['at', W * 0.4, H * 0.4], ['move', sun[0], sun[1], 800], ['click'], ['move', sun[0] + H * 0.36, sun[1] + H * 0.02, 1100], ['click'], ['wait', 600], ['desel'], ['wait', 2200]],
      };
    }
    // grect / ruler on the layout
    let lay = null;
    const paint = ctx => { lay = drawWire(ctx, W, H); return lay; };
    if (id === 'grect') return {
      paint, needsGeo: true, settings: {}, color: '#c2410c',
      steps: L => [['at', W * 0.4, H * 0.6], ['move', L.img.x, L.img.y, 800], ['down'], ['move', L.img.x + L.img.w, L.img.y + L.img.h, 1300], ['up'], ['wait', 700], ['desel'], ['wait', 2200]],
    };
    return {
      paint, needsGeo: true, settings: {}, color: '#c2410c',
      steps: L => { const y = L.cardsY - Math.max(10, H * 0.04); return [['at', W * 0.5, H * 0.3], ['move', L.x0, y, 800], ['click'], ['move', L.x1, y, 1200], ['click'], ['wait', 700], ['desel'], ['wait', 2200]]; },
    };
  }
  function stepsDuration(steps) { return steps.reduce((t, s) => t + (s[0] === 'move' ? s[3] : s[0] === 'wait' ? s[1] : s[0] === 'click' ? 140 : s[0] === 'key' ? 250 : 0), 0); }

  /* ---------- Reel: plays scenes on a canvas with a virtual clock ---------- */
  class Cancel extends Error {}
  class Reel {
    constructor(cv, opt) {
      this.cv = cv; this.opt = opt || {}; this.clock = 0; this.last = 0; this.visible = false;
      this.frameWaiters = []; this.token = null; this.eng = null; this.bg = null; this.cursor = null;
      this.ripples = []; this.badge = null; this.alpha = 1; this.user = false; this.dirty = true;
      this.loop = this.loop.bind(this);
      onVisible(cv, v => { this.visible = v; if (v) this.kick(); }, { threshold: 0.05 });
      let rt = 0; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => this.restart(), 160); });
    }
    kick() { if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(this.loop); } }
    loop(now) {
      this.raf = 0;
      const dt = Math.min(48, now - this.last); this.last = now;
      if (!this.visible || document.hidden) return; // paused while off screen
      this.clock += dt;
      const w = this.frameWaiters; this.frameWaiters = []; w.forEach(f => f());
      this.render();
      this.kick();
    }
    frame(tok) { return new Promise(res => { this.frameWaiters.push(res); this.kick(); }).then(() => { if (tok.dead) throw new Cancel(); }); }
    async wait(ms, tok) { if (this.instant) return; const end = this.clock + ms; while (this.clock < end) await this.frame(tok); }
    async tween(ms, tok, fn) {
      if (this.instant) { fn(1); return; }
      const t0 = this.clock;
      for (;;) { const k = Math.min(1, (this.clock - t0) / ms); fn(ease(k)); if (k >= 1) return; await this.frame(tok); }
    }
    setScene(id) {
      if (this.token) this.token.dead = true;
      const tok = this.token = { dead: false };
      this.sceneId = id; this.user = false;
      const { W, H, dpr } = fit(this.cv); this.W = W; this.H = H;
      if (!W || !H) return;
      const sc = scene(id, W, H);
      // backdrop cached once per scene
      const off = document.createElement('canvas'); off.width = Math.round(W * dpr); off.height = Math.round(H * dpr);
      const octx = off.getContext('2d'); octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.geo = sc.paint(octx); this.bg = off;
      this.eng = new E({ settings: Object.assign({ color: sc.color || GOLD, width: 1.6, labels: true, fills: true }, sc.settings), onRequestRender: () => { this.dirty = true; this.kick(); } });
      this.eng.setTool(id);
      this.steps = sc.steps(this.geo); this.duration = stepsDuration(this.steps) + 900;
      this.start = this.clock; this.ripples = []; this.badge = null; this.cursor = null;
      if (this.opt.onScene) this.opt.onScene(id);
      this.instant = reduce;
      this.run(tok).catch(e => { if (!(e instanceof Cancel)) throw e; });
      this.dirty = true; this.kick();
      if (this.instant) this.render();
    }
    restart() { if (this.sceneId) this.setScene(this.sceneId); }
    async run(tok) {
      const eng = this.eng;
      this.alpha = 0;
      if (!this.instant) await this.tween(450, tok, k => { this.alpha = k; }); else this.alpha = 1;
      for (const s of this.steps) {
        if (tok.dead) return;
        const [op] = s;
        if (op === 'at') { this.cursor = { x: s[1], y: s[2], down: false }; }
        else if (op === 'move') {
          const c = this.cursor || { x: s[1], y: s[2] }, x0 = c.x, y0 = c.y;
          // a slight arc, like a hand
          const mx = (x0 + s[1]) / 2 + (s[2] - y0) * 0.12, my = (y0 + s[2]) / 2 - (s[1] - x0) * 0.12;
          await this.tween(s[3], tok, k => {
            const x = (1 - k) * (1 - k) * x0 + 2 * (1 - k) * k * mx + k * k * s[1];
            const y = (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * my + k * k * s[2];
            this.cursor = { x, y, down: c.down }; eng.move(x, y);
          });
        }
        else if (op === 'down') { const c = this.cursor; eng.down(c.x, c.y); c.down = true; this.ripple(); }
        else if (op === 'up') { const c = this.cursor; eng.up(c.x, c.y); c.down = false; }
        else if (op === 'click') { const c = this.cursor; eng.down(c.x, c.y); this.ripple(); await this.wait(140, tok); eng.up(c.x, c.y); }
        else if (op === 'key') { this.badge = { k: s[1], t: this.clock }; if (s[1] === 'F') eng.flipSelected(false); await this.wait(250, tok); }
        else if (op === 'desel') { eng.sel = null; this.cursor && (this.cursor.gone = this.clock); }
        else if (op === 'wait') { await this.wait(s[1], tok); }
        this.dirty = true;
      }
      if (this.instant) { this.cursor = null; this.render(); return; }
      if (this.opt.loop === false) { return; }
      await this.tween(450, tok, k => { this.alpha = 1 - k; });
      if (this.opt.onEnd) this.opt.onEnd(this.sceneId);
    }
    ripple() { this.ripples.push({ x: this.cursor.x, y: this.cursor.y, t: this.clock }); }
    progress() { return this.user ? 1 : Math.max(0, Math.min(1, (this.clock - this.start) / this.duration)); }
    render() {
      const { ctx, W, H } = fit(this.cv);
      if (!this.bg) return;
      ctx.fillStyle = '#0a0907'; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.globalAlpha = this.alpha;
      ctx.drawImage(this.bg, 0, 0, W, H);
      this.eng.render(ctx, { x: 0, y: 0, w: W, h: H });
      // cursor (crosshair, as in draw mode)
      const c = this.cursor;
      if (c && !this.user) {
        const fade = c.gone ? Math.max(0, 1 - (this.clock - c.gone) / 300) : 1;
        if (fade > 0) {
          ctx.save(); ctx.globalAlpha *= fade; ctx.translate(Math.round(c.x) + 0.5, Math.round(c.y) + 0.5);
          ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.55)'; cross(ctx); ctx.lineWidth = 1.2; ctx.strokeStyle = '#fff'; cross(ctx);
          ctx.beginPath(); ctx.arc(0, 0, c.down ? 4 : 2.2, 0, Math.PI * 2); ctx.fillStyle = c.down ? GOLD : '#fff'; ctx.fill();
          ctx.restore();
        }
      }
      for (const r of this.ripples) {
        const k = (this.clock - r.t) / 650; if (k > 1) continue;
        ctx.beginPath(); ctx.arc(r.x, r.y, 6 + 22 * ease(k), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(232,181,59,${0.85 * (1 - k)})`; ctx.lineWidth = 1.5; ctx.stroke();
      }
      if (this.badge) {
        const k = (this.clock - this.badge.t) / 1400;
        if (k < 1) {
          const a = k < 0.15 ? k / 0.15 : k > 0.75 ? (1 - k) / 0.25 : 1;
          ctx.save(); ctx.globalAlpha *= a; ctx.translate(18, H - 54);
          ctx.fillStyle = 'rgba(20,18,13,.9)'; ctx.strokeStyle = 'rgba(241,232,212,.3)'; ctx.lineWidth = 1;
          rr(ctx, 0, 0, 36, 36, 7); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#f1e8d4'; ctx.font = '500 15px "JetBrains Mono",monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(this.badge.k, 18, 18);
          ctx.textAlign = 'left'; ctx.font = '500 12px "Noto Sans JP",sans-serif'; ctx.fillStyle = 'rgba(241,232,212,.85)'; ctx.fillText('反転', 46, 18);
          ctx.restore();
        }
      }
      ctx.restore();
      if (this.opt.onFrame) this.opt.onFrame(this);
    }
  }
  function cross(ctx) { ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(-4, 0); ctx.moveTo(4, 0); ctx.lineTo(11, 0); ctx.moveTo(0, -11); ctx.lineTo(0, -4); ctx.moveTo(0, 4); ctx.lineTo(0, 11); ctx.stroke(); }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  /* ---------- hero reel ---------- */
  function heroReel() {
    const cv = $('reelCv'); if (!cv || !E) return;
    const bar = $('reelBar'), order = TOOLS.map(t => t.id);
    bar.innerHTML = TOOLS.map(t => `<button type="button" data-t="${t.id}" aria-pressed="false" aria-label="${t.name}" title="${t.key} ${t.name}">${U ? U.svg(t.id, 17) : t.key}</button>`).join('');
    const prog = $('reelProg'), sym = $('reelSym');
    const SRC = { fibext: '<b>CHART</b> PHI/USD', fibret: '<b>CHART</b> PHI/USD', spiral: '<b>PHOTO</b> dusk.jpg', phigrid: '<b>PHOTO</b> dusk.jpg', fibcircle: '<b>PHOTO</b> dusk.jpg', grect: '<b>LAYOUT</b> lp.fig', ruler: '<b>LAYOUT</b> lp.fig' };
    const reel = new Reel(cv, {
      onScene: id => {
        const t = TOOL_BY[id];
        $('reelKey').textContent = t.key; $('reelName').textContent = t.name; $('reelHint').textContent = t.hint;
        if (sym) sym.innerHTML = SRC[id];
        bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === id)));
      },
      onEnd: id => reel.setScene(order[(order.indexOf(id) + 1) % order.length]),
      onFrame: r => { prog.style.width = (r.progress() * 100).toFixed(2) + '%'; },
    });
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) reel.setScene(b.dataset.t); });
    const go = () => reel.setScene('fibext');
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  }

  /* ---------- tool stage: demo, then draw it yourself ---------- */
  function toolStage() {
    const cv = $('toolCv'), list = $('toolList'); if (!cv || !list || !E) return;
    list.innerHTML = TOOLS.map((t, i) => `<button type="button" role="tab" id="tab-${t.id}" data-t="${t.id}" aria-selected="${i === 0}" aria-controls="toolPanel" tabindex="${i === 0 ? 0 : -1}"><span class="k">${t.key}</span><span class="n">${t.name}</span><span class="ic" aria-hidden="true">${U ? U.svg(t.id, 22) : ''}</span></button>`).join('');
    const tabs = [...list.querySelectorAll('[role=tab]')], prog = $('toolProg'), desc = $('toolDesc');
    let picked = false;
    const reel = new Reel(cv, {
      loop: true,
      onScene: id => {
        tabs.forEach(b => { const on = b.dataset.t === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
        $('toolPanel').setAttribute('aria-labelledby', 'tab-' + id);
        if (list.scrollWidth > list.clientWidth + 2) { const b = $('tab-' + id); list.scrollTo({ left: b.offsetLeft - (list.clientWidth - b.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' }); }
        desc.textContent = TOOL_BY[id].desc;
      },
      onEnd: id => { if (picked) reel.setScene(id); else reel.setScene(TOOLS[(TOOLS.findIndex(t => t.id === id) + 1) % TOOLS.length].id); },
      onFrame: r => { prog.style.width = (r.progress() * 100).toFixed(2) + '%'; },
    });
    const pick = (id, focus) => { picked = true; reel.setScene(id); if (focus) $('tab-' + id).focus(); };
    list.addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b) pick(b.dataset.t); });
    list.addEventListener('keydown', e => {
      const i = tabs.findIndex(b => b.getAttribute('aria-selected') === 'true');
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); pick(TOOLS[(i + d + TOOLS.length) % TOOLS.length].id, true); }
      else if (e.key === 'Home') { e.preventDefault(); pick(TOOLS[0].id, true); }
      else if (e.key === 'End') { e.preventDefault(); pick(TOOLS[TOOLS.length - 1].id, true); }
    });
    // the visitor takes over: pointer drives the same engine
    const pt = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    let drawing = false;
    cv.style.cursor = 'crosshair';
    cv.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch' && !cv.classList.contains('touch-on')) return;
      if (!reel.user) {
        reel.token && (reel.token.dead = true);
        reel.user = true; picked = true; reel.alpha = 1; reel.cursor = null;
        reel.eng.shapes = []; reel.eng.sel = null; reel.eng.draft = null; reel.eng.setTool(reel.sceneId);
      }
      if (reel.eng.tool === 'select' && !reel.eng.hitTest(...pt(e)) && !reel.eng.handleAt(...pt(e))) reel.eng.setTool(reel.sceneId);
      drawing = true; cv.setPointerCapture(e.pointerId); reel.eng.down(...pt(e), e); reel.dirty = true; reel.kick(); e.preventDefault();
    });
    cv.addEventListener('pointermove', e => { if (!reel.user) return; reel.eng.move(...pt(e), e); cv.style.cursor = reel.eng.cursorAt(...pt(e)); });
    cv.addEventListener('pointerup', e => { if (!reel.user || !drawing) return; drawing = false; reel.eng.up(...pt(e), e); });
    const own = $('toolOwn');
    if (own) own.addEventListener('click', () => {
      const on = cv.classList.toggle('touch-on'); own.setAttribute('aria-pressed', on);
      own.textContent = on ? '描くのをやめる' : '自分で引いてみる';
      cv.style.touchAction = on ? 'none' : '';
      if (!on) reel.setScene(reel.sceneId);
    });
    const go = () => reel.setScene('fibext');
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  }

  /* ---------- golden tiling ---------- */
  function tiling() {
    const box = $('tiling'); if (!box || !E) return;
    // spiral through the squares, in a 1618×1000 box
    const svg = $('tilingSpiral');
    if (svg) {
      const sq = E.goldenSquares(1618, 1000, 12);
      let d = '';
      sq.forEach((q, i) => {
        const x = q.qx + 809, y = q.qy + 500, s = q.s;
        const cx = q.d === 0 || q.d === 3 ? x + s : x, cy = q.d === 0 || q.d === 1 ? y + s : y;
        const a0 = Math.PI + q.d * Math.PI / 2, a1 = a0 + Math.PI / 2;
        const p0 = [cx + s * Math.cos(a0), cy + s * Math.sin(a0)], p1 = [cx + s * Math.cos(a1), cy + s * Math.sin(a1)];
        d += (i ? '' : `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}`) + `A${s.toFixed(1)} ${s.toFixed(1)} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
      });
      const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); svg.appendChild(p);
      const len = 1000 * Math.PI / 2 * PHI * 1.02; // arc lengths sum ≈ (π/2)·1000·φ
      p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
      const upd = () => {
        const r = box.getBoundingClientRect(), vh = innerHeight;
        const k = reduce ? 1 : Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height * 0.9)));
        p.style.strokeDashoffset = (len * (1 - k)).toFixed(1);
      };
      window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
    }
    const arts = [...box.querySelectorAll('canvas[data-art]')];
    const states = arts.map(cv => ({ cv, t0: null }));
    function paint(st, k) {
      const { ctx, W, H } = fit(st.cv); if (!W) return;
      const kind = st.cv.dataset.art;
      let shape, settings = { color: GOLD, width: 1.6, labels: true, fills: true };
      if (kind === 'trade') {
        const g = drawChart(ctx, W, H, CANDLES_A, { axis: false, above: 0.95, below: 0.15 });
        const P = i => [g.X(SW_A[i].i), g.Y(SW_A[i].v)];
        shape = { id: 1, type: 'fibext', color: GOLD, width: 1.6, pts: [P(0), P(1), P(2)] };
        settings.extLevels = [0, 0.618, 1, 1.618];
      } else if (kind === 'photo') {
        const bw = W * 0.92, bh = bw / PHI;
        shape = { id: 1, type: 'spiral', color: GOLD, width: 1.8, cx: W / 2, cy: H * 0.46, w: bw, h: bh, a: 0, fx: true, fy: false };
        const sun = spiralEye(shape);
        drawPhoto(ctx, W, H, { sun, horizon: Math.max(H * 0.618, sun[1] + H * 0.1), light: W * 0.3, seed: 34 });
        settings.labels = false;
      } else {
        drawWire(ctx, W, H);
        shape = { id: 1, type: 'phigrid', color: '#c2410c', width: 1.4, cx: W / 2, cy: H / 2, w: W - 2, h: H - 2, a: 0, fx: false, fy: false };
      }
      const eng = new E({ shapes: [shape], settings });
      ctx.save(); ctx.beginPath();
      if (kind === 'trade') ctx.rect(0, 0, W * (0.25 + 0.75 * k), H); else ctx.rect(0, 0, W, H * k);
      ctx.clip(); eng.render(ctx, { x: 0, y: 0, w: W, h: H }); ctx.restore();
    }
    let started = false;
    function animate() {
      const now = performance.now(); let more = false;
      states.forEach((st, i) => {
        if (st.t0 == null) st.t0 = now + i * 260;
        const k = reduce ? 1 : Math.max(0, Math.min(1, (now - st.t0) / 1500));
        paint(st, ease(k)); if (k < 1) more = true;
      });
      if (more) requestAnimationFrame(animate);
    }
    onVisible(box, v => { if (v && !started) { started = true; animate(); } });
    states.forEach(st => paint(st, 0));
    let rt = 0; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => states.forEach(st => paint(st, started ? 1 : 0)), 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!started) states.forEach(st => paint(st, 0)); });
  }

  /* ---------- practice chart (made-up candles: rally, pullback, second leg) ---------- */
  const PRACTICE_LEGS = [[26, -0.25], [34, 1.05], [20, -0.85], [24, 0.7], [16, -0.2]];
  const CANDLES = makeCandles(1618, PRACTICE_LEGS);
  function chart() {
    const cv = $('chart'); if (!cv) return;
    const gl = $('guides'), sw = swings(CANDLES, PRACTICE_LEGS).slice(0, 3);
    const names = ['安値', '高値', '押し目'];
    if (gl) gl.innerHTML = sw.map((s, i) => `<div class="guide${s.low ? (i === 0 ? ' side' : '') : ' up'}">${i + 1}<span>${names[i]}</span></div>`).join('');
    function draw() {
      const { ctx, W, H } = fit(cv); if (!W || !H) return;
      const g = drawChart(ctx, W, H, CANDLES, { label: 'PRACTICE / 1H', above: 0.45, below: 0.12 });
      if (gl) [...gl.children].forEach((el, i) => {
        const s = sw[i];
        el.style.left = (g.X(s.i) / W * 100).toFixed(2) + '%';
        el.style.top = ((g.Y(s.v) + (s.low ? 24 : -24)) / H * 100).toFixed(2) + '%';
      });
    }
    draw();
    let t = 0; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(draw, 80); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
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
      onMode: m => { const f = $('floatTry'); if (f) f.classList.toggle('show', m !== 'draw'); },
    });
    if (!ui.engine.shapes.length) ui.engine.setTool('fibext');
  }
  function bindTry() {
    const go = scroll => () => {
      if (scroll) { const d = $('demo'); if (d) d.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
      start();
    };
    const a = $('tryBtn'), b = $('tryBtn2'), f = $('floatTry');
    a && a.addEventListener('click', go(true));
    b && b.addEventListener('click', go(false));
    f && f.addEventListener('click', go(false));
    window.addEventListener('keydown', e => {
      if (e.altKey && e.shiftKey && (e.key === 'G' || e.key === 'g' || e.code === 'KeyG')) { e.preventDefault(); if (ui) ui.cycle(); else start(); }
    });
  }

  /* ---------- level rail, nav, reveals ---------- */
  function chrome() {
    const nav = $('nav'), rail = $('rail'), tag = $('railTag');
    const secs = [...document.querySelectorAll('section[data-level]')];
    const levels = secs.map(s => parseFloat(s.dataset.level));
    const MAX = levels[levels.length - 1];
    const pos = v => 1 - Math.sqrt(v / MAX); // price ladder: higher level sits higher
    const links = [];
    if (rail) secs.forEach((s, i) => {
      const a = document.createElement('a'); a.href = '#' + (s.id || 'main');
      a.textContent = levels[i].toFixed(3); a.style.top = (pos(levels[i]) * 100) + '%';
      a.setAttribute('aria-label', (s.querySelector('h1,h2') || {}).textContent || levels[i]);
      rail.appendChild(a); links.push(a);
    });
    const navLinks = [...document.querySelectorAll('.nav nav a')];
    let lastY = scrollY;
    function upd() {
      const y = scrollY, probe = y + innerHeight * 0.382;
      nav.classList.toggle('solid', y > 30);
      nav.classList.toggle('hide', y > innerHeight * 0.8 && y > lastY + 2);
      if (y < lastY - 2) nav.classList.remove('hide');
      lastY = y;
      let i = 0; while (i < secs.length - 1 && secs[i + 1].offsetTop <= probe) i++;
      const s0 = secs[i].offsetTop, s1 = i < secs.length - 1 ? secs[i + 1].offsetTop : document.documentElement.scrollHeight;
      const f = Math.max(0, Math.min(1, (probe - s0) / (s1 - s0)));
      const v = i < secs.length - 1 ? lerp(levels[i], levels[i + 1], f) : levels[i];
      if (tag) {
        tag.textContent = v.toFixed(3); tag.style.top = (pos(v) * 100) + '%';
        const rh = rail.clientHeight || 1;
        links.forEach((a, k) => a.classList.toggle('near', Math.abs(pos(v) - pos(levels[k])) * rh < 15));
      }
      links.forEach((a, k) => a.classList.toggle('on', k === i));
      if (rail) rail.classList.toggle('show', y > innerHeight * 0.4);
      const id = secs[i].id; navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id));
    }
    window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();

    const rvs = [...document.querySelectorAll('.rv')];
    if (!('IntersectionObserver' in window) || reduce) rvs.forEach(el => el.classList.add('in'));
    else {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target, sibs = [...el.parentElement.children].filter(c => c.classList.contains('rv'));
        el.style.transitionDelay = (Math.max(0, sibs.indexOf(el)) * 0.08).toFixed(2) + 's';
        el.classList.add('in'); io.unobserve(el);
      }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      rvs.forEach(el => io.observe(el));
    }
    requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('ready')));
  }

  chrome(); heroReel(); tiling(); toolStage(); chart(); bindTry();
})();
