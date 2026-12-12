(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // 意識の次元 [名前, 副題, 色, 説明, キーワード]
  var D = [
    ['3次元意識', '目に見える世界', '#B9A27A', '目に見えるもの、手でふれられるものがすべて、と感じる意識。自分と他人、勝ちと負けをはっきり分け、比べたり競ったりすることで世界をとらえます。ニューエイジ思想では、恐れや不足感が生まれやすい状態とされます。', ['分離', '比較', '恐れ', '過去と未来']],
    ['4次元意識', '目覚めのはじまり', '#9FB4E0', '「目に見えないものもあるかもしれない」と気づきはじめる、移り変わりの意識。思いや感情が現実に影響すると感じ、自分の内側に目が向きはじめます。揺れ動きやすい、橋わたしの段階とされます。', ['気づき', '内省', '揺らぎ', '移行']],
    ['5次元意識', '愛と調和', '#F5D66D', 'すべてはつながっている、と感じる意識。人と比べず、いまここを味わい、恐れよりも愛を選んで生きる状態とされます。ニューエイジ思想で「アセンション(次元上昇)」と呼ばれるのは、おもにこの意識への移行です。', ['一体感', '愛', '今ここ', '感謝']]
  ];
  var ds = 2;
  function ladder() {
    var o = '';
    D.forEach(function (d, i) {
      var y = 230 - i * 90, on = i === ds;
      o += '<g class="st" data-d="' + i + '" tabindex="0" role="button" aria-label="' + d[0] + '" aria-pressed="' + on + '"><rect x="' + (40 + i * 30) + '" y="' + y + '" width="' + (220 - i * 60) + '" height="64" rx="20" fill="' + d[2] + '" fill-opacity="' + (on ? 1 : .5) + '" stroke="' + (on ? '#E5502E' : K) + '" stroke-width="' + (on ? 4 : 2) + '"/><text x="150" y="' + (y + 40) + '" text-anchor="middle" font-size="18" font-weight="900">' + d[0] + '</text></g>';
    });
    o += '<path class="up" d="M280 270V50M270 64l10-14 10 14" fill="none" stroke="#E5502E" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 6"/>';
    $('#ladder').innerHTML = o;
    var d = D[ds];
    $('#dinfo').innerHTML = '<p class="en">' + d[1] + '</p><h3>' + d[0] + '</h3><p class="tags">' + d[4].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</p><p>' + d[3] + '</p>';
  }
  function pd(e) { var g = e.target.closest('[data-d]'); if (g) { ds = +g.dataset.d; ladder(); } }
  $('#ladder').addEventListener('click', pd);
  $('#ladder').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pd(e); } });
  ladder();

  // 意識のものさし [3次元側, 5次元側, ひとこと]
  var P = [
    ['人と比べてしまう', 'ありのままの自分を認める', '比べる心がやわらぐと、他人の幸せも素直に喜べるようになります。'],
    ['過去や未来が気になる', 'いまここを味わう', '深呼吸をひとつ。いま吸っている息は、過去でも未来でもありません。'],
    ['手放すのが怖い', '執着を手放せる', '握りしめた手をひらくと、新しいものを受けとる場所が生まれます。'],
    ['答えを外にさがす', '答えを内に聴く', '静かな時間をつくると、自分の本当の声が聞こえてきます。'],
    ['足りないものが気になる', 'あるものに感謝できる', '寝る前に、今日よかったことを3つ思いだしてみましょう。'],
    ['勝ち負けで考える', 'ともに生きる道をさがす', '「わたし」と「あなた」の両方が大切にされる道は、きっとあります。']
  ];
  $('#scale').innerHTML = P.map(function (p, i) { return '<div class="sc"><span class="l">' + p[0] + '</span><input type="range" min="0" max="4" value="2" data-p="' + i + '" aria-label="' + p[0] + '〜' + p[1] + '"><span class="r">' + p[1] + '</span></div>'; }).join('');
  $('#sbtn').addEventListener('click', function () {
    var v = [].map.call(document.querySelectorAll('#scale input'), function (x) { return +x.value; }), sum = v.reduce(function (a, b) { return a + b; }, 0), low = v.indexOf(Math.min.apply(null, v));
    var head = sum >= 19 ? '5次元的な意識が、日々のなかに根づいているようです' : sum >= 12 ? '気づきの階段を、一歩ずつのぼっているところです' : 'いまは、自分をいたわることから始めるときかもしれません';
    $('#sres').innerHTML = '<div class="meter"><i style="width:' + (sum / 24 * 100).toFixed(0) + '%"></i></div><h3>' + head + '</h3><p>いちばん伸びしろがあるのは「' + P[low][0] + '」→「' + P[low][1] + '」のところ。' + P[low][2] + '</p><p class="small">意識は毎日ゆれ動くもの。点数をつけて落ちこむためではなく、「いまの自分」に気づくためのものさしとして使ってください。</p>';
    $('#sres').hidden = false;
  });

  // 波動を整える習慣
  var H = [['朝の光をあびる', '起きたらカーテンをあけて、太陽の光を感じる。', 'sun'], ['深呼吸', 'ゆっくり吐く呼吸を、数回くりかえす。', 'wind'], ['自然にふれる', '木や花、空や海を、ただ眺める時間をつくる。', 'leaf'], ['感謝を言葉に', '「ありがとう」を、心のなかでも声に出しても。', 'heart'], ['手放しの片づけ', '使っていないものを、ひとつ手放してみる。', 'box'], ['よく眠る', '寝る前の画面の時間を少し減らして、体を休める。', 'moon']];
  var IC = {
    sun: '<circle cx="24" cy="24" r="9" fill="#F5D66D" stroke="#2A2321" stroke-width="2.5"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l3.5 3.5M33.5 33.5L37 37M11 37l3.5-3.5M33.5 14.5L37 11" stroke="#2A2321" stroke-width="2.5" stroke-linecap="round"/>',
    wind: '<path d="M8 18h22a6 6 0 1 0-6-6M8 26h28a6 6 0 1 1-6 6M8 34h14" fill="none" stroke="#7FA9D9" stroke-width="3.5" stroke-linecap="round"/>',
    leaf: '<path d="M10 38C10 20 22 10 40 10c0 18-12 28-30 28Z" fill="#7FA05B" stroke="#2A2321" stroke-width="2.5"/><path d="M10 38L30 18" stroke="#C9DCB4" stroke-width="2.5"/>',
    heart: '<path d="M24 40S8 30 8 19c0-6 5-10 10-10 3 0 5 2 6 4 1-2 3-4 6-4 5 0 10 4 10 10 0 11-16 21-16 21Z" fill="#F5C2D6" stroke="#2A2321" stroke-width="2.5"/>',
    box: '<path d="M8 18l16-8 16 8v18l-16 8-16-8Z" fill="#F8C4A8" stroke="#2A2321" stroke-width="2.5" stroke-linejoin="round"/><path d="M8 18l16 8 16-8M24 26v18" fill="none" stroke="#2A2321" stroke-width="2.5"/>',
    moon: '<path d="M30 8a16 16 0 1 0 10 26A13 13 0 1 1 30 8Z" fill="#F5D66D" stroke="#2A2321" stroke-width="2.5"/>'
  };
  $('#habits').innerHTML = H.map(function (h) { return '<div class="hb"><svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">' + IC[h[2]] + '</svg><b>' + h[0] + '</b><p>' + h[1] + '</p></div>'; }).join('');
})();
