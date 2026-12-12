(function () {
  'use strict';
  var S = window.SETSU, $ = function (s) { return document.querySelector(s); }, KEY = 'uaim_kyusei_v1';
  var BLOBS = ['#DCCFF6', '#F8E27F', '#F5C2D6', '#C9DCB4', '#F8C4A8'];
  // [名前, よみ, 五行, 色, 性格]
  var STAR = [null,
    ['一白水星', 'いっぱくすいせい', '水', '#DDEBF5', '水のように柔軟で、どんな環境にもなじむ人。人の気持ちをくみとるのが上手で、内側に強い芯を持っています。'],
    ['二黒土星', 'じこくどせい', '土', '#E9DFD2', '大地のように包容力があり、まじめでこつこつ努力する人。支える役割で力を発揮します。'],
    ['三碧木星', 'さんぺきもくせい', '木', '#CFE1F5', '若い木のように元気で行動的。アイデアと勢いがあり、新しいことを始めるのが得意です。'],
    ['四緑木星', 'しろくもくせい', '木', '#C9DCB4', '風のようにおだやかで人当たりがよい人。人とのご縁を広げ、信頼を集めます。'],
    ['五黄土星', 'ごおうどせい', '土', '#F8E27F', '九星の中心に立つ、強いエネルギーの持ち主。面倒見がよく、親分肌のリーダータイプです。'],
    ['六白金星', 'ろっぱくきんせい', '金', '#EEF0F4', '天のように志が高く、責任感の強い人。正義感があり、まわりを引っぱっていきます。'],
    ['七赤金星', 'しちせききんせい', '金', '#F5C2D6', '明るく社交的で、人を楽しませるのが上手な人。おしゃれで、楽しいことに縁があります。'],
    ['八白土星', 'はっぱくどせい', '土', '#F4EBD5', '山のようにどっしりと、粘り強い人。変化をきっかけに大きく伸びるタイプです。'],
    ['九紫火星', 'きゅうしかせい', '火', '#DCCFF6', '太陽のように華やかで、直感とひらめきにすぐれた人。美しいものや知的なものに惹かれます。']];
  // 宮(定位の数字)→ [方位, 宮の名前, 運気の名前, 説明]
  var PAL = { 1: ['北', '坎宮', '停滞運', '冬にあたる時期。無理に動かず、体と心を休めて力をたくわえると、次の流れにうまく乗れます。'],
    2: ['南西', '坤宮', '基礎運', '土台づくりの時期。目立たなくても、地道な準備や努力が、あとで大きく実を結びます。'],
    3: ['東', '震宮', '発展運', '芽吹きの時期。新しいことを始めたり、思いきって行動したりするのに向いています。'],
    4: ['南東', '巽宮', '整備運', 'ご縁と信用がととのう時期。人とのつながりが広がり、話がまとまりやすくなります。'],
    5: ['中央', '中宮', '変化運', '自分を中心にまわりが動く、変化の大きい時期。「八方塞がり」ともいわれ、大きな決断は慎重に。'],
    6: ['北西', '乾宮', '充実運', '力が満ちて、活動的になれる時期。責任ある役割を任され、実力を発揮できます。'],
    7: ['西', '兌宮', '喜悦運', '実りと楽しみの時期。これまでの努力が形になり、人との交流やお金の流れも活発に。'],
    8: ['北東', '艮宮', '改革運', '変わり目の時期。環境や考え方が切りかわりやすく、見直しやリセットに向いています。'],
    9: ['南', '離宮', '頂上運', '運気がいちばん高まり、物事が明るみに出る時期。注目を集めやすいぶん、言動はていねいに。'] };
  var OPP = { 1: 9, 9: 1, 2: 8, 8: 2, 3: 7, 7: 3, 4: 6, 6: 4 };
  var BRANCH = '子丑寅卯辰巳午未申酉戌亥', BDIR = ['北', '北東', '北東', '東', '南東', '南東', '南', '南西', '南西', '西', '北西', '北西'];
  var GEN = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };   // 相生(生み出す)

  function yearStar(y) { return ((10 - (y % 9)) % 9 + 9) % 9 + 1; }
  function md(m, d) { return ('0' + m).slice(-2) + ('0' + d).slice(-2); }
  function kiYear(y, m, d) { var r = S[y]; return r && md(m, d) < r[1] ? y - 1 : y; }   // 立春より前は前の年
  function setsuMonth(y, m, d) {   // 節月 1=寅月(立春〜) … 11=子月(大雪〜) 12=丑月(小寒〜)
    var r = S[y], v = md(m, d);
    if (v < r[0]) return 11;               // 1/1〜小寒前日は前年の子月
    if (v < r[1]) return 12;               // 小寒〜立春前日は丑月
    var k = 1; for (var i = 2; i < 12; i++) if (v >= r[i]) k = i; return k;
  }
  function monthStar(ys, sm) { var start = [1, 4, 7].indexOf(ys) >= 0 ? 8 : [3, 6, 9].indexOf(ys) >= 0 ? 5 : 2; return ((start - (sm - 1) - 1) % 9 + 9) % 9 + 1; }
  function palaceOf(star, center) { return ((star - center + 5 - 1) % 9 + 9) % 9 + 1; }
  function starAt(palace, center) { return ((center + palace - 5 - 1) % 9 + 9) % 9 + 1; }

  /* ---------- 入力 ---------- */
  var yy = $('#yy'), mm = $('#mm'), dd = $('#dd');
  mm.innerHTML = '<option value="">--</option>' + Array.from({ length: 12 }, function (_, i) { return '<option>' + (i + 1) + '</option>'; }).join('');
  function fill() { var m = +mm.value, y = +yy.value || 2000, n = m ? new Date(y, m, 0).getDate() : 31, c = dd.value; dd.innerHTML = '<option value="">--</option>' + Array.from({ length: n }, function (_, i) { return '<option>' + (i + 1) + '</option>'; }).join(''); if (c && +c <= n) dd.value = c; }
  mm.onchange = fill; yy.oninput = fill; fill();
  var st = {}; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  if (st.y) { yy.value = st.y; mm.value = st.m; fill(); dd.value = st.d; }
  $('#form').onsubmit = function (e) {
    e.preventDefault(); var y = +yy.value, m = +mm.value, d = +dd.value;
    if (!S[y] || !m || !d) { $('#err').textContent = '1920〜2035年の生年月日を入れてください。'; return; }
    $('#err').textContent = ''; try { localStorage.setItem(KEY, JSON.stringify({ y: y, m: m, d: d })); } catch (er) {}
    show(y, m, d);
  };

  /* ---------- 結果 ---------- */
  function board(center, me) {
    var layout = [4, 9, 2, 3, 5, 7, 8, 1, 6];   // 南を上にした配置(南東・南・南西 / 東・中央・西 / 北東・北・北西)
    return '<div class="board">' + layout.map(function (p) { var s = starAt(p, center); return '<div class="' + (s === me ? 'me' : s === 5 ? 'five' : '') + '"><small>' + PAL[p][0] + '</small>' + s + '</div>'; }).join('') + '</div>';
  }
  function show(y, m, d) {
    var ky = kiYear(y, m, d), hon = yearStar(ky), sm = setsuMonth(y, m, d), getsu = monthStar(yearStar(sm >= 11 && md(m, d) < S[y][1] ? ky : ky), sm);
    var now = new Date(), ty = now.getFullYear(), tm = now.getMonth() + 1, td = now.getDate();
    var cy = kiYear(ty, tm, td), center = yearStar(cy), csm = setsuMonth(ty, tm, td), mcenter = monthStar(center, csm);
    var yp = palaceOf(hon, center), mp = palaceOf(hon, mcenter);
    // 今年の凶方位
    var five = palaceOf(5, center), self = palaceOf(hon, center), br = (cy - 4) % 12, ban = [];
    if (five !== 5) { ban.push(['五黄殺', PAL[five][0], '何をしても思うようにいきにくいとされる方位']); ban.push(['暗剣殺', PAL[OPP[five]][0], '思いがけないトラブルに注意とされる方位']); }
    if (self !== 5) { ban.push(['本命殺', PAL[self][0], 'あなたの星がいる方位。体調や自分のことに注意']); ban.push(['本命的殺', PAL[OPP[self]][0], '判断ミスや見込みちがいに注意とされる方位']); }
    var bopp = (br + 6) % 12; ban.push(['歳破', BDIR[bopp], '今年の干支(' + BRANCH[br] + ')の反対。物事が破れやすいとされる方位']);
    var H = STAR[hon], G = STAR[getsu];
    var good = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (s) { return s !== hon && (GEN[STAR[s][2]] === H[2] || GEN[H[2]] === STAR[s][2] || STAR[s][2] === H[2]); }).map(function (s) { return STAR[s][0]; });
    $('#res').innerHTML = '<div class="rs-head"><div class="star" style="--bg:' + H[3] + '"><p class="k"><span class="en">Main star</span>本命星(生まれ年の星)</p><h2>' + H[0] + '</h2><span class="el">' + H[2] + 'の星・' + H[1] + '</span><p>' + H[4] + '</p></div>' +
      '<div class="star" style="--bg:' + G[3] + '"><p class="k"><span class="en">Month star</span>月命星(生まれ月の星)</p><h2>' + G[0] + '</h2><span class="el">' + G[2] + 'の星</span><p>内面や、子どものころの性質を表す星。' + G[4] + '</p></div></div>' +
      '<div class="fort"><h3><span class="ph">' + cy + '年(立春〜)</span>今年のあなたは「' + PAL[yp][2] + '」</h3><p>今年の中心の星は' + STAR[center][0] + '。あなたの' + H[0] + 'は、' + PAL[yp][0] + '(' + PAL[yp][1] + ')にめぐっています。' + PAL[yp][3] + '</p>' + board(center, hon) + '</div>' +
      '<div class="fort"><h3><span class="ph">今月</span>今月のあなたは「' + PAL[mp][2] + '」</h3><p>' + PAL[mp][3] + '</p></div>' +
      '<div class="fort"><h3>' + cy + '年に気をつけたい方位</h3><p>引っ越しや長い旅行で、なるべく避けたいとされる方位です(あなたの本命星から見た場合)。</p><div class="ban">' + ban.map(function (b) { return '<div><b>' + b[1] + '</b>' + b[0] + '<br>' + b[2] + '</div>'; }).join('') + '</div></div>' +
      '<div class="fort"><h3>相性のよい星</h3><p class="aisho">' + H[0] + '(' + H[2] + ')と、五行で助けあう関係にある星: <b>' + good.join('・') + '</b></p></div>';
    $('#res').hidden = false; $('#res').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- 一覧 ---------- */
  $('#sg').innerHTML = STAR.slice(1).map(function (s, i) { return '<div style="--bg:' + s[3] + '"><b>' + s[0] + '</b><span>' + s[2] + 'の星</span><p>' + s[4] + '</p></div>'; }).join('');
  var yt = {}; for (var y = 1940; y <= 2025; y++) { var s = yearStar(y); (yt[s] = yt[s] || []).push(y); }
  $('#yt').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (s) { return '<div><b>' + STAR[s][0] + '</b>' + yt[s].join('・') + '年</div>'; }).join('');
  // 絵: 九つの星の盤
  var o = '', L = [4, 9, 2, 3, 5, 7, 8, 1, 6];
  L.forEach(function (n, i) { var x = 80 + (i % 3) * 120, y = 80 + Math.floor(i / 3) * 120; o += '<g class="fl" style="animation-delay:-' + i * .5 + 's"><circle cx="' + x + '" cy="' + y + '" r="46" fill="' + STAR[n][3] + '" stroke="#2A2321" stroke-width="4"/><text x="' + x + '" y="' + (y + 16) + '" text-anchor="middle" font-family="Shrikhand,Georgia,serif" font-size="46" fill="#2A2321">' + n + '</text></g>'; });
  $('#art').innerHTML = o;
})();
