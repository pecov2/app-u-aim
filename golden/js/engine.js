/* PHI OVERLAY engine — 黄金比・フィボナッチ描画エンジン (canvas)
 * Shared by the browser extension and the web demo on app.u-aim.com/golden/.
 * The Windows app (Go) ports the same geometry; keep both in step. */
(function (global) {
  'use strict';
  const PHI = (1 + Math.sqrt(5)) / 2;

  const EXT_ALL = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1, 1.272, 1.414, 1.618, 2, 2.272, 2.618, 3.618, 4.236];
  const RET_ALL = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 0.886, 1, 1.272, 1.414, 1.618, 2.618, 3.618, 4.236];
  const DEFAULTS = {
    color: '#E8B53B',
    width: 1.5,
    labels: true,
    fills: true,
    extendRight: false,
    extLevels: [0, 0.382, 0.618, 1, 1.272, 1.618, 2, 2.618, 3.618, 4.236],
    retLevels: [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1, 1.618, 2.618],
  };
  const COLORS = ['#E8B53B', '#FF5A5F', '#2EC4B6', '#3A86FF', '#B983FF', '#FFFFFF', '#111111'];
  const WIDTHS = [1, 1.5, 2, 3];
  const TOOLS = [
    { id: 'select', name: '選択・移動', key: 'v' },
    { id: 'fibext', name: 'フィボ拡張(トレンドベース)', key: '1', pts: 3 },
    { id: 'fibret', name: 'フィボ・リトレースメント', key: '2', pts: 2 },
    { id: 'spiral', name: '黄金螺旋', key: '3', box: true, golden: true },
    { id: 'grect', name: '黄金長方形', key: '4', box: true, golden: true },
    { id: 'phigrid', name: 'ファイグリッド(3分割の黄金比版)', key: '5', box: true },
    { id: 'ruler', name: '黄金分割ルーラー', key: '6', pts: 2 },
    { id: 'fibcircle', name: 'フィボ・サークル', key: '7', pts: 2 },
  ];
  const TOOL = Object.fromEntries(TOOLS.map(t => [t.id, t]));
  const KEY_LEVELS = [0.618, 1.618, 0.382, 2.618];

  const fmt = r => (Math.round(r * 1000) / 1000).toString();
  const clone = o => JSON.parse(JSON.stringify(o));
  const dist2 = (ax, ay, bx, by) => (ax - bx) ** 2 + (ay - by) ** 2;
  function segDist2(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy;
    let t = l ? ((px - x1) * dx + (py - y1) * dy) / l : 0;
    t = Math.max(0, Math.min(1, t));
    return dist2(px, py, x1 + t * dx, y1 + t * dy);
  }
  function hexToRgba(hex, a) {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }

  /* ---------- box shapes (spiral / golden rect / phi grid) ---------- */
  function boxXf(s) {
    const c = Math.cos(s.a), sn = Math.sin(s.a), sx = s.fx ? -1 : 1, sy = s.fy ? -1 : 1;
    return (u, v) => { u *= sx; v *= sy; return [s.cx + u * c - v * sn, s.cy + u * sn + v * c]; };
  }
  function boxCorners(s) {
    const c = Math.cos(s.a), sn = Math.sin(s.a), hw = s.w / 2, hh = s.h / 2;
    return [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([u, v]) => [s.cx + u * c - v * sn, s.cy + u * sn + v * c]);
  }
  function rotHandle(s) {
    const c = Math.cos(s.a), sn = Math.sin(s.a), v = -s.h / 2 - 28;
    return [s.cx - v * sn, s.cy + v * c];
  }
  // golden subdivision: squares spiralling inward (left, top, right, bottom ...)
  function goldenSquares(w, h, n) {
    let x = -w / 2, y = -h / 2, d = w >= h ? 0 : 1;
    const out = [];
    for (let i = 0; i < n; i++) {
      let s, qx, qy;
      if (d === 0) { s = h; qx = x; qy = y; x += s; w -= s; }
      else if (d === 1) { s = w; qx = x; qy = y; y += s; h -= s; }
      else if (d === 2) { s = h; qx = x + w - s; qy = y; w -= s; }
      else { s = w; qx = x; qy = y + h - s; h -= s; }
      if (s < 0.6) break;
      out.push({ qx, qy, s, d });
      d = (d + 1) % 4;
      if (w < 0.3 || h < 0.3) break;
    }
    return out;
  }
  function spiralPts(sq) {
    const pts = [];
    for (const q of sq) {
      const cx = q.d === 0 || q.d === 3 ? q.qx + q.s : q.qx;
      const cy = q.d === 0 || q.d === 1 ? q.qy + q.s : q.qy;
      const a0 = Math.PI + q.d * Math.PI / 2;
      const steps = Math.max(6, Math.min(48, Math.ceil(q.s / 4)));
      for (let i = pts.length ? 1 : 0; i <= steps; i++) {
        const a = a0 + (Math.PI / 2) * (i / steps);
        pts.push([cx + q.s * Math.cos(a), cy + q.s * Math.sin(a)]);
      }
    }
    return pts;
  }

  /* ---------- geometry: everything a shape draws, in world coords ---------- */
  // returns { lines:[{p:[[x,y]...], w, a, dash, closed}], texts:[{x,y,t,align,base}], fills:[{p, a}] }
  function geometry(s, st, view) {
    const G = { lines: [], texts: [], fills: [] };
    const L = (p, o = {}) => G.lines.push(Object.assign({ p, w: 1, a: 1, dash: false, closed: false }, o));
    const T = (x, y, t, align = 'left', base = 'middle') => G.texts.push({ x, y, t, align, base });
    const P = s.pts;
    const levStyle = r => KEY_LEVELS.slice(0, 2).includes(r) ? { w: 1.4, a: 1 } : (r === 0 || r === 1) ? { w: 1, a: 0.95 } : { w: 0.85, a: 0.75 };

    if (s.type === 'fibext' || s.type === 'fibret') {
      let levels, base, span, x0, x1;
      if (s.type === 'fibext') {
        const [A, B, C] = P;
        levels = st.extLevels; span = B[1] - A[1]; base = C[1];
        L([A, B], { dash: true, a: 0.7 }); if (C) L([B, C], { dash: true, a: 0.7 });
        x0 = C[0]; x1 = C[0] + Math.max(Math.abs(B[0] - A[0]), Math.abs(C[0] - B[0]), 120);
      } else {
        const [A, B] = P;
        levels = st.retLevels; span = A[1] - B[1]; base = B[1];
        L([A, B], { dash: true, a: 0.7 });
        x0 = Math.min(A[0], B[0]); x1 = Math.max(A[0], B[0]); if (x1 - x0 < 60) x1 = x0 + 60;
      }
      if (st.extendRight && view) x1 = Math.max(x1, view.w + view.x);
      const ys = levels.slice().sort((a, b) => a - b).map(r => [r, base + span * r]);
      if (st.fills) for (let i = 0; i + 1 < ys.length; i++) {
        const y0 = ys[i][1], y1 = ys[i + 1][1];
        G.fills.push({ p: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], a: i % 2 ? 0.05 : 0.09 });
      }
      for (const [r, y] of ys) {
        L([[x0, y], [x1, y]], levStyle(r));
        if (st.labels) T(x0 - 6, y, fmt(r), 'right');
      }
    } else if (s.type === 'ruler') {
      const [A, B] = P; const dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      const at = r => [A[0] + dx * r, A[1] + dy * r];
      L([A, B], { w: 1.2 });
      L([B, at(1.618)], { dash: true, a: 0.75 });
      const ticks = [[0, 10, 1], [0.382, 9, 1], [0.5, 5, 0.55], [0.618, 12, 1], [1, 10, 1], [1.618, 9, 0.85]];
      for (const [r, tl, a] of ticks) {
        const [x, y] = at(r);
        L([[x - nx * tl, y - ny * tl], [x + nx * tl, y + ny * tl]], { w: r === 0.618 ? 1.6 : 1, a });
        if (st.labels && r !== 0.5) T(x + nx * (tl + 10), y + ny * (tl + 10), fmt(r), 'center');
      }
    } else if (s.type === 'fibcircle') {
      const [A, B] = P; const R = Math.hypot(B[0] - A[0], B[1] - A[1]);
      L([A, B], { dash: true, a: 0.7 });
      for (const r of st.retLevels) {
        if (r <= 0) continue;
        const rr = R * r, n = Math.max(24, Math.min(240, Math.ceil(rr / 3))), p = [];
        for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; p.push([A[0] + rr * Math.cos(a), A[1] + rr * Math.sin(a)]); }
        L(p, Object.assign({ closed: true }, levStyle(r)));
        if (st.labels) T(A[0] + rr * 0.7071 + 4, A[1] - rr * 0.7071 - 4, fmt(r), 'left', 'bottom');
      }
    } else if (TOOL[s.type] && TOOL[s.type].box) {
      const X = boxXf(s), C = boxCorners(s);
      if (s.type === 'phigrid') {
        L(C, { closed: true, w: 1.2 });
        for (const f of [1 / (PHI * PHI), 1 / PHI]) {
          const u = -s.w / 2 + s.w * f, v = -s.h / 2 + s.h * f;
          L([X(u, -s.h / 2), X(u, s.h / 2)], { w: 1 });
          L([X(-s.w / 2, v), X(s.w / 2, v)], { w: 1 });
        }
        if (st.labels) { const k = topCorner(C); T(k[0] + 4, k[1] - 6, '0.382 / 0.618', 'left', 'bottom'); }
      } else {
        const sq = goldenSquares(s.w, s.h, 14);
        const sqLines = s.type === 'spiral' ? { a: 0.32, w: 0.8 } : { a: 0.85, w: 1 };
        L(C, { closed: true, w: s.type === 'grect' ? 1.3 : 0.9, a: s.type === 'grect' ? 1 : 0.45 });
        sq.forEach((q, i) => {
          // the inner edge of each square = a division line
          let a, b;
          if (q.d === 0) { a = [q.qx + q.s, q.qy]; b = [q.qx + q.s, q.qy + q.s]; }
          else if (q.d === 1) { a = [q.qx, q.qy + q.s]; b = [q.qx + q.s, q.qy + q.s]; }
          else if (q.d === 2) { a = [q.qx, q.qy]; b = [q.qx, q.qy + q.s]; }
          else { a = [q.qx, q.qy]; b = [q.qx + q.s, q.qy]; }
          const o = Object.assign({}, sqLines);
          if (s.type === 'grect' && i === 0) o.w = 1.4;
          if (s.type === 'grect' && i > 5) o.a = 0.5;
          L([X(a[0], a[1]), X(b[0], b[1])], o);
        });
        if (s.type === 'spiral') L(spiralPts(sq).map(([u, v]) => X(u, v)), { w: 1.5 });
        if (st.labels && s.type === 'grect') { const k = topCorner(C); T(k[0] + 4, k[1] - 6, '1 : 1.618', 'left', 'bottom'); }
      }
    }
    return G;
  }

  function topCorner(C) { return C.reduce((b, c) => (c[1] < b[1] - 0.5 || (Math.abs(c[1] - b[1]) <= 0.5 && c[0] < b[0]) ? c : b)); }

  function handles(s) {
    if (s.pts) return s.pts.map((p, i) => ({ x: p[0], y: p[1], kind: 'pt', i }));
    const hs = boxCorners(s).map((p, i) => ({ x: p[0], y: p[1], kind: 'corner', i }));
    const r = rotHandle(s); hs.push({ x: r[0], y: r[1], kind: 'rot' });
    return hs;
  }

  function pointInPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  /* ---------- the engine ---------- */
  class PhiEngine {
    constructor(opts = {}) {
      this.settings = Object.assign(clone(DEFAULTS), opts.settings || {});
      this.shapes = opts.shapes || [];
      this.tool = 'select';
      this.sel = null;          // selected shape id
      this.draft = null;        // shape being created
      this.drag = null;
      this.hover = null;
      this.view = { x: 0, y: 0, w: 1e4, h: 1e4 };
      this.undoStack = []; this.redoStack = [];
      this.onChange = opts.onChange || (() => {});   // shapes/settings changed (save)
      this.onRequestRender = opts.onRequestRender || (() => {});
      this.onToolChange = opts.onToolChange || (() => {});
      this.nextId = 1 + this.shapes.reduce((m, s) => Math.max(m, s.id || 0), 0);
    }
    static get TOOLS() { return TOOLS; } static get COLORS() { return COLORS; } static get WIDTHS() { return WIDTHS; }
    static get EXT_ALL() { return EXT_ALL; } static get RET_ALL() { return RET_ALL; } static get DEFAULTS() { return clone(DEFAULTS); }
    static get PHI() { return PHI; }

    snapshot() { this.undoStack.push(JSON.stringify(this.shapes)); if (this.undoStack.length > 200) this.undoStack.shift(); this.redoStack = []; }
    undo() { if (!this.undoStack.length) return; this.redoStack.push(JSON.stringify(this.shapes)); this.shapes = JSON.parse(this.undoStack.pop()); this.afterEdit(); }
    redo() { if (!this.redoStack.length) return; this.undoStack.push(JSON.stringify(this.shapes)); this.shapes = JSON.parse(this.redoStack.pop()); this.afterEdit(); }
    afterEdit() { if (this.sel && !this.get(this.sel)) this.sel = null; this.onChange(); this.onRequestRender(); }
    get(id) { return this.shapes.find(s => s.id === id); }
    setTool(t) { this.cancelDraft(); this.tool = TOOL[t] ? t : 'select'; if (this.tool !== 'select') this.sel = null; this.onToolChange(this.tool); this.onRequestRender(); }
    setSetting(k, v) {
      this.settings[k] = v;
      if ((k === 'color' || k === 'width') && this.sel) { this.snapshot(); this.get(this.sel)[k] = v; }
      this.onChange(); this.onRequestRender();
    }
    toggleLevel(kind, r) {
      const key = kind === 'ext' ? 'extLevels' : 'retLevels', arr = this.settings[key];
      const i = arr.indexOf(r); if (i >= 0) arr.splice(i, 1); else arr.push(r);
      arr.sort((a, b) => a - b); this.onChange(); this.onRequestRender();
    }
    clearAll() { if (!this.shapes.length) return; this.snapshot(); this.shapes = []; this.sel = null; this.afterEdit(); }
    deleteSelected() { if (!this.sel) return false; this.snapshot(); this.shapes = this.shapes.filter(s => s.id !== this.sel); this.sel = null; this.afterEdit(); return true; }
    cancelDraft() { if (this.draft) { this.draft = null; this.onRequestRender(); return true; } return false; }

    newShape(type, x, y) {
      const st = this.settings, base = { id: this.nextId++, type, color: st.color, width: st.width };
      if (TOOL[type].box) return Object.assign(base, { cx: x, cy: y, w: 0, h: 0, a: 0, fx: false, fy: false, ax: x, ay: y });
      const n = TOOL[type].pts; const pts = []; for (let i = 0; i < n; i++) pts.push([x, y]);
      return Object.assign(base, { pts, placed: 1 });
    }
    // box from anchor to point (unrotated)
    sizeBox(s, x, y, keepGolden) {
      let du = x - s.ax, dv = y - s.ay, w = Math.abs(du), h = Math.abs(dv);
      if (keepGolden) { if (w >= h) { w = Math.max(w, h * PHI); h = w / PHI; } else { h = Math.max(h, w * PHI); w = h / PHI; } }
      s.w = w; s.h = h; s.cx = s.ax + (du < 0 ? -w : w) / 2; s.cy = s.ay + (dv < 0 ? -h : h) / 2;
    }

    hitTest(x, y) {
      const tol2 = 7 * 7;
      for (let k = this.shapes.length - 1; k >= 0; k--) {
        const s = this.shapes[k];
        const G = geometry(s, this.settings, this.view);
        for (const ln of G.lines) {
          const p = ln.p; const n = ln.closed ? p.length : p.length - 1;
          for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % p.length]; if (segDist2(x, y, a[0], a[1], b[0], b[1]) < tol2) return s; }
        }
        if (!s.pts && pointInPoly(x, y, boxCorners(s))) return s;
        if (s.pts && G.fills.length) for (const f of G.fills) if (pointInPoly(x, y, f.p)) return s;
      }
      return null;
    }
    handleAt(x, y) {
      const s = this.sel && this.get(this.sel); if (!s) return null;
      for (const h of handles(s)) if (dist2(x, y, h.x, h.y) < 9 * 9) return h;
      return null;
    }
    cursorAt(x, y) {
      if (this.tool !== 'select') return 'crosshair';
      const h = this.handleAt(x, y); if (h) return h.kind === 'rot' ? 'grab' : 'move';
      return this.hitTest(x, y) ? 'move' : 'default';
    }

    /* pointer events, coordinates in overlay space */
    down(x, y, e = {}) {
      if (this.draft) { return this.placeNext(x, y); }
      if (this.tool !== 'select') {
        const s = this.newShape(this.tool, x, y);
        this.draft = s; this.drag = { mode: 'create', sx: x, sy: y, moved: false };
        this.onRequestRender(); return true;
      }
      const h = this.handleAt(x, y);
      if (h) { this.snapshot(); this.drag = { mode: 'handle', h, sx: x, sy: y, orig: clone(this.get(this.sel)) }; return true; }
      const s = this.hitTest(x, y);
      if (s) { this.sel = s.id; this.snapshot(); this.drag = { mode: 'move', sx: x, sy: y, orig: clone(s), moved: false }; this.onRequestRender(); return true; }
      if (this.sel) { this.sel = null; this.onRequestRender(); }
      return false;
    }
    move(x, y, e = {}) {
      this.hover = [x, y];
      const d = this.draft;
      if (d) {
        if (this.drag && this.drag.mode === 'create' && dist2(x, y, this.drag.sx, this.drag.sy) > 16) this.drag.moved = true;
        if (d.pts) { for (let i = d.placed; i < d.pts.length; i++) d.pts[i] = [x, y]; }
        else this.sizeBox(d, x, y, TOOL[d.type].golden);
        this.onRequestRender(); return true;
      }
      const dr = this.drag; if (!dr) return false;
      const s = this.get(this.sel); if (!s) return false;
      const dx = x - dr.sx, dy = y - dr.sy, o = dr.orig;
      if (dr.mode === 'move') {
        dr.moved = true;
        if (s.pts) s.pts = o.pts.map(p => [p[0] + dx, p[1] + dy]); else { s.cx = o.cx + dx; s.cy = o.cy + dy; }
      } else if (dr.h.kind === 'pt') {
        s.pts[dr.h.i] = [o.pts[dr.h.i][0] + dx, o.pts[dr.h.i][1] + dy];
      } else if (dr.h.kind === 'rot') {
        let a = Math.atan2(y - o.cy, x - o.cx) + Math.PI / 2;
        if (e.shift) a = Math.round(a / (Math.PI / 12)) * (Math.PI / 12);
        s.a = a;
      } else if (dr.h.kind === 'corner') {
        const opp = boxCorners(o)[(dr.h.i + 2) % 4];
        const c = Math.cos(o.a), sn = Math.sin(o.a);
        const rx = x - opp[0], ry = y - opp[1];
        let du = rx * c + ry * sn, dv = -rx * sn + ry * c;
        let w = Math.abs(du), h = Math.abs(dv);
        if (TOOL[s.type].golden) {
          if (o.w >= o.h) { w = Math.max(w, h * PHI); h = w / PHI; } else { h = Math.max(h, w * PHI); w = h / PHI; }
        } else if (e.shift && o.w && o.h) { const k = Math.max(w / o.w, h / o.h); w = o.w * k; h = o.h * k; }
        w = Math.max(w, 8); h = Math.max(h, 8);
        const hu = (du < 0 ? -w : w) / 2, hv = (dv < 0 ? -h : h) / 2;
        s.w = w; s.h = h; s.cx = opp[0] + hu * c - hv * sn; s.cy = opp[1] + hu * sn + hv * c;
      }
      this.onRequestRender(); return true;
    }
    up(x, y, e = {}) {
      const dr = this.drag; this.drag = null;
      if (this.draft) {
        if (dr && dr.mode === 'create' && dr.moved) return this.placeNext(x, y);
        return true; // click without drag: next click places the next point
      }
      if (dr) { this.onChange(); this.onRequestRender(); return true; }
      return false;
    }
    placeNext(x, y) {
      const d = this.draft;
      if (d.pts) {
        d.pts[d.placed] = [x, y]; d.placed++;
        for (let i = d.placed; i < d.pts.length; i++) d.pts[i] = [x, y];
        if (d.placed < d.pts.length) { this.onRequestRender(); return true; }
        if (dist2(d.pts[0][0], d.pts[0][1], d.pts[1][0], d.pts[1][1]) < 9) { this.draft = null; this.onRequestRender(); return true; }
        delete d.placed;
      } else {
        this.sizeBox(d, x, y, TOOL[d.type].golden);
        if (d.w < 8 || d.h < 5) { this.draft = null; this.onRequestRender(); return true; }
        delete d.ax; delete d.ay;
      }
      this.snapshot(); this.shapes.push(d); this.sel = d.id; this.draft = null;
      this.tool = 'select'; this.onToolChange('select');
      this.onChange(); this.onRequestRender(); return true;
    }

    key(k, e = {}) {
      const s = this.sel && this.get(this.sel);
      const ctrl = e.ctrl || e.meta;
      if (ctrl && (k === 'z' || k === 'Z')) { e.shift ? this.redo() : this.undo(); return true; }
      if (ctrl && (k === 'y' || k === 'Y')) { this.redo(); return true; }
      if (ctrl) return false;
      if (k === 'Escape') { if (this.cancelDraft()) return true; if (this.tool !== 'select') { this.setTool('select'); return true; } if (this.sel) { this.sel = null; this.onRequestRender(); return true; } return false; }
      if (k === 'Delete' || k === 'Backspace') return this.deleteSelected();
      const t = TOOLS.find(t => t.key === k.toLowerCase()); if (t) { this.setTool(t.id); return true; }
      if (!s) return false;
      const nud = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
      if (nud) { this.snapshot(); const m = e.shift ? 10 : 1; this.moveBy(s, nud[0] * m, nud[1] * m); this.afterEdit(); return true; }
      const kl = k.toLowerCase();
      if (kl === 'r' && !s.pts) { this.snapshot(); s.a += (e.shift ? -1 : 1) * Math.PI / 2; this.afterEdit(); return true; }
      if (kl === 'f' && !s.pts) { this.snapshot(); if (e.shift) s.fy = !s.fy; else s.fx = !s.fx; this.afterEdit(); return true; }
      if (kl === 'd') { this.snapshot(); const c = clone(s); c.id = this.nextId++; this.moveBy(c, 24, 24); this.shapes.push(c); this.sel = c.id; this.afterEdit(); return true; }
      return false;
    }
    moveBy(s, dx, dy) { if (s.pts) s.pts = s.pts.map(p => [p[0] + dx, p[1] + dy]); else { s.cx += dx; s.cy += dy; } }
    rotateSelected(dir = 1) { const s = this.sel && this.get(this.sel); if (!s || s.pts) return; this.snapshot(); s.a += dir * Math.PI / 2; this.afterEdit(); }
    flipSelected(vertical) { const s = this.sel && this.get(this.sel); if (!s || s.pts) return; this.snapshot(); if (vertical) s.fy = !s.fy; else s.fx = !s.fx; this.afterEdit(); }

    /* rendering; ctx already scaled for devicePixelRatio and translated so overlay (0,0) is origin */
    render(ctx, view) {
      if (view) this.view = view;
      const all = this.draft ? this.shapes.concat([this.draft]) : this.shapes;
      for (const s of all) this.drawShape(ctx, s, s.id === this.sel);
      const s = this.sel && this.get(this.sel);
      if (s) this.drawHandles(ctx, s);
      if (this.draft && this.draft.pts) {
        const p = this.draft.pts.slice(0, this.draft.placed);
        p.forEach(q => this.drawDot(ctx, q[0], q[1], this.draft.color));
      }
    }
    drawShape(ctx, s, selected) {
      if (s.pts && s.placed === 1 && s.type === 'fibext') {
        // only A placed yet: show the rubber band
        ctx.save(); ctx.strokeStyle = s.color; ctx.lineWidth = s.width; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(s.pts[0][0], s.pts[0][1]); ctx.lineTo(s.pts[1][0], s.pts[1][1]); ctx.stroke(); ctx.restore(); return;
      }
      const G = geometry(s, this.settings, this.view);
      ctx.save();
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      for (const f of G.fills) {
        ctx.fillStyle = hexToRgba(s.color, f.a);
        ctx.beginPath(); f.p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fill();
      }
      if (selected) {
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        for (const ln of G.lines) { ctx.lineWidth = s.width * ln.w + 4; this.path(ctx, ln); ctx.stroke(); }
      }
      for (const ln of G.lines) {
        ctx.strokeStyle = hexToRgba(s.color, ln.a); ctx.lineWidth = s.width * ln.w;
        ctx.setLineDash(ln.dash ? [6, 5] : []);
        this.path(ctx, ln); ctx.stroke();
      }
      ctx.setLineDash([]);
      if (G.texts.length) {
        ctx.font = '600 12px "Segoe UI", system-ui, -apple-system, "Hiragino Sans", "Yu Gothic UI", sans-serif';
        const dark = isDark(s.color);
        for (const t of G.texts) {
          ctx.textAlign = t.align; ctx.textBaseline = t.base;
          ctx.lineWidth = 3; ctx.strokeStyle = dark ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.65)';
          ctx.strokeText(t.t, t.x, t.y); ctx.fillStyle = s.color; ctx.fillText(t.t, t.x, t.y);
        }
      }
      ctx.restore();
    }
    path(ctx, ln) { ctx.beginPath(); ln.p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); if (ln.closed) ctx.closePath(); }
    drawDot(ctx, x, y, color) { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    drawHandles(ctx, s) {
      ctx.save();
      if (!s.pts) {
        const c = boxCorners(s), top = [(c[0][0] + c[1][0]) / 2, (c[0][1] + c[1][1]) / 2], r = rotHandle(s);
        ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(r[0], r[1]); ctx.stroke(); ctx.setLineDash([]);
      }
      for (const h of handles(s)) {
        ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1b1b1f'; ctx.lineWidth = 1.5;
        ctx.beginPath();
        if (h.kind === 'rot') ctx.arc(h.x, h.y, 5.5, 0, Math.PI * 2); else ctx.rect(h.x - 4.5, h.y - 4.5, 9, 9);
        ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
  }
  function isDark(hex) { const n = parseInt(hex.slice(1), 16); return ((n >> 16) & 255) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11 < 70; }

  PhiEngine.geometry = geometry; PhiEngine.goldenSquares = goldenSquares; PhiEngine.handles = handles;
  global.PhiEngine = PhiEngine;
})(typeof window !== 'undefined' ? window : globalThis);
