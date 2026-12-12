(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // ---- 3つの概念 ----
  var C = [
    ['ソウルメイト', 'Soulmate', '#F5C2D6', '魂の仲間', '魂のレベルで深く通じあう相手。恋人に限らず、親友、家族、師、ライバルなど、人生のなかで何人もいるとされます。おたがいを成長させるために出会う、魂のグループの仲間です。', 'たくさん', 2],
    ['ツインソウル', 'Twin Soul', '#DCCFF6', '同じ魂から分かれた存在', 'もとはひとつの魂が、いくつかに分かれて生まれてきた存在とされます。性別や年齢、関係のかたちを問わず、ふしぎな懐かしさや、言葉にしなくても通じあう感覚があるといわれます。', '数人', 3],
    ['ツインレイ', 'Twin Ray / Twin Flame', '#F2A33A', 'ただひとりの片割れ', 'ひとつの魂が二つに分かれた、この世でただひとりの「片割れ」とされる存在。出会いは魂の成長を一気に進めるきっかけになり、試練や別れを経て、最後にふたたびひとつに統合されると語られます。日本では2010年代から広まった呼び名で、英語圏の「ツインフレーム」とほぼ同じ意味で使われます。', 'ひとり', 1]
  ];
  var cs = 2;
  function concept() {
    var c = C[cs], o = '';
    // 魂が分かれる図
    var n = c[6] === 1 ? 2 : c[6] === 2 ? 5 : 3;
    o += '<circle cx="150" cy="52" r="34" fill="' + c[2] + '" stroke="' + K + '" stroke-width="3"/><path class="tw" d="M150 36l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#fff"/>';
    for (var i = 0; i < n; i++) {
      var x = n === 1 ? 150 : 50 + i * (200 / (n - 1)), y = 156;
      o += '<path d="M150 86Q' + ((150 + x) / 2) + ' 120 ' + x + ' ' + (y - 22) + '" fill="none" stroke="' + K + '" stroke-width="2" stroke-dasharray="4 5"/><circle cx="' + x + '" cy="' + y + '" r="' + (n === 2 ? 22 : 16) + '" fill="' + c[2] + '" stroke="' + K + '" stroke-width="3"/>';
    }
    if (n === 2) o += '<path d="M76 156h148" stroke="#E5502E" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/><path d="M150 148c-4-6-12-4-12 2 0 6 12 12 12 12s12-6 12-12c0-6-8-8-12-2Z" fill="#E5502E"/>';
    $('#cpic').innerHTML = o;
    $('#cinfo').innerHTML = '<p class="en">' + c[1] + '</p><h3>' + c[0] + '</h3><p class="sub">' + c[3] + '・この世に<b>' + c[5] + '</b></p><p>' + c[4] + '</p>';
    document.querySelectorAll('#ctabs .chip').forEach(function (b) { b.classList.toggle('on', +b.dataset.c === cs); b.setAttribute('aria-pressed', +b.dataset.c === cs); });
  }
  $('#ctabs').innerHTML = C.map(function (c, i) { return '<button class="chip" type="button" data-c="' + i + '">' + c[0] + '</button>'; }).join('');
  $('#ctabs').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) { cs = +b.dataset.c; concept(); } });
  concept();

  // ---- 7つの段階 ----
  var ST = [
    ['予兆', '出会いの前', 'ふしぎな偶然や、同じ数字を何度も見るなど、人生が動きだす前ぶれを感じるとされる時期。自分と向きあうことが増えます。', '#CFE1F5'],
    ['出会い', '魂の再会', '初めてなのに懐かしい、目が合った瞬間にわかった ― 強い引力を感じる出会い。相手が鏡のように、自分の光も影も映しだします。', '#F5C2D6'],
    ['試練', '揺さぶり', '強く惹かれるほど、不安や嫉妬、自分の弱さも浮かびあがります。おたがいの未熟さがぶつかる時期です。', '#F8C4A8'],
    ['サイレント期間', '分離', 'どちらかが離れ(ランナー)、どちらかが追う(チェイサー)とされる時期。連絡が途絶えることもあります。ツインレイ論では、自分自身の課題と向きあうための時間とされます。', '#B8B8C8'],
    ['手放し', '降伏', '相手を追いかけること、思いどおりにしたい気持ちを手放す段階。相手ではなく、自分の人生と自分の心に戻ってきます。', '#DCCFF6'],
    ['覚醒', '自分を愛する', '相手がいてもいなくても満たされている、と感じられるようになる段階。自分を大切にし、自分の道を歩きはじめます。', '#F5D66D'],
    ['統合', 'ひとつになる', 'ふたりがそれぞれ自立したうえで、ふたたび出会い、調和すると語られる段階。ただし統合とは、必ずしも恋人として結ばれることではなく、自分のなかで男性性と女性性が調和することだと考える人も多くいます。', '#B9D19E']
  ];
  $('#stbar').innerHTML = ST.map(function (s, i) { return '<button type="button" data-s="' + i + '" style="--c:' + s[3] + '"><i>' + (i + 1) + '</i><b>' + s[0] + '</b></button>'; }).join('');
  function stage(i) {
    var s = ST[i];
    $('#stinfo').innerHTML = '<p class="no">第' + (i + 1) + '段階・' + s[1] + '</p><h3>' + s[0] + '</h3><p>' + s[2] + '</p>' + (i === 3 ? '<p class="soft">連絡がない時間は、待つための時間ではなく、自分の暮らしと心を整えるための時間と考えてみてください。</p>' : '');
    document.querySelectorAll('#stbar button').forEach(function (b) { b.classList.toggle('on', +b.dataset.s === i); b.setAttribute('aria-pressed', +b.dataset.s === i); });
  }
  $('#stbar').addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (b) stage(+b.dataset.s); });
  stage(1);

  // ---- 心の整理シート ----
  var Q = [
    ['いっしょにいると、安心して素の自分でいられる', 1],
    ['相手の都合や気分しだいで、自分の毎日が大きく揺れている', -1],
    ['おたがいに相手の意見や気持ちを尊重できている', 1],
    ['「これは試練だから」と、つらさや不安をがまんしつづけている', -1],
    ['相手がいなくても、自分の好きなことや大切な人との時間がある', 1],
    ['連絡を待つことに、一日の多くの時間を使っている', -1],
    ['この関係を通して、自分のことを前より好きになれた', 1],
    ['ほかの人に話すと止められそうで、関係のことを誰にも話せない', -1]
  ];
  $('#qs').innerHTML = Q.map(function (q, i) { return '<label class="q"><input type="checkbox" data-i="' + i + '"><span>' + q[0] + '</span></label>'; }).join('');
  $('#qbtn').addEventListener('click', function () {
    var p = 0, n = 0;
    document.querySelectorAll('#qs input').forEach(function (c) { if (c.checked) { if (Q[+c.dataset.i][1] > 0) p++; else n++; } });
    var t;
    if (p + n === 0) t = ['まずは、いまの気持ちを見つめるところから', 'あてはまるものがなくても大丈夫。この関係のなかで、自分がどんなときにうれしく、どんなときにつらいかを、ノートに書いてみるのもおすすめです。'];
    else if (n === 0) t = ['あなたを大切にできている関係のようです', '安心と尊重があり、相手がいなくても自分の時間を持てていることは、どんな名前の関係であっても、いちばん大切な土台です。その心地よさを大切に育ててください。'];
    else if (n <= p) t = ['よい面と、気になる面の両方がありそうです', '惹かれあう気持ちと同時に、心がすり減っている部分もあるようです。「ツインレイだから」「試練だから」という言葉で、自分のつらさを見ないようにしていないか、少しだけ立ち止まってみてください。'];
    else t = ['いまは、相手よりも自分を大切にするときかもしれません', '毎日が相手しだいで揺れていたり、つらさをがまんしつづけていたりするなら、それは魂の試練ではなく、あなたの心が休息を求めているサインかもしれません。ツインレイ論でも、大切な段階は「手放し」と「自分を愛すること」とされています。信頼できる友人や家族に、いまの気持ちを話してみてください。'];
    $('#qres').innerHTML = '<h3>' + t[0] + '</h3><p>' + t[1] + '</p>' + (n >= 3 ? '<p class="small">相手からの暴言や暴力、お金や行動の束縛がある場合は、ひとりで抱えずに「DV相談ナビ #8008(はれれば)」など、専門の窓口に相談してください。</p>' : '');
    $('#qres').hidden = false;
  });
})();
