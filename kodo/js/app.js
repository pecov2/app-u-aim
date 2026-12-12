(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  var W = [
    ['香木', '沈香', 'じんこう', '東南アジアのジンチョウゲ科の木に、樹脂がしみこんで長い年月をかけてできる香木。水に沈むほど重いことから名がつきました。', '深く落ちついた、甘くほろ苦い香り', '#DCCFF6'],
    ['香木', '伽羅', 'きゃら', '沈香のなかでも、とくに質の高いものの呼び名。とても貴重で、香道では最上の香木とされます。', '気品のある、甘くやわらかな香り', '#F8E27F'],
    ['香木', '白檀', 'びゃくだん', 'インドなどに育つ木で、木そのものに香りがあります。お線香や扇子、仏像の材料にもなります。', 'さわやかで甘い、なじみやすい香り', '#F4EBD5'],
    ['原料', '丁子', 'ちょうじ', 'クローブ。チョウジノキのつぼみを乾かしたもの。お香のほか、香辛料としても使われます。', '甘くスパイシーな香り', '#F8C4A8'],
    ['原料', '桂皮', 'けいひ', 'シナモン。クスノキ科の木の皮。お香に甘さとあたたかみを加えます。', '甘くあたたかい香り', '#F8C4A8'],
    ['原料', '竜脳', 'りゅうのう', '竜脳樹からとれる結晶。墨の香りづけにも使われてきました。', '清涼感のあるすっきりした香り', '#CFE1F5'],
    ['原料', '大茴香', 'だいういきょう', 'スターアニス(八角)。星の形の実。', '甘くスッとした香り', '#C9DCB4'],
    ['原料', '甘松', 'かんしょう', 'オミナエシ科の植物の根。少量で深みを出します。', '土っぽく、深みのある香り', '#C9DCB4']
  ];
  $('#woods').innerHTML = W.map(function (w) { return '<div class="wd" style="--bg:' + w[5] + '"><span class="tg2">' + w[0] + '</span><h3>' + w[1] + '<small>' + w[2] + '</small></h3><p>' + w[3] + '</p><p class="sm">' + w[4] + '</p></div>'; }).join('');
  /* 六国五味 */
  var KOKU = [['伽羅', 'きゃら', '上品で優美。宮廷の貴人のようなおもむきとたとえられます。', '甘・辛・苦などを兼ねそなえる', '#F8E27F'], ['羅国', 'らこく', 'きりっとして力強い。武士のようなおもむきとたとえられます。', '甘をふくみ、辛が立つ', '#F8C4A8'], ['真那伽', 'まなか', '軽やかで、あでやかな香り。女性にたとえられることがあります。', '香りが軽く、変化がある', '#F5C2D6'], ['真南蛮', 'まなばん', '素朴で、味わいのある香り。農民や庶民にたとえられます。', '甘が強いものが多い', '#C9DCB4'], ['寸聞多羅', 'すもたら', 'きちんとしていて、少し物静かな香り。', '酸味を感じるものが多い', '#CFE1F5'], ['佐曽羅', 'さそら', 'さっぱりとして、すがすがしい香り。僧侶にたとえられます。', '冷たく、さわやか', '#EEF0F4']];
  var kk = 0;
  function koku() {
    $('#koku').innerHTML = KOKU.map(function (k, i) { return '<button class="kk' + (i === kk ? ' on' : '') + '" data-i="' + i + '" style="--bg:' + k[4] + '"><b>' + k[0] + '</b><small>' + k[1] + '</small></button>'; }).join('');
    var k = KOKU[kk]; $('#kinfo').innerHTML = '<h3>' + k[0] + '<small>' + k[1] + '</small></h3><p>' + k[2] + '</p><span class="mi">' + k[3] + '</span>';
  }
  $('#koku').onclick = function (e) { var b = e.target.closest('.kk'); if (b) { kk = +b.dataset.i; koku(); } };
  koku();
  $('#gomi').innerHTML = [['甘', 'あまい', '蜜のような甘さ'], ['酸', 'すっぱい', '梅のような酸味'], ['辛', 'からい', '唐辛子のような刺激'], ['鹹', 'しおからい', '海や汗のような塩気'], ['苦', 'にがい', '薬草のような苦み']].map(function (g) { return '<div class="gm"><b>' + g[0] + '</b><small>' + g[1] + '</small><small>' + g[2] + '</small></div>'; }).join('');
  /* お香の種類 */
  var KD = [
    ['線香', 'せんこう', '細い棒状のお香。仏壇や、部屋の香りに。燃える時間が長く、もっとも身近なお香です。', '<path d="M20 86h60" stroke="#C08A5A" stroke-width="8" stroke-linecap="round"/><path d="M50 84V30M40 84V40M60 84V36" stroke="#78966B" stroke-width="4" stroke-linecap="round"/><path d="M50 24c-6-6 6-8 0-14" fill="none" stroke="#9AA0B8" stroke-width="3" stroke-linecap="round"/>'],
    ['渦巻き香', 'うずまきこう', 'うず巻き形の長いお香。長い時間、香りを楽しめます。', '<path d="M50 50m-6 0a6 6 0 1 1 12 0a12 12 0 1 1-24 0a18 18 0 1 1 36 0a24 24 0 1 1-48 0" fill="none" stroke="#78966B" stroke-width="5" stroke-linecap="round"/>'],
    ['コーン香', 'こーんこう', '円すい形のお香。短い時間で、香りがしっかり広がります。', '<path d="M50 26l16 50H34Z" fill="#C9DCB4" stroke="#2A2321" stroke-width="4" stroke-linejoin="round"/><path d="M50 20c-6-6 6-8 0-14" fill="none" stroke="#9AA0B8" stroke-width="3" stroke-linecap="round"/>'],
    ['印香', 'いんこう', '練った香を型で押し、花などの形にしたお香。香炉の灰の上で、炭や電気香炉であたためます。', '<path d="M50 30l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2Z" fill="#F5C2D6" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/>'],
    ['練香', 'ねりこう', '香の粉を蜜や梅肉で練りあわせ、丸めたお香(薫物)。平安貴族が楽しみ、茶道では冬の炉の季節に使います。', '<circle cx="40" cy="56" r="12" fill="#5B4636" stroke="#2A2321" stroke-width="3"/><circle cx="62" cy="50" r="10" fill="#5B4636" stroke="#2A2321" stroke-width="3"/>'],
    ['香木', 'こうぼく', '沈香や白檀の木片。聞香では、ごく小さなかけらを銀葉の上であたためます。茶道では夏の風炉の季節に使います。', '<path d="M24 64l18-26 30 6 6 22-30 10Z" fill="#8A6A50" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/>'],
    ['匂い袋', 'においぶくろ', '刻んだ香料を布袋に入れたもの。火を使わず、かばんやたんすに入れて香りを楽しみます。', '<path d="M30 40h40l4 40H26Z" fill="#DCCFF6" stroke="#2A2321" stroke-width="3" stroke-linejoin="round"/><path d="M30 40c0-10 40-10 40 0" fill="none" stroke="#E5502E" stroke-width="4"/>'],
    ['塗香', 'ずこう', '肌にぬって身を清める、粉のお香。お寺で写経やお参りの前に使われます。', '<rect x="30" y="40" width="40" height="40" rx="8" fill="#F4EBD5" stroke="#2A2321" stroke-width="3"/><path d="M36 40c0-8 28-8 28 0" fill="#EBC46A" stroke="#2A2321" stroke-width="3"/>'],
    ['焼香・抹香', 'しょうこう', 'お葬式や法要で、炭の上に落としてくゆらせる、刻んだ香や粉の香。', '<ellipse cx="50" cy="66" rx="26" ry="10" fill="#C9C2BA" stroke="#2A2321" stroke-width="3"/><path d="M38 60l4-10 6 8 6-10 6 12" fill="none" stroke="#5B4636" stroke-width="3"/>']
  ];
  $('#kindlist').innerHTML = KD.map(function (k) { return '<div class="kd"><svg viewBox="0 0 100 100" aria-hidden="true">' + k[3] + '</svg><h3>' + k[0] + '<small>' + k[1] + '</small></h3><p>' + k[2] + '</p></div>'; }).join('');
  /* 聞香の作法 */
  $('#steps').innerHTML = [['香炉を受けとる', '左の手のひらに香炉をのせ、右手で回して、正面(香炉の絵柄)を自分に向けないようにします。'], ['手でおおう', '右手の親指と人さし指のあいだを香炉の上にかざし、香りがにげないように、そっとおおいます。'], ['静かに聞く', '香炉に顔を近づけ、ゆっくり息を吸って香りを聞きます。ふつう3回ほど聞きます。'], ['息は横へ', '吐く息は、香炉にかからないよう、顔を横にそらして静かに吐きます。'], ['次の人へ', '香りを心にとどめ、香炉をもとの向きにもどして、次の人へ渡します。']]
    .map(function (s) { return '<div class="sp" style="--bg:#F4EBD5"><b>' + s[0] + '</b><p>' + s[1] + '</p></div>'; }).join('');
  /* 源氏香の図(つなぎ遊び) */
  var g = [0, 1, 2, 3, 4], sel = -1;
  function gk() {
    var c = '', xs = [40, 85, 130, 175, 220], top = 40, bot = 170;
    // 同じグループの線を横線で結ぶ。複数グループはそれぞれ高さを変える
    var groups = {}; g.forEach(function (v, i) { (groups[v] = groups[v] || []).push(i); });
    var lvl = 0;
    Object.keys(groups).forEach(function (k) { var m = groups[k]; if (m.length < 2) return; var y = top + lvl * 18; lvl++; c += '<path d="M' + xs[m[0]] + ' ' + y + 'H' + xs[m[m.length - 1]] + '" stroke="' + K + '" stroke-width="7" stroke-linecap="square"/>'; m.forEach(function (i) { c += '<path d="M' + xs[i] + ' ' + y + 'V' + bot + '" stroke="' + K + '" stroke-width="7"/>'; }); });
    xs.forEach(function (x, i) { if (groups[g[i]].length < 2) c += '<path d="M' + x + ' ' + top + 'V' + bot + '" stroke="' + K + '" stroke-width="7"/>'; c += '<text x="' + x + '" y="192" text-anchor="middle" font-size="13" font-weight="900" fill="#6f6662">' + '一二三四五'[i] + '</text>'; });
    $('#gk').innerHTML = c;
    $('#gkb').innerHTML = [0, 1, 2, 3, 4].map(function (i) { return '<button class="chip' + (i === sel ? ' on' : '') + '" data-i="' + i + '">' + '一二三四五'[i] + 'の香</button>'; }).join('') + '<button class="chip" data-r="1">はじめから</button>';
  }
  $('#gkb').onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.r) { g = [0, 1, 2, 3, 4]; sel = -1; gk(); return; }
    var i = +b.dataset.i; if (sel < 0) { sel = i; } else if (sel === i) { g[i] = 10 + i; sel = -1; } else { var to = g[sel]; g[i] = to; sel = -1; }
    gk();
  };
  gk();
  /* 歴史 */
  $('#histlist').innerHTML = [['飛鳥時代', '仏教とともに、仏前に香を焚く習わしが伝わります。『日本書紀』には、推古天皇3年(595年)に淡路島に大きな香木が流れついたという記録があります。'], ['奈良時代', '鑑真が来日し、香の知識を伝えたといわれます。東大寺の正倉院には、名香「蘭奢待(らんじゃたい)」が納められています。'], ['平安時代', '貴族たちが、香を練りあわせた「薫物(たきもの)」を衣にたきしめ、香りのよさをくらべる「薫物合わせ」を楽しみました。'], ['室町時代', '香木の香りを聞く遊びが洗練され、香道が成立します。三條西実隆の御家流、志野宗信の志野流がはじまりました。'], ['江戸時代', '組香が町人にも広がり、線香づくりもさかんになって、お香が暮らしに身近なものになりました。']]
    .map(function (h) { return '<li><b>' + h[0] + '</b><p>' + h[1] + '</p></li>'; }).join('');
  $('#ten').innerHTML = [['感格鬼神', '感覚が研ぎすまされる'], ['清浄心身', '心と体を清める'], ['能除汚穢', 'けがれを取りのぞく'], ['能覚睡眠', '眠気をさます'], ['静中成友', '静けさの中で友となる'], ['塵裏偸閑', 'いそがしい中でも心をなごませる'], ['多而不厭', '多くても邪魔にならない'], ['寡而為足', '少なくても満ち足りる'], ['久蔵不朽', '長くおいても朽ちない'], ['常用無障', 'いつも使っても害がない']]
    .map(function (t) { return '<div><b>' + t[0] + '</b><small>' + t[1] + '</small></div>'; }).join('');
  /* 絵: 香炉とけむり */
  $('#art').innerHTML = '<path d="M110 250h180c0 60-40 90-90 90s-90-30-90-90Z" fill="#5B5690" stroke="' + K + '" stroke-width="6" stroke-linejoin="round"/><path d="M110 250h180" stroke="' + K + '" stroke-width="6"/><ellipse cx="200" cy="250" rx="90" ry="16" fill="#E6E0D8" stroke="' + K + '" stroke-width="5"/><path d="M150 340l-14 24M250 340l14 24" stroke="' + K + '" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M196 238l8-16 10 14Z" fill="#8A6A50" stroke="' + K + '" stroke-width="3"/>' +
    '<g class="fl"><path d="M204 210c-30-30 30-40 0-70s30-40 0-70" fill="none" stroke="#9AA0B8" stroke-width="7" stroke-linecap="round" opacity=".8"/><path d="M180 200c-20-24 20-30 0-56" fill="none" stroke="#C9B6F2" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>' +
    '<circle class="tw" cx="90" cy="110" r="6" fill="#F5D66D"/><circle class="tw" cx="310" cy="90" r="7" fill="#F5D66D"/>';
})();
