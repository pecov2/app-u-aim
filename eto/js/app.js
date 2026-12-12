(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, KEY = 'uaim_eto_v1';
  var KAN = '甲乙丙丁戊己庚辛壬癸', SHI = '子丑寅卯辰巳午未申酉戌亥';
  var KANY = ['きのえ', 'きのと', 'ひのえ', 'ひのと', 'つちのえ', 'つちのと', 'かのえ', 'かのと', 'みずのえ', 'みずのと'];
  var SHIY = ['ね', 'うし', 'とら', 'う', 'たつ', 'み', 'うま', 'ひつじ', 'さる', 'とり', 'いぬ', 'い'];
  var ANI = ['ねずみ', 'うし', 'とら', 'うさぎ', 'りゅう', 'へび', 'うま', 'ひつじ', 'さる', 'にわとり', 'いぬ', 'いのしし'];
  // [仏さま, よみ, ご真言, 縁日, ご利益, 色, 十二支]
  var BU = [
    ['千手観音菩薩', 'せんじゅかんのんぼさつ', 'オン・バザラ・タラマ・キリク', '毎月17日', '千の手と千の眼で、あらゆる人の苦しみを見のがさず救うといわれる観音さま。厄除け、病気平癒、心のやすらぎ。', '#F5C2D6', [0]],
    ['虚空蔵菩薩', 'こくうぞうぼさつ', 'ノウボウ・アキャシャ・ギャラバヤ・オン・アリキャ・マリボリ・ソワカ', '毎月13日', '大空のように限りない知恵と福徳をさずけるといわれる菩薩。記憶力・学業成就、商売繁盛。', '#CFE1F5', [1, 2]],
    ['文殊菩薩', 'もんじゅぼさつ', 'オン・アラハシャノウ', '毎月25日', '「三人寄れば文殊の知恵」で知られる、知恵の仏さま。合格祈願、学業成就、正しい判断。', '#F8E27F', [3]],
    ['普賢菩薩', 'ふげんぼさつ', 'オン・サンマヤ・サトバン', '毎月24日', '白い象に乗り、行いと慈悲をつかさどる菩薩。延命、災難除け、女性の守り本尊としても親しまれます。', '#EEF0F4', [4, 5]],
    ['勢至菩薩', 'せいしぼさつ', 'オン・サン・ザン・ザン・サク・ソワカ', '毎月23日', '知恵の光で人々を照らし、迷いを除くといわれる菩薩。家内安全、智恵明瞭、所願成就。', '#C9DCB4', [6]],
    ['大日如来', 'だいにちにょらい', 'オン・アビラウンケン・バザラ・ダトバン', '毎月8日', '宇宙そのものを表す、密教の中心の仏さま。現世安穏、所願成就、すべての願いの源。', '#F8C4A8', [7, 8]],
    ['不動明王', 'ふどうみょうおう', 'ノウマク・サンマンダ・バザラダン・カン', '毎月28日', '炎を背に、迷いを断ち切る力強い明王。厄除け、勝負運、心願成就。', '#F4A988', [9]],
    ['阿弥陀如来', 'あみだにょらい', 'オン・アミリタ・テイセイ・カラ・ウン', '毎月15日', '限りない光と命を持ち、すべての人を極楽浄土へ導くといわれる如来。家内安全、心の平安。', '#DCCFF6', [10, 11]]];
  function buOf(b) { for (var i = 0; i < BU.length; i++) if (BU[i][6].indexOf(b) >= 0) return BU[i]; }
  var yy = $('#yy'), now = new Date().getFullYear(), opts = '';
  for (var y = now; y >= 1920; y--) opts += '<option value="' + y + '">' + y + '年(' + wareki(y) + ')</option>';
  yy.innerHTML = opts;
  function wareki(y) { return y >= 2019 ? '令和' + (y === 2019 ? '元' : y - 2018) + '年' : y >= 1989 ? '平成' + (y === 1989 ? '元' : y - 1988) + '年' : y >= 1926 ? '昭和' + (y === 1926 ? '元' : y - 1925) + '年' : '大正' + (y - 1911) + '年'; }
  try { var s = localStorage.getItem(KEY); yy.value = s || 1990; } catch (e) { yy.value = 1990; }
  // 十二支の動物アイコン(シンプルな丸顔)
  function face(b, size) {
    var col = ['#C9C2BA', '#3d3532', '#F8C26A', '#fff', '#9BD3B0', '#C9DCB4', '#C08A5A', '#fff', '#E9A46A', '#fff', '#E9C99A', '#8A6A50'][b];
    var ear = [ '<circle cx="62" cy="58" r="18"/><circle cx="138" cy="58" r="18"/>', '<path d="M52 70l-20-20 30 4ZM148 70l20-20-30 4Z"/>', '<path d="M60 62l6-26 22 18ZM140 62l-6-26-22 18Z"/>', '<ellipse cx="80" cy="40" rx="12" ry="34"/><ellipse cx="120" cy="40" rx="12" ry="34"/>',
      '<path d="M74 54l-8-30M126 54l8-30" stroke="#2A2321" stroke-width="7" stroke-linecap="round" fill="none"/>', '', '<path d="M66 58l4-24 18 16ZM134 58l-4-24-18 16Z"/>', '<path d="M56 78c-26-6-30-30-10-34 10 8 12 20 10 34ZM144 78c26-6 30-30 10-34-10 8-12 20-10 34Z"/>',
      '<circle cx="50" cy="100" r="16"/><circle cx="150" cy="100" r="16"/>', '<path d="M88 50c0-18 10-26 12-26s4 10 12 6c0 14-8 20-24 20Z" fill="#E5502E"/>', '<path d="M60 68l-4-30 26 18ZM140 68l4-30-26 18Z"/>', '<path d="M64 62l-2-22 20 12ZM136 62l2-22-20 12Z"/>'][b];
    return '<svg viewBox="0 0 200 200" width="' + size + '" height="' + size + '" aria-hidden="true"><g fill="' + col + '" stroke="#2A2321" stroke-width="5" stroke-linejoin="round">' + ear + '<circle cx="100" cy="110" r="58"/></g>' +
      '<circle cx="80" cy="104" r="6" fill="#2A2321"/><circle cx="120" cy="104" r="6" fill="#2A2321"/><path d="M90 126q10 9 20 0" fill="none" stroke="#2A2321" stroke-width="5" stroke-linecap="round"/><circle cx="68" cy="124" r="7" fill="#F5A3B8" opacity=".7"/><circle cx="132" cy="124" r="7" fill="#F5A3B8" opacity=".7"/></svg>';
  }
  function show(y) {
    var k = ((y - 4) % 10 + 10) % 10, b = ((y - 4) % 12 + 12) % 12, B = buOf(b), age = new Date().getFullYear() - y;
    var same = []; for (var z = y - 60; z <= y + 60; z += 12) if (z >= 1900 && z <= now + 1 && z !== y) same.push(z);
    $('#res').innerHTML = '<div class="eto">' + face(b, 140) + '<div class="big">' + KAN[k] + SHI[b] + '</div><p>' + KANY[k] + SHIY[b] + '・' + ANI[b] + '年</p><p class="small">' + y + '年(' + wareki(y) + ')生まれ・今年' + age + '歳になる年</p><p class="small">同じ十二支: ' + same.join('・') + '年</p></div>' +
      '<div class="hz"><p class="k"><span class="en">Guardian</span>あなたの守り本尊</p><h2>' + B[0] + '</h2><p class="small">' + B[1] + '</p><p>' + B[4] + '</p>' +
      '<dl><dt>ご真言</dt><dd class="mantra">' + B[2] + '</dd><dt>縁日</dt><dd>' + B[3] + '</dd><dt>守る十二支</dt><dd>' + B[6].map(function (i) { return SHI[i] + '(' + ANI[i] + ')'; }).join('・') + '</dd></dl></div>';
    $('#res').hidden = false; try { localStorage.setItem(KEY, y); } catch (e) {}
  }
  $('#form').onsubmit = function (e) { e.preventDefault(); show(+yy.value); $('#res').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  $('#bg').innerHTML = BU.map(function (B) { return '<div style="--bg:' + B[5] + '"><span>' + B[6].map(function (i) { return SHI[i] + '年'; }).join('・') + '</span><b>' + B[0] + '</b><p>' + B[2] + '<br>縁日 ' + B[3] + '</p></div>'; }).join('');
  // 絵: 十二支の輪
  var o = ''; for (var i = 0; i < 12; i++) { var a = (i / 12) * Math.PI * 2 - Math.PI / 2, x = 200 + 150 * Math.cos(a), yv = 200 + 150 * Math.sin(a); o += '<g transform="translate(' + (x - 28).toFixed(0) + ' ' + (yv - 28).toFixed(0) + ')">' + face(i, 56) + '</g>'; }
  o += '<g class="fl"><circle cx="200" cy="200" r="70" fill="#F8E27F" stroke="#2A2321" stroke-width="5"/><text x="200" y="222" text-anchor="middle" font-size="60" font-weight="900" fill="#2A2321" font-family="sans-serif">干支</text></g>';
  $('#art').innerHTML = o;
})();
