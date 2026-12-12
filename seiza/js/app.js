(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); }, C = window.CONS, K = '#2A2321', BY = {};
  C.forEach(function (c) { BY[c.a] = c; });
  var MON = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  function seasonOf(m) { var x = Math.floor(m) % 12 || 12; return x >= 3 && x <= 5 ? '春' : x >= 6 && x <= 8 ? '夏' : x >= 9 && x <= 11 ? '秋' : '冬'; }
  function vis(dec) { return dec >= 55 ? '一年中見える(北の空)' : dec >= -30 ? '日本から見やすい' : dec >= -50 ? '日本では南の低い空' : '日本からはほとんど見えない(南半球の星座)'; }
  function best(c) { return c.dec >= 55 ? '一年中' : MON[(Math.floor(c.m) + 11) % 12] + 'ごろ'; }
  function mini(c, dark) {
    var o = '', lc = dark ? '#F5D66D' : K;
    c.l.forEach(function (l) { var d = ''; for (var i = 0; i < l.length; i += 2) d += (i ? 'L' : 'M') + l[i] + ' ' + l[i + 1]; o += '<path d="' + d + '" fill="none" stroke="' + lc + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity=".8"/>'; });
    c.st.forEach(function (s) { o += '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + Math.max(1.1, 4 - s[2] * 0.62).toFixed(1) + '" fill="' + (dark ? '#fff' : K) + '"/>'; });
    return '<svg viewBox="-4 -4 108 108" aria-hidden="true">' + o + '</svg>';
  }

  // ---- 88星座の一覧 ----
  var filt = 'all', q = '';
  function match(c) {
    if (q && (c.ja + c.la + c.a + c.t + c.s).indexOf(q) < 0) return false;
    if (filt === 'all') return true;
    if (filt === 'z') return c.z;
    if (filt === 'P') return c.o === 'P';
    if (filt === 'S') return c.dec < -50;
    return c.dec < 55 && c.dec >= -50 && seasonOf(c.m) === filt;
  }
  function grid() {
    var list = C.filter(match);
    $('#count').textContent = list.length + '星座';
    $('#grid').innerHTML = list.map(function (c) { return '<button class="cn' + (c.z ? ' z' : '') + '" data-a="' + c.a + '"><span class="mi">' + mini(c, true) + '</span><b>' + c.ja + '</b><small>' + c.la + '</small><span class="tg">' + (c.dec >= 55 ? '周極' : c.dec < -50 ? '南天' : seasonOf(c.m)) + (c.z ? '・黄道' : '') + '</span></button>'; }).join('') || '<p>見つかりませんでした。</p>';
  }
  $('#filters').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (!b) return; filt = b.dataset.f; document.querySelectorAll('#filters .chip').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); grid(); });
  $('#q').addEventListener('input', function () { q = this.value.trim(); grid(); });
  grid();

  function open(a) {
    var c = BY[a]; if (!c) return;
    var fam = FAM.filter(function (f) { return f[2].indexOf(a) >= 0; });
    $('#dlgBody').innerHTML = '<div class="dh"><div class="dm">' + mini(c, true) + '</div><div><p class="en">' + c.la + ' (' + c.a + ')</p><h2>' + c.ja + '</h2><p class="tags">' + (c.z ? '<span>黄道12星座</span>' : '') + '<span>' + (c.o === 'P' ? 'トレミーの48星座' : '近代の星座') + '</span></p></div></div>' +
      '<div class="facts"><div><b>見ごろ(夜9時)</b>' + best(c) + '</div><div><b>日本からの見え方</b>' + vis(c.dec) + '</div>' + (c.s ? '<div><b>おもな星</b>' + c.s + '</div>' : '') + '<div><b>由来</b>' + (c.o === 'P' ? '古代ギリシャ(2世紀のプトレマイオスの書に記載)' : c.w) + '</div></div>' +
      '<h3>星座の物語</h3><p>' + c.t + '</p>' + (fam.length ? '<p class="small">物語でつながる星座:' + fam.map(function (f) { return f[2].filter(function (x) { return x !== a; }).map(function (x) { return '<button class="lk" data-a="' + x + '">' + BY[x].ja + '</button>'; }).join(''); }).join('') + '</p>' : '');
    var d = $('#dlg'); if (!d.open) d.showModal(); d.scrollTop = 0;
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) open(b.dataset.a); });
  $('#dlgX').addEventListener('click', function () { $('#dlg').close(); });
  $('#dlg').addEventListener('click', function (e) { if (e.target === this) this.close(); });

  // ---- 季節の星空(東京・夜9時) ----
  var R = Math.PI / 180, LAT = 35.7, LON = 139.7, mon = new Date().getMonth() + 1, hour = 21;
  function altaz(raDeg, dec, lst) {
    var H = (lst - raDeg) * R, d = dec * R, p = LAT * R;
    var alt = Math.asin(Math.sin(d) * Math.sin(p) + Math.cos(d) * Math.cos(p) * Math.cos(H));
    var az = Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(p) - Math.cos(d) * Math.sin(p) * Math.cos(H));
    return [alt / R, az / R];
  }
  function proj(a) { var r = 230 * Math.tan((90 - a[0]) * R / 2); return [-r * Math.sin(a[1] * R), -r * Math.cos(a[1] * R)]; }
  function lstFor(m, h) { var y = new Date().getFullYear(), t = Date.UTC(y, m - 1, 15, h - 9, 0), jd = t / 864e5 + 2440587.5; return ((280.46061837 + 360.98564736629 * (jd - 2451545) + LON) % 360 + 360) % 360; }
  function sky() {
    var lst = lstFor(mon, hour), o = '', lab = '';
    o += '<defs><clipPath id="hz"><circle r="230"/></clipPath><radialGradient id="sg"><stop offset="0" stop-color="#3B3768"/><stop offset="1" stop-color="#1E1B3A"/></radialGradient></defs><circle r="230" fill="url(#sg)"/>';
    o += '<g clip-path="url(#hz)">';
    window.SKY.forEach(function (s) {
      var c = BY[s[0]];
      s[1].forEach(function (ln) {
        var d = '', pen = false;
        for (var i = 0; i < ln.length; i += 2) { var a = altaz(ln[i], ln[i + 1], lst); if (a[0] < -8) { pen = false; continue; } var p = proj(a); d += (pen ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); pen = true; }
        if (d) o += '<path d="' + d + '" fill="none" stroke="' + (c.z ? '#F5C2D6' : '#9FB4E0') + '" stroke-width="1.3" opacity=".75"/>';
      });
    });
    window.BSTARS.forEach(function (s) { var a = altaz(s[0], s[1], lst); if (a[0] < 0) return; var p = proj(a); o += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + Math.max(0.7, 3.6 - s[2] * 0.7).toFixed(1) + '" fill="#fff"/>'; });
    o += '</g>';
    C.forEach(function (c) { var a = altaz(c.ra * 15, c.dec, lst); if (a[0] < 6) return; var p = proj(a); lab += '<text class="cl' + (c.z ? ' z' : '') + '" data-a="' + c.a + '" x="' + p[0].toFixed(0) + '" y="' + p[1].toFixed(0) + '" text-anchor="middle">' + c.ja.replace(/座$/, '') + '</text>'; });
    o += lab + '<circle r="230" fill="none" stroke="' + K + '" stroke-width="4"/>';
    [['北', 0, -246], ['南', 0, 256], ['東', -250, 6], ['西', 250, 6]].forEach(function (d) { o += '<text x="' + d[1] + '" y="' + d[2] + '" text-anchor="middle" font-size="16" font-weight="900" fill="' + K + '">' + d[0] + '</text>'; });
    $('#sky').innerHTML = o;
    var now = C.filter(function (c) { var a = altaz(c.ra * 15, c.dec, lst); return a[0] > 25 && c.o === 'P'; }).sort(function (a, b) { return a.ja.localeCompare(b.ja, 'ja'); });
    $('#skynow').innerHTML = '<p class="sh">' + mon + '月15日 ' + hour + '時ごろ、東京の空</p><p class="small">空高く見える古代からの星座(クリックで物語へ)</p><div class="lks">' + now.map(function (c) { return '<button class="lk" data-a="' + c.a + '">' + c.ja + '</button>'; }).join('') + '</div>';
    document.querySelectorAll('#months .chip').forEach(function (b) { b.classList.toggle('on', +b.dataset.m === mon); b.setAttribute('aria-pressed', +b.dataset.m === mon); });
    document.querySelectorAll('#hours .chip').forEach(function (b) { b.classList.toggle('on', +b.dataset.h === hour); b.setAttribute('aria-pressed', +b.dataset.h === hour); });
  }
  $('#months').innerHTML = MON.map(function (m, i) { return '<button class="chip" type="button" data-m="' + (i + 1) + '">' + m + '</button>'; }).join('');
  $('#months').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) { mon = +b.dataset.m; sky(); } });
  $('#hours').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) { hour = +b.dataset.h; sky(); } });
  sky();

  // ---- 季節の目印 ----
  var SC = { '春': '#F5C2D6', '夏': '#CFE1F5', '秋': '#F8C4A8', '冬': '#DCCFF6' };
  $('#ast').innerHTML = window.ASTERISMS.map(function (a) { return '<div class="as" style="--c:' + SC[a[0]] + '"><span class="se">' + a[0] + '</span><b>' + a[1] + '</b><em>' + a[2] + '</em><p>' + a[3] + '</p></div>'; }).join('');

  // ---- 星の名前 ----
  $('#stars').innerHTML = window.STARS.map(function (s) { return '<div class="star"><span class="dot" style="--c:' + s[3] + '"></span><div><b>' + s[0] + '</b><small>' + s[1] + '・' + s[2] + (/^[-0-9]/.test(s[2]) ? '等' : '') + '</small><p>' + s[4] + '</p><p class="jp">' + s[5] + '</p></div></div>'; }).join('');

  // ---- 物語でつながる星座 ----
  var FAM = window.FAM = [
    ['エチオピア王家とペルセウス', 'うぬぼれが招いた怪物と、王女を救う英雄。秋の空に一家がそろいます。', ['Cep', 'Cas', 'And', 'Per', 'Cet', 'Peg']],
    ['ヘラクレスの冒険', '12の難業でたおした獅子・ヒドラ・化け蟹・竜が、英雄のまわりに。', ['Her', 'Leo', 'Hya', 'Cnc', 'Dra']],
    ['オリオンとサソリ', '刺した者と刺された者は、空の反対側に。猟犬とうさぎもいっしょです。', ['Ori', 'Sco', 'CMa', 'CMi', 'Lep']],
    ['大神ゼウスの化身と愛', '白鳥・牡牛・鷲に姿を変えたゼウスと、愛された者たち。', ['Cyg', 'Tau', 'Aql', 'Aqr', 'UMa', 'UMi']],
    ['アルゴ船の冒険', '金色の毛皮を求めた英雄たちの船と、その牡羊。', ['Car', 'Pup', 'Vel', 'Ari', 'Gem']],
    ['太陽神アポロン', 'うそをついたカラス、コップ、そして息子の名医。', ['Crv', 'Crt', 'Oph', 'Ser']],
    ['酒の神ディオニュソス', '恋人と母に贈った、ふたつの冠。', ['CrB', 'CrA']],
    ['七夕', '天の川をはさんだ織姫と彦星、橋をかける白鳥。', ['Lyr', 'Aql', 'Cyg']]
  ];
  $('#fams').innerHTML = FAM.map(function (f) { return '<div class="fm"><b>' + f[0] + '</b><p>' + f[1] + '</p><div class="lks">' + f[2].map(function (a) { return '<button class="lk" data-a="' + a + '">' + BY[a].ja + '</button>'; }).join('') + '</div></div>'; }).join('');

  // ---- ヒーローのオリオン ----
  var ori = BY.Ori; $('#heroOri').innerHTML = mini(ori, true).replace('<svg ', '<svg class="fl" ');
})();
