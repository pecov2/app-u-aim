(function () {
  var G = window.GUA, svg = document.getElementById('lp'), info = document.getElementById('linfo'), cx = 200, cy = 200;
  function P(r, a) { a = (a - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  // 南を上に描く(中国の伝統的な地図の向き): 表示角 = 方位角 + 180
  var o = '<circle cx="200" cy="200" r="190" fill="#E8C88A" stroke="#2A2321" stroke-width="3"/>';
  G.forEach(function (g, i) {
    var a = g[4] + 180, a1 = a - 22.5, a2 = a + 22.5, p1 = P(185, a1), p2 = P(185, a2), q1 = P(70, a1), q2 = P(70, a2), t = P(150, a), t2 = P(110, a);
    o += '<g class="lg" data-g="' + i + '" tabindex="0" role="button" aria-label="' + g[3] + '・' + g[1] + '"><path d="M' + q1 + 'L' + p1 + 'A185 185 0 0 1 ' + p2 + 'L' + q2 + 'A70 70 0 0 0 ' + q1 + 'Z" fill="' + g[7] + '" stroke="#2A2321" stroke-width="2"/>' +
      '<text x="' + t[0] + '" y="' + (t[1] + 9) + '" text-anchor="middle" font-size="26" font-weight="900" font-family="serif">' + g[1] + '</text><text x="' + t2[0] + '" y="' + (t2[1] + 5) + '" text-anchor="middle" font-size="13" font-weight="900">' + g[3] + '</text></g>';
  });
  o += '<circle cx="200" cy="200" r="66" fill="#33305A" stroke="#2A2321" stroke-width="3"/><path d="M200 150L212 200L200 250L188 200Z" fill="#fff" stroke="#2A2321" stroke-width="2"/><path d="M200 250L212 200L188 200Z" fill="#E5502E"/><text x="200" y="146" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">南</text>';
  svg.innerHTML = o;
  function show(i) { var g = G[i]; info.innerHTML = '<p class="en">' + g[3] + '</p><h3>' + g[1] + '(' + g[2] + ')― ' + g[5] + '</h3><p><b>五行</b> ' + g[6] + '　<b>家族</b> ' + g[8] + '<br><b>かかわること</b> ' + g[9] + '</p><p>この方位を、明るく、すっきりと保つことがすすめられます。</p>'; document.querySelectorAll('.lg').forEach(function (e) { e.style.opacity = +e.dataset.g === i ? 1 : .55; e.setAttribute('aria-pressed', +e.dataset.g === i); }); }
  document.addEventListener('click', function (e) { var g = e.target.closest('.lg'); if (g) show(+g.dataset.g); });
  document.addEventListener('keydown', function (e) { var g = e.target.closest && e.target.closest('.lg'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(+g.dataset.g); } });
  show(4);
  // チェック
  var T = window.TIPS, box = document.getElementById('tips');
  box.innerHTML = T.map(function (t, i) { return '<label class="tp"><input type="checkbox" data-i="' + i + '"><span>' + t + '</span></label>'; }).join('') + '<p class="tres" id="tres" aria-live="polite"></p>';
  function upd() { var n = box.querySelectorAll('input:checked').length; document.getElementById('tres').textContent = n + ' / ' + T.length + ' ― ' + (n >= 7 ? '気の流れが、とてもととのった住まいです。' : n >= 4 ? 'よい流れです。チェックのない所から、ひとつずつ。' : 'まずは玄関の片づけから始めてみましょう。'); }
  box.addEventListener('change', upd); upd();
})();
