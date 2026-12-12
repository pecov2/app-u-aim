(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // [カナ, 意味, ヘブライ文字, x, y, 色, 文字色, 天体, 柱, 説明, 神の名]
  var S = [
    ['ケテル', '王冠', 'כתר', 150, 44, '#FFFFFF', K, '原初の動き', '均衡', 'すべての始まり。まだ形をもたない、純粋な「在る」という一点。無限の光(アイン・ソフ)が、はじめて現れるところです。', 'エヘイエー(われは在る)'],
    ['コクマー', '知恵', 'חכמה', 250, 104, '#B8B8B8', K, '黄道十二宮', '慈悲', 'ひらめきの閃光。形になる前の、勢いよくほとばしる創造の力。男性的・能動的な原理とされます。', 'ヤハ'],
    ['ビナー', '理解', 'בינה', 50, 104, '#2A2321', '#fff', '土星', '峻厳', 'ひらめきを受けとめ、形を与える器。母なる海にもたとえられる、女性的・受容的な原理です。', 'ヤハウェ・エロヒム'],
    ['ケセド', '慈悲', 'חסד', 250, 214, '#4A78C2', '#fff', '木星', '慈悲', '限りなく与え、広げる愛。ゲドゥラー(偉大さ)とも呼ばれます。', 'エル'],
    ['ゲブラー', '峻厳', 'גבורה', 50, 214, '#E5502E', '#fff', '火星', '峻厳', '切りわけ、ととのえ、限りを与える力。慈悲だけでは形が保てないため、厳しさも欠かせないものとされます。', 'エロヒム・ギボール'],
    ['ティファレト', '美', 'תפארת', 150, 270, '#F5D66D', K, '太陽', '均衡', '慈悲と峻厳を調和させる、樹の中心。すべての流れがここで出会い、美と調和が生まれます。', 'ヤハウェ・エロア・ヴェ・ダアト'],
    ['ネツァク', '勝利', 'נצח', 250, 362, '#7FA05B', '#fff', '金星', '慈悲', '永続する力、感情、芸術、愛。自然の豊かさのように、あふれ出る生命の力。', 'ヤハウェ・ツァバオト'],
    ['ホド', '栄光', 'הוד', 50, 362, '#F2A33A', K, '水星', '峻厳', '知性、言葉、かたち。ネツァクの勢いに、名前と秩序を与えます。', 'エロヒム・ツァバオト'],
    ['イェソド', '基礎', 'יסוד', 150, 418, '#9B6FC4', '#fff', '月', '均衡', 'すべての力が集まり、物質の世界へ流れこむ前の土台。夢や想像、目に見えない世界の領域。', 'シャダイ・エル・ハイ'],
    ['マルクト', '王国', 'מלכות', 150, 500, 'q', K, '地球(四大元素)', '均衡', 'わたしたちが暮らす、目に見える世界。神の光が最後に宿る場所であり、ここから樹をのぼる旅がはじまります。シェキナー(神の臨在)とも結びつけられます。', 'アドナイ・ハ・アレツ']
  ];
  // パス [番号, 始点, 終点, ヘブライ文字, 文字名, タロット]
  var P = [[11, 0, 1, 'א', 'アレフ', '0 愚者'], [12, 0, 2, 'ב', 'ベート', '1 魔術師'], [13, 0, 5, 'ג', 'ギメル', '2 女教皇'], [14, 1, 2, 'ד', 'ダレト', '3 女帝'], [15, 1, 5, 'ה', 'ヘー', '4 皇帝'], [16, 1, 3, 'ו', 'ヴァヴ', '5 教皇'], [17, 2, 5, 'ז', 'ザイン', '6 恋人'], [18, 2, 4, 'ח', 'ヘト', '7 戦車'], [19, 3, 4, 'ט', 'テト', '8 力'], [20, 3, 5, 'י', 'ヨッド', '9 隠者'], [21, 3, 6, 'כ', 'カフ', '10 運命の輪'], [22, 4, 5, 'ל', 'ラメド', '11 正義'], [23, 4, 7, 'מ', 'メム', '12 吊るされた男'], [24, 5, 6, 'נ', 'ヌン', '13 死神'], [25, 5, 8, 'ס', 'サメフ', '14 節制'], [26, 5, 7, 'ע', 'アイン', '15 悪魔'], [27, 6, 7, 'פ', 'ペー', '16 塔'], [28, 6, 8, 'צ', 'ツァディ', '17 星'], [29, 6, 9, 'ק', 'コフ', '18 月'], [30, 7, 8, 'ר', 'レーシュ', '19 太陽'], [31, 7, 9, 'ש', 'シン', '20 審判'], [32, 8, 9, 'ת', 'タヴ', '21 世界']];
  var sel = 5, selP = null, mode = 's';
  function tree(hl) {
    var o = '';
    // 三本の柱
    [[50, '峻厳の柱'], [150, '均衡の柱'], [250, '慈悲の柱']].forEach(function (c) { o += '<rect x="' + (c[0] - 34) + '" y="20" width="68" height="510" rx="34" fill="#fff" opacity=".06"/>'; });
    P.forEach(function (p, i) {
      var a = S[p[1]], b = S[p[2]], on = selP === i, lit = hl && hl.indexOf(i) >= 0;
      o += '<g class="pa" data-p="' + i + '" tabindex="0" role="button" aria-label="第' + p[0] + 'のパス ' + p[4] + ' ' + p[5] + '"><line x1="' + a[3] + '" y1="' + a[4] + '" x2="' + b[3] + '" y2="' + b[4] + '" stroke="transparent" stroke-width="16"/><line x1="' + a[3] + '" y1="' + a[4] + '" x2="' + b[3] + '" y2="' + b[4] + '" stroke="' + (on ? '#E5502E' : lit ? '#F5D66D' : '#DCCFF6') + '" stroke-width="' + (on || lit ? 7 : 5) + '" stroke-linecap="round"/>';
      if (mode === 'p') { var mx = (a[3] + b[3]) / 2, my = (a[4] + b[4]) / 2; o += '<circle cx="' + mx + '" cy="' + my + '" r="10" fill="#33305A" stroke="#DCCFF6" stroke-width="1.5"/><text x="' + mx + '" y="' + (my + 5) + '" text-anchor="middle" font-size="13" fill="#fff" font-family="serif">' + p[3] + '</text>'; }
      o += '</g>';
    });
    o += '<circle cx="150" cy="158" r="24" fill="none" stroke="#DCCFF6" stroke-width="2" stroke-dasharray="4 4"/><text x="150" y="163" text-anchor="middle" font-size="11" font-weight="900" fill="#DCCFF6">ダアト</text>';
    S.forEach(function (s, i) {
      var on = sel === i && mode === 's', f = s[5];
      o += '<g class="sf" data-s="' + i + '" tabindex="0" role="button" aria-label="' + (i + 1) + ' ' + s[0] + '(' + s[1] + ')" aria-pressed="' + on + '">';
      if (f === 'q') {
        var cols = ['#C9C26B', '#7A8C3A', '#8B4A2B', '#2A2321'];
        [[-45, 45], [45, 135], [135, 225], [225, 315]].forEach(function (q, k) { var r = 28, x0 = s[3] + r * Math.cos(q[0] * Math.PI / 180), y0 = s[4] + r * Math.sin(q[0] * Math.PI / 180), x1 = s[3] + r * Math.cos(q[1] * Math.PI / 180), y1 = s[4] + r * Math.sin(q[1] * Math.PI / 180); o += '<path d="M' + s[3] + ' ' + s[4] + 'L' + x0.toFixed(1) + ' ' + y0.toFixed(1) + 'A' + r + ' ' + r + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'Z" fill="' + cols[(k + 3) % 4] + '"/>'; });
        o += '<circle cx="' + s[3] + '" cy="' + s[4] + '" r="28" fill="none" stroke="' + (on ? '#E5502E' : K) + '" stroke-width="' + (on ? 5 : 3) + '"/>';
      } else o += '<circle cx="' + s[3] + '" cy="' + s[4] + '" r="28" fill="' + f + '" stroke="' + (on ? '#E5502E' : K) + '" stroke-width="' + (on ? 5 : 3) + '"/>';
      o += '<text x="' + s[3] + '" y="' + (s[4] - 2) + '" text-anchor="middle" font-size="16" font-weight="900" fill="' + (f === 'q' ? '#fff' : s[6]) + '">' + (i + 1) + '</text><text x="' + s[3] + '" y="' + (s[4] + 13) + '" text-anchor="middle" font-size="9.5" font-weight="900" fill="' + (f === 'q' ? '#fff' : s[6]) + '">' + s[1] + '</text></g>';
    });
    $('#tree').innerHTML = o;
  }
  function info() {
    if (mode === 'p' && selP != null) {
      var p = P[selP], a = S[p[1]], b = S[p[2]];
      $('#tInfo').innerHTML = '<p class="no">第' + p[0] + 'のパス</p><div class="hb">' + p[3] + '</div><h3>' + p[4] + '</h3><div class="facts"><div><b>つなぐセフィラ</b>' + a[0] + '(' + a[1] + ')― ' + b[0] + '(' + b[1] + ')</div><div><b>タロット(黄金の夜明け団の対応)</b>' + p[5] + '</div></div><p class="small">22本のパスは、ヘブライ文字の22文字にあてられます。タロットの大アルカナとの対応は19世紀以降の西洋魔術の伝統によるもので、流派によって異なります。</p>';
      return;
    }
    var s = S[sel];
    $('#tInfo').innerHTML = '<p class="no">第' + (sel + 1) + 'のセフィラ・' + s[8] + 'の柱</p><div class="hb">' + s[2] + '</div><h3>' + s[0] + '<small>' + s[1] + '</small></h3><p>' + s[9] + '</p><div class="facts"><div><b>対応する天体</b>' + s[7] + '</div><div><b>神の名</b>' + s[10] + '</div></div>';
  }
  function setMode(m) { mode = m; document.querySelectorAll('#tmode .chip').forEach(function (b) { b.classList.toggle('on', b.dataset.m === m); b.setAttribute('aria-pressed', b.dataset.m === m); }); if (m === 'p' && selP == null) selP = 0; tree(); info(); }
  $('#tmode').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; if (b.dataset.m === 'flash') { flash(); return; } setMode(b.dataset.m); });
  function pick(e) {
    var s = e.target.closest('[data-s]'), p = e.target.closest('[data-p]');
    if (s) { sel = +s.dataset.s; mode = 's'; setMode('s'); }
    else if (p) { selP = +p.dataset.p; setMode('p'); }
  }
  $('#tree').addEventListener('click', pick);
  $('#tree').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); } });
  // 創造の稲妻(1→10)
  var FL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], busy = false;
  function flash() {
    if (busy) return; busy = true; mode = 's'; var k = 0;
    (function step() { sel = FL[k]; tree(); info(); var path = []; for (var j = 0; j < k; j++) { var a = FL[j], b = FL[j + 1]; P.forEach(function (p, i) { if ((p[1] === a && p[2] === b) || (p[1] === b && p[2] === a)) path.push(i); }); } tree(path); k++; if (k < FL.length) setTimeout(step, 650); else setTimeout(function () { busy = false; }, 600); })();
  }
  setMode('s');

  // 四つの世界
  var W = [['アツィルト', '流出界', '火', 'י ヨッド', '神の光がそのまま流れ出る、もっとも高い世界。ケテル(または上の三つ)に対応。', '#F5D66D'], ['ブリアー', '創造界', '水', 'ה ヘー', '理念が生まれる世界。大天使たちの領域とされます。コクマーとビナーに対応。', '#CFE1F5'], ['イェツィラー', '形成界', '風', 'ו ヴァヴ', '形と感情がととのう世界。天使たちの領域。ケセドからイェソドまでに対応。', '#DCCFF6'], ['アッシャー', '活動界', '地', 'ה ヘー', 'わたしたちの目に見える物質の世界。マルクトに対応。', '#C9DCB4']];
  $('#worlds').innerHTML = W.map(function (w, i) { return '<div class="wd" style="--c:' + w[5] + '"><span class="wn">' + (i + 1) + '</span><b>' + w[0] + '<small>' + w[1] + '</small></b><em>元素:' + w[2] + '・神名の文字:' + w[3] + '</em><p>' + w[4] + '</p></div>'; }).join('');
})();
