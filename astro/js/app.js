(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, A = window.ASTRO, S = window.SIGNS, P = window.PLANETS, PO = window.P_ORDER, AS = window.ASPECTS, K = '#2A2321', T = '︎';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function signOf(l) { return Math.floor(A.rev(l) / 30); }
  function deg(l) { var x = A.rev(l) % 30, d = Math.floor(x), m = Math.floor((x - d) * 60); return d + '°' + (m < 10 ? '0' : '') + m + '′'; }
  function gl(k) { return P[k][2] + T; }
  function diff(a, b) { var d = Math.abs(A.rev(a - b)); return d > 180 ? 360 - d : d; }
  // 日本の夏時間(1948〜1951年)
  function dst(y, m, d) { var r = { 1948: [[5, 1], [9, 11]], 1949: [[4, 2], [9, 10]], 1950: [[5, 6], [9, 9]], 1951: [[5, 5], [9, 8]] }[y]; if (!r) return 0; var v = m * 100 + d; return v > r[0][0] * 100 + r[0][1] && v <= r[1][0] * 100 + r[1][1] ? 1 : 0; }
  function toUTC(ds, ts) { var p = ds.split('-').map(Number), t = (ts || '12:00').split(':').map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2], t[0] - 9 - dst(p[0], p[1], p[2]), t[1])); }

  // ---- ホロスコープの円 ----
  function wheel(c, opt) {
    var asc = c.houses ? c.houses.asc : 0, o = '';
    function pt(l, r) { var th = (180 + (l - asc)) * Math.PI / 180; return [r * Math.cos(th), -r * Math.sin(th)]; }
    function f(n) { return n.toFixed(1); }
    o += '<circle r="290" fill="#FDFBF7" stroke="' + K + '" stroke-width="3"/>';
    for (var i = 0; i < 12; i++) {
      var a0 = i * 30, a1 = a0 + 30, p0 = pt(a0, 290), p1 = pt(a1, 290), q0 = pt(a0, 240), q1 = pt(a1, 240);
      o += '<path d="M' + f(p0[0]) + ' ' + f(p0[1]) + 'A290 290 0 0 0 ' + f(p1[0]) + ' ' + f(p1[1]) + 'L' + f(q1[0]) + ' ' + f(q1[1]) + 'A240 240 0 0 1 ' + f(q0[0]) + ' ' + f(q0[1]) + 'Z" fill="' + S[i][11] + '" fill-opacity=".28" stroke="' + K + '" stroke-width="1.5"/>';
      var g = pt(a0 + 15, 265);
      o += '<text x="' + f(g[0]) + '" y="' + f(g[1] + 9) + '" text-anchor="middle" font-size="26" fill="' + K + '">' + S[i][2] + '</text>';
      for (var t = 5; t < 30; t += 5) { var u0 = pt(a0 + t, 240), u1 = pt(a0 + t, t % 10 ? 234 : 230); o += '<line x1="' + f(u0[0]) + '" y1="' + f(u0[1]) + '" x2="' + f(u1[0]) + '" y2="' + f(u1[1]) + '" stroke="' + K + '" stroke-width="1"/>'; }
    }
    o += '<circle r="240" fill="none" stroke="' + K + '" stroke-width="2"/><circle r="110" fill="#fff" stroke="' + K + '" stroke-width="2"/>';
    if (c.houses) {
      var cu = c.houses.cusp;
      cu.forEach(function (l, i) {
        var a = pt(l, 240), b = pt(l, 110), main = i % 3 === 0, mid = pt(l + (diff(cu[(i + 1) % 12], l)) / 2, 124);
        o += '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + K + '" stroke-width="' + (main ? 3 : 1) + '"' + (main ? '' : ' stroke-dasharray="4 4"') + '/>';
        o += '<text x="' + f(mid[0]) + '" y="' + f(mid[1] + 5) + '" text-anchor="middle" font-size="13" font-weight="900" fill="#8B7F78">' + (i + 1) + '</text>';
      });
      [['ASC', c.houses.asc], ['MC', c.houses.mc]].forEach(function (x) { var p = pt(x[1], 300); o += '<text x="' + f(p[0]) + '" y="' + f(p[1] + 5) + '" text-anchor="middle" font-size="14" font-weight="900" fill="#E5502E">' + x[0] + '</text>'; });
    }
    // 天体(重なりをずらす)
    var ks = PO.filter(function (k) { return c.planets[k]; }), pos = ks.map(function (k) { return { k: k, l: c.planets[k].lon, d: c.planets[k].lon }; }).sort(function (a, b) { return a.l - b.l; });
    for (var it = 0; it < 30; it++) {
      var moved = false;
      for (var j = 0; j < pos.length; j++) {
        var a = pos[j], b = pos[(j + 1) % pos.length], gap = A.rev(b.d - a.d);
        if (pos.length > 1 && gap < 8) { a.d -= (8 - gap) / 2; b.d += (8 - gap) / 2; moved = true; }
      }
      if (!moved) break;
    }
    // アスペクト線
    var asp = aspects(c, true);
    asp.forEach(function (x) { var a = pt(c.planets[x.a].lon, 108), b = pt(c.planets[x.b].lon, 108); o += '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="' + x.t[5] + '" stroke-width="1.8" opacity=".75"' + (x.t[2] === 90 || x.t[2] === 180 ? '' : ' stroke-dasharray="6 3"') + '/>'; });
    pos.forEach(function (p) {
      var g = pt(p.d, 196), tk0 = pt(p.l, 240), tk1 = pt(p.l, 226), rt = c.planets[p.k].retro && p.k !== 'node';
      o += '<line x1="' + f(tk0[0]) + '" y1="' + f(tk0[1]) + '" x2="' + f(tk1[0]) + '" y2="' + f(tk1[1]) + '" stroke="' + K + '" stroke-width="2.5"/>';
      o += '<g class="pg" data-k="' + p.k + '" tabindex="0" role="button" aria-label="' + P[p.k][0] + ' ' + S[signOf(p.l)][0] + deg(p.l) + '"><circle cx="' + f(g[0]) + '" cy="' + f(g[1]) + '" r="17" fill="#fff" stroke="' + K + '" stroke-width="2"/><text x="' + f(g[0]) + '" y="' + f(g[1] + 7) + '" text-anchor="middle" font-size="21" fill="' + K + '">' + gl(p.k) + '</text>' + (rt ? '<text x="' + f(g[0] + 15) + '" y="' + f(g[1] + 16) + '" font-size="11" font-weight="900" fill="#E5502E">R</text>' : '') + '</g>';
    });

    return '<svg viewBox="-320 -320 640 640" role="img" aria-label="' + esc(opt && opt.label || 'ホロスコープ') + '">' + o + '</svg>';
  }
  function aspects(c, noNode) {
    var ks = PO.filter(function (k) { return c.planets[k] && !(noNode && k === 'node'); }), out = [];
    for (var i = 0; i < ks.length; i++) for (var j = i + 1; j < ks.length; j++) {
      var d = diff(c.planets[ks[i]].lon, c.planets[ks[j]].lon);
      AS.forEach(function (t) { var orb = Math.abs(d - t[2]); if (orb <= t[3]) out.push({ a: ks[i], b: ks[j], t: t, orb: orb }); });
    }
    return out.sort(function (a, b) { return a.orb - b.orb; });
  }
  function houseOf(l, cu) { for (var i = 0; i < 12; i++) { var a = cu[i], b = cu[(i + 1) % 12]; if (A.rev(l - a) < A.rev(b - a)) return i; } return 0; }

  // ---- 出生図 ----
  var sel = $('#place');
  sel.innerHTML = window.PLACES.map(function (p, i) { return '<option value="' + i + '"' + (p[0] === '東京' ? ' selected' : '') + '>' + p[0] + '</option>'; }).join('');
  $('#notime').addEventListener('change', function () { $('#btime').disabled = this.checked; });
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var ds = $('#bdate').value; if (!ds) { $('#msg').textContent = '生年月日を入れてください。'; return; }
    var y = +ds.slice(0, 4); if (y < 1900 || y > 2099) { $('#msg').textContent = '1900年〜2099年の日付で入れてください。'; return; }
    $('#msg').textContent = '';
    var nt = $('#notime').checked || !$('#btime').value, pl = window.PLACES[+sel.value];
    var date = toUTC(ds, nt ? '12:00' : $('#btime').value), c = A.chart(date, nt ? null : pl[1], pl[2]);
    var moonAmb = nt && (signOf(A.chart(toUTC(ds, '00:00')).planets.moon.lon) !== signOf(A.chart(toUTC(ds, '23:59')).planets.moon.lon));
    render(c, nt, moonAmb, ds, pl[0]);
  });
  function bigcard(lbl, en, s, sub) { var x = S[s]; return '<button class="big" data-s="' + s + '" style="--c:' + x[11] + '"><span class="bl">' + lbl + '<small>' + en + '</small></span><span class="bg">' + x[2] + '</span><b>' + x[0] + '</b><span class="bs">' + sub + '</span></button>'; }
  function render(c, nt, moonAmb, ds, place) {
    var pl = c.planets, h = c.houses, o = '';
    o += '<p class="note">' + ds.replace(/-/g, '/') + (nt ? '(時刻不明・正午で計算)' : ' ' + $('#btime').value) + '・' + place + 'で計算しました。</p>';
    o += '<div class="bigs">' + bigcard('太陽星座', 'Sun', signOf(pl.sun.lon), deg(pl.sun.lon) + '・本質') + bigcard('月星座', 'Moon', signOf(pl.moon.lon), deg(pl.moon.lon) + '・心' + (moonAmb ? '<em>※この日は月が星座を移動。生まれた時刻で変わります</em>' : '')) +
      (h ? bigcard('アセンダント', 'ASC', signOf(h.asc), deg(h.asc) + '・第一印象') : '<div class="big off"><span class="bl">アセンダント<small>ASC</small></span><span class="bg">?</span><b>時刻が必要</b><span class="bs">生まれた時刻がわかると、ASCとハウスも出せます。</span></div>') + '</div>';
    o += '<div class="chart"><div class="wheel" id="w1">' + wheel(c, { label: 'あなたのホロスコープ', center: '時刻不明' }) + '</div><div class="ptab">' + ptable(c) + '</div></div>';
    o += balance(c);
    var as = aspects(c, true).slice(0, 10);
    o += '<h3 class="h3"><span class="en">Aspects</span>おもなアスペクト(天体どうしの角度)</h3><div class="asps">' + (as.length ? as.map(function (x) { return '<div class="asp" style="--c:' + x.t[5] + '"><b>' + gl(x.a) + ' ' + P[x.a][0] + ' <i>' + x.t[4] + '</i> ' + gl(x.b) + ' ' + P[x.b][0] + '</b><span>' + x.t[0] + '(誤差' + x.orb.toFixed(1) + '°)</span><p>' + aspText(x) + '</p></div>'; }).join('') : '<p>目立ったアスペクトはありません。</p>') + '</div>';
    if (h && h.sys === 'equal') o += '<p class="note">高緯度のため、ハウスはイコールハウス法で計算しています。</p>';
    $('#result').innerHTML = o; $('#result').hidden = false;
    $('#result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function aspText(x) {
    var a = P[x.a][3], b = P[x.b][3], t = x.t[2];
    if (t === 0) return '「' + a + '」と「' + b + '」がひとつに重なり、強めあいます。';
    if (t === 120 || t === 60) return '「' + a + '」と「' + b + '」が' + (t === 120 ? '自然に' : 'ほどよく') + '助けあう、恵みの角度です。';
    return '「' + a + '」と「' + b + '」が' + (t === 90 ? 'ぶつかりあい、' : '引っぱりあい、') + '葛藤のなかから成長の力が生まれます。';
  }
  function ptable(c) {
    var h = c.houses;
    return '<table><thead><tr><th>天体</th><th>星座</th><th>度数</th>' + (h ? '<th>ハウス</th>' : '') + '</tr></thead><tbody>' + PO.map(function (k) {
      var l = c.planets[k].lon, s = signOf(l);
      return '<tr data-k="' + k + '"><td><span class="g">' + gl(k) + '</span>' + P[k][0] + (c.planets[k].retro && k !== 'node' ? '<span class="r" title="逆行">R</span>' : '') + '</td><td><span class="g">' + S[s][2] + '</span>' + S[s][0] + '</td><td>' + deg(l) + '</td>' + (h ? '<td>' + (houseOf(l, h.cusp) + 1) + '</td>' : '') + '</tr>';
    }).join('') + '</tbody></table>';
  }
  function balance(c) {
    var el = { '火': 0, '地': 0, '風': 0, '水': 0 }, md = { '活動': 0, '不動': 0, '柔軟': 0 }, w = { sun: 3, moon: 3, mercury: 2, venus: 2, mars: 2, jupiter: 1, saturn: 1, uranus: .5, neptune: .5, pluto: .5 }, tot = 0;
    Object.keys(w).forEach(function (k) { var s = S[signOf(c.planets[k].lon)]; el[s[5]] += w[k]; md[s[6]] += w[k]; tot += w[k]; });
    var top = Object.keys(el).sort(function (a, b) { return el[b] - el[a]; })[0];
    function bars(o, col) { return Object.keys(o).map(function (k) { return '<div class="bar"><span>' + k + '</span><i><b style="width:' + (o[k] / tot * 100).toFixed(0) + '%;background:' + (col ? window.ELEMENTS[k][1] : '#9B6FC4') + '"></b></i></div>'; }).join(''); }
    return '<div class="bal"><div><h3 class="h3"><span class="en">Elements</span>4元素のバランス</h3>' + bars(el, 1) + '<p class="small">いちばん多いのは<b>「' + top + '」</b>。' + window.ELEMENTS[top][0] + '</p></div><div><h3 class="h3"><span class="en">Modes</span>3区分のバランス</h3>' + bars(md) + '<p class="small">太陽と月は重みを大きめにして数えています。</p></div></div>';
  }

  // ---- 今日の空 ----
  function today() {
    var now = new Date(), c = A.chart(now), pl = c.planets, ph = A.rev(pl.moon.lon - pl.sun.lon);
    var phase = ph < 22.5 || ph >= 337.5 ? '新月のころ' : ph < 67.5 ? '三日月のころ' : ph < 112.5 ? '上弦のころ' : ph < 157.5 ? '満ちていく月' : ph < 202.5 ? '満月のころ' : ph < 247.5 ? '欠けていく月' : ph < 292.5 ? '下弦のころ' : '有明の月';
    var rs = PO.filter(function (k) { return pl[k].retro && k !== 'node'; });
    var jst = new Date(now.getTime() + 9 * 36e5);
    $('#today').innerHTML = '<div class="chart"><div class="wheel">' + wheel(c, { label: 'いまの天体配置', center: 'NOW' }) + '</div><div><p class="stamp">' + jst.getUTCFullYear() + '年' + (jst.getUTCMonth() + 1) + '月' + jst.getUTCDate() + '日 ' + jst.getUTCHours() + ':' + ('0' + jst.getUTCMinutes()).slice(-2) + '(日本時間)</p>' +
      '<div class="now"><div><b>太陽</b>' + S[signOf(pl.sun.lon)][0] + '</div><div><b>月</b>' + S[signOf(pl.moon.lon)][0] + '<small>' + phase + '</small></div><div><b>逆行中</b>' + (rs.length ? rs.map(function (k) { return P[k][0]; }).join('・') : 'なし') + '</div></div>' +
      '<p class="small">月がいる星座は約2.5日ごとに変わり、その日の空気をつくるといわれます。いまの月は<b>' + S[signOf(pl.moon.lon)][0] + '</b>。テーマは「' + S[signOf(pl.moon.lon)][8] + '」です。逆行は、地球から見て天体が後ろへ進むように見える時期で、その天体のテーマを「見直す」ときとされます。</p>' + ptable(c) + '</div></div>';
  }
  today();
  $('#refresh').addEventListener('click', today);

  // ---- 12星座 ----
  $('#signs').innerHTML = S.map(function (s, i) { return '<button class="sg" data-s="' + i + '" style="--c:' + s[11] + '"><span class="gg">' + s[2] + '</span><b>' + s[0] + '</b><small>' + s[4] + '</small><span class="tg">' + s[5] + '・' + s[6] + '</span></button>'; }).join('');
  function openSign(i) {
    var s = S[i];
    $('#dlgBody').innerHTML = '<div class="dh" style="--c:' + s[11] + '"><span class="gg">' + s[2] + '</span><div><p class="en">' + s[1] + '</p><h2>' + s[0] + '</h2><p class="small">' + s[4] + '</p></div></div>' +
      '<div class="facts"><div><b>元素</b>' + s[5] + '</div><div><b>区分</b>' + s[6] + '</div><div><b>支配星</b>' + s[7] + '</div><div><b>キーワード</b>' + s[8] + '</div></div>' +
      '<h3>性格</h3><p>' + s[9] + '</p><h3>神話</h3><p>' + s[10] + '</p><h3>' + s[5] + 'の星座とは</h3><p>' + window.ELEMENTS[s[5]][0] + ' ' + window.MODES[s[6]] + '</p>' +
      '<p class="small">同じ元素の仲間:' + S.filter(function (x) { return x[5] === s[5] && x !== s; }).map(function (x) { return x[0]; }).join('・') + '</p>';
    $('#dlg').showModal();
  }
  function openPlanet(k) {
    var p = P[k];
    $('#dlgBody').innerHTML = '<div class="dh"><span class="gg">' + gl(k) + '</span><div><p class="en">' + p[1] + '</p><h2>' + p[0] + '</h2><p class="small">' + p[5] + '</p></div></div><h3>' + p[3] + '</h3><p>' + p[4] + '</p>';
    $('#dlg').showModal();
  }
  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-s]'); if (s && !e.target.closest('dialog')) { openSign(+s.dataset.s); return; }
    var k = e.target.closest('[data-k]'); if (k && !e.target.closest('dialog')) openPlanet(k.dataset.k);
  });
  document.addEventListener('keydown', function (e) { var k = e.target.closest && e.target.closest('g[data-k]'); if (k && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openPlanet(k.dataset.k); } });
  $('#dlgX').addEventListener('click', function () { $('#dlg').close(); });
  $('#dlg').addEventListener('click', function (e) { if (e.target === this) this.close(); });

  // ---- 天体・ハウス・アスペクト ----
  var TABS = {
    planets: PO.map(function (k) { var p = P[k]; return '<div class="lx"><span class="gg">' + gl(k) + '</span><div><b>' + p[0] + '<small>' + p[1] + '</small></b><em>' + p[3] + '</em><p>' + p[4] + '</p></div></div>'; }).join(''),
    houses: window.HOUSES.map(function (h, i) { return '<div class="lx"><span class="gg n">' + (i + 1) + '</span><div><b>' + h[0] + '</b><em>' + h[1] + '</em><p>' + h[2] + '</p></div></div>'; }).join(''),
    aspects: AS.map(function (a) { return '<div class="lx"><span class="gg" style="color:' + a[5] + '">' + a[4] + '</span><div><b>' + a[0] + '<small>' + a[1] + '・' + a[2] + '°</small></b><em>許容度 ±' + a[3] + '°</em><p>' + a[6] + '</p></div></div>'; }).join('')
  };
  function tab(k) { $('#lex').innerHTML = TABS[k]; document.querySelectorAll('#tabs .chip').forEach(function (b) { b.classList.toggle('on', b.dataset.t === k); b.setAttribute('aria-pressed', b.dataset.t === k); }); }
  $('#tabs').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) tab(b.dataset.t); });
  tab('planets');

  // ---- 相性 ----
  $('#cform').addEventListener('submit', function (e) {
    e.preventDefault();
    var a = $('#ca').value, b = $('#cb').value; if (!a || !b) { $('#cmsg').textContent = 'ふたりの生年月日を入れてください。'; return; }
    $('#cmsg').textContent = '';
    var ca = A.chart(toUTC(a)).planets, cb = A.chart(toUTC(b)).planets, sa = signOf(ca.sun.lon), sb = signOf(cb.sun.lon), ma = signOf(ca.moon.lon), mb = signOf(cb.moon.lon);
    function rel(x, y) {
      var d = Math.min((x - y + 12) % 12, (y - x + 12) % 12);
      return [['同じ星座', '似たもの同士。言わなくても通じあえる、鏡のようなふたり。', 4], ['となりの星座', '持っていないものを補いあう、刺激的な関係。違いを面白がれると◎。', 2], ['セクスタイル(60°)', '話がはずむ、友だちのような心地よさ。一緒に動くと世界が広がります。', 4], ['スクエア(90°)', 'ペースの違いでぶつかることも。そのぶん、お互いを大きく成長させます。', 2], ['トライン(120°)', '同じ元素どうしの、自然体でいられる最高の調和。', 5], ['クインカンクス(150°)', 'ふしぎと気になる、学びあいの関係。歩み寄りで深まります。', 2], ['オポジション(180°)', '正反対だからこそ惹かれあう。バランスをとれると最強のパートナーに。', 4]][d];
    }
    var r1 = rel(sa, sb), r2 = rel(ma, mb), vm = diff(ca.venus.lon, cb.mars.lon), mv = diff(ca.mars.lon, cb.venus.lon);
    var spark = Math.min(vm, mv) < 10 || Math.abs(Math.min(vm, mv) - 120) < 8 || Math.abs(Math.min(vm, mv) - 60) < 6;
    var sc = r1[2] + r2[2] + (spark ? 1 : 0);
    var head = sc >= 8 ? '自然に寄りそえる、やすらぎのふたり' : sc >= 6 ? '支えあい、育てあえるふたり' : '違いから学びあう、成長のふたり';
    $('#cres').innerHTML = '<div class="cp"><div class="who"><span class="gg">' + S[sa][2] + '</span><b>' + S[sa][0] + '</b><small>月:' + S[ma][0] + '</small></div><div class="hh">' + '♥' + T + '</div><div class="who"><span class="gg">' + S[sb][2] + '</span><b>' + S[sb][0] + '</b><small>月:' + S[mb][0] + '</small></div></div>' +
      '<h3 class="ch">' + head + '</h3>' +
      '<div class="cl"><div><b>太陽どうし(生きかた)</b><span>' + r1[0] + '</span><p>' + r1[1] + '</p></div><div><b>月どうし(心のくつろぎかた)</b><span>' + r2[0] + '</span><p>' + r2[1] + '</p></div><div><b>金星と火星(ときめき)</b><span>' + (spark ? '響きあう角度' : 'おだやか') + '</span><p>' + (spark ? 'ひとりの「愛したい」ともうひとりの「動きたい」が響きあう、ときめきの角度があります。' : 'ときめきよりも、ゆっくり育つ信頼が似合う関係です。') + '</p></div></div>' +
      '<p class="small">どんな組み合わせにも、その関係ならではの学びがあります。相性は「合う・合わない」ではなく、お互いを知るための手がかりとして楽しんでください。(生まれた時刻は正午として計算しています)</p>';
    $('#cres').hidden = false;
  });
})();
