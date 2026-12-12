(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, Z = window.ZEN;
  var TC = { '今を生きる': ['#F8E27F', '#FBF1CC'], '手放す': ['#F5C2D6', '#FBE3EC'], '自分': ['#F8C4A8', '#FBE2D4'], '足る': ['#C9DCB4', '#E3EDD8'], '自然': ['#CFE1F5', '#E4EEF9'], '心': ['#DCCFF6', '#EDE6FB'] };
  var WEEK = '日月火水木金土', tag = 'すべて';
  var d0 = new Date(), dayN = Math.floor(Date.UTC(d0.getFullYear(), d0.getMonth(), d0.getDate()) / 864e5);
  var order = Z.map(function (_, i) { return i; }), h = 11;
  for (var i = order.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) % 2147483648; var j = h % (i + 1), t = order[i]; order[i] = order[j]; order[j] = t; }
  var todayI = order[dayN % Z.length], cur = todayI;
  function art(w) {
    var chars = w.replace(/\s/g, '').split(''), n = chars.length, cols = n > 5 ? 2 : 1, per = Math.ceil(n / cols), fs = Math.min(64, 220 / per), o = '';
    // ひと筆の円相
    o += '<path d="M206 66C120 60 62 130 70 210s86 128 160 116 110-80 100-150c-6-44-36-76-80-92" fill="none" stroke="#2A2321" stroke-width="22" stroke-linecap="round" opacity=".92"/><path d="M250 84c10 4 18 10 24 16" fill="none" stroke="#2A2321" stroke-width="10" stroke-linecap="round" opacity=".5"/>';
    for (var c = 0; c < cols; c++) { var x = cols === 1 ? 200 : 228 - c * 58; for (var k = 0; k < per; k++) { var idx = c * per + k; if (idx >= n) break; o += '<text x="' + x + '" y="' + (200 - (per - 1) * fs / 2 + k * fs + fs * .35).toFixed(0) + '" text-anchor="middle" font-size="' + fs.toFixed(0) + '" font-weight="900" fill="#2A2321" font-family="Noto Serif JP,Hiragino Mincho ProN,Yu Mincho,serif">' + chars[idx] + '</text>'; } }
    return o + '<circle cx="330" cy="330" r="14" fill="#E5502E"/><rect x="321" y="321" width="18" height="18" rx="2" fill="none" stroke="#fff" stroke-width="2"/>';
  }
  function show(i, push) {
    cur = (i + Z.length) % Z.length; var z = Z[cur], c = TC[z[5]];
    document.documentElement.style.setProperty('--tc', c[0]);
    var isT = cur === todayI;
    $('#zk').textContent = isT ? "Today's Zen word" : 'Zen word';
    $('#zdate').innerHTML = (isT ? '今日 ' + (d0.getMonth() + 1) + '月' + d0.getDate() + '日(' + WEEK[d0.getDay()] + ')' : '禅語') + '<b>' + z[5] + '</b>';
    $('#zword').textContent = z[0]; $('#zyomi').textContent = z[1]; $('#zsrc').textContent = '原典・ゆかり: ' + z[2];
    $('#zmean').textContent = z[3]; $('#zprac').textContent = z[4];
    $('#art').innerHTML = art(z[0]);
    $('#today').hidden = isT; $('#msg').textContent = '';
    [].forEach.call(document.querySelectorAll('.wi'), function (b) { b.classList.toggle('cur', +b.dataset.i === cur); });
    if (push) history.replaceState(null, '', isT ? location.pathname : '#' + (cur + 1));
  }
  $('#pv').onclick = function () { show(cur - 1, true); };
  $('#nx').onclick = function () { show(cur + 1, true); };
  $('#today').onclick = function () { show(todayI, true); };
  $('#rnd').onclick = function () { var n; do { n = Math.floor(Math.random() * Z.length); } while (n === cur); show(n, true); };
  $('#copy').onclick = function () {
    var z = Z[cur], t = z[0] + '(' + z[1] + ')\n' + z[3] + '\n' + location.origin + location.pathname;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { $('#msg').textContent = 'コピーしました。'; }, function () { $('#msg').textContent = 'コピーできませんでした。'; });
  };
  var TAGS = ['すべて'].concat(Object.keys(TC));
  function list() {
    var q = $('#q').value.trim();
    $('#tags').innerHTML = TAGS.map(function (t) { return '<button class="chip' + (t === tag ? ' on' : '') + '" data-t="' + t + '">' + t + '</button>'; }).join('');
    var html = Z.map(function (z, i) { return (tag === 'すべて' || z[5] === tag) && (!q || (z.join('')).indexOf(q) >= 0) ? '<button class="wi' + (i === cur ? ' cur' : '') + '" data-i="' + i + '" style="--tc2:' + TC[z[5]][1] + '"><b>' + z[0] + '</b><span class="y">' + z[1] + '</span><small>' + z[3] + '</small></button>' : ''; }).join('');
    $('#wl').innerHTML = html || '<p class="note">見つかりませんでした。別の言葉で探してみてください。</p>';
  }
  $('#tags').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; tag = b.dataset.t; list(); };
  $('#q').oninput = list; $('#srch').onsubmit = function (e) { e.preventDefault(); var f = document.querySelector('.wi'); if (f) { show(+f.dataset.i, true); $('#top').scrollIntoView({ behavior: 'smooth' }); } };
  $('#wl').onclick = function (e) { var b = e.target.closest('.wi'); if (!b) return; show(+b.dataset.i, true); $('#top').scrollIntoView({ behavior: 'smooth' }); };
  list();
  var hh = parseInt(location.hash.slice(1), 10);
  show(hh >= 1 && hh <= Z.length ? hh - 1 : todayI, false);
})();
