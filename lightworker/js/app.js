(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // 用語 [名前, 英語, 色, 説明, 絵]
  var W = [
    ['ライトワーカー', 'Lightworker', '#F5D66D', '「光の仕事をする人」。世界をより愛と調和のある場所にするために生まれてきた、と感じている人たちのこと。特別な職業ではなく、日々の生きかたそのものが「光の仕事」だとされます。', 'sun'],
    ['ヒーラー', 'Healer', '#B9D19E', '人の心や体、魂の癒しにかかわる人。レイキやエネルギーワークを行う人だけでなく、看護や介護、カウンセリングなど、人を癒す仕事全般をさすこともあります。', 'hands'],
    ['ウェイシャワー', 'Wayshower', '#7FA9D9', '「道を示す人」。自分が先に歩いた道を見せることで、ほかの人が進む勇気をもてるようにする人。教師や先駆者のような役割とされます。', 'lantern'],
    ['エンパス', 'Empath', '#F5C2D6', '人の感情や場の空気を、自分のことのように感じとる、共感力の高い人。やさしさの源であると同時に、疲れやすさにもつながるとされます。', 'heart'],
    ['インディゴ・チルドレン', 'Indigo Children', '#3C64C8', '1970年代に、ある人物が「藍色のオーラをもつ子どもたち」と呼んだのがはじまり。古い枠組みに疑問をもち、変革をもたらす世代として語られました。', 'child'],
    ['クリスタル・チルドレン', 'Crystal Children', '#DDEBF5', 'インディゴのあとに来るとされる、穏やかで感受性の豊かな子どもたち。平和と調和をもたらす世代として語られます。', 'crystal'],
    ['アースエンジェル', 'Earth Angel', '#F4F1EA', '「地上の天使」。人間の姿で生まれてきた天使の魂、という考え。人を助けたい気持ちが強い一方、境界線を引くのが苦手とされます。', 'wing'],
    ['グリッドワーカー', 'Gridworker', '#7FA05B', '地球をめぐるエネルギーの網目(グリッド)を整える役割とされる人。聖地をめぐったり、祈りや瞑想をささげたりすることが、その仕事とされます。', 'grid']
  ];
  var DR = {
    sun: '<circle cx="40" cy="40" r="14" fill="#F5D66D" stroke="#2A2321" stroke-width="3"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var r = a * Math.PI / 180; return '<path d="M' + (40 + 20 * Math.cos(r)).toFixed(1) + ' ' + (40 + 20 * Math.sin(r)).toFixed(1) + 'L' + (40 + 29 * Math.cos(r)).toFixed(1) + ' ' + (40 + 29 * Math.sin(r)).toFixed(1) + '" stroke="#2A2321" stroke-width="3.5" stroke-linecap="round"/>'; }).join(''),
    hands: '<path d="M14 54c6-4 12-4 18 0l8 6 8-6c6-4 12-4 18 0" fill="none" stroke="#2A2321" stroke-width="4" stroke-linecap="round"/><path d="M40 20c-6 8-8 14-4 20 2 2 6 2 8 0 4-6 2-12-4-20Z" fill="#7FA05B" stroke="#2A2321" stroke-width="3"/><path class="tw" d="M58 18l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#F5D66D"/>',
    lantern: '<path d="M40 10v8M30 18h20l4 8v26l-4 8H30l-4-8V26Z" fill="#FBF1CC" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M40 30c-4 6-4 10 0 14 4-4 4-8 0-14Z" fill="#F2A33A"/><path d="M14 72c10-6 20-8 26-8s16 2 26 8" fill="none" stroke="#2A2321" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>',
    heart: '<path d="M40 64S14 48 14 30c0-10 8-16 16-16 5 0 8 3 10 6 2-3 5-6 10-6 8 0 16 6 16 16 0 18-26 34-26 34Z" fill="#F5C2D6" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M8 40h8M64 40h8M40 6v6" stroke="#E5502E" stroke-width="3" stroke-linecap="round"/>',
    child: '<circle cx="40" cy="28" r="12" fill="#FBE3D0" stroke="#2A2321" stroke-width="3"/><path d="M24 68c0-18 6-28 16-28s16 10 16 28Z" fill="#3C64C8" stroke="#2A2321" stroke-width="3"/><circle cx="40" cy="40" r="34" fill="none" stroke="#3C64C8" stroke-width="2" stroke-dasharray="3 5" opacity=".7"/>',
    crystal: '<path d="M40 8l14 18-14 46-14-46Z" fill="#DDEBF5" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M26 26h28M40 8v64" stroke="#2A2321" stroke-width="1.5" opacity=".5"/><path class="tw" d="M62 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#9B6FC4"/>',
    wing: '<path d="M40 40C26 24 10 24 6 40c8 0 14 4 18 10 4-6 10-10 16-10ZM40 40c14-16 30-16 34 0-8 0-14 4-18 10-4-6-10-10-16-10Z" fill="#fff" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><ellipse cx="40" cy="20" rx="10" ry="3.5" fill="none" stroke="#F2A33A" stroke-width="3"/>',
    grid: '<circle cx="40" cy="40" r="28" fill="#7FA9D9" stroke="#2A2321" stroke-width="3"/><path d="M12 40h56M40 12v56M18 26c14 6 30 6 44 0M18 54c14-6 30-6 44 0" fill="none" stroke="#C9DCB4" stroke-width="2.5"/>' + [[40, 12], [12, 40], [68, 40], [40, 68], [40, 40]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#F5D66D" stroke="#2A2321" stroke-width="1.5"/>'; }).join('')
  };
  function ill(k, s) { return '<svg viewBox="0 0 80 80" width="' + s + '" height="' + s + '" aria-hidden="true">' + DR[k] + '</svg>'; }
  $('#words').innerHTML = W.map(function (w, i) { return '<button class="wd" data-w="' + i + '" style="--c:' + w[2] + '"><span class="ic">' + ill(w[4], 56) + '</span><b>' + w[0] + '</b><small>' + w[1] + '</small></button>'; }).join('');
  function word(i) {
    var w = W[i];
    $('#winfo').innerHTML = '<span class="ic big" style="--c:' + w[2] + '">' + ill(w[4], 84) + '</span><div><p class="en">' + w[1] + '</p><h3>' + w[0] + '</h3><p>' + w[3] + '</p></div>';
    document.querySelectorAll('#words .wd').forEach(function (b) { b.classList.toggle('on', +b.dataset.w === i); b.setAttribute('aria-pressed', +b.dataset.w === i); });
  }
  $('#words').addEventListener('click', function (e) { var b = e.target.closest('[data-w]'); if (b) word(+b.dataset.w); });
  word(0);

  // 光の役割診断 [キー, 名前, 色, 絵, 説明, 日々の光の仕事, セルフケア]
  var R = {
    heal: ['ヒーラー', '#B9D19E', 'hands', 'そばにいる人の痛みに気づき、やさしく癒す人。あなたの存在そのものが、まわりの安心になっています。', '疲れている人に、あたたかい飲みものと「おつかれさま」を。', '人の痛みを背負いすぎないように。癒す人こそ、自分も癒されていい。'],
    way: ['ウェイシャワー', '#7FA9D9', 'lantern', '自分が先に歩いて、道を照らす人。迷っている人は、あなたの背中を見て勇気をもらいます。', '自分の経験を、飾らずに話してみる。失敗の話こそ、誰かの灯りになります。', '「導かなければ」と気負わずに。あなたが楽しそうに歩くことが、いちばんの道しるべ。'],
    msg: ['メッセンジャー', '#F5D66D', 'sun', 'ことばや表現で、光を届ける人。書いたもの、話したことが、誰かの心にずっと残ります。', '感謝や応援のことばを、ひとつ言葉にして伝える。', '正しさで人を裁かないように。ことばは、やわらかいほど遠くまで届きます。'],
    create: ['クリエイター', '#F5C2D6', 'heart', '絵や音楽、料理や手仕事など、創ることで世界を明るくする人。美しいものは、それだけで人を癒します。', '今日ひとつ、小さく美しいものを作る。部屋に花を一輪かざるだけでも。', '完璧をめざして手が止まらないように。楽しんで作ったものに、光は宿ります。'],
    guard: ['ガーディアン', '#3C64C8', 'child', '弱い立場の人や、自然、動物を守る人。場の空気を感じとり、静かに見守ることができます。', '困っている人や生きものに、気づいたら手をさしのべる。', '人の感情を受けとりすぎたら、ひとりの時間と自然のなかで、自分を取りもどして。'],
    ground: ['グラウンダー', '#7FA05B', 'grid', '理想を、地に足のついた形にする人。暮らしや仕組みを整えることで、光を現実に根づかせます。', '身のまわりの掃除や片づけを、ていねいに。整った場所には、よい流れが生まれます。', 'まじめに背負いこみすぎないように。休むことも、大切な仕事です。']
  };
  var RO = ['heal', 'way', 'msg', 'create', 'guard', 'ground'];
  var Q = [
    ['人から言われてうれしいのは?', [['あなたといると安心する', { heal: 2 }], ['あなたのおかげで一歩ふみだせた', { way: 2 }], ['あなたのことばに救われた', { msg: 2 }], ['あなたの作るものが好き', { create: 2 }]]],
    ['気づくと、ついしているのは?', [['困っている人を助けている', { guard: 1, heal: 1 }], ['部屋や仕組みを整えている', { ground: 2 }], ['何かを作っている', { create: 2 }], ['人に何かを説明している', { msg: 1, way: 1 }]]],
    ['ひかれる場所は?', [['森や神社、自然のなか', { ground: 1, guard: 1 }], ['美術館やライブ会場', { create: 2 }], ['図書館や講演会', { msg: 1, way: 1 }], ['静かなカフェやお風呂', { heal: 2 }]]],
    ['ニュースを見て心が動くのは?', [['弱い立場の人や動物の話', { guard: 2 }], ['新しいことに挑戦した人の話', { way: 2 }], ['心あたたまる人の話', { heal: 1, msg: 1 }], ['地域や社会の仕組みを変えた話', { ground: 2 }]]],
    ['あなたの「光」が出るのは?', [['ことばを選ぶとき', { msg: 2 }], ['手を動かして作るとき', { create: 2 }], ['人の話を聞くとき', { heal: 2 }], ['先頭に立つとき', { way: 2 }]]],
    ['疲れやすい原因は?', [['人の感情を受けとりすぎる', { guard: 1, heal: 1 }], ['期待にこたえようとしすぎる', { way: 1, ground: 1 }], ['伝わらないもどかしさ', { msg: 2 }], ['思うように作れないこと', { create: 2 }]]]
  ];
  var qi = 0, sc = {};
  function show() {
    if (qi >= Q.length) return result();
    var q = Q[qi];
    $('#quiz').innerHTML = '<div class="pg"><i style="width:' + (qi / Q.length * 100) + '%"></i></div><p class="qn">質問 ' + (qi + 1) + ' / ' + Q.length + '</p><h3>' + q[0] + '</h3><div class="ans">' + q[1].map(function (a, i) { return '<button type="button" data-a="' + i + '">' + a[0] + '</button>'; }).join('') + '</div>';
  }
  function result() {
    var k = RO.slice().sort(function (a, b) { return (sc[b] || 0) - (sc[a] || 0) || RO.indexOf(a) - RO.indexOf(b); })[0], r = R[k];
    $('#quiz').innerHTML = '<div class="res" style="--c:' + r[1] + '"><span class="ic big">' + ill(r[2], 96) + '</span><div><p class="lbl">あなたの光の役割は…</p><h3>' + r[0] + '</h3><p>' + r[3] + '</p><div class="facts"><div><b>今日できる光の仕事</b>' + r[4] + '</div><div><b>自分を大切にするために</b>' + r[5] + '</div></div><button class="btn" id="again" type="button">もう一度診断する</button></div></div>';
  }
  $('#quiz').addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (b) { var w = Q[qi][1][+b.dataset.a][1]; Object.keys(w).forEach(function (k) { sc[k] = (sc[k] || 0) + w[k]; }); qi++; show(); return; }
    if (e.target.closest('#again') || e.target.closest('#start')) { qi = 0; sc = {}; show(); }
  });
})();
