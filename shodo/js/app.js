(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, K = '#2A2321';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  /* 筆文字プレビュー */
  var FONTS = [['f-syuku', '筆文字'], ['f-boku', '力強く'], ['f-mai', 'やわらかく'], ['f-kai', '楷書(教科書体)'], ['f-min', '明朝']], font = 0;
  function brush() { var w = $('#w').value.trim() || '一期一会'; if (document.fonts && document.fonts.load) { var fam = { 'f-syuku': 'Yuji Syuku', 'f-boku': 'Yuji Boku', 'f-mai': 'Zen Kurenaido', 'f-kai': 'Klee One' }[FONTS[font][0]]; if (fam) document.fonts.load('48px "' + fam + '"', w).catch(function () {}); } $('#brush').className = 'brush ' + FONTS[font][0]; $('#brush').innerHTML = esc(w.slice(0, 8)) + '<span class="in">Myon</span>'; }
  $('#fonts').innerHTML = FONTS.map(function (f, i) { return '<button class="chip' + (i === 0 ? ' on' : '') + '" data-f="' + i + '">' + f[1] + '</button>'; }).join('');
  $('#fonts').onclick = function (e) { var b = e.target.closest('[data-f]'); if (!b) return; font = +b.dataset.f; [].forEach.call(document.querySelectorAll('#fonts .chip'), function (c) { c.classList.toggle('on', c === b); }); brush(); };
  $('#w').oninput = brush; brush();
  /* 象形文字 */
  var S = ' fill="none" stroke="' + K + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';
  var PIC = [
    ['日', '太陽', '<circle cx="50" cy="50" r="32"' + S + '/><circle cx="50" cy="50" r="6" fill="' + K + '"/>'],
    ['月', '三日月', '<path d="M62 14C30 22 26 78 62 88 44 74 44 30 62 14Z"' + S + '/><path d="M46 44h10M46 60h10"' + S + '/>'],
    ['山', '三つの峰', '<path d="M10 84L30 40 42 62 50 18 60 62 72 40 90 84Z"' + S + '/>'],
    ['川', '流れる水', '<path d="M28 12c-8 26 8 50-4 78M50 12c-8 26 8 50-4 78M72 12c-8 26 8 50-4 78"' + S + '/>'],
    ['木', '枝と根のある木', '<path d="M50 10v80M50 34L24 18M50 34l26-16M50 76L26 92M50 76l24 16"' + S + '/>'],
    ['人', '横から見た人', '<path d="M56 12c-4 30-12 54-30 78M52 44c6 18 14 32 24 46"' + S + '/><circle cx="58" cy="12" r="5" fill="' + K + '"/>'],
    ['目', '目を縦にした形', '<path d="M50 8C24 30 24 70 50 92 76 70 76 30 50 8Z"' + S + '/><circle cx="50" cy="50" r="10" fill="' + K + '"/>'],
    ['魚', 'さかな', '<path d="M50 8c18 12 22 34 12 56H38C28 42 32 20 50 8ZM38 64l-12 26M62 64l12 26M44 64l-4 26M56 64l4 26"' + S + '/><circle cx="46" cy="26" r="3" fill="' + K + '"/>']
  ];
  $('#pics').innerHTML = PIC.map(function (p, i) { return '<button class="pc" data-i="' + i + '" aria-label="' + p[0] + 'の成り立ち"><svg class="pic" viewBox="0 0 100 100" aria-hidden="true">' + p[2] + '</svg><b>' + p[0] + '</b><span class="st">' + p[1] + '</span></button>'; }).join('');
  $('#pics').onclick = function (e) { var b = e.target.closest('.pc'); if (!b) return; b.classList.toggle('morph'); b.classList.toggle('on'); };
  var SIX = [['象形', 'しょうけい', 'ものの形を、そのまま絵のように描いてできた文字。', '日 月 山 木', '#F8E27F'], ['指事', 'しじ', '形にできない位置や数などを、点や線のしるしで表した文字。', '上 下 本 末', '#DCCFF6'], ['会意', 'かいい', '2つ以上の文字の意味を組みあわせた文字。人が木にもたれて「休」む、など。', '休 明 林 森', '#F5C2D6'], ['形声', 'けいせい', '意味を表す部分と、音を表す部分を組みあわせた文字。漢字の大部分がこれ。', '河 銅 晴 飯', '#C9DCB4'], ['転注', 'てんちゅう', 'もとの意味から広げて、別の意味でも使うようになった文字(解釈には諸説あります)。', '楽(音楽→たのしい)', '#F8C4A8'], ['仮借', 'かしゃ', '意味とは関係なく、音だけを借りて使う文字。外国の地名の当て字も。', '来(もとは麦) 亜米利加', '#CFE1F5']];
  $('#six').innerHTML = SIX.map(function (s) { return '<div class="sx" style="--bg:' + s[4] + '"><b>' + s[0] + '</b><small>' + s[1] + '</small><p>' + s[2] + '</p><p class="ex">' + s[3] + '</p></div>'; }).join('');
  /* 書体 */
  var TL = [['篆書', 'てんしょ', '秦(紀元前3世紀)', '秦の始皇帝が文字を統一したときの書体(小篆)。丸みのある、左右対称の線。いまも印鑑によく使われます。', 'f-min', '#F4EBD5'], ['隷書', 'れいしょ', '漢', '横長で、横画の終わりが波のように払われる(波磔)、落ちついた書体。役人が速く書くために生まれたといわれます。', 'f-min', '#DDEBF5'], ['草書', 'そうしょ', '漢', '速く書くために、点や線を大胆にくずした書体。日本の「ひらがな」は、草書をさらにくずして生まれました。', 'f-mai', '#F5C2D6'], ['行書', 'ぎょうしょ', '後漢〜', '楷書を少しくずした、流れるような書体。読みやすく速く書けるので、手紙や日常によく使われます。王羲之の「蘭亭序」が名高い。', 'f-boku', '#C9DCB4'], ['楷書', 'かいしょ', '魏晋〜唐', '一画一画をはっきり、正しく書く書体。いまの文字のお手本で、書道でまず学ぶ書体です。唐の欧陽詢・顔真卿が名手。', 'f-syuku', '#F8E27F']];
  $('#tl').innerHTML = TL.map(function (t) { return '<div class="tlc" style="--bg:' + t[5] + '"><span class="era">' + t[2] + '</span><h3>' + t[0] + '<small>' + t[1] + '</small></h3><p>' + t[3] + '</p></div>'; }).join('');
  /* 永字八法 */
  var EI = [
    ['側', 'そく', '点', '最初の点。筆を斜めに入れ、側に寄せるように打ちます。', 'M196 58q14 8 20 26', [214, 60]],
    ['勒', 'ろく', '横画', 'くつわを引くように、力をこめて横に引きます。', 'M132 128q46-10 88-4', [168, 110]],
    ['努', 'ど', '縦画', '弓を引きしぼるように、まっすぐではなく、少し反りを感じさせて下ろします。', 'M222 128q8 90 0 196', [244, 220]],
    ['趯', 'てき', 'はね', '縦画の終わりで、足で蹴りあげるように、はねます。', 'M222 324q-14-6-30-26', [180, 330]],
    ['策', 'さく', '右上がりの横画', 'むちを打つように、右上へ短く、すばやく引きます。', 'M104 206q34-6 66-22', [110, 186]],
    ['掠', 'りゃく', '長い左払い', '髪をとかすように、左下へゆったりと長く払います。', 'M170 186q-24 70-86 130', [96, 292]],
    ['啄', 'たく', '短い左払い', '鳥がついばむように、すばやく短く左下へ払います。', 'M306 158q-20 30-52 50', [300, 150]],
    ['磔', 'たく', '右払い', 'ゆっくり太くしながら右下へ進み、最後にすっと払います。', 'M250 212q40 60 94 104', [330, 290]]
  ];
  var ei = 0;
  function eiDraw() {
    var c = '<path d="M20 200h360M200 20v360" stroke="#F0E6D6" stroke-width="2" stroke-dasharray="6 6"/>';
    EI.forEach(function (e, i) { c += '<path d="' + e[4] + '" fill="none" stroke="' + (i === ei ? '#E5502E' : K) + '" stroke-width="' + (i === ei ? 22 : 18) + '" stroke-linecap="round" stroke-linejoin="round"/>'; });
    EI.forEach(function (e, i) { c += '<g class="nd" data-i="' + i + '" tabindex="0" role="button" aria-label="' + (i + 1) + ' ' + e[0] + '"><circle cx="' + e[5][0] + '" cy="' + e[5][1] + '" r="16" fill="' + (i === ei ? '#E5502E' : '#fff') + '" stroke="' + K + '" stroke-width="3"/><text x="' + e[5][0] + '" y="' + (e[5][1] + 6) + '" text-anchor="middle" font-size="17" font-weight="900" fill="' + (i === ei ? '#fff' : K) + '">' + (i + 1) + '</text></g>'; });
    $('#ei').innerHTML = c;
    $('#eis').innerHTML = EI.map(function (e, i) { return '<button class="chip' + (i === ei ? ' on' : '') + '" data-i="' + i + '">' + (i + 1) + ' ' + e[0] + '</button>'; }).join('');
    var e = EI[ei]; $('#eiinfo').innerHTML = '<b>' + (ei + 1) + '. ' + e[0] + '</b><small>' + e[1] + '・' + e[2] + '</small><p>' + e[3] + '</p>';
  }
  function eiPick(e) { var b = e.target.closest('[data-i]'); if (!b) return; ei = +b.dataset.i; eiDraw(); }
  $('#ei').addEventListener('click', eiPick); $('#eis').addEventListener('click', eiPick);
  $('#ei').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); eiPick(e); } });
  eiDraw();
  /* 名人 */
  var MS = [['書聖', '王羲之', 'おうぎし・東晋', '「書聖」とたたえられる書の最高峰。行書の「蘭亭序」は、中国・日本の書の手本となってきました。', '#F8E27F'], ['唐の楷書', '欧陽詢', 'おうようじゅん・唐', '引きしまった美しい楷書の名手。「九成宮醴泉銘」は楷書のお手本として名高い作品です。', '#DCCFF6'], ['唐の楷書', '顔真卿', 'がんしんけい・唐', '堂々として力強い楷書で知られる名臣。人がらの誠実さも書にあらわれるとされます。', '#DCCFF6'], ['三筆', '空海', 'くうかい・平安', '真言宗をひらいた弘法大師。「弘法にも筆の誤り」「弘法筆を選ばず」ということわざも残るほどの名筆。「風信帖」が有名です。', '#F5C2D6'], ['三筆', '嵯峨天皇', 'さがてんのう・平安', '唐の書風を深く学んだ天皇。空海と交流し、すぐれた書を残しました。', '#F5C2D6'], ['三筆', '橘逸勢', 'たちばなのはやなり・平安', '空海とともに唐に渡った書の名手。のびやかな書風で知られます。', '#F5C2D6'], ['三跡', '小野道風', 'おののとうふう・平安', '中国風から、やわらかな日本らしい書(和様)を生みだした人。柳に飛びつくカエルを見て努力を学んだ逸話も有名。', '#C9DCB4'], ['三跡', '藤原佐理', 'ふじわらのすけまさ・平安', '自由で勢いのある、個性的な書で知られる名手です。', '#C9DCB4'], ['三跡', '藤原行成', 'ふじわらのゆきなり・平安', '和様の書を完成させた人。その書風は「世尊寺流」として受けつがれました。', '#C9DCB4']];
  $('#ms').innerHTML = MS.map(function (m) { return '<div class="m" style="--bg:' + m[4] + '"><span class="tg">' + m[0] + '</span><h3>' + m[1] + '<small>' + m[2] + '</small></h3><p>' + m[3] + '</p></div>'; }).join('');
  /* 名句 */
  var KU = [['温故知新', 'おんこちしん', '『論語』', '古いことを学びなおして、新しい考えや知恵を見いだす。'], ['和而不同', 'わしてどうぜず', '『論語』', '人と仲よくしながらも、むやみに同調はしない。'], ['明鏡止水', 'めいきょうしすい', '『荘子』', 'くもりのない鏡や静かな水のように、澄みきった心。'], ['切磋琢磨', 'せっさたくま', '『詩経』', '石や玉をみがくように、学問や心をみがき、高めあう。'], ['愚公移山', 'ぐこういざん', '『列子』', 'あきらめずに続ければ、山をも動かせる。'], ['臥薪嘗胆', 'がしんしょうたん', '『十八史略』', '目標のために、苦しさにたえて努力を重ねる。'], ['初心忘るべからず', 'しょしんわするべからず', '世阿弥『花鏡』', 'はじめたころの未熟さや志を、いつまでも忘れずに。'], ['上善若水', 'じょうぜんみずのごとし', '『老子』', '最高の善は水のよう。争わず、すべてをうるおす。'], ['日日是好日', 'にちにちこれこうじつ', '『碧巌録』', '毎日が、かけがえのないよい日。'], ['一期一会', 'いちごいちえ', '茶の湯の心得', '一生に一度の出会いと思い、心をこめる。'], ['花鳥風月', 'かちょうふうげつ', '日本の美意識', '自然の美しい風物と、それを楽しむ風流な心。'], ['不撓不屈', 'ふとうふくつ', '『漢書』', 'どんな困難にも、くじけず、屈しない。']];
  $('#ku').innerHTML = KU.map(function (k, i) { return '<button class="k2" data-i="' + i + '"><b>' + k[0] + '</b><span class="y">' + k[1] + '・' + k[2] + '</span><small>' + k[3] + '</small></button>'; }).join('');
  $('#ku').onclick = function (e) { var b = e.target.closest('.k2'); if (!b) return; $('#w').value = KU[+b.dataset.i][0]; brush(); [].forEach.call(document.querySelectorAll('.k2'), function (c) { c.classList.toggle('on', c === b); }); document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' }); };
  /* 文房四宝 */
  var FR = [['筆', 'ふで', '動物の毛(羊・馬・いたちなど)を束ねたもの。毛の種類で書き味が変わります。広島県の熊野筆が有名。', '<path d="M50 6v52" stroke="#C08A5A" stroke-width="10" stroke-linecap="round"/><path d="M42 58h16l-2 18c-2 10-10 10-12 0Z" fill="#2A2321"/>', '#F4EBD5'], ['墨', 'すみ', '煤(すす)を膠(にかわ)でかためたもの。硯ですって使います。奈良墨が名高い。', '<rect x="30" y="14" width="40" height="70" rx="6" fill="#2A2321"/><path d="M38 30h24" stroke="#EBC46A" stroke-width="4"/>', '#DDEBF5'], ['硯', 'すずり', '墨をする石の道具。平らな「丘」で墨をすり、くぼんだ「海」に墨液をためます。', '<rect x="18" y="16" width="64" height="72" rx="12" fill="#5B5690" stroke="#2A2321" stroke-width="4"/><rect x="28" y="24" width="44" height="16" rx="8" fill="#2A2321"/>', '#DCCFF6'], ['紙', 'かみ', '書道では、にじみや吸いこみの美しい半紙や画仙紙を使います。和紙は楮(こうぞ)などから作られます。', '<path d="M24 10h52v80H24Z" fill="#FFFDF6" stroke="#2A2321" stroke-width="4"/><path d="M50 22v56" stroke="#2A2321" stroke-width="6" stroke-linecap="round"/>', '#F5C2D6']];
  $('#four').innerHTML = FR.map(function (f) { return '<div class="fr" style="--bg:' + f[4] + '"><svg viewBox="0 0 100 100" aria-hidden="true">' + f[3] + '</svg><h3>' + f[0] + '<small>' + f[1] + '</small></h3><p>' + f[2] + '</p></div>'; }).join('');
})();
