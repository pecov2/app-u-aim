(function () {
  var P = window.PL, svg = document.getElementById('hep'), NS = 'http://www.w3.org/2000/svg', cx = 220, cy = 220, R = 160;
  function pt(i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 7; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; }
  var o = '<circle cx="220" cy="220" r="160" fill="none" stroke="#2A2321" stroke-width="1.5" stroke-dasharray="4 5"/>';
  var d = '', k = 3; for (var n = 0; n <= 7; n++) { var p = pt(k); d += (n ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); k = (k + 3) % 7; }
  o += '<path d="' + d + '" fill="none" stroke="#E5502E" stroke-width="2.5" stroke-linejoin="round"/>';
  var WD = ['土', '木', '火', '日', '金', '水', '月'];
  P.forEach(function (q, i) { var p = pt(i); o += '<g class="g" data-z="' + q[1] + '" tabindex="0" role="button" aria-label="' + q[0] + '" id="hp' + i + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="34" fill="' + q[2] + '" stroke="#2A2321" stroke-width="3"/><text x="' + p[0] + '" y="' + (p[1] - 2) + '" text-anchor="middle" font-size="22" font-weight="900">' + q[3] + '</text><text x="' + p[0] + '" y="' + (p[1] + 18) + '" text-anchor="middle" font-size="12" font-weight="900">' + q[0] + '・' + WD[i] + '</text></g>'; });
  svg.innerHTML = o;
  // 今日の惑星
  var DAYMAP = [3, 6, 2, 5, 1, 4, 0], now = new Date(), h = now.getHours() + now.getMinutes() / 60, day = now.getDay();
  var since = h - 6; if (since < 0) { since += 24; day = (day + 6) % 7; }
  var di = DAYMAP[day], hi = (di + Math.floor(since)) % 7, D = P[di], H = P[hi];
  document.getElementById('today').innerHTML = '<div class="tc" data-z="' + D[1] + '" style="--c:' + D[2] + '"><small>今日の惑星</small><b>' + D[3] + ' ' + D[0] + '</b><span>' + '日月火水木金土'[[3, 6, 2, 5, 1, 4, 0].indexOf(di)] + '曜日の守護</span></div><div class="tc" data-z="' + H[1] + '" style="--c:' + H[2] + '"><small>いまの惑星時間</small><b>' + H[3] + ' ' + H[0] + '</b><span>' + Math.floor(since + 1) + '番目の時間</span></div>';
  document.getElementById('hp' + di).classList.add('now');
})();
