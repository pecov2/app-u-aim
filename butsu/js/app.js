(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, B = window.BUTSU, KD = window.KIND, O = window.BUTSU_ORDER;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var kind = 'all', cur = null;
  function show(id, scroll) {
    var b = B[id]; if (!b) return; cur = id; var k = KD[b[2]];
    $('#detail').innerHTML = '<div class="prof" style="--bg:' + k[3] + '"><div class="av">' + window.butsuArt(id) + '</div><span class="grp">' + k[0] + '</span><h2>' + esc(b[0]) + '</h2><p class="yomi">' + esc(b[1]) + '</p><div class="virt">' + b[7].map(function (v) { return '<span>' + esc(v) + '</span>'; }).join('') + '</div></div>' +
      '<div class="body"><h3><span class="en">Profile</span>どんな仏さま？</h3><p>' + esc(b[3]) + '</p><h3><span class="en">Form</span>姿の特徴</h3><p>' + esc(b[4]) + '</p>' +
      '<div class="facts"><div class="at">' + window.butsuAttr(b[11]) + '<span><b>持物(じぶつ)</b>' + esc(b[5].join('・')) + '</span></div><div><b>印相</b><span>' + esc(b[6]) + '</span></div><div><b>縁日</b><span>' + esc(b[9]) + '</span></div><div><b>分類</b><span>' + k[0] + '(' + k[1] + ')</span></div></div>' +
      '<div class="mantra"><b>真言(しんごん)</b><p>' + esc(b[8]) + '</p></div>' +
      '<h3><span class="en">Statues</span>代表的な仏像・お寺</h3><ul>' + b[10].map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>';
    $('#detail').hidden = false;
    [].forEach.call(document.querySelectorAll('.gi'), function (g) { g.classList.toggle('cur', g.dataset.id === id); });
    history.replaceState(null, '', '#' + id);
    if (scroll) $('#detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function gal() {
    var q = $('#q').value.trim(), out = '';
    Object.keys(KD).forEach(function (kk) {
      if (kind !== 'all' && kind !== kk) return;
      var list = O.filter(function (id) { var b = B[id]; return b[2] === kk && (!q || (b[0] + b[1] + b[3] + b[5].join('') + b[7].join('') + b[10].join('')).indexOf(q) >= 0); });
      if (!list.length) return;
      out += '<p class="ghd"><span class="en">' + KD[kk][2] + '</span>' + KD[kk][0] + '</p>' + list.map(function (id) { var b = B[id]; return '<button class="gi' + (id === cur ? ' cur' : '') + '" data-id="' + id + '" style="--c:' + KD[kk][3] + '">' + window.butsuArt(id) + '<span><b>' + esc(b[0]) + '</b><small>' + esc(b[7][0]) + '</small></span></button>'; }).join('');
    });
    $('#gal').innerHTML = out || '<p class="note">見つかりませんでした。別の言葉で探してみてください。</p>';
  }
  $('#kch').innerHTML = '<button class="chip on" data-k="all">すべて</button>' + Object.keys(KD).map(function (k) { return '<button class="chip" data-k="' + k + '">' + KD[k][0] + '</button>'; }).join('');
  $('#kch').onclick = function (e) { var b = e.target.closest('[data-k]'); if (!b) return; kind = b.dataset.k; [].forEach.call(document.querySelectorAll('#kch .chip'), function (c) { c.classList.toggle('on', c === b); }); gal(); };
  $('#q').oninput = gal; $('#srch').onsubmit = function (e) { e.preventDefault(); var f = document.querySelector('.gi'); if (f) show(f.dataset.id, true); };
  document.addEventListener('click', function (e) { var b = e.target.closest('.gi'); if (b) show(b.dataset.id, true); });
  gal();
  var EX = { nyorai: '釈迦・阿弥陀・薬師・大日', bosatsu: '観音・地蔵・弥勒・文殊・普賢', myoo: '不動・愛染・五大明王・孔雀', ten: '毘沙門・帝釈・弁才・大黒・仁王' };
  $('#kinds').innerHTML = Object.keys(KD).map(function (k) { var d = KD[k]; return '<div class="kd" style="--bg:' + d[3] + '"><span class="en">' + d[2] + '</span><h3>' + d[0] + '<small>' + d[1] + '</small></h3><p>' + d[4] + '</p><p class="ex">例: ' + EX[k] + '</p></div>'; }).join('');
  $('#mud').innerHTML = window.MUDRA.map(function (m) { return '<div class="md"><b>' + m[0] + '</b><small>' + m[1] + '</small><p>' + m[2] + '</p><p>' + m[3] + '</p><p class="who">' + m[4] + '</p></div>'; }).join('');
  // 絵: 如来・菩薩・明王・天部
  $('#hart').innerHTML = '<svg viewBox="0 0 400 400">' + [['amida', 15, 10], ['sho_kannon', 205, 10], ['fudo', 15, 200], ['bishamon', 205, 200]].map(function (a, i) {
    return '<g class="fl" style="animation-delay:-' + i * .7 + 's"><g transform="translate(' + (a[1] - 10) + ' ' + a[2] + ') scale(.95)">' + window.butsuArt(a[0]).replace(/<\/?svg[^>]*>/g, '') + '</g></g>'; }).join('') + '</svg>';
  var h = location.hash.slice(1); if (B[h]) show(h, false);
})();
