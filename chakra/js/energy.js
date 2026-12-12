(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, C = window.CHAKRA, K = '#2A2321';
  var Y = [366, 318, 268, 214, 160, 106, 52];
  function nadi() {
    var o = '<path d="M120 380V40" stroke="#F5D66D" stroke-width="10" stroke-linecap="round" opacity=".25"/><path d="M120 380V40" stroke="#F5D66D" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>';
    function curve(side) {
      var d = 'M120 ' + Y[0];
      for (var i = 0; i < 5; i++) { var s = (i % 2 ? -1 : 1) * side, a = Y[i], b = Y[i + 1]; d += 'C' + (120 + s * 70) + ' ' + (a - 8) + ' ' + (120 + s * 70) + ' ' + (b + 8) + ' 120 ' + b; }
      return d;
    }
    o += '<path d="' + curve(-1) + '" fill="none" stroke="#CFE1F5" stroke-width="5" stroke-linecap="round"/><path d="' + curve(1) + '" fill="none" stroke="#F8C4A8" stroke-width="5" stroke-linecap="round"/>';
    o += '<text x="34" y="250" fill="#CFE1F5" font-size="13" font-weight="900" text-anchor="middle">イダー</text><text x="34" y="266" fill="#CFE1F5" font-size="16" text-anchor="middle">☾</text><text x="206" y="250" fill="#F8C4A8" font-size="13" font-weight="900" text-anchor="middle">ピンガラ</text><text x="206" y="268" fill="#F8C4A8" font-size="18" text-anchor="middle">☀︎</text>';
    // とぐろを巻く蛇(3回半)
    var sp = '', n = 0;
    for (var t = 0; t <= Math.PI * 7; t += 0.2) { var r = 10 + t * 1.6; sp += (n++ ? 'L' : 'M') + (120 + r * Math.cos(t)).toFixed(1) + ' ' + (392 + r * Math.sin(t) * .35).toFixed(1); }
    o += '<path id="snake" d="' + sp + '" fill="none" stroke="#B9D19E" stroke-width="4" stroke-linecap="round"/>';
    C.forEach(function (c, i) { o += '<circle class="ch" data-i="' + i + '" cx="120" cy="' + Y[i] + '" r="12" fill="' + c[4] + '" stroke="' + K + '" stroke-width="2.5" opacity=".45"/>'; });
    o += '<circle class="kl" id="kl" cx="120" cy="392" r="9" fill="#fff" opacity="0"/>';
    $('#nadi').innerHTML = o;
  }
  nadi();
  var running = false;
  $('#kgo').addEventListener('click', function () {
    if (running) return; running = true;
    var kl = $('#kl'), chs = document.querySelectorAll('#nadi .ch');
    chs.forEach(function (c) { c.setAttribute('opacity', '.45'); c.setAttribute('r', 12); });
    kl.style.transition = 'none'; kl.setAttribute('cy', 392); kl.setAttribute('opacity', 1); $('#snake').setAttribute('opacity', '.4');
    var i = 0;
    (function step() {
      if (i >= Y.length) { setTimeout(function () { kl.setAttribute('opacity', 0); $('#snake').setAttribute('opacity', 1); running = false; }, 1400); return; }
      kl.style.transition = 'cy .7s ease-in-out'; kl.setAttribute('cy', Y[i]);
      var c = chs[i]; setTimeout(function () { c.setAttribute('opacity', 1); c.setAttribute('r', 15); i++; step(); }, 750);
    })();
  });

  // 五つの風(ヴァーユ) [名前, 場所, はたらき, 説明, 色, 矢印の向き]
  var V = [
    ['プラーナ', '胸・頭', '取りいれる', '息や食べもの、印象など、外から内へ取りいれる風。', '#F5C2D6', 'in'],
    ['アパーナ', '下腹・骨盤', '外へ出す', '排せつなど、いらないものを下へ、外へと出す風。', '#E5502E', 'down'],
    ['サマーナ', 'おへそのあたり', '消化する', '取りいれたものを消化し、自分のものにする、まんなかの風。', '#F5D66D', 'spin'],
    ['ウダーナ', 'のど', '上へのぼる', '声や表現、意識の上昇にかかわる、上向きの風。', '#7FA9D9', 'up'],
    ['ヴィヤーナ', '全身', 'めぐらせる', 'からだのすみずみまで、エネルギーを行きわたらせる風。', '#B9D19E', 'out']
  ];
  var AR = {
    in: '<path d="M10 32h28M28 22l10 10-10 10M54 32H34" stroke="' + K + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    down: '<path d="M32 10v40M20 38l12 12 12-12" stroke="' + K + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    spin: '<path d="M32 14a18 18 0 1 1-17 12" stroke="' + K + '" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M10 22l5 4 5-6" stroke="' + K + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    up: '<path d="M32 54V14M20 26l12-12 12 12" stroke="' + K + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    out: '<path d="M32 32L12 12M32 32l20-20M32 32L12 52M32 32l20 20" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="6" fill="' + K + '"/>'
  };
  $('#vayu').innerHTML = V.map(function (v) { return '<div class="vy"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="' + v[4] + '" opacity=".5"/>' + AR[v[5]] + '</svg><b>' + v[0] + '</b><em>' + v[1] + '・' + v[2] + '</em><p>' + v[3] + '</p></div>'; }).join('');
})();
