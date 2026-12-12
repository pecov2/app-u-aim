(function () {
  'use strict';
  var STONES = window.STONES, KEY = 'uaim_birthstone_v1';
  var $ = function (s) { return document.querySelector(s); };
  var BLOBS = ['#DCCFF6', '#F8E27F', '#F5C2D6', '#C9DCB4', '#F8C4A8'];

  /* ---------- 石(図鑑にない宝石は、ここで色と石言葉を足す) ---------- */
  var G = {};
  STONES.forEach(function (s) { G[s.id] = s; });
  var EXTRA = [
    ['diamond', 'ダイヤモンド', ['#e9f1f6', '#ffffff', '#a9bccb'], 1, '永遠の絆・清らかさ'],
    ['emerald', 'エメラルド', ['#1f9e6a', '#7fdcb0', '#0b5a3a'], 1, '幸運・幸福'],
    ['ruby', 'ルビー', ['#c8193c', '#f2707f', '#6e0a1e'], 1, '情熱・勇気'],
    ['sapphire', 'サファイア', ['#1f4fb0', '#6f97e6', '#0c2766'], 1, '誠実・慈愛'],
    ['pearl', 'パール(真珠)', ['#f4eee8', '#ffffff', '#cfc3b8'], 0, '健康・長寿'],
    ['coral', 'サンゴ', ['#e8826f', '#f8bcae', '#a8473a'], 0, '聡明・幸福'],
    ['morganite', 'モルガナイト', ['#f2c2b8', '#fde4dd', '#cf8f83'], 1, '優美・清らか'],
    ['alexandrite', 'アレキサンドライト', ['#3f7f74', '#9b5a8f', '#1f3f3a'], 1, '秘めた思い'],
    ['sphene', 'スフェーン', ['#b8c23a', '#eef08a', '#6b7414'], 1, '永遠の輝き'],
    ['spinel', 'スピネル', ['#d23f6e', '#f39ab6', '#7a1a3a'], 1, '内面の充実'],
    ['sardonyx', 'サードオニキス', ['#b05a3a', '#e8b49a', '#5a2a18'], 0, '夫婦の幸福'],
    ['topaz', 'トパーズ', ['#e8a03a', '#f8d78f', '#a8620e'], 1, '友情・希望'],
    ['tanzanite', 'タンザナイト', ['#4a4ab0', '#9a8ee6', '#24206b'], 1, '誇り高き人'],
    ['zircon', 'ジルコン', ['#9fd4e8', '#e6f6fb', '#5f9fb8'], 1, '安らぎ'],
    ['catseye', 'クリソベリル・キャッツアイ', ['#c9b25a', '#f2e6a8', '#7f6a1e'], 0, '寛大な心'],
    ['tourmaline', 'トルマリン', ['#e0628a', '#8fd1a3', '#8a2e4e'], 1, '希望・潔白']
  ];
  EXTRA.forEach(function (e) { G[e[0]] = { id: e[0], n: e[1], c: e[2], clear: !!e[3], kw: e[4], extra: true, pat: e[0] === 'catseye' ? 'sheen' : e[0] === 'sardonyx' ? 'stripe' : null }; });

  // 日本の誕生石(2021年12月 全国宝石卸商協同組合 改定、全29石)。★は2021年に追加
  var BIRTH = {
    1: [['garnet']], 2: [['amethyst'], ['catseye', 1]], 3: [['aqua'], ['coral'], ['bloodst', 1], ['iolite', 1]],
    4: [['diamond'], ['morganite', 1]], 5: [['emerald'], ['jade']], 6: [['pearl'], ['moon'], ['alexandrite', 1]],
    7: [['ruby'], ['sphene', 1]], 8: [['peridot'], ['sardonyx'], ['spinel', 1]], 9: [['sapphire'], ['kunzite', 1]],
    10: [['opal'], ['tourmaline']], 11: [['topaz'], ['citrine']], 12: [['turquoise'], ['lapis'], ['tanzanite', 1], ['zircon', 1]]
  };
  // 星座(日本で一般的な日付の区切り)と、よく挙げられる石のうち図鑑にあるもの
  var ZOD = [
    ['牡羊座', 'おひつじ座', 3, 21, 4, 19, ['carnelian', 'bloodst'], '情熱的で、まっすぐ前へ進む人'],
    ['牡牛座', 'おうし座', 4, 20, 5, 20, ['rose', 'aven'], 'おだやかで、美しいものを愛する人'],
    ['双子座', 'ふたご座', 5, 21, 6, 21, ['citrine', 'iolite'], '好奇心いっぱいで、軽やかな人'],
    ['蟹座', 'かに座', 6, 22, 7, 22, ['moon', 'bluelace'], '家族や仲間を大切にする、やさしい人'],
    ['獅子座', 'しし座', 7, 23, 8, 22, ['peridot', 'tiger'], '明るく堂々とした、太陽のような人'],
    ['乙女座', 'おとめ座', 8, 23, 9, 22, ['amazonite', 'sodalite'], 'こまやかで、きちんと整える人'],
    ['天秤座', 'てんびん座', 9, 23, 10, 23, ['opal', 'rose'], 'バランス感覚にすぐれた、社交的な人'],
    ['蠍座', 'さそり座', 10, 24, 11, 22, ['garnet', 'btourm'], '深い思いと集中力をもつ人'],
    ['射手座', 'いて座', 11, 23, 12, 21, ['turquoise', 'lapis'], '自由を愛する、冒険好きな人'],
    ['山羊座', 'やぎ座', 12, 22, 1, 19, ['onyx', 'garnet'], 'こつこつ努力を積み重ねる人'],
    ['水瓶座', 'みずがめ座', 1, 20, 2, 18, ['amethyst', 'labra'], '独創的で、人と違う視点をもつ人'],
    ['魚座', 'うお座', 2, 19, 3, 20, ['aqua', 'amethyst'], '感受性ゆたかで、思いやりのある人']
  ];
  // 数秘術のライフパスナンバー
  var NUM = {
    1: ['始まりとリーダーシップ', '自分の力で道を切りひらく、行動力の数字。', ['garnet', 'carnelian']],
    2: ['調和と協力', '人の気持ちに寄りそい、つなぐ力をもつ数字。', ['moon', 'rose']],
    3: ['表現と楽しさ', '明るく、ことばや作品で自分を表す数字。', ['citrine', 'carnelian']],
    4: ['安定と誠実さ', '土台をしっかり築き、着実に進める数字。', ['aven', 'smoky']],
    5: ['自由と変化', '新しい経験や旅を楽しむ、軽やかな数字。', ['aqua', 'turquoise']],
    6: ['愛と思いやり', '家族やまわりの人を守り、育てる数字。', ['rose', 'kunzite']],
    7: ['探究と内省', 'ひとりで深く考え、真理を求める数字。', ['amethyst', 'fluorite']],
    8: ['達成と豊かさ', '目標をかなえ、成果を形にする数字。', ['tiger', 'rutile']],
    9: ['博愛と完成', '広い心で、人や世界のために動く数字。', ['lapis', 'amethyst']],
    11: ['直感とひらめき', '鋭い感性で、人にインスピレーションを与える数字。', ['labra', 'moon']],
    22: ['大きな夢の実現', '大きな理想を、現実の形にする数字。', ['jade', 'smoky']],
    33: ['無償の愛', 'まわりを包みこむ、深いやさしさの数字。', ['crystal', 'opal']]
  };

  /* ---------- 玉の描き方(パワーストーン図鑑と同じ) ---------- */
  function seed(str, i) { var h = 2166136261; str = str + ':' + i; for (var k = 0; k < str.length; k++) { h ^= str.charCodeAt(k); h = Math.imul(h, 16777619); } return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function defs() {
    return '<defs><clipPath id="uc"><circle r="1"/></clipPath>' + Object.keys(G).map(function (id) {
      var s = G[id];
      return '<radialGradient id="g-' + id + '" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="' + s.c[1] + '"/><stop offset=".55" stop-color="' + s.c[0] + '"/><stop offset="1" stop-color="' + s.c[2] + '"/></radialGradient>';
    }).join('') + '</defs>';
  }
  function bead(id, cx, cy, r, i) {
    var s = G[id], R = seed(id, i || 0), pat = '';
    if (s.pat === 'stripe') {
      for (var k = 0; k < 4; k++) { var y = -0.8 + k * 0.5 + R() * 0.25, bend = 0.15 + R() * 0.3; pat += '<path d="M-1.1 ' + y.toFixed(2) + 'Q0 ' + (y + bend).toFixed(2) + ' 1.1 ' + (y - 0.05).toFixed(2) + '" stroke="' + (k % 2 ? s.c[2] : s.c[1]) + '" stroke-width="' + (0.06 + R() * 0.1).toFixed(2) + '" fill="none" opacity=".7"/>'; }
    } else if (s.pat === 'speck') {
      var dot = id === 'lapis' ? '#d9bf6a' : (id === 'bloodst' ? '#a8322c' : s.c[1]);
      for (var d = 0; d < 7; d++) pat += '<circle cx="' + (R() * 1.6 - 0.8).toFixed(2) + '" cy="' + (R() * 1.6 - 0.8).toFixed(2) + '" r="' + (0.04 + R() * 0.08).toFixed(2) + '" fill="' + (d % 3 ? dot : s.c[2]) + '" opacity=".75"/>';
    } else if (s.pat === 'sheen') {
      var sh = id === 'labra' ? '#7fd3ff' : id === 'opal' ? '#ffd1f0' : id === 'catseye' ? '#fff8d0' : '#d6e6ff';
      pat += id === 'catseye' ? '<rect x="-.09" y="-1" width=".18" height="2" fill="' + sh + '" opacity=".8"/>' : '<ellipse rx="1" ry=".32" fill="' + sh + '" opacity=".55" transform="rotate(' + (-40 + R() * 80).toFixed(0) + ')"/>';
    }
    if (s.clear && s.extra) pat += '<path d="M-.5 .1L0 -.55L.5 .1L0 .6Z" fill="#fff" opacity=".18"/>';
    return '<g transform="translate(' + cx.toFixed(2) + ' ' + cy.toFixed(2) + ') scale(' + r.toFixed(2) + ')"><circle r="1" fill="url(#g-' + id + ')"/>' +
      (pat ? '<g clip-path="url(#uc)">' + pat + '</g>' : '') + (s.clear ? '<circle r=".62" cx=".12" cy=".18" fill="#fff" opacity=".14"/>' : '') +
      '<ellipse cx="-.36" cy="-.42" rx=".3" ry=".17" fill="#fff" opacity="' + (s.clear ? '.75' : '.5') + '" transform="rotate(-35 -.36 -.42)"/>' +
      '<circle r=".985" fill="none" stroke="#2A2321" stroke-opacity=".55" stroke-width=".05"/></g>';
  }
  function one(id) { return '<svg viewBox="-1.15 -1.15 2.3 2.3" aria-hidden="true">' + bead(id, 0, 0, 1, 0) + '</svg>'; }
  var sprite = document.createElement('div');
  sprite.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + defs() + '</svg>';
  document.body.insertBefore(sprite.firstChild, document.body.firstChild);

  // メインの絵: 12か月の誕生石の輪
  (function () {
    var o = '<g>', R = 145;
    for (var m = 1; m <= 12; m++) {
      var a = -Math.PI / 2 + (m - 1) * Math.PI / 6, x = 200 + R * Math.cos(a), y = 200 + R * Math.sin(a);
      o += bead(BIRTH[m][0][0], x, y, 30, m) + '<text x="' + x.toFixed(1) + '" y="' + (y + 5).toFixed(1) + '" text-anchor="middle" class="mlabel">' + m + '</text>';
    }
    $('#heroArt').innerHTML = o + '</g><text x="200" y="196" text-anchor="middle" class="hlabel">Birth</text><text x="200" y="228" text-anchor="middle" class="hlabel">stones</text>';
  })();

  /* ---------- 計算 ---------- */
  function zodiacOf(m, d) {
    for (var i = 0; i < ZOD.length; i++) {
      var z = ZOD[i];
      if (z[2] === z[4]) { if (m === z[2] && d >= z[3] && d <= z[5]) return z; }
      else if ((m === z[2] && d >= z[3]) || (m === z[4] && d <= z[5])) return z;
    }
    return ZOD[9];
  }
  function lifePath(y, m, d) {
    var digits = ('' + y + m + d).split('').map(Number), n = digits.reduce(function (a, b) { return a + b; }, 0), steps = [digits.join('+') + ' = ' + n];
    while (n > 9 && n !== 11 && n !== 22 && n !== 33) {
      var t = String(n).split('').map(Number); n = t.reduce(function (a, b) { return a + b; }, 0); steps.push(t.join('+') + ' = ' + n);
    }
    return { n: n, steps: steps };
  }

  /* ---------- 入力 ---------- */
  var mm = $('#mm'), dd = $('#dd'), yy = $('#yy');
  mm.innerHTML = '<option value="">--</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (m) { return '<option value="' + m + '">' + m + '</option>'; }).join('');
  function fillDays() {
    var m = +mm.value, y = +yy.value || 2000, max = m ? new Date(y, m, 0).getDate() : 31, cur = dd.value;
    dd.innerHTML = '<option value="">--</option>' + Array.from({ length: max }, function (_, i) { return '<option value="' + (i + 1) + '">' + (i + 1) + '</option>'; }).join('');
    if (cur && +cur <= max) dd.value = cur;
  }
  mm.onchange = fillDays; yy.oninput = fillDays; fillDays();
  var st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  if (st.y) { yy.value = st.y; mm.value = st.m; fillDays(); dd.value = st.d; }

  $('#form').onsubmit = function (e) {
    e.preventDefault();
    var y = +yy.value, m = +mm.value, d = +dd.value;
    if (!y || y < 1900 || y > 2100 || !m || !d) { $('#err').textContent = '生年月日をすべて入れてください(年は西暦4けた)。'; return; }
    $('#err').textContent = '';
    st = { y: y, m: m, d: d }; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (er) {}
    show(y, m, d);
  };

  /* ---------- 結果 ---------- */
  var last = null;
  function chips(ids, newFlags) {
    return '<div class="beads">' + ids.map(function (id, i) {
      var s = G[id];
      return '<div class="bd">' + one(id) + '<b>' + s.n + (newFlags && newFlags[i] ? '<span class="new">新</span>' : '') + '</b><small>' + s.kw + '</small>' +
        (s.extra ? '' : '<a href="../stone/" data-open="' + id + '">図鑑で見る</a>') + '</div>';
    }).join('') + '</div>';
  }
  function show(y, m, d) {
    var b = BIRTH[m], z = zodiacOf(m, d), lp = lifePath(y, m, d), N = NUM[lp.n];
    var bIds = b.map(function (x) { return x[0]; }), bNew = b.map(function (x) { return !!x[1]; });
    $('#rtitle').textContent = y + '年' + m + '月' + d + '日生まれのあなたの石';
    $('#rcards').innerHTML =
      '<article class="rc" style="--bg:' + BLOBS[0] + '"><p class="rc-k"><span class="en">Birthstone</span>誕生石</p><h3>' + m + '月の誕生石</h3>' +
        '<p class="rc-sub">' + bIds.length + '種類あります。好きな色や雰囲気で選んでOKです。</p>' + chips(bIds, bNew) + '</article>' +
      '<article class="rc" style="--bg:' + BLOBS[1] + '"><p class="rc-k"><span class="en">Zodiac</span>星座の石</p><h3>' + z[0] + '<small>' + z[1] + '・' + z[2] + '/' + z[3] + '〜' + z[4] + '/' + z[5] + '</small></h3>' +
        '<p class="rc-sub">' + z[7] + 'に、よく選ばれる石。</p>' + chips(z[6]) + '</article>' +
      '<article class="rc" style="--bg:' + BLOBS[2] + '"><p class="rc-k"><span class="en">Numerology</span>数秘術の石</p><h3><span class="num">' + lp.n + '</span>ライフパスナンバー</h3>' +
        '<p class="rc-sub"><b>' + N[0] + '</b>。' + N[1] + '<br><span class="calc">' + lp.steps.join(' → ') + '</span></p>' + chips(N[2]) + '</article>';
    // ブレスレット: 誕生石(図鑑にあるもの)・星座の石・数秘術の石
    var first = bIds.filter(function (id) { return !G[id].extra; })[0];
    var set = [first, z[6][0], N[2][0]].filter(function (id, i, a) { return id && a.indexOf(id) === i; });
    if (set.length < 3) [z[6][1], N[2][1], 'crystal'].forEach(function (id) { if (set.length < 3 && set.indexOf(id) < 0) set.push(id); });
    var pattern = []; for (var k = 0; k < 21; k++) pattern.push(set[k % set.length]);
    $('#make').href = '../stone/#b=' + pattern.join(',') + '&mm=8&w=15';
    last = { m: m, z: z[0], b: bIds.map(function (id) { return G[id].n; }), zs: z[6].map(function (id) { return G[id].n; }), n: lp.n, ns: N[2].map(function (id) { return G[id].n; }) };
    $('#result').hidden = false;
    $('#result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    $('#rtitle').focus({ preventScroll: true });
  }
  $('#share').onclick = function () {
    if (!last) return;
    var t = 'わたしの石: ' + last.m + '月の誕生石は' + last.b.join('・') + '、' + last.z + 'の石は' + last.zs.join('・') + '、数秘術' + last.n + 'の石は' + last.ns.join('・') + '。\n' + location.origin + location.pathname;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { $('#msg').textContent = '結果をコピーしました。'; },
      function () { window.prompt('この文をコピーしてください', t); });
  };
  // 図鑑へ: その石1つを並べた状態で開く
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-open]'); if (!a) return;
    a.href = '../stone/#b=' + a.dataset.open + '&mm=8&w=15';
  });

  /* ---------- 一覧 ---------- */
  $('#months').innerHTML = Object.keys(BIRTH).map(function (m) {
    return '<div class="mo" style="--bg:' + BLOBS[(m - 1) % 5] + '"><p class="mo-m"><span class="en">' + m + '</span>月</p><ul>' + BIRTH[m].map(function (x) {
      var s = G[x[0]]; return '<li>' + one(x[0]) + '<span>' + s.n + (x[1] ? '<span class="new">新</span>' : '') + '</span></li>';
    }).join('') + '</ul></div>';
  }).join('');
  $('#zlist').innerHTML = ZOD.map(function (z, i) {
    return '<div class="zo" style="--bg:' + BLOBS[i % 5] + '"><p><b>' + z[0] + '</b><small>' + z[2] + '/' + z[3] + '〜' + z[4] + '/' + z[5] + '</small></p><div class="zs">' +
      z[6].map(function (id) { return '<span>' + one(id) + G[id].n + '</span>'; }).join('') + '</div></div>';
  }).join('');
  $('#nlist').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33].map(function (n, i) {
    var N = NUM[n];
    return '<div class="no" style="--bg:' + BLOBS[i % 5] + '"><span class="num">' + n + '</span><div><b>' + N[0] + '</b><span class="zs">' +
      N[2].map(function (id) { return '<span>' + one(id) + G[id].n + '</span>'; }).join('') + '</span></div></div>';
  }).join('');
})();
