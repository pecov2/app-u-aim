(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // 五行 [字, よみ, 色, 淡い色, 季節, 方角, 色の名前, 性質, 身近なたとえ]
  var E = [
    ['木', 'もく', '#78966B', '#C9DCB4', '春', '東', '青(緑)', '上へ横へと、のびのび育つ力。', '樹木・草花'],
    ['火', 'か', '#E5502E', '#F8C4A8', '夏', '南', '赤', '燃えあがり、明るく熱を放つ力。', '太陽・ともしび'],
    ['土', 'ど', '#C08A5A', '#F4EBD5', '土用(季節の変わり目)', '中央', '黄', 'すべてを受けとめ、育てる力。', '大地・山・田畑'],
    ['金', 'ごん', '#8A90A8', '#EEF0F4', '秋', '西', '白', 'かたく澄みきり、形をととのえる力。', '鉱物・金属・宝石'],
    ['水', 'すい', '#3C64C8', '#CFE1F5', '冬', '北', '黒(玄)', '低きに流れ、うるおし、たくわえる力。', '海・川・雨']
  ];
  var GENT = ['木は燃えて火を生む', '火は燃えつきて灰(土)を生む', '土の中から金(鉱物)が生まれる', '金の表面には水滴が生じる', '水は木を育てる'];
  var CTLT = ['木は根をはって土の養分をうばう', '火は金を溶かす', '土は水をせき止める', '金(刃物)は木を切る', '水は火を消す'];
  var KAN = '甲乙丙丁戊己庚辛壬癸', KANY = ['きのえ', 'きのと', 'ひのえ', 'ひのと', 'つちのえ', 'つちのと', 'かのえ', 'かのと', 'みずのえ', 'みずのと'];
  var KANI = ['大木', '草花', '太陽', 'ともしび(灯火)', '山', '田畑', '鉄・刀剣', '宝石', '大海・大河', '雨露'];
  var SHI = '子丑寅卯辰巳午未申酉戌亥', SHIY = ['ね', 'うし', 'とら', 'う', 'たつ', 'み', 'うま', 'ひつじ', 'さる', 'とり', 'いぬ', 'い'];
  var ANI = ['ねずみ', 'うし', 'とら', 'うさぎ', 'りゅう', 'へび', 'うま', 'ひつじ', 'さる', 'にわとり', 'いぬ', 'いのしし'];
  var SHI_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  var DIR = ['北', '北北東', '東北東', '東', '東南東', '南南東', '南', '南南西', '西南西', '西', '西北西', '北北西'];
  var MON = ['11月', '12月', '1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月'];
  function hour(i) { var s = (i * 2 + 23) % 24; return s + '時〜' + (s + 2) % 24 + '時'; }

  /* ---------- 陰陽 ---------- */
  var PAIRS = [['天', '地'], ['日', '月'], ['昼', '夜'], ['夏', '冬'], ['火', '水'], ['光', '影'], ['動', '静'], ['上', '下'], ['外', '内'], ['剛', '柔'], ['表', '裏'], ['奇数', '偶数'], ['男', '女'], ['春・夏', '秋・冬'], ['南', '北'], ['熱', '寒']];
  $('#pairs').innerHTML = '<div class="pr" style="background:none"><span>陽</span><i></i><span>陰</span></div>' + PAIRS.map(function (p) { return '<div class="pr"><span class="y1">' + p[0] + '</span><i>⇄</i><span class="y0">' + p[1] + '</span></div>'; }).join('');
  var tj = '<g class="rot"><circle cx="150" cy="150" r="140" fill="#33305A"/><path class="yang" d="M150 10A140 140 0 0 1 150 290A70 70 0 0 1 150 150A70 70 0 0 0 150 10Z" fill="#FFFDF6"/>' +
    '<circle cx="150" cy="220" r="20" fill="#33305A"/><circle cx="150" cy="80" r="20" fill="#FFFDF6"/><circle cx="150" cy="150" r="140" fill="none" stroke="' + K + '" stroke-width="6"/></g>' +
    '<text x="232" y="160" text-anchor="middle" font-size="26" font-weight="900" fill="' + K + '" pointer-events="none">陽</text><text x="68" y="160" text-anchor="middle" font-size="26" font-weight="900" fill="#FFFDF6" pointer-events="none">陰</text>';
  $('#taiji').innerHTML = tj;
  function yshow(y) { var p = $('#pairs'); p.classList.toggle('show1', y === 1); p.classList.toggle('show0', y === 0); [].forEach.call(document.querySelectorAll('[data-y]'), function (b) { b.classList.toggle('on', +b.dataset.y === y); }); }
  document.querySelector('.yybtn').onclick = function (e) { var b = e.target.closest('[data-y]'); if (b) yshow(+b.dataset.y); };
  $('#taiji').onclick = function (e) { var r = this.getBoundingClientRect(); yshow(e.clientX - r.left > r.width / 2 ? 1 : 0); };
  $('#spin').onclick = function () { var t = document.querySelector('.taiji'), on = !t.classList.contains('spin'); t.classList.toggle('spin', on); this.setAttribute('aria-pressed', on); this.classList.toggle('on', on); this.textContent = on ? 'とめる' : 'まわす'; };
  yshow(1);

  /* ---------- 五行 ---------- */
  var sel = 0, mode = 'all';
  function cp(i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [210 + 140 * Math.cos(a), 200 + 140 * Math.sin(a)]; }
  function cut(p, q, r) { var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); return [p[0] + dx / L * r, p[1] + dy / L * r, q[0] - dx / L * r, q[1] - dy / L * r]; }
  function wheel() {
    var c = '<defs><marker id="ag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#3E7D3A"/></marker><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#E5502E"/></marker></defs>';
    for (var i = 0; i < 5; i++) {
      var a = cp(i), b = cp((i + 1) % 5), b2 = cp((i + 2) % 5), g = cut(a, b, 44), r = cut(a, b2, 44);
      var hg = i === sel || (i + 1) % 5 === sel, hr = i === sel || (i + 2) % 5 === sel;
      if (mode !== 'ctl') c += '<path class="ln" d="M' + g[0] + ' ' + g[1] + 'Q' + ((a[0] + b[0]) / 2 + (a[0] + b[0] - 420) * .2) + ' ' + ((a[1] + b[1]) / 2 + (a[1] + b[1] - 400) * .2) + ' ' + g[2] + ' ' + g[3] + '" fill="none" stroke="#3E7D3A" stroke-width="' + (hg ? 7 : 3) + '" opacity="' + (hg ? 1 : .25) + '" marker-end="url(#ag)"/>';
      if (mode !== 'gen') c += '<path class="ln" d="M' + r[0] + ' ' + r[1] + 'L' + r[2] + ' ' + r[3] + '" fill="none" stroke="#E5502E" stroke-width="' + (hr ? 6 : 3) + '" stroke-dasharray="8 6" opacity="' + (hr ? 1 : .25) + '" marker-end="url(#ar)"/>';
    }
    E.forEach(function (e, i) { var p = cp(i), on = i === sel; c += '<g class="nd" data-i="' + i + '" tabindex="0" role="button" aria-label="' + e[0] + '" aria-pressed="' + on + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (on ? 44 : 38) + '" fill="' + e[3] + '" stroke="' + K + '" stroke-width="' + (on ? 6 : 4) + '"/><text x="' + p[0] + '" y="' + (p[1] + 12) + '" text-anchor="middle" font-size="' + (on ? 38 : 32) + '" font-weight="900" fill="' + e[2] + '" font-family="Noto Serif JP,Hiragino Mincho ProN,serif">' + e[0] + '</text></g>'; });
    $('#wheel').innerHTML = c;
    var e = E[sel], gp = E[(sel + 4) % 5], gc = E[(sel + 1) % 5], cc = E[(sel + 2) % 5], cp2 = E[(sel + 3) % 5];
    $('#wxinfo').style.setProperty('--bg', e[3]);
    $('#wxinfo').innerHTML = '<h3><span class="big" style="color:' + e[2] + '">' + e[0] + '</span>' + e[0] + '(' + e[1] + ')</h3><p>' + e[7] + 'たとえるなら、' + e[8] + '。</p>' +
      '<div class="tags"><span>季節: ' + e[4] + '</span><span>方角: ' + e[5] + '</span><span>色: ' + e[6] + '</span></div>' +
      '<div class="rel"><div class="g"><b>' + gp[0] + ' → ' + e[0] + '</b>生んでくれる(相生)<br>' + GENT[(sel + 4) % 5] + '</div><div class="g"><b>' + e[0] + ' → ' + gc[0] + '</b>生み出す(相生)<br>' + GENT[sel] + '</div>' +
      '<div class="r"><b>' + e[0] + ' ⇢ ' + cc[0] + '</b>おさえる(相剋)<br>' + CTLT[sel] + '</div><div class="r"><b>' + cp2[0] + ' ⇢ ' + e[0] + '</b>おさえられる(相剋)<br>' + CTLT[(sel + 3) % 5] + '</div></div>';
  }
  $('#wheel').addEventListener('click', function (e) { var g = e.target.closest('.nd'); if (g) { sel = +g.dataset.i; wheel(); } });
  $('#wheel').addEventListener('keydown', function (e) { var g = e.target.closest('.nd'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sel = +g.dataset.i; wheel(); var n = document.querySelector('#wheel .nd[data-i="' + sel + '"]'); if (n) n.focus(); } });
  $('#wmode').onclick = function (e) { var b = e.target.closest('[data-m]'); if (!b) return; mode = b.dataset.m; [].forEach.call(document.querySelectorAll('#wmode .chip'), function (c) { c.classList.toggle('on', c === b); }); wheel(); };
  wheel();

  /* ---------- 十干 ---------- */
  var ks = 0;
  function stems() {
    $('#stems').innerHTML = KAN.split('').map(function (k, i) { var e = E[Math.floor(i / 2)]; return '<button class="st' + (i % 2 ? ' yin' : '') + (i === ks ? ' on' : '') + '" data-i="' + i + '" style="--c:' + e[3] + '"><b style="color:' + e[2] + '">' + k + '</b><small>' + KANY[i] + '</small><small>' + e[0] + '・' + (i % 2 ? '陰' : '陽') + '</small></button>'; }).join('');
    var e = E[Math.floor(ks / 2)], yang = ks % 2 === 0;
    $('#kinfo').innerHTML = '<h3><span class="big" style="color:' + e[2] + '">' + KAN[ks] + '</span>' + KANY[ks] + '</h3><p>五行は<b>' + e[0] + '</b>、陰陽は<b>' + (yang ? '陽(兄・え)' : '陰(弟・と)') + '</b>。自然にたとえると「' + KANI[ks] + '」。' + (yang ? 'のびやかで力強い' : 'しなやかで繊細な') + e[0] + 'の気をあらわします。</p><div class="tags"><span>' + e[0] + 'の' + (yang ? '兄' : '弟') + '</span><span>' + KANI[ks] + '</span><span>' + e[4] + '</span></div>';
  }
  $('#stems').onclick = function (e) { var b = e.target.closest('.st'); if (b) { ks = +b.dataset.i; stems(); } };
  stems();

  /* ---------- 十二支 ---------- */
  var sb = 6;
  function clock() {
    var c = '<circle cx="200" cy="200" r="150" fill="#F6F3EE" stroke="' + K + '" stroke-width="3"/><circle cx="200" cy="200" r="74" fill="#fff" stroke="' + K + '" stroke-width="3"/>';
    [['北', 200, 22], ['東', 382, 206], ['南', 200, 392], ['西', 18, 206]].forEach(function (d) { c += '<text x="' + d[1] + '" y="' + d[2] + '" text-anchor="middle" font-size="16" font-weight="900" fill="#6f6662">' + d[0] + '</text>'; });
    for (var i = 0; i < 12; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 6, x = 200 + 150 * Math.cos(a), y = 200 + 150 * Math.sin(a), e = E[SHI_EL[i]], on = i === sb;
      c += '<line x1="' + (200 + 74 * Math.cos(a)) + '" y1="' + (200 + 74 * Math.sin(a)) + '" x2="' + (200 + 124 * Math.cos(a)) + '" y2="' + (200 + 124 * Math.sin(a)) + '" stroke="#e6e0d8" stroke-width="2"/>';
      c += '<g class="nd" data-i="' + i + '" tabindex="0" role="button" aria-label="' + SHI[i] + '(' + ANI[i] + ')"><circle cx="' + x + '" cy="' + y + '" r="' + (on ? 30 : 25) + '" fill="' + e[3] + '" stroke="' + K + '" stroke-width="' + (on ? 5 : 3) + '"/><text x="' + x + '" y="' + (y + 9) + '" text-anchor="middle" font-size="' + (on ? 28 : 24) + '" font-weight="900" fill="' + K + '" font-family="Noto Serif JP,Hiragino Mincho ProN,serif">' + SHI[i] + '</text></g>';
    }
    var e2 = E[SHI_EL[sb]];
    c += '<text x="200" y="198" text-anchor="middle" font-size="46" font-weight="900" fill="' + e2[2] + '" font-family="Noto Serif JP,Hiragino Mincho ProN,serif">' + SHI[sb] + '</text><text x="200" y="228" text-anchor="middle" font-size="16" font-weight="900" fill="' + K + '">' + ANI[sb] + '</text>';
    $('#clock').innerHTML = c;
    $('#sinfo').innerHTML = '<h3><span class="big" style="color:' + e2[2] + '">' + SHI[sb] + '</span>' + SHIY[sb] + '(' + ANI[sb] + ')</h3><p>五行は<b>' + e2[0] + '</b>、陰陽は<b>' + (sb % 2 ? '陰' : '陽') + '</b>。</p><div class="tags"><span>方角: ' + DIR[sb] + '</span><span>時刻: ' + hour(sb) + '</span><span>旧暦の月: ' + MON[sb] + '</span><span>季節: ' + e2[4] + '</span></div>' +
      '<p class="note" style="margin-top:10px">「丑三つ時」は丑の刻(1時〜3時)を4つに分けた3つめ、「午前・午後」は午の刻(正午)の前と後のことです。</p>';
  }
  $('#clock').addEventListener('click', function (e) { var g = e.target.closest('.nd'); if (g) { sb = +g.dataset.i; clock(); } });
  $('#clock').addEventListener('keydown', function (e) { var g = e.target.closest('.nd'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sb = +g.dataset.i; clock(); var n = document.querySelector('#clock .nd[data-i="' + sb + '"]'); if (n) n.focus(); } });
  clock();

  /* ---------- 六十干支 ---------- */
  var thisY = new Date().getFullYear(), pick = ((thisY - 4) % 60 + 60) % 60;
  function g60() {
    var o = ''; for (var i = 0; i < 60; i++) { var e = E[Math.floor(i % 10 / 2)]; o += '<button class="k' + (i === pick ? ' on' : '') + '" data-i="' + i + '" style="--c:' + e[3] + '"><span class="no">' + (i + 1) + '</span><b>' + KAN[i % 10] + SHI[i % 12] + '</b><small>' + KANY[i % 10] + SHIY[i % 12] + '</small></button>'; }
    $('#g60').innerHTML = o;
  }
  function say(i, y) {
    var e = E[Math.floor(i % 10 / 2)], years = []; for (var z = thisY - 120; z <= thisY + 60; z++) if (((z - 4) % 60 + 60) % 60 === i) years.push(z);
    $('#yres').innerHTML = (y ? y + '年は ' : '') + '<span style="color:' + e[2] + '">' + KAN[i % 10] + SHI[i % 12] + '(' + KANY[i % 10] + SHIY[i % 12] + ')</span>。六十干支の' + (i + 1) + '番目、十干は' + e[0] + 'の' + (i % 2 ? '陰' : '陽') + '、十二支は' + ANI[i % 12] + '。<br><small>この干支の年: ' + years.join('・') + '年</small>';
  }
  $('#g60').onclick = function (e) { var b = e.target.closest('.k'); if (!b) return; pick = +b.dataset.i; g60(); say(pick); };
  $('#yform').onsubmit = function (e) { e.preventDefault(); var y = parseInt($('#yin').value, 10); if (!y) { $('#yres').textContent = '西暦を入れてください。'; return; } pick = ((y - 4) % 60 + 60) % 60; g60(); say(pick, y); };
  g60(); say(pick, thisY);

  /* ---------- 絵 ---------- */
  var o = '<g class="fl"><g transform="translate(110 110) scale(.6)">' + tj.replace(/<text[\s\S]*$/, '') + '</g></g>';
  E.forEach(function (e, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5, x = 200 + 160 * Math.cos(a), y = 200 + 160 * Math.sin(a); o += '<g class="fl" style="animation-delay:-' + i * .5 + 's"><circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="30" fill="' + e[3] + '" stroke="' + K + '" stroke-width="4"/><text x="' + x.toFixed(0) + '" y="' + (y + 10).toFixed(0) + '" text-anchor="middle" font-size="28" font-weight="900" fill="' + e[2] + '" font-family="Noto Serif JP,Hiragino Mincho ProN,serif">' + e[0] + '</text></g>'; });
  $('#art').innerHTML = o;
})();
