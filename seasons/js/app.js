(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, D = window.KOU_DATES, K = window.KOU, SK = window.SEKKI, KEY = 'uaim_seasons_v1';
  var SEASON = [['春', 'Spring', '#F5C2D6', '#F7C6D3'], ['夏', 'Summer', '#CFE1F5', '#9BC27A'], ['秋', 'Autumn', '#F8C4A8', '#E87950'], ['冬', 'Winter', '#DCCFF6', '#9AC8EE']];
  var WEEK = '日月火水木金土';
  function key(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function parse(k) { var a = k.split('-'); return new Date(+a[0], a[1] - 1, +a[2]); }
  function md(k, wk) { var d = parse(k); return (d.getMonth() + 1) + '月' + d.getDate() + '日' + (wk ? '(' + WEEK[d.getDay()] + ')' : ''); }
  function season(n) { return SEASON[Math.floor(n / 18)]; }
  var today = key(new Date());
  // 今日を含む行(D は日付順)
  var ti = 0; for (var i = 0; i < D.length; i++) if (D[i][0] <= today) ti = i;
  var cur = ti;
  function seasonColor(n) { return season(n)[2]; }
  function show(i, push) {
    cur = Math.max(0, Math.min(D.length - 2, i));
    var row = D[cur], n = row[1], k = K[n], sk = Math.floor(n / 3), ss = season(n), end = parse(D[cur + 1][0]); end.setDate(end.getDate() - 1);
    var isToday = cur === ti, endK = key(end);
    document.documentElement.style.setProperty('--sc', ss[2]);
    $('#kk').textContent = isToday ? "Today's season" : ss[1];
    $('#kdate').innerHTML = (isToday ? '今日 ' + md(today, true) : parse(row[0]).getFullYear() + '年') + '<b>' + SK[sk][0] + '・' + ['初候', '次候', '末候'][n % 3] + '</b>';
    $('#kname').textContent = k[0]; $('#kyomi').textContent = k[1]; $('#kmean').textContent = k[2];
    var left = Math.round((parse(D[cur + 1][0]) - parse(today)) / 864e5);
    $('#kper').textContent = md(row[0]) + '〜' + md(endK) + 'ごろ(第' + (n + 1) + '候)' + (isToday ? '。あと' + left + '日で次の「' + K[D[cur + 1][1]][0] + '」へ' : '');
    $('#kart').innerHTML = window.kouArt(k[7], ss[3]);
    $('#today').hidden = isToday;
    $('#four').innerHTML = [['Flower', '季節の草花', k[3], '#F5C2D6'], ['Creature', '生き物', k[4], '#C9DCB4'], ['Nature', '自然', k[5], '#CFE1F5'], ['Taste', '旬の味', k[6], '#F8E27F']]
      .map(function (f) { return '<div class="fc" style="--bg:' + f[3] + '"><span class="en">' + f[0] + '</span><span>' + f[1] + '</span><b>' + f[2] + '</b></div>'; }).join('');
    var base = cur - n % 3;
    $('#sek').innerHTML = '<h3>' + SK[sk][0] + '<small>' + SK[sk][1] + '・二十四節気</small></h3><p>' + SK[sk][2] + '</p><div class="steps3">' +
      [0, 1, 2].map(function (j) { var r = D[base + j]; if (!r) return ''; return '<button data-i="' + (base + j) + '" class="' + (base + j === cur ? 'on' : '') + '">' + ['初候', '次候', '末候'][j] + '・' + md(r[0]) + '<b>' + K[r[1]][0] + '</b></button>'; }).join('') + '</div>';
    [].forEach.call(document.querySelectorAll('.ki'), function (b) { b.classList.toggle('cur', +b.dataset.n === n); });
    if (push) history.replaceState(null, '', isToday ? location.pathname : '#' + (n + 1));
  }
  $('#pv').onclick = function () { show(cur - 1, true); };
  $('#nx').onclick = function () { show(cur + 1, true); };
  $('#today').onclick = function () { show(ti, true); };
  $('#sek').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(+b.dataset.i, true); });
  // 一覧(今年の立春から)
  var startY = ti; while (startY > 0 && D[startY][1] !== 0) startY--;
  function listRow(n) { for (var j = startY; j < D.length; j++) if (D[j][1] === n) return j; return ti; }
  var tab = Math.floor(D[ti][1] / 18);
  function renderList() {
    $('#tabs').innerHTML = SEASON.map(function (s, i) { return '<button class="chip' + (i === tab ? ' on' : '') + '" role="tab" aria-selected="' + (i === tab) + '" data-t="' + i + '">' + s[0] + '</button>'; }).join('');
    var o = ''; for (var n = tab * 18; n < tab * 18 + 18; n++) { var ss = season(n), r = listRow(n);
      o += '<button class="ki' + (n === D[cur][1] ? ' cur' : '') + '" data-n="' + n + '" style="--bg:' + ss[2] + '">' + window.kouArt(K[n][7], ss[3]) + '<span><small>' + SK[Math.floor(n / 3)][0] + '・' + ['初候', '次候', '末候'][n % 3] + '・' + md(D[r][0]) + 'ごろ</small><b>' + K[n][0] + '</b><small>' + K[n][1] + '</small></span></button>'; }
    $('#klist').innerHTML = o;
  }
  $('#tabs').onclick = function (e) { var b = e.target.closest('.chip'); if (!b) return; tab = +b.dataset.t; renderList(); };
  $('#klist').onclick = function (e) { var b = e.target.closest('.ki'); if (!b) return; show(listRow(+b.dataset.n), true); $('#top').scrollIntoView({ behavior: 'smooth' }); };
  renderList();
  // 前に来たときと候が変わっていたら、お知らせ
  var st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  if (st.last && st.last !== D[ti][0]) $('#newb').hidden = false;
  try { localStorage.setItem(KEY, JSON.stringify({ last: D[ti][0] })); } catch (e) {}
  var h = parseInt(location.hash.slice(1), 10);
  show(h >= 1 && h <= 72 ? listRow(h - 1) : ti, false);
})();
