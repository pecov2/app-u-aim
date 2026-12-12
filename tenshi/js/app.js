(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  // [名前, 原語, 名前の意味, 役割, 象徴(持ちもの), 出典, 説明, 色, 持ちもの絵, 四方位(西洋魔術)]
  var A = [
    ['ミカエル', 'Michael / מיכאל', '「神に似た者は誰か」', '天の軍勢の長・守護者', '剣・天秤・竜', 'ダニエル書、ユダの手紙、ヨハネの黙示録', '天の軍勢をひきいて、竜(悪魔)と戦い、打ち負かした大天使。最後の審判で魂の重さをはかる天秤を持つ姿でも描かれます。名前は、神のように偉大な者などいない、という謙遜の問いかけです。フランスのモン・サン・ミシェルは、ミカエルにささげられた修道院です。', '#E5502E', 'sword', '南・火'],
    ['ガブリエル', 'Gabriel / גבריאל', '「神は力強い」「神の人」', '神のことばを伝える使者', '白百合・巻物・ラッパ', 'ダニエル書、ルカによる福音書', '神の知らせを人間に伝える大天使。聖母マリアのもとを訪れ、イエスの誕生を告げた「受胎告知」の場面で、白百合を手にした姿がよく描かれます。イスラームでは「ジブリール」と呼ばれ、預言者ムハンマドにクルアーンを伝えたとされます。', '#F5F0E6', 'lily', '西・水'],
    ['ラファエル', 'Raphael / רפאל', '「神は癒やす」', '癒しと旅の守り手', '杖・魚・巡礼者の姿', 'トビト記', '旅の若者トビアの道づれとなり、彼を守り、魚の胆のうで父の目を癒やした大天使。癒しと旅の安全、出会いを守る天使として親しまれています。', '#7FA05B', 'fish', '東・風'],
    ['ウリエル', 'Uriel / אוריאל', '「神は光」「神の炎」', '光と知恵をもたらす者', '炎・書物', 'エノク書、エズラ記(ラテン語)', '聖書の外典・偽典に登場する大天使。天体の動きや世界の秘密を預言者に教えたとされ、知恵と光の天使として語られます。正教会などでは聖人として敬われています。', '#F5D66D', 'flame', '北・地'],
    ['ラグエル', 'Raguel', '「神の友」', '天の光の秩序を正す者', '', 'エノク書', '『エノク書』で七大天使のひとりとして名前があげられる天使。天の光(星々)の世界を正す役目をもつとされます。', '#CFE1F5', 'star', ''],
    ['サリエル', 'Sariel', '「神の命令」', '魂を導く者', '', 'エノク書', '『エノク書』で七大天使のひとりとされる天使。罪を犯した霊を見張る役目をもつとされ、伝承によってさまざまに語られます。', '#9B6FC4', 'star', ''],
    ['レミエル', 'Remiel', '「神の憐れみ」「神は高める」', '復活を待つ魂を見守る者', '', 'エノク書、エズラ記(ラテン語)', '七大天使のひとり。よみがえりを待つ魂を見守る天使とされます。', '#F5C2D6', 'star', ''],
    ['メタトロン', 'Metatron', '諸説あり', '神の玉座のそばに仕える者', '', 'ユダヤ教の伝承・カバラ', 'ユダヤ教の神秘思想で語られる、天使のなかでも特別な存在。聖書の人物エノクが天に上げられ、天使に変容した姿とする伝承もあります。生命の樹ではケテルにあてられます。', '#FFFFFF', 'cube', '']
  ];
  var DR = {
    sword: '<path d="M118 60l-4 62M112 120h12M118 122v10" stroke="#2A2321" stroke-width="5" stroke-linecap="round"/><path d="M118 60l-3 60" stroke="#DCE3EA" stroke-width="2.5"/>',
    lily: '<path d="M116 136V74" stroke="#7FA05B" stroke-width="4"/><path d="M116 74c-10-4-14-14-10-22 6 4 10 12 10 22Zm0 0c10-4 14-14 10-22-6 4-10 12-10 22Zm0 0c0-10 0-18 0-26" fill="#fff" stroke="#2A2321" stroke-width="2.5"/><path d="M116 100c6-4 12-4 16 0-6 4-12 4-16 0Z" fill="#7FA05B"/>',
    fish: '<path d="M96 126c10-12 26-12 36 0-10 12-26 12-36 0Zm36 0l10-8v16Z" fill="#7FA9D9" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><circle cx="104" cy="124" r="2" fill="#2A2321"/><path d="M124 56v90" stroke="#8A5A3C" stroke-width="5" stroke-linecap="round"/>',
    flame: '<path d="M118 70c-14 16-16 28-6 38 8 6 18 2 18-10 0-10-6-16-12-28Z" fill="#F2A33A" stroke="#2A2321" stroke-width="3"/><path d="M118 92c-4 6-4 10 0 14 4-4 4-8 0-14Z" fill="#F5D66D"/>',
    star: '<path d="M118 78l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#F5D66D" stroke="#2A2321" stroke-width="2.5" stroke-linejoin="round"/>',
    cube: '<path d="M118 74l18 10v20l-18 10-18-10V84Z" fill="#fff" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M100 84l18 10 18-10M118 94v20" fill="none" stroke="#2A2321" stroke-width="2.5"/>'
  };
  function angel(a, big) {
    var c = a[7];
    return '<svg viewBox="0 0 160 170" aria-hidden="true"' + (big ? ' class="big"' : '') + '>' +
      '<ellipse cx="80" cy="30" rx="22" ry="7" fill="none" stroke="#F5D66D" stroke-width="5"/>' +
      '<path d="M66 84C30 60 14 74 10 104c18-4 30 0 40 10 6-12 12-20 16-30Z" fill="#fff" stroke="' + K + '" stroke-width="3" stroke-linejoin="round"/><path d="M94 84c36-24 52-10 56 20-18-4-30 0-40 10-6-12-12-20-16-30Z" fill="#fff" stroke="' + K + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M22 96c8-2 16 0 24 6M138 96c-8-2-16 0-24 6" fill="none" stroke="#DCCFF6" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M62 72h36l16 88H46Z" fill="' + c + '" stroke="' + K + '" stroke-width="3" stroke-linejoin="round"/><path d="M80 72v88" stroke="' + K + '" stroke-width="1.5" opacity=".3"/>' +
      '<circle cx="80" cy="52" r="18" fill="#FBE3D0" stroke="' + K + '" stroke-width="3"/><path d="M62 50c0-14 8-20 18-20s18 6 18 20c-4-6-10-8-18-8s-14 2-18 8Z" fill="#F2C38A" stroke="' + K + '" stroke-width="2.5"/><path d="M73 56q3 3 6 0M83 56q3 3 6 0" stroke="' + K + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      DR[a[8]] + '</svg>';
  }
  $('#angels').innerHTML = A.map(function (a, i) { return '<button class="an' + (i < 4 ? ' main' : '') + '" data-i="' + i + '" style="--c:' + a[7] + '"><span class="pic">' + angel(a) + '</span><b>' + a[0] + '</b><small>' + a[2] + '</small><span class="rl">' + a[3] + '</span></button>'; }).join('');
  function open(i) {
    var a = A[i];
    $('#dlgBody').innerHTML = '<div class="dh" style="--c:' + a[7] + '"><span class="pic">' + angel(a, 1) + '</span><div><p class="en">' + a[1] + '</p><h2>' + a[0] + '</h2><p class="mean">' + a[2] + '</p></div></div><p>' + a[6] + '</p><div class="facts"><div><b>役割</b>' + a[3] + '</div>' + (a[4] ? '<div><b>象徴(持ちもの)</b>' + a[4] + '</div>' : '') + '<div><b>おもな出典</b>' + a[5] + '</div>' + (a[9] ? '<div><b>西洋魔術での方角・元素</b>' + a[9] + '</div>' : '') + '</div>';
    $('#dlg').showModal();
  }
  $('#angels').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) open(+b.dataset.i); });
  $('#dlgX').addEventListener('click', function () { $('#dlg').close(); });
  $('#dlg').addEventListener('click', function (e) { if (e.target === this) this.close(); });

  // 九階級 [位階, 名前, 原語, 説明, 翼の数]
  var H = [
    ['第一位階', '熾天使(してんし)', 'セラフィム', '神の玉座のもっとも近くで、燃えるような愛に満ち、「聖なるかな」と賛美しつづける天使。6枚の翼をもつとされます(イザヤ書)。', 6, '#E5502E'],
    ['第一位階', '智天使(ちてんし)', 'ケルビム', '神の知恵に満ちた天使。エデンの園の入口を守り、契約の箱の上にも像がかたどられました。', 4, '#7FA9D9'],
    ['第一位階', '座天使(ざてんし)', 'トロノイ(スローンズ)', '神の正義をになう「玉座」の天使。燃える車輪の姿で語られることもあります。', 2, '#F2A33A'],
    ['第二位階', '主天使(しゅてんし)', 'キュリオテテス(ドミニオンズ)', '下の天使たちを治め、神の秩序を伝える天使。', 2, '#9B6FC4'],
    ['第二位階', '力天使(りきてんし)', 'デュナメイス(ヴァーチューズ)', '奇跡や自然の働きをつかさどり、勇気を与える天使。', 2, '#3FB5B0'],
    ['第二位階', '能天使(のうてんし)', 'エクスーシアイ(パワーズ)', '悪の力から世界を守り、秩序を保つ天使。', 2, '#E87950'],
    ['第三位階', '権天使(けんてんし)', 'アルカイ(プリンシパリティーズ)', '国や町、人々の集まりを見守り、導く天使。', 2, '#B9D19E'],
    ['第三位階', '大天使(だいてんし)', 'アルカンゲロイ', '神の大切な知らせを人間に伝える天使。ミカエル、ガブリエル、ラファエルはここに数えられることが多いです。', 2, '#F5D66D'],
    ['第三位階', '天使(てんし)', 'アンゲロイ', '人間にもっとも近い天使。一人ひとりを見守る守護天使もここに属するとされます。', 2, '#F5C2D6']
  ];
  var hs = 0;
  function hier() {
    var o = '';
    H.forEach(function (h, i) {
      var y = 14 + i * 44 + Math.floor(i / 3) * 10, w = 64 + i * 16, on = i === hs;
      o += '<g class="hr" data-h="' + i + '" tabindex="0" role="button" aria-label="' + h[1] + '" aria-pressed="' + on + '"><rect x="' + (200 - w) + '" y="' + y + '" width="' + w * 2 + '" height="38" rx="19" fill="' + h[5] + '" fill-opacity="' + (on ? 1 : .45) + '" stroke="' + K + '" stroke-width="' + (on ? 4 : 2) + '"/><text x="200" y="' + (y + 25) + '" text-anchor="middle" font-size="15" font-weight="900">' + h[1].replace(/\(.+\)/, '') + '</text></g>';
    });
    $('#hier').innerHTML = o;
    var h = H[hs], wings = '';
    for (var k = 0; k < h[4] / 2; k++) wings += '<path d="M60 ' + (40 + k * 18) + 'C30 ' + (20 + k * 18) + ' 10 ' + (30 + k * 18) + ' 6 ' + (54 + k * 18) + 'c18-4 34 0 46 10Z M100 ' + (40 + k * 18) + 'C130 ' + (20 + k * 18) + ' 150 ' + (30 + k * 18) + ' 154 ' + (54 + k * 18) + 'c-18-4-34 0-46 10Z" fill="#fff" stroke="' + K + '" stroke-width="2.5" stroke-linejoin="round"/>';
    $('#hInfo').innerHTML = '<svg viewBox="0 0 160 120" aria-hidden="true">' + wings + '<circle cx="80" cy="56" r="20" fill="' + h[5] + '" stroke="' + K + '" stroke-width="3"/><ellipse cx="80" cy="28" rx="16" ry="5" fill="none" stroke="#F5D66D" stroke-width="4"/></svg><p class="no">' + h[0] + '・' + (hs + 1) + '番目</p><h3>' + h[1] + '</h3><p class="sk">' + h[2] + '</p><p>' + h[3] + '</p><p class="small">翼の数:' + h[4] + '枚' + (h[4] === 2 ? '(絵画での一般的な描きかた)' : '') + '</p>';
  }
  function ph(e) { var g = e.target.closest('[data-h]'); if (g) { hs = +g.dataset.h; hier(); } }
  $('#hier').addEventListener('click', ph);
  $('#hier').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ph(e); } });
  hier();
})();
