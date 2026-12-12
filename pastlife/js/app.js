(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // [キー, 名前, 色, 絵, 物語, 今世のテーマ, 持ちこした才能]
  var T = {
    priest: ['祈りの人(神官・巫女)', '#DCCFF6', 'temple', '古い神殿で、人々のために祈りをささげていた魂。目に見えない世界と人をつなぐ役目を負っていたのかもしれません。', '祈りや直感を、特別な場所だけでなく、日々の暮らしのなかで生かすこと。', '直感力、場を清める力、静けさを好む心'],
    traveler: ['旅する人(商人・旅人)', '#F8C4A8', 'ship', '海や砂漠をこえて、品物や物語を運んでいた魂。知らない土地の人と心を通わせるのが得意でした。', 'ひとつの場所に根をおろす安心と、自由に動く喜びのバランス。', '好奇心、人と人をつなぐ力、変化への強さ'],
    maker: ['つくる人(職人)', '#F5D66D', 'hammer', '工房で、来る日も来る日も、ていねいに美しいものを作っていた魂。手を動かすことが祈りでした。', '完璧をめざしすぎず、作ることを楽しむこと。', '集中力、美意識、ねばり強さ'],
    guard: ['守る人(騎士・武士)', '#7FA9D9', 'shield', '大切な人や土地を、身をていして守っていた魂。責任感が強く、まっすぐな心をもっていました。', '戦うことより、ゆるすこと、守られることを学ぶ。', '勇気、正義感、決断力'],
    scholar: ['学ぶ人(学者・書記)', '#B9D19E', 'scroll', '図書館や修道院で、知恵を書き写し、後の世に伝えていた魂。知ることが何よりの喜びでした。', '頭で考えるだけでなく、体と心で感じること。', '探究心、言葉の力、記憶力'],
    healer: ['癒す人(薬師・産婆)', '#F5C2D6', 'herb', '薬草を摘み、病む人や生まれてくる命に寄りそっていた魂。人の痛みに敏感でした。', '人を癒すのと同じように、自分自身もいたわること。', '共感力、植物や自然への親しみ、やさしい手'],
    artist: ['表現する人(楽師・踊り手)', '#E5502E', 'lyre', '祭りや宮廷で、歌や踊り、物語で人々の心をゆさぶっていた魂。喜びを分かちあう天性がありました。', '人の評価ではなく、自分の内なる喜びのために表現すること。', '表現力、感受性、場を明るくする力'],
    farmer: ['大地とともに生きる人(農民・森の民)', '#7FA05B', 'sprout', '季節のめぐりとともに、土を耕し、森と生きていた魂。自然のリズムが体にしみこんでいます。', '自然のリズムを忘れずに、急がず、自分のペースを守ること。', '忍耐、自然を読む力、生きる力の強さ']
  };
  var ORDER = ['priest', 'traveler', 'maker', 'guard', 'scholar', 'healer', 'artist', 'farmer'];
  var DR = {
    temple: '<path d="M14 30L40 14l26 16ZM18 30h44v4H18ZM22 34v28M34 34v28M46 34v28M58 34v28M16 62h48v6H16Z" fill="#fff" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/>',
    ship: '<path d="M14 50h52l-8 14H22Z" fill="#8A5A3C" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M40 14v36M40 16l20 26H40ZM40 22L24 42h16" fill="#fff" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/>',
    hammer: '<path d="M20 22h26v12H20Z" fill="#B8B8B8" stroke="#2A2321" stroke-width="3"/><path d="M36 34l20 28" stroke="#8A5A3C" stroke-width="7" stroke-linecap="round"/><path class="tw" d="M60 16l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#F5D66D"/>',
    shield: '<path d="M40 12l24 8v18c0 16-12 26-24 30-12-4-24-14-24-30V20Z" fill="#7FA9D9" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M40 22v38M24 36h32" stroke="#fff" stroke-width="4"/>',
    scroll: '<path d="M18 20h40v40H22a4 4 0 0 1 0-8h4V20" fill="#FBF1CC" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M30 30h20M30 38h20M30 46h14" stroke="#2A2321" stroke-width="2.5" stroke-linecap="round"/><path d="M58 20a4 4 0 0 1 0 8" fill="none" stroke="#2A2321" stroke-width="3"/>',
    herb: '<path d="M40 66V30" stroke="#7FA05B" stroke-width="4"/><path d="M40 40c-10-2-16-10-14-18 8 2 14 8 14 18Zm0 8c10-2 16-10 14-18-8 2-14 8-14 18Z" fill="#B9D19E" stroke="#2A2321" stroke-width="2.5"/><circle cx="40" cy="22" r="6" fill="#F5C2D6" stroke="#2A2321" stroke-width="2.5"/>',
    lyre: '<path d="M24 64c-6-16-4-34 6-44M56 64c6-16 4-34-6-44M22 64h36M28 26h24" fill="none" stroke="#2A2321" stroke-width="4" stroke-linecap="round"/><path d="M34 26v38M40 26v38M46 26v38" stroke="#E5502E" stroke-width="2"/>',
    sprout: '<path d="M10 62h60" stroke="#8A5A3C" stroke-width="5" stroke-linecap="round"/><path d="M40 62V36" stroke="#7FA05B" stroke-width="4"/><path d="M40 44c-14 0-20-10-18-20 12 0 18 8 18 20Zm0-6c12 0 18-10 16-18-10 0-16 8-16 18Z" fill="#7FA05B" stroke="#2A2321" stroke-width="2.5"/>'
  };
  function ill(k, s) { return '<svg viewBox="0 0 80 80" width="' + s + '" height="' + s + '" aria-hidden="true">' + DR[k] + '</svg>'; }
  var Q = [
    ['なぜか心ひかれる場所は?', [['古い神社やお寺、教会', { priest: 2 }], ['港や駅、空港', { traveler: 2 }], ['図書館や古書店', { scholar: 2 }], ['畑や森、山', { farmer: 2 }]]],
    ['なぜか懐かしいと感じるのは?', [['ろうそくの灯りや、お香の香り', { priest: 1, healer: 1 }], ['太鼓や笛の音', { artist: 2 }], ['鉄や木を打つ音', { maker: 1, guard: 1 }], ['潮風や乾いた風', { traveler: 2 }]]],
    ['ついやってしまうことは?', [['人の世話をやく', { healer: 2 }], ['ものを作ったり直したりする', { maker: 2 }], ['調べものに夢中になる', { scholar: 2 }], ['ふらりと出かける', { traveler: 2 }]]],
    ['なぜか苦手なこと・怖いものは?', [['人前で目立つこと', { priest: 1, scholar: 1 }], ['閉じこめられること', { traveler: 1, artist: 1 }], ['争いや大きな声', { healer: 1, farmer: 1 }], ['大切なものを失うこと', { guard: 2 }]]],
    ['人から頼られるのは?', [['悩みの相談', { healer: 1, priest: 1 }], ['ここ一番での決断', { guard: 2 }], ['場を盛りあげること', { artist: 2 }], ['こつこつ続ける仕事', { maker: 1, farmer: 1 }]]],
    ['なぜか好きな時代や文化は?', [['古代の神殿や遺跡', { priest: 2 }], ['中世の騎士や武士', { guard: 2 }], ['シルクロードや大航海時代', { traveler: 2 }], ['昔の農村や、自然とともに生きる暮らし', { farmer: 2 }]]],
    ['うれしい言葉は?', [['あなたの作るもの、すてきだね', { maker: 1, artist: 1 }], ['あなたがいてくれて安心する', { healer: 1, guard: 1 }], ['よく知っているね', { scholar: 2 }], ['あなたは不思議な人だね', { priest: 2 }]]],
    ['理想の一日は?', [['朝から静かに、祈りや瞑想を', { priest: 2 }], ['土にさわり、季節を感じる', { farmer: 2 }], ['音楽や踊りで心を解放する', { artist: 2 }], ['知らない街を歩きまわる', { traveler: 2 }]]]
  ];
  var qi = 0, sc = {};
  function show() {
    if (qi >= Q.length) return result();
    var q = Q[qi];
    $('#quiz').innerHTML = '<div class="pgb"><i style="width:' + (qi / Q.length * 100) + '%"></i></div><p class="qn">質問 ' + (qi + 1) + ' / ' + Q.length + '</p><h3>' + q[0] + '</h3><div class="ans">' + q[1].map(function (a, i) { return '<button type="button" data-a="' + i + '">' + a[0] + '</button>'; }).join('') + '</div>';
  }
  function result() {
    var k = ORDER.slice().sort(function (a, b) { return (sc[b] || 0) - (sc[a] || 0) || ORDER.indexOf(a) - ORDER.indexOf(b); })[0], t = T[k];
    $('#quiz').innerHTML = '<div class="res" style="--c:' + t[1] + '"><span class="ic">' + ill(t[2], 100) + '</span><div><p class="lbl">あなたの魂が覚えているかもしれない姿は…</p><h3>' + t[0] + '</h3><p>' + t[3] + '</p><div class="facts"><div><b>今世のテーマ</b>' + t[4] + '</div><div><b>持ちこした才能</b>' + t[5] + '</div></div><button class="btn" id="again" type="button">もう一度診断する</button></div></div>';
  }
  $('#quiz').addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (b) { var w = Q[qi][1][+b.dataset.a][1]; Object.keys(w).forEach(function (k) { sc[k] = (sc[k] || 0) + w[k]; }); qi++; show(); return; }
    if (e.target.closest('#again') || e.target.closest('#start')) { qi = 0; sc = {}; show(); }
  });

  // 人生のテーマのワーク
  $('#wbtn').addEventListener('click', function () {
    var v = ['w1', 'w2', 'w3', 'w4'].map(function (id) { return $('#' + id).value.trim(); });
    if (!v.some(Boolean)) { $('#wres').innerHTML = '<p>ひとつでも書いてみると、ここにあなたの「人生のテーマ」のカードができます。</p>'; $('#wres').hidden = false; return; }
    $('#wres').innerHTML = '<div class="card"><p class="ct">わたしの人生のテーマ</p>' + (v[0] ? '<p><b>くりかえすパターン</b>' + esc(v[0]) + '</p>' : '') + (v[1] ? '<p><b>魂がひかれるもの</b>' + esc(v[1]) + '</p>' : '') + (v[2] ? '<p><b>乗りこえたい壁</b>' + esc(v[2]) + '</p>' : '') + (v[3] ? '<p><b>自然にできる才能</b>' + esc(v[3]) + '</p>' : '') + '<p class="msg">' + (v[0] && v[2] ? 'くりかえすパターンと乗りこえたい壁は、魂がいちばん学びたがっているところ。' : '') + (v[3] ? '自然にできる才能は、あなたが長い旅のなかで育ててきた宝物かもしれません。' : '') + '過去がどうであっても、いまこの瞬間の選びかたで、未来の物語は書きかえられます。</p></div><p class="small">書いた内容はどこにも送信・保存されません。</p>';
    $('#wres').hidden = false;
  });
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // 輪廻の図
  var W = [['誕生', '#F5D66D'], ['人生と経験', '#F8C4A8'], ['死', '#B8B8C8'], ['ふりかえりと休息', '#DCCFF6'], ['次の生への準備', '#CFE1F5']];
  var o = '';
  W.forEach(function (w, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / W.length, x = 150 + 100 * Math.cos(a), y = 150 + 100 * Math.sin(a); o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="44" fill="' + w[1] + '" stroke="' + K + '" stroke-width="3"/><text x="' + x.toFixed(1) + '" y="' + (y + 5).toFixed(1) + '" text-anchor="middle" font-size="' + (w[0].length > 5 ? 9.5 : 13) + '" font-weight="900">' + w[0] + '</text>'; });
  $('#wheel').innerHTML = '<circle cx="150" cy="150" r="100" fill="none" stroke="' + K + '" stroke-width="2" stroke-dasharray="6 6"/>' + o + '<text x="150" y="146" text-anchor="middle" font-size="18" font-weight="900">カルマ</text><text x="150" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#8B7F78">行いと学び</text>';
})();
