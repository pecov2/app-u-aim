(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321', PHI = (1 + Math.sqrt(5)) / 2;
  function f(n) { return n.toFixed(1); }
  function circ(x, y, r, c, w) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="' + (c || K) + '" stroke-width="' + (w || 2) + '"/>'; }
  function line(a, b, c, w) { return '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + (c || K) + '" stroke-width="' + (w || 2) + '"/>'; }
  function hexPts(cx, cy, r, n, rot) { var p = []; for (var i = 0; i < n; i++) { var a = (rot || 0) + i * 2 * Math.PI / n; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return p; }
  function poly(p, fill, c) { return '<path d="M' + p.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join('L') + 'Z" fill="' + (fill || 'none') + '" stroke="' + (c || K) + '" stroke-width="2.4" stroke-linejoin="round"/>'; }
  // 花のパターンの円の中心(三角格子)
  function flowerCenters(r, rings) {
    var out = [], seen = {};
    for (var q = -rings; q <= rings; q++) for (var s = -rings; s <= rings; s++) {
      var t = -q - s; if (Math.abs(t) > rings) continue;
      var x = r * (q + s / 2), y = r * s * Math.sqrt(3) / 2, k = Math.round(x) + ',' + Math.round(y);
      if (!seen[k]) { seen[k] = 1; out.push([150 + x, 150 + y, Math.max(Math.abs(q), Math.abs(s), Math.abs(t))]); }
    }
    return out.sort(function (a, b) { return a[2] - b[2]; });
  }
  var G = {
    vesica: ['ヴェシカ・パイシス', 'Vesica Piscis', '同じ大きさの2つの円が、たがいの中心を通るように重なった形。重なりの部分は「魚の浮き袋」という意味の名で呼ばれ、キリスト教では魚(イクトゥス)のしるしや、聖なる門の象徴とされました。すべての形の「はじまり」とも語られます。', function () { return circ(120, 150, 60, '#9B6FC4', 3) + circ(180, 150, 60, '#9B6FC4', 3) + '<path d="M150 98A60 60 0 0 1 150 202A60 60 0 0 1 150 98Z" fill="#DCCFF6" fill-opacity=".6"/>'; }],
    seed: ['シード・オブ・ライフ', 'Seed of Life', '中心の円のまわりに6つの円が重なる、7つの円の形。創世記の「7日間の創造」になぞらえて語られることがあり、花のような形が「いのちの種」と呼ばれます。', function () { var o = ''; flowerCenters(50, 1).forEach(function (c) { o += circ(c[0], c[1], 50, '#E5502E', 2.4); }); return o + circ(150, 150, 100, K, 3); }],
    flower: ['フラワー・オブ・ライフ', 'Flower of Life', '同じ大きさの円を、規則正しく重ねていった模様。エジプトのアビドスにある神殿の柱にも描かれていて(描かれた年代ははっきりしていません)、レオナルド・ダ・ヴィンチもこの形を研究しました。1990年代以降、ニューエイジ思想のなかで「宇宙の設計図」として広く知られるようになりました。', function () { var o = ''; flowerCenters(32, 2).forEach(function (c) { o += circ(c[0], c[1], 32, c[2] === 0 ? '#E5502E' : '#9B6FC4', 2); }); return o + circ(150, 150, 96, K, 3) + circ(150, 150, 100, K, 2); }],
    fruit: ['フルーツ・オブ・ライフ', 'Fruit of Life', 'フラワー・オブ・ライフの中から、重ならない13の円を取りだした形。この13の円の中心を結ぶと、メタトロンキューブが現れます。', function () { var o = '', R = 28; var pts = [[150, 150]].concat(hexPts(150, 150, 2 * R, 6, -Math.PI / 2), hexPts(150, 150, 4 * R, 6, -Math.PI / 2)); pts.forEach(function (p) { o += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + R + '" fill="#F5D66D" fill-opacity=".35" stroke="#F2A33A" stroke-width="2.4"/>'; }); return o; }],
    metatron: ['メタトロンキューブ', "Metatron's Cube", 'フルーツ・オブ・ライフの13の円の中心を、すべて直線で結んだ図形。この中に、5つのプラトン立体の形がすべて隠れているといわれます。名前は、ユダヤ教の伝承に登場する天使メタトロンから。', function () { var o = '', R = 28; var pts = [[150, 150]].concat(hexPts(150, 150, 2 * R, 6, -Math.PI / 2), hexPts(150, 150, 4 * R, 6, -Math.PI / 2)); for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) o += line(pts[i], pts[j], '#3C64C8', 1.1); pts.forEach(function (p) { o += circ(p[0], p[1], R, '#7FA9D9', 1.6); }); return o; }],
    merkaba: ['マカバ', 'Merkaba', '上向きと下向きの2つの正四面体が組みあわさった立体(星型八面体)。平面に描くと六芒星になります。ニューエイジ思想では、光の「乗りもの」として、魂を高い次元へ運ぶものと語られます。もとはヘブライ語で、預言者エゼキエルが見た神の「戦車」をさす言葉です。', function () { var a = hexPts(150, 150, 110, 3, -Math.PI / 2), b = hexPts(150, 150, 110, 3, Math.PI / 2); return poly(a, '#F5D66D', K) + poly(b, '#9B6FC4', K).replace('fill="#9B6FC4"', 'fill="#9B6FC4" fill-opacity=".55"') + line(a[0], [150, 150], K, 1.4) + line(a[1], [150, 150], K, 1.4) + line(a[2], [150, 150], K, 1.4) + line(b[0], [150, 150], '#fff', 1.4) + line(b[1], [150, 150], '#fff', 1.4) + line(b[2], [150, 150], '#fff', 1.4); }],
    sri: ['シュリ・ヤントラ', 'Sri Yantra', 'インドのタントラの伝統で、女神の宇宙をあらわす図形。上向きの4つと下向きの5つ、あわせて9つの三角形が重なり、中心の一点(ビンドゥ)から宇宙が広がる姿を描くといわれます。', function () { var o = circ(150, 150, 120, K, 3) + circ(150, 150, 110, '#F5C2D6', 2); [[-1, 96, 40], [-1, 70, 72], [-1, 50, 100], [-1, 30, 116], [1, 100, 30], [1, 78, 60], [1, 56, 86], [1, 34, 108], [1, 16, 120]].forEach(function (t) { var d = t[0], h = t[1], w = h * 1.05; o += poly([[150, 150 + d * -h], [150 - w, 150 + d * (h * .55)], [150 + w, 150 + d * (h * .55)]], 'none', d > 0 ? '#E5502E' : '#3C64C8'); }); return o + '<circle cx="150" cy="150" r="4" fill="#E5502E"/>'; }]
  };
  var GO = ['vesica', 'seed', 'flower', 'fruit', 'metatron', 'merkaba', 'sri'], gs = 'flower';
  function geo() {
    var g = G[gs];
    $('#gsvg').innerHTML = '<svg viewBox="0 0 300 300" class="draw" role="img" aria-label="' + g[0] + 'の図">' + g[3]() + '</svg>';
    $('#ginfo').innerHTML = '<p class="en">' + g[1] + '</p><h3>' + g[0] + '</h3><p>' + g[2] + '</p>';
    document.querySelectorAll('#gbtn .chip').forEach(function (b) { b.classList.toggle('on', b.dataset.g === gs); b.setAttribute('aria-pressed', b.dataset.g === gs); });
  }
  $('#gbtn').innerHTML = GO.map(function (k) { return '<button class="chip" type="button" data-g="' + k + '">' + G[k][0] + '</button>'; }).join('');
  $('#gbtn').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) { gs = b.dataset.g; geo(); } });
  geo();

  // プラトン立体(平面の投影図)
  function proj(V, E, rx, ry, col) {
    var o = '', P = V.map(function (v) {
      var x = v[0], y = v[1], z = v[2], c = Math.cos(rx), s = Math.sin(rx), y1 = y * c - z * s, z1 = y * s + z * c; c = Math.cos(ry); s = Math.sin(ry); var x2 = x * c + z1 * s;
      return [60 + x2 * 38, 60 + y1 * 38];
    });
    E.forEach(function (e) { o += line(P[e[0]], P[e[1]], col, 2.2); }); P.forEach(function (p) { o += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="2.6" fill="' + K + '"/>'; });
    return o;
  }
  function edges(V, d) { var E = []; for (var i = 0; i < V.length; i++) for (var j = i + 1; j < V.length; j++) { var a = V[i], b = V[j], l = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); if (Math.abs(l - d) < 1e-3) E.push([i, j]); } return E; }
  function norm(V) { var m = Math.max.apply(null, V.map(function (v) { return Math.hypot(v[0], v[1], v[2]); })); return V.map(function (v) { return [v[0] / m, v[1] / m, v[2] / m]; }); }
  var tet = norm([[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]]), cube = norm([[-1, -1, -1], [-1, -1, 1], [-1, 1, -1], [-1, 1, 1], [1, -1, -1], [1, -1, 1], [1, 1, -1], [1, 1, 1]]), oct = norm([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]);
  var ico = [], dod = [], p = PHI, q = 1 / PHI;
  [[0, 1, p], [0, -1, p], [0, 1, -p], [0, -1, -p]].forEach(function (v) { ico.push(v, [v[1], v[2], v[0]], [v[2], v[0], v[1]]); });
  [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]].forEach(function (v) { dod.push(v); });
  [[0, q, p], [0, -q, p], [0, q, -p], [0, -q, -p]].forEach(function (v) { dod.push(v, [v[1], v[2], v[0]], [v[2], v[0], v[1]]); });
  ico = norm(ico); dod = norm(dod);
  function minEdge(V) { var m = 9; for (var i = 0; i < V.length; i++) for (var j = i + 1; j < V.length; j++) { var l = Math.hypot(V[i][0] - V[j][0], V[i][1] - V[j][1], V[i][2] - V[j][2]); if (l < m) m = l; } return m; }
  var PL = [['正四面体', '火', 4, tet, '#E5502E'], ['正六面体(立方体)', '地', 6, cube, '#7FA05B'], ['正八面体', '風', 8, oct, '#F5D66D'], ['正二十面体', '水', 20, ico, '#7FA9D9'], ['正十二面体', '宇宙(エーテル)', 12, dod, '#9B6FC4']];
  PL.forEach(function (s) { s.push(edges(s[3], minEdge(s[3]))); });
  var ang = 0;
  function solids() { $('#solids').innerHTML = PL.map(function (s) { return '<div class="sd" style="--c:' + s[4] + '"><svg viewBox="0 0 120 120" aria-hidden="true">' + proj(s[3], s[5], ang * .7 + .5, ang + .3, s[4]) + '</svg><b>' + s[0] + '</b><small>面の数 ' + s[2] + '・元素「' + s[1] + '」</small></div>'; }).join(''); }
  solids();
  var reduce = false;
  if (!reduce) setInterval(function () { ang += .02; solids(); }, 60);

  // 黄金比とひまわり
  function spiral() {
    var x = 10, y = 50, w = 280, h = 280 / PHI, rects = '', arcs = '', C = ['#F5D66D', '#F5C2D6', '#CFE1F5', '#B9D19E', '#DCCFF6', '#F8C4A8'];
    for (var k = 0; k < 10; k++) {
      var m = k % 4, s, sq, c, p0, p1;
      if (m === 0) { s = h; sq = [x, y]; c = [x + s, y + s]; p0 = [x, y + s]; p1 = [x + s, y]; x += s; w -= s; }
      else if (m === 1) { s = w; sq = [x, y]; c = [x, y + s]; p0 = [x, y]; p1 = [x + s, y + s]; y += s; h -= s; }
      else if (m === 2) { s = h; sq = [x + w - s, y]; c = [x + w - s, y]; p0 = [x + w, y]; p1 = [x + w - s, y + s]; w -= s; }
      else { s = w; sq = [x, y + h - s]; c = [x + s, y + h - s]; p0 = [x + s, y + h]; p1 = [x, y + h - s]; h -= s; }
      rects += '<rect x="' + f(sq[0]) + '" y="' + f(sq[1]) + '" width="' + f(s) + '" height="' + f(s) + '" fill="' + C[k % 6] + '" fill-opacity=".55" stroke="' + K + '" stroke-width="1.4"/>';
      arcs += '<path d="M' + f(p0[0]) + ' ' + f(p0[1]) + 'A' + f(s) + ' ' + f(s) + ' 0 0 1 ' + f(p1[0]) + ' ' + f(p1[1]) + '" fill="none" stroke="#E5502E" stroke-width="3" stroke-linecap="round"/>';
    }
    $('#spiral').innerHTML = rects + arcs;
  }
  spiral();
  function sunflower() {
    var deg = +$('#angle').value, o = '';
    for (var i = 1; i < 380; i++) { var r = 6.9 * Math.sqrt(i), t = i * deg * Math.PI / 180; o += '<circle cx="' + f(150 + r * Math.cos(t)) + '" cy="' + f(150 + r * Math.sin(t)) + '" r="3.4" fill="' + (i % 2 ? '#F2A33A' : '#8A5A3C') + '"/>'; }
    $('#sun').innerHTML = o; $('#angv').textContent = deg.toFixed(1) + '°' + (Math.abs(deg - 137.5) < .15 ? '(黄金角!)' : '');
  }
  $('#angle').addEventListener('input', sunflower); sunflower();
})();
