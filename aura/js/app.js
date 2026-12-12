(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // [キー, 色名, 色, キーワード, 意味, 強み, 気をつけたいこと, 関連するチャクラ, 相性のよい石]
  var A = {
    red: ['赤', '#E5502E', ['情熱', '行動力', '生命力'], '燃えるような生命力のオーラ。思ったらすぐ動き、困難にも正面から立ち向かいます。', '決断が早く、まわりを元気にするエネルギー。', '勢いあまって、怒りやあせりにのまれやすいことも。', '第1チャクラ(ムーラダーラ)', 'ガーネット・カーネリアン'],
    orange: ['オレンジ', '#F2A33A', ['創造', '楽しさ', '社交'], '人生を楽しむ、明るくあたたかいオーラ。人と人をつなぎ、場をなごやかにします。', 'ユーモアと好奇心。新しいことを楽しめる力。', '楽しさを優先しすぎて、続かないことも。', '第2チャクラ(スヴァディシュターナ)', 'カーネリアン・サンストーン'],
    yellow: ['黄', '#F5D66D', ['知性', '希望', '明るさ'], '太陽のように明るい、知性と希望のオーラ。考えることが好きで、前向きな言葉で人を照らします。', '理解が早く、楽観的で、学ぶことが好き。', '考えすぎて、頭でっかちになることも。', '第3チャクラ(マニプーラ)', 'シトリン・タイガーアイ'],
    green: ['緑', '#7FA05B', ['癒し', '調和', '成長'], '森のように穏やかな、癒しと調和のオーラ。人や自然を育て、バランスを大切にします。', 'やさしさと思いやり。そばにいると安心できる人。', '人に尽くしすぎて、自分を後まわしにしがち。', '第4チャクラ(アナーハタ)', 'アベンチュリン・ペリドット'],
    pink: ['ピンク', '#F5C2D6', ['愛', 'やさしさ', '受容'], 'ふんわりとした、無条件の愛のオーラ。人を責めずに受けとめる、包みこむようなやさしさがあります。', '思いやりと、人の痛みに寄りそう力。', '傷つきやすく、ノーと言えないことも。', '第4チャクラ(アナーハタ)', 'ローズクォーツ・インカローズ'],
    blue: ['青', '#7FA9D9', ['誠実', '表現', '平和'], '澄んだ空のような、誠実さとコミュニケーションのオーラ。思ったことを、静かに、まっすぐ伝えます。', '正直さと、落ちついた表現力。', '本音をのみこんで、ひとりで抱えこむことも。', '第5チャクラ(ヴィシュッダ)', 'アクアマリン・ブルーレースアゲート'],
    indigo: ['藍(インディゴ)', '#3C64C8', ['直感', '洞察', '深さ'], '夜空のように深い、直感と洞察のオーラ。目に見えないものを感じとり、物事の本質を見ぬきます。', '鋭い直感と、ひとりで深く考える力。', '人の多い場所で疲れやすく、孤独を感じることも。', '第6チャクラ(アージュニャー)', 'ラピスラズリ・ソーダライト'],
    violet: ['紫', '#9B6FC4', ['霊性', '理想', '変容'], '気高く神秘的な、霊性と理想のオーラ。目に見える世界をこえた、大きな意味を求めます。', '高い理想と、人の心を動かす感受性。', '現実離れして、地に足がつかなくなることも。', '第7チャクラ(サハスラーラ)', 'アメジスト・ラベンダーアメジスト'],
    gold: ['金', '#E8B84A', ['叡智', '守護', '豊かさ'], 'まばゆい光をはなつ、叡智と守護のオーラ。古い宗教画の後光にも描かれる、精神的な成熟の色とされます。', '人を導く知恵と、ゆるぎない安心感。', '人の期待を背負いすぎて、疲れてしまうことも。', '第7チャクラ(サハスラーラ)', 'ルチルクォーツ・シトリン'],
    white: ['白', '#F4F1EA', ['純粋', '浄化', '始まり'], 'すべての色をふくむ、純粋さと浄化のオーラ。まっさらな気持ちで、新しいことを始めようとしている状態とも。', '透明な心と、どんな色にも染まれる柔軟さ。', 'まわりの影響を受けやすく、自分を見失うことも。', '全体', '水晶(クリスタル)・ムーンストーン']
  };
  var ORDER = ['red', 'orange', 'yellow', 'green', 'pink', 'blue', 'indigo', 'violet', 'gold', 'white'];
  var Q = [
    ['朝起きて、まず思うのは?', [['よし、今日もやるぞ', { red: 2 }], ['今日は何をして楽しもう', { orange: 2 }], ['今日の予定を整理しよう', { yellow: 2 }], ['もう少しだけ静かに過ごしたい', { indigo: 1, white: 1 }]]],
    ['友だちが落ちこんでいたら?', [['だまってそばにいる', { pink: 2 }], ['話をじっくり聞く', { green: 1, blue: 1 }], ['気晴らしに連れだす', { orange: 2 }], ['具体的な解決策を一緒に考える', { yellow: 1, red: 1 }]]],
    ['ひかれる景色は?', [['夕焼けや燃える炎', { red: 2 }], ['森や草原', { green: 2 }], ['海や青空', { blue: 2 }], ['満天の星空', { indigo: 1, violet: 1 }]]],
    ['人からよく頼まれるのは?', [['リーダーやまとめ役', { red: 1, gold: 1 }], ['相談ごと', { green: 1, pink: 1 }], ['説明や調べもの', { yellow: 2 }], ['場を盛りあげる役', { orange: 2 }]]],
    ['大切にしたい言葉は?', [['愛', { pink: 2 }], ['自由', { orange: 1, violet: 1 }], ['誠実', { blue: 2 }], ['調和', { green: 2 }]]],
    ['疲れたときの回復法は?', [['体を動かして汗をかく', { red: 2 }], ['ひとりで考えごとや読書', { indigo: 2 }], ['瞑想や祈り、神社めぐり', { violet: 2 }], ['とにかくぐっすり眠る', { white: 2 }]]],
    ['自分の弱点だと思うのは?', [['短気なところ', { red: 2 }], ['ノーと言えないところ', { pink: 2 }], ['考えすぎるところ', { yellow: 1, indigo: 1 }], ['影響されやすいところ', { white: 2 }]]],
    ['理想の働きかたは?', [['人を育て、支える仕事', { green: 2 }], ['ことばで伝える仕事', { blue: 2 }], ['人を導き、責任を負う仕事', { gold: 2 }], ['目に見えない世界にふれる仕事', { violet: 2 }]]],
    ['直感が当たることは?', [['とてもよくある', { indigo: 2 }], ['ときどきある', { violet: 1, white: 1 }], ['あまりない、考えて決める', { yellow: 2 }], ['気にしたことがない、まず動く', { red: 1, orange: 1 }]]],
    ['いま、いちばん欲しいものは?', [['新しい挑戦', { red: 1, orange: 1 }], ['心からの安らぎ', { green: 1, pink: 1 }], ['深い気づき', { indigo: 1, violet: 1 }], ['まわりの人の幸せ', { gold: 2 }]]]
  ];
  function figure(c1, c2, big) {
    var id = 'g' + Math.random().toString(36).slice(2, 7);
    return '<svg viewBox="0 0 200 240" aria-hidden="true"' + (big ? ' class="big"' : '') + '><defs><radialGradient id="' + id + '" cx="50%" cy="48%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="' + c1 + '" stop-opacity=".95"/><stop offset=".8" stop-color="' + (c2 || c1) + '" stop-opacity=".55"/><stop offset="1" stop-color="' + (c2 || c1) + '" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse class="glow" cx="100" cy="120" rx="96" ry="116" fill="url(#' + id + ')"/>' +
      '<g fill="#33305A" stroke="' + K + '" stroke-width="3"><circle cx="100" cy="74" r="22"/><path d="M60 214c0-56 14-104 40-104s40 48 40 104Z"/></g></svg>';
  }
  var qi = 0, sc = {};
  function show() {
    if (qi >= Q.length) return result();
    var q = Q[qi];
    $('#quiz').innerHTML = '<div class="pg"><i style="width:' + (qi / Q.length * 100) + '%"></i></div><p class="qn">質問 ' + (qi + 1) + ' / ' + Q.length + '</p><h3>' + q[0] + '</h3><div class="ans">' + q[1].map(function (a, i) { return '<button type="button" data-a="' + i + '">' + a[0] + '</button>'; }).join('') + '</div>';
  }
  function result() {
    var r = ORDER.slice().sort(function (a, b) { return (sc[b] || 0) - (sc[a] || 0) || ORDER.indexOf(a) - ORDER.indexOf(b); }), a = A[r[0]], b = A[r[1]];
    $('#quiz').innerHTML = '<div class="res"><div class="rf">' + figure(a[1], b[1], 1) + '</div><div><p class="lbl">いまのあなたのオーラは…</p><h3><span class="dot" style="background:' + a[1] + '"></span>' + a[0] + '<small>(となりに' + b[0] + ')</small></h3><p class="tags">' + a[2].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</p><p>' + a[3] + '</p><div class="facts"><div><b>輝いているところ</b>' + a[4] + '</div><div><b>気をつけたいこと</b>' + a[5] + '</div><div><b>関連するチャクラ</b>' + a[6] + '</div><div><b>相性のよい石</b>' + a[7] + '</div></div><p class="small">オーラの色は、気分や体調、季節によって変わるとされます。ときどき診断して、心の天気を見るつもりで楽しんでください。</p><button class="btn" id="again" type="button">もう一度診断する</button></div></div>';
  }
  $('#quiz').addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (b) { var w = Q[qi][1][+b.dataset.a][1]; Object.keys(w).forEach(function (k) { sc[k] = (sc[k] || 0) + w[k]; }); qi++; show(); return; }
    if (e.target.closest('#again') || e.target.closest('#start')) { qi = 0; sc = {}; show(); }
  });
  // 色の図鑑
  $('#colors').innerHTML = ORDER.map(function (k) { var a = A[k]; return '<button class="cc" data-c="' + k + '" style="--c:' + a[1] + '"><span class="sw"></span><b>' + a[0] + '</b><small>' + a[2].join('・') + '</small></button>'; }).join('');
  function pick(k) {
    var a = A[k];
    $('#cinfo').innerHTML = '<div class="cf">' + figure(a[1]) + '</div><div><h3><span class="dot" style="background:' + a[1] + '"></span>' + a[0] + 'のオーラ</h3><p>' + a[3] + '</p><div class="facts"><div><b>輝いているところ</b>' + a[4] + '</div><div><b>気をつけたいこと</b>' + a[5] + '</div><div><b>関連するチャクラ</b>' + a[6] + '</div><div><b>相性のよい石</b>' + a[7] + '</div></div></div>';
    document.querySelectorAll('#colors .cc').forEach(function (x) { x.classList.toggle('on', x.dataset.c === k); x.setAttribute('aria-pressed', x.dataset.c === k); });
  }
  $('#colors').addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (b) pick(b.dataset.c); });
  pick('green');
  // 7つの層
  var L = [['エーテル体', '体にいちばん近い層。体のエネルギーのひな型とされ、体調があらわれやすいといわれます。', '#CFE1F5'], ['感情体', '気持ちや感情の層。喜びや悲しみで色が変わるとされます。', '#F5C2D6'], ['メンタル体', '考えや思考の層。頭のまわりで明るく見えるとされます。', '#F5D66D'], ['アストラル体', '人との関係や愛の層。心と霊性をつなぐ橋とされます。', '#B9D19E'], ['エーテル・テンプレート', '物質の世界の「設計図」にあたる層。', '#7FA9D9'], ['天空体', '高い霊的な感情、至福や一体感の層。', '#DCCFF6'], ['ケセリック体', 'いちばん外側で、すべての層をまとめる、魂の層とされます。', '#E8B84A']];
  var ls = 0;
  function layers() {
    var o = '';
    for (var i = 6; i >= 0; i--) o += '<ellipse class="ly" data-l="' + i + '" tabindex="0" role="button" aria-label="' + L[i][0] + '" cx="120" cy="140" rx="' + (52 + i * 11) + '" ry="' + (70 + i * 12) + '" fill="' + L[i][2] + '" fill-opacity="' + (i === ls ? .95 : .45) + '" stroke="' + (i === ls ? '#E5502E' : K) + '" stroke-width="' + (i === ls ? 4 : 1.5) + '"/>';
    o += '<g fill="#33305A" stroke="' + K + '" stroke-width="3" pointer-events="none"><circle cx="120" cy="104" r="18"/><path d="M88 216c0-46 12-86 32-86s32 40 32 86Z"/></g>';
    $('#layers').innerHTML = o;
    $('#linfo').innerHTML = '<p class="no">第' + (ls + 1) + '層</p><h3>' + L[ls][0] + '</h3><p>' + L[ls][1] + '</p>';
  }
  function pl(e) { var g = e.target.closest('[data-l]'); if (g) { ls = +g.dataset.l; layers(); } }
  $('#layers').addEventListener('click', pl);
  $('#layers').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pl(e); } });
  layers();
})();
