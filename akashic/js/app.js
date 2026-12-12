(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // 魂の図書館:本をえらぶ [タイトル, 色, 問いかけ]
  var B = [
    ['はじまりの書', '#F5C2D6', ['子どものころ、時間を忘れて夢中になっていたことは?', 'そのとき、どんな気持ちだった?', 'その気持ちを、いまの暮らしで少し取りもどすとしたら?']],
    ['くりかえしの書', '#9FB4E0', ['人生で何度もくりかえしている出来事や人間関係のパターンは?', 'そのパターンは、あなたに何を教えようとしている?', '次にそれが起きたら、どんな新しい選択ができそう?']],
    ['ゆるしの書', '#B9D19E', ['まだ心のどこかで、ゆるせていない出来事は?', 'その出来事から、あなたが学んだことは?', 'その荷物を少しだけおろすとしたら、どんな言葉をかけたい?']],
    ['たからの書', '#F5D66D', ['人からよく「ありがとう」と言われることは?', 'がんばらなくても、自然にできてしまうことは?', 'その才能で、誰を笑顔にしたい?']],
    ['みらいの書', '#DCCFF6', ['10年後のあなたは、どんな場所で、どんな顔をしている?', 'その人は、いまのあなたに何と声をかける?', 'そこへ向かう、今日できる小さな一歩は?']],
    ['てばなしの書', '#F8C4A8', ['手放したいのに、握りしめているものは?', 'それを手放すのが、なぜこわい?', '手放したあとに、どんな空間が生まれそう?']]
  ];
  function shelf() {
    var o = '<rect x="10" y="20" width="580" height="250" rx="16" fill="#8A5A3C" stroke="' + K + '" stroke-width="3"/><rect x="24" y="34" width="552" height="222" rx="10" fill="#33305A"/>';
    B.forEach(function (b, i) {
      var x = 50 + i * 88, h = 160 + (i % 3) * 18, y = 252 - h, tilt = i === 4 ? ' transform="rotate(6 ' + (x + 30) + ' 252)"' : '';
      o += '<g class="bk" data-b="' + i + '" tabindex="0" role="button" aria-label="' + b[0] + '"' + tilt + '><rect x="' + x + '" y="' + y + '" width="60" height="' + h + '" rx="6" fill="' + b[1] + '" stroke="' + K + '" stroke-width="3"/><rect x="' + (x + 8) + '" y="' + (y + 14) + '" width="44" height="4" fill="' + K + '" opacity=".4"/><rect x="' + (x + 8) + '" y="' + (y + h - 20) + '" width="44" height="4" fill="' + K + '" opacity=".4"/><text x="' + (x + 30) + '" y="' + (y + 34) + '" font-size="17" font-weight="900" writing-mode="tb" fill="' + K + '" letter-spacing="2">' + b[0] + '</text></g>';
    });
    o += '<rect x="10" y="252" width="580" height="18" fill="#6E4A30" stroke="' + K + '" stroke-width="3"/>';
    for (var i = 0; i < 14; i++) o += '<circle cx="' + (40 + i * 40) + '" cy="' + (46 + (i % 3) * 8) + '" r="1.6" fill="#F5D66D" opacity=".8"/>';
    $('#shelf').innerHTML = o;
  }
  shelf();
  function openBook(i) {
    var b = B[i];
    $('#book').innerHTML = '<div class="pg" style="--c:' + b[1] + '"><p class="bt">' + b[0] + '</p><ol>' + b[2].map(function (q, k) { return '<li><b>' + q + '</b><textarea rows="2" aria-label="' + q + '" placeholder="思いうかんだことを、自由に"></textarea></li>'; }).join('') + '</ol><p class="small">書いた内容はどこにも送信・保存されません。残したいときは、ノートに書き写してください。</p></div>';
    $('#book').hidden = false; $('#book').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  $('#shelf').addEventListener('click', function (e) { var g = e.target.closest('[data-b]'); if (g) openBook(+g.dataset.b); });
  $('#shelf').addEventListener('keydown', function (e) { var g = e.target.closest('[data-b]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openBook(+g.dataset.b); } });

  // 誘導瞑想
  var M = ['楽な姿勢で座り、目をとじます。ゆっくり3回、深呼吸をしましょう。', '目の前に、白く光る長い階段をイメージします。一段ずつ、ゆっくりのぼっていきます。', '階段の先に、大きな扉があります。扉をあけると、天井まで本が並ぶ、静かな図書館が広がっています。', 'あなたの名前が書かれた一冊の本が、やわらかく光っています。手にとって、そっと開いてみましょう。', 'そこに書かれている言葉、見える景色、浮かぶ感覚を、ただ受けとってください。意味はあとから考えれば大丈夫です。', '本を閉じ、感謝をつたえて棚に戻します。階段をおりて、ゆっくり目をあけましょう。'];
  var mi = -1, timer = null;
  function step() {
    mi++;
    if (mi >= M.length) { $('#med').innerHTML = '<p class="done">おかえりなさい。浮かんだことを、上の「魂の図書館」の本に書きとめてみましょう。</p><button class="btn" id="mgo" type="button">もう一度</button>'; mi = -1; return; }
    $('#med').innerHTML = '<div class="dots">' + M.map(function (_, k) { return '<i class="' + (k <= mi ? 'on' : '') + '"></i>'; }).join('') + '</div><p class="mt">' + M[mi] + '</p><button class="btn ghost" id="mnext" type="button">' + (mi === M.length - 1 ? 'おわる' : 'つぎへ') + '</button>';
  }
  $('#med').addEventListener('click', function (e) { if (e.target.closest('#mgo') || e.target.closest('#mnext')) step(); });
})();
