(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var NAMES = [['イミシュ', 'Imix', 'ワニ・はじまりの水'], ['イク', "Ik'", '風・息吹'], ['アクバル', "Ak'bal", '夜・闇'], ['カン', "K'an", '種・トウモロコシ'], ['チクチャン', 'Chikchan', '蛇'], ['キミ', 'Kimi', '死・変容'], ['マニク', "Manik'", '鹿'], ['ラマト', 'Lamat', '星・ウサギ'], ['ムルク', 'Muluk', '水・雨'], ['オク', 'Ok', '犬'], ['チュエン', 'Chuwen', '猿・芸術'], ['エブ', 'Eb', '道・草'], ['ベン', 'Ben', '葦・天と地をつなぐ'], ['イシュ', 'Ix', 'ジャガー'], ['メン', 'Men', '鷲'], ['キブ', 'Kib', 'ハゲワシ・知恵'], ['カバン', 'Kaban', '大地'], ['エツナブ', "Etz'nab", '火打石・刃'], ['カワク', 'Kawak', '嵐・雷'], ['アハウ', 'Ajaw', '太陽・王']];
  var HAAB = ['ポプ', 'ウォ', 'シプ', 'ソツ', 'セク', 'シュル', 'ヤシュキン', 'モル', 'チェン', 'ヤシュ', 'サク', 'ケフ', 'マク', 'カンキン', 'ムワン', 'パシュ', 'カヤブ', 'クムク', 'ワイエブ'];
  var COL = ['#E5502E', '#F4F1EA', '#33305A', '#F5D66D'];
  function jdn(y, m, d) { var a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3; return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045; }
  function calc(y, m, d) {
    var n = jdn(y, m, d) - 584283;
    var tn = ((n + 3) % 13 + 13) % 13 + 1, ti = ((n + 19) % 20 + 20) % 20, hp = ((n + 348) % 365 + 365) % 365;
    var lc = [144000, 7200, 360, 20, 1].map(function (u) { var v = Math.floor(n / u); n -= v * u; return v; });
    return { tn: tn, ti: ti, hm: Math.floor(hp / 20), hd: hp % 20, lc: lc };
  }
  function glyph(ti, tn) {
    var c = COL[ti % 4], dots = tn % 5, bars = Math.floor(tn / 5), o = '<svg viewBox="0 0 120 150" aria-hidden="true">';
    for (var b = 0; b < bars; b++) o += '<rect x="22" y="' + (6 + b * 12) + '" width="76" height="8" rx="4" fill="#2A2321"/>';
    for (var i = 0; i < dots; i++) o += '<circle cx="' + (60 - (dots - 1) * 9 + i * 18) + '" cy="' + (8 + bars * 12) + '" r="5" fill="#2A2321"/>';
    var top = 16 + bars * 12;
    o += '<rect x="14" y="' + (top + 4) + '" width="92" height="92" rx="26" fill="' + c + '" stroke="#2A2321" stroke-width="4"/><text x="60" y="' + (top + 62) + '" text-anchor="middle" font-size="30" font-weight="900" fill="' + (c === '#33305A' || c === '#E5502E' ? '#fff' : '#2A2321') + '">' + (ti + 1) + '</text>';
    return o + '</svg>';
  }
  function show(y, m, d, label) {
    var r = calc(y, m, d), nm = NAMES[r.ti];
    $('#mres').innerHTML = '<div class="mg">' + glyph(r.ti, r.tn) + '</div><div><p class="lbl">' + label + '</p><h3>' + r.tn + ' ' + nm[0] + '<small>' + r.tn + ' ' + nm[1] + '</small></h3><p class="mn">日のしるし「' + nm[0] + '」= ' + nm[2] + '</p><div class="facts"><div><b>ツォルキン(260日暦)</b>' + r.tn + '・' + nm[0] + '</div><div><b>ハアブ(365日暦)</b>' + (r.hm === 18 ? 'ワイエブ ' + r.hd + '日(年末の5日間)' : HAAB[r.hm] + ' ' + r.hd + '日') + '</div><div><b>長期暦</b>' + r.lc.join('.') + '</div><div><b>数字の書きかた</b>点が1、横棒が5</div></div></div>';
  }
  var t = new Date(); show(t.getFullYear(), t.getMonth() + 1, t.getDate(), '今日(' + t.getFullYear() + '年' + (t.getMonth() + 1) + '月' + t.getDate() + '日)のマヤ暦');
  $('#mform').addEventListener('submit', function (e) { e.preventDefault(); var v = $('#mdate').value; if (!v) return; var p = v.split('-').map(Number); show(p[0], p[1], p[2], p[0] + '年' + p[1] + '月' + p[2] + '日のマヤ暦'); });
  // 20の日のしるし一覧
  $('#signs').innerHTML = NAMES.map(function (n, i) { return '<div class="sg" style="--c:' + COL[i % 4] + '"><i>' + (i + 1) + '</i><b>' + n[0] + '</b><small>' + n[2] + '</small></div>'; }).join('');
})();
