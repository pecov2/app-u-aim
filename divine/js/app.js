(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // [男性性(健やか), 女性性(健やか), 男性性(かたより), 女性性(かたより)]
  var P = [
    ['行動する・はじめる', '受けとる・待つ', 'あせって休めない', '動けず流される'],
    ['方向を決める・集中する', '全体を感じる・ひろげる', 'ひとつのことしか見えない', '気が散って決められない'],
    ['論理で考える', '直感で感じる', '感情を切りすてる', '感情にのみこまれる'],
    ['守る・境界を引く', '育む・包みこむ', '支配する・押しつける', '自分を犠牲にする'],
    ['与える', 'つながる・受容する', '見返りを求める', '依存する']
  ];
  $('#ptab').innerHTML = '<thead><tr><th>健やかな男性性</th><th>健やかな女性性</th></tr></thead><tbody>' + P.map(function (p) { return '<tr><td>' + p[0] + '</td><td>' + p[1] + '</td></tr>'; }).join('') + '</tbody>';
  $('#wtab').innerHTML = '<thead><tr><th>かたよった男性性</th><th>かたよった女性性</th></tr></thead><tbody>' + P.map(function (p) { return '<tr><td>' + p[2] + '</td><td>' + p[3] + '</td></tr>'; }).join('') + '</tbody>';

  // バランスチェック
  var Q = ['最近、休むより動いていることが多い', '自分で決めて進めることが多い', '理由や根拠を大切にする', '人や物事を守る立場になりやすい', '自分から与えることが多い'];
  var Q2 = ['ゆっくり休む時間をとれている', '流れにまかせることができる', '直感や気分を大切にする', '人に甘えたり頼ったりできる', '人の好意を素直に受けとれる'];
  $('#qm').innerHTML = Q.map(function (q, i) { return '<label class="ql"><span>' + q + '</span><input type="range" min="0" max="4" value="2" data-m="' + i + '" aria-label="' + q + '"></label>'; }).join('');
  $('#qf').innerHTML = Q2.map(function (q, i) { return '<label class="ql"><span>' + q + '</span><input type="range" min="0" max="4" value="2" data-f="' + i + '" aria-label="' + q + '"></label>'; }).join('');
  function yinyang(m, f) {
    var tot = m + f || 1, r = m / tot, ang = (r - .5) * 70;
    var o = '<g transform="rotate(' + ang.toFixed(1) + ' 150 150)"><circle cx="150" cy="150" r="110" fill="#F4F1EA" stroke="' + K + '" stroke-width="4"/><path d="M150 40a110 110 0 0 1 0 220a55 55 0 0 1 0-110a55 55 0 0 0 0-110Z" fill="#33305A"/><circle cx="150" cy="95" r="16" fill="#33305A"/><circle cx="150" cy="205" r="16" fill="#F4F1EA"/></g>';
    o += '<line x1="20" y1="290" x2="280" y2="290" stroke="' + K + '" stroke-width="3"/><path d="M150 290l-12 16h24Z" fill="' + K + '"/>';
    return o;
  }
  function calc() {
    var m = 0, f = 0;
    document.querySelectorAll('#qm input').forEach(function (x) { m += +x.value; });
    document.querySelectorAll('#qf input').forEach(function (x) { f += +x.value; });
    $('#yy').innerHTML = yinyang(m, f);
    var d = m - f, t;
    if (Math.abs(d) <= 3) t = ['ほどよく調和しています', '動くことと休むこと、与えることと受けとることの、両方を大切にできているようです。その心地よさを、これからも意識してみてください。'];
    else if (d > 3) t = ['男性性(陽)がやや強めです', '動きつづけ、与えつづけて、少し疲れていませんか。ときには何もしない時間をつくり、人の助けを素直に受けとってみましょう。女性性の「受けとる力」は、あなたをもっと軽くしてくれます。'];
    else t = ['女性性(陰)がやや強めです', '感じる力や受けとる力が豊かな一方で、決めることや動くことを先のばしにしていませんか。小さなことからひとつ自分で決めて、一歩動いてみると、男性性の「進む力」が目を覚まします。'];
    $('#yres').innerHTML = '<h3>' + t[0] + '</h3><p>' + t[1] + '</p><p class="nums"><span>男性性 ' + m + '/20</span><span>女性性 ' + f + '/20</span></p>';
  }
  document.addEventListener('input', function (e) { if (e.target.closest('#qm') || e.target.closest('#qf')) calc(); });
  calc();

  // 東西の聖なる対
  var C = [
    ['陰と陽', '中国', '#33305A', '光と影、動と静のように、反対でありながら補いあい、たがいのなかに相手の種をもつ二つの力。', '../inyou/', '陰陽五行図鑑'],
    ['シヴァとシャクティ', 'インド', '#E5502E', '純粋な意識であるシヴァと、創造の力であるシャクティ。クンダリニーの目覚めは、ふたりの合一として語られます。', '../chakra/', 'チャクラ・エネルギー図鑑'],
    ['イザナギとイザナミ', '日本', '#F5C2D6', '天の浮橋に立ち、国と神々を生んだ夫婦の神。柱をめぐって声をかけあう場面が、古事記に描かれます。', '../kami/', '日本神話図鑑'],
    ['アニマとアニムス', '心理学', '#7FA9D9', 'ユングは、男性の心の奥には女性的な像(アニマ)が、女性の心の奥には男性的な像(アニムス)があると考えました。', '../mystic/', '神秘思想人物図鑑'],
    ['錬金術の「結婚」', '西洋', '#F5D66D', '錬金術では、太陽と月、王と女王の結婚(コニウンクティオ)が、対立するものの統合と、魂の完成の象徴とされました。', '../kabbala/', '生命の樹図鑑']
  ];
  $('#pairs').innerHTML = C.map(function (c) { return '<div class="pr" style="--c:' + c[2] + '"><span class="rg">' + c[1] + '</span><b>' + c[0] + '</b><p>' + c[3] + '</p><a href="' + c[4] + '">→ ' + c[5] + '</a></div>'; }).join('');
})();
