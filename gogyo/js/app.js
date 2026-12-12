(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, S = window.SETSU, KEY = 'uaim_gogyo_v1';
  var KAN = '甲乙丙丁戊己庚辛壬癸', SHI = '子丑寅卯辰巳午未申酉戌亥';
  var KAN_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4], SHI_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  // 五行: [字, よみ, 色, 淡い色, 性質, 季節, 色, 方角, 味, 五常, おぎなうヒント(配列), 多いときのヒント]
  var E = [
    ['木', 'もく', '#78966B', '#C9DCB4', 'のびのびと成長する力。やさしさ、向上心、はじまりのエネルギー。', '春', '青・緑', '東', '酸っぱい', '仁(思いやり)', ['緑のものを身につける', '朝の散歩や森林浴', '観葉植物を育てる', '新しいことを始める', '酸味のある食べもの(柑橘・酢)'], '計画が先走りがち。ひと息ついて、まわりのペースにも目を向けて。'],
    ['火', 'か', '#E5502E', '#F8C4A8', '燃えあがり、明るく照らす力。情熱、表現力、人をひきつける華やかさ。', '夏', '赤', '南', '苦い', '礼(礼儀)', ['赤やオレンジを差し色に', '日光を浴びる', '人と会って話す・笑う', '好きなことを表現する', '苦みのある食べもの(ゴーヤ・お茶)'], '気持ちが熱くなりすぎることも。水を飲んで、静かな時間をつくって。'],
    ['土', 'ど', '#C08A5A', '#F4EBD5', 'すべてを受けとめ、育てる大地の力。安定感、信頼、包容力。', '土用(季節の変わり目)', '黄・茶', '中央', '甘い', '信(誠実さ)', ['黄色や茶色のアイテム', '土にふれる(ガーデニング・陶芸)', '決まった時間に食事をとる', '家をととのえる', '自然な甘みの食べもの(いも・かぼちゃ)'], '抱えこみすぎることも。ひとつ手放して、身軽になって。'],
    ['金', 'ごん', '#9AA0B8', '#EEF0F4', 'かたく澄みきった、鉱物や金属の力。決断力、けじめ、美しさを見ぬく目。', '秋', '白・金', '西', '辛い', '義(正しさ)', ['白や金色のアイテム', '片づけ・断捨離', '深呼吸をする', '姿勢を正す', '辛みのある食べもの(しょうが・ねぎ)'], 'きびしくなりすぎることも。自分にも人にも、やわらかく。'],
    ['水', 'すい', '#3C64C8', '#CFE1F5', '低いところへ流れ、うるおす力。知恵、柔軟さ、深く考える静けさ。', '冬', '黒・紺', '北', 'しょっぱい', '智(知恵)', ['黒や紺のアイテム', 'お風呂にゆっくりつかる', 'たっぷり眠る', '本を読み、静かに考える', '海のもの(海藻・魚)'], '考えこみすぎることも。体を動かして、外の空気を。']
  ];
  var GEN = [1, 2, 3, 4, 0];   // 木→火→土→金→水→木
  function md(m, d) { return ('0' + m).slice(-2) + ('0' + d).slice(-2); }
  function jdn(y, m, d) { var a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3; return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045; }
  function setsuMonth(y, m, d) { var r = S[y], v = md(m, d); if (v < r[0]) return 11; if (v < r[1]) return 12; var k = 1; for (var i = 2; i < 12; i++) if (v >= r[i]) k = i; return k; }
  function pillars(y, m, d, h) {
    var ky = md(m, d) < S[y][1] ? y - 1 : y;                       // 立春で年が切りかわる
    var yi = ((ky - 4) % 60 + 60) % 60, ys = yi % 10, yb = yi % 12;
    var sm = setsuMonth(y, m, d), mb = (sm + 1) % 12, mst = ((ys % 5) * 2 + 2 + (sm - 1)) % 10;
    var di = (jdn(y, m, d) + 49) % 60, ds = di % 10, db = di % 12;
    var out = [['年柱', ys, yb], ['月柱', mst, mb], ['日柱', ds, db]];
    if (h !== null) { var hb = h; out.push(['時柱', ((ds % 5) * 2 + hb) % 10, hb]); }
    return out;
  }
  /* ---------- 入力 ---------- */
  var yy = $('#yy'), mm = $('#mm'), dd = $('#dd'), hh = $('#hh');
  mm.innerHTML = '<option value="">--</option>' + Array.from({ length: 12 }, function (_, i) { return '<option>' + (i + 1) + '</option>'; }).join('');
  var HR = ['23〜1時(子)', '1〜3時(丑)', '3〜5時(寅)', '5〜7時(卯)', '7〜9時(辰)', '9〜11時(巳)', '11〜13時(午)', '13〜15時(未)', '15〜17時(申)', '17〜19時(酉)', '19〜21時(戌)', '21〜23時(亥)'];
  hh.innerHTML = '<option value="">わからない</option>' + HR.map(function (t, i) { return '<option value="' + i + '">' + t + '</option>'; }).join('');
  function fill() { var m = +mm.value, y = +yy.value || 2000, n = m ? new Date(y, m, 0).getDate() : 31, c = dd.value; dd.innerHTML = '<option value="">--</option>' + Array.from({ length: n }, function (_, i) { return '<option>' + (i + 1) + '</option>'; }).join(''); if (c && +c <= n) dd.value = c; }
  mm.onchange = fill; yy.oninput = fill; fill();
  var st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  if (st.y) { yy.value = st.y; mm.value = st.m; fill(); dd.value = st.d; hh.value = st.h == null ? '' : st.h; }
  $('#form').onsubmit = function (e) {
    e.preventDefault(); var y = +yy.value, m = +mm.value, d = +dd.value, h = hh.value === '' ? null : +hh.value;
    if (!S[y] || y < 1921 || !m || !d) { $('#err').textContent = '1921〜2035年の生年月日を入れてください。'; return; }
    $('#err').textContent = ''; try { localStorage.setItem(KEY, JSON.stringify({ y: y, m: m, d: d, h: h })); } catch (er) {}
    show(y, m, d, h);
  };
  function pent(cnt, total) {   // 五角形のレーダー
    var o = '', R = 120, cx = 160, cy = 160, pt = function (i, r) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    [1, .66, .33].forEach(function (f) { o += '<polygon points="' + [0, 1, 2, 3, 4].map(function (i) { return pt(i, R * f).join(','); }).join(' ') + '" fill="none" stroke="#e6e0d8" stroke-width="2"/>'; });
    var mx = Math.max.apply(null, cnt.concat([3]));
    o += '<polygon points="' + cnt.map(function (c, i) { return pt(i, R * (.08 + .92 * c / mx)).join(','); }).join(' ') + '" fill="#F8E27F" fill-opacity=".7" stroke="#2A2321" stroke-width="4" stroke-linejoin="round"/>';
    E.forEach(function (e, i) { var p = pt(i, R + 26); o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="22" fill="' + e[3] + '" stroke="#2A2321" stroke-width="3"/><text x="' + p[0] + '" y="' + (p[1] + 8) + '" text-anchor="middle" font-size="22" font-weight="900" fill="#2A2321" font-family="Noto Serif JP,Hiragino Mincho ProN,serif">' + e[0] + '</text>'; });
    return '<svg viewBox="-24 -24 368 368" role="img" aria-label="五行バランスの図">' + o + '</svg>';
  }
  function show(y, m, d, h) {
    var P = pillars(y, m, d, h), cnt = [0, 0, 0, 0, 0];
    P.forEach(function (p) { cnt[KAN_EL[p[1]]]++; cnt[SHI_EL[p[2]]]++; });
    var total = P.length * 2, dm = KAN_EL[P[2][1]], D = E[dm];
    var mx = Math.max.apply(null, cnt), mn = Math.min.apply(null, cnt);
    var many = cnt.map(function (c, i) { return c === mx ? i : -1; }).filter(function (i) { return i >= 0; });
    var few = cnt.map(function (c, i) { return c === mn ? i : -1; }).filter(function (i) { return i >= 0; });
    var pl = ['年柱', '月柱', '日柱', '時柱'].map(function (n, i) { var p = P[i]; return p ? '<div class="pl"><small>' + n + '</small><b>' + KAN[p[1]] + SHI[p[2]] + '</b><i style="color:' + E[KAN_EL[p[1]]][2] + '">' + E[KAN_EL[p[1]]][0] + '</i>・<i style="color:' + E[SHI_EL[p[2]]][2] + '">' + E[SHI_EL[p[2]]][0] + '</i></div>' : '<div class="pl off"><small>' + n + '</small><b>—</b><i>時刻なし</i></div>'; }).join('');
    var bars = E.map(function (e, i) { return '<div class="bar" style="--c:' + e[2] + '"><span>' + e[0] + '(' + e[1] + ')</span><span class="tr"><span class="fl2" style="width:0" data-w="' + (cnt[i] / total * 100).toFixed(0) + '"></span></span><small>' + cnt[i] + '/' + total + '</small></div>'; }).join('');
    var mother = E[(dm + 4) % 5], child = E[GEN[dm]];
    var lack = few.map(function (i) { var e = E[i]; return '<div class="adv" style="--c:' + e[3] + '"><h3>' + (cnt[i] === 0 ? 'ない五行' : '少ない五行') + ':' + e[0] + '(' + e[1] + ')</h3><p>' + e[4] + '</p><p>季節は' + e[5] + '、色は' + e[6] + '、方角は' + e[7] + '。おぎなうためのヒント:</p><ul>' + e[10].map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>'; }).join('');
    var lots = many.map(function (i) { var e = E[i]; return '<div class="adv" style="--c:' + e[3] + '"><h3>多い五行:' + e[0] + '(' + e[1] + ')</h3><p>' + e[4] + 'この力が、あなたの持ち味です。</p><p>' + e[11] + '</p></div>'; }).join('');
    $('#res').innerHTML = '<div class="gtop"><div class="card2" style="--bg:' + D[3] + '"><p class="k"><span class="en">Day master</span>あなたの本質(日干)</p><h2>' + KAN[P[2][1]] + '・' + D[0] + 'の人</h2><p>' + D[4] + '</p><p>生まれた日の天干(日干)は、四柱推命で「自分自身」を表すとされます。' + mother[0] + 'に生かされ、' + child[0] + 'を生み出す性質です。</p><div class="pillars">' + pl + '</div></div>' +
      '<div class="card2"><p class="k"><span class="en">Balance</span>五行のバランス</p>' + pent(cnt, total) + '<div class="bars">' + bars + '</div></div></div>' +
      '<div class="advice">' + lots + lack + '</div>';
    $('#res').hidden = false;
    requestAnimationFrame(function () { [].forEach.call(document.querySelectorAll('.fl2'), function (b) { b.style.width = b.dataset.w + '%'; }); });
    $('#res').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  /* ---------- 学ぶ ---------- */
  var cp = function (i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [210 + 140 * Math.cos(a), 200 + 140 * Math.sin(a)]; }, c = '';
  c += '<defs><marker id="ag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#3E7D3A"/></marker><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#E5502E"/></marker></defs>';
  for (var i = 0; i < 5; i++) { var a = cp(i), b = cp((i + 1) % 5), b2 = cp((i + 2) % 5), sh = function (p, q, r) { var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); return [p[0] + dx / L * r, p[1] + dy / L * r, q[0] - dx / L * r, q[1] - dy / L * r]; };
    var g = sh(a, b, 40), r = sh(a, b2, 40);
    c += '<path d="M' + g[0] + ' ' + g[1] + 'Q' + ((a[0] + b[0]) / 2 + (a[0] + b[0] - 420) * .18) + ' ' + ((a[1] + b[1]) / 2 + (a[1] + b[1] - 400) * .18) + ' ' + g[2] + ' ' + g[3] + '" fill="none" stroke="#3E7D3A" stroke-width="4" marker-end="url(#ag)"/>';
    c += '<path d="M' + r[0] + ' ' + r[1] + 'L' + r[2] + ' ' + r[3] + '" fill="none" stroke="#E5502E" stroke-width="3" stroke-dasharray="7 6" marker-end="url(#ar)"/>'; }
  E.forEach(function (e, i) { var p = cp(i); c += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="36" fill="' + e[3] + '" stroke="#2A2321" stroke-width="4"/><text x="' + p[0] + '" y="' + (p[1] + 11) + '" text-anchor="middle" font-size="32" font-weight="900" fill="#2A2321" font-family="Noto Serif JP,Hiragino Mincho ProN,serif">' + e[0] + '</text>'; });
  $('#cyc').innerHTML = c;
  $('#els').innerHTML = E.map(function (e) { return '<div class="el" style="--c2:' + e[3] + '"><span class="big" style="color:' + e[2] + '">' + e[0] + '</span><h3>' + e[0] + '(' + e[1] + ')</h3><p>' + e[4] + '</p><dl><dt>季節</dt><dd>' + e[5] + '</dd><dt>色</dt><dd>' + e[6] + '</dd><dt>方角</dt><dd>' + e[7] + '</dd><dt>味</dt><dd>' + e[8] + '</dd><dt>五常</dt><dd>' + e[9] + '</dd></dl></div>'; }).join('');
  // 絵
  var o = ''; E.forEach(function (e, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5, x = 200 + 120 * Math.cos(a), y = 205 + 120 * Math.sin(a); o += '<g class="fl" style="animation-delay:-' + i * .6 + 's"><circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="52" fill="' + e[3] + '" stroke="#2A2321" stroke-width="5"/><text x="' + x.toFixed(0) + '" y="' + (y + 16).toFixed(0) + '" text-anchor="middle" font-size="46" font-weight="900" fill="' + e[2] + '" font-family="Noto Serif JP,Hiragino Mincho ProN,serif">' + e[0] + '</text></g>'; });
  $('#art').innerHTML = '<circle cx="200" cy="205" r="120" fill="none" stroke="#2A2321" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round"/>' + o;
  // 検算用(ブラウザのコンソールから)
  window.__gogyo = pillars;
})();
