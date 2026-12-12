(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, R = window.ROUSHI;
  var TC = { '道': ['#DCCFF6', '#EDE6FB'], '手放す': ['#F5C2D6', '#FBE3EC'], '空': ['#EEF0F4', '#F3F4F7'], '水': ['#CFE1F5', '#E4EEF9'], '足る': ['#F8E27F', '#FBF1CC'], '静': ['#DDEBF5', '#EBF3F9'], '柔': ['#C9DCB4', '#E3EDD8'], '謙': ['#F8C4A8', '#FBE2D4'], '自分': ['#FBF1CC', '#FDF8E6'], '始め': ['#F4A988', '#FAD5C4'] };
  var WEEK = '日月火水木金土', tag = 'すべて';
  var d0 = new Date(), dayN = Math.floor(Date.UTC(d0.getFullYear(), d0.getMonth(), d0.getDate()) / 864e5);
  // 日付ごとに順番が変わるように、決まった並べかえで1日1つ
  var order = R.map(function (_, i) { return i; }), h = 7;
  for (var i = order.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) % 2147483648; var j = h % (i + 1), t = order[i]; order[i] = order[j]; order[j] = t; }
  var todayI = order[dayN % R.length], cur = todayI;
  function show(i, push) {
    cur = (i + R.length) % R.length; var r = R[cur], c = TC[r[5]];
    document.documentElement.style.setProperty('--tc', c[0]); document.documentElement.style.setProperty('--tc2', c[0]);
    var isT = cur === todayI;
    $('#rk').textContent = isT ? "Today's word" : 'Laozi';
    $('#rdate').innerHTML = (isT ? '今日 ' + (d0.getMonth() + 1) + '月' + d0.getDate() + '日(' + WEEK[d0.getDay()] + ')' : '老子のことば') + '<b>' + r[5] + '</b>';
    $('#gen').textContent = r[1].replace(/、/g, '　');
    $('#yomi').textContent = r[2]; $('#src').textContent = '『老子』第' + r[0] + '章';
    $('#mean').textContent = r[3]; $('#hint').textContent = r[4];
    $('#today').hidden = isT;
    [].forEach.call(document.querySelectorAll('.wi'), function (b) { b.classList.toggle('cur', +b.dataset.i === cur); });
    if (push) history.replaceState(null, '', isT ? location.pathname : '#' + (cur + 1));
    $('#msg').textContent = '';
  }
  $('#pv').onclick = function () { show(cur - 1, true); };
  $('#nx').onclick = function () { show(cur + 1, true); };
  $('#today').onclick = function () { show(todayI, true); };
  $('#rnd').onclick = function () { var n; do { n = Math.floor(Math.random() * R.length); } while (n === cur); show(n, true); };
  $('#copy').onclick = function () {
    var r = R[cur], t = r[2] + '(『老子』第' + r[0] + '章)\n' + r[3] + '\n' + location.origin + location.pathname;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { $('#msg').textContent = 'コピーしました。'; }, function () { $('#msg').textContent = 'コピーできませんでした。'; });
  };
  var TAGS = ['すべて'].concat(Object.keys(TC));
  function list() {
    $('#tags').innerHTML = TAGS.map(function (t) { return '<button class="chip' + (t === tag ? ' on' : '') + '" data-t="' + t + '">' + t + '</button>'; }).join('');
    $('#wl').innerHTML = R.map(function (r, i) { return tag === 'すべて' || r[5] === tag ? '<button class="wi' + (i === cur ? ' cur' : '') + '" data-i="' + i + '" style="--tc2:' + TC[r[5]][1] + '"><span class="c">' + r[0] + '</span><b>' + r[2] + '</b><small>' + r[3] + '</small></button>' : ''; }).join('');
  }
  $('#tags').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; tag = b.dataset.t; list(); };
  $('#wl').onclick = function (e) { var b = e.target.closest('.wi'); if (!b) return; show(+b.dataset.i, true); $('#top').scrollIntoView({ behavior: 'smooth' }); };
  list();
  // 絵: 水と山と、牛に乗る旅人
  $('#art').innerHTML = '<path d="M40 250l80-120 50 70 40-50 120 100Z" fill="#C9DCB4" stroke="#2A2321" stroke-width="5" stroke-linejoin="round"/>' +
    '<circle cx="300" cy="100" r="34" fill="#F8E27F" stroke="#2A2321" stroke-width="5"/>' +
    '<path d="M30 300q30-20 60 0t60 0 60 0 60 0 60 0 60 0" fill="none" stroke="#3C64C8" stroke-width="7" stroke-linecap="round"/><path d="M60 334q30-18 60 0t60 0 60 0 60 0" fill="none" stroke="#3C64C8" stroke-width="5" stroke-linecap="round" opacity=".6"/>' +
    '<g class="fl"><g transform="translate(150 196)"><path d="M0 40c0-24 16-34 46-34s50 6 54 26l14-4-4 16c-6 10-20 12-28 10l-2 22h-10l-2-18H30l-2 18H18l-2-20C6 56 0 50 0 40Z" fill="#8A6A50" stroke="#2A2321" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M100 18c4-8 10-10 16-8M100 18c-2-8 0-12 6-16" fill="none" stroke="#2A2321" stroke-width="4" stroke-linecap="round"/><circle cx="104" cy="30" r="3" fill="#2A2321"/>' +
    '<path d="M36 10c0-16 6-30 18-30s16 14 14 30Z" fill="#fff" stroke="#2A2321" stroke-width="4" stroke-linejoin="round"/><circle cx="52" cy="-30" r="12" fill="#F4EBD5" stroke="#2A2321" stroke-width="4"/><path d="M48 -18q4 14 0 22" fill="none" stroke="#2A2321" stroke-width="3" stroke-linecap="round"/></g></g>' +
    '<circle class="tw" cx="70" cy="90" r="6" fill="#F5D66D" stroke="#2A2321" stroke-width="2"/><circle class="tw" cx="200" cy="60" r="4" fill="#F5D66D"/>';
  var hh = parseInt(location.hash.slice(1), 10);
  show(hh >= 1 && hh <= R.length ? hh - 1 : todayI, false);
})();
