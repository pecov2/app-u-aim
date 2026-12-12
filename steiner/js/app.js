(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // ---- 四つの構成要素 ----
  var BODY = [
    ['物質体', 'Physical Body', '鉱物', '#B9A27A', '目に見え、さわれる体。石や鉱物と同じ物質の法則にしたがう部分です。死ぬと、物質体は自然の法則だけにゆだねられ、ほどけていきます。'],
    ['エーテル体(生命体)', 'Etheric Body', '植物', '#B9D19E', '成長し、形を保ち、くりかえしリズムを刻む生命の力。植物も持っています。記憶や習慣、体質にもかかわるとされ、シュタイナー教育では7歳ごろまでの育ちの土台と考えます。'],
    ['アストラル体(感受体)', 'Astral Body', '動物', '#F5C2D6', '快・不快、喜びや悲しみ、欲求を感じる魂の体。動物も持っています。眠っているあいだは、物質体とエーテル体から離れるとされます。'],
    ['自我', 'Ego / Das Ich', '人間', '#F5D66D', '「わたし」と言える、ただひとりの霊的な核。人間だけが持つとされます。自我が、ほかの三つの体を少しずつ変容させていくことが、人間の成長だと考えます。']
  ];
  var bs = 3;
  function bodies() {
    var o = '';
    BODY.forEach(function (b, i) {
      var on = i <= bs;
      o += '<g class="bd" data-i="' + i + '" tabindex="0" role="button" aria-label="' + b[0] + '" aria-pressed="' + (i === bs) + '"><circle cx="160" cy="160" r="' + (150 - i * 34) + '" fill="' + b[3] + '" fill-opacity="' + (on ? 1 : .15) + '" stroke="' + K + '" stroke-width="' + (i === bs ? 4 : 2) + '"/><text x="160" y="' + (36 + i * 34) + '" text-anchor="middle" font-size="14" font-weight="900" fill="' + K + '" opacity="' + (on ? 1 : .4) + '">' + b[0].split('(')[0] + '</text></g>';
    });
    $('#bodies').innerHTML = o + '<circle cx="160" cy="160" r="8" fill="#E5502E" pointer-events="none"/>';
    var b = BODY[bs];
    $('#bodyInfo').innerHTML = '<p class="en">' + b[1] + '</p><h3>' + b[0] + '</h3><p>' + b[4] + '</p><div class="king">' + ['鉱物', '植物', '動物', '人間'].map(function (k, i) { return '<span class="' + (i >= bs ? 'on' : '') + '">' + k + '</span>'; }).join('') + '</div><p class="small">この体をもつもの:' + ['鉱物・植物・動物・人間', '植物・動物・人間', '動物・人間', '人間'][bs] + '</p>';
    document.querySelectorAll('#bodyBtns button').forEach(function (x) { x.classList.toggle('on', +x.dataset.i === bs); x.setAttribute('aria-pressed', +x.dataset.i === bs); });
  }
  $('#bodyBtns').innerHTML = BODY.map(function (b, i) { return '<button type="button" class="chip" data-i="' + i + '">' + ['+鉱物', '+植物', '+動物', '+人間'][i] + ' ' + b[0].split('(')[0] + '</button>'; }).join('');
  function pb(e) { var g = e.target.closest('[data-i]'); if (g) { bs = +g.dataset.i; bodies(); } }
  $('#bodies').addEventListener('click', pb); $('#bodyBtns').addEventListener('click', pb);
  $('#bodies').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pb(e); } });
  bodies();

  // ---- 七年周期 ----
  var SEPT = [
    [0, 7, '物質体の時期', '意志', '世界は善である', '#F8C4A8', '体をつくる時期。子どもは、まわりの大人や環境をまるごと模倣して育ちます。安心できるリズムのある暮らしと、自由な遊びが大切とされます。歯が生えかわるころ、つぎの時期へ。'],
    [7, 14, 'エーテル体の時期', '感情', '世界は美しい', '#B9D19E', '心が豊かに育つ時期。尊敬できる大人のもとで、物語や絵、音楽、リズムを通して学びます。シュタイナー学校では、ひとりの担任が8年間クラスをもつのが伝統です。'],
    [14, 21, 'アストラル体の時期', '思考', '世界は真実である', '#CFE1F5', '自分の頭で考え、判断する力が目覚める時期。理想を求め、真実を問い、世界とのかかわりを探します。'],
    [21, 28, '感覚魂の時期', '自我の誕生', '世界を感じつくす', '#F5D66D', 'ようやく「自我」が自由に働きはじめ、さまざまな経験を通して世界を味わう時期。'],
    [28, 35, '悟性魂(心情魂)の時期', '内面の充実', '自分の内側を整える', '#F2A33A', '経験を内側でふりかえり、考えを深め、自分らしい生きかたの土台を固める時期。'],
    [35, 42, '意識魂の時期', '目覚めた意識', '人生の転換点', '#9B6FC4', '人生のなかばで、外の成功だけでは満たされないことに気づき、より深い意味を求めはじめる時期。'],
    [42, 49, '霊我の芽ばえ', '霊的な成熟', '与える人へ', '#DCCFF6', 'これまでに育てた力を、まわりの人や次の世代のために生かしていく時期。'],
    [49, 56, '生命霊の芽ばえ', '叡智', '世界と調和する', '#C9DCB4', '体の力がゆるやかに衰えるかわりに、人生の知恵が深まる時期。'],
    [56, 63, '霊人の芽ばえ', '統合', '人生をまとめる', '#EEF3F7', '人生全体をふりかえり、統合していく時期。63歳以降は、自由に与えられた「恵みの時」ともいわれます。']
  ];
  $('#septBar').innerHTML = SEPT.map(function (s, i) { return '<button type="button" data-k="' + i + '" style="--c:' + s[5] + '"><b>' + s[0] + '–' + s[1] + '</b></button>'; }).join('');
  function sept(k) {
    var s = SEPT[k];
    $('#septInfo').innerHTML = '<p class="ag">' + s[0] + '〜' + s[1] + '歳ごろ</p><h3>' + s[2] + '</h3><p class="tg"><span>' + s[3] + '</span><span>「' + s[4] + '」</span></p><p>' + s[6] + '</p>';
    document.querySelectorAll('#septBar button').forEach(function (b) { b.classList.toggle('on', +b.dataset.k === k); });
  }
  $('#septBar').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) sept(+b.dataset.k); });
  $('#ageForm').addEventListener('submit', function (e) { e.preventDefault(); var a = +$('#age').value; if (!(a >= 0)) return; sept(Math.min(8, Math.floor(a / 7))); $('#ageMsg').textContent = a >= 63 ? '63歳以降は、9つの周期をめぐり終えた「恵みの時」とされます。' : 'いまのあなたは、第' + (Math.floor(a / 7) + 1) + 'の七年期です。'; });
  sept(0);

  // ---- 十二感覚 ----
  var SENSES = [
    ['触覚', '体', '自分の体の境界を感じる。「ここまでがわたし」という安心の土台。'],
    ['生命感覚', '体', '疲れ・空腹・心地よさなど、体の内側の調子を感じる。'],
    ['運動感覚', '体', '自分の手足がどう動いているかを感じる。'],
    ['平衡感覚', '体', 'まっすぐ立ち、バランスをとる。心の落ち着きにもつながる。'],
    ['嗅覚', '魂', 'においを通して、ものの内側の性質にふれる。'],
    ['味覚', '魂', '味わいを通して、食べものの性質を知る。'],
    ['視覚', '魂', '色と光を通して、世界のすがたを受けとる。'],
    ['熱感覚', '魂', '温かさ・冷たさを感じる。人の心の温度も感じとる。'],
    ['聴覚', '霊', '音を通して、ものの内側の響きを聴く。'],
    ['言語感覚', '霊', '音のなかに、言葉としての意味の形を感じとる。'],
    ['思考感覚', '霊', '相手の言葉の奥にある、考えそのものをとらえる。'],
    ['自我感覚', '霊', '目の前の人の「わたし」、その人らしさを感じとる。']
  ];
  var SC = { '体': ['#F8C4A8', '体の感覚(意志にかかわる)'], '魂': ['#B9D19E', '魂の感覚(感情にかかわる)'], '霊': ['#CFE1F5', '霊の感覚(認識にかかわる)'] }, ss = 0;
  function senses() {
    var o = '';
    SENSES.forEach(function (s, i) {
      var a0 = (i * 30 - 90 - 15) * Math.PI / 180, a1 = (i * 30 - 90 + 15) * Math.PI / 180, R = 150, r = 70, on = i === ss;
      function p(a, rr) { return (160 + rr * Math.cos(a)).toFixed(1) + ' ' + (160 + rr * Math.sin(a)).toFixed(1); }
      var am = (i * 30 - 90) * Math.PI / 180, tx = 160 + 112 * Math.cos(am), ty = 160 + 112 * Math.sin(am);
      o += '<g class="sn" data-i="' + i + '" tabindex="0" role="button" aria-label="' + s[0] + '" aria-pressed="' + on + '"><path d="M' + p(a0, R) + 'A' + R + ' ' + R + ' 0 0 1 ' + p(a1, R) + 'L' + p(a1, r) + 'A' + r + ' ' + r + ' 0 0 0 ' + p(a0, r) + 'Z" fill="' + SC[s[1]][0] + '" stroke="' + K + '" stroke-width="' + (on ? 4 : 2) + '"' + (on ? ' transform="translate(' + (6 * Math.cos(am)).toFixed(1) + ' ' + (6 * Math.sin(am)).toFixed(1) + ')"' : '') + '/><text x="' + tx.toFixed(1) + '" y="' + (ty + 5).toFixed(1) + '" text-anchor="middle" font-size="' + (s[0].length > 3 ? 11.5 : 13) + '" font-weight="900" pointer-events="none">' + s[0] + '</text></g>';
    });
    var s = SENSES[ss];
    o += '<circle cx="160" cy="160" r="62" fill="#fff" stroke="' + K + '" stroke-width="2"/><text x="160" y="156" text-anchor="middle" font-size="20" font-weight="900">' + s[0] + '</text><text x="160" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#8B7F78">' + s[1] + 'の感覚</text>';
    $('#senses').innerHTML = o;
    $('#senseInfo').innerHTML = '<p class="grp" style="--c:' + SC[s[1]][0] + '">' + SC[s[1]][1] + '</p><h3>' + s[0] + '</h3><p>' + s[2] + '</p>';
  }
  $('#senses').addEventListener('click', function (e) { var g = e.target.closest('[data-i]'); if (g) { ss = +g.dataset.i; senses(); } });
  $('#senses').addEventListener('keydown', function (e) { var g = e.target.closest('[data-i]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); ss = +g.dataset.i; senses(); } });
  senses();

  // ---- オイリュトミー ----
  var EU = [['A', 'ア', '驚き・開く', '両腕を斜め上にひらく。世界への驚きと感嘆。', 'M60 70 L20 22 M60 70 L100 22'], ['E', 'エ', '自分を保つ', '腕を胸の前で交差させる。ぶつかりながら自分を感じる。', 'M30 50 L90 90 M90 50 L30 90'], ['I', 'イ', 'まっすぐ立つ', '片腕を上へ、もう片腕を下へのばす。「わたし」がまっすぐ立つ。', 'M60 70 L95 16 M60 70 L25 124'], ['O', 'オ', '包みこむ', '腕で大きな輪をつくる。愛をもって何かを抱きしめる。', 'M60 64 C20 64 20 110 60 112 C100 110 100 64 60 64'], ['U', 'ウ', '静まる', '両腕をそろえて下へ、または上へまっすぐ。畏れと静けさ、身を守る。', 'M54 70 L54 128 M66 70 L66 128']];
  $('#eu').innerHTML = EU.map(function (v) { return '<div class="ev"><svg viewBox="0 0 120 170" aria-hidden="true"><circle cx="60" cy="40" r="14" fill="#F5D66D" stroke="' + K + '" stroke-width="3"/><path d="M60 56 V128 M60 128 L44 166 M60 128 L76 166" stroke="' + K + '" stroke-width="5" stroke-linecap="round" fill="none"/><path d="' + v[4] + '" stroke="#9B6FC4" stroke-width="6" stroke-linecap="round" fill="none"/></svg><b><span class="en">' + v[0] + '</span>' + v[1] + '</b><em>' + v[2] + '</em><p>' + v[3] + '</p></div>'; }).join('');
})();
