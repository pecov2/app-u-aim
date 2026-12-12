(function () {
  'use strict';
  var D = window.KAIUN, KEYS = window.KAIUN_KEYS, PREF = 'uaim_kaiun_v1';
  var $ = function (s) { return document.querySelector(s); };
  var ROKUYO = ['大安', '赤口', '先勝', '友引', '先負', '仏滅'];
  var STEM = '甲乙丙丁戊己庚辛壬癸', BRANCH = '子丑寅卯辰巳午未申酉戌亥';
  var WEEK = '日月火水木金土';

  // 開運日の種類(表示の順番・色・説明)
  var T = {
    tensha: { n: '天赦日', s: '天赦', c: '#E5502E', fg: '#fff', w: 5, y: 'てんしゃび',
      d: '暦の上で最上の吉日。天がすべての罪を赦す日とされ、年に5〜6日しかありません。',
      good: '新しいことを始める、入籍、開業、財布の新調', bad: '特になし(どんなことにも良いとされます)' },
    ichi: { n: '一粒万倍日', s: '万倍', c: '#F5D66D', fg: '#2A2321', w: 2, y: 'いちりゅうまんばいび',
      d: '一粒のもみが万倍に実るように、始めたことが大きく育つ日。月に4〜6回あります。',
      good: '仕事始め、開店、種まき、口座をつくる、財布の新調', bad: '借金や借り物(苦労も万倍になるとされます)' },
    taian: { n: '大安', s: '大安', c: '#F5C2D6', fg: '#2A2321', w: 1.5, y: 'たいあん',
      d: '六曜のひとつで、一日じゅう何をしても良いとされる日。',
      good: '結婚式、引っ越し、契約、お見舞い', bad: '特になし' },
    tora: { n: '寅の日', s: '寅', c: '#E87950', fg: '#fff', w: 2, y: 'とらのひ',
      d: '「虎は千里行って千里帰る」から、出したお金が戻ってくる日とされます。12日に一度。',
      good: '財布の新調、旅行への出発、宝くじ', bad: '結婚や葬儀(戻ってくる意味から避ける人も)' },
    mi: { n: '巳の日', s: '巳', c: '#C9DCB4', fg: '#2A2321', w: 1, y: 'みのひ',
      d: '金運と芸事の神様・弁財天の縁日。白蛇は弁財天のお使いとされます。12日に一度。',
      good: '弁財天へのお参り、お金の管理を見直す、習い事を始める', bad: '特になし' },
    tsuchinotomi: { n: '己巳の日', s: '己巳', c: '#DCCFF6', fg: '#2A2321', w: 2, y: 'つちのとみのひ',
      d: '巳の日の中でも特に弁財天の力が強いとされる日。60日に一度。',
      good: '弁財天へのお参り、金運のお願い、芸事', bad: '特になし' },
    kinoene: { n: '甲子の日', s: '甲子', c: '#3C64C8', fg: '#fff', w: 1, y: 'きのえねのひ',
      d: '干支の60日のめぐりの最初の日。大黒天の縁日で、物事を始めるのに良い日。',
      good: '新しいことを始める、大黒天へのお参り', bad: '特になし' },
    full: { n: '満月', s: '満月', c: '#FFF3B0', fg: '#2A2321', w: 0, y: 'まんげつ',
      d: '月が満ちる日。区切りやふり返り、感謝をするのに向いているといわれます。',
      good: 'ふり返り、感謝を伝える、手放す', bad: '' },
    'new': { n: '新月', s: '新月', c: '#33305A', fg: '#fff', w: 0, y: 'しんげつ',
      d: '月が見えない、新しいサイクルの始まり。願いごとや目標を書くのに向いているといわれます。',
      good: '願いや目標を書く、新しい習慣を始める', bad: '' },
    fujo: { n: '不成就日', s: '不成就', c: '#E6E0D8', fg: '#6f6662', w: -3, y: 'ふじょうじゅび',
      d: '何事も成就しにくいとされる注意の日。吉日と重なると、吉日の力を弱めると考える人もいます。',
      good: '休む、準備をする', bad: '大事なことを始める、契約、願いごと' }
  };
  var ORDER = ['tensha', 'ichi', 'taian', 'tora', 'tsuchinotomi', 'mi', 'kinoene', 'new', 'full', 'fujo'];
  var LUCKY = ['tensha', 'ichi', 'taian', 'tora', 'tsuchinotomi', 'mi', 'kinoene'];

  /* ---------- 日付まわり ---------- */
  function key(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function parse(k) { var a = k.split('-'); return new Date(+a[0], a[1] - 1, +a[2]); }
  function flags(r) { var f = []; KEYS.forEach(function (k, i) { if (r[5] & (1 << i)) f.push(k); }); return f; }
  function info(k) {
    var r = D[k]; if (!r) return null;
    var f = flags(r);
    if (f.indexOf('tsuchinotomi') >= 0) f = f.filter(function (x) { return x !== 'mi'; });   // 己巳の日は巳の日をふくむ
    return { k: k, lm: r[0], ld: r[1], leap: r[2], ro: ROKUYO[r[3]], ks: STEM[r[4] % 10] + BRANCH[r[4] % 12], f: f, sekki: r[6], hol: r[7] };
  }
  function fmt(k, withYear) { var d = parse(k); return (withYear ? d.getFullYear() + '年' : '') + (d.getMonth() + 1) + '月' + d.getDate() + '日(' + WEEK[d.getDay()] + ')'; }
  function score(i) { var s = 0; i.f.forEach(function (x) { s += T[x].w; }); return s; }
  var todayKey = key(new Date()), allKeys = Object.keys(D).sort();
  var firstKey = allKeys[0], lastKey = allKeys[allKeys.length - 1];
  if (todayKey < firstKey) todayKey = firstKey; if (todayKey > lastKey) todayKey = lastKey;

  function badge(x, short) { var t = T[x]; return '<span class="bdg" style="--c:' + t.c + ';--f:' + t.fg + '">' + (short ? t.s : t.n) + '</span>'; }

  /* ---------- 今日 ---------- */
  (function () {
    var i = info(todayKey), d = parse(todayKey);
    var lucky = i.f.filter(function (x) { return x !== 'fujo'; });
    $('#today').innerHTML = '<div class="t-date"><p class="kicker">Today</p><p class="t-big"><span class="en">' + (d.getMonth() + 1) + '.' + d.getDate() + '</span><span class="t-w">' + WEEK[d.getDay()] + '</span></p>' +
      '<p class="t-sub">' + d.getFullYear() + '年・旧暦' + (i.leap ? '閏' : '') + i.lm + '月' + i.ld + '日・' + i.ks + '</p></div>' +
      '<div class="t-body"><p class="t-ro">' + i.ro + (i.hol ? '<span class="hol">' + i.hol + '</span>' : '') + (i.sekki ? '<span class="sk">' + i.sekki.split(' ')[0] + '</span>' : '') + '</p>' +
      '<p class="t-b">' + (i.f.length ? i.f.map(function (x) { return badge(x); }).join('') : '<span class="muted">今日は特別な暦の日ではありません。ふだんどおりの一日を。</span>') + '</p>' +
      (lucky.length ? '<p class="t-d">' + T[lucky[0]].d + '</p>' : '') + (i.f.indexOf('fujo') >= 0 ? '<p class="t-warn">今日は不成就日でもあります。大事な始めごとは、別の日にするのもひとつの方法です。</p>' : '') + '</div>';
  })();

  /* ---------- 次の開運日 ---------- */
  (function () {
    var list = ['tensha', 'ichi', 'tora', 'tsuchinotomi', 'full', 'new'];
    $('#next').innerHTML = list.map(function (x) {
      var k = allKeys.find(function (kk) { return kk >= todayKey && info(kk).f.indexOf(x) >= 0; });
      if (!k) return '';
      var days = Math.round((parse(k) - parse(todayKey)) / 864e5);
      return '<button class="nx" data-k="' + k + '" style="--c:' + T[x].c + ';--f:' + T[x].fg + '"><span class="nx-n">' + T[x].n + '</span>' +
        '<span class="nx-d">' + (days === 0 ? '<b>今日</b>' : 'あと<b>' + days + '</b>日') + '</span><span class="nx-k">' + fmt(k) + '</span></button>';
    }).join('');
  })();

  /* ---------- 最強開運日 ---------- */
  (function () {
    var end = key(new Date(parse(todayKey).getTime() + 365 * 864e5));
    var cand = allKeys.filter(function (k) { return k >= todayKey && k <= end; }).map(info)
      .filter(function (i) { return i.f.indexOf('fujo') < 0 && i.f.filter(function (x) { return LUCKY.indexOf(x) >= 0; }).length >= 2 && score(i) >= 4; })
      .sort(function (a, b) { return score(b) - score(a) || (a.k < b.k ? -1 : 1); }).slice(0, 6)
      .sort(function (a, b) { return a.k < b.k ? -1 : 1; });
    $('#best').innerHTML = cand.map(function (i) {
      return '<li><button class="bl" data-k="' + i.k + '"><span class="bl-d">' + fmt(i.k, true) + '</span><span class="bl-b">' +
        i.f.filter(function (x) { return x !== 'new' && x !== 'full'; }).map(function (x) { return badge(x); }).join('') + '</span></button></li>';
    }).join('') || '<li class="muted">この先1年で、強い吉日が重なる日はありません。</li>';
  })();

  /* ---------- 月のカレンダー ---------- */
  var pref = {}; try { pref = JSON.parse(localStorage.getItem(PREF)) || {}; } catch (e) {}
  var shown = pref.shown || ORDER.slice();
  var cur = parse(todayKey); cur.setDate(1);
  var sel = todayKey;
  function savePref() { try { localStorage.setItem(PREF, JSON.stringify({ shown: shown })); } catch (e) {} }
  function renderFilters() {
    $('#filters').innerHTML = ORDER.map(function (x) {
      var on = shown.indexOf(x) >= 0;
      return '<button class="chip' + (on ? ' on' : '') + '" data-x="' + x + '" aria-pressed="' + on + '" style="--c:' + T[x].c + ';--f:' + T[x].fg + '">' + T[x].n + '</button>';
    }).join('');
  }
  $('#filters').onclick = function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    var x = b.dataset.x, p = shown.indexOf(x);
    if (p >= 0) shown.splice(p, 1); else shown.push(x);
    savePref(); renderFilters(); renderCal();
  };
  function renderCal() {
    var y = cur.getFullYear(), m = cur.getMonth();
    $('#ch').innerHTML = '<span class="en">' + y + '.' + (m + 1) + '</span>' + y + '年' + (m + 1) + '月';
    var first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), out = '';
    for (var i = 0; i < first.getDay(); i++) out += '<span class="cell nil"></span>';
    for (var dd = 1; dd <= days; dd++) {
      var k = key(new Date(y, m, dd)), I = info(k);
      if (!I) { out += '<span class="cell nil out">' + dd + '</span>'; continue; }
      var f = I.f.filter(function (x) { return shown.indexOf(x) >= 0; });
      var dow = new Date(y, m, dd).getDay();
      var lucky = f.filter(function (x) { return LUCKY.indexOf(x) >= 0; }).length;
      out += '<button class="cell' + (k === todayKey ? ' today' : '') + (k === sel ? ' sel' : '') + (lucky >= 3 && I.f.indexOf('fujo') < 0 ? ' strong' : '') + (f.indexOf('tensha') >= 0 ? ' tensha' : '') + '" data-k="' + k + '">' +
        '<span class="cd' + (dow === 0 || I.hol ? ' sun' : dow === 6 ? ' sat' : '') + '">' + dd + '</span><span class="cr">' + I.ro + '</span>' +
        '<span class="cb">' + f.map(function (x) { return badge(x, true); }).join('') + '</span>' +
        '<span class="dots" aria-hidden="true">' + f.map(function (x) { return '<i style="background:' + T[x].c + '"></i>'; }).join('') + '</span></button>';
    }
    $('#grid').innerHTML = out;
    var minM = parse(firstKey), maxM = parse(lastKey);
    $('#prev').disabled = y === minM.getFullYear() && m === 0;
    $('#nextm').disabled = y === maxM.getFullYear() && m === 11;
  }
  function renderDetail(k) {
    var I = info(k);
    $('#detail').innerHTML = '<div class="dt-head"><p class="dt-date">' + fmt(k, true) + '</p><p class="dt-sub">' + I.ro + '・旧暦' + (I.leap ? '閏' : '') + I.lm + '月' + I.ld + '日・' + I.ks +
      (I.hol ? '・' + I.hol : '') + (I.sekki ? '・' + I.sekki.replace(' ', '(') + ')' : '') + '</p></div>' +
      (I.f.length ? '<div class="dt-list">' + I.f.map(function (x) {
        var t = T[x];
        return '<div class="dt-item" style="--c:' + t.c + '">' + badge(x) + '<p>' + t.d + '</p>' + (t.good ? '<p class="gd"><b>向いていること</b>' + t.good + '</p>' : '') + (t.bad && t.bad !== '特になし' ? '<p class="bd"><b>避けたいこと</b>' + t.bad + '</p>' : '') + '</div>';
      }).join('') + '</div>' : '<p class="muted">この日は特別な暦の日ではありません。</p>');
  }
  function select(k, scroll) {
    sel = k; var d = parse(k);
    if (d.getFullYear() !== cur.getFullYear() || d.getMonth() !== cur.getMonth()) { cur = new Date(d.getFullYear(), d.getMonth(), 1); }
    renderCal(); renderDetail(k);
    if (scroll) $('.cal').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $('#grid').onclick = function (e) { var b = e.target.closest('.cell[data-k]'); if (b) select(b.dataset.k); };
  $('#prev').onclick = function () { cur = new Date(cur.getFullYear(), cur.getMonth() - 1, 1); renderCal(); };
  $('#nextm').onclick = function () { cur = new Date(cur.getFullYear(), cur.getMonth() + 1, 1); renderCal(); };
  $('#tobtn').onclick = function () { select(todayKey); };
  document.addEventListener('click', function (e) { var b = e.target.closest('.nx, .bl, .yl'); if (b) select(b.dataset.k, true); });

  /* ---------- 1年分 ---------- */
  var years = []; allKeys.forEach(function (k) { var y = k.slice(0, 4); if (years.indexOf(y) < 0) years.push(y); });
  $('#ytype').innerHTML = ORDER.map(function (x) { return '<option value="' + x + '">' + T[x].n + '</option>'; }).join('');
  $('#yyear').innerHTML = years.map(function (y) { return '<option' + (y === todayKey.slice(0, 4) ? ' selected' : '') + '>' + y + '</option>'; }).join('');
  function yearList() {
    var x = $('#ytype').value, y = $('#yyear').value;
    return allKeys.filter(function (k) { return k.slice(0, 4) === y && info(k).f.indexOf(x) >= 0; });
  }
  function renderYear() {
    var x = $('#ytype').value, y = $('#yyear').value, ks = yearList();
    $('#ycount').textContent = y + '年の' + T[x].n + 'は ' + ks.length + '日です。';
    $('#ylist').innerHTML = ks.map(function (k) {
      var I = info(k), others = I.f.filter(function (o) { return o !== x && o !== 'taian'; });
      return '<li><button class="yl' + (k < todayKey ? ' past' : '') + '" data-k="' + k + '"><span>' + fmt(k) + '</span><span class="yo">' + I.ro + '</span><span class="yb">' + others.map(function (o) { return badge(o, true); }).join('') + '</span></button></li>';
    }).join('');
  }
  $('#ytype').onchange = renderYear; $('#yyear').onchange = renderYear;
  $('#ics').onclick = function () {
    var x = $('#ytype').value, y = $('#yyear').value, ks = yearList(), now = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//U-AIM APP//kaiun//JA', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:' + T[x].n + ' ' + y];
    ks.forEach(function (k) {
      var a = k.replace(/-/g, ''), b = key(new Date(parse(k).getTime() + 864e5)).replace(/-/g, '');
      lines.push('BEGIN:VEVENT', 'UID:' + x + '-' + a + '@app.u-aim.com', 'DTSTAMP:' + now, 'DTSTART;VALUE=DATE:' + a, 'DTEND;VALUE=DATE:' + b,
        'SUMMARY:' + T[x].n, 'DESCRIPTION:' + T[x].d.replace(/[,;]/g, ' '), 'TRANSP:TRANSPARENT', 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'kaiun-' + x + '-' + y + '.ics'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  };

  /* ---------- 解説 ---------- */
  $('#guide').innerHTML = ORDER.map(function (x) {
    var t = T[x];
    return '<article class="gi" style="--c:' + t.c + '"><h3>' + t.n + '<small>' + t.y + '</small></h3><p>' + t.d + '</p>' +
      (t.good ? '<p class="gd"><b>向いていること</b>' + t.good + '</p>' : '') + (t.bad && t.bad !== '特になし' ? '<p class="bd"><b>避けたいこと</b>' + t.bad + '</p>' : '') + '</article>';
  }).join('');

  renderFilters(); renderCal(); renderDetail(todayKey); renderYear();
})();
