(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, O = window.OMA, K = '#2A2321';
  function light(hex) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; return 'rgb(' + [r, g, b].map(function (v) { return Math.round(v + (255 - v) * .72); }).join(',') + ')'; }
  function lum(hex) { var n = parseInt(hex.slice(1), 16); return .299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255); }
  function dark(hex) { var n = parseInt(hex.slice(1), 16), l = .299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255); return l < 140; }
  function art(o) {   // お守り袋の絵(0 0 120 170)
    var c = o[3], tc = dark(c) ? '#fff' : K;
    return '<svg viewBox="0 0 120 170" aria-hidden="true"><path d="M60 6c-12 0-12 18 0 18s12-18 0-18Z" fill="none" stroke="#E5502E" stroke-width="5"/><path d="M48 22l-6 14M72 22l6 14" stroke="#E5502E" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M22 46l38-18 38 18v104a12 12 0 0 1-12 12H34a12 12 0 0 1-12-12Z" fill="' + c + '" stroke="' + K + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M30 52l30-14 30 14" fill="none" stroke="' + (dark(c) ? '#EBC46A' : '#fff') + '" stroke-width="3" stroke-dasharray="4 4"/>' +
      '<rect x="40" y="70" width="40" height="70" rx="4" fill="#FFFDF6" stroke="' + K + '" stroke-width="3"/><text x="60" y="118" text-anchor="middle" font-size="34" font-weight="900" fill="' + (c === '#F5D66D' || c === '#EBC46A' ? '#E5502E' : lum(c) > 175 ? K : c) + '" font-family="Noto Serif JP,Hiragino Mincho ProN,serif">' + o[2] + '</text>' +
      '<text x="60" y="64" text-anchor="middle" font-size="9" font-weight="900" fill="' + tc + '" font-family="sans-serif">御守</text></svg>';
  }
  var cur = -1;
  function show(i, scroll) {
    cur = i; var o = O[i];
    $('#detail').innerHTML = '<div class="om" style="--bg:' + light(o[3]) + '">' + art(o) + '<h2>' + o[0] + '</h2><small>' + o[1] + '</small></div>' +
      '<div class="db"><h3><span class="en">Meaning</span>どんなお守り？</h3><p>' + o[4] + '</p><h3><span class="en">How to keep</span>持ち方のコツ</h3><p>' + o[5] + '</p>' +
      '<h3><span class="en">Shrines</span>代表的な神社・お寺</h3><ul>' + o[6].map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><p class="small">ご縁のある神さま・仏さま: ' + o[7] + '</p></div>';
    [].forEach.call(document.querySelectorAll('.gi'), function (b) { b.classList.toggle('cur', +b.dataset.i === i); });
    [].forEach.call(document.querySelectorAll('#wishes .chip'), function (b) { var on = +b.dataset.i === i; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    history.replaceState(null, '', '#' + encodeURIComponent(o[0]));
    if (scroll) $('#detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('#wishes').innerHTML = O.slice(0, 12).map(function (o, i) { return '<button class="chip" data-i="' + i + '" aria-pressed="false">' + o[0].replace('守', '') + '</button>'; }).join('');
  $('#gal').innerHTML = O.map(function (o, i) { return '<button class="gi" data-i="' + i + '">' + art(o) + '<b>' + o[0] + '</b><small>' + o[4].split('。')[0].slice(0, 22) + '…</small></button>'; }).join('');
  document.addEventListener('click', function (e) { var b = e.target.closest('#wishes .chip, .gi'); if (b) show(+b.dataset.i, true); });
  $('#flow').innerHTML = [['授かる', '神社やお寺の授与所で、初穂料(お志)を納めて受けます。お参りをしてから受けるのが基本です。', '#FBF1CC'], ['大切に持つ', 'かばんや財布など身近なところに。家なら目線より高い清潔な場所に。中は開けません。', '#DCCFF6'], ['1年をめどに', '1年をひと区切りに、また願いがかなったら、お礼とともに見直しのとき。', '#C9DCB4'], ['返納する', '授かった社寺の古札納所へ。どんど焼きでお焚き上げしてもらうことも。', '#F5C2D6']]
    .map(function (f) { return '<div class="fl3" style="--bg:' + f[2] + '"><b>' + f[0] + '</b><p>' + f[1] + '</p></div>'; }).join('');
  $('#faq').innerHTML = window.FAQ.map(function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('');
  var h = decodeURIComponent(location.hash.slice(1)); O.forEach(function (o, i) { if (o[0] === h) show(i, false); });
  // 絵
  $('#art').innerHTML = [[1, 70, 80, -12], [3, 150, 40, 4], [5, 230, 90, 14]].map(function (a, i) { return '<g class="fl" style="animation-delay:-' + i * .6 + 's"><g transform="translate(' + a[1] + ' ' + a[2] + ') rotate(' + a[3] + ' 60 85) scale(1.25)">' + art(O[a[0]]).replace(/<\/?svg[^>]*>/g, '') + '</g></g>'; }).join('');
})();
