(function () {
  'use strict';
  var D = window.KAIUN, KEYS = window.KAIUN_KEYS, $ = function (s) { return document.querySelector(s); };
  var NEW = 1 << KEYS.indexOf('new'), FULL = 1 << KEYS.indexOf('full'), NK = 'uaim_moon_v1';
  var WEEK = '日月火水木金土', BLOBS = ['#DCCFF6', '#F8E27F', '#F5C2D6', '#C9DCB4', '#F8C4A8'];
  var FULLNAME = ['ウルフムーン', 'スノームーン', 'ワームムーン', 'ピンクムーン', 'フラワームーン', 'ストロベリームーン', 'バックムーン', 'スタージョンムーン', 'ハーベストムーン', 'ハンターズムーン', 'ビーバームーン', 'コールドムーン'];
  function key(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function parse(k) { var a = k.split('-'); return new Date(+a[0], a[1] - 1, +a[2]); }
  function fmt(k) { var d = parse(k); return (d.getMonth() + 1) + '月' + d.getDate() + '日(' + WEEK[d.getDay()] + ')'; }
  var keys = Object.keys(D).sort(), first = keys[0], last = keys[keys.length - 1];
  var news = keys.filter(function (k) { return D[k][5] & NEW; }), fulls = keys.filter(function (k) { return D[k][5] & FULL; });
  var today = key(new Date()); if (today < first) today = first; if (today > last) today = last;
  function age(k) {   // その日の正午ごろの月齢(おおよそ)
    var prev = null; for (var i = news.length - 1; i >= 0; i--) if (news[i] <= k) { prev = news[i]; break; }
    if (!prev) return 29.5 - (parse(news[0]) - parse(k)) / 864e5;
    return Math.round((parse(k) - parse(prev)) / 864e5 * 10) / 10 + .5;
  }
  function wagou(a, k) {
    if (D[k][5] & NEW) return '新月(朔)'; if (D[k][5] & FULL) return '満月(十五夜)';
    var n = Math.floor(a);
    return ['新月', '二日月', '三日月', '四日月', '五日月', '六日月', '七日月', '上弦の月', '九日月', '十日夜の月', '十一日月', '十二日月', '十三夜', '小望月', '満月', '十六夜', '立待月', '居待月', '寝待月', '更待月', '二十日余の月', '二十二日月', '下弦の月', '二十四日月', '二十五日月', '二十六日月', '有明月', '二十八日月', '晦日月', '晦日月'][Math.min(n, 29)];
  }
  function moonSVG(a, r, glow) {   // 月齢から月の形を描く
    var th = a / 29.53 * 2 * Math.PI, c = 50, rx = Math.abs(Math.cos(th)) * r, wax = th < Math.PI, cres = Math.cos(th) > 0;
    var top = c - r, bot = c + r, lit;
    if (wax) lit = 'M' + c + ' ' + top + 'A' + r + ' ' + r + ' 0 0 1 ' + c + ' ' + bot + 'A' + rx.toFixed(2) + ' ' + r + ' 0 0 ' + (cres ? 0 : 1) + ' ' + c + ' ' + top + 'Z';
    else lit = 'M' + c + ' ' + top + 'A' + r + ' ' + r + ' 0 0 0 ' + c + ' ' + bot + 'A' + rx.toFixed(2) + ' ' + r + ' 0 0 ' + (cres ? 1 : 0) + ' ' + c + ' ' + top + 'Z';
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' + (glow ? '<circle cx="50" cy="50" r="' + (r + 8) + '" fill="#F5D66D" opacity=".18"/>' : '') +
      '<circle cx="50" cy="50" r="' + r + '" fill="#3E3A6A" stroke="#2A2321" stroke-width="' + (r / 14).toFixed(1) + '"/><path d="' + lit + '" fill="#F5D66D"/><circle cx="50" cy="50" r="' + r + '" fill="none" stroke="#2A2321" stroke-width="' + (r / 14).toFixed(1) + '"/></svg>';
  }
  function nextOf(list, k) { return list.filter(function (x) { return x >= k; })[0]; }
  function days(a, b) { return Math.round((parse(b) - parse(a)) / 864e5); }

  /* ---------- 今日 ---------- */
  var a0 = age(today), nn = nextOf(news, today), nf = nextOf(fulls, today);
  $('#hTitle').textContent = '今日の月は「' + wagou(a0, today) + '」';
  $('#hLead').textContent = fmt(today) + '・月齢 約' + a0.toFixed(1) + '。' + (a0 < 14.8 ? '満月に向かって満ちていく、育てる時期です。' : '新月に向かって欠けていく、手放してととのえる時期です。');
  $('#bigMoon').innerHTML = '<g class="fl">' + moonSVG(a0, 34, true).replace('<svg viewBox="0 0 100 100" aria-hidden="true">', '<g transform="translate(40 40) scale(3.2)">').replace('</svg>', '</g>') + '</g>' +
    [[60, 70, 10], [340, 90, 12], [350, 320, 9], [50, 330, 8], [200, 40, 7]].map(function (s) { return '<circle class="tw" cx="' + s[0] + '" cy="' + s[1] + '" r="' + s[2] / 2 + '" fill="#F5D66D"/>'; }).join('');
  $('#nx').innerHTML = '<div style="--bg:#DCCFF6"><b>次の新月</b><span class="d">' + (days(today, nn) === 0 ? '今日' : 'あと' + days(today, nn) + '日') + '</span><small>' + fmt(nn) + '</small></div>' +
    '<div style="--bg:#F8E27F"><b>次の満月</b><span class="d">' + (days(today, nf) === 0 ? '今日' : 'あと' + days(today, nf) + '日') + '</span><small>' + fmt(nf) + '・' + FULLNAME[parse(nf).getMonth()] + '</small></div>';

  /* ---------- 月のカレンダー ---------- */
  var cur = parse(today); cur.setDate(1);
  function renderCal() {
    var y = cur.getFullYear(), m = cur.getMonth();
    $('#mT').innerHTML = '<span class="en">' + y + '.' + (m + 1) + '</span>' + y + '年' + (m + 1) + '月の月';
    var out = '', fd = new Date(y, m, 1).getDay(), nd = new Date(y, m + 1, 0).getDate();
    for (var i = 0; i < fd; i++) out += '<div class="c nil"></div>';
    for (var d = 1; d <= nd; d++) {
      var k = key(new Date(y, m, d)); if (!D[k]) { out += '<div class="c nil"></div>'; continue; }
      var f = D[k][5], a = age(k);
      out += '<div class="c' + (k === today ? ' today' : '') + (f & (NEW | FULL) ? ' ev' : '') + '"><span class="n">' + d + '</span>' + moonSVG(a, 40) + '<span class="t">' + (f & NEW ? '新月' : f & FULL ? '満月' : '') + '</span></div>';
    }
    $('#mg').innerHTML = out;
    $('#pv').disabled = key(new Date(y, m, 0)) < first; $('#nm').disabled = key(new Date(y, m + 1, 1)) > last;
  }
  $('#pv').onclick = function () { cur = new Date(cur.getFullYear(), cur.getMonth() - 1, 1); renderCal(); };
  $('#nm').onclick = function () { cur = new Date(cur.getFullYear(), cur.getMonth() + 1, 1); renderCal(); };

  /* ---------- 願いノート ---------- */
  var note = {}; try { note = JSON.parse(localStorage.getItem(NK)) || {}; } catch (e) {}
  function save() { try { localStorage.setItem(NK, JSON.stringify(note)); } catch (e) {} }
  var curNew = news.filter(function (x) { return x <= today; }).pop() || nn;    // いまのサイクルの新月
  function renderNote() {
    var cyc = note[curNew] || (note[curNew] = []);
    var fullOf = nextOf(fulls, curNew);
    var past = Object.keys(note).filter(function (k) { return k < curNew && note[k].length; }).sort().reverse().slice(0, 3);
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var card = function (k, list, i, editable) {
      return '<div class="wc" style="--bg:' + BLOBS[i % 5] + '"><h3>' + fmt(k) + ' の新月の願い</h3><p class="sub">' + (editable ? 'ふり返りは ' + fmt(nextOf(fulls, k)) + ' の満月に。「〜する」と、自分の行動で書くのがコツです。' : 'かなったものに、チェックを入れましょう。') + '</p>' +
        (editable ? '<form data-k="' + k + '"><label class="vh" for="w' + i + '">願いごと</label><input id="w' + i + '" maxlength="80" placeholder="例: 毎朝10分、散歩する"><button>書く</button></form>' : '') +
        '<ul>' + list.map(function (w, j) { return '<li class="' + (w.d ? 'done' : '') + '"><input type="checkbox" data-k="' + k + '" data-j="' + j + '"' + (w.d ? ' checked' : '') + ' aria-label="かなった"><span>' + esc(w.t) + '</span><button data-del="' + k + '" data-j="' + j + '">消す</button></li>'; }).join('') + '</ul></div>';
    };
    $('#wn').innerHTML = card(curNew, cyc, 0, true) + past.map(function (k, i) { return card(k, note[k], i + 1, false); }).join('');
    void fullOf;
  }
  $('#wn').addEventListener('submit', function (e) {
    e.preventDefault(); var f = e.target, v = f.querySelector('input').value.trim(); if (!v) return;
    (note[f.dataset.k] = note[f.dataset.k] || []).push({ t: v, d: 0 }); save(); renderNote();
    var inp = document.querySelector('#wn input:not([type=checkbox])'); if (inp) inp.focus();
  });
  $('#wn').addEventListener('change', function (e) { var c = e.target; if (c.type !== 'checkbox') return; note[c.dataset.k][+c.dataset.j].d = c.checked ? 1 : 0; save(); renderNote(); });
  $('#wn').addEventListener('click', function (e) { var b = e.target.closest('[data-del]'); if (!b) return; note[b.dataset.del].splice(+b.dataset.j, 1); save(); renderNote(); });

  /* ---------- これからの12回 ---------- */
  var evs = news.concat(fulls).filter(function (k) { return k >= today; }).sort().slice(0, 12);
  $('#nl').innerHTML = evs.map(function (k) { var isF = D[k][5] & FULL; return '<div>' + moonSVG(isF ? 14.8 : 0, 40) + '<span>' + fmt(k) + '<small>' + (isF ? '満月・' + FULLNAME[parse(k).getMonth()] : '新月・願いを書く日') + '</small></span></div>'; }).join('');

  renderCal(); renderNote();
})();
