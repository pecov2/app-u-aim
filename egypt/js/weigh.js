(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  var Q = ['わたしは、人のものを盗まなかった', 'わたしは、うそをつかなかった', 'わたしは、人を泣かせなかった', 'わたしは、怒りにまかせて行動しなかった', 'わたしは、人の話に耳をふさがなかった', 'わたしは、自分を大きく見せようとしなかった', 'わたしは、水や食べものをむだにしなかった', 'わたしは、人をうらやんで苦しめなかった'];
  $('#conf').innerHTML = Q.map(function (q, i) { return '<label class="cf"><input type="checkbox" data-i="' + i + '"><span>' + q + '</span></label>'; }).join('');
  function draw(t) {
    var a = t * 14, o = '';
    o += '<path d="M150 40v190M100 238h100" stroke="' + K + '" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="40" r="8" fill="#F5D66D" stroke="' + K + '" stroke-width="3"/>';
    o += '<g transform="rotate(' + a + ' 150 60)"><path d="M40 60h220" stroke="' + K + '" stroke-width="6" stroke-linecap="round"/>' +
      '<g transform="translate(40 60) rotate(' + (-a) + ')"><path d="M0 0v50M-30 50h60l-8 14h-44Z" stroke="' + K + '" stroke-width="3" fill="#F5D66D"/><path d="M0 46c-8-2-12-8-10-14 4-6 10-4 10 0 0-4 6-6 10 0 2 6-2 12-10 14Z" fill="#E5502E" stroke="' + K + '" stroke-width="2"/></g>' +
      '<g transform="translate(260 60) rotate(' + (-a) + ')"><path d="M0 0v50M-30 50h60l-8 14h-44Z" stroke="' + K + '" stroke-width="3" fill="#F5D66D"/><path d="M10 48C-2 44-8 32-6 18c8 4 14 14 16 30Z" fill="#fff" stroke="' + K + '" stroke-width="2"/></g></g>';
    o += '<text x="40" y="160" text-anchor="middle" font-size="13" font-weight="900">心臓</text><text x="260" y="160" text-anchor="middle" font-size="13" font-weight="900">真理の羽根</text>';
    $('#scale').innerHTML = o;
  }
  draw(1);
  $('#wbtn').addEventListener('click', function () {
    var n = document.querySelectorAll('#conf input:checked').length, t = Math.max(0, 1 - n / Q.length), st = 1, step = 0;
    var iv = setInterval(function () { step++; var v = st + (t - st) * (step / 20); draw(v); if (step >= 20) { clearInterval(iv); show(n); } }, 40);
  });
  function show(n) {
    var r = n === Q.length ? ['心臓と羽根がつりあいました', '古代エジプトでは、こうして心が真理の羽根と同じ軽さになった者が、楽園「イアルの野」へ迎えられると信じられていました。'] : n >= 5 ? ['もう少しで、羽根とつりあいそうです', '完璧な人はいません。古代の人々も、『死者の書』の呪文の力を借りて、心臓が自分に不利な証言をしないよう祈りました。今日のふるまいを少しだけ見なおしてみましょう。'] : ['心臓はまだ少し重いようです', '重さは、執着やうらみ、後悔の重さかもしれません。古代エジプトの人々は、日々マアト(真理と調和)にかなう生きかたを大切にしました。心を軽くする一歩を、今日からはじめてみましょう。'];
    $('#wres').innerHTML = '<h3>' + r[0] + '</h3><p>' + r[1] + '</p>';
  }
})();
