(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // [キー, 名前, 英名, 色, キャッチ, 特徴, 象徴・キーワード, 使命, 実際の天体, 神話・伝承, 天体の絵]
  var T = {
    ple: ['プレアデス', 'Pleiades', '#F5C2D6', '癒しと愛の星', 'やさしく繊細で、人の気持ちに敏感。争いが苦手で、美しいものや自然、音楽や芸術に心をひかれます。そばにいるだけで、まわりの人がほっとするタイプ。', ['癒し', '共感', '芸術', '調和'], '愛と思いやりで、人の心をあたためること。', 'おうし座にある散開星団。地球から約440光年。日本では「すばる」と呼ばれ、肉眼で6〜7個の星が見えます。', 'ギリシャ神話では、巨人アトラスの7人の娘たち。狩人オリオンに追われ、鳩に、そして星に姿を変えたと語られます。', 'cluster'],
    sir: ['シリウス', 'Sirius', '#7FA9D9', '叡智と教えの星', '知的で、物事のしくみや真理を知りたい気持ちが強い人。学んだことを人に伝えるのが得意で、水や海、イルカなどにひかれるともいわれます。', ['叡智', '教え', '水', '守護'], '知恵を分かちあい、人々を導くこと。', 'おおいぬ座の1等星。地球から約8.6光年。太陽をのぞけば、夜空でいちばん明るい恒星です。', '古代エジプトでは、女神イシスと結びつけられました。夜明け前にシリウスが昇るころナイル川が氾濫し、新しい年のはじまりとされました。', 'bright'],
    arc: ['アルクトゥルス', 'Arcturus', '#F2A33A', '未来と変革の星', '論理的で、新しい技術や仕組みを考えるのが好きな人。少し先の未来が見えているような感覚をもち、古い枠を変えていく力があります。', ['変革', '技術', '癒しの知', '先見性'], '新しい時代のしくみや癒しの方法を、地上にもたらすこと。', 'うしかい座の1等星。地球から約37光年。オレンジ色に輝き、日本では「麦星」とも呼ばれます。', '名前はギリシャ語で「熊の番人」。おおぐま座を見守るように空をめぐる星です。', 'orange'],
    and: ['アンドロメダ', 'Andromeda', '#9B6FC4', '自由と旅の星', '束縛をきらい、自由に生きたい人。ひとつの場所にとどまるより、旅や新しい経験を通して世界を広げていきます。独立心が強く、自分の道を自分で選びます。', ['自由', '旅', '独立', '解放'], '自由に生きる姿を見せ、人々を古い束縛から解き放つこと。', 'アンドロメダ座の方向にある渦巻銀河。地球から約250万光年。肉眼で見える、もっとも遠い天体のひとつです。', 'ギリシャ神話の王女アンドロメダは、海の怪物へのいけにえとして岩に鎖でつながれ、英雄ペルセウスに解き放たれました。', 'galaxy'],
    ori: ['オリオン', 'Orion', '#3FB5B0', '探究と統合の星', '知識欲が強く、白黒をはっきりさせたい探究者。光と闇、善と悪といった対立するものを深く考え、その奥にある真実を見つけようとします。', ['探究', '知識', '光と闇', '統合'], '対立するものを理解し、ひとつにつなぐこと。', '冬の夜空を代表する星座。赤いベテルギウスと白いリゲル、そして三つ星が目印です。', 'ギリシャ神話の力自慢の狩人オリオン。おごった言葉のために、女神の送ったサソリに刺されたといわれます。', 'belt'],
    lyr: ['リラ(こと座)', 'Lyra', '#F5D66D', '古き魂の星', '落ちついていて、どこか懐かしい雰囲気をもつ人。独立心とリーダーシップがあり、創造的。猫が好き、という話がよく語られます。', ['古い魂', '創造', 'リーダーシップ', 'ルーツ'], '自らの創造性で道をひらき、人々に勇気を与えること。', 'こと座の1等星ヴェガは、地球から約25光年。七夕の織姫星で、約1万2千年後には北極星になります。', '竪琴の名手オルフェウスの竪琴。スターシードの物語では、多くの星の種族の「ふるさと」とされることがあります。', 'lyre']
  };
  var ORDER = ['ple', 'sir', 'arc', 'and', 'ori', 'lyr'];
  ORDER.forEach(function (k) { T[k].unshift(k); });
  // [質問, [[答え, {タイプ:点}]...]]
  var Q = [
    ['夜空を見上げたとき、いちばん心ひかれるのは?', [['寄りそうように集まる、小さな星たち', { ple: 2 }], ['ひときわ明るく輝く、青白い星', { sir: 2 }], ['オレンジ色にあたたかく光る星', { arc: 2 }], ['ぼんやり見える、はるか遠くの銀河', { and: 2 }]]],
    ['友だちによく言われるのは?', [['やさしいね、話すと落ちつく', { ple: 2 }], ['物知りだね、教えるのが上手', { sir: 2 }], ['発想が新しいね、未来の人みたい', { arc: 2 }], ['なんだか昔から知っている気がする', { lyr: 2 }]]],
    ['休日の過ごしかたで、いちばん近いのは?', [['自然のなかや、美しいものにふれる', { ple: 1, sir: 1 }], ['ふらりと知らない街へ出かける', { and: 2 }], ['気になるテーマを、とことん調べる', { ori: 2 }], ['ものづくりや創作に没頭する', { lyr: 2 }]]],
    ['苦手なものは?', [['争いや、きつい言葉', { ple: 2 }], ['ルールで縛られること', { and: 2 }], ['あいまいで、はっきりしないこと', { ori: 2 }], ['古いやりかたを変えないこと', { arc: 2 }]]],
    ['ひかれる場所は?', [['海や湖、水のそば', { sir: 2 }], ['花の咲く庭や森', { ple: 2 }], ['見晴らしのいい高い場所', { lyr: 1, arc: 1 }], ['まだ行ったことのない遠い国', { and: 2 }]]],
    ['チームのなかでの役割は?', [['みんなの気持ちをつなぐ、まとめ役', { ple: 2 }], ['知識で支える、相談役', { sir: 2 }], ['新しい仕組みを考える、改革役', { arc: 2 }], ['先頭に立って引っぱる、リーダー', { lyr: 2 }]]],
    ['心にささる言葉は?', [['愛があれば、だいじょうぶ', { ple: 2 }], ['知ることは、自由になること', { sir: 1, ori: 1 }], ['わたしの人生は、わたしが決める', { and: 2 }], ['光があれば、影もある', { ori: 2 }]]],
    ['子どものころ、よく感じていたのは?', [['ここは本当の居場所じゃない気がする', { and: 1, lyr: 1 }], ['人の気持ちが、手にとるようにわかる', { ple: 2 }], ['なぜ?どうして?が止まらない', { ori: 2 }], ['大人より、少し先が見えている気がする', { arc: 2 }]]],
    ['好きな動物は?', [['イルカやクジラ', { sir: 2 }], ['ネコ', { lyr: 2 }], ['鳥', { and: 2 }], ['ウサギや小鳥などの小さな生きもの', { ple: 2 }]]],
    ['あなたの使命があるとしたら?', [['人の心を癒すこと', { ple: 2 }], ['知恵を伝えること', { sir: 2 }], ['世界の仕組みを新しくすること', { arc: 2 }], ['真実を探しつづけること', { ori: 2 }]]]
  ];
  var qi = 0, sc = {};
  function art(k, s) {
    var o = '<circle cx="60" cy="60" r="56" fill="#33305A"/>';
    if (k === 'cluster') [[60, 42, 6], [42, 56, 5], [76, 58, 5], [54, 74, 4], [72, 78, 4], [36, 38, 3], [84, 40, 3]].forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#DDEBF5"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] * 2.2) + '" fill="#CFE1F5" opacity=".2"/>'; });
    if (k === 'bright') o += '<circle cx="60" cy="60" r="30" fill="#7FA9D9" opacity=".3"/><path d="M60 22l7 31 31 7-31 7-7 31-7-31-31-7 31-7z" fill="#fff"/><circle cx="60" cy="60" r="8" fill="#fff"/>';
    if (k === 'orange') o += '<circle cx="60" cy="60" r="28" fill="#F2A33A" opacity=".3"/><circle cx="60" cy="60" r="16" fill="#F2A33A" stroke="#F5D66D" stroke-width="3"/><path d="M60 30v-8M60 98v-8M30 60h-8M98 60h-8" stroke="#F5D66D" stroke-width="3" stroke-linecap="round"/>';
    if (k === 'galaxy') o += '<ellipse cx="60" cy="60" rx="44" ry="16" fill="#9B6FC4" opacity=".5" transform="rotate(-25 60 60)"/><ellipse cx="60" cy="60" rx="28" ry="9" fill="#DCCFF6" opacity=".8" transform="rotate(-25 60 60)"/><circle cx="60" cy="60" r="6" fill="#fff"/>';
    if (k === 'belt') o += '<path d="M34 30L46 56M86 30L74 56M46 56l14 4 14-4M46 56L36 92M74 56L86 92" stroke="#9FB4E0" stroke-width="2"/>' + [[34, 30, 5, '#E87950'], [86, 30, 4, '#fff'], [46, 56, 3.5, '#fff'], [60, 60, 3.5, '#fff'], [74, 56, 3.5, '#fff'], [36, 92, 4, '#fff'], [86, 92, 5, '#CFE1F5']].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + p[3] + '"/>'; }).join('');
    if (k === 'lyre') o += '<path d="M42 88c-8-20-6-44 8-56M78 88c8-20 6-44-8-56M40 88h40M48 40h24" fill="none" stroke="#F5D66D" stroke-width="4" stroke-linecap="round"/><path d="M54 40v48M60 40v48M66 40v48" stroke="#F5D66D" stroke-width="1.5"/><circle cx="50" cy="30" r="5" fill="#fff"/>';
    return '<svg viewBox="0 0 120 120" width="' + s + '" height="' + s + '" aria-hidden="true">' + o + '</svg>';
  }
  function show() {
    if (qi >= Q.length) return result();
    var q = Q[qi];
    $('#quiz').innerHTML = '<div class="pg"><i style="width:' + (qi / Q.length * 100) + '%"></i></div><p class="qn">質問 ' + (qi + 1) + ' / ' + Q.length + '</p><h3>' + q[0] + '</h3><div class="ans">' + q[1].map(function (a, i) { return '<button type="button" data-a="' + i + '">' + a[0] + '</button>'; }).join('') + '</div>';
    $('#quiz').querySelector('button').focus({ preventScroll: true });
  }
  $('#quiz').addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (b) { var w = Q[qi][1][+b.dataset.a][1]; Object.keys(w).forEach(function (k) { sc[k] = (sc[k] || 0) + w[k]; }); qi++; show(); return; }
    if (e.target.closest('#again')) { qi = 0; sc = {}; show(); }
  });
  function result() {
    var r = ORDER.slice().sort(function (a, b) { return (sc[b] || 0) - (sc[a] || 0) || ORDER.indexOf(a) - ORDER.indexOf(b); }), t = T[r[0]], s2 = T[r[1]], tot = ORDER.reduce(function (a, k) { return a + (sc[k] || 0); }, 0);
    $('#quiz').innerHTML = '<div class="res" style="--c:' + t[3] + '"><div class="rh">' + art(t[10], 110) + '<div><p class="en">' + t[2] + '</p><p class="lbl">あなたの魂のふるさとは…</p><h3>' + t[1] + '</h3><p class="cat">' + t[4] + '</p></div></div><p>' + t[5] + '</p><p class="tags">' + t[6].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</p><p class="ms"><b>魂の使命</b>' + t[7] + '</p><p class="small">2番目に近いのは<button class="lk" data-t="' + r[1] + '">' + s2[1] + '</button>です。</p>' +
      '<div class="bars">' + r.map(function (k) { return '<div><span>' + T[k][1] + '</span><i><b style="width:' + ((sc[k] || 0) / Math.max(1, tot) * 100).toFixed(0) + '%;background:' + T[k][3] + '"></b></i></div>'; }).join('') + '</div><button class="btn" id="again" type="button">もう一度診断する</button></div>';
  }
  $('#start').addEventListener('click', function () { qi = 0; sc = {}; $('#start').hidden = true; show(); });

  // 図鑑
  $('#types').innerHTML = ORDER.map(function (k) { var t = T[k]; return '<button class="tp" data-t="' + k + '" style="--c:' + t[3] + '">' + art(t[10], 84) + '<b>' + t[1] + '</b><small>' + t[4] + '</small></button>'; }).join('');
  function open(k) {
    var t = T[k];
    $('#dlgBody').innerHTML = '<div class="rh" style="--c:' + t[3] + '">' + art(t[10], 100) + '<div><p class="en">' + t[2] + '</p><h2>' + t[1] + '</h2><p class="cat">' + t[4] + '</p></div></div><h3>特徴</h3><p>' + t[5] + '</p><p class="tags">' + t[6].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</p><h3>魂の使命</h3><p>' + t[7] + '</p><div class="fact"><b>天文学で見ると</b><p>' + t[8] + '</p></div><h3>神話と伝承</h3><p>' + t[9] + '</p>';
    $('#dlg').showModal();
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) open(b.dataset.t); });
  $('#dlgX').addEventListener('click', function () { $('#dlg').close(); });
  $('#dlg').addEventListener('click', function (e) { if (e.target === this) this.close(); });
})();
