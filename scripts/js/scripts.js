(function () {
  var $ = function (s) { return document.querySelector(s); };
  function g(d, s) { return '<svg viewBox="-2 -2 36 44" width="' + s + '" height="' + s * 1.2 + '" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  $('#abc').innerHTML = '<div class="ah"><span>意味</span><span>原シナイ文字</span><span>フェニキア文字</span><span>ギリシャ文字</span><span>ラテン文字</span></div>' + window.ABC.map(function (a) { return '<div class="ar"><span class="m"><b>' + a[1] + '</b><small>' + a[0] + '</small></span><span>' + g(a[2], 40) + '</span><span>' + g(a[3], 40) + '</span><span class="t">' + a[4] + '</span><span class="t">' + a[5] + '</span></div>'; }).join('');
  $('#kj').innerHTML = window.KANJI.map(function (k) { return '<div class="kc"><span class="o">' + g(k[0], 46) + '</span><i>→</i><span class="k">' + k[1] + '</span><small>' + k[2] + '</small></div>'; }).join('');
  // オガム
  var OG = { b: [1, 1], l: [1, 2], f: [1, 3], v: [1, 3], w: [1, 3], s: [1, 4], n: [1, 5], h: [2, 1], d: [2, 2], t: [2, 3], c: [2, 4], k: [2, 4], q: [2, 5], m: [3, 1], g: [3, 2], z: [3, 4], r: [3, 5], a: [4, 1], o: [4, 2], u: [4, 3], e: [4, 4], i: [4, 5], y: [4, 5], j: [4, 5], p: [1, 1], x: [2, 4] };
  function ogham(v) {
    var x = 20, o = '', W;
    v.toLowerCase().split('').forEach(function (ch) {
      if (ch === ' ') { x += 18; return; } var c = OG[ch]; if (!c) return;
      for (var i = 0; i < c[1]; i++) { var px = x + i * 8;
        if (c[0] === 1) o += '<line x1="' + px + '" y1="50" x2="' + px + '" y2="80"/>';
        else if (c[0] === 2) o += '<line x1="' + px + '" y1="20" x2="' + px + '" y2="50"/>';
        else if (c[0] === 3) o += '<line x1="' + (px - 8) + '" y1="78" x2="' + (px + 8) + '" y2="22"/>';
        else o += '<line x1="' + px + '" y1="42" x2="' + px + '" y2="58"/>'; }
      x += c[1] * 8 + 14;
    });
    W = Math.max(x + 20, 200);
    return '<svg viewBox="0 0 ' + W + ' 100" style="width:' + Math.min(W * 1.6, 900) + 'px;max-width:100%" role="img" aria-label="オガム文字で書いた名前"><g stroke="#F5E6C4" stroke-width="4" stroke-linecap="round"><path d="M6 50H' + (W - 6) + '"/>' + o + '</g></svg>';
  }
  function upd() { $('#oout').innerHTML = ogham($('#onm').value || ''); }
  $('#onm').addEventListener('input', upd); upd();
})();
