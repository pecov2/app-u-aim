(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, O = window.ORACLE;
  function card(o, i) { return window.cardSVG([i, o[0], o[1], '', '', '', '', '', '', o[4], o[5]], 'o' + i + '_' + Math.floor(Math.random() * 1e6)); }
  var deck = [];
  function shuffle() {
    deck = O.map(function (_, i) { return i; }); for (var i = deck.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
    var back = window.backSVG();
    $('#fan').innerHTML = deck.map(function (d, k) { return '<button aria-label="' + (k + 1) + '枚目のカード" data-k="' + k + '" style="animation-delay:' + (k * 0.025).toFixed(3) + 's">' + back + '</button>'; }).join('');
    $('#res').innerHTML = ''; $('#hint').textContent = '気になるカードを1枚タップしてください';
  }
  $('#fan').onclick = function (e) {
    var b = e.target.closest('button'); if (!b || $('#res').innerHTML) return;
    var i = deck[+b.dataset.k], o = O[i]; b.classList.add('gone'); $('#hint').textContent = 'あなたへのメッセージ';
    $('#res').innerHTML = '<div class="oc" id="oc"><div class="f bk">' + window.backSVG() + '</div><div class="f fr">' + card(o, i) + '</div></div>' +
      '<div class="om" id="om"><span class="en">' + o[0] + '</span><h2>' + o[1] + '</h2><p>' + o[2] + '</p><p class="act"><b>今日のアクション</b>' + o[3] + '</p><button class="btn" id="again">もう一度引く</button></div>';
    requestAnimationFrame(function () { requestAnimationFrame(function () { $('#oc').classList.add('flip'); $('#om').classList.add('on'); }); });
    $('#again').onclick = function () { shuffle(); $('.table').scrollIntoView({ behavior: 'smooth' }); };
    $('#res').scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  $('#shuffle').onclick = function () { shuffle(); $('.table').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  shuffle();
  $('#all').innerHTML = O.map(function (o, i) { return '<div>' + card(o, i) + '<span><b>' + o[1] + '</b><p>' + o[3] + '</p></span></div>'; }).join('');
  var picks = [2, 14, 29];
  $('#art').innerHTML = picks.map(function (p, k) { var rot = (k - 1) * 14, x = 110 + k * 90; return '<g class="fl" style="animation-delay:-' + k + 's"><g transform="translate(' + (x - 70) + ' 60) rotate(' + rot + ' 70 112) scale(.7)">' + card(O[p], 'h' + k).replace('<svg ', '<svg width="200" height="320" ') + '</g></g>'; }).join('');
})();
